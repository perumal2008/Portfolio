/**
 * Reusable section header with eyebrow kicker, gradient-accented heading,
 * and optional descriptive subtitle.
 */
export function SectionHeader({ id, kicker, title, accentWord, subtitle }) {
  return (
    <header className="section-header">
      <span className="section-kicker">{kicker}</span>
      <h2 id={id} className="section-title">
        {title}{' '}
        {accentWord ? <span className="gradient-text">{accentWord}</span> : null}
      </h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </header>
  );
}
