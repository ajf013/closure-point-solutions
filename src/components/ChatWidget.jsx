import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { X, Send, MessageSquare } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import './ChatWidget.css';

const BACKEND_URL =
  import.meta.env.VITE_CHAT_BACKEND_URL ||
  (import.meta.env.PROD
    ? 'https://cps-chat-backend-app-fcruz.azurewebsites.net'
    : 'http://localhost:8080');

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [validationHint, setValidationHint] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  const socketRef = useRef(null);
  const sessionIdRef = useRef(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const getSessionId = () => {
    if (!sessionIdRef.current) {
      sessionIdRef.current = `user_${Math.random().toString(36).slice(2, 11)}`;
    }
    return sessionIdRef.current;
  };

  const starterSuggestions = [
    'Supply Chain & Logistics hiring',
    'Contract Staffing inquiry',
    'Connect with a live advisor',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (!isOpen || socketRef.current) return;

    const socket = io(BACKEND_URL, {
      transports: ['polling', 'websocket'],
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join_chat', { sessionId: getSessionId(), role: 'user' });
    });

    socket.on('disconnect', () => setIsConnected(false));

    socket.on('receive_message', (message) => {
      setIsTyping(false);
      setMessages((prev) => [...prev, message]);
    });

    socket.on('validation_error', (data) => {
      setIsTyping(false);
      setValidationHint(data?.message || 'Please check your entry and try again.');
    });

    socket.on('chat_resolved', (data) => {
      setMessages((prev) => [
        ...prev,
        { sender: 'system', text: data.message, timestamp: new Date() },
      ]);
      setIsTyping(false);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (isOpen) {
      trackEvent('chat_open');
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  const sendMessage = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      setValidationHint('Please enter a message before sending.');
      return;
    }
    if (trimmed.length > 1000) {
      setValidationHint('Message must be under 1,000 characters.');
      return;
    }
    if (!socketRef.current || !isConnected) {
      setValidationHint('Connecting to advisor desk... please wait a moment.');
      return;
    }

    setValidationHint('');
    socketRef.current.emit('send_message', {
      sessionId: getSessionId(),
      text: trimmed,
      role: 'user',
    });
    setInput('');
    setIsTyping(true);
  };

  const sendQuickReply = (text) => {
    if (!socketRef.current || !isConnected) return;
    setValidationHint('');
    socketRef.current.emit('send_message', {
      sessionId: getSessionId(),
      text,
      role: 'user',
    });
    setIsTyping(true);
  };

  const confirmEndChat = () => {
    socketRef.current?.emit('resolve_chat', { sessionId: getSessionId() });
    setMessages([]);
    setShowEndConfirm(false);
    setIsOpen(false);
    setValidationHint('');
    sessionIdRef.current = `user_${Math.random().toString(36).slice(2, 11)}`;
    socketRef.current?.emit('join_chat', { sessionId: sessionIdRef.current, role: 'user' });
  };

  const requestAgentDirectly = () => {
    socketRef.current?.emit('request_direct_agent', { sessionId: getSessionId() });
  };

  const getAvatar = (role) => {
    if (role === 'user') {
      return (
        <div className="avatar user-avatar" aria-hidden="true">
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
        width="32"
        height="32"
        className="avatar logo-avatar"
      />
    );
  };

  return (
    <div className="chat-widget-wrapper">
      {!isOpen && (
        <div className="chat-launcher-container">
          <button
            type="button"
            className="chat-launcher-pill"
            onClick={() => setIsOpen(true)}
            aria-label="Open live advisor chat"
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>Chat with an advisor</span>
          </button>
          <button
            type="button"
            className="chat-toggle-button"
            onClick={() => setIsOpen(true)}
            aria-label="Open support chat"
          >
            <img
              src="/logo-mark.webp"
              alt="Closure Point Solutions support"
              width="44"
              height="44"
              className="bubble-logo"
            />
          </button>
        </div>
      )}

      {isOpen && (
        <div className="chat-window" role="dialog" aria-label="Closure Point Support Chat">
          <div className="chat-header">
            <div className="chat-header-title">
              <MessageSquare size={16} aria-hidden="true" />
              <div>
                <h4>Closure Point Support</h4>
                <span className="chat-conn-status">
                  {isConnected ? 'Connected' : 'Connecting...'}
                </span>
              </div>
            </div>
            <div className="header-actions">
              <button
                type="button"
                className="end-chat-btn"
                onClick={() => setShowEndConfirm(true)}
                title="End Session"
              >
                End Chat
              </button>
              <button
                type="button"
                className="chat-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat window"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          {showEndConfirm && (
            <div className="chat-confirm-overlay">
              <div className="confirm-modal-box">
                <p>Are you sure you want to end this chat session?</p>
                <div className="confirm-modal-buttons">
                  <button type="button" className="confirm-yes-btn" onClick={confirmEndChat}>
                    End Chat
                  </button>
                  <button
                    type="button"
                    className="confirm-cancel-btn"
                    onClick={() => setShowEndConfirm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`chat-row ${msg.sender === 'user' ? 'user-row' : 'bot-row'}`}
              >
                {msg.sender !== 'user' && msg.sender !== 'system' && getAvatar(msg.sender)}
                <div className={`chat-bubble ${msg.sender}`}>
                  {msg.text}

                  {i === 0 && msg.sender === 'bot' && (
                    <div className="bot-options">
                      <button
                        type="button"
                        className="option-btn"
                        onClick={requestAgentDirectly}
                      >
                        Talk to Live Agent
                      </button>
                    </div>
                  )}
                </div>
                {msg.sender === 'user' && getAvatar('user')}
              </div>
            ))}

            {messages.length <= 1 && (
              <div className="starter-chips-container">
                <span className="starter-chips-label">Suggested:</span>
                <div className="starter-chips">
                  {starterSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="starter-chip"
                      onClick={() => sendQuickReply(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isTyping && (
              <div className="chat-row bot-row">
                {getAvatar('bot')}
                <div className="chat-bubble bot typing-dots" aria-label="Advisor typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {validationHint && (
            <div className="chat-validation-hint" role="alert">
              {validationHint}
            </div>
          )}

          <form className="chat-input-area" onSubmit={sendMessage} noValidate>
            <input
              ref={inputRef}
              type="text"
              maxLength={1000}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (validationHint) setValidationHint('');
              }}
              placeholder="Type your message..."
              aria-label="Chat message"
            />
            <button type="submit" aria-label="Send message">
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
