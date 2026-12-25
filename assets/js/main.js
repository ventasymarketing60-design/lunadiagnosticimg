/* ==========================================================================
   Luna Diagnostic Imaging — Concept redesign
   Vanilla JS · no dependencies
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const prefersReduced = () => !!motionQuery.matches;
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const icon = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const scrollToEl = (el, block = 'start') => {
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block });
  };
  const isFocusVisible = (el) => {
    try { return !!(el && el.matches && el.matches(':focus-visible')); } catch (err) { return true; }
  };

  /* ------------------------------------------------------------------ */
  /* Pricing data — from the current Luna services & pricing overview    */
  /* ------------------------------------------------------------------ */
  const CATEGORIES = [
    {
      id: 'cardiac',
      name: 'Cardiac & Brain Vascular',
      short: 'Cardiac & Brain',
      icon: 'i-heart',
      image: 'assets/img/cat-cardiac.webp',
      imageAlt: 'Medical illustration of a heart and brain arteries',
      blurb: 'Detailed ultrasound evaluation of the heart and the arteries that supply the brain — two focused studies for cardiac and cerebrovascular insight.',
      note: '',
      priceFromLabel: 'Studies from',
      priceFrom: '$120',
      priceFromNote: 'per study',
      studies: [
        { id: 'echo', name: 'Adult Echocardiogram', price: 120, unit: 'per study', duration: '45 min', icon: 'i-heart', desc: 'Ultrasound evaluation of the heart structure and function.' },
        { id: 'tcd', name: 'TCD (Transcranial Doppler)', price: 150, unit: 'per study', duration: '45 min', icon: 'i-brain', desc: 'Evaluates blood flow through the arteries in the brain.' }
      ]
    },
    {
      id: 'vascular',
      name: 'Vascular Ultrasound',
      short: 'Vascular',
      icon: 'i-vascular',
      image: 'assets/img/cat-vascular.webp',
      imageAlt: 'Medical illustration of blood vessels',
      blurb: 'Carotid, arterial and venous studies of the neck and the upper and lower extremities.',
      note: '$100 per study • each study approx. 45 minutes',
      priceFromLabel: 'Price',
      priceFrom: '$100',
      priceFromNote: 'per study',
      studies: [
        { id: 'carotid', name: 'Carotid Ultrasound', price: 100, unit: 'per study', duration: '30 min', icon: 'i-vascular', desc: 'Evaluates blood flow through the carotid arteries in the neck.' },
        { id: 'uev', name: 'Upper Extremity Venous', price: 100, unit: 'per study', duration: '45 min', icon: 'i-vascular', desc: 'Venous ultrasound evaluation of the upper extremity.' },
        { id: 'lev', name: 'Lower Extremity Venous', price: 100, unit: 'per study', duration: '45 min', icon: 'i-vascular', desc: 'Venous ultrasound evaluation of the lower extremity.' },
        { id: 'uea', name: 'Upper Extremity Arterial', price: 100, unit: 'per study', duration: '45 min', icon: 'i-vascular', desc: 'Arterial ultrasound evaluation of the upper extremity.' },
        { id: 'lea', name: 'Lower Extremity Arterial', price: 100, unit: 'per study', duration: '45 min', icon: 'i-vascular', desc: 'Arterial ultrasound evaluation of the lower extremity.' }
      ]
    },
    {
      id: 'abdominal',
      name: 'Abdominal & Renal',
      short: 'Abdominal & Renal',
      icon: 'i-scan',
      image: 'assets/img/cat-abdominal.webp',
      imageAlt: 'Medical illustration of the liver and kidneys',
      blurb: 'A clear look at major abdominal organs and the urinary system — from liver and gallbladder to kidneys and major abdominal vessels.',
      note: '',
      priceFromLabel: 'Studies from',
      priceFrom: '$80',
      priceFromNote: 'per study',
      studies: [
        { id: 'abdominal', name: 'Abdominal Ultrasound', price: 120, unit: 'per study', duration: '45 min', icon: 'i-scan', desc: 'Evaluates liver, gallbladder, pancreas, spleen, kidneys and major abdominal vessels.' },
        { id: 'renal', name: 'Renal Ultrasound', price: 80, unit: 'per study', duration: '30 min', icon: 'i-scan', desc: 'Examines the kidneys and urinary system.' }
      ]
    },
    {
      id: 'pelvic',
      name: 'Pelvic & Women’s Imaging',
      short: 'Pelvic & Women’s',
      icon: 'i-pelvic',
      image: 'assets/img/cat-pelvic.webp',
      imageAlt: 'Medical illustration of pelvic anatomy',
      blurb: 'Examines pelvic structures. Protocol varies for men and women based on clinical indication.',
      note: '',
      priceFromLabel: 'Price',
      priceFrom: '$120',
      priceFromNote: 'per study',
      studies: [
        { id: 'pelvic', name: 'Pelvic Ultrasound', price: 120, unit: 'per study', duration: '45 min', icon: 'i-pelvic', desc: 'Examines pelvic structures. Protocol varies for men and women based on clinical indication.' }
      ]
    },
    {
      id: 'thyroid',
      name: 'Thyroid & Soft Tissue',
      short: 'Thyroid & Soft Tissue',
      icon: 'i-thyroid',
      image: 'assets/img/cat-thyroid.webp',
      imageAlt: 'Medical illustration of the thyroid gland',
      blurb: 'Evaluates the thyroid gland and surrounding neck structures, plus specific soft-tissue concerns.',
      note: '',
      priceFromLabel: 'Studies from',
      priceFrom: '$50',
      priceFromNote: 'per area',
      studies: [
        { id: 'thyroid', name: 'Thyroid Ultrasound', price: 100, unit: 'per study', duration: '30 min', icon: 'i-thyroid', desc: 'Evaluates the thyroid gland and surrounding neck structures.' },
        { id: 'soft-tissue', name: 'Soft Tissue Ultrasound', price: 50, unit: 'per area', duration: '15–20 min', icon: 'i-body', desc: 'Examines a specific lump, mass, swelling, muscle, tendon or other soft-tissue area.' }
      ]
    },
    {
      id: 'screening',
      name: 'Comprehensive Screening Packages',
      short: 'Full-Body Screening',
      icon: 'i-body',
      image: 'assets/img/cat-screening.webp',
      imageAlt: 'Medical illustration of full-body screening for men and women',
      blurb: 'Comprehensive ultrasound screening of major organs and vascular areas — available in men’s and women’s packages.',
      note: '',
      priceFromLabel: 'Packages',
      priceFrom: '$499',
      priceFromNote: 'each',
      studies: [
        { id: 'mens-screening', name: 'Men’s Full-Body Ultrasound', price: 499, unit: 'package', duration: '2–3 hrs', icon: 'i-body', desc: 'Comprehensive ultrasound screening of major organs and vascular areas.' },
        { id: 'womens-screening', name: 'Women’s Full-Body Ultrasound', price: 499, unit: 'package', duration: '2–3 hrs', icon: 'i-body', desc: 'Comprehensive ultrasound screening of major organs and vascular areas.' }
      ]
    }
  ];
  const STUDY_MAP = {};
  CATEGORIES.forEach((cat) => cat.studies.forEach((s) => { s.category = cat.id; s.categoryName = cat.name; STUDY_MAP[s.id] = s; }));
  const REPORT_FEE = 50;

  /* ------------------------------------------------------------------ */
  /* Toasts                                                              */
  /* ------------------------------------------------------------------ */
  const toastsEl = $('#toasts');
  function toast(message, iconId = 'i-check') {
    if (!toastsEl) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `${icon(iconId)}<span>${message}</span>`;
    toastsEl.appendChild(el);
    while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
    window.setTimeout(() => {
      el.classList.add('is-leaving');
      window.setTimeout(() => el.remove(), 320);
    }, 3200);
  }

  /* ------------------------------------------------------------------ */
  /* Estimate builder                                                    */
  /* ------------------------------------------------------------------ */
  const estimateSelect = $('#estimate-select');
  const cfStudy = $('#cf-study');
  const estimateForm = $('#estimate-add');
  const estimateList = $('#estimate-list');
  const estimateEmpty = $('#estimate-empty');
  const reportToggle = $('#report-toggle');
  const totalEl = $('#estimate-total');
  const breakdownEl = $('#estimate-breakdown');
  const estimateRequest = $('#estimate-request');
  const estimateClear = $('#estimate-clear');
  const navBadge = $('#nav-badge');
  const mobileEstimate = $('#mobile-estimate');
  const mobileEstimateCount = $('#mobile-estimate-count');
  const STORAGE_KEY = 'luna-demo-estimate-v1';

  let estimate = [];
  let reportOn = false;
  let totalShown = 0;
  let totalRaf = null;

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && Array.isArray(saved.items)) {
      estimate = saved.items.filter((id) => Object.prototype.hasOwnProperty.call(STUDY_MAP, id));
      reportOn = !!saved.report;
    }
  } catch (err) { /* storage unavailable — continue without persistence */ }

  function persistEstimate() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: estimate, report: reportOn }));
    } catch (err) { /* ignore */ }
  }

  function fillStudySelect(select, placeholder) {
    if (!select) return;
    if (!select.querySelector('option[value=""]')) {
      const ph = document.createElement('option');
      ph.value = '';
      ph.textContent = placeholder;
      ph.selected = true;
      select.appendChild(ph);
    }
    CATEGORIES.forEach((cat) => {
      const group = document.createElement('optgroup');
      group.label = cat.name;
      cat.studies.forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = `${s.name} — $${s.price}${s.unit === 'per area' ? ' per area' : ''}`;
        group.appendChild(opt);
      });
      select.appendChild(group);
    });
  }
  fillStudySelect(estimateSelect, 'Select a study to add…');
  fillStudySelect(cfStudy, 'Not sure yet — help me choose');

  function calcTotals() {
    const studies = estimate.reduce((sum, id) => sum + STUDY_MAP[id].price, 0);
    const report = reportOn ? REPORT_FEE * estimate.length : 0;
    return { studies, report, total: studies + report };
  }

  function animateTotal(target, instant = false) {
    if (totalRaf) cancelAnimationFrame(totalRaf);
    if (instant || prefersReduced() || target === totalShown) {
      totalShown = target;
      totalEl.textContent = money(target);
      return;
    }
    const from = totalShown;
    const delta = target - from;
    const t0 = performance.now();
    const dur = 480;
    totalEl.classList.remove('is-bump');
    void totalEl.offsetWidth;
    totalEl.classList.add('is-bump');
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      totalShown = from + delta * eased;
      totalEl.textContent = money(totalShown);
      if (p < 1) {
        totalRaf = requestAnimationFrame(step);
      } else {
        totalShown = target;
        totalEl.textContent = money(target);
        totalRaf = null;
      }
    };
    totalRaf = requestAnimationFrame(step);
  }

  function renderEstimate(opts = {}) {
    const { instant = false, bump = false, newId = null } = opts;

    estimateList.innerHTML = estimate.map((id) => {
      const s = STUDY_MAP[id];
      const unitLabel = s.unit === 'per area' ? 'per area' : (s.unit === 'package' ? 'package' : 'per study');
      return `<li class="estimate-item${id === newId ? ' is-new' : ''}" data-id="${id}">
        <div class="estimate-item-info"><strong>${s.name}</strong><small>${s.duration} · ${unitLabel}${reportOn ? ' · report +$50' : ''}</small></div>
        <span class="estimate-item-price">$${s.price}</span>
        <button class="estimate-remove" type="button" data-remove="${id}" aria-label="Remove ${s.name} from estimate">${icon('i-x')}</button>
      </li>`;
    }).join('');

    estimateEmpty.hidden = estimate.length > 0;
    reportToggle.checked = reportOn;

    const { studies, report, total } = calcTotals();
    totalEl.classList.toggle('is-positive', total > 0);
    if (!estimate.length) {
      breakdownEl.textContent = 'No studies selected';
    } else {
      breakdownEl.textContent = `${estimate.length} ${estimate.length === 1 ? 'study' : 'studies'} · $${studies}${reportOn ? ` + report $${report} (${estimate.length} × $${REPORT_FEE})` : ''}`;
    }

    navBadge.hidden = estimate.length === 0;
    navBadge.textContent = String(estimate.length);
    if (bump) {
      navBadge.classList.remove('is-bump');
      void navBadge.offsetWidth;
      navBadge.classList.add('is-bump');
    }
    mobileEstimate.hidden = estimate.length === 0;
    mobileEstimateCount.textContent = String(estimate.length);

    animateTotal(total, instant);
    syncStudyButtons();
    persistEstimate();
  }

  function addEstimate(id, opts = {}) {
    const s = STUDY_MAP[id];
    if (!s) return;
    if (estimate.includes(id)) {
      if (!opts.silent) toast(`${s.name} is already in your estimate`, 'i-check');
      return;
    }
    estimate.push(id);
    renderEstimate({ bump: true, newId: id });
    if (!opts.silent) toast(`${s.name} added — $${s.price}`, 'i-plus');
    estimateList.scrollTop = estimateList.scrollHeight;
  }

  function removeEstimate(id, opts = {}) {
    const s = STUDY_MAP[id];
    if (!s || !estimate.includes(id)) return;
    estimate = estimate.filter((x) => x !== id);
    renderEstimate({ bump: true });
    if (!opts.silent) toast(`${s.name} removed from your estimate`, 'i-x');
  }

  if (estimateForm) {
    estimateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!estimateSelect.value) {
        estimateForm.classList.remove('is-shaking');
        void estimateForm.offsetWidth;
        estimateForm.classList.add('is-shaking');
        toast('Pick a study from the list first', 'i-scan');
        estimateSelect.focus();
        return;
      }
      addEstimate(estimateSelect.value);
      estimateSelect.value = '';
      estimateSelect.focus();
    });
  }
  estimateList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    const id = btn.dataset.remove;
    const li = btn.closest('.estimate-item');
    if (!li) { removeEstimate(id); return; }
    if (li.classList.contains('is-removing')) return;
    li.classList.add('is-removing');
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      removeEstimate(id);
    };
    li.addEventListener('animationend', finish, { once: true });
    window.setTimeout(() => { if (li.isConnected) finish(); }, 340);
  });
  reportToggle.addEventListener('change', () => {
    reportOn = reportToggle.checked;
    renderEstimate();
  });
  estimateClear.addEventListener('click', () => {
    if (!estimate.length && !reportOn) {
      toast('Your estimate is already empty', 'i-calc');
      return;
    }
    estimate = [];
    reportOn = false;
    renderEstimate({ bump: true });
    toast('Estimate cleared', 'i-calc');
  });
  estimateRequest.addEventListener('click', requestEstimate);
  mobileEstimate.addEventListener('click', () => scrollToEl($('#estimate-card'), 'center'));

  /* ------------------------------------------------------------------ */
  /* Services explorer                                                   */
  /* ------------------------------------------------------------------ */
  const tabsWrap = $('.tabs-wrap');
  const tabsEl = $('#service-tabs');
  const tabs = $$('.tab', tabsEl);
  const indicator = $('#tabs-indicator');
  const aside = $('#cat-aside');
  const studiesEl = $('#studies');
  const servicesPanel = $('#services-panel');
  let activeCat = 'cardiac';

  function moveIndicator() {
    const btn = tabs.find((t) => t.classList.contains('is-active'));
    if (!btn || !indicator) return;
    const wrapRect = tabsEl.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    indicator.style.left = (btnRect.left - wrapRect.left) + 'px';
    indicator.style.top = (btnRect.top - wrapRect.top) + 'px';
    indicator.style.width = btnRect.width + 'px';
    indicator.style.height = btnRect.height + 'px';
  }

  function syncStudyButtons() {
    $$('#studies [data-add]').forEach((btn) => {
      const added = estimate.includes(btn.dataset.add);
      btn.classList.toggle('is-added', added);
      btn.setAttribute('aria-pressed', added ? 'true' : 'false');
      btn.innerHTML = added ? `${icon('i-check')} In your estimate — remove` : `${icon('i-plus')} Add to estimate`;
      const card = btn.closest('.study-card');
      if (card) card.classList.toggle('is-added', added);
    });
  }

  function studyCardHTML(s, i) {
    const added = estimate.includes(s.id);
    return `<article class="study-card${added ? ' is-added' : ''}" style="--i:${i}" data-study="${s.id}">
      <div class="study-top">
        <span class="study-ic" aria-hidden="true">${icon(s.icon)}</span>
        <span class="study-price">$${s.price}<small>${s.unit}</small></span>
      </div>
      <h3>${s.name}</h3>
      <p>${s.desc}</p>
      <div class="study-meta"><span class="pill">${icon('i-clock')} ${s.duration}</span></div>
      <button class="study-add${added ? ' is-added' : ''}" type="button" data-add="${s.id}" aria-pressed="${added}">
        ${added ? `${icon('i-check')} In your estimate — remove` : `${icon('i-plus')} Add to estimate`}
      </button>
    </article>`;
  }

  function ctaCardHTML(i) {
    return `<article class="study-card study-card--cta" style="--i:${i}">
      <span class="study-ic" aria-hidden="true">${icon('i-message')}</span>
      <h3>Not sure which study you need?</h3>
      <p>Tell us about your concerns or your provider’s request — our team will help you choose the right scan.</p>
      <a class="text-link" href="#contact">Talk to our team ${icon('i-arrow-right')}</a>
    </article>`;
  }

  function renderCategory(catId) {
    const cat = CATEGORIES.find((c) => c.id === catId) || CATEGORIES[0];
    activeCat = cat.id;

    tabs.forEach((t) => {
      const on = t.dataset.cat === cat.id;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    servicesPanel.setAttribute('aria-labelledby', 'tab-' + cat.id);
    moveIndicator();

    if (tabsWrap) {
      const activeTab = tabs.find((t) => t.classList.contains('is-active'));
      if (activeTab) {
        const targetLeft = activeTab.offsetLeft - (tabsWrap.clientWidth - activeTab.offsetWidth) / 2;
        if (tabsWrap.scrollWidth > tabsWrap.clientWidth + 4) {
          tabsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: prefersReduced() ? 'auto' : 'smooth' });
        }
      }
    }

    aside.innerHTML = `
      <div class="cat-visual"><img src="${cat.image}" width="487" height="186" alt="${cat.imageAlt}" decoding="async"></div>
      <div class="cat-info">
        <span class="cat-count">${cat.studies.length} ${cat.studies.length === 1 ? 'study' : 'studies'}</span>
        <h3>${cat.name}</h3>
        <p>${cat.blurb}</p>
      </div>
      <div class="cat-foot"><span>${cat.priceFromLabel}</span><strong>${cat.priceFrom} <small>${cat.priceFromNote}</small></strong></div>
      ${cat.note ? `<p class="cat-note">${cat.note}</p>` : ''}`;

    let html = cat.studies.map((s, i) => studyCardHTML(s, i)).join('');
    if (cat.studies.length % 2 === 1) html += ctaCardHTML(cat.studies.length);
    studiesEl.innerHTML = html;
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => renderCategory(tab.dataset.cat));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      tabs[next].focus();
      renderCategory(tabs[next].dataset.cat);
    });
  });

  studiesEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const id = btn.dataset.add;
    if (estimate.includes(id)) removeEstimate(id);
    else addEstimate(id);
  });

  $$('[data-goto-cat]').forEach((a) => {
    a.addEventListener('click', () => renderCategory(a.dataset.gotoCat));
  });

  let tabResizeTimer = null;
  window.addEventListener('resize', () => {
    window.clearTimeout(tabResizeTimer);
    tabResizeTimer = window.setTimeout(moveIndicator, 120);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator).catch(() => {});

  /* ------------------------------------------------------------------ */
  /* Header, scroll UI, mobile navigation, reveal & counters             */
  /* ------------------------------------------------------------------ */
  const header = $('#site-header');
  const scrollProgress = $('#scroll-progress');
  const toTop = $('#to-top');
  const navToggle = $('#nav-toggle');
  const siteNav = $('#site-nav');
  const navBackdrop = $('#nav-backdrop');
  const navLinks = $$('.nav-link', siteNav);
  const spySections = ['services', 'pricing', 'how-it-works', 'why', 'reviews', 'faq']
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const desktopNavQuery = window.matchMedia ? window.matchMedia('(min-width: 1025px)') : { matches: true };

  function setNav(open) {
    if (!siteNav || !navToggle) return;
    siteNav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (navBackdrop) navBackdrop.hidden = !open;
    document.body.classList.toggle('nav-open', open);
  }
  const closeNav = () => setNav(false);
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => setNav(!siteNav.classList.contains('is-open')));
  }
  $$('a', siteNav).forEach((a) => a.addEventListener('click', closeNav));
  if (navBackdrop) navBackdrop.addEventListener('click', closeNav);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav && siteNav.classList.contains('is-open')) {
      closeNav();
      if (navToggle) navToggle.focus();
    }
  });
  const onNavBreakpoint = () => { if (desktopNavQuery.matches) closeNav(); };
  if (desktopNavQuery.addEventListener) desktopNavQuery.addEventListener('change', onNavBreakpoint);
  else if (desktopNavQuery.addListener) desktopNavQuery.addListener(onNavBreakpoint);

  let scrollTicking = false;
  function onScrollFrame() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    if (header) header.classList.toggle('is-scrolled', y > 10);
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
    if (toTop) toTop.classList.toggle('is-visible', y > 760);

    const line = window.innerHeight * 0.34;
    let current = '';
    spySections.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) current = s.id;
    });
    navLinks.forEach((l) => {
      const on = current !== '' && l.getAttribute('href') === '#' + current;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location');
      else l.removeAttribute('aria-current');
    });
  }
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(onScrollFrame);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('load', onScrollFrame);
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
    });
  }

  /* Reveal on scroll */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealIO = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
    revealEls.forEach((el) => revealIO.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* Animated counters */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count || '0');
    const isComma = el.dataset.format === 'comma';
    const fmt = (v) => (isComma ? Math.round(v).toLocaleString('en-US') : String(Math.round(v)));
    if (prefersReduced()) { el.textContent = fmt(target); return; }
    const t0 = performance.now();
    const dur = 1800;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(tick);
  }
  const counters = $$('[data-count]');
  if ('IntersectionObserver' in window && counters.length) {
    const countIO = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCount(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => countIO.observe(el));
  } else {
    counters.forEach(animateCount);
  }

  /* Hero pointer parallax on floating chips */
  const heroVisual = $('#hero-visual');
  const floatChips = $$('.float-chip', heroVisual);
  const finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : { matches: false };
  if (heroVisual && floatChips.length && finePointer.matches) {
    heroVisual.addEventListener('pointermove', (e) => {
      if (prefersReduced()) return;
      const r = heroVisual.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      floatChips.forEach((chip) => {
        const k = chip.dataset.float === '2' ? -1.25 : 1;
        chip.style.setProperty('--px', (nx * k).toFixed(3));
        chip.style.setProperty('--py', (ny * k).toFixed(3));
      });
    });
    heroVisual.addEventListener('pointerleave', () => {
      floatChips.forEach((chip) => {
        chip.style.setProperty('--px', '0');
        chip.style.setProperty('--py', '0');
      });
    });
  }

  /* Bento spotlight */
  $$('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', Math.round(e.clientX - r.left) + 'px');
      card.style.setProperty('--my', Math.round(e.clientY - r.top) + 'px');
    });
  });

  /* ------------------------------------------------------------------ */
  /* Hero ECG monitor (canvas)                                           */
  /* ------------------------------------------------------------------ */
  const ecgCanvas = $('#ecg-canvas');
  if (ecgCanvas && ecgCanvas.getContext) {
    const ctx = ecgCanvas.getContext('2d');
    let cw = 0, ch = 0, ecgRaf = null, ecgPaused = false, ecgStarted = false;
    const ecgT0 = performance.now();

    const gauss = (x, mu, sig) => {
      const d = (x - mu) / sig;
      return Math.exp(-0.5 * d * d);
    };
    /* One heartbeat: P wave, QRS complex, T wave — u in [0, 1) */
    const beat = (u) => (
      0.11 * gauss(u, 0.17, 0.026) -
      0.13 * gauss(u, 0.305, 0.009) +
      1.0 * gauss(u, 0.336, 0.0115) -
      0.27 * gauss(u, 0.372, 0.013) +
      0.27 * gauss(u, 0.585, 0.052)
    );

    function ecgMetrics() {
      return {
        beatLen: Math.max(96, cw * 0.26),
        speed: Math.max(74, cw * 0.21) // px per second
      };
    }

    function sizeEcg() {
      const rect = ecgCanvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = Math.round(rect.width);
      ch = Math.round(rect.height);
      ecgCanvas.width = Math.round(cw * dpr);
      ecgCanvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawEcg(now, staticFrame) {
      if (!cw || !ch) return;
      const w = cw, h = ch;
      const { beatLen, speed } = ecgMetrics();
      const offset = staticFrame
        ? beatLen * 0.86
        : (((now - ecgT0) / 1000) * speed) % beatLen;
      const base = h * 0.64;
      const amp = h * 0.58;

      ctx.clearRect(0, 0, w, h);

      /* Trace */
      const step = 1.25;
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let x = 0; x <= w + step; x += step) {
        const u = ((((x + offset) % beatLen) + beatLen) % beatLen) / beatLen;
        const y = base - beat(u) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = 'rgba(99, 229, 223, .32)';
      ctx.lineWidth = 5;
      ctx.shadowColor = 'rgba(99, 229, 223, .85)';
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#8CF4EE';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      /* Sweep head dot at the right edge */
      const leadU = (((w + offset) % beatLen) + beatLen) % beatLen / beatLen;
      const leadY = base - beat(leadU) * amp;
      const halo = ctx.createRadialGradient(w - 3, leadY, 0, w - 3, leadY, 11);
      halo.addColorStop(0, 'rgba(210, 255, 252, .95)');
      halo.addColorStop(0.35, 'rgba(111, 231, 224, .55)');
      halo.addColorStop(1, 'rgba(111, 231, 224, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(w - 3, leadY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(w - 3, leadY, 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    function ecgLoop(now) {
      if (ecgPaused) { ecgRaf = null; return; }
      drawEcg(now, false);
      ecgRaf = requestAnimationFrame(ecgLoop);
    }

    function startEcg() {
      if (prefersReduced()) { drawEcg(0, true); return; }
      if (ecgRaf === null) ecgRaf = requestAnimationFrame(ecgLoop);
    }
    function stopEcg() {
      ecgPaused = true;
      if (ecgRaf !== null) { cancelAnimationFrame(ecgRaf); ecgRaf = null; }
    }
    function resumeEcg() {
      ecgPaused = false;
      startEcg();
    }

    function refreshEcg() {
      sizeEcg();
      if (prefersReduced() || ecgRaf === null) drawEcg(performance.now(), true);
    }

    sizeEcg();
    if (prefersReduced()) {
      drawEcg(0, true);
    } else {
      startEcg();
    }

    if ('IntersectionObserver' in window) {
      const ecgIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ecgPaused = false;
            if (prefersReduced()) drawEcg(0, true);
            else startEcg();
          } else {
            stopEcg();
          }
        });
      }, { threshold: 0.05 });
      ecgIO.observe(ecgCanvas);
    }

    if ('ResizeObserver' in window) {
      let ecgResizeTimer = null;
      const ro = new ResizeObserver(() => {
        window.clearTimeout(ecgResizeTimer);
        ecgResizeTimer = window.setTimeout(refreshEcg, 80);
      });
      ro.observe(ecgCanvas);
    } else {
      window.addEventListener('resize', refreshEcg, { passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopEcg();
      else { ecgPaused = false; if (!prefersReduced()) startEcg(); }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Journey stepper (auto-advancing)                                    */
  /* ------------------------------------------------------------------ */
  const journey = $('#journey');
  if (journey) {
    const jsteps = $$('.jstep', journey);
    const jmedias = $$('.jmedia', journey);
    const jvisual = $('#journey-visual');
    const jbar = $('#journey-bar');
    const jtimers = $$('.jstep-timer i', journey);
    const J_DURATION = 6500;
    let jIndex = 0, jProgress = 0, jLast = 0, jRaf = null, jVisible = false, jHover = false, jFocus = false;

    function paintJourney() {
      const scale = jProgress.toFixed(4);
      if (jbar) jbar.style.transform = `scaleX(${scale})`;
      jtimers.forEach((t, i) => { t.style.transform = `scaleX(${i === jIndex ? scale : 0})`; });
    }

    function setStep(i, opts = {}) {
      if (!jsteps.length) return;
      const idx = ((i % jsteps.length) + jsteps.length) % jsteps.length;
      jIndex = idx;
      jProgress = 0;
      jLast = performance.now();
      jsteps.forEach((s, n) => {
        const on = n === idx;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-selected', on ? 'true' : 'false');
        s.tabIndex = on ? 0 : -1;
      });
      jmedias.forEach((m, n) => m.classList.toggle('is-active', n === idx));
      if (jvisual && jsteps[idx]) jvisual.setAttribute('aria-labelledby', jsteps[idx].id);
      paintJourney();
      if (opts.focus) jsteps[idx].focus();
    }

    function jTick(now) {
      jRaf = null;
      if (!jVisible) return;
      const dt = Math.min(Math.max(0, now - jLast), 600);
      jLast = now;
      if (!(jHover || jFocus || prefersReduced())) {
        jProgress += dt / J_DURATION;
        if (jProgress >= 1) setStep(jIndex + 1);
      }
      paintJourney();
      jRaf = requestAnimationFrame(jTick);
    }

    function startJourneyLoop() {
      if (jRaf === null && !prefersReduced()) {
        jLast = performance.now();
        jRaf = requestAnimationFrame(jTick);
      }
    }

    jsteps.forEach((step, i) => {
      step.addEventListener('click', () => setStep(i));
      step.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (jIndex + 1) % jsteps.length;
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (jIndex - 1 + jsteps.length) % jsteps.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = jsteps.length - 1;
        if (next === null) return;
        e.preventDefault();
        setStep(next, { focus: true });
      });
    });

    journey.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') jHover = true; });
    journey.addEventListener('pointerleave', () => { jHover = false; });
    journey.addEventListener('focusin', (e) => { if (isFocusVisible(e.target)) jFocus = true; });
    journey.addEventListener('focusout', (e) => { if (!journey.contains(e.relatedTarget)) jFocus = false; });

    if ('IntersectionObserver' in window) {
      const jIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          jVisible = entry.isIntersecting;
          if (jVisible) {
            jLast = performance.now();
            startJourneyLoop();
          } else if (jRaf !== null) {
            cancelAnimationFrame(jRaf);
            jRaf = null;
          }
        });
      }, { threshold: 0.3 });
      jIO.observe(journey);
    } else {
      jVisible = true;
      startJourneyLoop();
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) jLast = performance.now();
    });
    paintJourney();
  }

  /* ------------------------------------------------------------------ */
  /* Patient reviews carousel                                            */
  /* ------------------------------------------------------------------ */
  const carousel = $('#review-carousel');
  if (carousel) {
    const slides = $$('.review-slide', carousel);
    const dotsWrap = $('#review-dots');
    const prevBtn = $('#review-prev');
    const nextBtn = $('#review-next');
    const reviewsShell = carousel.closest('.reviews-shell');
    const R_INTERVAL = 7000;
    let rIndex = 0, rTimer = null, rHover = false, rFocus = false, rVisible = false;

    const dots = slides.map((slide, i) => {
      if (!slide.id) slide.id = 'review-slide-' + i;
      if (!dotsWrap) return document.createElement('span');
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show review ${i + 1} of ${slides.length}`);
      dot.setAttribute('aria-controls', slide.id);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => { goReview(i, i > rIndex ? 'next' : 'prev'); startAuto(); });
      dotsWrap.appendChild(dot);
      return dot;
    });

    function goReview(i, dir = 'next') {
      if (!slides.length) return;
      const next = ((i % slides.length) + slides.length) % slides.length;
      if (next === rIndex) return;
      const enter = slides[next];
      const leave = slides[rIndex];
      /* Put the invisible entering slide on the right side before it animates in */
      if (dir === 'prev') enter.dataset.dir = 'prev';
      else enter.removeAttribute('data-dir');
      void enter.offsetWidth;
      if (dir === 'prev') leave.dataset.dir = 'prev';
      else leave.removeAttribute('data-dir');
      rIndex = next;
      slides.forEach((slide, n) => {
        const on = n === rIndex;
        slide.classList.toggle('is-active', on);
        slide.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      dots.forEach((d, n) => d.setAttribute('aria-selected', n === rIndex ? 'true' : 'false'));
    }

    function stopAuto() {
      if (rTimer !== null) { window.clearInterval(rTimer); rTimer = null; }
    }
    function startAuto() {
      stopAuto();
      if (prefersReduced() || rHover || rFocus || !rVisible || document.hidden) return;
      rTimer = window.setInterval(() => {
        if (!rHover && !rFocus && rVisible) goReview(rIndex + 1, 'next');
      }, R_INTERVAL);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goReview(rIndex - 1, 'prev'); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goReview(rIndex + 1, 'next'); startAuto(); });

    if (reviewsShell) {
      reviewsShell.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { rHover = true; stopAuto(); } });
      reviewsShell.addEventListener('pointerleave', () => { rHover = false; startAuto(); });
      reviewsShell.addEventListener('focusin', (e) => { if (isFocusVisible(e.target)) { rFocus = true; stopAuto(); } });
      reviewsShell.addEventListener('focusout', (e) => {
        if (!reviewsShell.contains(e.relatedTarget)) { rFocus = false; startAuto(); }
      });
    }

    /* Touch swipe */
    let swipeX = null, swipeY = null;
    carousel.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      swipeX = e.clientX; swipeY = e.clientY;
    });
    carousel.addEventListener('pointerup', (e) => {
      if (swipeX === null) return;
      const dx = e.clientX - swipeX;
      const dy = e.clientY - swipeY;
      swipeX = null; swipeY = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goReview(rIndex + 1, 'next');
        else goReview(rIndex - 1, 'prev');
        startAuto();
      }
    });
    carousel.addEventListener('pointercancel', () => { swipeX = null; swipeY = null; });

    if ('IntersectionObserver' in window) {
      const rIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          rVisible = entry.isIntersecting;
          if (rVisible) startAuto();
          else stopAuto();
        });
      }, { threshold: 0.25 });
      rIO.observe(carousel);
    } else {
      rVisible = true;
      startAuto();
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopAuto();
      else startAuto();
    });
  }

  /* ------------------------------------------------------------------ */
  /* FAQ accordion (single open)                                         */
  /* ------------------------------------------------------------------ */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const btn = $('.faq-q', item);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const wasOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        const otherBtn = $('.faq-q', other);
        const open = other === item && !wasOpen;
        other.classList.toggle('is-open', open);
        if (otherBtn) otherBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
  });

  /* ------------------------------------------------------------------ */
  /* Price document lightbox                                             */
  /* ------------------------------------------------------------------ */
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightbox-img');
  const lightboxCaption = $('#lightbox-caption');
  const lightboxClose = $('#lightbox-close');
  const lightboxTriggers = $$('[data-lightbox]');
  if (lightbox && lightboxImg && typeof lightbox.showModal === 'function') {
    const openLightbox = (src, caption, alt) => {
      lightboxImg.src = src;
      lightboxImg.alt = alt || caption || 'Document preview';
      if (lightboxCaption) lightboxCaption.textContent = caption || '';
      lightbox.showModal();
      document.body.classList.add('modal-open');
    };
    const closeLightbox = () => { if (lightbox.open) lightbox.close(); };
    lightboxTriggers.forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(btn.dataset.lightbox, btn.dataset.caption, btn.getAttribute('aria-label')));
    });
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
    lightbox.addEventListener('close', () => {
      document.body.classList.remove('modal-open');
      window.setTimeout(() => { if (!lightbox.open) lightboxImg.removeAttribute('src'); }, 300);
    });
  } else {
    lightboxTriggers.forEach((btn) => {
      btn.addEventListener('click', () => window.open(btn.dataset.lightbox, '_blank', 'noopener'));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Contact form (demo — validated, simulated submit)                   */
  /* ------------------------------------------------------------------ */
  const contactForm = $('#contact-form');
  const formSuccess = $('#form-success');
  const successTitle = $('#success-title');
  const successText = $('#success-text');
  const formReset = $('#form-reset');
  const cfSubmit = $('#cf-submit');
  const cfName = $('#cf-name');
  const cfEmail = $('#cf-email');
  const cfPhone = $('#cf-phone');
  const cfMessage = $('#cf-message');
  const fieldPairs = [
    [cfName, 'err-name'],
    [cfEmail, 'err-email'],
    [cfPhone, 'err-phone'],
    [cfMessage, 'err-message']
  ];
  let cfSending = false;

  function setFieldError(input, errorId, message) {
    if (!input) return;
    const field = input.closest('.field');
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = message || '';
    if (field) field.classList.toggle('is-invalid', !!message);
    if (message) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function validateContact() {
    const errors = [];
    const name = cfName.value.trim();
    const email = cfEmail.value.trim();
    const phone = cfPhone.value.trim();
    const message = cfMessage.value.trim();

    let msg = name.length < 2 ? 'Please enter your full name.' : '';
    setFieldError(cfName, 'err-name', msg);
    if (msg) errors.push(cfName);

    msg = '';
    if (!email) msg = 'Please enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) msg = 'That email doesn’t look right — please check it.';
    setFieldError(cfEmail, 'err-email', msg);
    if (msg) errors.push(cfEmail);

    msg = '';
    if (phone) {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 15) msg = 'Please enter a valid phone number, or leave it blank.';
    }
    setFieldError(cfPhone, 'err-phone', msg);
    if (msg) errors.push(cfPhone);

    msg = '';
    if (!message) msg = 'Please tell us a little about what you need.';
    else if (message.length < 10) msg = 'Please add a few more details (at least 10 characters).';
    setFieldError(cfMessage, 'err-message', msg);
    if (msg) errors.push(cfMessage);

    return errors;
  }

  fieldPairs.forEach(([input, errId]) => {
    if (!input) return;
    input.addEventListener('input', () => {
      const field = input.closest('.field');
      if (field && field.classList.contains('is-invalid')) setFieldError(input, errId, '');
    });
  });

  if (contactForm && cfSubmit) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (cfSending) return;
      const errors = validateContact();
      if (errors.length) {
        errors[0].focus();
        toast('Please check the highlighted fields', 'i-message');
        return;
      }

      cfSending = true;
      cfSubmit.classList.add('is-loading');
      cfSubmit.disabled = true;
      const label = $('.btn-label', cfSubmit);
      if (label) label.textContent = 'Sending…';

      const firstName = cfName.value.trim().split(/\s+/)[0];
      const email = cfEmail.value.trim();
      const studyId = cfStudy ? cfStudy.value : '';
      const study = studyId && STUDY_MAP[studyId] ? STUDY_MAP[studyId] : null;

      window.setTimeout(() => {
        cfSending = false;
        cfSubmit.classList.remove('is-loading');
        cfSubmit.disabled = false;
        if (label) label.textContent = 'Send request';

        if (successTitle) successTitle.textContent = `Thanks, ${firstName}!`;
        if (successText) {
          successText.textContent = study
            ? `We’ve noted your interest in the ${study.name}. In a live launch, our team would follow up at ${email} to confirm details and scheduling.`
            : `In a live launch, our team would follow up at ${email} to help you choose the right study and confirm scheduling.`;
        }

        contactForm.hidden = true;
        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.focus({ preventScroll: true });
        }
        const wrap = $('.contact-form-wrap');
        if (wrap) scrollToEl(wrap, 'center');
      }, 1100);
    });
  }

  if (formReset) {
    formReset.addEventListener('click', () => {
      if (formSuccess) formSuccess.hidden = true;
      if (contactForm) contactForm.hidden = false;
      if (contactForm) contactForm.reset();
      fieldPairs.forEach(([input, errId]) => setFieldError(input, errId, ''));
      if (cfMessage) cfMessage.closest('.field').classList.remove('is-ready');
      if (cfName) cfName.focus();
    });
  }

  /* Send the current estimate into the contact form */
  function requestEstimate() {
    if (!estimate.length) {
      toast('Add at least one study to your estimate first', 'i-calc');
      if (estimateSelect) estimateSelect.focus();
      return;
    }

    if (formSuccess && !formSuccess.hidden && contactForm) {
      formSuccess.hidden = true;
      contactForm.hidden = false;
    }

    const lines = estimate.map((id) => {
      const s = STUDY_MAP[id];
      return `• ${s.name} — $${s.price}${s.unit === 'per area' ? ' per area' : ''}`;
    });
    const { studies, report, total } = calcTotals();
    const parts = [
      'Hi Luna team,',
      '',
      `I’d like an estimate for the following ${estimate.length === 1 ? 'study' : 'studies'}:`,
      ...lines,
      '',
      reportOn
        ? `Please include the physician / radiologist report for each study (+$${REPORT_FEE} per study = $${report}).`
        : 'No physician / radiologist report needed at this time.',
      `Estimated total: $${total} (studies $${studies}${reportOn ? ` + report $${report}` : ''}).`,
      '',
      'Please contact me to confirm details and scheduling.'
    ];

    if (cfMessage) {
      cfMessage.value = parts.join('\n');
      setFieldError(cfMessage, 'err-message', '');
      const msgField = cfMessage.closest('.field');
      if (msgField) {
        msgField.classList.remove('is-ready');
        void msgField.offsetWidth;
        msgField.classList.add('is-ready');
      }
    }
    if (cfStudy && STUDY_MAP[estimate[0]]) cfStudy.value = estimate[0];

    toast('Estimate added to your request — add your details below', 'i-check');
    scrollToEl($('#contact'), 'start');
    window.setTimeout(() => {
      if (cfName) cfName.focus({ preventScroll: true });
    }, prefersReduced() ? 0 : 700);
  }

  /* ------------------------------------------------------------------ */
  /* Init                                                                */
  /* ------------------------------------------------------------------ */
  renderCategory(activeCat);
  renderEstimate({ instant: true });
  window.addEventListener('load', moveIndicator);
})();
