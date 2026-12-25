#!/usr/bin/env node
/* ==========================================================================
   BONZON · Zero-Dependency Static Multi-Page Generator
   Generates:
     - index.html (11-section B2B flagship)
     - products/index.html + 19 individual products/<slug>.html SEO pages
     - technology.html (FLEXCORE™ Material Engineering)
     - oem-odm.html (OEM/ODM Custom Manufacturing)
     - factory.html (Hanzhong Plant & Quality Control)
     - contact.html (Validated RFQ & Export Channels)
     - privacy.html (B2B Privacy Policy)
     - 404.html (Branded Not Found Page)
     - sitemap.xml & robots.txt
   ========================================================================== */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const CFG = require('./config/site-config.js');
const CATALOG = JSON.parse(fs.readFileSync('data/catalog.json', 'utf8'));
const IMG_META = JSON.parse(fs.readFileSync('data/image-meta.json', 'utf8'));

const BASE = CFG.siteBaseUrl.replace(/\/+$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

const CATEGORIES = [
  { id: 'inserts', label: 'Armor Inserts', sub: 'Back, shoulder, elbow, knee, chest, hip & tailbone' },
  { id: 'sets', label: 'Knee & Elbow Sets', sub: 'Articulated sleeves & ergonomic strap guards' },
  { id: 'kids', label: 'Youth Protection', sub: 'Soft-core slip-on & open-strap sets for kids' },
  { id: 'garments', label: 'OEM Riding Garments', sub: 'Armored jackets & compression riding suits' },
  { id: 'plates', label: 'Armor Plates', sub: 'Contoured modular PU guard shells' }
];

const FLAGSHIP_SKUS = ['BZ-SET-07', 'BZ-BP-01', 'BZ-JK-121', 'BZ-SL-01', 'BZ-KD-101', 'BZ-GM-119'];

const ZONES_MAP = [
  { zone: 'Back', sku: 'BZ-BP-01' },
  { zone: 'Shoulders', sku: 'BZ-SH-01' },
  { zone: 'Chest', sku: 'BZ-CH-01' },
  { zone: 'Elbows / Knees', sku: 'BZ-KE-01' },
  { zone: 'Hips', sku: 'BZ-HP-01' },
  { zone: 'Tailbone', sku: 'BZ-TB-01' },
  { zone: 'Full Suit Kit', sku: 'BZ-SET-07' }
];

const FAQ_ITEMS = [
  {
    q: 'Are BONZON armor inserts genuine D3O® branded products?',
    a: 'No. BONZON manufactures its own proprietary FLEXCORE™ slow-rebound polyurethane (PU) elastomer cores in Hanzhong, China. Our products are non-D3O® branded and engineered specifically for private-label OEM and wholesale motorcycle gear programs.'
  },
  {
    q: 'Can we order evaluation samples before committing to bulk OEM production?',
    a: 'Yes. Stock armor inserts and guard sets support small evaluation trial orders (starting from 1–5 pcs/pairs depending on model) so your product development team can inspect softness, pocket fit, and sub-zero flexibility firsthand.'
  },
  {
    q: 'What is the typical timeline for custom OEM mold tooling and prototypes?',
    a: 'Once dimensions, 2D/3D CAD files, hardness preference, and branding requirements are locked, typical custom sample development takes approximately 15 days. Stock-mold color or packaging adaptations move faster.'
  },
  {
    q: 'Are BONZON products pre-certified to EN 1621-1 or EN 1621-2?',
    a: 'We do not make unverified blanket CE certification claims on stock listings. We engineer armor geometry and thickness to support buyer-specified third-party lab testing (such as EN 1621-1 / EN 1621-2 programs) and cooperate with your designated testing laboratory.'
  },
  {
    q: 'How does FLEXCORE™ PU perform in freezing winter riding temperatures?',
    a: 'Unlike standard EVA foams or rigid plastics that stiffen in winter cold, our slow-rebound PU compound remains pliable after freezing. Unedited factory freezer-bend footage is embedded directly on our Home and FLEXCORE™ Material Technology pages.'
  },
  {
    q: 'Can BONZON manufacture complete armored riding garments, not only loose pads?',
    a: 'Yes. Our Hanzhong plant integrates pattern cutting and industrial four-needle six-thread sewing lines alongside PU molding, allowing us to deliver standalone inserts, knit guard sleeves, armored jackets, and base-layer riding suits.'
  },
  {
    q: 'How can overseas buyers audit the Hanzhong factory before placing an order?',
    a: 'Overseas procurement teams can schedule a live video walk-through via WhatsApp (+86 137 7281 2549) to inspect our sample room and industrial sewing floor in real time, or arrange an in-person factory audit in Hanzhong, Shaanxi.'
  }
];

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function pic(src, alt, opts = {}) {
  const root = opts.root || '';
  const m = IMG_META[src] || { w: 600, h: 600, webp: null, webp768: null, whiteBg: false };
  const cls = [opts.className || '', (opts.blend && m.whiteBg) ? 'img-blend' : ''].filter(Boolean).join(' ');
  const loading = opts.eager ? '' : ' loading="lazy"';
  const decoding = opts.eager ? ' decoding="sync"' : ' decoding="async"';
  const fp = opts.fetchpriority ? ` fetchpriority="${opts.fetchpriority}"` : '';
  const sizes = opts.sizes || '(max-width: 768px) 100vw, 1200px';
  const srcset = m.webp768
    ? `${root}${m.webp768} 768w, ${root}${m.webp} ${m.w}w`
    : (m.webp ? `${root}${m.webp}` : '');
  const sourceTag = srcset
    ? `<source type="image/webp" srcset="${srcset}" sizes="${sizes}">`
    : '';
  return `<picture>${sourceTag}<img src="${root}${src}" alt="${esc(alt)}" width="${m.w}" height="${m.h}"${cls ? ` class="${cls}"` : ''}${loading}${decoding}${fp}></picture>`;
}

function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE}/#organization`,
    name: CFG.brandName,
    legalName: CFG.legalName,
    url: `${BASE}/`,
    logo: `${BASE}/assets/mark-clean.png`,
    foundingDate: CFG.foundedDate,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hanzhong',
      addressRegion: 'Shaanxi',
      addressCountry: 'CN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'B2B Export Sales',
      telephone: CFG.contact.whatsappDisplay,
      email: CFG.contact.email,
      areaServed: CFG.exportRegions,
      availableLanguage: ['English', 'Chinese']
    }
  };
}

function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.url
    }))
  };
}

function renderHeader(activeNav, root, light = false) {
  const links = [
    { id: 'home', label: 'Home', href: `${root}index.html` },
    { id: 'products', label: 'Products', href: `${root}products/index.html` },
    { id: 'technology', label: 'FLEXCORE™ Tech', href: `${root}technology.html` },
    { id: 'oem', label: 'OEM / ODM', href: `${root}oem-odm.html` },
    { id: 'factory', label: 'Factory & QC', href: `${root}factory.html` },
    { id: 'contact', label: 'Contact', href: `${root}contact.html` }
  ];
  return `
  <a href="#main-content" class="skip-link">Skip to main content</a>
  <header class="site-header${light ? ' header-light' : ''}">
    <div class="header-inner">
      <a href="${root}index.html" class="brand-mark" aria-label="BONZON Home">
        <img src="${root}assets/mark-clean.png" alt="BONZON monogram" width="24" height="24">
        <span class="brand-wordmark">BONZON</span>
      </a>

      <nav class="desktop-nav" aria-label="Primary Navigation">
        ${links.map((l) => `<a href="${l.href}" class="nav-link${activeNav === l.id ? ' is-active' : ''}">${l.label}</a>`).join('\n        ')}
      </nav>

      <div class="header-actions">
        <a href="${root}contact.html?mode=quote" class="btn btn-accent header-quote-btn">Get a Quote</a>
        <button type="button" class="icon-btn" id="openBasketBtn" aria-label="Open inquiry list">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/>
          </svg>
          <span class="basket-badge" id="headerBasketCount" hidden>0</span>
        </button>
        <button type="button" class="icon-btn menu-trigger" id="openMenuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
            <line x1="4" y1="8.5" x2="20" y2="8.5"/><line x1="4" y1="15.5" x2="20" y2="15.5"/>
          </svg>
        </button>
      </div>
    </div>
  </header>

  <div class="mobile-menu" id="mobileMenu" role="dialog" aria-modal="true" aria-label="Mobile menu" hidden>
    <div class="mobile-menu-top">
      <a href="${root}index.html" class="brand-mark">
        <img src="${root}assets/mark-clean.png" alt="BONZON" width="24" height="24">
        <span class="brand-wordmark">BONZON</span>
      </a>
      <button type="button" class="icon-btn" id="closeMenuBtn" aria-label="Close menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
      </button>
    </div>
    <nav class="mobile-menu-links" aria-label="Mobile Navigation">
      ${links.map((l) => `<a href="${l.href}" class="mobile-menu-link${activeNav === l.id ? ' is-active' : ''}">${l.label}</a>`).join('\n      ')}
    </nav>
    <div class="mobile-menu-footer">
      <div class="mobile-menu-cta">
        <a href="${root}contact.html?mode=quote" class="btn btn-accent btn-sm">Get a Quote</a>
        <a href="${CFG.contact.whatsappUrl}" target="_blank" rel="noopener" class="btn btn-white btn-sm" data-track-loc="mobile_menu">WhatsApp</a>
      </div>
      <div style="font-size:0.78rem;color:var(--text-inv-subtle);">${CFG.legalName} · ${CFG.location}</div>
    </div>
  </div>`;
}

function renderFooter(root) {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${root}index.html" class="brand-mark">
            <img src="${root}assets/mark-clean.png" alt="BONZON" width="24" height="24">
            <span class="brand-wordmark">BONZON</span>
          </a>
          <p class="footer-desc">Direct China OEM/ODM manufacturer of FLEXCORE™ slow-rebound PU motorcycle armor inserts, protective limb sets, and armored riding garments.</p>
        </div>

        <div>
          <div class="footer-h">Product Systems</div>
          <div class="footer-links">
            <a href="${root}products/index.html">All 19 Models</a>
            <a href="${root}products/index.html?category=inserts">PU Armor Inserts</a>
            <a href="${root}products/index.html?category=sets">Knee &amp; Elbow Sets</a>
            <a href="${root}products/index.html?category=kids">Youth Protective Gear</a>
            <a href="${root}products/index.html?category=garments">OEM Riding Garments</a>
            <a href="${root}products/index.html?category=plates">Contoured Armor Plates</a>
          </div>
        </div>

        <div>
          <div class="footer-h">Engineering &amp; Company</div>
          <div class="footer-links">
            <a href="${root}technology.html">FLEXCORE™ Material Tech</a>
            <a href="${root}oem-odm.html">OEM / ODM Customization</a>
            <a href="${root}factory.html">Hanzhong Factory &amp; QC</a>
            <a href="${root}contact.html?mode=sample">Request Evaluation Samples</a>
            <a href="${root}privacy.html">Privacy Policy</a>
          </div>
        </div>

        <div>
          <div class="footer-h">Direct Export Desk</div>
          <div class="footer-links">
            <a href="${CFG.contact.whatsappUrl}" target="_blank" rel="noopener" data-track-loc="footer">WhatsApp: ${CFG.contact.whatsappDisplay}</a>
            <a href="mailto:${CFG.contact.email}" data-track-loc="footer">${CFG.contact.email}</a>
            <button type="button" data-copy-wechat style="text-align:left;">WeChat: ${CFG.contact.wechat} (Click to copy)</button>
            <span>${CFG.location}</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2020–2026 ${CFG.legalName} (${CFG.brandName}). House brands: ${CFG.houseBrands.join(' · ')}.</span>
        <span>Independent FLEXCORE™ slow-rebound PU protective cores. Not affiliated with or branded as D3O®.</span>
      </div>
    </div>
  </footer>

  <!-- Persistent Global B2B Quick-Inquiry Dock -->
  <div class="quick-dock" aria-label="Quick contact">
    <a href="${CFG.contact.whatsappUrl}" target="_blank" rel="noopener" class="dock-btn dock-wa" data-track-loc="floating_dock">WhatsApp</a>
    <a href="${root}contact.html?mode=quote" class="dock-btn dock-rfq">Get a Quote</a>
  </div>

  <!-- Cross-Page Inquiry List Drawer -->
  <div class="drawer-backdrop" id="basketBackdrop" role="dialog" aria-modal="true" aria-label="RFQ Inquiry List" hidden>
    <div class="basket-drawer">
      <div class="drawer-head">
        <h2 style="font-size:1.05rem;font-weight:600;">RFQ Inquiry List</h2>
        <button type="button" class="icon-btn" id="closeBasketBtn" aria-label="Close inquiry list">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
      </div>
      <div class="drawer-body" id="basketDrawerBody"></div>
      <div class="drawer-foot" id="basketDrawerFoot">
        <a href="${root}contact.html?mode=quote" class="btn btn-accent">Proceed to RFQ Form</a>
        <button type="button" class="btn btn-ghost" id="basketSendWaBtn">Send List via WhatsApp</button>
      </div>
    </div>
  </div>

  <!-- Fullscreen Image Zoom Lightbox -->
  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Enlarged image" hidden>
    <button type="button" class="lightbox-close" id="closeLightboxBtn" aria-label="Close zoom">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
    </button>
    <img id="lightboxImg" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E" alt="">
  </div>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="${root}config/site-config.js" defer></script>
  <script src="${root}scripts/tracking.js" defer></script>
  <script src="${root}scripts/site.js" defer></script>`;
}

function renderShell(opts) {
  const { title, description, canonicalPath, ogImage, activeNav, root = '', headerLight = false, schemas = [], bodyAttrs = '', preloadHero = false, content } = opts;
  const canonicalUrl = `${BASE}/${canonicalPath}`.replace(/\/index\.html$/, '/');
  const ogImgUrl = `${BASE}/${ogImage || 'assets/brand/hero-armor.jpg'}`;
  const gscMeta = CFG.tracking.gscVerification
    ? `\n  <meta name="google-site-verification" content="${esc(CFG.tracking.gscVerification)}">`
    : '';
  const heroPreload = preloadHero
    ? `\n  <link rel="preload" as="image" type="image/webp" imagesrcset="${root}assets/webp/hero-armor-768.webp 768w, ${root}assets/webp/hero-armor.webp 1344w" imagesizes="100vw" fetchpriority="high">`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <meta name="theme-color" content="#0B0D10">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">${gscMeta}
  <meta property="og:type" content="${opts.ogType || 'website'}">
  <meta property="og:site_name" content="BONZON">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImgUrl)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${esc(ogImgUrl)}">
  <link rel="icon" type="image/png" href="${root}assets/mark-clean.png">${heroPreload}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"></noscript>
  <link rel="stylesheet" href="${root}styles/site.css">
  ${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ')}
</head>
<body data-root="${root}"${bodyAttrs ? ' ' + bodyAttrs : ''}>
${renderHeader(activeNav, root, headerLight)}
<main id="main-content">
${content}
</main>
${renderFooter(root)}
</body>
</html>`;
}

function renderProductCard(p, root) {
  const href = `${root}products/${p.slug}.html`;
  const hasHover = Boolean(p.hoverImg && p.hoverImg !== p.cardImg);
  const hoverM = hasHover ? (IMG_META[p.hoverImg] || {}) : {};
  const hoverTag = hasHover
    ? `<img class="hover-img${hoverM.whiteBg ? ' img-blend' : ''}" src="${root}${hoverM.webp || p.hoverImg}" alt="" width="${hoverM.w || 600}" height="${hoverM.h || 600}" loading="lazy" decoding="async">`
    : '';
  const searchBlob = `${p.sku} ${p.name} ${p.shortName} ${p.family} ${p.zones.join(' ')} ${p.dimensions} ${p.material}`.toLowerCase();

  return `<article class="studio-card${hasHover ? ' has-hover' : ''}" data-cat="${p.category}" data-zones="${esc(p.zones.join(','))}" data-patent="${p.patent}" data-search="${esc(searchBlob)}">
    <a href="${href}" class="studio-plinth">
      <span class="sku-badge">${esc(p.sku)}</span>
      ${p.patent ? '<span class="patent-badge">Design Patent</span>' : ''}
      ${pic(p.cardImg, `${p.name} — BONZON ${p.sku}`, { root, className: 'primary-img', blend: true, sizes: '(max-width: 640px) 46vw, 310px' })}
      ${hoverTag}
    </a>
    <div class="studio-meta">
      <a href="${href}" class="studio-name">${esc(p.shortName)}</a>
      <div class="studio-spec">${esc(p.dimensions)}</div>
      <div class="studio-foot">
        <span class="studio-tag">Sample Available</span>
        <button type="button" class="mini-add-btn" data-add-sku="${esc(p.sku)}" data-add-name="${esc(p.shortName)}" data-add-img="${esc(p.cardImg)}">+ RFQ</button>
      </div>
    </div>
  </article>`;
}

function renderRfqSection(root, heading, sub, defaultMode = 'quote') {
  return `
  <div class="rfq-layout">
    <div>
      <form data-rfq-form novalidate>
        <input type="hidden" name="inquiry_type" value="${defaultMode}">
        <div class="hp-field" aria-hidden="true">
          <label>Company Website <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label>
        </div>

        <div class="rfq-mode-tabs" role="group" aria-label="Inquiry Type">
          <button type="button" class="rfq-mode-tab${defaultMode === 'quote' ? ' is-active' : ''}" data-mode="quote">Bulk Quote</button>
          <button type="button" class="rfq-mode-tab${defaultMode === 'sample' ? ' is-active' : ''}" data-mode="sample">Request Samples</button>
          <button type="button" class="rfq-mode-tab${defaultMode === 'oem' ? ' is-active' : ''}" data-mode="oem">OEM / Custom Tooling</button>
        </div>

        <div class="form-grid cols-2">
          <div class="field">
            <label for="rfqName">Full Name <span class="req">*</span></label>
            <input id="rfqName" name="name" type="text" required autocomplete="name" placeholder="e.g. Markus Lindner">
            <span class="field-error">Please enter your name.</span>
          </div>
          <div class="field">
            <label for="rfqCompany">Company / Brand <span class="req">*</span></label>
            <input id="rfqCompany" name="company" type="text" required autocomplete="organization" placeholder="e.g. NordMoto Gear GmbH">
            <span class="field-error">Please enter your company name.</span>
          </div>
          <div class="field">
            <label for="rfqCountry">Country / Market <span class="req">*</span></label>
            <input id="rfqCountry" name="country" type="text" required autocomplete="country-name" placeholder="e.g. Germany / United States">
            <span class="field-error">Please enter your destination country.</span>
          </div>
          <div class="field">
            <label for="rfqEmail">Business Email <span class="req">*</span></label>
            <input id="rfqEmail" name="email" type="email" required autocomplete="email" placeholder="sourcing@yourbrand.com">
            <span class="field-error">Please enter a valid business email address.</span>
          </div>
          <div class="field">
            <label for="rfqWa">WhatsApp / Phone</label>
            <input id="rfqWa" name="whatsapp" type="tel" autocomplete="tel" placeholder="+49 / +1 / +44 ...">
          </div>
          <div class="field">
            <label for="rfqQty">Estimated Quantity <span class="req">*</span></label>
            <input id="rfqQty" name="quantity" type="text" required placeholder="e.g. 5 sample kits / 1,000 sets">
            <span class="field-error">Please specify sample or target order quantity.</span>
          </div>
        </div>

        <div class="form-grid cols-2" style="margin-top:16px;">
          <div class="field">
            <label for="rfqProduct">Product of Interest (SKU / Category) <span class="req">*</span></label>
            <input id="rfqProduct" name="product" type="text" required data-rfq-product-input placeholder="e.g. BZ-BP-01 Back Protector, BZ-SET-07">
            <span class="field-error">Please list the target product or SKU.</span>
          </div>
          <div class="field">
            <label for="rfqCustom">Customization Requirements</label>
            <input id="rfqCustom" name="customization" type="text" placeholder="e.g. Custom logo emboss, Pantone color, CAD mold">
          </div>
        </div>

        <div class="field" style="margin-top:16px;">
          <label for="rfqMsg">Technical Specifications / Project Brief <span class="req">*</span></label>
          <textarea id="rfqMsg" name="message" required placeholder="Share target dimensions, garment pocket layout, desired softness, testing standards, or target ship window..."></textarea>
          <span class="field-error">Please include your project requirements.</span>
        </div>

        <label class="consent-row">
          <input type="checkbox" name="privacy_consent" required>
          <span>I agree to the <a href="${root}privacy.html">Privacy Policy</a> and authorize BONZON export sales to respond regarding this commercial inquiry.</span>
        </label>

        <div class="form-actions">
          <button type="submit" class="btn btn-accent">Submit B2B Inquiry</button>
          <a href="${CFG.contact.whatsappUrl}" target="_blank" rel="noopener" class="btn btn-ghost" data-track-loc="rfq_direct_wa">Chat on WhatsApp</a>
        </div>

        <div class="rfq-status" role="status" aria-live="polite"></div>
      </form>
    </div>

    <aside class="channel-panel">
      <div class="kicker">Direct Factory Channels</div>
      <h3 style="font-size:1.2rem;font-weight:600;margin-bottom:8px;">Speak directly with Hanzhong Export Sales</h3>
      <p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:18px;">Skip trading intermediaries. Send drawings, request evaluation samples, or book a live workshop video tour.</p>
      <div class="channel-row">
        <div>
          <div class="channel-k">WhatsApp Direct</div>
          <div class="channel-v">${CFG.contact.whatsappDisplay}</div>
        </div>
        <a href="${CFG.contact.whatsappUrl}" target="_blank" rel="noopener" class="btn btn-dark btn-sm" data-track-loc="contact_panel">Chat</a>
      </div>
      <div class="channel-row">
        <div>
          <div class="channel-k">Export Email</div>
          <div class="channel-v">${CFG.contact.email}</div>
        </div>
        <a href="mailto:${CFG.contact.email}" class="btn btn-ghost btn-sm" data-track-loc="contact_panel">Email</a>
      </div>
      <div class="channel-row">
        <div>
          <div class="channel-k">WeChat</div>
          <div class="channel-v">${CFG.contact.wechat}</div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-copy-wechat>Copy</button>
      </div>
      <div class="channel-row">
        <div>
          <div class="channel-k">Manufacturing Base</div>
          <div class="channel-v">${CFG.legalName}<br><span style="font-weight:400;font-size:0.86rem;color:var(--text-muted);">${CFG.location}</span></div>
        </div>
      </div>
    </aside>
  </div>`;
}

function renderZoneSelector(root) {
  const first = CATALOG.find((p) => p.sku === ZONES_MAP[0].sku) || CATALOG[0];
  const firstM = IMG_META[first.cardImg] || {};
  return `
  <div class="zone-selector" data-zone-selector>
    <div>
      <div class="kicker">Interactive Armor Mapping</div>
      <h3 style="font-size:1.45rem;font-weight:600;letter-spacing:-0.02em;">Select an impact zone to inspect factory specs.</h3>
      <p style="margin-top:10px;font-size:0.9rem;color:var(--text-muted);">Every BONZON insert is molded in FLEXCORE™ slow-rebound PU with breathable hexagonal venting and pocket-ready contours.</p>
      <div class="zone-pills">
        ${ZONES_MAP.map((z, idx) => {
          const prod = CATALOG.find((p) => p.sku === z.sku);
          const m = IMG_META[prod.cardImg] || {};
          return `<button type="button" class="zone-btn${idx === 0 ? ' is-active' : ''}" aria-pressed="${idx === 0}"
            data-sku="${esc(prod.sku)}"
            data-title="${esc(prod.name)}"
            data-desc="${esc(prod.summary)}"
            data-meta="${esc(prod.dimensions)}"
            data-img="${root}${m.webp || prod.cardImg}"
            data-url="${root}products/${prod.slug}.html"
            data-quote-url="${root}contact.html?mode=sample&amp;product=${encodeURIComponent(prod.sku + ' ' + prod.shortName)}">${esc(z.zone)}</button>`;
        }).join('')}
      </div>
    </div>

    <div class="zone-readout">
      <div class="zone-readout-img">
        <img data-zone-img src="${root}${firstM.webp || first.cardImg}" alt="${esc(first.name)}" width="${firstM.w || 600}" height="${firstM.h || 600}" class="img-blend" loading="lazy">
      </div>
      <div>
        <div class="zone-readout-sku" data-zone-sku>${esc(first.sku)}</div>
        <div class="zone-readout-title" data-zone-title>${esc(first.name)}</div>
        <p class="zone-readout-desc" data-zone-desc>${esc(first.summary)}</p>
        <div class="zone-readout-meta" data-zone-meta>${esc(first.dimensions)}</div>
        <div class="zone-readout-actions">
          <a href="${root}products/${first.slug}.html" class="btn btn-dark btn-sm" data-zone-detail>View Technical Page</a>
          <a href="${root}contact.html?mode=sample&amp;product=${encodeURIComponent(first.sku + ' ' + first.shortName)}" class="btn btn-ghost btn-sm" data-zone-quote>Request Sample</a>
        </div>
      </div>
    </div>
  </div>`;
}

/* ==========================================================================
   1. GENERATE HOME PAGE (index.html — 11 Sections)
   ========================================================================== */
function buildHome() {
  const catCounts = {};
  CATALOG.forEach((p) => { catCounts[p.category] = (catCounts[p.category] || 0) + 1; });
  const flagships = FLAGSHIP_SKUS.map((sku) => CATALOG.find((p) => p.sku === sku)).filter(Boolean);

  const content = `
  <!-- 1. HIGH-IMPACT INDUSTRIAL HERO -->
  <section class="hero">
    <div class="hero-media">
      ${pic('assets/brand/hero-armor.jpg', 'BONZON FLEXCORE matte black hexagonal slow-rebound PU motorcycle back and shoulder armor', { eager: true, fetchpriority: 'high', sizes: '100vw' })}
    </div>
    <div class="hero-body">
      <div class="container">
        <div class="hero-copy">
          <div class="kicker">BONZON · Direct China OEM Factory</div>
          <h1 class="hero-title">OEM Impact Protection &amp; Motorcycle Armor Manufacturer</h1>
          <p class="hero-sub">Custom Slow-Rebound PU Armor, Protective Gear &amp; Riding Apparel Direct from China.</p>
          <div class="hero-actions">
            <a href="contact.html?mode=quote" class="btn btn-accent">Get a Quote</a>
            <a href="contact.html?mode=sample" class="btn btn-ghost-inv">Request Samples</a>
          </div>
        </div>
      </div>
    </div>
    <div class="hero-ledger">
      <div class="container">
        <div class="hero-ledger-grid">
          <div class="hero-ledger-item">
            <div class="ledger-k">Proprietary Core</div>
            <div class="ledger-v">FLEXCORE™ Slow-Rebound PU</div>
          </div>
          <div class="hero-ledger-item">
            <div class="ledger-k">Cold Pliability</div>
            <div class="ledger-v">Flexible After Sub-Zero Freezing</div>
          </div>
          <div class="hero-ledger-item">
            <div class="ledger-k">OEM Prototyping</div>
            <div class="ledger-v">~15-Day Custom Sample Cycle</div>
          </div>
          <div class="hero-ledger-item">
            <div class="ledger-k">Vertical Plant</div>
            <div class="ledger-v">PU Molding + Industrial Sewing</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. CORE MANUFACTURING CAPABILITIES & TRUST SIGNALS -->
  <section class="sec sec-white">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">Manufacturing Capabilities</div>
          <h2 class="sec-title">Vertically integrated protection manufacturing—without trading markups.</h2>
        </div>
        <p class="sec-lead">Operating in Hanzhong, Shaanxi since July 2020, Hanzhong Bangzhuo Technology unites polyurethane formulation, mold tooling, pattern cutting, and industrial garment sewing in one export-ready facility.</p>
      </div>

      <div class="cap-grid">
        <article class="cap-item">
          <div class="cap-code">01 / ELASTOMER MOLDING</div>
          <h3 class="cap-title">In-House Slow-Rebound PU</h3>
          <p class="cap-desc">Formulated FLEXCORE™ polyurethane molded across full body zones—from slim 10 mm shoulder inserts to vented 14 mm dorsal protectors.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">02 / GARMENT INTEGRATION</div>
          <h3 class="cap-title">Cutting &amp; 4-Needle 6-Thread Sewing</h3>
          <p class="cap-desc">In-house cutting tables and industrial flatlock sewing lines produce stretch sleeves, armored jackets, and base-layer riding suits.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">03 / OEM TOOLING</div>
          <h3 class="cap-title">Custom Geometry &amp; Branding</h3>
          <p class="cap-desc">Custom pocket contours, Pantone compounds, embossed brand logos, woven labels, and private-label retail packaging with ~15-day sampling.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">04 / GLOBAL EXPORT</div>
          <h3 class="cap-title">Direct Supply Across 6 Regions</h3>
          <p class="cap-desc">Serving motorcycle apparel brands and protective gear distributors across Europe, North &amp; South America, Southeast Asia, Northeast Asia, and the Middle East.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- 3. PRODUCT CATEGORIES & KEY PRODUCTION MODELS -->
  <section class="sec sec-paper">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">Product Catalog</div>
          <h2 class="sec-title">Five protective systems. Nineteen indexable B2B models.</h2>
        </div>
        <div>
          <a href="products/index.html" class="btn btn-dark">Browse Full Catalog (19)</a>
        </div>
      </div>

      <div class="systems-bar">
        ${CATEGORIES.map((c) => `
          <a href="products/index.html?category=${c.id}" class="sys-link">
            <span class="sys-link-count">${String(catCounts[c.id] || 0).padStart(2, '0')} SKUs</span>
            <span>
              <span class="sys-link-title" style="display:block;">${c.label}</span>
              <span class="sys-link-sub" style="display:block;">${c.sub}</span>
            </span>
          </a>`).join('')}
      </div>

      <div class="studio-grid">
        ${flagships.map((p) => renderProductCard(p, '')).join('')}
      </div>
    </div>
  </section>

  <!-- 4. FLEXCORE™ MATERIAL TECHNOLOGY & 7-ZONE ARMOR SELECTOR -->
  <section class="sec sec-white">
    <div class="container">
      <div class="split-editorial">
        <figure>
          <div class="media-frame">
            ${pic('assets/brand/material-flex.jpg', 'Hands flexing a BONZON FLEXCORE perforated hexagonal slow-rebound PU armor insert', { sizes: '(max-width: 960px) 100vw, 660px' })}
          </div>
          <figcaption class="fig-cap">FIG. 01 — FLEXCORE™ perforated hexagonal slow-rebound PU matrix</figcaption>
        </figure>

        <div>
          <div class="kicker">FLEXCORE™ Material Platform</div>
          <h2 class="sec-title">Supple during hours in the saddle. Engineered to disperse sudden shock.</h2>
          <p class="sec-lead">Developed as BONZON’s independent slow-rebound PU material architecture, FLEXCORE™ replaces stiff hard-plastic bulk with an open-vented elastomer that conforms naturally to moving joints and resists winter stiffening.</p>

          <dl class="spec-ledger" style="margin-top:24px;">
            <div class="spec-ledger-row"><dt>Material Behavior</dt><dd>Rate-sensitive slow-rebound PU elastomer</dd></div>
            <div class="spec-ledger-row"><dt>Ergonomic Flexibility</dt><dd>Bends smoothly across elbows, knees, shoulders &amp; spine</dd></div>
            <div class="spec-ledger-row"><dt>Low-Temperature Use</dt><dd>Maintains manual pliability after sub-zero freezing</dd></div>
            <div class="spec-ledger-row"><dt>Recovery &amp; Durability</dt><dd>Controlled slow rebound built for multi-season riding wear</dd></div>
          </dl>

          <div style="margin-top:28px;">
            <a href="technology.html" class="text-link">Explore FLEXCORE™ Engineering <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></a>
          </div>
        </div>
      </div>

      ${renderZoneSelector('')}
    </div>
  </section>

  <!-- 5. REAL MATERIAL TEST & PERFORMANCE PROOF -->
  <section class="sec sec-dark">
    <div class="container">
      <div class="video-grid">
        <div class="video-shell">
          <video controls playsinline preload="none" poster="assets/webp/material-flex-768.webp">
            <source src="assets/hero-video.mp4" type="video/mp4">
          </video>
          <div class="video-cap">
            <span>UNEDITED WORKSHOP FOOTAGE · SUB-ZERO FREEZER BEND CHECK</span>
            <span>0:54</span>
          </div>
        </div>

        <div>
          <div class="kicker">Verified Workshop Proof</div>
          <h2 class="sec-title" style="color:var(--white);">Cold-weather flexibility, filmed unedited.</h2>
          <p class="sec-lead">Standard EVA foams and low-grade plastics turn rigid and brittle in winter riding temperatures. Watch our unedited factory clip demonstrating a FLEXCORE™ PU insert removed directly from freezer storage and bent manually without cracking.</p>

          <dl class="spec-ledger" style="margin-top:24px;">
            <div class="spec-ledger-row"><dt>Footage Policy</dt><dd>Unedited plant test—zero CGI exaggeration</dd></div>
            <div class="spec-ledger-row"><dt>Lab Testing Support</dt><dd>Third-party lab impact testing coordinated per buyer spec</dd></div>
            <div class="spec-ledger-row"><dt>Sample Evaluation</dt><dd>Order physical inserts to run your own freezer &amp; fit checks</dd></div>
          </dl>

          <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;">
            <a href="contact.html?mode=sample" class="btn btn-accent">Request Evaluation Sample</a>
            <a href="technology.html" class="btn btn-ghost-inv">Material Comparison</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. REAL-WORLD APPLICATION SCENARIOS -->
  <section class="sec-dark" style="border-top:1px solid var(--line-inv);">
    <div class="campaign-banner">
      ${pic('assets/brand/moto-editorial.jpg', 'Motorcycle rider wearing technical armored riding jacket on an overcast mountain road', { sizes: '100vw' })}
      <div class="campaign-overlay">
        <div class="container">
          <div class="kicker">Application Verticals</div>
          <h2 class="sec-title" style="color:var(--white);max-width:640px;">Engineered for motorcycle apparel brands, off-road gear &amp; technical protection.</h2>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="app-grid">
        <article class="app-card">
          <div class="cap-code">01 / STREET &amp; TRACK</div>
          <h3>Motorcycle Jackets &amp; Suits</h3>
          <p>Drop-in back, shoulder, elbow, chest, hip, and tailbone PU inserts cut to fit leather, textile, and mesh garment pockets.</p>
        </article>
        <article class="app-card">
          <div class="cap-code">02 / OFF-ROAD &amp; MX</div>
          <h3>Enduro &amp; Motocross Guards</h3>
          <p>Articulated compression knee/elbow sleeves and breathable hexagonal armor designed for aggressive joint movement.</p>
        </article>
        <article class="app-card">
          <div class="cap-code">03 / CYCLING &amp; YOUTH</div>
          <h3>MTB, Skating &amp; Kids Gear</h3>
          <p>Lightweight modular armor plates, open-strap youth pad sets, and slip-on compression guards for junior &amp; urban riders.</p>
        </article>
        <article class="app-card">
          <div class="cap-code">04 / COLD &amp; WORKWEAR</div>
          <h3>Winter &amp; Industrial Use</h3>
          <p>Sub-zero flexible slow-rebound PU cores suitable for snowsport impact shorts and custom kneeling / industrial PPE programs.</p>
        </article>
      </div>
    </div>
  </section>

  <!-- 7. OEM / ODM CUSTOMIZATION SERVICES -->
  <section class="sec sec-white">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">OEM / ODM Services</div>
          <h2 class="sec-title">Private-label tooling &amp; custom protective gear built to your tech pack.</h2>
        </div>
        <div>
          <a href="oem-odm.html" class="btn btn-dark">OEM Capabilities &amp; Videos</a>
        </div>
      </div>

      <div class="step-list">
        <div class="step-row">
          <div class="step-num">01</div>
          <div class="step-title">Drawing &amp; Spec Alignment</div>
          <p class="step-desc">Send 2D/3D CAD files, pocket dimensions, reference samples, desired softness, and estimated volume.</p>
        </div>
        <div class="step-row">
          <div class="step-num">02</div>
          <div class="step-title">Tooling &amp; Commercial Quote</div>
          <p class="step-desc">Confirm stock-mold customization or new aluminum tooling schedule, unit price tiers, and branding details.</p>
        </div>
        <div class="step-row">
          <div class="step-num">03</div>
          <div class="step-title">Prototyping (~15 Days)</div>
          <p class="step-desc">Physical FLEXCORE™ inserts or sewn guard/garment prototypes delivered for pocket-fit and cold-flex validation.</p>
        </div>
        <div class="step-row">
          <div class="step-num">04</div>
          <div class="step-title">In-House Batch Production</div>
          <p class="step-desc">PU compound molding, fabric cutting, and industrial stitching executed under controlled Hanzhong workshop lines.</p>
        </div>
        <div class="step-row">
          <div class="step-num">05</div>
          <div class="step-title">Inspection &amp; Export Dispatch</div>
          <p class="step-desc">Pre-shipment dimensional, visual, and weight checks followed by export carton shipping via air, rail, or sea.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. FACTORY PRODUCTION & QUALITY CONTROL -->
  <section class="sec sec-slate">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">Hanzhong Factory &amp; QC</div>
          <h2 class="sec-title" style="color:var(--white);">Real workshops. Auditable production lines.</h2>
        </div>
        <div>
          <a href="factory.html" class="btn btn-ghost-inv">Factory Profile &amp; Audit Info</a>
        </div>
      </div>

      <div class="workshop-grid">
        <figure class="workshop-card">
          ${pic('assets/armor-jackets-and-riding-suits.jpg', 'BONZON Hanzhong manufacturing facility exterior and logistics entrance', { sizes: '(max-width: 900px) 48vw, 320px' })}
          <figcaption>Hanzhong facility &amp; export loading bay</figcaption>
        </figure>
        <figure class="workshop-card">
          ${pic('assets/img-14.jpg', 'Industrial sewing floor and rolled technical fabric racks', { sizes: '(max-width: 900px) 48vw, 320px' })}
          <figcaption>Industrial sewing floor &amp; raw fabric racks</figcaption>
        </figure>
        <figure class="workshop-card">
          ${pic('assets/img-13.jpg', 'Batch garment and protective sleeve stitching assembly line', { sizes: '(max-width: 900px) 48vw, 320px' })}
          <figcaption>Protective sleeve &amp; garment assembly line</figcaption>
        </figure>
        <figure class="workshop-card">
          ${pic('assets/img-15.jpg', 'Bright multi-station protective gear production floor', { sizes: '(max-width: 900px) 48vw, 320px' })}
          <figcaption>Multi-station stitching &amp; QC inspection floor</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- 9. PROCUREMENT FAQ -->
  <section class="sec sec-paper">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">Buyer FAQ</div>
          <h2 class="sec-title">Common procurement &amp; OEM engineering questions.</h2>
        </div>
      </div>

      <div class="faq-list">
        ${FAQ_ITEMS.map((item, i) => `
        <div class="faq-item${i === 0 ? ' is-open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${i === 0}">
            <span>${esc(item.q)}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <div class="faq-a">${esc(item.a)}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- 10. HIGH-CONVERSION RFQ INQUIRY SECTION -->
  <section class="sec sec-white" id="rfq">
    <div class="container">
      <div class="sec-head-bar">
        <div>
          <div class="kicker">Request for Quotation</div>
          <h2 class="sec-title">Start your sample evaluation or OEM project.</h2>
        </div>
        <p class="sec-lead">Submit your target SKUs, quantities, and branding brief for direct factory pricing from our Hanzhong export team.</p>
      </div>
      ${renderRfqSection('', '', '', 'quote')}
    </div>
  </section>`;

  const html = renderShell({
    title: 'BONZON — OEM Motorcycle Armor & Slow-Rebound PU Impact Protection Manufacturer',
    description: 'Direct China manufacturer of FLEXCORE™ slow-rebound PU motorcycle armor inserts, back protectors, protective limb sleeves, and custom OEM riding apparel. Samples & private label.',
    canonicalPath: 'index.html',
    ogImage: 'assets/brand/hero-armor.jpg',
    activeNav: 'home',
    root: '',
    preloadHero: true,
    schemas: [orgSchema()],
    content
  });
  fs.writeFileSync('index.html', html);
}

/* ==========================================================================
   2. GENERATE PRODUCT CATALOG (products/index.html)
   ========================================================================== */
function buildCatalog() {
  fs.mkdirSync('products', { recursive: true });
  const counts = { all: CATALOG.length };
  CATALOG.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });

  const content = `
  <section class="page-head-light">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="../index.html">Home</a><span>/</span><span>Products</span>
      </nav>
      <h1 class="page-h1">Motorcycle Armor &amp; PU Protective Gear Catalog</h1>
      <p class="sec-lead">All 19 factory-direct BONZON models engineered with FLEXCORE™ slow-rebound PU. Click any SKU for complete technical specifications, customization scope, and sample RFQ.</p>
    </div>
  </section>

  <div class="catalog-toolbar">
    <div class="container">
      <div class="toolbar-inner">
        <div class="cat-scroll" role="tablist" aria-label="Product categories">
          <button type="button" class="cat-tab is-active" role="tab" aria-selected="true" data-cat-tab="all">All Models <span class="cnt">${counts.all}</span></button>
          ${CATEGORIES.map((c) => `<button type="button" class="cat-tab" role="tab" aria-selected="false" data-cat-tab="${c.id}">${c.label} <span class="cnt">${counts[c.id] || 0}</span></button>`).join('')}
        </div>

        <div class="toolbar-filters">
          <label for="zoneFilter" class="sr-only">Filter by protection zone</label>
          <select id="zoneFilter" class="filter-select" aria-label="Filter by protection zone">
            <option value="all">All Body Zones</option>
            <option value="Back">Back</option>
            <option value="Shoulders">Shoulders</option>
            <option value="Elbows">Elbows</option>
            <option value="Knees">Knees</option>
            <option value="Chest">Chest</option>
            <option value="Hips">Hips</option>
            <option value="Tailbone">Tailbone</option>
            <option value="Full Body">Full Body</option>
          </select>
          <button type="button" id="patentFilter" class="filter-pill-btn" aria-pressed="false">Design Patents</button>
          <label for="catalogSearch" class="sr-only">Search catalog</label>
          <input type="search" id="catalogSearch" class="filter-search" placeholder="Search SKU, zone, size..." autocomplete="off">
        </div>
      </div>
    </div>
  </div>

  <section class="sec sec-white" style="padding-top:32px;">
    <div class="container">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:24px;font-size:0.84rem;color:var(--text-subtle);">
        <span id="catalogResultCount">Showing ${CATALOG.length} of ${CATALOG.length} factory-direct models</span>
        <span>FLEXCORE™ slow-rebound PU cores · Independent non-D3O® OEM supplier</span>
      </div>

      <div class="studio-grid cols-4" id="catalogGrid">
        ${CATALOG.map((p) => renderProductCard(p, '../')).join('')}
      </div>

      <div id="catalogEmpty" hidden style="text-align:center;padding:64px 20px;color:var(--text-muted);">
        <p>No matching models found for your current filters.</p>
        <button type="button" id="catalogReset" class="btn btn-dark btn-sm" style="margin-top:14px;">Reset All Filters</button>
      </div>
    </div>
  </section>`;

  const html = renderShell({
    title: 'Motorcycle Armor & PU Impact Protectors Catalog (19 SKUs) | BONZON OEM',
    description: 'Browse 19 factory-direct motorcycle armor inserts, back protectors, knee & elbow guard sleeves, youth pads, and OEM armored riding garments from BONZON China.',
    canonicalPath: 'products/index.html',
    ogImage: 'assets/brand/hero-armor.jpg',
    activeNav: 'products',
    root: '../',
    headerLight: true,
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${BASE}/` },
        { name: 'Products', url: `${BASE}/products/` }
      ])
    ],
    content
  });
  fs.writeFileSync('products/index.html', html);
}

/* ==========================================================================
   3. GENERATE 19 INDIVIDUAL INDEXABLE PRODUCT PAGES (products/<slug>.html)
   ========================================================================== */
function buildProductPages() {
  for (const p of CATALOG) {
    const gallery = p.gallery.filter((g) => fs.existsSync(g));
    const mainSrc = gallery[0] || p.cardImg;
    const mainM = IMG_META[mainSrc] || { w: 600, h: 600, whiteBg: true };
    const related = CATALOG.filter((x) => x.category === p.category && x.sku !== p.sku).slice(0, 4);
    const quoteQuery = encodeURIComponent(`${p.sku} — ${p.shortName}`);
    const waText = encodeURIComponent(`Hello BONZON, I am requesting B2B pricing and sample terms for ${p.sku} (${p.name}).`);

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      sku: p.sku,
      mpn: p.sku,
      description: p.summary,
      category: p.family,
      material: p.material,
      brand: { '@type': 'Brand', name: 'BONZON' },
      manufacturer: { '@id': `${BASE}/#organization` },
      image: gallery.map((g) => `${BASE}/${g}`),
      url: `${BASE}/products/${p.slug}.html`
    };

    const bcSchema = breadcrumbSchema([
      { name: 'Home', url: `${BASE}/` },
      { name: 'Products', url: `${BASE}/products/` },
      { name: p.shortName, url: `${BASE}/products/${p.slug}.html` }
    ]);

    const content = `
    <section class="sec-white">
      <div class="container" style="padding-top:24px;">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="../index.html">Home</a><span>/</span>
          <a href="index.html">Products</a><span>/</span>
          <a href="index.html?category=${p.category}">${esc(p.family)}</a><span>/</span>
          <span>${esc(p.sku)}</span>
        </nav>

        <div class="pdp-top">
          <div class="pdp-gallery">
            <div class="pdp-stage" id="pdpStage" title="Click to enlarge">
              <img id="pdpMainImg" src="../${mainM.webp || mainSrc}" alt="${esc(p.name)}" width="${mainM.w}" height="${mainM.h}" class="${mainM.whiteBg ? 'img-blend' : ''}" fetchpriority="high">
            </div>
            ${gallery.length > 1 ? `
            <div class="pdp-thumbs">
              ${gallery.map((g, i) => {
                const gm = IMG_META[g] || { w: 600, h: 600, whiteBg: true };
                return `<button type="button" class="pdp-thumb${i === 0 ? ' is-active' : ''}" data-full-src="../${gm.webp || g}" data-white-bg="${Boolean(gm.whiteBg)}" aria-label="Angle ${i + 1}">
                  <img src="../${gm.webp || g}" alt="${esc(p.shortName)} view ${i + 1}" width="68" height="68" class="${gm.whiteBg ? 'img-blend' : ''}" loading="lazy">
                </button>`;
              }).join('')}
            </div>` : ''}
          </div>

          <div>
            <div class="pdp-sku-row">
              <span>SKU: ${esc(p.sku)}</span>
              <span>·</span>
              <span>${esc(p.family)}</span>
              ${p.patent ? '<span class="pdp-patent-pill">Design Patent</span>' : ''}
            </div>
            <h1 class="pdp-title">${esc(p.name)}</h1>
            <p class="pdp-summary">${esc(p.summary)}</p>

            <dl class="pdp-facts">
              <div class="pdp-fact-row"><dt>Core Material</dt><dd>${esc(p.material)}</dd></div>
              <div class="pdp-fact-row"><dt>Protection Zones</dt><dd>${esc(p.zones.join(', '))}</dd></div>
              <div class="pdp-fact-row"><dt>Dimensions</dt><dd>${esc(p.dimensions)}</dd></div>
              <div class="pdp-fact-row"><dt>Unit Weight</dt><dd class="${p.weight.includes('Pending') ? 'pending-note' : ''}">${esc(p.weight)}</dd></div>
              <div class="pdp-fact-row"><dt>MOQ / Trial</dt><dd>${esc(p.moq)}</dd></div>
              <div class="pdp-fact-row"><dt>Sample Policy</dt><dd>${esc(p.samplePolicy)}</dd></div>
              <div class="pdp-fact-row"><dt>Lead Time</dt><dd class="pending-note">${esc(p.leadTime)}</dd></div>
              <div class="pdp-fact-row"><dt>Packaging</dt><dd>${esc(p.packaging)}</dd></div>
              <div class="pdp-fact-row"><dt>Testing Standards</dt><dd>${esc(p.testStandards)}</dd></div>
            </dl>

            <div class="pdp-cta-stack">
              <a href="../contact.html?mode=quote&amp;product=${quoteQuery}" class="btn btn-accent">Request Product Quote</a>
              <a href="../contact.html?mode=sample&amp;product=${quoteQuery}" class="btn btn-dark">Request Sample</a>
              <button type="button" class="btn btn-ghost" data-add-sku="${esc(p.sku)}" data-add-name="${esc(p.shortName)}" data-add-img="${esc(p.cardImg)}" data-full-label="Add to Inquiry List">Add to Inquiry List</button>
              <a href="${CFG.contact.whatsappUrl}?text=${waText}" target="_blank" rel="noopener" class="btn btn-ghost" data-track-loc="pdp_${p.sku}">WhatsApp Inquiry</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="sec sec-paper">
      <div class="container">
        <div class="pdp-detail-grid">
          <div>
            <div class="kicker">Applications &amp; OEM Scope</div>
            <h2 class="sec-title" style="font-size:1.55rem;">Real-World Applications</h2>
            <ul class="bullet-list">
              ${p.applications.map((a) => `<li>${esc(a)}</li>`).join('')}
            </ul>

            <h3 style="margin-top:32px;font-size:1.15rem;font-weight:600;">Available OEM / ODM Customizations</h3>
            <ul class="bullet-list">
              ${p.customOptions.map((c) => `<li>${esc(c)}</li>`).join('')}
            </ul>
          </div>

          <div>
            <div class="kicker">Factory Datasheet</div>
            <h2 class="sec-title" style="font-size:1.55rem;">Complete Specification Table</h2>
            <dl class="spec-ledger" style="margin-top:18px;">
              ${p.specs.map(([k, v]) => `<div class="spec-ledger-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
            </dl>
            <div class="notice-box" style="margin-top:20px;">
              <strong>Compliance &amp; Data Transparency:</strong> BONZON manufactures independent FLEXCORE™ slow-rebound PU cores (not D3O® branded). Where exact unit weight, carton packing count, or third-party certification reports are marked pending, confirmed figures are issued directly with your formal quotation.
            </div>
          </div>
        </div>
      </div>
    </section>

    ${related.length ? `
    <section class="sec sec-white">
      <div class="container">
        <div class="sec-head-bar">
          <div>
            <div class="kicker">Related Models</div>
            <h2 class="sec-title" style="font-size:1.75rem;">More in ${esc(p.family)}</h2>
          </div>
          <a href="index.html?category=${p.category}" class="text-link">View category <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg></a>
        </div>
        <div class="studio-grid cols-4">
          ${related.map((r) => renderProductCard(r, '../')).join('')}
        </div>
      </div>
    </section>` : ''}`;

    const html = renderShell({
      title: p.seoTitle,
      description: p.seoDesc,
      canonicalPath: `products/${p.slug}.html`,
      ogImage: mainSrc,
      ogType: 'product',
      activeNav: 'products',
      root: '../',
      headerLight: true,
      bodyAttrs: `data-pdp-sku="${esc(p.sku)}" data-pdp-name="${esc(p.shortName)}" data-pdp-category="${esc(p.family)}"`,
      schemas: [productSchema, bcSchema],
      content
    });
    fs.writeFileSync(`products/${p.slug}.html`, html);
  }
}

/* ==========================================================================
   4. GENERATE DEDICATED TECHNOLOGY PAGE (technology.html)
   ========================================================================== */
function buildTechnology() {
  const content = `
  <section class="page-head">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb" style="color:var(--text-inv-subtle);">
        <a href="index.html">Home</a><span>/</span><span>FLEXCORE™ Technology</span>
      </nav>
      <div class="split-editorial">
        <div>
          <div class="kicker">BONZON Material Engineering</div>
          <h1 class="page-h1">FLEXCORE™ Slow-Rebound PU Impact Technology</h1>
          <p class="sec-lead" style="color:var(--text-inv-muted);">Our proprietary polyurethane elastomer formulation balances all-day garment flexibility, strain-rate impact energy dispersion, sub-zero stability, and repeatable rebound recovery.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;">
            <a href="contact.html?mode=sample" class="btn btn-accent">Order Material Evaluation Kit</a>
            <a href="products/index.html?category=inserts" class="btn btn-ghost-inv">View Armor Inserts</a>
          </div>
        </div>
        <div class="media-frame">
          ${pic('assets/brand/macro-core.jpg', 'Macro detail of FLEXCORE hexagonal slow-rebound PU elastomer structure', { eager: true, sizes: '(max-width: 960px) 100vw, 580px' })}
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec-white">
    <div class="container">
      <div class="kicker">Performance Principles</div>
      <h2 class="sec-title">Six engineering characteristics of FLEXCORE™ PU.</h2>
      <div class="cap-grid" style="margin-top:36px;">
        <article class="cap-item">
          <div class="cap-code">01 / CHEMISTRY</div>
          <h3 class="cap-title">Slow-Rebound Polyurethane</h3>
          <p class="cap-desc">Viscoelastic PU matrix formulated to remain soft under slow joint movement while increasing damping resistance under rapid shock.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">02 / DISPERSION</div>
          <h3 class="cap-title">Impact Energy Distribution</h3>
          <p class="cap-desc">Hexagonal lattice walls and contoured ribs spread impact load laterally across the pad footprint instead of concentrating force.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">03 / ERGONOMICS</div>
          <h3 class="cap-title">Low-Profile Comfort</h3>
          <p class="cap-desc">Pre-curved profiles from 10 mm to 14 mm drape naturally inside street jackets, denim trousers, and compression sleeves.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">04 / THERMAL</div>
          <h3 class="cap-title">Sub-Zero Pliability</h3>
          <p class="cap-desc">Maintains manual flexibility after freezer storage, avoiding the brittle hardening common in conventional foams during winter rides.</p>
        </article>
      </div>

      <div class="split-editorial" style="margin-top:64px;">
        <div>
          <div class="kicker">Recovery &amp; Multi-Season Durability</div>
          <h3 style="font-size:1.55rem;font-weight:600;letter-spacing:-0.02em;">Controlled rebound &amp; breathable open-cell venting.</h3>
          <p style="margin-top:14px;color:var(--text-muted);font-size:0.95rem;">After compression, FLEXCORE™ PU returns steadily to its molded contour without permanent crease collapse. Full-through hexagonal perforations allow warm air and moisture to escape during hot summer touring or high-output off-road sessions.</p>
          <div class="notice-box" style="margin-top:20px;">
            <strong>Testing &amp; Certification Honesty:</strong> BONZON never publishes fabricated kN lab numbers or unverified CE badges. Third-party impact testing (such as EN 1621-1 / EN 1621-2 evaluation) is coordinated directly with accredited laboratories according to each OEM customer’s target market compliance plan.
          </div>
        </div>
        <figure>
          <div class="media-frame">
            ${pic('assets/img-11.jpg', 'Close-up hand compression check of BONZON hexagonal armor pad', { sizes: '(max-width: 960px) 100vw, 560px' })}
          </div>
          <figcaption class="fig-cap">FIG. 02 — Tactile compression &amp; slow-rebound recovery inspection</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="sec sec-paper">
    <div class="container">
      <div class="kicker">Qualitative Engineering Matrix</div>
      <h2 class="sec-title">FLEXCORE™ Slow-Rebound PU vs. Conventional Alternatives</h2>
      <p class="sec-lead" style="margin-bottom:28px;">Qualitative comparison based on structural behavior across real riding conditions (exact laboratory kN values vary by pad thickness and test protocol).</p>

      <div class="table-scroll">
        <table class="eng-table">
          <thead>
            <tr>
              <th>Evaluation Dimension</th>
              <th class="col-highlight">BONZON FLEXCORE™ PU</th>
              <th>Standard EVA Foam</th>
              <th>Rigid Hard PP Shell</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Everyday Riding Comfort</td>
              <td class="col-highlight">Soft &amp; body-conforming in motion</td>
              <td>Moderately soft, limited contour wrap</td>
              <td>Bulky and restrictive in street apparel</td>
            </tr>
            <tr>
              <td>Rate-Sensitive Damping</td>
              <td class="col-highlight">Slow-rebound viscoelastic response</td>
              <td>Passive spring-back compression</td>
              <td>Rigid deflection requiring thick foam backing</td>
            </tr>
            <tr>
              <td>Cold-Weather Pliability</td>
              <td class="col-highlight">Remains manually pliable after freezing</td>
              <td>Noticeably stiffens in low temperatures</td>
              <td>Becomes harder / brittle in severe cold</td>
            </tr>
            <tr>
              <td>Airflow Ventilation</td>
              <td class="col-highlight">Full-through hexagonal airflow apertures</td>
              <td>Closed-cell heat retention</td>
              <td>Limited to peripheral vent slots</td>
            </tr>
            <tr>
              <td>OEM Pocket Customization</td>
              <td class="col-highlight">Custom mold silhouette, hardness &amp; logo</td>
              <td>Die-cut flat sheets only</td>
              <td>High injection-tooling complexity</td>
            </tr>
          </tbody>
        </table>
      </div>

      ${renderZoneSelector('')}
    </div>
  </section>

  <section class="sec sec-dark">
    <div class="container">
      <div class="video-grid">
        <div class="video-shell">
          <video controls playsinline preload="none" poster="assets/webp/material-flex-768.webp">
            <source src="assets/hero-video.mp4" type="video/mp4">
          </video>
          <div class="video-cap"><span>UNEDITED WORKSHOP FREEZER BEND CHECK</span><span>0:54</span></div>
        </div>
        <div>
          <div class="kicker">Workshop Verification</div>
          <h2 class="sec-title" style="color:var(--white);">Test FLEXCORE™ with your own hands.</h2>
          <p class="sec-lead">Evaluate softness, recovery speed, and post-freezer pliability firsthand before specifying armor inserts for your next riding garment collection.</p>
          <div style="margin-top:24px;">
            <a href="contact.html?mode=sample" class="btn btn-accent">Request Evaluation Sample</a>
          </div>
        </div>
      </div>
    </div>
  </section>`;

  const html = renderShell({
    title: 'FLEXCORE™ Slow-Rebound PU Material Technology | BONZON Armor Manufacturer',
    description: 'Learn how BONZON FLEXCORE™ slow-rebound PU elastomer delivers flexible comfort, impact energy dispersion, sub-zero pliability, and multi-season recovery for motorcycle armor.',
    canonicalPath: 'technology.html',
    ogImage: 'assets/brand/macro-core.jpg',
    activeNav: 'technology',
    root: '',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${BASE}/` },
        { name: 'FLEXCORE™ Technology', url: `${BASE}/technology.html` }
      ])
    ],
    content
  });
  fs.writeFileSync('technology.html', html);
}

/* ==========================================================================
   5. GENERATE OEM / ODM PAGE (oem-odm.html)
   ========================================================================== */
function buildOem() {
  const content = `
  <section class="page-head">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb" style="color:var(--text-inv-subtle);">
        <a href="index.html">Home</a><span>/</span><span>OEM / ODM</span>
      </nav>
      <div class="kicker">Private-Label Engineering</div>
      <h1 class="page-h1">OEM &amp; ODM Motorcycle Armor Customization</h1>
      <p class="sec-lead" style="color:var(--text-inv-muted);">Partner directly with our Hanzhong manufacturing plant for custom mold geometry, hardness tuning, private-label embossing, retail packaging, and complete sewn riding gear.</p>
      <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="contact.html?mode=oem" class="btn btn-accent">Start an OEM Brief</a>
        <a href="contact.html?mode=sample" class="btn btn-ghost-inv">Request Stock Samples</a>
      </div>
    </div>
  </section>

  <section class="sec sec-white">
    <div class="container">
      <div class="kicker">Customization Scope</div>
      <h2 class="sec-title">What you can customize with BONZON.</h2>
      <div class="cap-grid" style="margin-top:36px;">
        <article class="cap-item">
          <div class="cap-code">01 / TOOLING</div>
          <h3 class="cap-title">Custom Mold Geometry</h3>
          <p class="cap-desc">Develop bespoke insert outlines, thickness gradients, and flex hinges from your 2D/3D CAD files or garment pocket templates.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">02 / COMPOUND</div>
          <h3 class="cap-title">Color &amp; Softness Tuning</h3>
          <p class="cap-desc">Match signature brand Pantone shades and adjust elastomer firmness for street, adventure, off-road, or youth applications.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">03 / BRANDING</div>
          <h3 class="cap-title">Embossed Logo &amp; Pack</h3>
          <p class="cap-desc">Mold-embossed private-label logos, woven fabric tags, silicone cuff prints, and export-ready retail polybags or display boxes.</p>
        </article>
        <article class="cap-item">
          <div class="cap-code">04 / APPAREL</div>
          <h3 class="cap-title">Complete Armored Garments</h3>
          <p class="cap-desc">In-house cutting and four-needle six-thread Lycra stitching for armored jackets, compression pants, and articulated limb sleeves.</p>
        </article>
      </div>
    </div>
  </section>

  <section class="sec sec-paper">
    <div class="container">
      <div class="kicker">5-Stage Workflow</div>
      <h2 class="sec-title">From CAD brief to export delivery.</h2>
      <div class="step-list" style="margin-top:32px;">
        <div class="step-row"><div class="step-num">01</div><div class="step-title">Tech Pack &amp; Requirements</div><p class="step-desc">Provide dimensions, 3D drawings, reference pads, target application, colorways, and estimated volume.</p></div>
        <div class="step-row"><div class="step-num">02</div><div class="step-title">Engineering Review &amp; Quote</div><p class="step-desc">Confirm whether stock-mold adaptation or new tooling fits best, along with tiered unit pricing and lead times.</p></div>
        <div class="step-row"><div class="step-num">03</div><div class="step-title">Sample Production (~15 Days)</div><p class="step-desc">Physical samples shipped for pocket fit, visual branding, and cold-flex validation prior to batch commitment.</p></div>
        <div class="step-row"><div class="step-num">04</div><div class="step-title">Controlled Batch Production</div><p class="step-desc">PU molding, fabric cutting, and multi-station industrial stitching performed under in-house Hanzhong supervision.</p></div>
        <div class="step-row"><div class="step-num">05</div><div class="step-title">QC Sign-Off &amp; Export Logistics</div><p class="step-desc">Batch dimensional and visual inspection followed by export carton shipment via express air, rail, or ocean freight.</p></div>
      </div>
    </div>
  </section>

  <section class="sec sec-dark">
    <div class="container">
      <div class="kicker">Workshop Guard Footage</div>
      <h2 class="sec-title" style="color:var(--white);">Real soft-guard sleeve &amp; seam construction clips.</h2>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px;margin-top:32px;">
        <div class="video-shell">
          <video controls playsinline preload="none" poster="assets/webp/p-fill-detail__up-new-knee-guard-sleeve-gal2.webp">
            <source src="assets/video-knee-guard-1.mp4" type="video/mp4">
          </video>
          <div class="video-cap"><span>BZ-SL-01 ARTICULATED GUARD SLEEVE — FLEX CHECK</span><span>MP4</span></div>
        </div>
        <div class="video-shell">
          <video controls playsinline preload="none" poster="assets/webp/p-fill-detail__up-new-knee-guard-sleeve-gal1.webp">
            <source src="assets/video-knee-guard-2.mp4" type="video/mp4">
          </video>
          <div class="video-cap"><span>SOFT-CORE RECOVERY &amp; STITCHING FINISH</span><span>MP4</span></div>
        </div>
      </div>
    </div>
  </section>`;

  const html = renderShell({
    title: 'OEM & ODM Custom Motorcycle Protectors & Riding Apparel | BONZON China',
    description: 'Custom OEM/ODM slow-rebound PU motorcycle armor tooling, private-label embossing, color matching, and armored riding garments direct from BONZON Hanzhong factory.',
    canonicalPath: 'oem-odm.html',
    ogImage: 'assets/brand/studio-suit.jpg',
    activeNav: 'oem',
    root: '',
    schemas: [
      breadcrumbSchema([
        { name: 'Home', url: `${BASE}/` },
        { name: 'OEM / ODM', url: `${BASE}/oem-odm.html` }
      ])
    ],
    content
  });
  fs.writeFileSync('oem-odm.html', html);
}

/* ==========================================================================
   6. GENERATE FACTORY & QC PAGE (factory.html — 100% Honest, Zero Fabrication)
   ========================================================================== */
function buildFactory() {
  const content = `
  <section class="page-head">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb" style="color:var(--text-inv-subtle);">
        <a href="index.html">Home</a><span>/</span><span>Factory &amp; QC</span>
      </nav>
      <div class="kicker">Manufacturing Credibility</div>
      <h1 class="page-h1">${CFG.legalName}</h1>
      <p class="sec-lead" style="color:var(--text-inv-muted);">Founded in July 2020 in Hanzhong, Shaanxi Province, China. Direct factory production uniting FLEXCORE™ slow-rebound PU molding, pattern cutting, and industrial garment sewing.</p>
      <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="${CFG.contact.whatsappUrl}?text=${encodeURIComponent('Hello BONZON, I would like to schedule a live video tour of your Hanzhong factory.')}" target="_blank" rel="noopener" class="btn btn-accent" data-track-loc="factory_video_tour">Book Live Video Factory Tour</a>
        <a href="contact.html?mode=quote" class="btn btn-ghost-inv">Request Company Profile</a>
      </div>
    </div>
  </section>

  <section class="sec sec-white">
    <div class="container">
      <div class="pdp-detail-grid">
        <div>
          <div class="kicker">Verified Entity Profile</div>
          <h2 class="sec-title" style="font-size:1.75rem;">Company &amp; Export Overview</h2>
          <dl class="spec-ledger" style="margin-top:20px;">
            <div class="spec-ledger-row"><dt>Legal Entity</dt><dd>${CFG.legalName} (${CFG.legalNameZh})</dd></div>
            <div class="spec-ledger-row"><dt>Established</dt><dd>July 2020</dd></div>
            <div class="spec-ledger-row"><dt>Plant Location</dt><dd>${CFG.location}</dd></div>
            <div class="spec-ledger-row"><dt>House Brands</dt><dd>${CFG.houseBrands.join(' · ')}</dd></div>
            <div class="spec-ledger-row"><dt>Export Regions</dt><dd>${CFG.exportRegions.join(', ')}</dd></div>
            <div class="spec-ledger-row"><dt>Design Patents</dt><dd>Registered design patents held on BZ-JK-121, BZ-KD-101, and BZ-AD-109</dd></div>
          </dl>
        </div>

        <div>
          <div class="kicker">Audit Transparency</div>
          <h2 class="sec-title" style="font-size:1.75rem;">Pending Public Verification Data</h2>
          <p style="margin-top:14px;font-size:0.92rem;color:var(--text-muted);">BONZON maintains a strict zero-exaggeration policy on published metrics. The following corporate figures are shared directly with verified B2B buyers during supplier onboarding and are queued for formal documentation upload:</p>
          <dl class="spec-ledger" style="margin-top:18px;">
            <div class="spec-ledger-row"><dt>Facility Floor Area</dt><dd class="pending-note">Pending formal publication (shared on audit)</dd></div>
            <div class="spec-ledger-row"><dt>Workforce &amp; Lines</dt><dd class="pending-note">Pending formal publication (shared on audit)</dd></div>
            <div class="spec-ledger-row"><dt>Monthly Output Capacity</dt><dd class="pending-note">Confirmed per SKU &amp; order schedule</dd></div>
            <div class="spec-ledger-row"><dt>ISO / Lab Certificates</dt><dd class="pending-note">Official test reports &amp; business license available on request</dd></div>
          </dl>
        </div>
      </div>
    </div>
  </section>

  <section class="sec sec-paper">
    <div class="container">
      <div class="kicker">Production &amp; Quality Control</div>
      <h2 class="sec-title">In-house manufacturing &amp; inspection workflow.</h2>
      <div class="step-list" style="margin-top:28px;">
        <div class="step-row"><div class="step-num">01</div><div class="step-title">Raw Material &amp; Fabric Control</div><p class="step-desc">Incoming checks on PU compound batches, stretch Lycra, and polyester sleeve fabrics prior to production release.</p></div>
        <div class="step-row"><div class="step-num">02</div><div class="step-title">Mold Development &amp; PU Molding</div><p class="step-desc">Controlled pouring, curing, and demolding of FLEXCORE™ slow-rebound PU inserts with edge-trim verification.</p></div>
        <div class="step-row"><div class="step-num">03</div><div class="step-title">Pattern Cutting &amp; Flatlock Stitching</div><p class="step-desc">Dedicated cutting templates and four-needle six-thread industrial sewing stations for guard sleeves and riding garments.</p></div>
        <div class="step-row"><div class="step-num">04</div><div class="step-title">In-Process &amp; Pre-Shipment QC</div><p class="step-desc">Dimensional tolerances, pad flexibility, seam integrity, and visual surface inspection prior to export carton sealing.</p></div>
      </div>
    </div>
  </section>

  <section class="sec sec-white">
    <div class="container">
      <div class="kicker">Facility Photographs</div>
      <h2 class="sec-title">Inside our Hanzhong workshops.</h2>
      <p class="sec-lead" style="margin-bottom:32px;">Authentic photographs of our facility exterior and multi-station industrial sewing production lines.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;">
        <figure class="workshop-card workshop-card-light">
          ${pic('assets/armor-jackets-and-riding-suits.jpg', 'Hanzhong Bangzhuo facility exterior', { sizes: '(max-width: 768px) 100vw, 420px' })}
          <figcaption>Manufacturing facility exterior &amp; logistics access</figcaption>
        </figure>
        <figure class="workshop-card workshop-card-light">
          ${pic('assets/img-14.jpg', 'Industrial sewing floor and fabric storage racks', { sizes: '(max-width: 768px) 100vw, 420px' })}
          <figcaption>Industrial sewing floor &amp; raw fabric inventory</figcaption>
        </figure>
        <figure class="workshop-card workshop-card-light">
          ${pic('assets/img-13.jpg', 'Batch assembly line stitching protective gear', { sizes: '(max-width: 768px) 100vw, 420px' })}
          <figcaption>Batch assembly line for sleeves and garments</figcaption>
        </figure>
        <figure class="workshop-card workshop-card-light">
          ${pic('assets/img-15.jpg', 'Bright modern industrial stitching hall', { sizes: '(max-width: 768px) 100vw, 420px' })}
          <figcaption>Multi-station stitching &amp; assembly hall</figcaption>
        </figure>
        <figure class="workshop-card workshop-card-light">
          ${pic('assets/img-16.jpg', 'Dedicated operator sewing stations', { sizes: '(max-width: 768px) 100vw, 420px' })}
          <figcaption>Dedicated protective gear sewing operators</figcaption>
        </figure>
      </div>
    </div>
  </section>`;

  const html = renderShell({
    title: 'Hanzhong Bangzhuo Technology — Motorcycle Protective Gear Factory & QC | BONZON',
    description: 'Inside BONZON (Hanzhong Bangzhuo Technology Co., Ltd.): real facility photos, slow-rebound PU molding, industrial sewing lines, QC process, and live video factory audits.',
    canonicalPath: 'factory.html',
    ogImage: 'assets/armor-jackets-and-riding-suits.jpg',
    activeNav: 'factory',
    root: '',
    schemas: [
      orgSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${BASE}/` },
        { name: 'Factory & QC', url: `${BASE}/factory.html` }
      ])
    ],
    content
  });
  fs.writeFileSync('factory.html', html);
}

/* ==========================================================================
   7. GENERATE CONTACT / RFQ PAGE (contact.html)
   ========================================================================== */
function buildContact() {
  const content = `
  <section class="page-head-light">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><span>Contact &amp; RFQ</span>
      </nav>
      <h1 class="page-h1">Request a Factory Quote or Evaluation Samples</h1>
      <p class="sec-lead">Submit your SKU list, estimated volume, or OEM drawing requirements directly to our Hanzhong export engineering desk.</p>
    </div>
  </section>

  <section class="sec sec-white" style="padding-top:40px;">
    <div class="container">
      ${renderRfqSection('', '', '', 'quote')}
    </div>
  </section>`;

  const html = renderShell({
    title: 'Contact BONZON — B2B Motorcycle Armor RFQ & Sample Request',
    description: 'Request bulk wholesale pricing, evaluation samples, or custom OEM tooling quotes directly from Hanzhong Bangzhuo Technology (BONZON). WhatsApp & email export desk.',
    canonicalPath: 'contact.html',
    ogImage: 'assets/brand/hero-armor.jpg',
    activeNav: 'contact',
    root: '',
    headerLight: true,
    schemas: [
      orgSchema(),
      breadcrumbSchema([
        { name: 'Home', url: `${BASE}/` },
        { name: 'Contact & RFQ', url: `${BASE}/contact.html` }
      ])
    ],
    content
  });
  fs.writeFileSync('contact.html', html);
}

/* ==========================================================================
   8. GENERATE PRIVACY POLICY (privacy.html) & 404 PAGE (404.html)
   ========================================================================== */
function buildPrivacyAnd404() {
  const privacyContent = `
  <section class="page-head-light">
    <div class="container">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="index.html">Home</a><span>/</span><span>Privacy Policy</span>
      </nav>
      <h1 class="page-h1">Privacy Policy</h1>
      <p class="sec-lead">Last updated: ${TODAY} · ${CFG.legalName} (${CFG.brandName})</p>
    </div>
  </section>
  <section class="sec sec-white" style="padding-top:40px;">
    <div class="container" style="max-width:820px;margin-inline:0;">
      <h2 style="font-size:1.25rem;font-weight:600;margin-bottom:10px;">1. Commercial Information We Collect</h2>
      <p style="color:var(--text-muted);margin-bottom:24px;">When you submit an RFQ, sample request, or OEM inquiry, we collect the business contact details you voluntarily provide—such as your name, company name, country, business email, WhatsApp/phone number, target products, and project notes.</p>
      <h2 style="font-size:1.25rem;font-weight:600;margin-bottom:10px;">2. How We Use Inquiry Data</h2>
      <p style="color:var(--text-muted);margin-bottom:24px;">Your information is used solely to prepare B2B quotations, coordinate sample shipments, evaluate OEM tooling specifications, and communicate regarding your commercial request. We never sell or rent buyer contact records to third parties.</p>
      <h2 style="font-size:1.25rem;font-weight:600;margin-bottom:10px;">3. Analytics &amp; Attribution</h2>
      <p style="color:var(--text-muted);margin-bottom:24px;">When configured by the site owner, standard web analytics (such as Google Analytics 4 or ad conversion pixels) and session UTM parameters may be used in aggregate to measure inquiry channel performance without storing sensitive personal secrets in client code.</p>
      <h2 style="font-size:1.25rem;font-weight:600;margin-bottom:10px;">4. Your Rights &amp; Data Deletion</h2>
      <p style="color:var(--text-muted);">To request access, correction, or deletion of your inquiry correspondence, email <a href="mailto:${CFG.contact.email}" style="text-decoration:underline;">${CFG.contact.email}</a>.</p>
    </div>
  </section>`;

  fs.writeFileSync('privacy.html', renderShell({
    title: 'Privacy Policy | BONZON (Hanzhong Bangzhuo Technology)',
    description: 'B2B commercial inquiry privacy policy for Hanzhong Bangzhuo Technology Co., Ltd. (BONZON).',
    canonicalPath: 'privacy.html',
    activeNav: '',
    root: '',
    headerLight: true,
    content: privacyContent
  }));

  const notFoundContent = `
  <section class="sec sec-white" style="min-height:60vh;display:flex;align-items:center;">
    <div class="container">
      <div class="kicker">Error 404</div>
      <h1 class="page-h1">Page not found.</h1>
      <p class="sec-lead">The URL you requested may have moved during our catalog upgrade. Browse our full 19-SKU catalog or return to the homepage below.</p>
      <div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="${BASE}/" class="btn btn-dark">Return Home</a>
        <a href="${BASE}/products/" class="btn btn-accent">Browse Product Catalog</a>
        <a href="${BASE}/contact.html" class="btn btn-ghost">Contact Export Desk</a>
      </div>
    </div>
  </section>`;

  fs.writeFileSync('404.html', renderShell({
    title: '404 — Page Not Found | BONZON',
    description: 'Page not found on BONZON motorcycle armor and impact protection official website.',
    canonicalPath: '404.html',
    activeNav: '',
    root: `${BASE}/`,
    headerLight: true,
    content: notFoundContent
  }));
}

/* ==========================================================================
   9. GENERATE SITEMAP.XML & ROBOTS.TXT
   ========================================================================== */
function buildSeoFiles() {
  const urls = [
    { loc: `${BASE}/`, prio: '1.0', freq: 'weekly' },
    { loc: `${BASE}/products/`, prio: '0.9', freq: 'weekly' },
    { loc: `${BASE}/technology.html`, prio: '0.8', freq: 'monthly' },
    { loc: `${BASE}/oem-odm.html`, prio: '0.8', freq: 'monthly' },
    { loc: `${BASE}/factory.html`, prio: '0.8', freq: 'monthly' },
    { loc: `${BASE}/contact.html`, prio: '0.8', freq: 'monthly' },
    ...CATALOG.map((p) => ({ loc: `${BASE}/products/${p.slug}.html`, prio: '0.7', freq: 'monthly' }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.prio}</priority>
  </url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync('sitemap.xml', xml);

  const robots = `# BONZON (Hanzhong Bangzhuo Technology Co., Ltd.)
User-agent: *
Allow: /

# Explicitly allow AI search & citation crawlers
User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

Sitemap: ${BASE}/sitemap.xml
`;
  fs.writeFileSync('robots.txt', robots);
}

buildHome();
buildCatalog();
buildProductPages();
buildTechnology();
buildOem();
buildFactory();
buildContact();
buildPrivacyAnd404();
buildSeoFiles();

console.log(`Built 27 static HTML pages (Home + Catalog + ${CATALOG.length} PDPs + Tech + OEM + Factory + Contact + Privacy + 404) + sitemap.xml + robots.txt`);
