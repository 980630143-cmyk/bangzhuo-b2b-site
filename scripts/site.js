/* ==========================================================================
   BONZON · Multi-Page Interactive B2B Controller
   - Mobile Navigation Sheet
   - Cross-Page Inquiry List (localStorage) + Drawer
   - Interactive 7-Zone Armor Selector (Home & Technology)
   - Catalog Filtering (Category, Zone, Patent, Search)
   - Product Detail Gallery & Lightbox
   - Honest Validated Static RFQ Form (Formspree / Web3Forms / Fallback)
   ========================================================================== */
(function (win, doc) {
  'use strict';

  const CFG = win.BONZON_CONFIG || {};
  const CONTACT = CFG.contact || {
    whatsappNumber: '8613772812549',
    email: 'jiruixuan77@gmail.com',
    wechat: 'Ji88688-'
  };
  const RFQ_CFG = CFG.rfq || { enabled: false, endpoint: '' };
  const BASKET_KEY = 'bonzon_rfq_basket_v2';

  function loadBasket() {
    try {
      const raw = JSON.parse(localStorage.getItem(BASKET_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_) {
      return [];
    }
  }

  let basket = loadBasket();

  function saveBasket() {
    try { localStorage.setItem(BASKET_KEY, JSON.stringify(basket)); } catch (_) {}
  }

  function rootPrefix() {
    return (doc.body && doc.body.dataset.root) || '';
  }

  function showToast(msg) {
    const el = doc.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = doc.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    doc.body.appendChild(ta);
    ta.select();
    try { doc.execCommand('copy'); } catch (_) {}
    doc.body.removeChild(ta);
    showToast(successMsg);
  }

  /* ------------------------------------------------------------------------
     Cross-Page Inquiry List (Basket Drawer)
     ------------------------------------------------------------------------ */
  function isInBasket(sku) {
    return basket.some((item) => item.sku === sku);
  }

  function toggleBasket(item) {
    const idx = basket.findIndex((x) => x.sku === item.sku);
    if (idx >= 0) {
      basket.splice(idx, 1);
      showToast('Removed ' + item.sku + ' from inquiry list');
    } else {
      basket.push(item);
      showToast('Added ' + item.sku + ' to inquiry list');
    }
    saveBasket();
    syncBasketUI();
  }

  function syncBasketUI() {
    const badge = doc.getElementById('headerBasketCount');
    if (badge) {
      badge.textContent = String(basket.length);
      badge.hidden = basket.length === 0;
    }

    // Update all add-to-list buttons across cards & product pages
    doc.querySelectorAll('[data-add-sku]').forEach((btn) => {
      const added = isInBasket(btn.dataset.addSku);
      btn.classList.toggle('is-added', added);
      if (btn.classList.contains('mini-add-btn')) {
        btn.textContent = added ? 'Added ✓' : '+ RFQ';
      } else if (btn.dataset.fullLabel) {
        btn.textContent = added ? 'Added to Inquiry List ✓' : btn.dataset.fullLabel;
      }
    });

    // Update drawer body
    const body = doc.getElementById('basketDrawerBody');
    const foot = doc.getElementById('basketDrawerFoot');
    if (body && foot) {
      if (!basket.length) {
        body.innerHTML = `<div style="padding: 40px 8px; text-align: center; color: var(--text-muted);">
          <p>Your inquiry list is currently empty.</p>
          <a href="${rootPrefix()}products/index.html" class="btn btn-dark btn-sm" style="margin-top: 14px;">Browse Product Catalog</a>
        </div>`;
        foot.hidden = true;
      } else {
        foot.hidden = false;
        body.innerHTML = basket.map((item, idx) => `
          <div class="basket-row">
            <div class="basket-img"><img src="${rootPrefix()}${item.img}" alt="" class="img-blend"></div>
            <div>
              <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--accent);">${item.sku}</div>
              <div style="font-size:0.88rem;font-weight:600;line-height:1.3;">${item.name}</div>
            </div>
            <button type="button" class="icon-btn" data-remove-idx="${idx}" aria-label="Remove ${item.sku}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
            </button>
          </div>
        `).join('');
      }
    }

    // Populate product field in RFQ forms if user hasn't manually typed something else
    const productInput = doc.querySelector('[data-rfq-product-input]');
    if (productInput && basket.length && !productInput.dataset.userEdited) {
      productInput.value = basket.map((b) => `${b.sku} ${b.name}`).join('; ');
    }
  }

  function openDrawer() {
    const bd = doc.getElementById('basketBackdrop');
    if (!bd) return;
    syncBasketUI();
    bd.hidden = false;
    requestAnimationFrame(() => bd.classList.add('is-open'));
    doc.body.classList.add('no-scroll');
  }

  function closeDrawer() {
    const bd = doc.getElementById('basketBackdrop');
    if (!bd || !bd.classList.contains('is-open')) return;
    bd.classList.remove('is-open');
    setTimeout(() => { bd.hidden = true; syncLock(); }, 240);
  }

  /* ------------------------------------------------------------------------
     Mobile Menu & Lightbox
     ------------------------------------------------------------------------ */
  function openMenu() {
    const m = doc.getElementById('mobileMenu');
    const btn = doc.getElementById('openMenuBtn');
    if (!m) return;
    m.hidden = false;
    requestAnimationFrame(() => m.classList.add('is-open'));
    if (btn) btn.setAttribute('aria-expanded', 'true');
    doc.body.classList.add('no-scroll');
  }

  function closeMenu() {
    const m = doc.getElementById('mobileMenu');
    const btn = doc.getElementById('openMenuBtn');
    if (!m || !m.classList.contains('is-open')) return;
    m.classList.remove('is-open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    setTimeout(() => { m.hidden = true; syncLock(); }, 220);
  }

  function openLightbox(src, alt) {
    const lb = doc.getElementById('lightbox');
    const img = doc.getElementById('lightboxImg');
    if (!lb || !img) return;
    img.src = src;
    img.alt = alt || '';
    lb.hidden = false;
    requestAnimationFrame(() => lb.classList.add('is-open'));
    doc.body.classList.add('no-scroll');
  }

  function closeLightbox() {
    const lb = doc.getElementById('lightbox');
    if (!lb || !lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open');
    setTimeout(() => { lb.hidden = true; syncLock(); }, 180);
  }

  function syncLock() {
    const open = ['mobileMenu', 'basketBackdrop', 'lightbox'].some((id) => {
      const n = doc.getElementById(id);
      return n && n.classList.contains('is-open');
    });
    doc.body.classList.toggle('no-scroll', open);
  }

  /* ------------------------------------------------------------------------
     Catalog Page Filtering (Category, Body Zone, Patent, Search)
     ------------------------------------------------------------------------ */
  function initCatalogFilters() {
    const grid = doc.getElementById('catalogGrid');
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll('.studio-card'));
    const tabs = Array.from(doc.querySelectorAll('[data-cat-tab]'));
    const zoneSelect = doc.getElementById('zoneFilter');
    const patentBtn = doc.getElementById('patentFilter');
    const searchInput = doc.getElementById('catalogSearch');
    const countEl = doc.getElementById('catalogResultCount');
    const emptyEl = doc.getElementById('catalogEmpty');
    const resetBtn = doc.getElementById('catalogReset');

    const filterState = { cat: 'all', zone: 'all', patentOnly: false, q: '' };

    // Read initial query param (?category=inserts)
    const sp = new URLSearchParams(win.location.search);
    if (sp.get('category')) filterState.cat = sp.get('category');

    function apply() {
      let visible = 0;
      const q = filterState.q.trim().toLowerCase();
      cards.forEach((card) => {
        const matchCat = filterState.cat === 'all' || card.dataset.cat === filterState.cat;
        const matchZone = filterState.zone === 'all' || (card.dataset.zones || '').toLowerCase().includes(filterState.zone.toLowerCase());
        const matchPat = !filterState.patentOnly || card.dataset.patent === 'true';
        const matchQ = !q || (card.dataset.search || '').includes(q);
        const show = matchCat && matchZone && matchPat && matchQ;
        card.hidden = !show;
        if (show) visible++;
      });

      tabs.forEach((t) => {
        const active = t.dataset.catTab === filterState.cat;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (patentBtn) {
        patentBtn.classList.toggle('is-active', filterState.patentOnly);
        patentBtn.setAttribute('aria-pressed', String(filterState.patentOnly));
      }
      if (countEl) countEl.textContent = `Showing ${visible} of ${cards.length} factory-direct models`;
      if (emptyEl) emptyEl.hidden = visible > 0;
    }

    tabs.forEach((t) => t.addEventListener('click', () => {
      filterState.cat = t.dataset.catTab;
      apply();
    }));

    if (zoneSelect) zoneSelect.addEventListener('change', () => {
      filterState.zone = zoneSelect.value;
      apply();
    });

    if (patentBtn) patentBtn.addEventListener('click', () => {
      filterState.patentOnly = !filterState.patentOnly;
      apply();
    });

    if (searchInput) searchInput.addEventListener('input', () => {
      filterState.q = searchInput.value;
      apply();
    });

    if (resetBtn) resetBtn.addEventListener('click', () => {
      filterState.cat = 'all';
      filterState.zone = 'all';
      filterState.patentOnly = false;
      filterState.q = '';
      if (zoneSelect) zoneSelect.value = 'all';
      if (searchInput) searchInput.value = '';
      apply();
    });

    apply();
  }

  /* ------------------------------------------------------------------------
     Interactive 7-Zone Armor Selector (Home & Technology Page)
     ------------------------------------------------------------------------ */
  function initZoneSelector() {
    const wrap = doc.querySelector('[data-zone-selector]');
    if (!wrap) return;
    const btns = Array.from(wrap.querySelectorAll('.zone-btn'));
    const img = wrap.querySelector('[data-zone-img]');
    const sku = wrap.querySelector('[data-zone-sku]');
    const title = wrap.querySelector('[data-zone-title]');
    const desc = wrap.querySelector('[data-zone-desc]');
    const meta = wrap.querySelector('[data-zone-meta]');
    const detailLink = wrap.querySelector('[data-zone-detail]');
    const quoteLink = wrap.querySelector('[data-zone-quote]');

    function selectBtn(btn) {
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (img) {
        img.src = btn.dataset.img;
        img.alt = btn.dataset.title;
      }
      if (sku) sku.textContent = btn.dataset.sku;
      if (title) title.textContent = btn.dataset.title;
      if (desc) desc.textContent = btn.dataset.desc;
      if (meta) meta.textContent = btn.dataset.meta;
      if (detailLink) detailLink.href = btn.dataset.url;
      if (quoteLink) quoteLink.href = btn.dataset.quoteUrl;
    }

    btns.forEach((btn) => btn.addEventListener('click', () => selectBtn(btn)));
  }

  /* ------------------------------------------------------------------------
     Product Detail Gallery Switcher
     ------------------------------------------------------------------------ */
  function initPdpGallery() {
    const mainImg = doc.getElementById('pdpMainImg');
    const stage = doc.getElementById('pdpStage');
    const thumbs = Array.from(doc.querySelectorAll('.pdp-thumb'));
    if (!mainImg) return;

    thumbs.forEach((t) => {
      t.addEventListener('click', () => {
        thumbs.forEach((x) => x.classList.toggle('is-active', x === t));
        mainImg.src = t.dataset.fullSrc;
        mainImg.classList.toggle('img-blend', t.dataset.whiteBg === 'true');
      });
    });

    if (stage) {
      stage.addEventListener('click', () => openLightbox(mainImg.currentSrc || mainImg.src, mainImg.alt));
    }
  }

  /* ------------------------------------------------------------------------
     Honest Validated Static RFQ Form
     ------------------------------------------------------------------------ */
  function initRfqForms() {
    const forms = Array.from(doc.querySelectorAll('[data-rfq-form]'));
    if (!forms.length) return;

    const sp = new URLSearchParams(win.location.search);
    const presetMode = sp.get('mode');
    const presetProduct = sp.get('product');

    forms.forEach((form) => {
      const modeInput = form.querySelector('input[name="inquiry_type"]');
      const modeTabs = Array.from(form.querySelectorAll('.rfq-mode-tab'));
      const productInput = form.querySelector('input[name="product"]');
      const statusBox = form.querySelector('.rfq-status');

      function setMode(m) {
        if (modeInput) modeInput.value = m;
        modeTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.mode === m));
      }

      if (presetMode && ['quote', 'sample', 'oem'].includes(presetMode)) {
        setMode(presetMode);
      }
      if (presetProduct && productInput) {
        productInput.value = presetProduct;
        productInput.dataset.userEdited = '1';
      }

      modeTabs.forEach((t) => t.addEventListener('click', () => setMode(t.dataset.mode)));
      if (productInput) {
        productInput.addEventListener('input', () => { productInput.dataset.userEdited = '1'; });
      }

      function formatPayload(fd) {
        const utm = (win.BONZONTrack && win.BONZONTrack.getUtm()) || {};
        const lines = [
          '=== BONZON B2B RFQ INQUIRY ===',
          `Inquiry Type: ${fd.get('inquiry_type') || 'quote'}`,
          `Name: ${fd.get('name')}`,
          `Company: ${fd.get('company')}`,
          `Country: ${fd.get('country')}`,
          `Business Email: ${fd.get('email')}`,
          fd.get('whatsapp') ? `WhatsApp: ${fd.get('whatsapp')}` : '',
          `Product of Interest: ${fd.get('product')}`,
          `Estimated Quantity: ${fd.get('quantity')}`,
          fd.get('customization') ? `Customization: ${fd.get('customization')}` : '',
          `Message: ${fd.get('message')}`,
          utm.utm_source ? `Source UTM: ${utm.utm_source} / ${utm.utm_medium || ''} / ${utm.utm_campaign || ''}` : ''
        ].filter(Boolean);
        return lines.join('\n');
      }

      function validate() {
        let ok = true;
        const requiredFields = ['name', 'company', 'country', 'email', 'product', 'quantity', 'message'];
        requiredFields.forEach((name) => {
          const input = form.querySelector(`[name="${name}"]`);
          const wrap = input && input.closest('.field');
          if (!input || !wrap) return;
          const val = input.value.trim();
          let valid = val.length > 0;
          if (name === 'email' && valid) {
            valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
          }
          wrap.classList.toggle('has-error', !valid);
          if (!valid) ok = false;
        });

        const consent = form.querySelector('input[name="privacy_consent"]');
        if (consent && !consent.checked) {
          ok = false;
          showStatus('is-error', 'Please confirm the Privacy Policy consent checkbox before submitting your inquiry.');
        }
        return ok;
      }

      function showStatus(cls, html) {
        if (!statusBox) return;
        statusBox.className = 'rfq-status is-show ' + cls;
        statusBox.innerHTML = html;
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Honeypot check (bots fill hidden company_website field)
        const hp = form.querySelector('input[name="company_website"]');
        if (hp && hp.value.trim()) return;

        if (!validate()) return;

        const fd = new FormData(form);
        const summary = formatPayload(fd);
        const type = String(fd.get('inquiry_type') || 'quote');
        const waHref = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(summary)}`;
        const mailSubject = `[BONZON RFQ - ${type.toUpperCase()}] ${fd.get('company')} — ${fd.get('product')}`;
        const mailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(summary)}`;

        // Honest Check: ONLY submit over fetch when a real static endpoint is configured
        if (!RFQ_CFG.enabled || !RFQ_CFG.endpoint) {
          showStatus('is-warn', `
            <strong>Direct form server endpoint is not yet connected on this static preview.</strong><br>
            Your RFQ details have been validated and formatted—choose an immediate verified delivery channel below so our export team receives your inquiry directly (no data was lost or falsely marked as submitted):
            <div class="rfq-status-actions">
              <a href="${mailHref}" class="btn btn-dark btn-sm" data-track-loc="rfq_fallback_email">Send Pre-Filled Email</a>
              <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-accent btn-sm" data-track-loc="rfq_fallback_whatsapp">Send via WhatsApp</a>
              <button type="button" class="btn btn-ghost btn-sm" data-copy-rfq>Copy Formatted RFQ</button>
            </div>
          `);
          const copyBtn = statusBox.querySelector('[data-copy-rfq]');
          if (copyBtn) copyBtn.addEventListener('click', () => copyText(summary, 'Formatted RFQ copied to clipboard'));
          return;
        }

        // Real static endpoint submission (Formspree / Web3Forms / Custom)
        const submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
          const payloadObj = Object.fromEntries(fd.entries());
          delete payloadObj.company_website;
          Object.assign(payloadObj, (win.BONZONTrack && win.BONZONTrack.getUtm()) || {});
          if (RFQ_CFG.provider === 'web3forms' && RFQ_CFG.web3formsAccessKey) {
            payloadObj.access_key = RFQ_CFG.web3formsAccessKey;
          }

          const res = await fetch(RFQ_CFG.endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payloadObj)
          });

          if (!res.ok) throw new Error('HTTP ' + res.status);

          showStatus('is-success', '<strong>Inquiry received.</strong> Our Hanzhong export engineering team will respond to your business email within 1 business day.');
          if (win.BONZONTrack) {
            const evMap = {
              sample: 'sample_request_success',
              oem: 'oem_inquiry_success',
              quote: 'rfq_submit_success'
            };
            win.BONZONTrack.event(evMap[type] || 'rfq_submit_success', {
              product: String(fd.get('product') || ''),
              country: String(fd.get('country') || '')
            });
          }
          form.reset();
        } catch (_) {
          showStatus('is-error', `
            <strong>Submission could not reach the form endpoint.</strong> Please send your validated RFQ directly via Email or WhatsApp:
            <div class="rfq-status-actions">
              <a href="${mailHref}" class="btn btn-dark btn-sm">Send via Email</a>
              <a href="${waHref}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">Send via WhatsApp</a>
            </div>
          `);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation & Boot
     ------------------------------------------------------------------------ */
  doc.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-sku]');
    if (addBtn) {
      e.preventDefault();
      toggleBasket({
        sku: addBtn.dataset.addSku,
        name: addBtn.dataset.addName || addBtn.dataset.addSku,
        img: addBtn.dataset.addImg || ''
      });
      return;
    }

    const remBtn = e.target.closest('[data-remove-idx]');
    if (remBtn) {
      basket.splice(Number(remBtn.dataset.removeIdx), 1);
      saveBasket();
      syncBasketUI();
      return;
    }

    if (e.target.closest('[data-copy-wechat]')) {
      copyText(CONTACT.wechat, 'WeChat ID copied: ' + CONTACT.wechat);
      return;
    }

    const faqBtn = e.target.closest('.faq-q');
    if (faqBtn) {
      const item = faqBtn.closest('.faq-item');
      const willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      faqBtn.setAttribute('aria-expanded', String(willOpen));
    }
  });

  doc.addEventListener('DOMContentLoaded', () => {
    const openMenuBtn = doc.getElementById('openMenuBtn');
    const closeMenuBtn = doc.getElementById('closeMenuBtn');
    const openBasketBtn = doc.getElementById('openBasketBtn');
    const closeBasketBtn = doc.getElementById('closeBasketBtn');
    const basketBackdrop = doc.getElementById('basketBackdrop');
    const basketWaBtn = doc.getElementById('basketSendWaBtn');
    const closeLbBtn = doc.getElementById('closeLightboxBtn');
    const lightbox = doc.getElementById('lightbox');

    if (openMenuBtn) openMenuBtn.addEventListener('click', openMenu);
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
    if (openBasketBtn) openBasketBtn.addEventListener('click', openDrawer);
    if (closeBasketBtn) closeBasketBtn.addEventListener('click', closeDrawer);
    if (basketBackdrop) basketBackdrop.addEventListener('click', (e) => { if (e.target === basketBackdrop) closeDrawer(); });
    if (basketWaBtn) {
      basketWaBtn.addEventListener('click', () => {
        const msg = 'Hello BONZON, I would like a B2B quote / sample terms for:\n' +
          basket.map((b, i) => `${i + 1}. ${b.sku} — ${b.name}`).join('\n');
        if (win.BONZONTrack) win.BONZONTrack.event('whatsapp_click', { link_location: 'inquiry_drawer' });
        win.open(`https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      });
    }
    if (closeLbBtn) closeLbBtn.addEventListener('click', closeLightbox);
    if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    doc.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeLightbox();
      closeDrawer();
      closeMenu();
    });

    const dock = doc.querySelector('.quick-dock');
    if (dock) {
      const updateDock = () => {
        dock.classList.toggle('is-visible', (win.scrollY || 0) > 260);
      };
      win.addEventListener('scroll', updateDock, { passive: true });
      updateDock();
    }

    syncBasketUI();
    initCatalogFilters();
    initZoneSelector();
    initPdpGallery();
    initRfqForms();
  });
})(window, document);
