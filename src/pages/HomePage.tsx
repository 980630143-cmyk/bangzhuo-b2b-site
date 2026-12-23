import React from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { useReveal } from '../hooks/useScrollMotion';
import { IconCheck, IconPlus } from '../components/Icons';
import heroArmorImg from '../assets/images/hero-armor-action.webp';
import techMacroImg from '../assets/images/tech-bzflex-macro.webp';
import catInsertsImg from '../assets/images/prod-armor-inserts.webp';
import catSuitsImg from '../assets/images/prod-moto-suit.webp';
import catAdultImg from '../assets/images/prod-adult-guards.webp';
import catKidsImg from '../assets/images/prod-kids-guards.webp';

interface HomePageProps {
  lang: Lang;
  scrollY: number;
  quoteSkus: Set<string>;
  onNavigate: (next: Route) => void;
  onToggleQuote: (product: Product) => void;
}

const CATEGORY_CARDS: Array<{
  key: ProductCategory;
  image: string;
  count: number;
}> = [
  { key: 'armor-inserts', image: catInsertsImg, count: 4 },
  { key: 'motorcycle-suits', image: catSuitsImg, count: 2 },
  { key: 'adult-guards', image: catAdultImg, count: 3 },
  { key: 'youth-kids', image: catKidsImg, count: 4 },
];

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  scrollY,
  quoteSkus,
  onNavigate,
  onToggleQuote,
}) => {
  const t = UI_COPY[lang];
  const { ref: catRef, visible: catVisible } = useReveal(0.08);
  const { ref: techRef, visible: techVisible } = useReveal(0.1);
  const { ref: featRef, visible: featVisible } = useReveal(0.08);
  const { ref: oemRef, visible: oemVisible } = useReveal(0.1);

  const parallaxOffset = Math.min(scrollY * 0.16, 110);
  const featuredSkus = ['BZ-IP01', 'BZ-MS01', 'BZ-YK01']
    .map((sku) => PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is Product => Boolean(p));

  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="page-view">
      {/* 1. Full-Bleed Editorial Hero */}
      <section className="hero-section">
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
            <h1 className="hero-headline">{t.hero.headline}</h1>
            <p className="hero-subhead">{t.hero.subhead}</p>
            <div className="hero-cta-row">
              <a
                href={routeToHash({ page: 'products' })}
                className="btn btn-luminous"
                onClick={(e) => go(e, { page: 'products' })}
              >
                <span>{t.hero.primaryCta}</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="btn-arrow">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-glass-dark"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        <div className="hero-proof-band">
          <div className="container hero-proof-grid">
            {t.hero.proofItems.map((item) => (
              <div key={item.label} className="proof-cell">
                <span className="proof-value">{item.value}</span>
                <span className="proof-label">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Curated 4-Line Category Portals (Clean Gateway to Catalog) */}
      <section className="section section-light">
        <div ref={catRef} className={`container reveal-group ${catVisible ? 'is-visible' : ''}`}>
          <div className="home-section-head">
            <div>
              <h2 className="section-title">
                {lang === 'en' ? 'Four Export Product Lines' : '四大核心出口产品线'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Select a category to inspect full B2B SKUs, technical datasheets, and ready-stock MOQ options.'
                  : '选择对应品类，进入独立产品中心查看全部型号、工程规格书与现货/定制起订方案。'}
              </p>
            </div>
            <a
              href={routeToHash({ page: 'products' })}
              className="editorial-text-link"
              onClick={(e) => go(e, { page: 'products' })}
            >
              <span>{lang === 'en' ? 'View All 13 SKUs' : '查看全部 13 款产品'}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="category-portal-grid">
            {CATEGORY_CARDS.map((card) => (
              <a
                key={card.key}
                href={routeToHash({ page: 'products', category: card.key })}
                className="portal-card"
                onClick={(e) => go(e, { page: 'products', category: card.key })}
              >
                <div className="portal-media">
                  <img
                    src={card.image}
                    alt={CATEGORY_META[card.key][lang]}
                    width={800}
                    height={1000}
                    decoding="async"
                    className="portal-img"
                  />
                  <div className="portal-scrim" />
                </div>
                <div className="portal-overlay">
                  <span className="mono-metric portal-count">
                    {card.count} {lang === 'en' ? 'SKUs' : '款型号'}
                  </span>
                  <h3 className="portal-title">{CATEGORY_META[card.key][lang]}</h3>
                  <p className="portal-desc">
                    {lang === 'en' ? CATEGORY_META[card.key].descEn : CATEGORY_META[card.key].descZh}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Single Focused Material Science Story Teaser */}
      <section className="section section-dark">
        <div ref={techRef} className={`container reveal-group ${techVisible ? 'is-visible' : ''}`}>
          <div className="home-tech-split">
            <div className="home-tech-copy">
              <h2 className="section-title">{t.tech.heading}</h2>
              <p className="section-lead">{t.tech.lead}</p>
              <div className="home-tech-metrics">
                <div>
                  <span className="metric-big">9–16 mm</span>
                  <span className="metric-cap">
                    {lang === 'en' ? 'Low-profile molded pads' : '轻薄模塑厚度区间'}
                  </span>
                </div>
                <div>
                  <span className="metric-big">-10°C ~ 45°C</span>
                  <span className="metric-cap">
                    {lang === 'en' ? 'All-season temperature stability' : '全季节温域稳定表现'}
                  </span>
                </div>
              </div>
              <div className="home-tech-cta">
                <a
                  href={routeToHash({ page: 'technology' })}
                  className="btn btn-luminous"
                  onClick={(e) => go(e, { page: 'technology' })}
                >
                  <span>{lang === 'en' ? 'Explore BZ-Flex™ Lab & Data' : '进入 BZ-Flex™ 吸能实验室'}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="btn-arrow">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="home-tech-media">
              <img
                src={techMacroImg}
                alt={
                  lang === 'en'
                    ? 'BZ-Flex amber honeycomb viscoelastic polymer pad flexing on dark slate block'
                    : 'BZ-Flex 蜂窝慢回弹吸能护甲弯曲微距实拍'
                }
                width={1152}
                height={864}
                decoding="async"
                className="home-tech-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curated 3 Flagship SKUs (Instead of Dumping All 13 on Homepage) */}
      <section className="section section-light">
        <div ref={featRef} className={`container reveal-group ${featVisible ? 'is-visible' : ''}`}>
          <div className="home-section-head">
            <div>
              <h2 className="section-title">
                {lang === 'en' ? 'Selected B2B Flagships' : '代表性主力款精选'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Our three most-requested programs for international apparel OEMs, moto brands, and youth sport distributors.'
                  : '海外装备品牌商、成衣厂与青少年运动渠道询盘频次最高的三款核心代表作。'}
              </p>
            </div>
            <a
              href={routeToHash({ page: 'products' })}
              className="editorial-text-link"
              onClick={(e) => go(e, { page: 'products' })}
            >
              <span>{lang === 'en' ? 'Open Full Catalog' : '进入完整产品中心'}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="product-grid">
            {featuredSkus.map((product) => {
              const inQuote = quoteSkus.has(product.sku);
              return (
                <article key={product.id} className="product-card">
                  <div className="product-stage">
                    <a
                      href={routeToHash({ page: 'product-detail', sku: product.sku })}
                      className="product-media-btn"
                      aria-label={product.name[lang]}
                      onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt[lang]}
                        width={800}
                        height={1000}
                        decoding="async"
                        className="product-thumb"
                      />
                    </a>
                    <span className="sku-tag">{product.sku}</span>
                    <div className="badge-stack">
                      {product.bestseller && (
                        <span className="pill-badge pill-copper">{t.catalog.badgeBestseller}</span>
                      )}
                      {product.dispatch48h && (
                        <span className="pill-badge pill-frost">{t.catalog.badge48h}</span>
                      )}
                    </div>
                    <div className="stage-quick-bar">
                      <a
                        href={routeToHash({ page: 'product-detail', sku: product.sku })}
                        className="stage-btn stage-btn-ghost"
                        onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                      >
                        {t.catalog.viewSpecs}
                      </a>
                      <button
                        type="button"
                        className={`stage-btn ${inQuote ? 'stage-btn-added' : 'stage-btn-ink'}`}
                        onClick={() => onToggleQuote(product)}
                        aria-pressed={inQuote}
                      >
                        {inQuote ? <IconCheck size={14} /> : <IconPlus size={14} />}
                        <span>{inQuote ? t.catalog.inQuote : t.catalog.addToQuote}</span>
                      </button>
                    </div>
                  </div>
                  <div className="product-body">
                    <div className="product-cat-line">
                      <span>{CATEGORY_META[product.category][lang]}</span>
                      <span className="mono-metric">{product.specs.thicknessMm} mm</span>
                    </div>
                    <h3 className="product-title">
                      <a
                        href={routeToHash({ page: 'product-detail', sku: product.sku })}
                        className="product-title-btn"
                        onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                      >
                        {product.name[lang]}
                      </a>
                    </h3>
                    <p className="product-meta-line tabular">
                      <span>
                        {t.catalog.moqLabel} {product.moq}+
                      </span>
                      <span className="meta-dot" aria-hidden="true" />
                      <span>{product.dispatch48h ? t.catalog.badge48h : t.catalog.badgeOem}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Calm OEM Partnership & Factory CTA Band */}
      <section className="section section-alt">
        <div ref={oemRef} className={`container reveal-group ${oemVisible ? 'is-visible' : ''}`}>
          <div className="home-cta-band">
            <div className="home-cta-copy">
              <h2 className="section-title">
                {lang === 'en'
                  ? 'Direct Factory Manufacturing, Built for Global Brands.'
                  : '源头工厂直连，助力全球装备品牌快速落地。'}
              </h2>
              <p className="section-lead">
                {lang === 'en'
                  ? 'Whether testing demand with 48-hour ready stock or tooling bespoke 3D molded armor for your next apparel line, our Shaanxi facility supports samples in 7–12 days.'
                  : '支持 48 小时现货小单测款，亦支持 7–12 天 3D 专属开模打样与全套 OEM/ODM 贴牌出货。'}
              </p>
            </div>
            <div className="home-cta-actions">
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-primary"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                {lang === 'en' ? 'Start Formal RFQ' : '发起正式询盘'}
              </a>
              <a
                href={routeToHash({ page: 'oem' })}
                className="btn btn-secondary"
                onClick={(e) => go(e, { page: 'oem' })}
              >
                {lang === 'en' ? 'OEM Process & Factory' : '查看定制流程与工厂档案'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
