import React from 'react';
import { type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { OemFactorySection } from '../components/OemFactorySection';

interface OemPageProps {
  lang: Lang;
  onNavigate: (next: Route) => void;
}

export const OemPage: React.FC<OemPageProps> = ({ lang, onNavigate }) => {
  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="page-view inner-page-light">
      <div className="inner-page-hero inner-page-hero-alt">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href={routeToHash({ page: 'home' })} onClick={(e) => go(e, { page: 'home' })}>
              {lang === 'en' ? 'Home' : '首页'}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{lang === 'en' ? 'OEM & Factory' : 'OEM 与工厂'}</span>
          </nav>
        </div>
      </div>

      <OemFactorySection lang={lang} />

      <section className="section section-light">
        <div className="container">
          <div className="home-cta-band">
            <div className="home-cta-copy">
              <h2 className="section-title">
                {lang === 'en' ? 'Ready to Start Your OEM Program?' : '准备启动你的专属 OEM / ODM 项目？'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Send us your pocket dimensions, CAD file, or target MOQ and receive a complete tooling & FOB breakdown.'
                  : '发来护甲袋尺寸、3D 图纸或目标采购量，我们将在 12 小时内给出开模周期与阶梯 FOB 方案。'}
              </p>
            </div>
            <div className="home-cta-actions">
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-primary"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                {lang === 'en' ? 'Open RFQ Workspace' : '进入询盘中心'}
              </a>
              <a
                href={routeToHash({ page: 'products' })}
                className="btn btn-secondary"
                onClick={(e) => go(e, { page: 'products' })}
              >
                {lang === 'en' ? 'Browse Ready-Stock SKUs' : '查看现货标品'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
