import type { PortfolioContentData } from '@/types/database';

interface FooterSectionProps {
  footer: PortfolioContentData['footer'];
  displayName?: string;
  logoUrl?: string;
}

export function FooterSection({
  footer,
  displayName = 'Mariam Sayed',
  logoUrl = '/assets/branding/msr-icon.svg',
}: FooterSectionProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <div>
            <a className="brand" href="#top" aria-label={`${displayName} — back to top`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logoUrl} alt="" className="mark" aria-hidden="true" />
              <span className="brand__text">
                <span className="brand__name">{displayName}</span>
                <span className="brand__sub">Portfolio</span>
              </span>
            </a>
          </div>
          {footer.meta_note && <p className="site-footer__meta">{footer.meta_note}</p>}
        </div>

        <div className="site-footer__bottom">
          © 2026{' '}
          <a
            href="https://engomarabd-elaziz.github.io/My-Portofolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-attribution-link"
          >
            Omar Abdelaziz
          </a>
        </div>
      </div>
    </footer>
  );
}
