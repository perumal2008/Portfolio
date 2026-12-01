import { useEffect, useState } from 'react';
import { getProfileInitials, scrollToSection } from '../utils/helpers';
import { BotIcon, CloseIcon, MenuIcon } from './Icons';

/**
 * Sticky responsive navigation bar featuring a monogram logo with initials,
 * active section indicators, AI assistant trigger, and mobile drawer.
 */
export function Navbar({ personal, navigation, activeSection, onOpenAssistant }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const initials = getProfileInitials(personal);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToSection(sectionId);
  };

  return (
    <header className={`navbar-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label={`${personal.name} - Go to Home section`}
        >
          <span className="brand-monogram" aria-hidden="true">
            {initials}
          </span>
          <span className="brand-meta">
            <span className="brand-name">{personal.name}</span>
            <span className="brand-role">CSE · Cyber Security</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-ai-trigger"
            onClick={onOpenAssistant}
            aria-label="Open Portfolio AI Assistant"
          >
            <BotIcon size={16} />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-nav-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-inner">
          <nav className="mobile-nav-list" aria-label="Mobile Navigation">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
