import React from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { useReveal } from '../hooks/useScrollMotion';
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

const LOOKBOOK_ROWS: Array<{
  num: string;
  key: ProductCategory;
  image: string;
  count: number;
  plateClass: 'plate-1' | 'plate-2' | 'plate-3' | 'plate-4';
}> = [
  { num: '01', key: 'armor-inserts', image: catInsertsImg, count: 4, plateClass: 'plate-1' },
  { num: '02', key: 'motorcycle-suits', image: catSuitsImg, count: 2, plateClass: 'plate-2' },
  { num: '03', key: 'adult-guards', image: catAdultImg, count: 3, plateClass: 'plate-3' },
  { num: '04', key: 'youth-kids', image: catKidsImg, count: 4, plateClass: 'plate-4' },
];

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  scrollY,
  quoteSkus,
  onNavigate,
  onToggleQuote,
}) => {
  const t = UI_COPY[lang];
  const { ref: manifestoRef, visible: manifestoVisible } = useReveal(0.1);
  const { ref: lookbookRef, visible: lookbookVisible } = useReveal(0.05);
  const { ref: techRef, visible: techVisible } = useReveal(0.1);
  const { ref: featRef, visible: featVisible } = useReveal(0.08);
  const { ref: oemRef, visible: oemVisible } = useReveal(0.1);

  const parallaxOffset = Math.min(scrollY * 0.14, 96);
  const featuredSkus = ['BZ-IP03', 'BZ-MS02', 'BZ-KG03']
    .map((sku) => PRODUCTS.find((p) => p.sku === sku))
    .filter((p): p is Product => Boolean(p));

  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="page-view">
      {/* 1. Full-Viewport Architectural Hero (Bottom-Anchored Swiss Composition) */}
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
            style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.05)` }}
          />
          <div className="hero-scrim" />
          <div className="hero-vignette" />
        </div>

        <div className="container hero-stage">
          <div className="hero-bottom-grid hero-entrance">
            <div className="hero-title-col">
              <h1 className="hero-headline">{t.hero.headline}</h1>
              <p className="hero-subhead">{t.hero.subhead}</p>
              <div className="hero-cta-row">
                <a
                  href={routeToHash({ page: 'products' })}
                  className="btn btn-luminous"
                  onClick={(e) => go(e, { page: 'products' })}
                >
                  <span>{t.hero.primaryCta}</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a
                  href={routeToHash({ page: 'rfq' })}
                  className="btn btn-line-dark"
                  onClick={(e) => go(e, { page: 'rfq' })}
                >
                  {t.hero.secondaryCta}
                </a>
              </div>
            </div>

            <dl className="hero-ledger" aria-label={lang === 'en' ? 'Factory credentials' : '工厂关键参数'}>
              {t.hero.proofItems.map((item) => (
                <div key={item.label} className="ledger-row">
                  <dt>{item.label}</dt>
                  <dd className="tabular">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 2. Swiss 12-Column Editorial Manifesto (Silence & Scale Contrast) */}
      <section className="section-manifesto">
        <div
          ref={manifestoRef}
          className={`container swiss-12 reveal-group ${manifestoVisible ? 'is-visible' : ''}`}
        >
          <div className="col-span-3 manifesto-index">
            <span className="index-code">01 / PRINCIPLE</span>
            <p className="index-sub">
              {lang === 'en' ? 'Hanzhong Bangzhuo Technology' : '汉中邦卓科技有限公司'}
            </p>
          </div>
          <div className="col-span-8 col-start-5">
            <p className="manifesto-statement">
              {lang === 'en'
                ? 'Impact protection shouldn’t feel like armor until the millisecond it has to. We formulate non-Newtonian soft polymers directly for global riding and action-sports brands.'
                : '真正高级的护具，在日常运动中隐形如无物，只在撞击发生的毫秒间瞬间锁死吸能。我们面向全球骑行与极限运动品牌，源头直造非牛顿流体慢回弹软甲。'}
            </p>
            <div className="manifesto-links">
              <a
                href={routeToHash({ page: 'technology' })}
                className="arch-link"
                onClick={(e) => go(e, { page: 'technology' })}
              >
                <span>{lang === 'en' ? 'Read Material Engineering' : '深入了解吸能材料工程'}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={routeToHash({ page: 'oem' })}
                className="arch-link"
                onClick={(e) => go(e, { page: 'oem' })}
              >
                <span>{lang === 'en' ? 'OEM / ODM Capabilities' : '查看 OEM / ODM 制造实力'}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric 12-Column Editorial Lookbook (Pure Unmasked Photography!) */}
      <section className="section-lookbook">
        <div
          ref={lookbookRef}
          className={`container reveal-group ${lookbookVisible ? 'is-visible' : ''}`}
        >
          <div className="editorial-bar">
            <span className="index-code">02 / {lang === 'en' ? 'EXPORT COLLECTION' : '出口产品体系'}</span>
            <a
              href={routeToHash({ page: 'products' })}
              className="arch-link"
              onClick={(e) => go(e, { page: 'products' })}
            >
              <span>{lang === 'en' ? 'All 13 B2B SKUs' : '浏览全部 13 款型号'}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="lookbook-spreads">
            {LOOKBOOK_ROWS.map((item) => (
              <a
                key={item.key}
                href={routeToHash({ page: 'products', category: item.key })}
                className={`lookbook-plate ${item.plateClass}`}
                onClick={(e) => go(e, { page: 'products', category: item.key })}
              >
                <div className="plate-frame">
                  <img
                    src={item.image}
                    alt={CATEGORY_META[item.key][lang]}
                    width={800}
                    height={1000}
                    decoding="async"
                    className="plate-img"
                  />
                </div>
                <div className="plate-meta">
                  <div className="plate-meta-top">
                    <span className="mono-metric plate-num">{item.num}</span>
                    <span className="mono-metric plate-sku-count">
                      {item.count} {lang === 'en' ? 'SKUs' : '款型号'}
                    </span>
                  </div>
                  <h2 className="plate-title">{CATEGORY_META[item.key][lang]}</h2>
                  <p className="plate-desc">
                    {lang === 'en' ? CATEGORY_META[item.key].descEn : CATEGORY_META[item.key].descZh}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Full-Bleed Edge-to-Edge 50/50 Material Atelier Split */}
      <section className="bleed-split-section">
        <div
          ref={techRef}
          className={`bleed-split-grid reveal-group ${techVisible ? 'is-visible' : ''}`}
        >
          <div className="bleed-copy-pane">
            <span className="index-code index-code-dark">03 / BZ-FLEX™ POLYMER LAB</span>
            <h2 className="bleed-title">{t.tech.heading}</h2>
            <p className="bleed-lead">{t.tech.lead}</p>

            <dl className="bleed-specs">
              <div>
                <dt>{lang === 'en' ? 'Molded Profile' : '模塑厚度'}</dt>
                <dd className="tabular">9 – 16 mm</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Operating Window' : '适用温域'}</dt>
                <dd className="tabular">-10°C ~ +45°C</dd>
              </div>
              <div>
                <dt>{lang === 'en' ? 'Target Compliance' : '设计对标标准'}</dt>
                <dd>EN 1621-1 / 1621-2</dd>
              </div>
            </dl>

            <a
              href={routeToHash({ page: 'technology' })}
              className="btn btn-luminous"
              onClick={(e) => go(e, { page: 'technology' })}
            >
              <span>{lang === 'en' ? 'Enter Impact Lab' : '进入吸能科技专页'}</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className="bleed-media-pane">
            <img
              src={techMacroImg}
              alt={
                lang === 'en'
                  ? 'BZ-Flex honeycomb viscoelastic polymer pad flexing on dark slate block'
                  : 'BZ-Flex 蜂窝慢回弹吸能护甲弯曲微距实拍'
              }
              width={1152}
              height={864}
              decoding="async"
              className="bleed-img"
            />
          </div>
        </div>
      </section>

      {/* 5. Minimalist 3-Column Flagship Archive (Pure Studio Plates, Zero Overlays) */}
      <section className="section-archive">
        <div
          ref={featRef}
          className={`container reveal-group ${featVisible ? 'is-visible' : ''}`}
        >
          <div className="editorial-bar">
            <span className="index-code">04 / {lang === 'en' ? 'SELECTED FLAGSHIPS' : '精选主力代表作'}</span>
            <a
              href={routeToHash({ page: 'products' })}
              className="arch-link"
              onClick={(e) => go(e, { page: 'products' })}
            >
              <span>{lang === 'en' ? 'Full Catalog' : '完整目录'}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="gallery-grid">
            {featuredSkus.map((product) => {
              const inQuote = quoteSkus.has(product.sku);
              return (
                <article key={product.id} className="gallery-item">
                  <a
                    href={routeToHash({ page: 'product-detail', sku: product.sku })}
                    className="gallery-media"
                    aria-label={product.name[lang]}
                    onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt[lang]}
                      width={800}
                      height={1000}
                      decoding="async"
                      className="gallery-img"
                    />
                  </a>

                  <div className="gallery-caption">
                    <div className="gallery-meta-row">
                      <span className="mono-metric gallery-sku">{product.sku}</span>
                      <span className="mono-metric gallery-dim">
                        {product.specs.thicknessMm} mm · {t.catalog.moqLabel} {product.moq}+
                      </span>
                    </div>

                    <h3 className="gallery-title">
                      <a
                        href={routeToHash({ page: 'product-detail', sku: product.sku })}
                        onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                      >
                        {product.name[lang]}
                      </a>
                    </h3>

                    <div className="gallery-action-row">
                      <a
                        href={routeToHash({ page: 'product-detail', sku: product.sku })}
                        className="gallery-text-action"
                        onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                      >
                        {lang === 'en' ? 'Specification' : '工程规格'} →
                      </a>
                      <button
                        type="button"
                        className={`gallery-quote-btn ${inQuote ? 'is-added' : ''}`}
                        onClick={() => onToggleQuote(product)}
                        aria-pressed={inQuote}
                      >
                        {inQuote
                          ? lang === 'en'
                            ? '✓ In Quote'
                            : '✓ 已选'
                          : lang === 'en'
                            ? '+ Quote'
                            : '+ 询盘'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Architectural Monolith Closing Statement (Full-Width Hairline — No Box!) */}
      <section className="section-closing">
        <div
          ref={oemRef}
          className={`container swiss-12 reveal-group ${oemVisible ? 'is-visible' : ''}`}
        >
          <div className="col-span-3">
            <span className="index-code">05 / {lang === 'en' ? 'PARTNERSHIP' : '源头直连合作'}</span>
          </div>
          <div className="col-span-8 col-start-5">
            <h2 className="closing-headline">
              {lang === 'en'
                ? 'Ready-to-ship stock in 48 hours. Custom 3D molded OEM samples in 7–12 days.'
                : '核心标品 48 小时现货直发，专属 3D 开模 OEM 样品 7–12 天交付。'}
            </h2>
            <div className="closing-actions">
              <a
                href={routeToHash({ page: 'rfq' })}
                className="btn btn-primary"
                onClick={(e) => go(e, { page: 'rfq' })}
              >
                <span>{lang === 'en' ? 'Start Formal RFQ' : '发起正式询盘'}</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href={routeToHash({ page: 'oem' })}
                className="btn btn-secondary"
                onClick={(e) => go(e, { page: 'oem' })}
              >
                {lang === 'en' ? 'OEM Process & Factory Profile' : '查看定制流程与工厂档案'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
