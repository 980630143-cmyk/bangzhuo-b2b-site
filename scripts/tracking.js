/* ==========================================================================
   BONZON · Analytics, Ad Pixel & UTM Attribution Layer
   --------------------------------------------------------------------------
   - Reads real IDs from window.BONZON_CONFIG.tracking.
   - NEVER fires fake requests or synthetic conversions when IDs are empty.
   - Captures UTM parameters automatically on landing for RFQ attribution.
   - Standard Events:
       1. product_view
       2. whatsapp_click
       3. email_click
       4. rfq_submit_success
       5. sample_request_success
       6. oem_inquiry_success
   ========================================================================== */
(function (win, doc) {
  'use strict';

  const cfg = (win.BONZON_CONFIG && win.BONZON_CONFIG.tracking) || {};
  const UTM_KEY = 'bonzon_utm_v1';
  const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];

  function captureUtm() {
    try {
      const sp = new URLSearchParams(win.location.search);
      const existing = JSON.parse(sessionStorage.getItem(UTM_KEY) || '{}');
      let updated = false;
      UTM_PARAMS.forEach((k) => {
        const v = sp.get(k);
        if (v) {
          existing[k] = v;
          updated = true;
        }
      });
      if (!existing.landing_page) {
        existing.landing_page = win.location.pathname;
        updated = true;
      }
      if (updated) {
        sessionStorage.setItem(UTM_KEY, JSON.stringify(existing));
      }
      return existing;
    } catch (_) {
      return {};
    }
  }

  const utmData = captureUtm();

  // Initialize GTM ONLY if real GTM container ID is configured
  if (cfg.gtmContainerId && /^GTM-[A-Z0-9]+$/i.test(cfg.gtmContainerId)) {
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const s = doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(cfg.gtmContainerId);
    doc.head.appendChild(s);
  }

  // Initialize GA4 ONLY if real GA4 Measurement ID is configured
  if (cfg.ga4MeasurementId && /^G-[A-Z0-9]+$/i.test(cfg.ga4MeasurementId)) {
    win.dataLayer = win.dataLayer || [];
    win.gtag = win.gtag || function () { win.dataLayer.push(arguments); };
    win.gtag('js', new Date());
    win.gtag('config', cfg.ga4MeasurementId, { anonymize_ip: true });
    const s = doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4MeasurementId);
    doc.head.appendChild(s);
  }

  // Initialize Meta Pixel ONLY if real numeric Pixel ID is configured
  if (cfg.metaPixelId && /^\d{6,20}$/.test(cfg.metaPixelId)) {
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = true; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(win, doc, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    win.fbq('init', cfg.metaPixelId);
    win.fbq('track', 'PageView');
  }

  const META_EVENT_MAP = {
    product_view: 'ViewContent',
    whatsapp_click: 'Contact',
    email_click: 'Contact',
    rfq_submit_success: 'Lead',
    sample_request_success: 'Lead',
    oem_inquiry_success: 'Lead'
  };

  function trackEvent(eventName, params) {
    const payload = Object.assign({}, utmData, params || {});
    if (Array.isArray(win.dataLayer)) {
      win.dataLayer.push(Object.assign({ event: eventName }, payload));
    }
    if (typeof win.gtag === 'function' && cfg.ga4MeasurementId) {
      win.gtag('event', eventName, payload);
    }
    if (typeof win.fbq === 'function' && cfg.metaPixelId && META_EVENT_MAP[eventName]) {
      win.fbq('track', META_EVENT_MAP[eventName], payload);
    }
  }

  win.BONZONTrack = {
    getUtm: () => Object.assign({}, utmData),
    event: trackEvent
  };

  // Automatic delegation for WhatsApp & Email conversion clicks + Product page views
  doc.addEventListener('DOMContentLoaded', () => {
    const pdpSku = doc.body && doc.body.dataset.pdpSku;
    if (pdpSku) {
      trackEvent('product_view', {
        item_id: pdpSku,
        item_name: doc.body.dataset.pdpName || '',
        item_category: doc.body.dataset.pdpCategory || ''
      });
    }
  });

  doc.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    if (href.startsWith('https://wa.me/')) {
      trackEvent('whatsapp_click', { link_location: a.dataset.trackLoc || win.location.pathname });
    } else if (href.startsWith('mailto:')) {
      trackEvent('email_click', { link_location: a.dataset.trackLoc || win.location.pathname });
    }
  });
})(window, document);
