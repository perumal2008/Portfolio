import { useReveal } from '../hooks/useReveal';
import { CheckCircleIcon, GraduationCapIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

/**
 * Education section highlighting degree specialization, Anna University,
 * 2nd Year academic status, and CGPA.
 */
export function Education({ education }) {
  const [revealRef, isVisible] = useReveal();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div
        ref={revealRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          id="education-heading"
          kicker="04 // Education"
          title="Academic"
          accentWord="Foundation"
          subtitle="Undergraduate engineering studies focused on Computer Science and Cyber Security."
        />

        <article className="card education-card">
          <div>
            <span className="edu-degree-pill">
              <GraduationCapIcon size={16} />
              <span>Undergraduate Engineering</span>
            </span>

            <h3 className="edu-title">{education.degree}</h3>
            <p className="edu-university">{education.university}</p>

            <ul className="edu-notes">
              {education.focusNotes.map((note) => (
                <li key={note} className="edu-note-item">
                  <CheckCircleIcon size={16} />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="edu-metrics-panel" aria-label="Academic Standing">
            <div className="edu-metric-box">
              <span className="edu-metric-label">Cumulative GPA</span>
              <span className="edu-metric-value gradient-text">{education.cgpa}</span>
            </div>

            <div className="edu-metric-box">
              <span className="edu-metric-label">Current Academic Status</span>
              <span className="edu-metric-sub">{education.status}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
