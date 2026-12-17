/* Chef Aga Thammar Murthuza — Saffron Odyssey portfolio
   Plain JavaScript, no libraries. Content lives in the DATA section below. */
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* =========================================================
     DATA — edit these lists to update the journey and gallery
     ========================================================= */
  const PLACES = {
    bangalore: { name: 'Bangalore', x: 330, y: 520 },
    mysore:    { name: 'Mysore', x: 225, y: 575 },
    palakkad:  { name: 'Palakkad', x: 165, y: 645 },
    kumily:    { name: 'Thekkady', x: 300, y: 655 },
    chariot:   { name: 'Golden Chariot', x: 450, y: 470 },
    pokhara:   { name: 'Pokhara', x: 680, y: 255 },
    kathmandu: { name: 'Kathmandu', x: 830, y: 240 }
  };

  const STOPS = [
    { place: 'bangalore', years: '2000 – 2005', role: 'Management Trainee → Sous Chef', org: 'Central Park Hotel · Halcyon', where: 'Bangalore, Karnataka',
      notes: ['Management Trainee, then Junior Sous Chef — Central Park Hotel (Manipal Group), 2000–2003', 'Junior Sous Chef — The Central Park Hotel (Central Royal Orchid), 2003', 'Sous Chef — Halcyon Service Apartment Hotel, 2003–2005'] },
    { place: 'mysore', years: '2005 – 2007', role: 'Executive Chef', org: 'Royal Orchid Metropole', where: 'Mysore, Karnataka',
      notes: ['Executive Chef, Hotel Metropole', 'Punjabi food festival featured in the Deccan Herald (2006)'] },
    { place: 'bangalore', years: '2007 – 2009', role: 'Sous Chef', org: 'ITC Fortune Select Trinity', where: 'Whitefield, Bangalore',
      notes: ['Sous Chef with ITC Hotels\u2019 Fortune Select Trinity'] },
    { place: 'mysore', years: '2009 – 2017', role: 'Executive Chef', org: 'Hotel Regaalis (now Southern Star)', where: 'Mysore, Karnataka',
      notes: ['Supervised 30+ staff in full-service restaurant operations', 'Reorganised kitchen and dining layouts; created diverse fine-dining menus', 'Featured in Star of Mysore (2012, 2013)'] },
    { place: 'kathmandu', years: '2017 – 2020', role: 'Executive Chef', org: 'Hotel Del Annapurna', where: 'Kathmandu, Nepal',
      notes: ['Supervised 50+ staff across restaurant and banquet operations', 'Oversaw service generating 48 Cr in annual food sales (2018/19)', 'Recipes in The Himalayan Times\u2019 Chefs Corner'] },
    { place: 'pokhara', years: '2021 – 2022', role: 'Executive Chef', org: 'Fishtail Lodge', where: 'Pokhara, Nepal',
      notes: ['Ran the Circle Restaurant & Bar kitchen', 'HACCP-aligned hygiene and an ordering system that minimises wastage', 'Key role in "The Most Tranquil Resort Dining Experience — Central Nepal 2022"'] },
    { place: 'chariot', years: 'Sep – Dec 2022', role: 'Executive Chef', org: 'The Golden Chariot (Sarovar)', where: 'Luxury train, Karnataka',
      notes: ['Menu upgrade and staff training on board'] },
    { place: 'kumily', years: '2022 – 2023', role: 'Executive Chef', org: 'Poetree Sarovar Portico', where: 'Kumily – Thekkady, Kerala',
      notes: ['Menu upgrade and staff training'] },
    { place: 'palakkad', years: '2023 – 2024', role: 'Executive Chef / F&B Manager', org: 'District 9', where: 'Palakkad, Kerala',
      notes: ['Upgraded food quality and introduced new menus', 'Oversaw the opening of a new restaurant'] },
    { place: 'mysore', years: '2024 – 2025', role: 'Executive Chef', org: 'Tropical Villages · Silent Shore', where: 'Mysore, Karnataka',
      notes: ['Tropical Villages (Sep – Oct 2024): global cuisine and traditional clay-pot cooking', 'Silent Shore Resort & Spa (Nov 2024 – Apr 2025)'] },
    { place: 'kathmandu', years: 'May 2025 – today', role: 'Executive Chef', org: 'Lemon Tree Premier', where: 'Budhanilkantha, Kathmandu',
      notes: ['Leads kitchen operations for the hotel', 'Appointed May 2025'] }
  ];

  const PHOTOS = [
    { src: 'assets/img/plate-closeup.jpg', cap: 'Plated for service', tag: 'Plate', type: 'plate' },
    { src: 'assets/img/pan-vegetables.jpg', cap: 'On the hot line', tag: 'Kitchen', type: 'kitchen' },
    { src: 'assets/img/plate-salad.jpg', cap: 'Fresh salad at the live counter', tag: 'Plate', type: 'plate' },
    { src: 'assets/img/chef-plating.jpg', cap: 'Plating with a smile', tag: 'Kitchen', type: 'kitchen' },
    { src: 'assets/img/bowl-detail.jpg', cap: 'Finishing touches', tag: 'Detail', type: 'plate' },
    { src: 'assets/img/chef-hot-line.jpg', cap: 'Running the line', tag: 'Kitchen', type: 'kitchen' },
    { src: 'assets/img/plate-portrait-crop.jpg', cap: 'Ready for the pass', tag: 'Plate', type: 'plate' },
    { src: 'assets/img/plate-served.jpg', cap: 'Served at Lemon Tree Premier', tag: 'Plate', type: 'plate' }
  ];

  /* ---------- Floating spice particles ---------- */
  const particlesBox = $('.particles');
  if (particlesBox && !reduceMotion.matches) {
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const size = 2 + Math.random() * 4;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (12 + Math.random() * 20) + 's';
      p.style.animationDelay = (Math.random() * 15) + 's';
      particlesBox.appendChild(p);
    }
  }

  /* ---------- Loader ---------- */
  const loader = $('#loader');
  const hideLoader = () => loader && loader.classList.add('done');
  window.addEventListener('load', () => setTimeout(hideLoader, reduceMotion.matches ? 0 : 900));
  setTimeout(hideLoader, 3000);

  /* ---------- Year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Split hero title into words ---------- */
  $$('.split').forEach((el) => {
    const parts = [];
    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) node.textContent.split(/\s+/).filter(Boolean).forEach((w) => parts.push(document.createTextNode(w)));
      else parts.push(node.cloneNode(true));
    });
    el.textContent = '';
    parts.forEach((p, i) => {
      const w = document.createElement('span'); w.className = 'w';
      const inner = document.createElement('span'); inner.style.setProperty('--i', i);
      inner.appendChild(p); w.appendChild(inner); el.appendChild(w);
      if (i < parts.length - 1) el.appendChild(document.createTextNode(' '));
    });
  });

  /* ---------- Nav: scrolled state, active link, mobile menu ---------- */
  const nav = $('.nav');
  const menuBtn = $('.menu-btn');
  const links = $('#nav-links');
  const onScrollNav = () => nav.classList.toggle('scrolled', window.scrollY > 30);
  window.addEventListener('scroll', onScrollNav, { passive: true });
  onScrollNav();

  const setMenu = (open) => {
    links.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('a', links).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

  const navMap = new Map($$('a', links).map((a) => [a.getAttribute('href').slice(1), a]));
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove('active'));
      const a = navMap.get(en.target.id); if (a) a.classList.add('active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => sectionObs.observe(s));

  /* ---------- Reveal on scroll + count-up ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      $$('.img-frame', en.target).forEach((f) => f.classList.add('in'));
      revealObs.unobserve(en.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal, .reveal-up, .img-frame').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; revealObs.observe(el); });

  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target; const end = +el.dataset.count; const suf = el.dataset.suffix || '';
      countObs.unobserve(el);
      if (reduceMotion.matches) return;
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400); const v = Math.round(end * (1 - Math.pow(1 - p, 3)));
        el.textContent = v + suf; if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countObs.observe(el));

  /* ---------- Parallax + hero 3D ---------- */
  const para = $$('[data-parallax]');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (reduceMotion.matches || ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      para.forEach((el) => { el.style.transform = `translate3d(0, ${y * +el.dataset.parallax}px, 0)`; });
      ticking = false;
    });
  }, { passive: true });

  const hero = $('.hero');
  const stack = $('#hero-stack');
  if (hero && stack) {
    hero.addEventListener('pointermove', (e) => {
      if (reduceMotion.matches || e.pointerType !== 'mouse') return;
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5; const py = (e.clientY - r.top) / r.height - 0.5;
      stack.style.setProperty('--ry', `${px * 14}deg`);
      stack.style.setProperty('--rx', `${py * -10}deg`);
    });
    hero.addEventListener('pointerleave', () => { stack.style.setProperty('--ry', '0deg'); stack.style.setProperty('--rx', '0deg'); });
  }

  /* ---------- Tilt cards ---------- */
  const bindTilt = (el) => {
    el.addEventListener('pointermove', (e) => {
      if (reduceMotion.matches || e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width; const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ty', `${(px - 0.5) * 12}deg`);
      el.style.setProperty('--tx', `${(0.5 - py) * 10}deg`);
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--tx', '0deg'); el.style.setProperty('--ty', '0deg'); });
  };
  $$('.tilt').forEach(bindTilt);

  /* ---------- Magnetic buttons ---------- */
  if (finePointer.matches && !reduceMotion.matches) {
    $$('.btn-gold, .nav-cta, .ctrl-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${mx * 0.25}px, ${my * 0.25}px) scale(1.04)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Cursor ---------- */
  const cursor = $('.cursor');
  if (cursor && finePointer.matches && !reduceMotion.matches) {
    let cx = 0, cy = 0, tx = 0, ty = 0, running = false;
    const loop = () => { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; cursor.style.transform = `translate(${cx}px, ${cy}px)`; if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3) requestAnimationFrame(loop); else running = false; };
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY; cursor.classList.add('on');
      cursor.classList.toggle('big', !!e.target.closest('a, button, .ring-stage'));
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => cursor.classList.remove('on'));
  }

  /* ---------- Journey: 3D map ---------- */
  const plane = $('#map-plane');
  const stage = $('#map-stage');
  const pinsEl = $('#pins');
  const baseG = $('#route-base');
  const liveG = $('#route-live');
  const SVGNS = 'http://www.w3.org/2000/svg';
  let current = 0;
  let playTimer = null;

  // Pins (one per place)
  const pinEls = {};
  Object.entries(PLACES).forEach(([key, p]) => {
    const pin = document.createElement('div');
    pin.className = 'pin';
    pin.style.left = `${p.x / 10}%`; pin.style.top = `${p.y / 7}%`;
    pin.innerHTML = `<span class="pin-dot"></span><button class="pin-flag" type="button">${p.name}</button>`;
    $('button', pin).addEventListener('click', () => {
      const idx = STOPS.findIndex((s, i) => s.place === key && i > current);
      stopPlay(); goTo(idx >= 0 ? idx : STOPS.findIndex((s) => s.place === key));
    });
    pinsEl.appendChild(pin); pinEls[key] = pin;
  });

  // Route legs (curved)
  const legs = [];
  for (let i = 1; i < STOPS.length; i++) {
    const a = PLACES[STOPS[i - 1].place]; const b = PLACES[STOPS[i].place];
    const mx = (a.x + b.x) / 2; const my = (a.y + b.y) / 2;
    const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1;
    const bend = (i % 2 ? 1 : -1) * Math.min(120, 40 + len * 0.18);
    const d = `M${a.x} ${a.y} Q${mx - (dy / len) * bend} ${my + (dx / len) * bend} ${b.x} ${b.y}`;
    const base = document.createElementNS(SVGNS, 'path'); base.setAttribute('d', d); base.setAttribute('class', 'leg base'); baseG.appendChild(base);
    const live = document.createElementNS(SVGNS, 'path'); live.setAttribute('d', d); live.setAttribute('class', 'leg live'); liveG.appendChild(live);
    const L = Math.ceil(live.getTotalLength()); live.style.setProperty('--len', L);
    legs.push(live);
  }

  // Timeline list
  const timeline = $('#timeline');
  STOPS.forEach((s, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button"><span class="t-years">${s.years}</span><span class="t-org">${s.org}</span><span class="t-role">${s.role} · ${PLACES[s.place].name === 'Golden Chariot' ? 'Karnataka' : PLACES[s.place].name}</span></button>`;
    $('button', li).addEventListener('click', () => { stopPlay(); goTo(i); document.getElementById('map-stage').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' }); });
    timeline.appendChild(li);
  });

  const card = $('#stop-card');
  function goTo(i) {
    current = (i + STOPS.length) % STOPS.length;
    const s = STOPS[current];
    $('#stop-years').textContent = s.years;
    $('#stop-role').textContent = `${s.role}`;
    $('#stop-place').textContent = `${s.org} — ${s.where}`;
    const ul = $('#stop-notes'); ul.textContent = '';
    s.notes.forEach((n) => { const li = document.createElement('li'); li.textContent = n; ul.appendChild(li); });
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
    legs.forEach((leg, k) => leg.classList.toggle('drawn', k < current));
    Object.values(pinEls).forEach((p) => p.classList.remove('active'));
    pinEls[s.place].classList.add('active');
    $$('button', timeline).forEach((b, k) => (k === current ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  }
  const playBtn = $('#play-route');
  function stopPlay() { clearInterval(playTimer); playTimer = null; playBtn.textContent = 'Play the route'; }
  playBtn.addEventListener('click', () => {
    if (playTimer) return stopPlay();
    if (current === STOPS.length - 1) goTo(0);
    playBtn.textContent = 'Pause';
    playTimer = setInterval(() => { if (current >= STOPS.length - 1) return stopPlay(); goTo(current + 1); }, reduceMotion.matches ? 2200 : 1700);
  });
  $('#prev-stop').addEventListener('click', () => { stopPlay(); goTo(current - 1); });
  $('#next-stop').addEventListener('click', () => { stopPlay(); goTo(current + 1); });
  goTo(STOPS.length - 1);

  stage.addEventListener('pointermove', (e) => {
    if (reduceMotion.matches || e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; const py = (e.clientY - r.top) / r.height - 0.5;
    plane.style.setProperty('--mx', `${40 - py * 14}deg`);
    plane.style.setProperty('--mz', `${-8 + px * 12}deg`);
  });
  stage.addEventListener('pointerleave', () => { plane.style.removeProperty('--mx'); plane.style.removeProperty('--mz'); });

  /* ---------- Gallery: 3D ring ---------- */
  const ring = $('#ring');
  const ringStage = $('#ring-stage');
  const caption = $('#ring-caption');
  let list = PHOTOS.slice();
  let angle = 0; let step = 45; let autoTimer = null; let hovering = false;

  function layout() {
    const vw = Math.min(window.innerWidth, 1320);
    const cw = Math.round(Math.max(180, Math.min(290, vw * 0.42)));
    const n = Math.max(list.length, 6);
    const r = Math.round((cw / 2) / Math.tan(Math.PI / n) + 30);
    ring.style.setProperty('--cw', `${cw}px`);
    ring.style.setProperty('--r', `${r}px`);
    ring.parentElement.style.setProperty('--r', `${r}px`);
  }

  function buildRing() {
    ring.textContent = '';
    step = 360 / Math.max(list.length, 1);
    list.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ring-item'; b.style.setProperty('--a', `${i * step}deg`);
      b.setAttribute('aria-label', `${p.cap} — open photo`);
      b.innerHTML = `<img src="${p.src}" alt="${p.cap}" loading="lazy"><span class="tag">${p.tag}</span>`;
      b.dataset.index = i;
      ring.appendChild(b);
    });
    angle = 0; layout(); updateRing();
  }
  const frontIndex = () => ((Math.round(-angle / step) % list.length) + list.length) % list.length;
  function updateRing() {
    ring.style.setProperty('--angle', `${angle}deg`);
    const f = frontIndex();
    caption.textContent = list[f] ? `${list[f].cap}` : '';
    $$('.ring-item', ring).forEach((el, i) => {
      let rel = ((i * step + angle) % 360 + 360) % 360; if (rel > 180) rel -= 360;
      el.classList.toggle('far', Math.abs(rel) > 50);
      el.tabIndex = i === f ? 0 : -1;
    });
  }
  const rotateBy = (k) => { angle = Math.round(angle / step) * step - k * step; updateRing(); };
  $('#ring-prev').addEventListener('click', () => { rotateBy(-1); restartAuto(); });
  $('#ring-next').addEventListener('click', () => { rotateBy(1); restartAuto(); });

  // drag
  let dragging = false, startX = 0, startAngle = 0, moved = 0;
  ringStage.addEventListener('pointerdown', (e) => {
    dragging = true; moved = 0; startX = e.clientX; startAngle = angle;
    ring.classList.add('no-ease'); ringStage.classList.add('dragging');
    ringStage.setPointerCapture(e.pointerId);
  });
  ringStage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
    angle = startAngle + dx * 0.3; updateRing();
  });
  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false; ring.classList.remove('no-ease'); ringStage.classList.remove('dragging');
    if (moved < 6) {
      const hit = document.elementFromPoint(e.clientX, e.clientY);
      const item = hit && hit.closest('.ring-item');
      if (item) {
        const i = +item.dataset.index;
        if (i === frontIndex()) openLightbox(i); else { angle = -i * step; updateRing(); }
      }
    } else { angle = Math.round(angle / step) * step; updateRing(); }
    restartAuto();
  };
  ringStage.addEventListener('pointerup', endDrag);
  ringStage.addEventListener('pointercancel', endDrag);
  ring.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(frontIndex()); }
    if (e.key === 'ArrowRight') { rotateBy(1); $$('.ring-item', ring)[frontIndex()].focus(); }
    if (e.key === 'ArrowLeft') { rotateBy(-1); $$('.ring-item', ring)[frontIndex()].focus(); }
  });
  ringStage.addEventListener('mouseenter', () => { hovering = true; });
  ringStage.addEventListener('mouseleave', () => { hovering = false; });

  function restartAuto() {
    clearInterval(autoTimer);
    if (reduceMotion.matches) return;
    autoTimer = setInterval(() => { if (!hovering && !dragging && !document.hidden && !lightbox.open) rotateBy(1); }, 3800);
  }

  // filters
  $$('.filter-chip[data-filter]').forEach((chip) => chip.addEventListener('click', () => {
    $$('.filter-chip[data-filter]').forEach((c) => { c.classList.toggle('is-active', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
    const f = chip.dataset.filter;
    list = f === 'all' ? PHOTOS.slice() : PHOTOS.filter((p) => p.type === f);
    buildRing(); restartAuto();
  }));
  window.addEventListener('resize', () => { layout(); });

  /* ---------- Lightbox ---------- */
  const lightbox = $('#lightbox');
  const lbImg = $('#lb-img'); const lbCap = $('#lb-cap');
  let lbIndex = 0; let lastFocus = null;
  function showLb(i) { lbIndex = (i + list.length) % list.length; lbImg.src = list[lbIndex].src; lbImg.alt = list[lbIndex].cap; lbCap.textContent = list[lbIndex].cap; }
  function openLightbox(i) { lastFocus = document.activeElement; showLb(i); lightbox.showModal(); }
  $('.lb-close', lightbox).addEventListener('click', () => lightbox.close());
  $('.lb-prev', lightbox).addEventListener('click', () => showLb(lbIndex - 1));
  $('.lb-next', lightbox).addEventListener('click', () => showLb(lbIndex + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
  lightbox.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') showLb(lbIndex + 1); if (e.key === 'ArrowLeft') showLb(lbIndex - 1); });
  lightbox.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); angle = -lbIndex * step; updateRing(); });

  buildRing(); restartAuto();
  reduceMotion.addEventListener('change', restartAuto);

  /* ---------- Copy email ---------- */
  const copyBtn = $('.copy-email'); const copied = $('.copied');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try { await navigator.clipboard.writeText(email); copied.textContent = 'Email copied — paste it into your mail app.'; }
    catch { copied.textContent = `Email: ${email}`; }
  });
})();
