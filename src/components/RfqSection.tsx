import React, { useState } from 'react';
import type { Product } from '../data/products';
import { UI_COPY, type Lang } from '../data/i18n';
import { siteConfig } from '../config/siteConfig';
import { IconCheck, IconCopy, IconTrash } from './Icons';

export interface QuoteItem {
  product: Product;
  qty: number;
}

interface RfqSectionProps {
  lang: Lang;
  quoteItems: QuoteItem[];
  onUpdateQty: (sku: string, qty: number) => void;
  onRemoveItem: (sku: string) => void;
}

interface SubmittedRfq {
  refId: string;
  summaryText: string;
}

export const RfqSection: React.FC<RfqSectionProps> = ({
  lang,
  quoteItems,
  onUpdateQty,
  onRemoveItem,
}) => {
  const t = UI_COPY[lang].rfq;
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [orderType, setOrderType] = useState('oem');
  const [market, setMarket] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedRfq | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !company.trim() || !emailValid || !notes.trim()) {
      setError(t.form.errorRequired);
      return;
    }
    setError('');

    const now = new Date();
    const dateStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const rand = Math.floor(1000 + Math.random() * 9000);
    const refId = `BZ-RFQ-${dateStamp}-${rand}`;

    const selectedType =
      t.form.orderTypes.find((o) => o.value === orderType)?.label ?? orderType;

    const itemLines =
      quoteItems.length > 0
        ? quoteItems
            .map(
              (item) =>
                `  - ${item.product.sku} | ${item.product.name.en} (${item.product.name.zh}) | Est. Qty: ${item.qty}`
            )
            .join('\n')
        : '  - General OEM / Custom Inquiry (no specific catalog SKU selected)';

    const summaryText = [
      `=== ${siteConfig.brandName} B2B RFQ INQUIRY ===`,
      `Reference ID: ${refId}`,
      `Date: ${now.toISOString().slice(0, 10)}`,
      `Contact: ${name.trim()}`,
      `Company / Brand: ${company.trim()}`,
      `Email: ${email.trim()}`,
      whatsapp.trim() ? `WhatsApp / Phone: ${whatsapp.trim()}` : null,
      `Inquiry Type: ${selectedType}`,
      market.trim() ? `Target Market: ${market.trim()}` : null,
      '',
      'Selected Products:',
      itemLines,
      '',
      'Project Notes:',
      notes.trim(),
    ]
      .filter((l): l is string => l !== null)
      .join('\n');

    setSubmitted({ refId, summaryText });
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="rfq" className="section section-light">
      <div className="container">
        <div className="section-header">
          <span className="index-code">
            01 / {lang === 'en' ? 'DIRECT FACTORY RFQ' : '源头工厂在线询盘'}
          </span>
          <h1 className="section-title">{t.heading}</h1>
          <p className="section-lead">{t.lead}</p>
        </div>

        <div className="rfq-grid">
          <div className="rfq-side-col">
            <div className="rfq-basket-card">
              <h3 className="card-heading">
                {t.basketTitle} <span className="tabular">({quoteItems.length})</span>
              </h3>
              {quoteItems.length === 0 ? (
                <p className="basket-empty-copy">{t.basketEmpty}</p>
              ) : (
                <ul className="rfq-item-list">
                  {quoteItems.map((item) => (
                    <li key={item.product.sku} className="rfq-item-row">
                      <img
                        src={item.product.image}
                        alt=""
                        width={56}
                        height={70}
                        className="rfq-item-thumb"
                      />
                      <div className="rfq-item-info">
                        <span className="sku-inline">{item.product.sku}</span>
                        <span className="rfq-item-name">{item.product.name[lang]}</span>
                        <div className="rfq-item-controls">
                          <label className="rfq-qty-inline">
                            <span>{t.qtyShort}</span>
                            <input
                              type="number"
                              min={1}
                              step={10}
                              value={item.qty}
                              onChange={(e) =>
                                onUpdateQty(
                                  item.product.sku,
                                  Math.max(1, Number(e.target.value) || 1)
                                )
                              }
                            />
                          </label>
                          <button
                            type="button"
                            className="remove-item-btn"
                            onClick={() => onRemoveItem(item.product.sku)}
                            aria-label={`${t.removeItem} ${item.product.sku}`}
                          >
                            <IconTrash size={15} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="contact-channel-card">
              <h3 className="card-heading">{t.contactCardTitle}</h3>
              {siteConfig.isTestPlaceholder && (
                <p className="pending-contact-note">{t.contactPendingBanner}</p>
              )}
              <dl className="contact-dl">
                <div>
                  <dt>{t.contactLabels.email}</dt>
                  <dd>{siteConfig.email || t.contactPendingSlot}</dd>
                </div>
                <div>
                  <dt>{t.contactLabels.whatsapp}</dt>
                  <dd>{siteConfig.whatsapp || t.contactPendingSlot}</dd>
                </div>
                <div>
                  <dt>{t.contactLabels.wechat}</dt>
                  <dd>{siteConfig.wechat || t.contactPendingSlot}</dd>
                </div>
                <div>
                  <dt>{t.contactLabels.location}</dt>
                  <dd>{lang === 'en' ? siteConfig.locationEn : siteConfig.locationZh}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="rfq-form-card">
            {submitted ? (
              <div className="rfq-success-panel" role="status" aria-live="polite">
                <div className="success-head">
                  <span className="success-badge">
                    <IconCheck size={18} />
                  </span>
                  <div>
                    <h3>{t.success.title}</h3>
                    <p className="mono-metric">
                      {t.success.refLabel}: {submitted.refId}
                    </p>
                  </div>
                </div>
                <p className="success-notice">{t.success.testNotice}</p>
                <pre className="rfq-summary-pre">{submitted.summaryText}</pre>
                <div className="success-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={handleCopySummary}
                  >
                    {copied ? <IconCheck size={16} /> : <IconCopy size={16} />}
                    <span>{copied ? t.success.copiedBtn : t.success.copyBtn}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(null)}
                  >
                    {t.success.newBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="rfq-form">
                {error && (
                  <div className="form-error-banner" role="alert">
                    {error}
                  </div>
                )}

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="rfq-name">{t.form.name}</label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.form.namePlaceholder}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="rfq-company">{t.form.company}</label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      autoComplete="organization"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t.form.companyPlaceholder}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="rfq-email">{t.form.email}</label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.form.emailPlaceholder}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="rfq-whatsapp">{t.form.whatsapp}</label>
                    <input
                      id="rfq-whatsapp"
                      type="tel"
                      autoComplete="tel"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder={t.form.whatsappPlaceholder}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="rfq-type">{t.form.orderType}</label>
                    <select
                      id="rfq-type"
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                    >
                      {t.form.orderTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label htmlFor="rfq-market">{t.form.market}</label>
                    <input
                      id="rfq-market"
                      type="text"
                      autoComplete="country-name"
                      value={market}
                      onChange={(e) => setMarket(e.target.value)}
                      placeholder={t.form.marketPlaceholder}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="rfq-notes">{t.form.notes}</label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.form.notesPlaceholder}
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-full">
                  {t.form.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
