// server.cjs
require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { OpenAIClient, AzureKeyCredential } = require('@azure/openai');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const IS_PROD = process.env.NODE_ENV === 'production';
const AGENT_PORTAL_KEY = process.env.AGENT_PORTAL_KEY || '';
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || '';

const ALLOWED_SERVICES = [
  'Full-Time Hiring',
  'Contract Staffing',
  'RPO Services',
  'Recruitment Analytics',
];

const DEFAULT_ORIGINS = [
  'https://closurepointsolutions.com',
  'https://www.closurepointsolutions.com',
  ...(IS_PROD ? [] : ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:4173']),
];

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const corsOrigins = ALLOWED_ORIGINS.length > 0 ? ALLOWED_ORIGINS : DEFAULT_ORIGINS;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const sanitize = (str, maxLen = 500) =>
  String(str || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);

// Lightweight in-memory sliding-window rate limiter
function createRateLimiter({ windowMs, maxRequests }) {
  const hits = new Map();
  return (key) => {
    const now = Date.now();
    const record = (hits.get(key) || []).filter((ts) => now - ts < windowMs);
    if (record.length >= maxRequests) {
      hits.set(key, record);
      return false;
    }
    record.push(now);
    hits.set(key, record);
    return true;
  };
}

const checkFormRateLimit = createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 6 });
const checkSocketRateLimit = createRateLimiter({ windowMs: 60 * 1000, maxRequests: 25 });
const checkAgentAuthRateLimit = createRateLimiter({ windowMs: 15 * 60 * 1000, maxRequests: 6 });

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

// Force HTTPS in production behind reverse proxy + security headers
app.use((req, res, next) => {
  if (IS_PROD && req.headers['x-forwarded-proto'] === 'http') {
    return res.redirect(301, `https://${req.headers.host}${req.originalUrl}`);
  }
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  })
);

const server = http.createServer(app);
const io = new Server(server, {
  maxHttpBufferSize: 1e5,
  cors: {
    origin: corsOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

console.log('Starting server... PORT:', process.env.PORT || 8080);

// Azure OpenAI Setup
const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
const azureApiKey = process.env.AZURE_OPENAI_KEY;

let client;
try {
  if (endpoint && azureApiKey) {
    client = new OpenAIClient(endpoint, new AzureKeyCredential(azureApiKey));
  } else {
    console.warn('WARNING: Azure OpenAI credentials are not fully configured in the environment.');
  }
} catch (e) {
  console.error('OpenAI Client Init Error:', e);
}

const sessions = {};
const LEADS_FILE = path.join(__dirname, 'leads.json');

function appendLead(leadRecord) {
  let leads = [];
  if (fs.existsSync(LEADS_FILE)) {
    try {
      leads = JSON.parse(fs.readFileSync(LEADS_FILE, 'utf8'));
    } catch {
      leads = [];
    }
  }
  leads.push(leadRecord);
  fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

async function verifyTurnstile(token, remoteip) {
  if (!TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: token,
      ...(remoteip ? { remoteip } : {}),
    });
    const resp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    });
    const data = await resp.json();
    return Boolean(data.success);
  } catch {
    return false;
  }
}

app.get('/', (req, res) => {
  res.send('Chatbot backend is running successfully!');
});

app.post('/api/leads', async (req, res) => {
  const clientIp = req.ip || req.socket?.remoteAddress || 'unknown';
  if (!checkFormRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Too many inquiries submitted. Please wait a few minutes or email info@closurepointsolutions.com.',
    });
  }

  const {
    name,
    email,
    phone,
    company,
    service,
    details,
    consent,
    website,
    elapsedMs,
    turnstileToken,
  } = req.body || {};

  // Honeypot and speed check
  if (website && String(website).trim().length > 0) {
    return res.status(200).json({ ok: true });
  }
  if (typeof elapsedMs === 'number' && elapsedMs < 1500) {
    return res.status(400).json({ error: 'Submission rejected by spam protection. Please try again.' });
  }

  const cleanName = sanitize(name, 80);
  const cleanEmail = sanitize(email, 120);
  const cleanPhone = sanitize(phone, 30);
  const cleanCompany = sanitize(company, 100);
  const cleanService = sanitize(service, 80);
  const cleanDetails = sanitize(details, 1000);

  const errors = {};
  if (cleanName.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(cleanEmail)) errors.email = 'Please enter a valid work email.';
  const phoneDigits = cleanPhone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!ALLOWED_SERVICES.includes(cleanService)) {
    errors.service = 'Please select a valid service.';
  }
  if (cleanDetails.length < 10) errors.details = 'Please include brief role and location details.';
  if (consent !== true) errors.consent = 'Privacy consent is required.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Please correct the highlighted fields.', errors });
  }

  const humanVerified = await verifyTurnstile(turnstileToken, clientIp);
  if (!humanVerified) {
    return res.status(403).json({ error: 'Bot verification failed. Please retry.' });
  }

  try {
    appendLead({
      source: 'web_form',
      timestamp: new Date().toISOString(),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      company: cleanCompany,
      service: cleanService,
      details: cleanDetails,
    });
    return res.status(201).json({ ok: true });
  } catch (e) {
    console.error('Failed to save web lead:', e);
    return res.status(500).json({ error: 'Server error saving your inquiry.' });
  }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  const clientIp = socket.handshake.address || socket.id;
  socket.data.isAgent = false;
  socket.data.sessionId = null;

  socket.on('join_chat', (data = {}) => {
    const { sessionId, role, agentKey } = data;
    if (!sessionId || typeof sessionId !== 'string') return;

    if (role === 'agent') {
      const providedKey = agentKey || socket.handshake.auth?.agentKey || '';
      if (AGENT_PORTAL_KEY) {
        if (providedKey !== AGENT_PORTAL_KEY) {
          if (!checkAgentAuthRateLimit(clientIp)) {
            socket.emit('agent_auth_error', { message: 'Too many failed authentication attempts. Try again later.' });
            return;
          }
          socket.emit('agent_auth_error', { message: 'Invalid or missing agent portal key.' });
          return;
        }
      }
      socket.data.isAgent = true;
      socket.join('agents_room');
      socket.join(sessionId);
      socket.emit('all_sessions', sessions);
      return;
    }

    // Visitor session ownership binding
    if (socket.data.sessionId && socket.data.sessionId !== sessionId) {
      return;
    }
    socket.data.sessionId = sessionId;
    socket.join(sessionId);

    if (role === 'user' && !sessions[sessionId]) {
      sessions[sessionId] = {
        status: 'bot',
        step: 'ask_name',
        leadInfo: {},
        messages: [],
      };

      const greeting = {
        sender: 'bot',
        text: 'Hi! Welcome to Closure Point Solutions. Before we begin, may I please have your name?',
        timestamp: new Date(),
      };
      sessions[sessionId].messages.push(greeting);
      socket.emit('receive_message', greeting);
    }
  });

  socket.on('send_message', async (data = {}) => {
    if (!checkSocketRateLimit(clientIp)) {
      socket.emit('validation_error', { message: 'Rate limit exceeded. Please wait a moment.' });
      return;
    }

    const { sessionId, role } = data;
    if (role === 'agent' && !socket.data.isAgent) {
      socket.emit('agent_auth_error', { message: 'Unauthorized agent action.' });
      return;
    }
    if (role !== 'agent' && socket.data.sessionId !== sessionId) {
      return;
    }

    const text = sanitize(data.text, 1000);
    const session = sessions[sessionId];
    if (!session || !text) return;

    if (role === 'user' && session.status === 'bot') {
      if (session.step === 'ask_name' && text.length < 2) {
        socket.emit('validation_error', { message: 'Please enter a valid name (at least 2 characters).' });
        return;
      }
      if (session.step === 'ask_mobile') {
        const digits = text.replace(/[^\d]/g, '');
        if (digits.length < 7 || digits.length > 15) {
          socket.emit('validation_error', { message: 'Please enter a valid 7–15 digit mobile number.' });
          return;
        }
      }
      if (session.step === 'ask_email' && !EMAIL_RE.test(text)) {
        socket.emit('validation_error', { message: 'Please enter a valid email address (e.g., name@company.com).' });
        return;
      }
    }

    const incomingMsg = { sender: role === 'agent' ? 'agent' : 'user', text, timestamp: new Date() };
    session.messages.push(incomingMsg);
    io.to(sessionId).emit('receive_message', incomingMsg);

    if (role === 'agent') return;

    if (role === 'user' && session.status === 'bot') {
      let botReply = '';

      if (session.step === 'ask_name') {
        session.leadInfo.name = text;
        session.step = 'ask_mobile';
        botReply = `Nice to meet you, ${text}! What is your mobile number?`;
      } else if (session.step === 'ask_mobile') {
        session.leadInfo.mobile = text;
        session.step = 'ask_email';
        botReply = 'Thank you. And what is your email address?';
      } else if (session.step === 'ask_email') {
        session.leadInfo.email = text;
        session.step = 'ask_service';
        botReply = 'Got it. Lastly, what service or assistance are you looking for today?';
      } else if (session.step === 'ask_service') {
        session.leadInfo.service = text;
        session.step = 'agent_handoff';
        session.status = 'agent';
        botReply = 'Thank you for the details. I will now transfer this chat to a live agent. Please wait...';

        io.to('agents_room').emit('agent_requested', { sessionId, session });
        io.to('agents_room').emit('all_sessions', sessions);
      }

      if (botReply) {
        const botMsg = { sender: 'bot', text: botReply, timestamp: new Date() };
        session.messages.push(botMsg);
        setTimeout(() => {
          io.to(sessionId).emit('receive_message', botMsg);
        }, 650);
      }
    }
  });

  socket.on('request_direct_agent', (data = {}) => {
    const { sessionId } = data;
    if (socket.data.sessionId !== sessionId && !socket.data.isAgent) return;
    if (sessions[sessionId]) {
      sessions[sessionId].status = 'agent';
      sessions[sessionId].step = 'manual_handoff';

      const msg = {
        sender: 'bot',
        text: 'I am connecting you to a live agent immediately. Please wait...',
        timestamp: new Date(),
      };
      sessions[sessionId].messages.push(msg);
      io.to(sessionId).emit('receive_message', msg);

      io.to('agents_room').emit('agent_requested', { sessionId, session: sessions[sessionId] });
      io.to('agents_room').emit('all_sessions', sessions);
    }
  });

  socket.on('accept_chat', (data = {}) => {
    if (!socket.data.isAgent) return;
    const { sessionId, agentName } = data;
    if (sessions[sessionId]) {
      sessions[sessionId].assignedAgent = sanitize(agentName, 60) || socket.id;
      sessions[sessionId].status = 'active';

      try {
        appendLead({
          source: 'live_chat',
          timestamp: new Date().toISOString(),
          sessionId,
          agent: sessions[sessionId].assignedAgent,
          ...sessions[sessionId].leadInfo,
        });
      } catch (e) {
        console.error('Failed to save lead:', e);
      }

      io.to('agents_room').emit('all_sessions', sessions);
      io.to(sessionId).emit('receive_message', {
        sender: 'system',
        text: `${sessions[sessionId].assignedAgent} has joined the chat.`,
        timestamp: new Date(),
      });
    }
  });

  socket.on('resolve_chat', (data = {}) => {
    const { sessionId } = data;
    if (!socket.data.isAgent && socket.data.sessionId !== sessionId) return;
    if (sessions[sessionId]) {
      io.to(sessionId).emit('chat_resolved', {
        message: 'This conversation has been resolved by the agent.',
      });
      delete sessions[sessionId];
      io.to('agents_room').emit('all_sessions', sessions);
    }
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`Chat server running on port ${PORT}`));
