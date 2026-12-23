import React, { useEffect, useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { BrandMark, IconClipboard, IconClose, IconMenu } from './Icons';

interface HeaderProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  quoteCount: number;
  scrollProgress: number;
  onOpenDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  quoteCount,
  scrollProgress,
  onOpenDrawer,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = UI_COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#catalog', label: t.nav.products },
    { href: '#technology', label: t.nav.technology },
    { href: '#oem', label: t.nav.oem },
    { href: '#factory', label: t.nav.factory },
    { href: '#rfq', label: t.nav.rfq },
  ];

  return (
    <header className={`site-header ${scrolled || mobileOpen ? 'is-scrolled' : ''}`}>
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div className="container header-inner">
        <a href="#top" className="brand-lockup" aria-label={`${siteConfig.brandName} Home`}>
          <BrandMark size={26} />
          <span className="brand-wordmark">
            <strong>{siteConfig.brandName}</strong>
            <span className="brand-sub">{lang === 'en' ? 'IMPACT LAB' : '邦卓防护科技'}</span>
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
          <div className={`lang-switch is-${lang}`} role="group" aria-label="Language switch">
            <span className="lang-slider" aria-hidden="true" />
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
            <IconClipboard size={16} />
            <span className="quote-trigger-label">{t.nav.quoteBasket}</span>
            <span
              key={quoteCount}
              className={`quote-count ${quoteCount > 0 ? 'has-items is-pop' : ''}`}
            >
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
            {mobileOpen ? <IconClose size={20} /> : <IconMenu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav-panel"
        className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="container mobile-nav-list">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={mobileOpen ? 0 : -1}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};
