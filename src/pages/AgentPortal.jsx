import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import PageMeta from '../components/PageMeta';
import './AgentPortal.css';

const BACKEND_URL =
  import.meta.env.VITE_CHAT_BACKEND_URL ||
  (import.meta.env.PROD
    ? 'https://cps-chat-backend-app-fcruz.azurewebsites.net'
    : 'http://localhost:8080');

const CANNED_RESPONSES = [
  { trigger: 'greeting', text: 'Hello! I am here to help you today.' },
  { trigger: 'we will get back to you', text: 'Thank you for the information. Our team will get back to you shortly.' },
  { trigger: 'bye', text: 'Thank you for reaching out. Have a great day!' },
  { trigger: 'sorry', text: 'I apologize for the inconvenience.' },
  { trigger: 'resolve', text: 'I have resolved this chat. Please refresh the page if you need to start a new conversation. Thank you!' },
];

export default function AgentPortal() {
  const [activeSessions, setActiveSessions] = useState({});
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [input, setInput] = useState('');
  const [showCanned, setShowCanned] = useState(false);
  const [agentName, setAgentName] = useState('');
  const [authError, setAuthError] = useState('');
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    let isMounted = true;
    const initPortal = async () => {
      let resolvedName = '';
      let agentKey = '';

      try {
        const response = await fetch('/.auth/me');
        if (response.ok) {
          const data = await response.json();
          if (data && data[0] && data[0].user_id) {
            resolvedName =
              data[0].user_claims?.find((c) => c.typ.includes('givenname'))?.val ||
              data[0].user_id.split('@')[0];
          }
        }
      } catch {
        // Fallback for local dev without Azure Easy Auth
      }

      if (!resolvedName) {
        resolvedName =
          window.prompt('Enter your Agent Name:') || `Agent_${Math.floor(Math.random() * 1000)}`;
      }
      if (!isMounted) return;
      setAgentName(resolvedName);

      agentKey = window.sessionStorage.getItem('cps_agent_key') || '';
      const socket = io(BACKEND_URL, {
        transports: ['polling', 'websocket'],
        auth: agentKey ? { agentKey } : undefined,
      });
      socketRef.current = socket;

      socket.on('connect', () => {
        socket.emit('join_chat', { sessionId: 'admin', role: 'agent', agentKey });
      });

      socket.on('agent_auth_error', (data) => {
        setAuthError(data?.message || 'Agent authentication required.');
      });

      socket.on('all_sessions', (sessions) => {
        setAuthError('');
        setActiveSessions(sessions);
      });

      socket.on('agent_requested', ({ sessionId, session }) => {
        setActiveSessions((prev) => ({ ...prev, [sessionId]: session }));
      });

      socket.on('receive_message', () => {
        socket.emit('join_chat', { sessionId: 'admin', role: 'agent', agentKey });
      });
    };

    initPortal();

    return () => {
      isMounted = false;
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [activeSessions, currentSessionId]);

  const getAvatar = (role) => {
    if (role === 'user') {
      return (
        <div className="agent-avatar user-avatar-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
      );
    }
    return (
      <img
        src="/logo-mark.webp"
        alt="Closure Point Solutions"
        width="28"
        height="28"
        className="agent-avatar logo-avatar-circle"
      />
    );
  };

  const selectSession = (id) => {
    setCurrentSessionId(id);
    const agentKey = window.sessionStorage.getItem('cps_agent_key') || '';
    socketRef.current?.emit('join_chat', { sessionId: id, role: 'agent', agentKey });
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    if (val === '/') {
      setShowCanned(true);
    } else if (showCanned && !val.startsWith('/')) {
      setShowCanned(false);
    }
  };

  const selectCannedResponse = (text) => {
    setInput(text);
    setShowCanned(false);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim() || !currentSessionId) return;

    socketRef.current?.emit('send_message', {
      sessionId: currentSessionId,
      text: input.trim(),
      role: 'agent',
    });
    setInput('');
    setShowCanned(false);
  };

  const resolveChat = () => {
    if (!currentSessionId) return;
    if (window.confirm('Are you sure you want to resolve this chat? This will close the session for the user.')) {
      socketRef.current?.emit('resolve_chat', { sessionId: currentSessionId });
      setCurrentSessionId(null);
    }
  };

  const acceptChat = () => {
    if (!currentSessionId) return;
    socketRef.current?.emit('accept_chat', { sessionId: currentSessionId, agentName });
  };

  const sessions = Object.entries(activeSessions).filter(
    ([, s]) => s.status === 'agent' || s.status === 'active'
  );

  return (
    <main className="agent-portal-container">
      <PageMeta
        title="Agent Portal | Closure Point Solutions"
        description="Internal live chat workbench for Closure Point Solutions advisors."
        path="/agent-portal"
        noindex
      />
      <div className="agent-sidebar">
        <h1>Live Agent Queue</h1>
        {authError && <p className="auth-error-msg">{authError}</p>}
        {sessions.length === 0 && !authError && <p className="empty-queue">No users waiting.</p>}

        {sessions.map(([id, session]) => (
          <button
            type="button"
            key={id}
            onClick={() => selectSession(id)}
            className={`session-card ${currentSessionId === id ? 'active' : ''} ${
              session.assignedAgent ? 'assigned' : 'waiting'
            }`}
          >
            <strong>{session.leadInfo?.name || 'Visitor'}</strong>
            <div className="session-status">
              {session.assignedAgent ? (
                <span>
                  Assigned to:{' '}
                  {session.assignedAgent === agentName ? 'Me' : session.assignedAgent}
                </span>
              ) : (
                <span className="status-pill-waiting">Waiting</span>
              )}
            </div>
          </button>
        ))}
      </div>

      <div className="agent-chat-view">
        {currentSessionId ? (
          <>
            <div className="chat-header">
              <div className="header-top">
                <h2>Chatting with: {activeSessions[currentSessionId]?.leadInfo?.name || 'Visitor'}</h2>
                <button type="button" className="resolve-btn" onClick={resolveChat}>
                  Resolve Chat
                </button>
              </div>
              <div className="lead-info">
                <span>
                  Contact: {activeSessions[currentSessionId]?.leadInfo?.mobile || 'N/A'} |{' '}
                  {activeSessions[currentSessionId]?.leadInfo?.email || 'N/A'}
                </span>{' '}
                | <span>Service: {activeSessions[currentSessionId]?.leadInfo?.service || 'N/A'}</span>
              </div>
            </div>

            <div className="chat-history">
              {activeSessions[currentSessionId]?.messages.map((msg, i) => (
                <div
                  key={i}
                  className={`agent-bubble-wrapper ${msg.sender === 'agent' ? 'right' : 'left'}`}
                >
                  {msg.sender !== 'agent' && msg.sender !== 'system' && getAvatar(msg.sender)}
                  <div className={`agent-bubble ${msg.sender}`}>
                    {msg.sender === 'system' ? <i>{msg.text}</i> : msg.text}
                  </div>
                  {msg.sender === 'agent' && getAvatar('agent')}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="input-wrapper">
              {showCanned && (
                <div className="canned-responses-menu">
                  <div className="canned-title">Quick Replies (Click to select)</div>
                  {CANNED_RESPONSES.map((resp) => (
                    <button
                      type="button"
                      key={resp.trigger}
                      className="canned-option"
                      onClick={() => selectCannedResponse(resp.text)}
                    >
                      <strong>/{resp.trigger}</strong>: {resp.text}
                    </button>
                  ))}
                </div>
              )}
              {activeSessions[currentSessionId]?.assignedAgent === agentName ? (
                <form onSubmit={sendMessage} className="agent-form">
                  <input
                    className="agent-input"
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Type your reply... (Type '/' for quick replies)"
                    aria-label="Agent reply"
                  />
                  <button type="submit" className="agent-send-btn">
                    Send
                  </button>
                </form>
              ) : (
                <div className="read-only-notice">
                  {activeSessions[currentSessionId]?.assignedAgent ? (
                    `This chat is being handled by ${activeSessions[currentSessionId]?.assignedAgent}.`
                  ) : (
                    <div className="accept-container">
                      <span>Accept this chat to start responding.</span>
                      <button type="button" className="accept-btn-large" onClick={acceptChat}>
                        Accept Chat
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="empty-state">
            <h2>Select a user from the queue to start chatting.</h2>
          </div>
        )}
      </div>
    </main>
  );
}
