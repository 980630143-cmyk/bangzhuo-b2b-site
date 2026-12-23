import React from 'react';
import { UI_COPY, type Lang } from '../data/i18n';
import { routeToHash, type Route } from '../hooks/useRouter';
import { RfqSection, type QuoteItem } from '../components/RfqSection';

interface RfqPageProps {
  lang: Lang;
  quoteItems: QuoteItem[];
  onNavigate: (next: Route) => void;
  onUpdateQty: (sku: string, qty: number) => void;
  onRemoveItem: (sku: string) => void;
}

export const RfqPage: React.FC<RfqPageProps> = ({
  lang,
  quoteItems,
  onNavigate,
  onUpdateQty,
  onRemoveItem,
}) => {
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
              <span aria-current="page">{UI_COPY[lang].nav.rfq}</span>
            </span>
          </nav>
        </div>
      </div>

      <RfqSection
        lang={lang}
        quoteItems={quoteItems}
        onUpdateQty={onUpdateQty}
        onRemoveItem={onRemoveItem}
      />
    </div>
  );
};
