'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ImageFramingConfig, PortfolioContentData } from '@/types/database';
import { trackPortfolioEvent } from './AnalyticsTracker';
import { FramedImage } from './FramedImage';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  hero: PortfolioContentData['hero'];
  social: PortfolioContentData['social_links'];
  portraitFraming?: ImageFramingConfig | null;
  introOpen: boolean;
}

export function HeroSection({ hero, social, portraitFraming, introOpen }: HeroSectionProps) {
  const phrases = useMemo(
    () => (hero.rotator_phrases.length > 0 ? hero.rotator_phrases : ['Computer Science student']),
    [hero.rotator_phrases]
  );
  const [rotatorText, setRotatorText] = useState(phrases[0]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer = 0;
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    if (reducedMotion.matches || introOpen) {
      return;
    }

    function step() {
      const phrase = phrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        setRotatorText(phrase.slice(0, charIndex));
        if (charIndex >= phrase.length) {
          deleting = true;
          timer = window.setTimeout(step, 1800);
        } else {
          timer = window.setTimeout(step, 68);
        }
        return;
      }
      charIndex -= 1;
      setRotatorText(phrase.slice(0, Math.max(0, charIndex)));
      if (charIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        timer = window.setTimeout(step, 340);
      } else {
        timer = window.setTimeout(step, 34);
      }
    }

    timer = window.setTimeout(() => {
      setRotatorText('');
      timer = window.setTimeout(step, 300);
    }, 200);
    return () => window.clearTimeout(timer);
  }, [introOpen, phrases]);

  const socialItems = [
    { key: 'linkedin', label: 'LinkedIn', icon: '#icon-linkedin', url: social.linkedin_url },
    { key: 'github', label: 'GitHub', icon: '#icon-github', url: social.github_url },
    ...(social.linktree_url
      ? [{ key: 'linktree', label: 'Linktree', icon: '#icon-linktree', url: social.linktree_url }]
      : []),
  ];

  const hasPendingSocials = socialItems.some((item) => !item.url);
  const cvAvailable = Boolean(hero.cv_url && hero.cv_public_approved);

  if (!hero.visible) return null;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            {hero.status_badge}
          </p>

          <h1 className="hero__title" id="hero-title">
            {hero.headline}
            <span className="hero__title-dot" aria-hidden="true">
              .
            </span>
          </h1>

          <p className="hero__rotator" aria-hidden="true">
            <span className="hero__rotator-prefix">01 //</span>
            <span className="hero__rotator-text" id="rotator-text">
              {rotatorText}
            </span>
            <span className="hero__caret" />
          </p>

          <p className="hero__identity">{hero.identity_line}</p>

          <div className="hero__socials" aria-label="Social links">
            {socialItems.map((item) =>
              item.url ? (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  onClick={() =>
                    trackPortfolioEvent({
                      event_type: 'social_click',
                      target_label: `hero:${item.key}`,
                    })
                  }
                >
                  <svg
                    className="icon icon--sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <use href={item.icon} />
                  </svg>
                  <span>{item.label}</span>
                </a>
              ) : (
                <button
                  key={item.key}
                  type="button"
                  className="social-link is-pending"
                  aria-disabled="true"
                  disabled
                  title={`${item.label} URL: [CONTENT NEEDED]`}
                >
                  <svg
                    className="icon icon--sm"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <use href={item.icon} />
                  </svg>
                  <span>{item.label}</span>
                  <span className="sr-only">(placeholder — URL pending)</span>
                </button>
              )
            )}
          </div>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              {hero.primary_cta_label || 'Explore Projects'}
              <svg
                className="icon icon--sm"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <use href="#icon-arrow-down" />
              </svg>
            </a>

            {cvAvailable && hero.cv_url ? (
              <a
                className="btn btn--ghost"
                href={hero.cv_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackPortfolioEvent({
                    event_type: 'social_click',
                    target_label: 'hero:cv_download',
                  })
                }
              >
                <svg
                  className="icon icon--sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <use href="#icon-download" />
                </svg>
                Download CV
              </a>
            ) : (
              <button
                className="btn btn--ghost is-pending"
                type="button"
                aria-disabled="true"
                disabled
                title="CV PDF file: [CONTENT NEEDED]"
              >
                <svg
                  className="icon icon--sm"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <use href="#icon-download" />
                </svg>
                Download CV
              </button>
            )}
          </div>

          {(hasPendingSocials || !cvAvailable) && (
            <p className="hero__placeholder-note">
              Pending social links and CV remain disabled until verified destinations are supplied.
            </p>
          )}
        </div>

        <div className="hero__plate-wrap">
          <TiltCard maxTilt={6}>
            <figure className="portrait-plate">
              {hero.slips[0] && <span className="slip slip--one">{hero.slips[0]}</span>}
              {hero.slips[1] && <span className="slip slip--two">{hero.slips[1]}</span>}
              {hero.slips[2] && <span className="slip slip--three">{hero.slips[2]}</span>}
              <div className="portrait-plate__frame">
                {hero.portrait_url ? (
                  <FramedImage
                    src={hero.portrait_url}
                    alt={hero.portrait_alt || 'Portrait of Mariam Sayed'}
                    framing={portraitFraming}
                  />
                ) : (
                  <>
                    <span className="portrait-plate__meta">
                      <span>Portrait</span>
                      <span>Image unavailable</span>
                    </span>
                    <svg
                      className="portrait-plate__mark"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <use href="#mark-mariam" />
                    </svg>
                    <span className="portrait-plate__arabic" lang="ar" aria-hidden="true">
                      م
                    </span>
                  </>
                )}
              </div>
              <figcaption className="portrait-plate__caption">
                <span></span>
                <span>ℳ💌</span>
              </figcaption>
            </figure>
          </TiltCard>
        </div>
      </div>

      <div className="container hero__footer">
        <span></span>
        <a className="scroll-cue" href="#about">
          <svg
            className="icon icon--sm"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <use href="#icon-arrow-down" />
          </svg>
          <span>Continue to About</span>
        </a>
        <span></span>
      </div>
    </section>
  );
}
