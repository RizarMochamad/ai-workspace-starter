/* web-baseline core v1 — one classic script, exposes window.WB.
   Works from file:// (no ES modules). Load Lenis UMD before this file if wanted.
   Patterns: device tier, shared ticker, loop-in-view, asset errors. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mq = q => matchMedia(q).matches;
  const reduced = mq('(prefers-reduced-motion: reduce)');
  const canHover = mq('(hover:hover) and (pointer:fine)');
  const html = document.documentElement;

  /* ---------- device tier (kimi): decide effect budget once, re-read on width change ---------- */
  function tier() {
    const coarse = mq('(hover: none) and (pointer: coarse)');
    const w = innerWidth;
    const name = w < 768 || (coarse && w < 1024) ? 'mobile' : coarse || w < 1280 ? 'tablet' : 'desktop';
    const nav = navigator;
    const saver = Boolean(nav.connection && nav.connection.saveData) || (nav.deviceMemory || 8) <= 2;
    return {
      name, coarse, reduced, saver,
      maxDpr: name === 'mobile' ? 1 : name === 'tablet' ? 1.25 : 1.5,
      frameInterval: name === 'desktop' ? 0 : 1000 / 60 - 2,
      pointer: !coarse && !reduced,
      heavy: name === 'desktop' && !saver,          // allow WebGL/post-processing at full cost
      freeze: reduced || (name === 'mobile' && saver)
    };
  }

  /* ---------- shared ticker (kimi): one rAF, subscribers with own frame budget ---------- */
  const subs = new Set(); let rafId = 0;
  function loop(t) {
    for (const s of [...subs]) if (t - s.last > s.interval()) { s.last = t; s.fn(t); }
    rafId = subs.size ? requestAnimationFrame(loop) : 0;
  }
  function subscribe(fn, interval = () => 0) {
    const s = { fn, interval, last: -Infinity }; subs.add(s);
    if (!rafId) rafId = requestAnimationFrame(loop);
    return () => subs.delete(s);
  }
  /* run fn only while el is in view, plus 10 frames after it leaves */
  function loopInView(el, fn, interval) {
    let visible = false, grace = 0, off = null;
    const run = t => { if (visible || grace-- > 0) fn(t); else { off && off(); off = null; } };
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; grace = 10;
      if (visible && !off) off = subscribe(run, interval);
    }).observe(el);
  }

  /* ---------- adaptive grid scale-up above 1920 ---------- */
  function adaptiveGrid() {
    const FONT_BASE = 16, BASE = 1920, COEF = .6666;
    const size = FONT_BASE - (FONT_BASE * (((BASE - innerWidth) / BASE) * 100 * COEF)) / 100;
    if (size > FONT_BASE) html.style.fontSize = size + 'px'; else html.style.removeProperty('font-size');
  }

  /* ---------- spring (react-spring {tension, friction}, mass 1) ---------- */
  function spring([k, c], apply) {
    let x = 0, v = 0, target = 0, id = 0; const dt = 1 / 60;
    function step() {
      const a = k * (target - x) - c * v; v += a * dt; x += v * dt;
      if (Math.abs(target - x) < .001 && Math.abs(v) < .001) { x = target; v = 0; apply(x); id = 0; return; }
      apply(x); id = requestAnimationFrame(step);
    }
    apply(0);
    return to => { target = to; if (!id) id = requestAnimationFrame(step); };
  }

  /* data-hs="s:1:1.04|y:0:-2|o:.8:1|x:..|r:.." data-hc="320,18" data-ht="closest-trigger-selector" */
  function bindHover(el) {
    const spec = el.dataset.hs.split('|').map(s => { const [k, a, b] = s.split(':'); return [k, +a, +b]; });
    const cfg = (el.dataset.hc || '320,18').split(',').map(Number);
    const lerp = (a, b, p) => a + (b - a) * p;
    const set = spring(cfg, p => {
      const v = { x: 0, y: 0, r: 0, s: 1 }; let o = null;
      spec.forEach(([k, a, b]) => { if (k === 'o') o = lerp(a, b, p); else v[k] = lerp(a, b, p); });
      el.style.transform = `translate(${v.x}px,${v.y}px) rotate(${v.r}deg) scale(${v.s})`;
      if (o !== null) el.style.opacity = o;
    });
    if (!canHover) return;
    const trig = el.dataset.ht ? el.closest(el.dataset.ht) || el : el;
    trig.addEventListener('mouseenter', () => set(1));
    trig.addEventListener('mouseleave', () => set(0));
  }
  /* custom hover: WB.hoverSpring(el, [240,26], p => {...}) */
  function hoverSpring(el, cfg, apply) {
    const set = spring(cfg, apply);
    if (!canHover) return;
    el.addEventListener('mouseenter', () => set(1));
    el.addEventListener('mouseleave', () => set(0));
  }

  /* ---------- text split ---------- */
  function split(root) {
    const letters = root.classList.contains('letters');
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const units = letters ? [...part] : [part];
          const word = letters ? document.createElement('span') : null;
          if (word) word.style.whiteSpace = 'nowrap';
          units.forEach(u => {
            const w = document.createElement('span'); w.className = 'w';
            const wi = document.createElement('span'); wi.className = 'wi'; wi.textContent = u;
            w.appendChild(wi); (word || frag).appendChild(w);
          });
          if (word) frag.appendChild(word);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    root.setAttribute('aria-label', root.textContent.replace(/\s+/g, ' ').trim());
    walk(root);
    $$('.w', root).forEach(w => w.setAttribute('aria-hidden', 'true'));
  }
  function prepSplit(el) {
    const base = +(el.dataset.delay || 0), ws = $$('.w', el);
    if (el.classList.contains('words')) { const st = +(el.dataset.stagger || 35); ws.forEach((w, i) => w.firstChild.style.setProperty('--d', base + i * st + 'ms')); return; }
    if (el.classList.contains('letters')) { const st = +(el.dataset.stagger || 40); ws.forEach((w, i) => w.firstChild.style.setProperty('--d', base + i * st + 'ms')); return; }
    const st = +(el.dataset.stagger || 80); let line = -1, last = null;
    ws.forEach(w => { const t = w.offsetTop; if (last === null || Math.abs(t - last) > 4) { line++; last = t; } w.firstChild.style.setProperty('--d', base + line * st + 'ms'); });
  }

  /* ---------- reveal observer; .gate waits for WB.setReady() ---------- */
  let ready = false; const waiting = [], readyCbs = [];
  function play(el) {
    if (el.classList.contains('gate') && !ready) { waiting.push(el); return; }
    if (el.classList.contains('split')) prepSplit(el);
    requestAnimationFrame(() => el.classList.add('in'));
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { io.unobserve(e.target); play(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  function setReady() {
    if (ready) return; ready = true;
    waiting.splice(0).forEach(play); readyCbs.splice(0).forEach(f => f());
  }
  const onReady = f => ready ? f() : readyCbs.push(f);
  /* replay a split element (carousels): WB.replay(el) */
  function replay(el) { el.classList.remove('in'); void el.offsetWidth; prepSplit(el); requestAnimationFrame(() => el.classList.add('in')); }

  /* ---------- smooth scroll + lock ---------- */
  let lenis = null, locks = 0;
  function initScroll() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    if (!reduced && window.Lenis) {
      lenis = new window.Lenis({ smoothWheel: true });
      subscribe(t => lenis.raf(t));
    }
  }
  function lock() { locks++; lenis && lenis.stop(); Object.assign(html.style, { position: 'relative', overflow: 'hidden', height: '100%' }); }
  function unlock() { locks = Math.max(0, locks - 1); if (locks) return; lenis && lenis.start(); ['position', 'overflow', 'height'].forEach(p => html.style.removeProperty(p)); }
  function goTo(target) {
    const el = typeof target === 'string' ? document.getElementById(target) : target; if (!el) return;
    setTimeout(() => lenis ? lenis.scrollTo(el, { duration: 1.2 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }), 50);
  }
  const onScroll = fn => { lenis ? lenis.on('scroll', fn) : addEventListener('scroll', fn, { passive: true }); };

  /* ---------- loader: counter 000→100 (easeInOutCubic), then slide up ---------- */
  function loader(el, { fillMs = 1300, waitFor = null } = {}) {
    lock();
    let finished = false;
    const done = () => { if (finished) return; finished = true; unlock(); el.remove(); setReady(); };
    if (!el || reduced) { el && el.remove(); unlock(); setReady(); return; }
    const fill = $('.fill', el), num = $('[data-count-out]', el), t0 = performance.now();
    const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let assetsReady = !waitFor;
    if (waitFor) Promise.resolve(waitFor).finally(() => { assetsReady = true; });
    (function tick(now) {
      const t = Math.min((now - t0) / fillMs, 1);
      const p = Math.round(ease(t) * (assetsReady ? 100 : 92)); // never fake 100 before assets resolve
      if (fill) fill.style.width = p + '%';
      if (num) num.textContent = String(p).padStart(3, '0');
      if (t < 1 || !assetsReady) return requestAnimationFrame(tick);
      setTimeout(() => {
        el.classList.add('out');
        el.addEventListener('transitionend', e => { if (e.target === el) done(); });
        setTimeout(done, 1500); // backstop for background tabs
      }, 120);
    })(t0);
  }

  /* ---------- overlay (menu / modal) ---------- */
  function overlay(el, { onOpen, onClose, closeMs = 400 } = {}) {
    let open = false, lastFocus = null;
    const api = {
      get isOpen() { return open; },
      open() {
        if (open) return; open = true; lastFocus = document.activeElement; lock();
        el.classList.remove('closing'); el.classList.add('show');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('open')));
        onOpen && onOpen();
      },
      close(cb) {
        if (!open) return cb && cb(); open = false;
        el.classList.add('closing'); el.classList.remove('open');
        setTimeout(() => {
          el.classList.remove('show', 'closing'); unlock();
          lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
          onClose && onClose(); cb && cb();
        }, closeMs);
      }
    };
    addEventListener('keydown', e => { if (e.key === 'Escape' && open) api.close(); });
    return api;
  }

  /* ---------- scroll-progress count-up: start "top bottom" → end "center center" ---------- */
  function countUp(els, fmt = (v, el) => el.dataset.fmt === 'id' ? v.toLocaleString('id-ID') : String(v)) {
    let last = 0;
    const run = () => {
      const now = performance.now(); if (now - last < 30) return; last = now;
      const vh = innerHeight;
      els.forEach(el => {
        const r = el.getBoundingClientRect(), endTop = vh / 2 - r.height / 2;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh - endTop)));
        el.textContent = fmt(Math.round(p * +el.dataset.count), el);
      });
    };
    onScroll(run); run();
  }

  /* ---------- scroll parallax: progress 0 (top hits bottom) → 1 (bottom hits top) ---------- */
  function parallax(el, from, to, unit = '%', prop = 'translateY') {
    loopInView(el, () => {
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      el.style.transform = `${prop}(${from + (to - from) * p}${unit})`;
    });
  }

  /* ---------- visible asset failures (kimi) ---------- */
  function assetError(url) {
    console.error('[web-baseline] asset failed:', url);
    let b = $('.wb-asset-error');
    if (!b) { b = document.createElement('div'); b.className = 'wb-asset-error'; b.setAttribute('role', 'alert'); document.body.appendChild(b); }
    b.textContent = (b.textContent ? b.textContent + ' · ' : 'Aset gagal dimuat: ') + url;
  }
  function watchImages(root = document) {
    $$('img', root).forEach(img => img.addEventListener('error', () => assetError(img.currentSrc || img.src), { once: true }));
  }

  /* ---------- init ---------- */
  adaptiveGrid(); addEventListener('resize', adaptiveGrid);
  function init({ splits = true } = {}) {
    if (splits) $$('.split').forEach(split);
    $$('[data-hs]').forEach(bindHover);
    $$('.rv, .split').forEach(el => io.observe(el));
    watchImages();
  }

  window.WB = {
    $, $$, reduced, canHover, tier, subscribe, loopInView, spring, bindHover, hoverSpring,
    split, replay, init, setReady, onReady, get ready() { return ready; },
    initScroll, lock, unlock, goTo, onScroll, get lenis() { return lenis; },
    loader, overlay, countUp, parallax, assetError, watchImages
  };
})();
