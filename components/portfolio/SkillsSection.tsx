import type { PortfolioContentData } from '@/types/database';

interface SkillsSectionProps {
  skills: PortfolioContentData['skills'];
}

const ICONS = ['#icon-code', '#icon-terminal', '#icon-chip', '#icon-layers', '#icon-folder'];

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section className="section section--sunk" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">02 — Skills</p>
          <h2 className="section-title" id="skills-title">
            Skills &amp; tools
          </h2>
          <p className="section-aside">
            Grouped continuous horizontal carousels. Hover or focus pauses motion; reduced-motion settings display static rows.
          </p>
        </header>

        <div className="skills-groups">
          {skills.groups.map((group, groupIndex) => {
            const trackClass = `skills-carousel-track ${
              group.direction === 'right' ? 'scroll-right' : 'scroll-left'
            }${group.slow ? ' scroll-slow' : ''}`;

            return (
              <div className="skills-group" key={group.id} aria-labelledby={`skills-group-${group.id}`}>
                <div className="skills-group__head">
                  <span className="skills-group__num" aria-hidden="true">
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                  <h3 className="skills-group__title" id={`skills-group-${group.id}`}>
                    {group.title}
                  </h3>
                </div>
                <div className="skills-carousel-wrapper">
                  <div className={trackClass}>
                    <div className="skills-slide">
                      {group.items.map((skill, idx) => (
                        <span className="skill-pill" key={`${group.id}-a-${idx}`}>
                          <svg
                            className="icon icon--sm"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <use href={ICONS[(groupIndex + idx) % ICONS.length]} />
                          </svg>
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="skills-slide" aria-hidden="true">
                      {group.items.map((skill, idx) => (
                        <span className="skill-pill" key={`${group.id}-b-${idx}`}>
                          <svg
                            className="icon icon--sm"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >
                            <use href={ICONS[(groupIndex + idx) % ICONS.length]} />
                          </svg>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
