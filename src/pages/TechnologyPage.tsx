import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { TechnologySection } from '../components/TechnologySection';

interface TechnologyPageProps {
  lang: Lang;
  onNavigate: (next: Route) => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({ lang, onNavigate }) => {
  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="page-view inner-page-dark">
      <div className="inner-page-hero-dark">
        <div className="container">
          <nav className="breadcrumb breadcrumb-dark" aria-label="Breadcrumb">
            <a href={routeToHash({ page: 'home' })} onClick={(e) => go(e, { page: 'home' })}>
              {lang === 'en' ? 'Home' : '首页'}
            </a>
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <span aria-current="page">{UI_COPY[lang].nav.technology}</span>
            </span>
          </nav>
        </div>
      </div>

      <TechnologySection lang={lang} />

      <section className="section section-dark tech-bottom-cta">
        <div className="container">
          <div className="home-cta-band home-cta-band-dark">
            <div className="home-cta-copy">
              <span className="index-code index-code-dark">
                02 / {lang === 'en' ? 'LAB SAMPLE EVALUATION' : '实验室实物样片评估'}
              </span>
              <h2 className="section-title">
                {lang === 'en'
                  ? 'Evaluate BZ-Flex™ Samples in Your Own Lab.'
                  : '申请 BZ-Flex™ 实物样片，亲自测试吸能手感。'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Order sample pads in 9 mm, 12 mm, or 16 mm profiles to test flexibility, breathability, and impact damping alongside your garments.'
                  : '提供 9 mm / 12 mm / 16 mm 多种厚度与硬度实样，方便贵司研发与品控团队现场装衣实测。'}
              </p>
            </div>
            <div className="home-cta-actions">
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-luminous"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                <span>{lang === 'en' ? 'Request Material Samples' : '申请吸能样片'}</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a
                href={routeToHash({ page: 'products', category: 'armor-inserts' })}
                className="btn btn-line-dark"
                onClick={(e) => go(e, { page: 'products', category: 'armor-inserts' })}
              >
                {lang === 'en' ? 'Browse Armor Inserts' : '浏览护甲内胆系列'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
