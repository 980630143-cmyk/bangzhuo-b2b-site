import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import heroArmorImg from '../assets/images/hero-armor-action.webp';

interface HeroProps {
  lang: Lang;
  scrollY: number;
}

export const Hero: React.FC<HeroProps> = ({ lang, scrollY }) => {
  const t = UI_COPY[lang].hero;
  const parallaxOffset = Math.min(scrollY * 0.16, 110);

  return (
    <section id="top" className="hero-section">
      <div className="hero-media-wrap" aria-hidden="true">
        <img
          src={heroArmorImg}
          alt=""
          width={1344}
          height={756}
          fetchPriority="high"
          decoding="sync"
          className="hero-bg-image"
          style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.06)` }}
        />
        <div className="hero-scrim" />
        <div className="hero-vignette" />
      </div>

      <div className="container hero-content">
        <div className="hero-copy-col hero-entrance">
          <h1 className="hero-headline">{t.headline}</h1>
          <p className="hero-subhead">{t.subhead}</p>
          <div className="hero-cta-row">
            <a href="#catalog" className="btn btn-luminous">
              <span>{t.primaryCta}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="btn-arrow">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </a>
            <a href="#rfq" className="btn btn-glass-dark">
              {t.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      <div className="hero-proof-band">
        <div className="container hero-proof-grid">
          {t.proofItems.map((item) => (
            <div key={item.label} className="proof-cell">
              <span className="proof-value">{item.value}</span>
              <span className="proof-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
