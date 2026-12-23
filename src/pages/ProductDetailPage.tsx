import React, { useEffect, useState } from 'react';
import { CATEGORY_META, PRODUCTS, type Product } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { routeToHash, type Route } from '../hooks/useRouter';
import { IconCheck, IconDownload, IconPlus } from '../components/Icons';

interface ProductDetailPageProps {
  sku: string;
  lang: Lang;
  quoteSkus: Set<string>;
  getQty: (sku: string) => number;
  onNavigate: (next: Route) => void;
  onAddOrUpdate: (product: Product, qty: number) => void;
  onToggleQuote: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  sku,
  lang,
  quoteSkus,
  getQty,
  onNavigate,
  onAddOrUpdate,
  onToggleQuote,
}) => {
  const product = PRODUCTS.find((p) => p.sku.toUpperCase() === sku.toUpperCase()) ?? PRODUCTS[0];
  const currentQty = getQty(product.sku);

  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [qty, setQty] = useState<number>(currentQty > 0 ? currentQty : product.moq);

  useEffect(() => {
    setQty(currentQty > 0 ? currentQty : product.moq);
  }, [product.sku, product.moq, currentQty]);

  const t = UI_COPY[lang].modal;
  const catT = UI_COPY[lang].catalog;

  const thicknessText =
    unit === 'metric'
      ? `${product.specs.thicknessMm} mm`
      : `${(product.specs.thicknessMm / 25.4).toFixed(2)} in`;

  const weightText =
    unit === 'metric'
      ? `${product.specs.weightGrams} g`
      : `${(product.specs.weightGrams / 28.3495).toFixed(1)} oz`;

  const tempRangeText =
    unit === 'metric'
      ? product.specs.tempRangeC
      : product.specs.tempRangeC.replace(
          /([+-]?\d+)°C/g,
          (_, c) => `${Math.round((Number(c) * 9) / 5 + 32)}°F`
        );

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.sku !== product.sku
  ).slice(0, 3);

  const go = (e: React.MouseEvent, target: Route) => {
    e.preventDefault();
    onNavigate(target);
  };

  const handleDownloadSpecSheet = () => {
    const html = `<!DOCTYPE html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8" />
<title>${product.sku} — ${product.name[lang]} | ${siteConfig.brandName} Technical Datasheet</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #090A0C; max-width: 800px; margin: 36px auto; padding: 0 24px; line-height: 1.6; }
  header { border-bottom: 1px solid #090A0C; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: baseline; }
  h1 { font-size: 22px; margin: 4px 0 0; font-weight: 500; }
  .sku { font-weight: 600; color: #C84B12; font-family: monospace; font-size: 13px; }
  table { width: 100%; border-collapse: collapse; margin: 20px 0; }
  th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #E5E7EB; font-size: 14px; }
  th { width: 34%; color: #5C626E; font-weight: 500; }
  ul { padding-left: 20px; }
  footer { margin-top: 32px; padding-top: 14px; border-top: 1px solid #D1D5DB; font-size: 12px; color: #5C626E; }
</style>
</head>
<body>
  <header>
    <div>
      <div class="sku">${siteConfig.brandName} · SKU ${product.sku}</div>
      <h1>${product.name[lang]}</h1>
    </div>
    <div>${siteConfig.companyNameEn}</div>
  </header>
  <p>${product.shortDesc[lang]}</p>
  <h2>${t.specsTitle}</h2>
  <table>
    <tr><th>${t.specRows.material}</th><td>${product.specs.material[lang]}</td></tr>
    <tr><th>${t.specRows.outerFabric}</th><td>${product.specs.outerFabric[lang]}</td></tr>
    <tr><th>${t.specRows.thickness}</th><td>${product.specs.thicknessMm} mm (${(product.specs.thicknessMm / 25.4).toFixed(2)} in)</td></tr>
    <tr><th>${t.specRows.weight}</th><td>${product.specs.weightGrams} g (${(product.specs.weightGrams / 28.3495).toFixed(1)} oz)</td></tr>
    <tr><th>${t.specRows.dimensions}</th><td>${product.specs.dimensionsMm}</td></tr>
    <tr><th>${t.specRows.tempRange}</th><td>${product.specs.tempRangeC}</td></tr>
    <tr><th>${t.specRows.zones}</th><td>${product.specs.protectionZones[lang]}</td></tr>
    <tr><th>${t.specRows.standard}</th><td>${product.specs.targetStandard[lang]}</td></tr>
    <tr><th>MOQ</th><td>${product.moq}+ (${product.fobTierNote[lang]})</td></tr>
    <tr><th>${t.specRows.packaging}</th><td>${product.packaging[lang]}</td></tr>
  </table>
  <h2>${t.oemTitle}</h2>
  <ul>${product.customizationOptions.map((c) => `<li>${c[lang]}</li>`).join('')}</ul>
  <footer>${siteConfig.companyNameEn} (${siteConfig.companyNameZh}) · ${siteConfig.locationEn} · ${UI_COPY[lang].footer.disclaimer}</footer>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.sku}-${product.id}-datasheet.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-view inner-page-light">
      <div className="pdp-top-band">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <a href={routeToHash({ page: 'home' })} onClick={(e) => go(e, { page: 'home' })}>
              {lang === 'en' ? 'Home' : '首页'}
            </a>
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <a href={routeToHash({ page: 'products' })} onClick={(e) => go(e, { page: 'products' })}>
                {UI_COPY[lang].nav.products}
              </a>
            </span>
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <a
                href={routeToHash({ page: 'products', category: product.category })}
                onClick={(e) => go(e, { page: 'products', category: product.category })}
              >
                {CATEGORY_META[product.category][lang]}
              </a>
            </span>
            <span className="crumb-pair">
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="mono-metric">
                {product.sku}
              </span>
            </span>
          </nav>
        </div>
      </div>

      <section className="section section-light pdp-main-section">
        <div className="container pdp-grid">
          {/* Left Sticky Pure Studio Plate (Zero stickers or clutter) */}
          <div className="pdp-media-col">
            <div className="pdp-image-stage">
              <img
                src={product.image}
                alt={product.imageAlt[lang]}
                width={800}
                height={1000}
                className="pdp-hero-img"
              />
            </div>

            <div className="pdp-plate-footer">
              <div className="pdp-usecase-line">
                {product.useCases.map((u) => (
                  <span key={u.en} className="mono-metric usecase-tag">
                    {u[lang]}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="arch-link pdp-dl-btn"
                onClick={handleDownloadSpecSheet}
              >
                <IconDownload size={14} />
                <span>{t.downloadSheet}</span>
              </button>
            </div>
          </div>

          {/* Right Swiss Architectural Engineering Dossier */}
          <div className="pdp-spec-col">
            <div className="pdp-meta-strip">
              <span className="mono-metric sku-inline">{product.sku}</span>
              <span className="meta-dot" aria-hidden="true" />
              <span>{CATEGORY_META[product.category][lang]}</span>
              <span className="meta-dot" aria-hidden="true" />
              <span>{product.fobTierNote[lang]}</span>
            </div>

            <h1 className="pdp-title">{product.name[lang]}</h1>
            <p className="pdp-lead">{product.shortDesc[lang]}</p>

            {/* Razor-clean hairline B2B Inquiry Action Block */}
            <div className="pdp-action-panel">
              <div className="pdp-action-top">
                <label className="modal-qty-field">
                  <span className="mono-metric">{t.qtyLabel}</span>
                  <input
                    type="number"
                    min={1}
                    step={10}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="qty-input"
                  />
                </label>
                <span className="mono-metric pdp-moq-note">
                  {catT.moqLabel} {product.moq}+ · {product.dispatch48h ? catT.badge48h : catT.badgeOem}
                </span>
              </div>
              <div className="pdp-action-btns">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onAddOrUpdate(product, qty)}
                >
                  {currentQty > 0 ? <IconCheck size={15} /> : <IconPlus size={15} />}
                  <span>{currentQty > 0 ? t.updateBtn : t.addBtn}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    if (currentQty === 0) onAddOrUpdate(product, qty);
                    onNavigate({ page: 'rfq' });
                  }}
                >
                  {t.inquireNow}
                </button>
              </div>
            </div>

            <div className="pdp-section-block">
              <h2 className="mono-metric pdp-section-label">{t.highlightsTitle}</h2>
              <ul className="modal-bullet-list">
                {product.keyHighlights.map((h) => (
                  <li key={h.en}>
                    <span className="bullet-dash" aria-hidden="true">—</span>
                    <span>{h[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pdp-section-block">
              <div className="spec-heading-row">
                <h2 className="mono-metric pdp-section-label">{t.specsTitle}</h2>
                <div className="unit-toggle" role="group" aria-label="Unit system">
                  <button
                    type="button"
                    className={`unit-btn ${unit === 'metric' ? 'is-active' : ''}`}
                    onClick={() => setUnit('metric')}
                  >
                    {t.unitMetric}
                  </button>
                  <button
                    type="button"
                    className={`unit-btn ${unit === 'imperial' ? 'is-active' : ''}`}
                    onClick={() => setUnit('imperial')}
                  >
                    {t.unitImperial}
                  </button>
                </div>
              </div>

              <table className="detail-spec-table">
                <tbody>
                  <tr>
                    <th scope="row">{t.specRows.material}</th>
                    <td>{product.specs.material[lang]}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.outerFabric}</th>
                    <td>{product.specs.outerFabric[lang]}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.thickness}</th>
                    <td className="tabular">{thicknessText}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.weight}</th>
                    <td className="tabular">{weightText}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.dimensions}</th>
                    <td className="tabular">{product.specs.dimensionsMm}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.tempRange}</th>
                    <td className="tabular">{tempRangeText}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.zones}</th>
                    <td>{product.specs.protectionZones[lang]}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.standard}</th>
                    <td>{product.specs.targetStandard[lang]}</td>
                  </tr>
                  <tr>
                    <th scope="row">{t.specRows.packaging}</th>
                    <td>{product.packaging[lang]}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="pdp-section-block">
              <h2 className="mono-metric pdp-section-label">{t.oemTitle}</h2>
              <ul className="oem-line-list">
                {product.customizationOptions.map((opt) => (
                  <li key={opt.en}>{opt[lang]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-archive section-archive-alt">
          <div className="container">
            <div className="editorial-bar">
              <span className="index-code">
                {lang === 'en' ? 'MORE IN THIS LINE' : '同系列其他型号'}
              </span>
              <a
                href={routeToHash({ page: 'products', category: product.category })}
                className="arch-link"
                onClick={(e) => go(e, { page: 'products', category: product.category })}
              >
                <span>{lang === 'en' ? 'All Category SKUs' : '查看本品类全部'}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="gallery-grid">
              {related.map((item) => {
                const inQuote = quoteSkus.has(item.sku);
                return (
                  <article key={item.id} className="gallery-item">
                    <a
                      href={routeToHash({ page: 'product-detail', sku: item.sku })}
                      className="gallery-media"
                      aria-label={item.name[lang]}
                      onClick={(e) => go(e, { page: 'product-detail', sku: item.sku })}
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt[lang]}
                        width={800}
                        height={1000}
                        decoding="async"
                        className="gallery-img"
                      />
                    </a>
                    <div className="gallery-caption">
                      <div className="gallery-meta-row">
                        <span className="mono-metric gallery-sku">{item.sku}</span>
                        <span className="mono-metric gallery-dim">{item.specs.thicknessMm} mm</span>
                      </div>
                      <h3 className="gallery-title">
                        <a
                          href={routeToHash({ page: 'product-detail', sku: item.sku })}
                          onClick={(e) => go(e, { page: 'product-detail', sku: item.sku })}
                        >
                          {item.name[lang]}
                        </a>
                      </h3>
                      <div className="gallery-action-row">
                        <span className="mono-metric gallery-moq">
                          {catT.moqLabel} {item.moq}+
                        </span>
                        <button
                          type="button"
                          className={`gallery-quote-btn ${inQuote ? 'is-added' : ''}`}
                          onClick={() => onToggleQuote(item)}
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
          </div>
        </section>
      )}
    </div>
  );
};
