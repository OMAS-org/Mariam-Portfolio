'use client';

import { Mail } from 'lucide-react';
import type { PortfolioContentData } from '@/types/database';
import { trackPortfolioEvent } from './AnalyticsTracker';
import { TiltCard } from './TiltCard';

interface ContactSectionProps {
  social: PortfolioContentData['social_links'];
  sectionNum: string;
}

export function ContactSection({ social, sectionNum }: ContactSectionProps) {
  const emailHref = social.email ? `mailto:${social.email}` : null;
  const linkedinHref = social.linkedin_url;

  return (
    <section className="section section--sunk" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-intro">
          <header className="section-head">
            <p className="section-kicker">{sectionNum} — Contact</p>
            <h2 className="section-title" id="contact-title">
              Contact
            </h2>
          </header>
          <p className="contact-prompt">{social.contact_prompt}</p>
        </div>

        <div className="contact-cards-grid" aria-label="Contact channels">
          {emailHref && (
            <TiltCard maxTilt={7}>
              <a
                href={emailHref}
                className="contact-vcard"
                aria-label="Email Mariam Sayed"
                onClick={() =>
                  trackPortfolioEvent({
                    event_type: 'social_click',
                    target_label: 'contact:email',
                  })
                }
              >
                <span className="contact-vcard__icon" aria-hidden="true">
                  <Mail size={26} strokeWidth={1.85} />
                </span>
                <span className="contact-vcard__title">Email</span>
              </a>
            </TiltCard>
          )}

          {linkedinHref && (
            <TiltCard maxTilt={7}>
              <a
                href={linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-vcard"
                aria-label="LinkedIn profile of Mariam Sayed"
                onClick={() =>
                  trackPortfolioEvent({
                    event_type: 'social_click',
                    target_label: 'contact:linkedin',
                  })
                }
              >
                <span className="contact-vcard__icon" aria-hidden="true">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <use href="#icon-linkedin" />
                  </svg>
                </span>
                <span className="contact-vcard__title">LinkedIn</span>
              </a>
            </TiltCard>
          )}
        </div>
      </div>
    </section>
  );
}
