'use client';

import { useMemo, useState } from 'react';
import type { CertificateRecord } from '@/types/database';
import { AmbientBackground } from './AmbientBackground';
import { trackPortfolioEvent } from './AnalyticsTracker';
import { BackToTop } from './BackToTop';
import { CustomCursor } from './CustomCursor';
import { FooterSection } from './FooterSection';
import { Navbar } from './Navbar';
import { SvgSprite } from './SvgSprite';
import { TiltCard } from './TiltCard';

interface CertificatesGalleryProps {
  certificates: CertificateRecord[];
}

export function CertificatesGallery({ certificates }: CertificatesGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const cert of certificates) {
      counts.set(cert.category, (counts.get(cert.category) ?? 0) + 1);
    }
    return [
      { name: 'All', count: certificates.length },
      ...Array.from(counts.entries()).map(([name, count]) => ({ name, count })),
    ];
  }, [certificates]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return certificates;
    return certificates.filter((cert) => cert.category === selectedCategory);
  }, [certificates, selectedCategory]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SvgSprite />
      <AmbientBackground />
      <Navbar visible={true} showTimeline={false} certificatesOnly={true} />
      <CustomCursor />

      <main id="main-content" tabIndex={-1} style={{ paddingTop: 'calc(var(--navbar-h) + 2rem)' }}>
        <section className="section" aria-labelledby="certs-page-title">
          <div className="container">
            <header className="section-head">
              <p className="section-kicker">Credentials &amp; Training</p>
              <h1 className="section-title" id="certs-page-title">
                Certificates Gallery
              </h1>
              <p className="section-aside">
                {certificates.length} supplied certificates across software testing, backend engineering, AI, and data analysis. Dates and verification links are shown only where confirmed.
              </p>
            </header>

            <div className="cert-layout">
              <aside className="cert-sidebar" aria-label="Certificate categories">
                <p className="cert-sidebar__title">Categories</p>
                <div className="cert-sidebar__list" role="group" aria-label="Filter certificates by category">
                  {categoryCounts.map((cat) => {
                    const active = selectedCategory === cat.name;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        className={`cert-cat-btn${active ? ' is-active' : ''}`}
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(cat.name)}
                      >
                        <span>{cat.name}</span>
                        <span className="cert-cat-count">{cat.count}</span>
                      </button>
                    );
                  })}
                </div>
              </aside>

              <div>
                {filtered.length === 0 ? (
                  <div className="paper-card" style={{ padding: '2rem' }}>
                    <p>No certificates found in this category.</p>
                  </div>
                ) : (
                  <div className="cert-grid">
                    {filtered.map((cert) => (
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
                                <span>PDF Document</span>
                              </div>
                            )}
                            {cert.is_featured && (
                              <span className="cert-card__featured">Featured</span>
                            )}
                          </div>

                          <div className="cert-card__body">
                            <div className="cert-card__meta">
                              <span>{cert.category}</span>
                              {cert.issue_date && (
                                <span className="cert-card__date">{cert.issue_date}</span>
                              )}
                            </div>
                            <h2 className="cert-card__title">{cert.title}</h2>
                            <p className="cert-card__issuer">{cert.issuer}</p>
                            {cert.description && (
                              <p className="admin-subtitle">{cert.description}</p>
                            )}

                            <div className="cert-card__actions">
                              <a
                                href={cert.file_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn--primary"
                                onClick={() =>
                                  trackPortfolioEvent({
                                    event_type: 'certificate_click',
                                    target_label: `gallery:${cert.title}`,
                                  })
                                }
                              >
                                Open Original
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
                                  Issuer Link
                                </a>
                              )}
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection footer={{ identity_line: '', meta_note: '' }} />
      <BackToTop />
    </>
  );
}
