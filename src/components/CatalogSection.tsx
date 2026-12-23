import React, { useMemo, useState } from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { useReveal } from '../hooks/useScrollMotion';
import { IconCheck, IconPlus, IconSearch } from './Icons';

interface CatalogSectionProps {
  lang: Lang;
  quoteSkus: Set<string>;
  onSelectProduct: (product: Product) => void;
  onToggleQuote: (product: Product) => void;
}

const CATEGORIES: Array<'all' | ProductCategory> = [
  'all',
  'armor-inserts',
  'motorcycle-suits',
  'adult-guards',
  'youth-kids',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  lang,
  quoteSkus,
  onSelectProduct,
  onToggleQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [supplyFilter, setSupplyFilter] = useState<'all' | '48h' | 'oem'>('all');
  const [query, setQuery] = useState('');
  const { ref: revealRef, visible } = useReveal(0.06);

  const t = UI_COPY[lang].catalog;

  const spotlightInserts = PRODUCTS.find((p) => p.sku === 'BZ-IP01')!;
  const spotlightSuit = PRODUCTS.find((p) => p.sku === 'BZ-MS01')!;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (supplyFilter === '48h' && !p.dispatch48h) return false;
      if (supplyFilter === 'oem' && !p.oemCustom) return false;
      if (!q) return true;
      const haystack = [
        p.sku,
        p.name.en,
        p.name.zh,
        p.shortDesc.en,
        p.shortDesc.zh,
        p.specs.protectionZones.en,
        p.specs.protectionZones.zh,
        ...p.useCases.map((u) => `${u.en} ${u.zh}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, supplyFilter, query]);

  const resetFilters = () => {
    setActiveCategory('all');
    setSupplyFilter('all');
    setQuery('');
  };

  const showSpotlight = activeCategory === 'all' && supplyFilter === 'all' && !query.trim();

  return (
    <section id="catalog" className="section section-light">
      <div
        ref={revealRef}
        className={`container reveal-group ${visible ? 'is-visible' : ''}`}
      >
        <div className="catalog-head-split">
          <div className="section-header">
            <h2 className="section-title">{t.heading}</h2>
            <p className="section-lead">{t.lead}</p>
          </div>
          <p className="catalog-count-readout" aria-live="polite">
            {t.showingPrefix} <strong>{filteredProducts.length}</strong> / {PRODUCTS.length}{' '}
            {t.showingSuffix}
          </p>
        </div>

        {showSpotlight && (
          <div className="editorial-spotlight" aria-label={lang === 'en' ? 'Flagship B2B Lines' : '主力旗舰产品线'}>
            {[spotlightInserts, spotlightSuit].map((item, idx) => (
              <button
                key={item.sku}
                type="button"
                className={`spotlight-tile ${idx === 0 ? 'is-wide' : 'is-tall'}`}
                onClick={() => onSelectProduct(item)}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt[lang]}
                  width={800}
                  height={1000}
                  decoding="async"
                  className="spotlight-img"
                />
                <div className="spotlight-scrim" />
                <div className="spotlight-caption">
                  <span className="spotlight-meta">
                    <span className="mono-metric">{item.sku}</span>
                    <span className="meta-dot" aria-hidden="true" />
                    <span>{CATEGORY_META[item.category][lang]}</span>
                  </span>
                  <h3 className="spotlight-title">{item.name[lang]}</h3>
                  <span className="spotlight-link">
                    {t.viewSpecs}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="13 6 19 12 13 18" />
                    </svg>
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="catalog-controls">
          <div className="category-strip" role="tablist" aria-label="Product category filter">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'all'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              const label =
                cat === 'all' ? t.allCategories : CATEGORY_META[cat][lang];
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`cat-tab ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{label}</span>
                  <span className="cat-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="filter-utility-row">
            <div className="supply-pills" role="group" aria-label="Supply mode filter">
              <button
                type="button"
                className={`supply-pill ${supplyFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setSupplyFilter('all')}
              >
                {t.supplyAll}
              </button>
              <button
                type="button"
                className={`supply-pill ${supplyFilter === '48h' ? 'is-active' : ''}`}
                onClick={() => setSupplyFilter('48h')}
              >
                {t.supply48h}
              </button>
              <button
                type="button"
                className={`supply-pill ${supplyFilter === 'oem' ? 'is-active' : ''}`}
                onClick={() => setSupplyFilter('oem')}
              >
                {t.supplyOem}
              </button>
            </div>

            <div className="search-wrap">
              <label className="search-field">
                <span className="sr-only">{t.searchPlaceholder}</span>
                <IconSearch size={16} className="search-icon" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="search-input"
                />
              </label>
              {(activeCategory !== 'all' || supplyFilter !== 'all' || query) && (
                <button type="button" className="text-reset-btn" onClick={resetFilters}>
                  {t.clearFilters}
                </button>
              )}
            </div>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-catalog">
            <p>{t.noResults}</p>
            <button type="button" className="btn btn-secondary" onClick={resetFilters}>
              {t.clearFilters}
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              const inQuote = quoteSkus.has(product.sku);
              return (
                <article key={product.id} className="product-card">
                  <div className="product-stage">
                    <button
                      type="button"
                      className="product-media-btn"
                      onClick={() => onSelectProduct(product)}
                      aria-label={`${product.name[lang]} — ${t.viewSpecs}`}
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt[lang]}
                        width={800}
                        height={1000}
                        decoding="async"
                        className="product-thumb"
                      />
                    </button>

                    <span className="sku-tag">{product.sku}</span>

                    <div className="badge-stack">
                      {product.bestseller && (
                        <span className="pill-badge pill-copper">{t.badgeBestseller}</span>
                      )}
                      {product.dispatch48h && (
                        <span className="pill-badge pill-frost">{t.badge48h}</span>
                      )}
                    </div>

                    <div className="stage-quick-bar">
                      <button
                        type="button"
                        className="stage-btn stage-btn-ghost"
                        onClick={() => onSelectProduct(product)}
                      >
                        {t.viewSpecs}
                      </button>
                      <button
                        type="button"
                        className={`stage-btn ${inQuote ? 'stage-btn-added' : 'stage-btn-ink'}`}
                        onClick={() => onToggleQuote(product)}
                        aria-pressed={inQuote}
                      >
                        {inQuote ? <IconCheck size={14} /> : <IconPlus size={14} />}
                        <span>{inQuote ? t.inQuote : t.addToQuote}</span>
                      </button>
                    </div>
                  </div>

                  <div className="product-body">
                    <div className="product-cat-line">
                      <span>{CATEGORY_META[product.category][lang]}</span>
                      <span className="mono-metric">{product.specs.thicknessMm} mm</span>
                    </div>

                    <h3 className="product-title">
                      <button
                        type="button"
                        className="product-title-btn"
                        onClick={() => onSelectProduct(product)}
                      >
                        {product.name[lang]}
                      </button>
                    </h3>

                    <p className="product-meta-line tabular">
                      <span>
                        {t.moqLabel} {product.moq}+
                      </span>
                      <span className="meta-dot" aria-hidden="true" />
                      <span>{product.dispatch48h ? t.badge48h : t.badgeOem}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
