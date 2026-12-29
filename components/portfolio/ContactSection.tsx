'use client';

import type { PortfolioContentData } from '@/types/database';
import { trackPortfolioEvent } from './AnalyticsTracker';

interface ContactSectionProps {
  social: PortfolioContentData['social_links'];
  cvUrl: string | null;
  cvApproved: boolean;
  sectionNum: string;
}

export function ContactSection({ social, cvUrl, cvApproved, sectionNum }: ContactSectionProps) {
  const rows = [
    {
      label: 'Email',
      value: social.email,
      href: social.email ? `mailto:${social.email}` : null,
      kind: 'Public address',
      key: 'email',
    },
    {
      label: 'GitHub',
      value: social.github_url,
      href: social.github_url,
      kind: 'Profile URL',
      key: 'github',
    },
    {
      label: 'LinkedIn',
      value: social.linkedin_url,
      href: social.linkedin_url,
      kind: 'Profile URL',
      key: 'linkedin',
    },
    {
      label: 'Linktree',
      value: social.linktree_url,
      href: social.linktree_url,
      kind: 'Profile URL',
      key: 'linktree',
    },
    {
      label: 'CV / résumé',
      value: cvUrl && cvApproved ? 'Download PDF' : null,
      href: cvUrl && cvApproved ? cvUrl : null,
      kind: 'PDF',
      key: 'cv',
    },
  ];

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-intro">
          <header className="section-head">
            <p className="section-kicker">{sectionNum} — Contact</p>
            <h2 className="section-title" id="contact-title">
              Contact
            </h2>
            <p className="section-aside">Direct channels only. No contact form.</p>
          </header>
          <p className="contact-prompt">
            {social.contact_prompt === '[CONTENT NEEDED]' ? (
              <>
                Preferred contact method and how to address Mariam Sayed:{' '}
                <span className="needs">[CONTENT NEEDED]</span>
              </>
            ) : (
              social.contact_prompt
            )}
          </p>
        </div>

        <div>
          <ul className="contact-list" aria-label="Contact channels">
            {rows.map((row) => (
              <li
                key={row.key}
                className={`paper-card contact-row${row.href ? '' : ' is-pending'}`}
              >
                <span className="contact-row__label">{row.label}</span>
                <span className="contact-row__value">
                  {row.href ? (
                    <a
                      href={row.href}
                      target={row.key === 'email' ? undefined : '_blank'}
                      rel={row.key === 'email' ? undefined : 'noopener noreferrer'}
                      onClick={() =>
                        trackPortfolioEvent({
                          event_type: 'social_click',
                          target_label: `contact:${row.key}`,
                        })
                      }
                    >
                      {row.value}
                    </a>
                  ) : (
                    <span className="needs">[CONTENT NEEDED]</span>
                  )}
                </span>
                <span className="contact-row__kind">{row.kind}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
