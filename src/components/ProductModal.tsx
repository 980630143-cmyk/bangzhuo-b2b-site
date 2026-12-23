import React, { useEffect, useState } from 'react';
import { CATEGORY_META, type Product } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { IconCheck, IconClose, IconDownload, IconPlus } from './Icons';

interface ProductModalProps {
  product: Product | null;
  lang: Lang;
  currentQty: number;
  onClose: () => void;
  onAddOrUpdate: (product: Product, qty: number) => void;
  onGoToRfq: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  lang,
  currentQty,
  onClose,
  onAddOrUpdate,
  onGoToRfq,
}) => {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [qty, setQty] = useState<number>(product?.moq ?? 100);

  useEffect(() => {
    if (!product) return;
    setQty(currentQty > 0 ? currentQty : product.moq);
  }, [product, currentQty]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const t = UI_COPY[lang].modal;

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

  const handleDownloadSpecSheet = () => {
    const html = `<!DOCTYPE html>
<html lang="${lang === 'zh' ? 'zh-CN' : 'en'}">
<head>
<meta charset="utf-8" />
<title>${product.sku} — ${product.name[lang]} | ${siteConfig.brandName} Technical Datasheet</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #14171A; max-width: 800px; margin: 32px auto; padding: 0 24px; line-height: 1.55; }
  header { border-bottom: 2px solid #14171A; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: baseline; }
  h1 { font-size: 22px; margin: 0 0 8px; }
  .sku { font-weight: 700; color: #D94E04; font-family: monospace; font-size: 15px; }
  table { width: 100%; border-collapse: collapse; margin: 20px 0; }
  th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #E2E0DA; font-size: 14px; }
  th { width: 34%; background: #F7F6F3; font-weight: 600; }
  ul { padding-left: 20px; }
  footer { margin-top: 32px; padding-top: 14px; border-top: 1px solid #D6D3CB; font-size: 12px; color: #4E5560; }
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
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-product-title"
      >
        <div className="modal-topbar">
          <div className="modal-sku-group">
            <span className="sku-inline">{product.sku}</span>
            <span className="modal-cat-sep">{CATEGORY_META[product.category][lang]}</span>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label={t.close}
          >
            <IconClose size={20} />
          </button>
        </div>

        <div className="modal-scroll-body">
          <div className="modal-layout">
            <div className="modal-media-col">
              <div className="modal-image-frame">
                <img
                  src={product.image}
                  alt={product.imageAlt[lang]}
                  width={800}
                  height={1000}
                  className="modal-img"
                />
              </div>
              <div className="usecase-tags">
                {product.useCases.map((u) => (
                  <span key={u.en} className="usecase-chip">
                    {u[lang]}
                  </span>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-full"
                onClick={handleDownloadSpecSheet}
              >
                <IconDownload size={16} />
                <span>{t.downloadSheet}</span>
              </button>
            </div>

            <div className="modal-spec-col">
              <h2 id="modal-product-title" className="modal-title">
                {product.name[lang]}
              </h2>
              <p className="modal-desc">{product.shortDesc[lang]}</p>

              <div className="modal-section">
                <h3>{t.highlightsTitle}</h3>
                <ul className="modal-bullet-list">
                  {product.keyHighlights.map((h) => (
                    <li key={h.en}>
                      <IconCheck size={15} className="bullet-icon" />
                      <span>{h[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <div className="spec-heading-row">
                  <h3>{t.specsTitle}</h3>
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

              <div className="modal-section">
                <h3>{t.oemTitle}</h3>
                <ul className="oem-chip-list">
                  {product.customizationOptions.map((opt) => (
                    <li key={opt.en}>{opt[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer-bar">
          <label className="modal-qty-field">
            <span>{t.qtyLabel}</span>
            <input
              type="number"
              min={1}
              step={10}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="qty-input"
            />
          </label>
          <div className="modal-footer-btns">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onAddOrUpdate(product, qty);
              }}
            >
              {currentQty > 0 ? <IconCheck size={16} /> : <IconPlus size={16} />}
              <span>{currentQty > 0 ? t.updateBtn : t.addBtn}</span>
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                if (currentQty === 0) onAddOrUpdate(product, qty);
                onClose();
                onGoToRfq();
              }}
            >
              {t.inquireNow}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
