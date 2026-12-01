import { scrollToSection } from '../utils/helpers';
import { HeroVisual } from './HeroVisual';
import { ArrowRightIcon, MailIcon } from './Icons';

/**
 * Above-the-fold Hero section introducing the student, title, verified academic
 * highlights, primary calls to action, and developer console visual.
 */
export function Hero({ personal, education, skillCategories, onOpenAssistant }) {
  return (
    <section id="home" className="section hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot" aria-hidden="true" />
            <span>{education.university} · {education.academicYear} Student</span>
          </div>

          <p className="hero-greeting">&gt; Hello, I&apos;m</p>
          <h1 id="hero-heading" className="hero-title">
            <span className="gradient-text">{personal.name}</span>
          </h1>

          <p className="hero-role">
            Full-Stack Developer
            <span className="hero-role-separator" aria-hidden="true">|</span>
            Cybersecurity Enthusiast
          </p>

          <p className="hero-description">{personal.heroSummary}</p>

          <div className="hero-cta-row">
            <a
              href="#projects"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
            >
              <span>View My Projects</span>
              <ArrowRightIcon size={18} />
            </a>

            <a
              href="#contact"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
            >
              <MailIcon size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          <div className="hero-highlights" aria-label="Verified Academic Snapshot">
            <div className="hero-stat-pill">
              <span className="hero-stat-label">Specialization</span>
              <span className="hero-stat-value">Cyber Security</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-label">Academic Year</span>
              <span className="hero-stat-value">{education.academicYear}</span>
            </div>
            <div className="hero-stat-pill">
              <span className="hero-stat-label">CGPA</span>
              <span className="hero-stat-value">{education.cgpa} / 10</span>
            </div>
          </div>
        </div>

        <HeroVisual
          personal={personal}
          education={education}
          skillCategories={skillCategories}
          onOpenAssistant={onOpenAssistant}
        />
      </div>
    </section>
  );
}
