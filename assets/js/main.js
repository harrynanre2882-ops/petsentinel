/* ============================================================
   PetSentinel — interactions
   ============================================================ */
(function () {
  'use strict';

  /* ---- Header shadow on scroll ---- */
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---- Mobile menu ---- */
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      menu.classList.toggle('open');
      burger.classList.toggle('active');
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
  }

  /* ---- FAQ accordion ---- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      // close siblings in the same list for a clean accordion feel
      const list = item.closest('.faq-list');
      if (list) list.querySelectorAll('.faq-item.open').forEach(o => {
        if (o !== item) { o.classList.remove('open'); o.querySelector('.faq-a').style.maxHeight = null; }
      });
      item.classList.toggle('open', !open);
      a.style.maxHeight = open ? null : a.scrollHeight + 'px';
    });
  });

  /* ---- Bundle / price selector ---- */
  const PRICES = {
    '1': { now: 99,  was: 149, label: '1× Collar System' },
    '2': { now: 179, was: 298, label: '2× Collar Systems' },
    '3': { now: 249, was: 447, label: '3× Collar Systems' }
  };
  const fmt = n => '$' + n;

  function setBundle(key) {
    const data = PRICES[key]; if (!data) return;
    document.querySelectorAll('.bundle').forEach(b => b.classList.toggle('active', b.dataset.bundle === key));
    document.querySelectorAll('[data-price-now]').forEach(el => el.textContent = fmt(data.now));
    document.querySelectorAll('[data-price-was]').forEach(el => el.textContent = fmt(data.was));
    document.querySelectorAll('[data-price-label]').forEach(el => el.textContent = data.label);
  }
  document.querySelectorAll('.bundle').forEach(b => {
    b.addEventListener('click', () => setBundle(b.dataset.bundle));
  });

  /* ---- Quantity stepper ---- */
  document.querySelectorAll('.qty').forEach(q => {
    const input = q.querySelector('input');
    q.querySelector('.minus')?.addEventListener('click', () => { input.value = Math.max(1, (+input.value || 1) - 1); });
    q.querySelector('.plus') ?.addEventListener('click', () => { input.value = Math.min(9, (+input.value || 1) + 1); });
  });

  /* ---- Cart (demo only) ---- */
  let cart = 0;
  const cartCount = document.querySelector('.cart-count');
  function addToCart(label) {
    cart++;
    if (cartCount) { cartCount.textContent = cart; cartCount.style.display = 'grid'; }
    toast((label || 'Item') + ' added to cart');
  }
  document.querySelectorAll('[data-add]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });

  /* ---- Toast ---- */
  let toastEl;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.innerHTML = '<span class="t-ico">✓</span><span class="t-msg"></span>';
      document.body.appendChild(toastEl);
    }
    toastEl.querySelector('.t-msg').textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  /* ---- Sticky mobile ATC visibility ---- */
  const sticky = document.querySelector('.sticky-atc');
  if (sticky) {
    const offerSection = document.querySelector('#offer') || document.querySelector('.offer-grid');
    const io = new IntersectionObserver((entries) => {
      // show after user scrolls past the hero, hide while the main offer is on screen
      entries.forEach(e => {});
    });
    const toggleSticky = () => {
      const past = window.scrollY > 600;
      let overlapping = false;
      if (offerSection) {
        const r = offerSection.getBoundingClientRect();
        overlapping = r.top < window.innerHeight && r.bottom > 0;
      }
      sticky.classList.toggle('show', past && !overlapping);
    };
    toggleSticky();
    window.addEventListener('scroll', toggleSticky, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(el => ro.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }

  /* ---- Product gallery thumbs ---- */
  const thumbs = document.querySelectorAll('.thumb');
  const stage = document.querySelector('.product-stage');
  thumbs.forEach((t, i) => t.addEventListener('click', () => {
    thumbs.forEach(x => x.classList.remove('active'));
    t.classList.add('active');
    if (stage) stage.querySelector('.ph-label') && (stage.querySelector('.ph-label').textContent = 'Product image ' + (i + 1));
  }));

  /* ---- Smooth-scroll for same-page anchors ---- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      }
    });
  });

  /* ---- Demo form submit ---- */
  document.querySelectorAll('form[data-demo]').forEach(f => {
    f.addEventListener('submit', e => { e.preventDefault(); toast('Thanks! This is a demo form.'); f.reset(); });
  });

})();
