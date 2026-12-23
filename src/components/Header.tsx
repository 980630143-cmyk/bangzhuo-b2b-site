import React, { useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { BrandMark, IconClipboard, IconClose, IconGlobe, IconMenu } from './Icons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  quoteCount: number;
  onOpenDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  quoteCount,
  onOpenDrawer,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems = [
    { href: '#catalog', label: t.nav.products },
    { href: '#technology', label: t.nav.technology },
    { href: '#oem', label: t.nav.oem },
    { href: '#factory', label: t.nav.factory },
    { href: '#rfq', label: t.nav.rfq },
  ];

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div className="container header-inner">
        <a href="#top" className="brand-lockup" aria-label={`${siteConfig.brandName} Home`}>
          <BrandMark size={28} />
          <span className="brand-wordmark">
            <strong>{siteConfig.brandName}</strong>
            <span className="brand-sub">{lang === 'en' ? 'IMPACT ARMOR' : '邦卓科技护具'}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label="Language switch">
            <IconGlobe size={15} className="lang-globe" />
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'zh' ? 'is-active' : ''}`}
              onClick={() => onToggleLang('zh')}
              aria-pressed={lang === 'zh'}
            >
              中文
            </button>
          </div>

          <button
            type="button"
            className="quote-trigger-btn"
            onClick={onOpenDrawer}
            aria-label={`${t.nav.quoteBasket} (${quoteCount})`}
          >
            <IconClipboard size={17} />
            <span className="quote-trigger-label">{t.nav.quoteBasket}</span>
            <span className={`quote-count ${quoteCount > 0 ? 'has-items' : ''}`}>
              {quoteCount}
            </span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <IconClose size={22} /> : <IconMenu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-nav-panel" className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav-list">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
