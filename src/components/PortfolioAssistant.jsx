import { useEffect, useRef, useState } from 'react';
import { scrollToSection } from '../utils/helpers';
import { generatePortfolioReply, QUICK_PROMPTS } from '../utils/portfolioAssistant';
import { BotIcon, CloseIcon, SendIcon } from './Icons';

const WELCOME_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: 'Hi! Ask me anything about academic background, technical skills, BreakLingual, Export Buyer Dashboard, or contact details.',
};

/**
 * Interactive Portfolio AI Assistant slide-over drawer.
 * Uses grounded retrieval from portfolioData.js so answers remain 100% accurate.
 */
export function PortfolioAssistant({ isOpen, onClose }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    inputRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (messagesEndRef.current?.scrollIntoView) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  if (!isOpen) return null;

  const submitQuery = (queryText) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    const reply = generatePortfolioReply(trimmed);
    const now = Date.now();

    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, sender: 'user', text: trimmed },
      {
        id: `b-${now + 1}`,
        sender: 'bot',
        text: reply.text,
        actionSection: reply.actionSection,
        actionLabel: reply.actionLabel,
      },
    ]);
    setInput('');
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitQuery(input);
  };

  const handleJump = (sectionId) => {
    onClose();
    scrollToSection(sectionId);
  };

  return (
    <div
      className="assistant-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistant-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="assistant-drawer">
        <div className="assistant-header">
          <div className="assistant-title-wrap">
            <div className="icon-badge">
              <BotIcon size={20} />
            </div>
            <div>
              <h3 id="assistant-title">Portfolio AI Assistant</h3>
              <span>Answers strictly from verified profile data</span>
            </div>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close AI Assistant"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="assistant-prompts" aria-label="Suggested questions">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              className="console-chip"
              onClick={() => submitQuery(prompt.label)}
            >
              {prompt.label}
            </button>
          ))}
        </div>

        <div className="assistant-messages" aria-live="polite">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}`}
            >
              <div>{msg.text}</div>
              {msg.actionSection && (
                <button
                  type="button"
                  className="chat-jump-btn"
                  onClick={() => handleJump(msg.actionSection)}
                >
                  {msg.actionLabel || `Go to ${msg.actionSection}`} →
                </button>
              )}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <form className="assistant-form" onSubmit={handleFormSubmit}>
          <label htmlFor="assistant-query-input" className="sr-only">
            Ask a question about this portfolio
          </label>
          <input
            ref={inputRef}
            id="assistant-query-input"
            type="text"
            className="assistant-input"
            placeholder="Ask about skills, CGPA, projects..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className="btn btn-primary"
            aria-label="Send question"
            style={{ minHeight: '42px', padding: '0 14px' }}
          >
            <SendIcon size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
