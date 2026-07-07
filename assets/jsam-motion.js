/* ==========================================================================
   JSAM Collections — premium motion (GSAP + ScrollTrigger, local, no CDN)
   - Auto-detects header, hero, grids/cards, journal, about/pdp, footer, form
   - Structural pre-hide lives in jsam-motion.css under html.js-motion
   - Safe: JS disabled = nothing hidden; error = reveal all; respects reduced motion
   ========================================================================== */
(function () {
  var docEl = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // add hook class BEFORE first paint (this script is loaded blocking in <head>)
  docEl.classList.add('js-motion');
  if (reduce) docEl.classList.add('reduce-motion');

  var isMobile = Math.min(window.innerWidth, window.screen ? window.screen.width : 9999) < 760;

  function revealAll() { docEl.classList.add('motion-fallback'); }

  document.addEventListener('DOMContentLoaded', function () {
    // scroll progress bar (all pages, unless reduced)
    if (!reduce) buildProgress();
    // sticky header (works with or without GSAP)
    stickyHeader();

    try {
      setup();
    } catch (e) {
      // any failure → make sure everything is visible
      revealAll();
      if (window.console) console.warn('[jsam-motion] fallback:', e && e.message);
    }
  });

  /* ---------------- scroll progress + sticky header ---------------- */
  var progressBar = null;
  function buildProgress() {
    var wrap = document.createElement('div');
    wrap.className = 'm-progress';
    var bar = document.createElement('div');
    bar.className = 'm-progress__bar';
    wrap.appendChild(bar);
    document.body.appendChild(wrap);
    progressBar = bar;
  }
  function stickyHeader() {
    var heads = document.querySelectorAll('.site-header, sticky-header');
    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.pageYOffset || docEl.scrollTop || 0;
        for (var i = 0; i < heads.length; i++) heads[i].classList.toggle('is-stuck', y > 40);
        if (progressBar) {
          var h = docEl.scrollHeight - window.innerHeight;
          var p = h > 0 ? y / h : 0;
          progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, p)) + ')';
        }
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- main setup ---------------- */
  function setup() {
    if (reduce) return; // reduced motion: pre-hide disabled via CSS, nothing to do
    var hasGSAP = window.gsap && window.ScrollTrigger;
    if (!hasGSAP) { cssFallback(); return; }

    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);
    gsap.defaults({ ease: 'power3.out' });

    // 1) Header nav entrance + hero text reveal (above the fold, on load)
    var heroBits = qsa('.hero .eyebrow, .hero h1, .hero > .wrap > p, .hero .hero-actions');
    if (heroBits.length) {
      gsap.to(heroBits, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, delay: 0.05 });
    }

    // 2) Section titles reveal (letter-spacing + fade)
    batch('.section-head h2', function (els) {
      gsap.to(els, { opacity: 1, y: 0, letterSpacing: 'normal', duration: 0.8, stagger: 0.1, overwrite: true });
    });
    batch('.section-head p', function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, overwrite: true });
    });

    // 3) Product / collection card stagger reveal
    batch('.grid > .card', function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, overwrite: true });
    }, 'top 90%');

    // homepage product-item cards
    batch('.product-item', function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, overwrite: true });
    }, 'top 92%');

    // 4) Journal cards reveal
    batch('.journal-grid > .post', function (els) {
      gsap.to(els, { opacity: 1, y: 0, duration: 0.75, stagger: 0.1, overwrite: true });
    });

    // 5) Product page / about: gallery + details enter from opposite sides
    qsa('.pdp').forEach(function (pdp) {
      var kids = Array.prototype.filter.call(pdp.children, function (n) { return n.nodeType === 1; });
      gsap.to(kids, {
        opacity: 1, x: 0, y: 0, duration: 0.9, stagger: 0.12, overwrite: true,
        scrollTrigger: { trigger: pdp, start: 'top 82%' }
      });
    });

    // 6) Footer fade-up
    qsa('.site-footer').forEach(function (f) {
      gsap.to(f, { opacity: 1, y: 0, duration: 0.9, scrollTrigger: { trigger: f, start: 'top 92%' } });
    });

    // 7) Contact form reveal
    var contactBits = qsa('.contact-grid > *, #enquiryForm .field');
    if (contactBits.length) {
      batch('.contact-grid > *, #enquiryForm .field', function (els) {
        gsap.to(els, { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, overwrite: true });
      });
    }

    // 8) Parallax on scroll — hero/about/product imagery (skip on mobile for perf)
    if (!isMobile) {
      var pimgs = qsa('.pdp__media img');
      // homepage first large hero banner image (banners only, never product cards)
      var banner = document.querySelector('.image-banner img');
      if (banner) pimgs_push(pimgs, banner);
      pimgs.forEach(function (img) {
        var container = img.parentElement || img;
        container.classList.add('m-parallax');
        gsap.set(img, { scale: 1.12, transformOrigin: '50% 50%' });
        gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: true }
        });
      });
    }

    // recalc after images/fonts load
    window.addEventListener('load', function () { ST.refresh(); });
    setTimeout(function () { ST.refresh(); }, 400);

    function batch(sel, cb, start) {
      var els = qsa(sel);
      if (!els.length) return;
      ST.batch(els, { start: start || 'top 88%', once: true, onEnter: cb });
    }
  }

  /* ---------------- vanilla IntersectionObserver fallback ---------------- */
  function cssFallback() {
    docEl.classList.add('use-css');
    var targets = qsa('.hero .eyebrow, .hero h1, .hero > .wrap > p, .hero .hero-actions, ' +
      '.section-head h2, .section-head p, .grid > .card, .product-item, ' +
      '.journal-grid > .post, .pdp > *, .site-footer, .contact-grid > *, #enquiryForm .field, .m-up');
    if (!('IntersectionObserver' in window)) { revealAll(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (t) { io.observe(t); });
    // failsafe: reveal anything still hidden after 2.5s
    setTimeout(function () { targets.forEach(function (t) { t.classList.add('is-in'); }); }, 2500);
  }

  /* ---------------- helpers ---------------- */
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function pimgs_push(arr, el) { if (arr.indexOf(el) === -1) arr.push(el); }
})();
