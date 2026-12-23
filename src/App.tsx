import { useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from './data/i18n';
import { PRODUCTS, type Product } from './data/products';
import { useRouter } from './hooks/useRouter';
import { useScrollMetrics } from './hooks/useScrollMotion';
import { Header } from './components/Header';
import { QuoteDrawer } from './components/QuoteDrawer';
import { Footer } from './components/Footer';
import { IconCheck } from './components/Icons';
import type { QuoteItem } from './components/RfqSection';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { TechnologyPage } from './pages/TechnologyPage';
import { OemPage } from './pages/OemPage';
import { RfqPage } from './pages/RfqPage';

const STORAGE_LANG_KEY = 'bangzhuo_lang';
const STORAGE_QUOTE_KEY = 'bangzhuo_quote_skus';

export function App() {
  const { route, navigate } = useRouter();

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_QUOTE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Array<{ sku: string; qty: number }>;
      return parsed
        .map((entry) => {
          const found = PRODUCTS.find((p) => p.sku === entry.sku);
          return found ? { product: found, qty: Math.max(1, entry.qty || found.moq) } : null;
        })
        .filter((x): x is QuoteItem => x !== null);
    } catch {
      return [];
    }
  });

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
    const pageTitleMap: Record<string, { en: string; zh: string }> = {
      home: {
        en: 'BANGZHUO Impact Lab | Viscoelastic Soft Armor B2B Manufacturer',
        zh: 'BANGZHUO 汉中邦卓科技 | 非牛顿流体慢回弹吸能护具 OEM/ODM 源头工厂',
      },
      products: {
        en: 'B2B Product Catalog | BANGZHUO Impact Lab',
        zh: '产品中心 | BANGZHUO 汉中邦卓科技',
      },
      technology: {
        en: 'BZ-Flex™ Impact Technology | BANGZHUO Impact Lab',
        zh: 'BZ-Flex™ 吸能科技 | BANGZHUO 汉中邦卓科技',
      },
      oem: {
        en: 'OEM / ODM & Factory | BANGZHUO Impact Lab',
        zh: 'OEM / ODM 与工厂实力 | BANGZHUO 汉中邦卓科技',
      },
      rfq: {
        en: 'Request Quote & Samples (RFQ) | BANGZHUO Impact Lab',
        zh: '在线询盘与索样（RFQ） | BANGZHUO 汉中邦卓科技',
      },
    };

    if (route.page === 'product-detail') {
      const prod = PRODUCTS.find((p) => p.sku === route.sku);
      document.title = prod
        ? `${prod.sku} ${prod.name[lang]} | BANGZHUO`
        : pageTitleMap.products[lang];
    } else {
      document.title = pageTitleMap[route.page]?.[lang] ?? pageTitleMap.home[lang];
    }

    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang, route]);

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

  const getQty = (sku: string) =>
    quoteItems.find((i) => i.product.sku === sku)?.qty ?? 0;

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

  const routeKey =
    route.page === 'product-detail'
      ? `detail-${route.sku}`
      : route.page === 'products'
        ? `products-${route.category ?? 'all'}`
        : route.page;

  return (
    <div className="app-shell">
      <Header
        lang={lang}
        route={route}
        onNavigate={navigate}
        onToggleLang={setLang}
        quoteCount={quoteItems.length}
        scrollProgress={scrollProgress}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main id="main-content" key={routeKey}>
        {route.page === 'home' && (
          <HomePage
            lang={lang}
            scrollY={scrollY}
            quoteSkus={quoteSkuSet}
            onNavigate={navigate}
            onToggleQuote={handleToggleQuote}
          />
        )}
        {route.page === 'products' && (
          <ProductsPage
            lang={lang}
            initialCategory={route.category}
            quoteSkus={quoteSkuSet}
            onNavigate={navigate}
            onToggleQuote={handleToggleQuote}
          />
        )}
        {route.page === 'product-detail' && (
          <ProductDetailPage
            sku={route.sku}
            lang={lang}
            quoteSkus={quoteSkuSet}
            getQty={getQty}
            onNavigate={navigate}
            onAddOrUpdate={handleAddOrUpdateQuote}
            onToggleQuote={handleToggleQuote}
          />
        )}
        {route.page === 'technology' && (
          <TechnologyPage lang={lang} onNavigate={navigate} />
        )}
        {route.page === 'oem' && <OemPage lang={lang} onNavigate={navigate} />}
        {route.page === 'rfq' && (
          <RfqPage
            lang={lang}
            quoteItems={quoteItems}
            onNavigate={navigate}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />

      <QuoteDrawer
        open={drawerOpen}
        lang={lang}
        items={quoteItems}
        onClose={() => setDrawerOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearAll={() => setQuoteItems([])}
        onProceedToRfq={() => navigate({ page: 'rfq' })}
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
