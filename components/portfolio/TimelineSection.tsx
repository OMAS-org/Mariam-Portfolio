import type { PortfolioContentData } from '@/types/database';

interface TimelineSectionProps {
  timeline: PortfolioContentData['timeline'];
  sectionNum?: string;
}

export function TimelineSection({ timeline, sectionNum = '05' }: TimelineSectionProps) {
  const visibleEntries = timeline.entries.filter((e) => e.visible !== false);
  if (!timeline.enabled || visibleEntries.length === 0) {
    return null;
  }

  return (
    <section className="section" id="timeline" aria-labelledby="timeline-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">{sectionNum} — Experience &amp; Education</p>
          <h2 className="section-title" id="timeline-title">
            Experience &amp; timeline
          </h2>
        </header>

        <div className="timeline">
          {visibleEntries.map((entry, idx) => (
            <article className="timeline__item" key={entry.id}>
              <div className="timeline__marker" aria-hidden="true">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="paper-card timeline__card">
                <p className="timeline__date">{entry.date_range}</p>
                <h3 className="timeline__role">{entry.role}</h3>
                <p className="timeline__org">
                  {entry.organization}
                  {entry.location ? ` · ${entry.location}` : ''}
                </p>
                {entry.bullets.length > 0 && (
                  <ul className="timeline__list">
                    {entry.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {entry.stack && entry.stack.length > 0 && (
                  <div className="tech-row">
                    {entry.stack.map((tech) => (
                      <span className="tech" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
                {entry.link && (
                  <div className="project-actions" style={{ marginTop: '1rem' }}>
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost"
                    >
                      Verify / Details
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
