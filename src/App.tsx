import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from './data/i18n';
import type { Product } from './data/products';
import { useScrollMetrics } from './hooks/useScrollMotion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { TechnologySection } from './components/TechnologySection';
import { OemFactorySection } from './components/OemFactorySection';
import { RfqSection, type QuoteItem } from './components/RfqSection';
import { ProductModal } from './components/ProductModal';
import { QuoteDrawer } from './components/QuoteDrawer';
import { Footer } from './components/Footer';
import { IconCheck } from './components/Icons';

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
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const { progress: scrollProgress, scrollY } = useScrollMetrics();

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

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
        showToast(
          lang === 'en'
            ? `Removed ${product.sku} from Quote List`
            : `已将 ${product.sku} 移出询盘篮`
        );
        return prev.filter((i) => i.product.sku !== product.sku);
      }
      showToast(
        lang === 'en'
          ? `Added ${product.sku} to Quote List (MOQ ${product.moq}+)`
          : `已加入询盘篮：${product.sku}（起订量 ${product.moq}+）`
      );
      return [...prev, { product, qty: product.moq }];
    });
  };

  const handleAddOrUpdateQuote = (product: Product, qty: number) => {
    setQuoteItems((prev) => {
      const exists = prev.some((i) => i.product.sku === product.sku);
      showToast(
        lang === 'en'
          ? exists
            ? `Updated ${product.sku} quantity to ${qty}`
            : `Added ${product.sku} (${qty} pcs) to Quote List`
          : exists
            ? `已更新 ${product.sku} 询盘数量为 ${qty}`
            : `已将 ${product.sku}（${qty} 件）加入询盘篮`
      );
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
        scrollProgress={scrollProgress}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main id="main-content">
        <Hero lang={lang} scrollY={scrollY} />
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

      <div
        className={`action-toast ${toastMsg ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        <IconCheck size={15} className="toast-icon" />
        <span>{toastMsg ?? ''}</span>
      </div>
    </div>
  );
}

export default App;
