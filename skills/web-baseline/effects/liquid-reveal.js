/* effect: liquid-reveal (L1).
   Cursor paints a soft brush trail of `revealSrc` over the always-visible base <img>.
   Usage: WB.effects.liquidReveal(containerEl, { revealSrc: 'assets/hero/after.jpg' })
   container must hold: <img> (base, object-fit:cover) + <canvas aria-hidden> (both absolute inset:0). */
(() => {
  const DEFAULTS = { brushRadius: 143, decay: .016, fadeFrames: 120, idleRamp: .004, maxFade: .5, step: .3, maxPoints: 60 };
  function liquidReveal(box, opts) {
    const o = Object.assign({}, DEFAULTS, opts);
    const t = window.WB ? WB.tier() : { reduced: false, coarse: false };
    if (t.reduced || t.coarse) return null;           // static base image only
    const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
    const img = new Image(); img.decoding = 'async'; img.src = o.revealSrc;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const cover = document.createElement('canvas'), cctx = cover.getContext('2d');
    const brush = document.createElement('canvas'), bctx = brush.getContext('2d');
    let W = 0, H = 0, radius = o.brushRadius * dpr, diam = Math.ceil(radius * 2);
    let points = [], last = null, idle = o.fadeFrames + 1, loaded = false, running = false;

    function measure() {
      const r = box.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr)); H = Math.max(1, Math.round(r.height * dpr));
      canvas.width = cover.width = W; canvas.height = cover.height = H;
      radius = o.brushRadius * dpr; diam = Math.ceil(radius * 2); brush.width = brush.height = diam;
      if (loaded) {
        const s = Math.max(W / img.naturalWidth, H / img.naturalHeight), dw = img.naturalWidth * s, dh = img.naturalHeight * s;
        cctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
      }
    }
    img.onload = () => { loaded = true; measure(); };
    img.onerror = () => window.WB && WB.assetError(o.revealSrc);
    new ResizeObserver(measure).observe(box);

    function stamp(x, y) {
      const c = diam / 2;
      bctx.globalCompositeOperation = 'source-over'; bctx.clearRect(0, 0, diam, diam);
      const g = bctx.createRadialGradient(c, c, 0, c, c, c);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.55, 'rgba(255,255,255,.82)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      bctx.fillStyle = g; bctx.fillRect(0, 0, diam, diam);
      bctx.globalCompositeOperation = 'source-in';
      bctx.drawImage(cover, x - c, y - c, diam, diam, 0, 0, diam, diam);
      ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(brush, x - c, y - c);
    }
    function tick() {
      const drawing = points.length > 0;
      if (drawing) idle = 0; else if (++idle > o.fadeFrames) { running = false; return; }
      const fade = drawing ? o.decay : Math.min(o.decay + idle * o.idleRamp, o.maxFade);
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, W, H);
      if (drawing) { points.forEach(p => stamp(p.x, p.y)); points = []; }
      if (idle === o.fadeFrames) ctx.clearRect(0, 0, W, H);
      requestAnimationFrame(tick);
    }
    addEventListener('pointermove', e => {
      if (!loaded) return;
      const r = canvas.getBoundingClientRect(), x = (e.clientX - r.left) * dpr, y = (e.clientY - r.top) * dpr;
      if (x < -radius || y < -radius || x > W + radius || y > H + radius) { last = null; return; }
      if (last) {
        const dx = x - last.x, dy = y - last.y, n = Math.min(Math.ceil(Math.hypot(dx, dy) / Math.max(radius * o.step, 1)), o.maxPoints);
        for (let i = 1; i <= n; i++) points.push({ x: last.x + dx * i / n, y: last.y + dy * i / n });
      } else points.push({ x, y });
      last = { x, y };
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    return { measure };
  }
  window.WB = window.WB || {}; WB.effects = WB.effects || {}; WB.effects.liquidReveal = liquidReveal;
})();
