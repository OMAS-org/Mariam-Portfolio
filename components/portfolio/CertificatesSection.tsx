'use client';

import Link from 'next/link';
import type { CertificateRecord, PortfolioContentData } from '@/types/database';
import { trackPortfolioEvent } from './AnalyticsTracker';
import { TiltCard } from './TiltCard';

interface CertificatesSectionProps {
  certificates: CertificateRecord[];
  config: PortfolioContentData['certificates'];
  sectionNum?: string;
}

export function CertificatesSection({
  certificates,
  config,
  sectionNum = '04',
}: CertificatesSectionProps) {
  if (!config.visible) return null;

  const featured = certificates.filter((c) => c.is_featured).slice(0, 4);
  const displayList = featured.length > 0 ? featured : certificates.slice(0, 4);

  if (displayList.length === 0) return null;

  return (
    <section className="section section--sunk" id="certificates" aria-labelledby="certificates-title">
      <div className="container">
        <header className="section-head">
          <p className="section-kicker">{sectionNum} — Certificates</p>
          <h2 className="section-title" id="certificates-title">
            {config.section_title}
          </h2>
          
        </header>

        <div className="cert-grid">
          {displayList.map((cert) => (
            <TiltCard key={cert.id} maxTilt={6}>
              <article className="paper-card cert-card">
                <div className="cert-card__preview">
                  {cert.preview_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cert.preview_url}
                      alt={`${cert.title} certificate from ${cert.issuer}`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="cert-card__pdf-badge">
                      <svg
                        className="icon"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <use href="#icon-folder" />
                      </svg>
                      <span>PDF Certificate</span>
                    </div>
                  )}
                  {cert.is_featured && <span className="cert-card__featured">Featured</span>}
                </div>

                <div className="cert-card__body">
                  <div className="cert-card__meta">
                    <span>{cert.category}</span>
                    {cert.issue_date && <span className="cert-card__date">{cert.issue_date}</span>}
                  </div>
                  <h3 className="cert-card__title">{cert.title}</h3>
                  <p className="cert-card__issuer">{cert.issuer}</p>

                  <div className="cert-card__actions">
                    <a
                      href={cert.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                      onClick={() =>
                        trackPortfolioEvent({
                          event_type: 'certificate_click',
                          target_label: `featured:${cert.title}`,
                        })
                      }
                    >
                      View Certificate
                      <svg
                        className="icon icon--sm"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <use href="#icon-external" />
                      </svg>
                    </a>
                    {cert.verification_url && (
                      <a
                        href={cert.verification_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn--ghost"
                        onClick={() =>
                          trackPortfolioEvent({
                            event_type: 'certificate_click',
                            target_label: `verify:${cert.title}`,
                          })
                        }
                      >
                        Verify
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>

        <aside className="paper-card cert-cta-wrap">
          <div>
            <p className="project-index">Complete Archive · {certificates.length} Credentials</p>
            <h3 className="github-cta__title">
              Browse all verified courses, specializations, and diplomas
            </h3>
          </div>
          <Link href="/certificates" className="btn btn--primary">
            {config.cta_label || 'Explore All Certificates'}
            <svg
              className="icon icon--sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <use href="#icon-arrow-right" />
            </svg>
          </Link>
        </aside>
      </div>
    </section>
  );
}
