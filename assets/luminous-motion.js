/* ==========================================================================
   BONZON · Luminous Motion Enhancement (Lightweight 60fps GPU Choreography)
   1. Champagne reading progress hairline synced via rAF
   2. Subtle desktop Hero parallax (disabled on mobile & reduced-motion)
   3. Smooth mouse drag-to-scroll on Popular Categories carousel
   ========================================================================== */
(function () {
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var header = document.querySelector('.site-header');
  var heroMedia = document.querySelector('.hero-media');
  var progressBar = null;

  if (header) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress-line';
    progressBar.setAttribute('aria-hidden', 'true');
    header.appendChild(progressBar);
  }

  var ticking = false;
  function updateScrollEffects() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset || 0;
    if (progressBar) {
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0;
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }
    if (!reduced && heroMedia && window.innerWidth > 820 && y < 1100) {
      heroMedia.style.setProperty('--hero-parallax', Math.round(y * 0.12) + 'px');
    }
  }

  function queueScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollEffects);
  }

  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll, { passive: true });
  document.addEventListener('click', function (e) {
    if (e.target && e.target.closest && e.target.closest('[data-view-link]')) {
      setTimeout(queueScroll, 60);
    }
  });
  updateScrollEffects();

  /* Desktop mouse drag-to-scroll & smart overflow arrows for Popular Categories */
  var tiles = document.querySelector('.kx-cats .tiles');
  var tilesHead = document.querySelector('.kx-cats .tiles-head');
  function syncTilesOverflow() {
    if (!tiles || !tilesHead) return;
    var overflows = tiles.scrollWidth > tiles.clientWidth + 4;
    tilesHead.classList.toggle('is-scrollable', overflows);
    tiles.style.cursor = overflows && !reduced ? 'grab' : 'auto';
  }
  if (tiles) {
    syncTilesOverflow();
    window.addEventListener('resize', syncTilesOverflow, { passive: true });
    window.addEventListener('load', syncTilesOverflow, { passive: true });
    window.addEventListener('hashchange', function () {
      setTimeout(syncTilesOverflow, 60);
    });
  }
  if (tiles && !reduced) {
    var down = false;
    var startX = 0;
    var startScroll = 0;
    var dragged = false;

    tiles.addEventListener('mousedown', function (e) {
      if (e.button !== 0 || tiles.scrollWidth <= tiles.clientWidth + 4) return;
      down = true;
      dragged = false;
      startX = e.pageX;
      startScroll = tiles.scrollLeft;
      tiles.classList.add('is-grabbing');
    });

    window.addEventListener('mousemove', function (e) {
      if (!down) return;
      var dx = e.pageX - startX;
      if (Math.abs(dx) > 6) dragged = true;
      tiles.scrollLeft = startScroll - dx * 1.15;
    });

    window.addEventListener('mouseup', function () {
      if (!down) return;
      down = false;
      tiles.classList.remove('is-grabbing');
    });

    tiles.addEventListener(
      'click',
      function (e) {
        if (dragged) {
          e.preventDefault();
          e.stopPropagation();
          dragged = false;
        }
      },
      true
    );
  }
})();
