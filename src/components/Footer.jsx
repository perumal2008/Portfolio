import { getContactChannels, scrollToSection } from '../utils/helpers';
import { ArrowUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

function SocialIcon({ id }) {
  if (id === 'linkedin') return <LinkedInIcon size={18} />;
  if (id === 'github') return <GitHubIcon size={18} />;
  return <MailIcon size={18} />;
}

/**
 * Footer containing copyright details, social media links, and back-to-top navigation.
 */
export function Footer({ personal, contact, onNotify }) {
  const channels = getContactChannels(contact);
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event, channel) => {
    if (!channel.configured) {
      event.preventDefault();
      onNotify(
        `Placeholder active for ${channel.label}. Update "${channel.placeholderKey}" in src/data/portfolioData.js.`
      );
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-copy">
          <strong>{personal.name}</strong>
          <span>
            &copy; {currentYear} {personal.name}. All rights reserved.
          </span>
        </div>

        <div className="footer-actions">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              className="icon-btn"
              target={channel.configured && channel.external ? '_blank' : undefined}
              rel={channel.configured && channel.external ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleLinkClick(e, channel)}
              aria-label={`Footer ${channel.label} link`}
              title={channel.label}
            >
              <SocialIcon id={channel.id} />
            </a>
          ))}

          <button
            type="button"
            className="back-to-top-btn"
            onClick={() => scrollToSection('home')}
            aria-label="Back to top"
          >
            <ArrowUpIcon size={16} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
