import { useState } from 'react';
import { generatePortfolioReply, QUICK_PROMPTS } from '../utils/portfolioAssistant';

const CONSOLE_TABS = [
  { id: 'profile', label: 'profile.ts' },
  { id: 'stack', label: 'stack.json' },
  { id: 'assistant', label: 'ask-ai' },
];

/**
 * Interactive developer console visual for the Hero section.
 * Lets visitors inspect structured profile code, technology stack overview,
 * and quick grounded portfolio Q&A right above the fold.
 */
export function HeroVisual({ personal, education, skillCategories, onOpenAssistant }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedPromptId, setSelectedPromptId] = useState(QUICK_PROMPTS[0].id);
  const [quickAnswer, setQuickAnswer] = useState(() =>
    generatePortfolioReply(QUICK_PROMPTS[0].label).text
  );

  const handleQuickPrompt = (prompt) => {
    setSelectedPromptId(prompt.id);
    setQuickAnswer(generatePortfolioReply(prompt.label).text);
  };

  return (
    <div className="hero-console" aria-label="Interactive Developer Profile Console">
      <div className="hero-console-bar">
        <div className="console-dots" aria-hidden="true">
          <span className="console-dot console-dot-red" />
          <span className="console-dot console-dot-amber" />
          <span className="console-dot console-dot-green" />
        </div>

        <div className="console-tabs" role="tablist" aria-label="Developer console views">
          {CONSOLE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`console-tab ${activeTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hero-console-body">
        {activeTab === 'profile' && (
          <pre className="code-block" aria-label="Structured developer profile code snippet">
            <code>
              <span className="code-line">
                <span className="line-num">1</span>
                <span>
                  <span className="tok-keyword">const</span>{' '}
                  <span className="tok-prop">developerProfile</span>{' '}
                  <span className="tok-punct">= {'{'}</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">2</span>
                <span>
                  {'  '}name<span className="tok-punct">:</span>{' '}
                  <span className="tok-string">&apos;{personal.name}&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">3</span>
                <span>
                  {'  '}degree<span className="tok-punct">:</span>{' '}
                  <span className="tok-string">&apos;B.E. CSE (Cyber Security)&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">4</span>
                <span>
                  {'  '}university<span className="tok-punct">:</span>{' '}
                  <span className="tok-string">&apos;{education.university}&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">5</span>
                <span>
                  {'  '}academicYear<span className="tok-punct">:</span>{' '}
                  <span className="tok-string">&apos;{education.academicYear}&apos;</span>
                  <span className="tok-punct">,</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">6</span>
                <span>
                  {'  '}cgpa<span className="tok-punct">:</span>{' '}
                  <span className="tok-number">{education.cgpa}</span>
                  <span className="tok-punct">,</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">7</span>
                <span>
                  {'  '}focus<span className="tok-punct">: [</span>
                  <span className="tok-string">&apos;Full-Stack&apos;</span>
                  <span className="tok-punct">,</span>{' '}
                  <span className="tok-string">&apos;Cybersecurity&apos;</span>
                  <span className="tok-punct">,</span>{' '}
                  <span className="tok-string">&apos;AI&apos;</span>
                  <span className="tok-punct">],</span>
                </span>
              </span>
              <span className="code-line">
                <span className="line-num">8</span>
                <span>
                  <span className="tok-punct">{'};'}</span>
                </span>
              </span>
            </code>
          </pre>
        )}

        {activeTab === 'stack' && (
          <div className="console-stack-grid" aria-label="Core technology stack summary">
            {skillCategories.map((category) => (
              <div key={category.id} className="console-stack-item">
                <strong>{category.title}</strong>
                <span>{category.items.map((item) => item.name).join(' · ')}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'assistant' && (
          <div className="console-ai-box" aria-label="Quick Portfolio AI Q&A">
            <div className="console-ai-chips">
              {QUICK_PROMPTS.slice(0, 4).map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  className={`console-chip ${selectedPromptId === prompt.id ? 'is-selected' : ''}`}
                  onClick={() => handleQuickPrompt(prompt)}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
            <div className="console-ai-output" aria-live="polite">
              {quickAnswer}
            </div>
          </div>
        )}

        <div className="hero-console-footer">
          <span>portfolio://cse-cybersecurity</span>
          <button
            type="button"
            className="console-open-assistant"
            onClick={onOpenAssistant}
          >
            Open Full AI Assistant →
          </button>
        </div>
      </div>
    </div>
  );
}
