import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { InterestIcon, SkillIcon, SparklesIcon } from './Icons';
import { SectionHeader } from './SectionHeader';

/**
 * Technical Skills section with category filter pills, skill cards with
 * vector icons, hover micro-interactions, and Core Interests showcase.
 */
export function Skills({ skillCategories, coreInterests }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [revealRef, isVisible] = useReveal();

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div
        ref={revealRef}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          id="skills-heading"
          kicker="02 // Technical Skills"
          title="Tools, Languages &"
          accentWord="Core Stack"
          subtitle="Technologies I work with across frontend interfaces, backend services, relational and NoSQL databases, and developer tooling."
        />

        <div className="skills-toolbar" role="group" aria-label="Filter skills by category">
          <button
            type="button"
            className={`filter-pill ${selectedCategory === 'all' ? 'is-active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Categories
          </button>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`filter-pill ${selectedCategory === category.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => (
            <article key={category.id} className="card skill-category-card">
              <div className="skill-cat-header">
                <div>
                  <h3 className="skill-cat-title">{category.title}</h3>
                  <p className="skill-cat-subtitle">{category.subtitle}</p>
                </div>
                <span className="skill-count-tag">{category.items.length} skills</span>
              </div>

              <ul className="skill-items-grid">
                {category.items.map((skill) => (
                  <li key={skill.name} className="skill-tile">
                    <span className="skill-tile-icon">
                      <SkillIcon name={skill.icon} size={19} />
                    </span>
                    <span className="skill-tile-name">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div>
          <h3 className="interests-block-title">
            <SparklesIcon size={20} />
            <span>Core Interests</span>
          </h3>

          <div className="interests-grid">
            {coreInterests.map((interest) => (
              <article key={interest.title} className="card interest-card">
                <div className="icon-badge">
                  <InterestIcon name={interest.icon} size={20} />
                </div>
                <h4>{interest.title}</h4>
                <p>{interest.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
