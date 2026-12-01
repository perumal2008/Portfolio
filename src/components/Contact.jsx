import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { buildMailtoLink, getContactChannels } from '../utils/helpers';
import {
  CheckCircleIcon,
  CopyIcon,
  ExternalLinkIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  SendIcon,
} from './Icons';
import { SectionHeader } from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function ChannelIcon({ id }) {
  if (id === 'linkedin') return <LinkedInIcon size={20} />;
  if (id === 'github') return <GitHubIcon size={20} />;
  return <MailIcon size={20} />;
}

/**
 * Validates contact form fields and returns an errors map.
 */
function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedSubject.length < 3) {
    errors.subject = 'Please enter a short subject (at least 3 characters).';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return errors;
}

/**
 * Contact section combining direct profile contact channels (using safe
 * placeholders until configured) and a frontend-validated contact form.
 */
export function Contact({ contact, onNotify }) {
  const [revealRef, isVisible] = useReveal();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const channels = getContactChannels(contact);

  const handleCopy = async (channel) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(channel.value);
        onNotify(`${channel.label} copied to clipboard.`);
      } else {
        onNotify(`${channel.label}: ${channel.value}`);
      }
    } catch {
      onNotify(`${channel.label}: ${channel.value}`);
    }
  };

  const handleChannelClick = (event, channel) => {
    if (!channel.configured) {
      event.preventDefault();
      onNotify(
        `Placeholder active for ${channel.label}. Update "${channel.placeholderKey}" in src/data/portfolioData.js.`
      );
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...formData, [name]: value };
    setFormData(nextValues);

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      onNotify('Please fix the highlighted fields in the contact form.');
      return;
    }

    setSubmittedData({ ...formData });
    setFormData(INITIAL_FORM);
    setTouched({});
    setErrors({});
    onNotify('Message validated and prepared.');
  };

  const mailtoHref = submittedData ? buildMailtoLink(contact.email, submittedData) : null;

  return (
    <section
      id="contact"
      className="section section-alt"
      aria-labelledby="contact-heading"
    >
      <div
        ref={revealRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          id="contact-heading"
          kicker="05 // Contact"
          title="Let&apos;s"
          accentWord="Connect"
          subtitle="Open to software development internships, collaborative projects, and learning opportunities in full-stack engineering and cybersecurity."
        />

        <div className="contact-grid">
          <div className="contact-info-panel">
            {channels.map((channel) => (
              <div key={channel.id} className="card contact-channel-card">
                <div className="contact-channel-left">
                  <div className="icon-badge">
                    <ChannelIcon id={channel.id} />
                  </div>
                  <div className="contact-channel-text">
                    <span className="contact-channel-label">{channel.label}</span>
                    <span className="contact-channel-value">{channel.value}</span>
                  </div>
                </div>

                <div className="contact-channel-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => handleCopy(channel)}
                    aria-label={`Copy ${channel.label}`}
                    title={`Copy ${channel.label}`}
                  >
                    <CopyIcon size={16} />
                  </button>

                  <a
                    href={channel.href}
                    className="icon-btn"
                    target={channel.configured && channel.external ? '_blank' : undefined}
                    rel={channel.configured && channel.external ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleChannelClick(e, channel)}
                    aria-label={`Open ${channel.label}`}
                    title={`Open ${channel.label}`}
                  >
                    <ExternalLinkIcon size={16} />
                  </a>
                </div>
              </div>
            ))}

            <div className="contact-note-box">
              {channels.some((channel) => !channel.configured) ? (
                <>
                  Update remaining placeholder links in <code>src/data/portfolioData.js</code> before
                  deploying.
                </>
              ) : (
                <>
                  Direct email, LinkedIn, and GitHub links are active — feel free to reach out
                  through any channel or the inquiry form.
                </>
              )}
            </div>
          </div>

          <div className="card contact-form-card">
            {submittedData ? (
              <div className="form-status-banner" role="status" aria-live="polite">
                <h4>
                  <CheckCircleIcon size={18} /> Message Ready
                </h4>
                <p>
                  Thank you, <strong>{submittedData.name}</strong>. Your inquiry (&ldquo;{submittedData.subject}&rdquo;) passed frontend validation.
                  {mailtoHref
                    ? ' Click below to send it directly with your email client.'
                    : ' Configure your email in src/data/portfolioData.js to enable one-click email launch.'}
                </p>
                <div className="form-status-actions">
                  {mailtoHref && (
                    <a href={mailtoHref} className="btn btn-primary">
                      <MailIcon size={16} />
                      <span>Open in Email Client</span>
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmittedData(null)}
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate aria-label="Contact Form">
                <div className="form-row-two">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className={`form-control ${errors.name ? 'has-error' : ''}`}
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      required
                    />
                    {errors.name && (
                      <span id="error-name" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className={`form-control ${errors.email ? 'has-error' : ''}`}
                      placeholder="you@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      required
                    />
                    {errors.email && (
                      <span id="error-email" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className={`form-control ${errors.subject ? 'has-error' : ''}`}
                    placeholder="Internship inquiry or project collaboration"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    required
                  />
                  {errors.subject && (
                    <span id="error-subject" className="field-error" role="alert">
                      {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className={`form-control form-textarea ${errors.message ? 'has-error' : ''}`}
                    placeholder="Share details about your opportunity or project..."
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    required
                  />
                  {errors.message && (
                    <span id="error-message" className="field-error" role="alert">
                      {errors.message}
                    </span>
                  )}
                </div>

                <div>
                  <button type="submit" className="btn btn-primary">
                    <SendIcon size={17} />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
