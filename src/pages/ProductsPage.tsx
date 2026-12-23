import React, { useEffect, useMemo, useState } from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { IconCheck, IconPlus, IconSearch } from '../components/Icons';

interface ProductsPageProps {
  lang: Lang;
  initialCategory?: ProductCategory;
  quoteSkus: Set<string>;
  onNavigate: (next: Route) => void;
  onToggleQuote: (product: Product) => void;
}

const CATEGORIES: Array<'all' | ProductCategory> = [
  'all',
  'armor-inserts',
  'motorcycle-suits',
  'adult-guards',
  'youth-kids',
];

export const ProductsPage: React.FC<ProductsPageProps> = ({
  lang,
  initialCategory,
  quoteSkus,
  onNavigate,
  onToggleQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>(
    initialCategory ?? 'all'
  );
  const [supplyFilter, setSupplyFilter] = useState<'all' | '48h' | 'oem'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setActiveCategory(initialCategory ?? 'all');
  }, [initialCategory]);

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

  const handleSelectCategory = (cat: 'all' | ProductCategory) => {
    setActiveCategory(cat);
    onNavigate(cat === 'all' ? { page: 'products' } : { page: 'products', category: cat });
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setSupplyFilter('all');
    setQuery('');
    onNavigate({ page: 'products' });
  };

  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <div className="page-view inner-page-light">
      <div className="inner-page-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href={routeToHash({ page: 'home' })} onClick={(e) => go(e, { page: 'home' })}>
              {lang === 'en' ? 'Home' : '首页'}
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{UI_COPY[lang].nav.products}</span>
          </nav>

          <div className="catalog-head-split">
            <div className="section-header">
              <h1 className="inner-page-title">
                {activeCategory === 'all' ? t.heading : CATEGORY_META[activeCategory][lang]}
              </h1>
              <p className="section-lead">
                {activeCategory === 'all'
                  ? t.lead
                  : lang === 'en'
                    ? CATEGORY_META[activeCategory].descEn
                    : CATEGORY_META[activeCategory].descZh}
              </p>
            </div>
            <p className="catalog-count-readout" aria-live="polite">
              {t.showingPrefix} <strong>{filteredProducts.length}</strong> / {PRODUCTS.length}{' '}
              {t.showingSuffix}
            </p>
          </div>
        </div>
      </div>

      <section className="section section-light inner-body-section">
        <div className="container">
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
                    onClick={() => handleSelectCategory(cat)}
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
                      <a
                        href={routeToHash({ page: 'product-detail', sku: product.sku })}
                        className="product-media-btn"
                        aria-label={`${product.name[lang]} — ${t.viewSpecs}`}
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
                          <span className="pill-badge pill-copper">{t.badgeBestseller}</span>
                        )}
                        {product.dispatch48h && (
                          <span className="pill-badge pill-frost">{t.badge48h}</span>
                        )}
                      </div>

                      <div className="stage-quick-bar">
                        <a
                          href={routeToHash({ page: 'product-detail', sku: product.sku })}
                          className="stage-btn stage-btn-ghost"
                          onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                        >
                          {t.viewSpecs}
                        </a>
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

                      <h2 className="product-title">
                        <a
                          href={routeToHash({ page: 'product-detail', sku: product.sku })}
                          className="product-title-btn"
                          onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                        >
                          {product.name[lang]}
                        </a>
                      </h2>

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
    </div>
  );
};
