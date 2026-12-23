import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import heroArmorImg from '../assets/images/hero-armor-action.webp';

interface HeroProps {
  lang: Lang;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = UI_COPY[lang].hero;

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
        />
        <div className="hero-scrim" />
      </div>

      <div className="container hero-content">
        <div className="hero-copy-col">
          <h1 className="hero-headline">{t.headline}</h1>
          <p className="hero-subhead">{t.subhead}</p>
          <div className="hero-cta-row">
            <a href="#catalog" className="btn btn-primary">
              {t.primaryCta}
            </a>
            <a href="#rfq" className="btn btn-outline-dark">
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
