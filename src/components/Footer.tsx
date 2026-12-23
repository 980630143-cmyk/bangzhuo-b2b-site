import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { BrandMark } from './Icons';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="brand-lockup footer-lockup">
            <BrandMark size={26} />
            <span className="brand-wordmark">
              <strong>{siteConfig.brandName}</strong>
              <span className="brand-sub">
                {lang === 'en' ? siteConfig.companyNameEn : siteConfig.companyNameZh}
              </span>
            </span>
          </div>
          <p className="footer-tagline">{t.footer.tagline}</p>
          {siteConfig.isTestPlaceholder && (
            <span className="footer-test-pill">{t.footer.testTag}</span>
          )}
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#catalog">{t.nav.products}</a>
          <a href="#technology">{t.nav.technology}</a>
          <a href="#oem">{t.nav.oem}</a>
          <a href="#factory">{t.nav.factory}</a>
          <a href="#rfq">{t.nav.rfq}</a>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p className="footer-disclaimer">{t.footer.disclaimer}</p>
        <p className="footer-copy">
          © {year} {lang === 'en' ? siteConfig.companyNameEn : siteConfig.companyNameZh}{' '}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
};
