import type { PortfolioContentData } from '@/types/database';

interface TimelineSectionProps {
  timeline: PortfolioContentData['timeline'];
}

export function TimelineSection({ timeline }: TimelineSectionProps) {
  if (!timeline.enabled || timeline.entries.length === 0) {
    return null;
  }

  return (
    <section className="section section--sunk" id="timeline" aria-labelledby="timeline-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">04 — Experience</p>
          <h2 className="section-title" id="timeline-title">
            Experience &amp; timeline
          </h2>
          <p className="section-aside">Verified roles, education, and activities.</p>
        </header>

        <div className="timeline">
          {timeline.entries.map((entry, idx) => (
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
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
