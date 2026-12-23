import React, { useMemo, useState } from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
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

  const t = UI_COPY[lang].catalog;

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

  return (
    <section id="catalog" className="section section-light">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">{t.heading}</h2>
          <p className="section-lead">{t.lead}</p>
        </div>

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

            <label className="search-field">
              <span className="sr-only">{t.searchPlaceholder}</span>
              <IconSearch size={17} className="search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="search-input"
              />
            </label>
          </div>

          <div className="catalog-meta-bar">
            <p className="catalog-count-readout" aria-live="polite">
              {t.showingPrefix} <strong>{filteredProducts.length}</strong> / {PRODUCTS.length}{' '}
              {t.showingSuffix}
            </p>
            {(activeCategory !== 'all' || supplyFilter !== 'all' || query) && (
              <button type="button" className="text-reset-btn" onClick={resetFilters}>
                {t.clearFilters}
              </button>
            )}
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
                    <span className="sku-tag">{product.sku}</span>
                    <span className="badge-stack">
                      {product.bestseller && (
                        <span className="pill-badge pill-amber">{t.badgeBestseller}</span>
                      )}
                      {product.dispatch48h && (
                        <span className="pill-badge pill-dark">{t.badge48h}</span>
                      )}
                    </span>
                  </button>

                  <div className="product-body">
                    <div className="product-cat-line">
                      <span>{CATEGORY_META[product.category][lang]}</span>
                      <span className="spec-chip">{product.specs.thicknessMm} mm</span>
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

                    <p className="product-desc">{product.shortDesc[lang]}</p>

                    <dl className="product-mini-specs">
                      <div>
                        <dt>{t.moqLabel}</dt>
                        <dd>{product.moq}+</dd>
                      </div>
                      <div>
                        <dt>{t.thicknessLabel}</dt>
                        <dd>{product.specs.thicknessMm} mm</dd>
                      </div>
                      <div>
                        <dt>{lang === 'en' ? 'Supply' : '供货'}</dt>
                        <dd>{product.dispatch48h ? t.badge48h : t.badgeOem}</dd>
                      </div>
                    </dl>

                    <div className="product-actions">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onSelectProduct(product)}
                      >
                        {t.viewSpecs}
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${inQuote ? 'btn-added' : 'btn-primary'}`}
                        onClick={() => onToggleQuote(product)}
                        aria-pressed={inQuote}
                      >
                        {inQuote ? <IconCheck size={15} /> : <IconPlus size={15} />}
                        <span>{inQuote ? t.inQuote : t.addToQuote}</span>
                      </button>
                    </div>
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
