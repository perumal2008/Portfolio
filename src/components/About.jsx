import { useReveal } from '../hooks/useReveal';
import { CheckCircleIcon, GraduationCapIcon, InterestIcon, SparklesIcon, TargetIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

/**
 * About Me section detailing professional introduction, education snapshot,
 * core career interests, and personal software development goals.
 */
export function About({ personal, education, coreInterests }) {
  const [revealRef, isVisible] = useReveal();

  return (
    <section
      id="about"
      className="section section-alt"
      aria-labelledby="about-heading"
    >
      <div
        ref={revealRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          id="about-heading"
          kicker="01 // About Me"
          title="Building Practical Software with a"
          accentWord="Security Mindset"
          subtitle="Bridging full-stack engineering fundamentals with cybersecurity curiosity and continuous learning."
        />

        <div className="about-grid">
          <article className="card about-story-card">
            <p className="about-lead">{personal.introduction}</p>

            <h3 className="about-subheading">
              <TargetIcon size={19} />
              <span>Personal Development Goals</span>
            </h3>

            <ul className="goals-list">
              {personal.goals.map((goal) => (
                <li key={goal} className="goal-item">
                  <span className="goal-icon">
                    <CheckCircleIcon size={17} />
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </article>

          <aside className="about-sidebar" aria-label="Academic and Interest Summary">
            <div className="card about-info-card">
              <div className="about-info-header">
                <div className="icon-badge">
                  <GraduationCapIcon size={20} />
                </div>
                <div>
                  <h3>Academic Profile</h3>
                  <p style={{ fontSize: '0.84rem' }}>{education.university}</p>
                </div>
              </div>

              <dl className="edu-mini-list">
                <div className="edu-mini-row">
                  <dt className="edu-mini-key">Degree</dt>
                  <dd className="edu-mini-val" style={{ margin: 0 }}>
                    B.E. CSE (Cyber Security)
                  </dd>
                </div>
                <div className="edu-mini-row">
                  <dt className="edu-mini-key">Current Year</dt>
                  <dd className="edu-mini-val" style={{ margin: 0 }}>
                    {education.academicYear}
                  </dd>
                </div>
                <div className="edu-mini-row">
                  <dt className="edu-mini-key">CGPA</dt>
                  <dd className="edu-mini-val" style={{ margin: 0 }}>
                    {education.cgpa}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card about-info-card">
              <div className="about-info-header">
                <div className="icon-badge">
                  <SparklesIcon size={20} />
                </div>
                <div>
                  <h3>Career Interests</h3>
                  <p style={{ fontSize: '0.84rem' }}>Core technical focus areas</p>
                </div>
              </div>

              <div className="interest-pill-grid">
                {coreInterests.map((interest) => (
                  <span key={interest.title} className="interest-pill">
                    <InterestIcon name={interest.icon} size={15} />
                    <span>{interest.title}</span>
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
