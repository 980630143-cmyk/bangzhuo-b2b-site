import React, { useEffect } from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import type { QuoteItem } from './RfqSection';
import { IconClose, IconTrash } from './Icons';

interface QuoteDrawerProps {
  open: boolean;
  lang: Lang;
  items: QuoteItem[];
  onClose: () => void;
  onUpdateQty: (sku: string, qty: number) => void;
  onRemoveItem: (sku: string) => void;
  onClearAll: () => void;
  onProceedToRfq: () => void;
}

export const QuoteDrawer: React.FC<QuoteDrawerProps> = ({
  open,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearAll,
  onProceedToRfq,
}) => {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  const t = UI_COPY[lang].drawer;
  const rfqT = UI_COPY[lang].rfq;

  return (
    <div
      className={`drawer-backdrop ${open ? 'is-open' : ''}`}
      role="presentation"
      aria-hidden={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className={`drawer-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal={open}
        aria-label={t.title}
      >
        <div className="drawer-header">
          <h2>
            {t.title} <span className="tabular">({items.length})</span>
          </h2>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Close quote basket"
          >
            <IconClose size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="drawer-empty">{t.empty}</p>
          ) : (
            <ul className="rfq-item-list">
              {items.map((item) => (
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
                        <span>{rfqT.qtyShort}</span>
                        <input
                          type="number"
                          min={1}
                          step={10}
                          tabIndex={open ? 0 : -1}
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
                        tabIndex={open ? 0 : -1}
                        onClick={() => onRemoveItem(item.product.sku)}
                        aria-label={`${rfqT.removeItem} ${item.product.sku}`}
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

        <div className="drawer-footer">
          {items.length > 0 && (
            <button
              type="button"
              className="text-reset-btn"
              tabIndex={open ? 0 : -1}
              onClick={onClearAll}
            >
              {t.clearAll}
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary btn-full"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              onClose();
              onProceedToRfq();
            }}
          >
            {t.proceed}
          </button>
        </div>
      </aside>
    </div>
  );
};
