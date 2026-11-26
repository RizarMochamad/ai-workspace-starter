/* Template L1 — render window.SITE ke markup, lalu sambungkan perilaku dari WB (core/engine.js). */
(() => {
  'use strict';
  const S = window.SITE, { $, $$ } = WB;
  const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), S);
  const icon = id => `<svg class="i"><use href="#i-${id}"/></svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- meta & text binding ---------- */
  document.documentElement.lang = S.lang || 'id';
  if (S.title) document.title = S.title;
  if (S.description) $('meta[name="description"]').content = S.description;
  $$('[data-bind]').forEach(el => { const v = get(el.dataset.bind); if (v != null) el.textContent = v; });
  /* brand.logo = { d, transform?, evenodd? } replaces the LogoMark path (viewBox 0 0 48 48) */
  if (S.brand.logo) {
    const p = $('#i-logo path'); p.setAttribute('d', S.brand.logo.d);
    if (S.brand.logo.transform) p.setAttribute('transform', S.brand.logo.transform);
    if (S.brand.logo.evenodd) p.setAttribute('fill-rule', 'evenodd');
  }

  /* drop sections whose data is missing */
  const drop = (key, sel) => { if (!S[key]) { const el = $(sel); el && el.remove(); } };
  drop('works', '#works'); drop('services', '#services'); drop('stats', '#numbers'); drop('about', '#about'); drop('band', '#bandSec');
  if (!S.clock) $('#clockChip').remove();

  /* ---------- hero ---------- */
  const H = S.hero;
  $('#heroTitle').innerHTML = H.lines.map(esc).join('<br>');
  const note = $('#heroNote');
  if (H.note) { $('.stars', note).innerHTML = icon('star').repeat(H.note.stars || 0); $('.txt', note).textContent = H.note.text; } else note.remove();
  $('#heroCta2').dataset.go = H.ctaSecondary.target;
  if (H.baseImage) { const img = $('#heroImg'); img.src = H.baseImage; img.alt = H.baseAlt || ''; img.hidden = false; }
  if (H.list && H.list.length) $('#heroList ul').innerHTML = H.list.map(n => `<li><span class="hs" data-hs="y:0:-2|o:.7:1" data-hc="320,20">${icon('dot')}${esc(n)}</span></li>`).join('');
  else $('#heroList').remove();
  const st = $$('#heroStatus span'); (H.status || []).forEach((t, i) => st[i] && (st[i].textContent = t));
  if (st[2] && H.status && H.status[2]) st[2].insertAdjacentHTML('beforeend', ' <span aria-hidden="true">↓</span>');

  /* ---------- nav ---------- */
  $('#mainnav').innerHTML = S.nav.map((n, i) => `<li><button data-go="${n.target}" ${i ? '' : 'aria-current="page"'}><span class="hs" data-hs="y:0:-2|o:.8:1" data-hc="320,22" data-ht="button">${esc(n.label)}${n.caret ? '<span class="caret" aria-hidden="true">▾</span>' : ''}</span></button></li>`).join('');
  $('#nmlist').innerHTML = S.nav.map((n, i) => `<li><button data-go="${n.target}" data-menu style="transition-delay:${i * 45 + 80}ms"><span class="n">0${i + 1}</span><span class="l">${esc(n.label)}</span></button></li>`).join('');
  $('[data-modal-from-menu]').textContent = (S.footer && S.footer.ctaButton || 'Kontak') + ' →';

  /* ---------- about ---------- */
  if (S.about) {
    $('#aboutStatement').innerHTML = `${esc(S.about.statement)}<span class="mute">${esc(S.about.statementMuted || '')}</span>`;
    $('#socials').innerHTML = (S.about.socials || []).map(s => `<a href="${esc(s.href)}" class="${s.accent ? 'acc' : ''}" aria-label="${esc(s.label)}"><span class="hs" data-hs="s:1:1.18" data-hc="320,16" data-ht="a">${icon(s.icon || 'dot')}</span></a>`).join('');
    $('#aboutCta').dataset.go = S.about.cta.target;
  }
  if (S.band) {
    const [a, b, c] = S.band;
    const tile = (cls, inner, label) => `<li class="rv" style="--y:28px;--d:${tile.i++ * 120}ms"><div class="hs ${cls}" data-hs="s:1:1.03" data-hc="300,18" ${label ? `aria-label="${label}"` : ''}>${inner}</div></li>`; tile.i = 0;
    $('#band').innerHTML = tile('v-light', esc(a)) + tile('v-accent', esc(b)) + tile('v-dark', icon('arrow'), 'menuju') + tile('v-ghost', esc(c));
  }

  /* ---------- works / services / stats ---------- */
  if (S.works) $('#cards').innerHTML = S.works.items.map((c, i) => `
    <li class="rv soft" style="--y:48px;--d:${i * 90}ms"><a href="#" data-modal aria-label="${esc(c.name)}">
      <article class="card" data-hs="y:0:-8|s:1:1.012" data-hc="260,22" ${c.glow ? `style="--g:${c.glow}"` : ''}>
        <div class="glow"></div>
        <div class="meta"><span>${esc(c.cat)}${c.meta ? ' — ' + esc(c.meta) : ''}</span><span class="cbadge" data-hs="r:0:45|s:1:1.08" data-hc="280,18" data-ht=".card">${icon('upright')}</span></div>
        <div class="mark" aria-hidden="true">${icon('logo')}</div>
        <div class="bottom"><h3>${esc(c.name)}</h3><p>${esc(c.desc)}</p><div class="tags">${(c.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
      </article></a></li>`).join('');
  if (S.services) $('#rows').innerHTML = S.services.items.map(([t, d], i) => `
    <li class="rv" style="--y:24px;--d:${i * 80}ms"><a href="#" data-modal aria-label="${esc(t)}"><div class="rowi" data-row>
      <span class="idx">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(d)}</p>
      <span class="rb" data-hs="x:0:5" data-hc="300,18" data-ht=".rowi">${icon('upright')}</span></div></a></li>`).join('');
  if (S.stats) $('#stats').innerHTML = S.stats.items.map((s, i) => `
    <li class="rv" style="--y:20px;--d:${i * 90}ms"><div class="num tab" data-count="${s.v}" ${s.fmt ? `data-fmt="${s.fmt}"` : ''}>0</div><p class="lab">${esc(s.label)}</p></li>`).join('');

  /* ---------- footer ---------- */
  const lnk = l => `<li><a class="alink" href="${l.href ? esc(l.href) : '#' + l.target}" ${l.target ? `data-go="${l.target}"` : ''}><span class="hs" data-hs="x:0:4|o:.65:1" data-hc="320,22">${esc(l.label)}</span></a></li>`;
  $('#fcols').insertAdjacentHTML('beforeend', S.footer.cols.map(c => `<div class="fcol"><h4>${esc(c.title)}</h4><ul>${c.links.map(lnk).join('')}</ul></div>`).join(''));
  $('#legalLinks').innerHTML = (S.footer.legalLinks || []).map(l => `<a class="alink" href="${esc(l.href)}"><span class="hs" data-hs="x:0:3|o:.7:1" data-hc="320,22">${esc(l.label)}</span></a>`).join('');

  /* ---------- modal fields ---------- */
  const M = S.modal;
  $('#fields').innerHTML = M.fields.map(f => `<label><span>${esc(f.label)}</span>${f.type === 'textarea'
    ? `<textarea name="${f.name}" rows="4" required placeholder="${esc(f.placeholder || '')}"></textarea>`
    : `<input name="${f.name}" type="${f.type}" required placeholder="${esc(f.placeholder || '')}">`}</label>`).join('');
  $('#sendLbl').textContent = M.submit;

  /* ---------- pill arrows hover (triggered by the button root) ---------- */
  $$('.pill').forEach(p => {
    const hs = $('.hs', p); Object.assign(hs.dataset, { hs: 's:1:1.04', hc: '320,18', ht: '.pill' });
    const b = $('.badge svg', p);
    if (b) Object.assign(b.dataset, { hs: b.innerHTML.includes('upright') ? 'x:0:2|y:0:-2' : 'x:0:3', hc: '320,18', ht: '.pill' });
  });

  /* ---------- engine ---------- */
  WB.initScroll();
  WB.init();
  $$('[data-row]').forEach(row => WB.hoverSpring(row, [240, 26], p => {
    row.style.background = `color-mix(in srgb, var(--surface) ${p * 100}%, transparent)`;
    row.style.paddingLeft = (1.5 + .5 * p) + 'rem'; row.style.paddingRight = (1.5 - .25 * p) + 'rem';
  }));
  const heroImg = $('#heroImg');
  const heroReady = H.baseImage ? (heroImg.decode ? heroImg.decode().catch(() => {}) : Promise.resolve()) : null;
  WB.loader($('#loader'), { waitFor: heroReady });
  WB.onReady(() => $('#header').classList.add('in'));
  if (H.baseImage && H.revealImage) WB.effects.liquidReveal($('#liquid'), { revealSrc: H.revealImage });
  WB.countUp($$('[data-count]'));

  /* ---------- clock ---------- */
  if (S.clock) {
    const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    const tick = () => {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: S.clock.tz, hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric', year: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
      const time = `${p.hour}.${p.minute}${S.clock.suffix ? ' ' + S.clock.suffix : ''}`;
      $$('[data-clock="time"]').forEach(e => e.textContent = time);
      $$('[data-clock="date"]').forEach(e => e.textContent = `${p.day} ${BULAN[p.month - 1]} ${p.year}`);
      $('#nmClock').textContent = `${S.clock.label} — ${time}`;
    };
    tick(); setInterval(tick, 1000);
  }

  /* ---------- hero card carousel ---------- */
  if (H.cards && H.cards.length) {
    let hi = 0; const slot = $('#hcSlot');
    $('#hcDots').innerHTML = H.cards.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
    const item = it => { const d = document.createElement('div'); d.className = 'item'; d.innerHTML = `<p class="cap">${esc(it.caption)}</p><p class="ttl">${esc(it.title)}</p>`; return d; };
    slot.appendChild(item(H.cards[0]));
    const step = dir => {
      const n = H.cards.length; hi = (hi + dir + n) % n;
      const old = slot.lastElementChild, nw = item(H.cards[hi]);
      nw.style.opacity = 0; nw.style.transform = `translateY(${14 * dir}px)`; slot.appendChild(nw);
      requestAnimationFrame(() => requestAnimationFrame(() => { nw.style.opacity = 1; nw.style.transform = 'none'; old.style.opacity = 0; old.style.transform = `translateY(${-14 * dir}px)`; }));
      setTimeout(() => old.remove(), 500);
      $$('#hcDots i').forEach((d, i) => d.classList.toggle('on', i === hi));
    };
    $('#hcRow').addEventListener('click', () => step(1));
    $('#hcRow').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(1); } });
    $('#hcNext').addEventListener('click', e => { e.stopPropagation(); step(1); });
    $('#hcPrev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
  } else $('#hcard').remove();

  /* ---------- overlays ---------- */
  const menu = WB.overlay($('#navmenu'), { closeMs: 380, onOpen: () => $('#menuClose').focus() });
  const panel = $('#mpanel'), form = $('#reqForm');
  const modal = WB.overlay($('#modal'), {
    onOpen: () => setTimeout(() => { const f = $('input,textarea', form); f && f.focus({ preventScroll: true }); }, 250),
    onClose: () => setTimeout(() => { form.reset(); panel.classList.remove('done'); $('#sendLbl').textContent = M.submit; }, 300)
  });
  $('#menuOpen').addEventListener('click', menu.open);
  $('#menuClose').addEventListener('click', () => menu.close());
  $('[data-modal-from-menu]').addEventListener('click', () => menu.close(modal.open));
  $('#modal').addEventListener('click', () => modal.close());
  panel.addEventListener('click', e => e.stopPropagation());
  $('#mClose').addEventListener('click', () => modal.close());
  $('#sClose').addEventListener('click', () => modal.close());
  form.addEventListener('submit', e => {
    e.preventDefault();
    $('#sendLbl').textContent = M.sending;
    if (M.action && M.action.startsWith('https://wa.me/')) {
      const text = M.fields.map(f => `${f.label}: ${form.elements[f.name].value}`).join('\n');
      window.open(`${M.action}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    setTimeout(() => panel.classList.add('done'), 700);  // stub: no network call
  });

  /* ---------- routing ---------- */
  const go = id => id === 'contact' ? modal.open() : WB.goTo(id);
  document.addEventListener('click', e => {
    if (e.target.closest('[data-modal]')) { e.preventDefault(); return modal.open(); }
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); g.hasAttribute('data-menu') ? menu.close(() => go(g.dataset.go)) : go(g.dataset.go); }
  });
})();
