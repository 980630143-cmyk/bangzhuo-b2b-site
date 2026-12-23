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
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <span aria-current="page">{lang === 'en' ? 'OEM & Factory' : 'OEM 与工厂'}</span>
            </span>
          </nav>
        </div>
      </div>

      <OemFactorySection lang={lang} />

      <section className="section-closing">
        <div className="container swiss-12">
          <div className="col-span-3">
            <span className="index-code">02 / {lang === 'en' ? 'START PROGRAM' : '启动定制项目'}</span>
          </div>
          <div className="col-span-8 col-start-5">
            <h2 className="closing-headline">
              {lang === 'en'
                ? 'Send your pocket CAD or target MOQ for a tooling and FOB breakdown within 12 hours.'
                : '发来护甲袋尺寸、3D 图纸或目标采购量，12 小时内提供开模周期与阶梯 FOB 方案。'}
            </h2>
            <div className="closing-actions">
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-primary"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                <span>{lang === 'en' ? 'Open RFQ Workspace' : '进入询盘中心'}</span>
                <span aria-hidden="true">→</span>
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
