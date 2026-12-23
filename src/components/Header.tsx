import React, { useEffect, useState } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { routeToHash, type Route } from '../hooks/useRouter';
import { BrandMark, IconClipboard, IconClose, IconMenu } from './Icons';

interface HeaderProps {
  lang: Lang;
  route: Route;
  onNavigate: (next: Route) => void;
  onToggleLang: (next: Lang) => void;
  quoteCount: number;
  scrollProgress: number;
  onOpenDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  route,
  onNavigate,
  onToggleLang,
  quoteCount,
  scrollProgress,
  onOpenDrawer,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = UI_COPY[lang];

  // Dark translucent header on dark-hero pages (Home & Technology);
  // Crisp alabaster glass header on light inner pages (Products, Detail, OEM, RFQ)
  const isDarkHeroPage = route.page === 'home' || route.page === 'technology';
  const themeClass = isDarkHeroPage ? 'theme-dark' : 'theme-light';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.page]);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const navItems: Array<{ target: Route; label: string; active: boolean }> = [
    {
      target: { page: 'home' },
      label: lang === 'en' ? 'Home' : '首页',
      active: route.page === 'home',
    },
    {
      target: { page: 'products' },
      label: t.nav.products,
      active: route.page === 'products' || route.page === 'product-detail',
    },
    {
      target: { page: 'technology' },
      label: t.nav.technology,
      active: route.page === 'technology',
    },
    {
      target: { page: 'oem' },
      label: lang === 'en' ? 'OEM & Factory' : 'OEM 与工厂',
      active: route.page === 'oem',
    },
    {
      target: { page: 'rfq' },
      label: t.nav.rfq,
      active: route.page === 'rfq',
    },
  ];

  const handleLinkClick = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`site-header ${themeClass} ${scrolled || mobileOpen ? 'is-scrolled' : ''}`}
    >
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div className="container header-inner">
        <a
          href={routeToHash({ page: 'home' })}
          className="brand-lockup"
          aria-label={`${siteConfig.brandName} Home`}
          onClick={(e) => handleLinkClick(e, { page: 'home' })}
        >
          <BrandMark size={26} />
          <span className="brand-wordmark">
            <strong>{siteConfig.brandName}</strong>
            <span className="brand-sub">{lang === 'en' ? 'IMPACT LAB' : '邦卓防护科技'}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={routeToHash(item.target)}
              className={`nav-link ${item.active ? 'is-active' : ''}`}
              aria-current={item.active ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.target)}
            >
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
              key={item.label}
              href={routeToHash(item.target)}
              tabIndex={mobileOpen ? 0 : -1}
              className={`mobile-nav-link ${item.active ? 'is-active' : ''}`}
              aria-current={item.active ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.target)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
};
