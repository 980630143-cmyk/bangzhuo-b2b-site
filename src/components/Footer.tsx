import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { routeToHash, type Route } from '../hooks/useRouter';
import { BrandMark } from './Icons';

interface FooterProps {
  lang: Lang;
  onNavigate: (next: Route) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = UI_COPY[lang];
  const year = new Date().getFullYear();

  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <a
            href={routeToHash({ page: 'home' })}
            className="brand-lockup footer-lockup"
            onClick={(e) => go(e, { page: 'home' })}
          >
            <BrandMark size={26} />
            <span className="brand-wordmark">
              <strong>{siteConfig.brandName}</strong>
              <span className="brand-sub">
                {lang === 'en' ? siteConfig.companyNameEn : siteConfig.companyNameZh}
              </span>
            </span>
          </a>
          <p className="footer-tagline">{t.footer.tagline}</p>
          {siteConfig.isTestPlaceholder && (
            <span className="footer-test-pill">{t.footer.testTag}</span>
          )}
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href={routeToHash({ page: 'home' })} onClick={(e) => go(e, { page: 'home' })}>
            {lang === 'en' ? 'Home' : '首页'}
          </a>
          <a href={routeToHash({ page: 'products' })} onClick={(e) => go(e, { page: 'products' })}>
            {t.nav.products}
          </a>
          <a href={routeToHash({ page: 'technology' })} onClick={(e) => go(e, { page: 'technology' })}>
            {t.nav.technology}
          </a>
          <a href={routeToHash({ page: 'oem' })} onClick={(e) => go(e, { page: 'oem' })}>
            {lang === 'en' ? 'OEM & Factory' : 'OEM 与工厂'}
          </a>
          <a href={routeToHash({ page: 'rfq' })} onClick={(e) => go(e, { page: 'rfq' })}>
            {t.nav.rfq}
          </a>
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
