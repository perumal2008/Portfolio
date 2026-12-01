import { useReveal } from '../hooks/useReveal';
import { isConfiguredUrl } from '../utils/helpers';
import { CheckCircleIcon, ExternalLinkIcon, GitHubIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

/**
 * Custom decorative wireframe header SVG tailored to each project's domain.
 */
function ProjectWireframe({ type }) {
  if (type === 'ai-edu') {
    return (
      <svg width="240" height="86" viewBox="0 0 240 86" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="228" height="68" rx="10" fill="#0B1120" stroke="rgba(59,130,246,0.4)" />
        <rect x="18" y="22" width="72" height="10" rx="5" fill="rgba(6,182,212,0.45)" />
        <rect x="18" y="39" width="110" height="7" rx="3.5" fill="rgba(148,163,184,0.3)" />
        <rect x="18" y="52" width="90" height="7" rx="3.5" fill="rgba(148,163,184,0.22)" />
        <circle cx="192" cy="44" r="18" fill="rgba(59,130,246,0.16)" stroke="#06B6D4" strokeWidth="1.5" />
        <path d="M185 44h14M192 37v14" stroke="#22D3EE" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="240" height="86" viewBox="0 0 240 86" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="228" height="68" rx="10" fill="#0B1120" stroke="rgba(6,182,212,0.4)" />
      <rect x="18" y="22" width="48" height="20" rx="5" fill="rgba(59,130,246,0.22)" stroke="rgba(59,130,246,0.45)" />
      <rect x="74" y="22" width="48" height="20" rx="5" fill="rgba(6,182,212,0.18)" stroke="rgba(6,182,212,0.45)" />
      <rect x="130" y="22" width="92" height="20" rx="5" fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.25)" />
      <rect x="18" y="50" width="204" height="8" rx="4" fill="rgba(59,130,246,0.24)" />
      <rect x="18" y="63" width="150" height="6" rx="3" fill="rgba(148,163,184,0.25)" />
    </svg>
  );
}

/**
 * Projects section showcasing featured software applications with technology
 * tags and editable GitHub repository links.
 */
export function Projects({ projects, onNotify }) {
  const [revealRef, isVisible] = useReveal();

  const handlePlaceholderRepoClick = (event, project) => {
    event.preventDefault();
    onNotify(
      `Placeholder URL active for ${project.title}. Update "githubUrl" in src/data/portfolioData.js with your repository link.`
    );
  };

  return (
    <section
      id="projects"
      className="section section-alt"
      aria-labelledby="projects-heading"
    >
      <div
        ref={revealRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          id="projects-heading"
          kicker="03 // Featured Projects"
          title="Practical"
          accentWord="Applications"
          subtitle="Full-stack and web-based projects focused on accessibility, structured information organization, and modern software architecture."
        />

        <div className="projects-grid">
          {projects.map((project, index) => {
            const hasLiveRepo = isConfiguredUrl(project.githubUrl);

            return (
              <article key={project.id} className="card project-card">
                <div className="project-visual">
                  <div className="project-visual-top">
                    <span className="project-category-badge">{project.category}</span>
                    <span className="project-index">0{index + 1}</span>
                  </div>

                  <div className="project-wireframe">
                    <ProjectWireframe type={project.visualType} />
                  </div>
                </div>

                <div className="project-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <ul className="project-highlights">
                    {project.highlights.map((item) => (
                      <li key={item} className="project-highlight-item">
                        <CheckCircleIcon size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="project-tech-list" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    {hasLiveRepo ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        aria-label={`View ${project.title} source code on GitHub`}
                      >
                        <GitHubIcon size={18} />
                        <span>View on GitHub</span>
                        <ExternalLinkIcon size={15} />
                      </a>
                    ) : (
                      <a
                        href="#projects"
                        className="btn btn-secondary"
                        onClick={(e) => handlePlaceholderRepoClick(e, project)}
                        aria-label={`${project.title} GitHub repository placeholder`}
                      >
                        <GitHubIcon size={18} />
                        <span>GitHub Repository</span>
                        <ExternalLinkIcon size={15} />
                      </a>
                    )}

                    <span className="repo-hint">
                      {hasLiveRepo ? 'Public Repository' : project.githubUrl}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
