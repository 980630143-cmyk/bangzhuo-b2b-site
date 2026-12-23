import { useEffect, useMemo, useState } from 'react';
import type { Lang } from './data/i18n';
import type { Product } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { TechnologySection } from './components/TechnologySection';
import { OemFactorySection } from './components/OemFactorySection';
import { RfqSection, type QuoteItem } from './components/RfqSection';
import { ProductModal } from './components/ProductModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { Footer } from './components/Footer';

const STORAGE_LANG_KEY = 'bangzhuo_lang';
const STORAGE_QUOTE_KEY = 'bangzhuo_quote_skus';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {
      // Ignore storage access errors in restricted contexts
    }
    return 'en';
  });

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'BANGZHUO 汉中邦卓科技 | 非牛顿流体慢回弹吸能护具 OEM/ODM 源头工厂'
        : 'BANGZHUO Impact Armor | Viscoelastic Non-Newtonian Soft Armor OEM/ODM Manufacturer';
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_QUOTE_KEY,
        JSON.stringify(quoteItems.map((i) => ({ sku: i.product.sku, qty: i.qty })))
      );
    } catch {
      // Ignore storage errors
    }
  }, [quoteItems]);

  const quoteSkuSet = useMemo(
    () => new Set(quoteItems.map((item) => item.product.sku)),
    [quoteItems]
  );

  const handleToggleQuote = (product: Product) => {
    setQuoteItems((prev) => {
      const exists = prev.some((i) => i.product.sku === product.sku);
      if (exists) {
        return prev.filter((i) => i.product.sku !== product.sku);
      }
      return [...prev, { product, qty: product.moq }];
    });
  };

  const handleAddOrUpdateQuote = (product: Product, qty: number) => {
    setQuoteItems((prev) => {
      const exists = prev.some((i) => i.product.sku === product.sku);
      if (exists) {
        return prev.map((i) =>
          i.product.sku === product.sku ? { ...i, qty } : i
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const handleUpdateQty = (sku: string, qty: number) => {
    setQuoteItems((prev) =>
      prev.map((i) => (i.product.sku === sku ? { ...i, qty } : i))
    );
  };

  const handleRemoveItem = (sku: string) => {
    setQuoteItems((prev) => prev.filter((i) => i.product.sku !== sku));
  };

  const scrollToRfq = () => {
    const el = document.getElementById('rfq');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeQty = activeProduct
    ? quoteItems.find((i) => i.product.sku === activeProduct.sku)?.qty ?? 0
    : 0;

  return (
    <div className="app-shell">
      <Header
        lang={lang}
        onToggleLang={setLang}
        quoteCount={quoteItems.length}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main id="main-content">
        <Hero lang={lang} />
        <CatalogSection
          lang={lang}
          quoteSkus={quoteSkuSet}
          onSelectProduct={setActiveProduct}
          onToggleQuote={handleToggleQuote}
        />
        <TechnologySection lang={lang} />
        <OemFactorySection lang={lang} />
        <RfqSection
          lang={lang}
          quoteItems={quoteItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
        />
      </main>

      <Footer lang={lang} />

      <ProductModal
        product={activeProduct}
        lang={lang}
        currentQty={activeQty}
        onClose={() => setActiveProduct(null)}
        onAddOrUpdate={handleAddOrUpdateQuote}
        onGoToRfq={scrollToRfq}
      />

      <QuoteDrawer
        open={drawerOpen}
        lang={lang}
        items={quoteItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setQuoteItems([])}
        onProceedToRfq={scrollToRfq}
      />
    </div>
  );
}

export default App;
