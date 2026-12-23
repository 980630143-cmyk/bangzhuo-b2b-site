import { useCallback, useEffect, useState } from 'react';
import type { ProductCategory } from '../data/products';

export type Route =
  | { page: 'home' }
  | { page: 'products'; category?: ProductCategory }
  | { page: 'product-detail'; sku: string }
  | { page: 'technology' }
  | { page: 'oem' }
  | { page: 'rfq' };

const VALID_CATEGORIES = new Set<string>([
  'motorcycle-suits',
  'armor-inserts',
  'adult-guards',
  'youth-kids',
]);

export function parseHash(hash: string): Route {
  const cleaned = hash.replace(/^#/, '').trim() || '/';
  const [pathPart, queryPart] = cleaned.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = path.split('/').filter(Boolean);

  if (segments.length === 0) return { page: 'home' };

  if (segments[0] === 'products') {
    if (segments[1]) {
      return { page: 'product-detail', sku: decodeURIComponent(segments[1]).toUpperCase() };
    }
    if (queryPart) {
      const params = new URLSearchParams(queryPart);
      const cat = params.get('category');
      if (cat && VALID_CATEGORIES.has(cat)) {
        return { page: 'products', category: cat as ProductCategory };
      }
    }
    return { page: 'products' };
  }

  if (segments[0] === 'technology') return { page: 'technology' };
  if (segments[0] === 'oem' || segments[0] === 'factory') return { page: 'oem' };
  if (segments[0] === 'rfq' || segments[0] === 'contact') return { page: 'rfq' };

  return { page: 'home' };
}

export function routeToHash(route: Route): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'products':
      return route.category ? `#/products?category=${route.category}` : '#/products';
    case 'product-detail':
      return `#/products/${encodeURIComponent(route.sku)}`;
    case 'technology':
      return '#/technology';
    case 'oem':
      return '#/oem';
    case 'rfq':
      return '#/rfq';
  }
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { page: 'home' }
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: Route) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { route, navigate };
}
