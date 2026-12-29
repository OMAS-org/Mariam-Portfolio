import type { PortfolioContentData } from '@/types/database';

interface FooterSectionProps {
  footer: PortfolioContentData['footer'];
}

export function FooterSection({ footer }: FooterSectionProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner container">
        <div>
          <a className="brand" href="#top" aria-label="Mariam Sayed — back to top">
            <svg className="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              <use href="#mark-mariam" />
            </svg>
            <span className="brand__text">
              <span className="brand__name">Mariam Sayed</span>
              <span className="brand__sub">Portfolio</span>
            </span>
          </a>
          <p className="site-footer__identity">{footer.identity_line}</p>
        </div>
        <p className="site-footer__meta">{footer.meta_note}</p>
      </div>
    </footer>
  );
}
