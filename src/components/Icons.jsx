/**
 * Lightweight, zero-dependency inline SVG icon library.
 * Keeps bundle size minimal while giving each skill, social link, and UI action
 * a crisp, theme-matched vector icon.
 */

function Svg({ children, size = 20, className = '', ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function SkillIcon({ name, size = 19 }) {
  switch (name) {
    case 'html':
      return (
        <Svg size={size}>
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8 8h8l-.5 4H9l.3 3 2.7.8 2.7-.8.2-1.8" />
        </Svg>
      );
    case 'css':
      return (
        <Svg size={size}>
          <path d="M4 3l1.5 16.5L12 21l6.5-1.5L20 3H4z" />
          <path d="M8 8h8l-5 3h4.5l-.5 4.2-3 .9-3-.9" />
        </Svg>
      );
    case 'javascript':
      return (
        <Svg size={size}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5a2 2 0 0 1-2 2H7" />
          <path d="M17 11.5a2 2 0 0 0-2-1.5c-1.1 0-2 .7-2 1.6 0 2 4 1.3 4 3.4 0 1.1-.9 2-2.2 2a2.4 2.4 0 0 1-2.1-1.2" />
        </Svg>
      );
    case 'react':
      return (
        <Svg size={size}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </Svg>
      );
    case 'bootstrap':
      return (
        <Svg size={size}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9 16V8h3.5a2 2 0 0 1 0 4H9h4a2 2 0 0 1 0 4H9z" />
        </Svg>
      );
    case 'java':
      return (
        <Svg size={size}>
          <path d="M6 12h10v3a5 5 0 0 1-10 0v-3z" />
          <path d="M16 13h2a2 2 0 0 1 0 4h-2" />
          <path d="M9 8c0-1.5 1.5-2 1.5-3.5" />
          <path d="M13 8c0-1.5 1.5-2 1.5-3.5" />
          <path d="M5 20h12" />
        </Svg>
      );
    case 'spring':
      return (
        <Svg size={size}>
          <path d="M19 5c-4 0-11 2-13 9a6 6 0 0 0 8.5 5.5C19 17.5 20 11 19 5z" />
          <path d="M6 19c2.5-3 6-6 11-9" />
        </Svg>
      );
    case 'node':
      return (
        <Svg size={size}>
          <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </Svg>
      );
    case 'express':
      return (
        <Svg size={size}>
          <path d="M4 8h7M4 12h5M4 16h7" />
          <path d="M14 9l6 7M20 9l-6 7" />
        </Svg>
      );
    case 'mongodb':
      return (
        <Svg size={size}>
          <path d="M12 3c3.5 3.5 5 7 5 10.5a5 5 0 0 1-10 0C7 10 8.5 6.5 12 3z" />
          <path d="M12 10v11" />
        </Svg>
      );
    case 'mysql':
      return (
        <Svg size={size}>
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </Svg>
      );
    case 'git':
      return (
        <Svg size={size}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.8a3 3 0 0 1 3 3v0" />
        </Svg>
      );
    case 'github':
      return <GitHubIcon size={size} />;
    case 'docker':
      return (
        <Svg size={size}>
          <path d="M3 13h15c1.5 0 3-.8 3-2.5-.9-.4-1.8-.3-2.4.2-.3-1.4-1.2-2.2-2.2-2.7" />
          <path d="M4 13c0 4 3 7 8 7s8.5-2.8 9-7" />
          <rect x="6" y="9" width="2.8" height="2.5" />
          <rect x="9.6" y="9" width="2.8" height="2.5" />
          <rect x="13.2" y="9" width="2.8" height="2.5" />
          <rect x="9.6" y="5.8" width="2.8" height="2.5" />
        </Svg>
      );
    case 'vscode':
      return (
        <Svg size={size}>
          <path d="M16 3l5 2.5v13L16 21l-12-9 2.5-2 9.5 6.5V7.5L6.5 14 4 12 16 3z" />
        </Svg>
      );
    default:
      return <TerminalIcon size={size} />;
  }
}

export function ShieldIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M12 3l7 3v5c0 5-3 8.8-7 10.5C8 19.8 5 16 5 11V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.5-3.8" />
    </Svg>
  );
}

export function LayersIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
      <path d="M3 12l9 4.5 9-4.5" />
      <path d="M3 16.5l9 4.5 9-4.5" />
    </Svg>
  );
}

export function SparklesIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z" />
      <path d="M18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
    </Svg>
  );
}

export function TerminalIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <path d="M7 9l3 3-3 3" />
      <path d="M12.5 15H17" />
    </Svg>
  );
}

export function GitHubIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </Svg>
  );
}

export function LinkedInIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v5M8 8v.01" />
      <path d="M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </Svg>
  );
}

export function MailIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 6.5L12 13l8.5-6.5" />
    </Svg>
  );
}

export function GraduationCapIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <path d="M2 10l10-5 10 5-10 5-10-5z" />
      <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
      <path d="M22 10v6" />
    </Svg>
  );
}

export function ArrowRightIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M12 19V5M6 11l6-6 6 6" />
    </Svg>
  );
}

export function ExternalLinkIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <path d="M14 4h6v6M10 14L20 4" />
      <path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" />
    </Svg>
  );
}

export function CheckCircleIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.2l2.3 2.3 4.7-5" />
    </Svg>
  );
}

export function CopyIcon({ size = 16 }) {
  return (
    <Svg size={size}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </Svg>
  );
}

export function MenuIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
  );
}

export function CloseIcon({ size = 22 }) {
  return (
    <Svg size={size}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Svg>
  );
}

export function TargetIcon({ size = 20 }) {
  return (
    <Svg size={size}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </Svg>
  );
}

export function BotIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <rect x="4" y="7" width="16" height="12" rx="3" />
      <path d="M12 3v4M9 12h.01M15 12h.01M9 15.5h6" />
    </Svg>
  );
}

export function SendIcon({ size = 18 }) {
  return (
    <Svg size={size}>
      <path d="M21 3L10 14" />
      <path d="M21 3l-7 18-4-7-7-4 18-7z" />
    </Svg>
  );
}

export function InterestIcon({ name, size = 20 }) {
  switch (name) {
    case 'layers':
      return <LayersIcon size={size} />;
    case 'shield':
      return <ShieldIcon size={size} />;
    case 'sparkles':
      return <SparklesIcon size={size} />;
    default:
      return <TerminalIcon size={size} />;
  }
}
