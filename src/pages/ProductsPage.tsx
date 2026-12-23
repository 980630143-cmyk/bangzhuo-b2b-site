import React, { useEffect, useMemo, useState } from 'react';
import { CATEGORY_META, PRODUCTS, type Product, type ProductCategory } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { IconSearch } from '../components/Icons';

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
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <span aria-current="page">{UI_COPY[lang].nav.products}</span>
            </span>
          </nav>

          <div className="swiss-12 inner-hero-grid">
            <div className="col-span-8">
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
            <div className="col-span-4 inner-hero-aside">
              <p className="mono-metric catalog-count-readout" aria-live="polite">
                {String(filteredProducts.length).padStart(2, '0')} / {PRODUCTS.length}{' '}
                {lang === 'en' ? 'SKUS INDEXED' : '款在库型号'}
              </p>
            </div>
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
                    <span className="mono-metric cat-count">{String(count).padStart(2, '0')}</span>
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
                  <IconSearch size={15} className="search-icon" />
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
            <div className="gallery-grid">
              {filteredProducts.map((product) => {
                const inQuote = quoteSkus.has(product.sku);
                return (
                  <article key={product.id} className="gallery-item">
                    <a
                      href={routeToHash({ page: 'product-detail', sku: product.sku })}
                      className="gallery-media"
                      aria-label={`${product.name[lang]} — ${t.viewSpecs}`}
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
                          {product.specs.thicknessMm} mm · {product.dispatch48h ? t.badge48h : t.badgeOem}
                        </span>
                      </div>

                      <h2 className="gallery-title">
                        <a
                          href={routeToHash({ page: 'product-detail', sku: product.sku })}
                          onClick={(e) => go(e, { page: 'product-detail', sku: product.sku })}
                        >
                          {product.name[lang]}
                        </a>
                      </h2>

                      <div className="gallery-action-row">
                        <span className="mono-metric gallery-moq">
                          {t.moqLabel} {product.moq}+
                        </span>
                        <button
                          type="button"
                          className={`gallery-quote-btn ${inQuote ? 'is-added' : ''}`}
                          onClick={() => onToggleQuote(product)}
                          aria-pressed={inQuote}
                        >
                          {inQuote
                            ? lang === 'en'
                              ? '✓ In Quote'
                              : '✓ 已加入'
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
          )}
        </div>
      </section>
    </div>
  );
};
