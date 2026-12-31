import type { PortfolioContentData } from '@/types/database';

interface AboutSectionProps {
  about: PortfolioContentData['about'];
  statusBadge: string;
}

export function AboutSection({ about, statusBadge }: AboutSectionProps) {
  if (!about.visible) return null;

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">01 — About</p>
          <h2 className="section-title" id="about-title">
            {about.section_title || 'About'}
          </h2>
        </header>

        <div className="about-grid">
          <div className="about-lead">
            <p className="about-lead__copy">{about.lead_statement}</p>
            <dl className="fact-ledger">
              <div>
                <dt>Name</dt>
                <dd>Mariam Sayed</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{statusBadge}</dd>
              </div>
              <div>
                <dt>Study</dt>
                <dd>Computer Science, Faculty of Computers and Artificial Intelligence, Cairo University</dd>
              </div>
              <div>
                <dt>Year / focus</dt>
                <dd>{about.academic_year ?? <span className="needs">[CONTENT NEEDED]</span>}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{about.languages ?? <span className="needs">[CONTENT NEEDED]</span>}</dd>
              </div>
            </dl>
          </div>

          <article className="paper-card about-note" aria-label="Introduction and areas of interest">
            <h3 className="card-label">Personal introduction</h3>
            <p className="placeholder-copy">
              {about.introduction === '[CONTENT NEEDED]' ? (
                <span className="needs">[CONTENT NEEDED]</span>
              ) : (
                about.introduction
              )}
            </p>
            <hr className="rule" />
            <h3 className="card-label">Areas of interest &amp; focus</h3>
            <p className="placeholder-copy">
              {about.interests_and_goals === '[CONTENT NEEDED]' ? (
                <span className="needs">[CONTENT NEEDED]</span>
              ) : (
                about.interests_and_goals
              )}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
