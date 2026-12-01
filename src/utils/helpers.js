/**
 * Shared utility functions for safe placeholder handling, initials formatting,
 * smooth navigation, and validated mailto construction.
 */

const PLACEHOLDER_PATTERN = /^\[.*\]$/;

/**
 * Checks whether a string value is still an unedited bracketed placeholder.
 * @param {string} value
 * @returns {boolean}
 */
export function isPlaceholder(value) {
  if (!value || typeof value !== 'string') return true;
  return PLACEHOLDER_PATTERN.test(value.trim());
}

/**
 * Checks whether a value is a safe, configured HTTP/HTTPS URL.
 * @param {string} url
 * @returns {boolean}
 */
export function isConfiguredUrl(url) {
  if (isPlaceholder(url)) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Checks whether a configured email address is valid (not a placeholder).
 * @param {string} email
 * @returns {boolean}
 */
export function isConfiguredEmail(email) {
  if (isPlaceholder(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Returns crisp 1-2 letter initials for the navbar monogram.
 * Derives initials automatically from `personal.name` unless explicit custom
 * initials are configured.
 * @param {{ name: string, initials?: string }} personal
 * @returns {string}
 */
export function getProfileInitials(personal) {
  const explicit = personal?.initials?.trim();
  const hasRealName = !isPlaceholder(personal?.name);

  if (hasRealName && (!explicit || explicit === 'YN')) {
    const parts = personal.name
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    if (parts.length === 1) {
      return parts[0][0].toUpperCase();
    }
  }

  return explicit || 'YN';
}

/**
 * Smoothly scrolls to a section by DOM id while preserving focus accessibility.
 * @param {string} sectionId
 */
export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

/**
 * Builds a mailto URI from validated contact form fields when an email is configured.
 * @param {string} recipientEmail
 * @param {{ name: string, email: string, subject: string, message: string }} formData
 * @returns {string|null}
 */
export function buildMailtoLink(recipientEmail, formData) {
  if (!isConfiguredEmail(recipientEmail)) return null;
  const subject = encodeURIComponent(formData.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  );
  return `mailto:${recipientEmail.trim()}?subject=${subject}&body=${body}`;
}

/**
 * Builds normalized descriptor objects for Email, LinkedIn, and GitHub links
 * so Contact cards and Footer social links share one placeholder-safe path.
 * @param {{ email: string, linkedin: string, github: string }} contact
 */
export function getContactChannels(contact) {
  const emailConfigured = isConfiguredEmail(contact.email);
  const linkedinConfigured = isConfiguredUrl(contact.linkedin);
  const githubConfigured = isConfiguredUrl(contact.github);

  return [
    {
      id: 'email',
      label: 'Email',
      value: contact.email,
      href: emailConfigured ? `mailto:${contact.email.trim()}` : '#contact',
      configured: emailConfigured,
      external: false,
      placeholderKey: 'contact.email',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: contact.linkedin,
      href: linkedinConfigured ? contact.linkedin.trim() : '#contact',
      configured: linkedinConfigured,
      external: true,
      placeholderKey: 'contact.linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: contact.github,
      href: githubConfigured ? contact.github.trim() : '#contact',
      configured: githubConfigured,
      external: true,
      placeholderKey: 'contact.github',
    },
  ];
}
