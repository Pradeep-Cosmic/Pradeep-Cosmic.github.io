/* Shared behaviour for every page: theme and accent, dock, category menu,
   Cmd+K palette, custom cursor, scroll reveal, and page-specific rendering. */
(function () {
  const R = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
  const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const { ART, box, grid, hex, HEXC } = window.PK_ART;
  const D = window.PK_DATA, CATS = D.categories, page = document.body.dataset.page;
  const catBy = k => CATS.find(c => c.k === k);

  /* copyright year follows the visitor's clock, so it rolls over every new year */
  const yr = $('#copyYear'); if (yr) yr.textContent = new Date().getFullYear();

  /* toast */
  const toastEl = $('#toast'); let tt;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 3400) };

  /* theme and accent */
  const ACC = [
    { n: 'Studio Blend', l: '#7C3AED', d: '#A78BFA', o: ['#fff', '#111'], bl: 1 },
    { n: 'Cosmic Cobalt', l: '#2563EB', d: '#3B82F6', o: ['#fff', '#fff'] },
    { n: 'Kinetic Lime', l: '#65A30D', d: '#A3E635', o: ['#111', '#111'] },
    { n: 'Vermilion Spark', l: '#DC2626', d: '#F87171', o: ['#fff', '#111'] },
    { n: 'Amber Volt', l: '#D97706', d: '#FBBF24', o: ['#111', '#111'] },
    { n: 'Electric Violet', l: '#7C3AED', d: '#A78BFA', o: ['#fff', '#111'] },
    { n: 'Monochrome Graphite', l: '#18181B', d: '#F4F4F5', o: ['#fff', '#111'] }];
  $('#dots').innerHTML = ACC.map((a, i) => `<button class="dot${a.bl ? ' bl' : ''}" data-i="${i}" aria-label="${a.n}" style="--l:${a.l};--d:${a.d}"></button>`).join('');
  const theming = () => { if (reduce) return; R.classList.add('theming'); clearTimeout(theming.t); theming.t = setTimeout(() => R.classList.remove('theming'), 700) };
  function setAccent(i, anim) {
    const a = ACC[i] || ACC[0]; if (anim) theming();
    R.classList.toggle('blend', !!a.bl);
    R.style.setProperty('--al', a.l); R.style.setProperty('--ad', a.d); R.style.setProperty('--on-a', `light-dark(${a.o[0]},${a.o[1]})`);
    $$('.dot').forEach(d => d.setAttribute('aria-pressed', d.dataset.i == i)); $('#aname').textContent = a.n;
    store.set('pk-accent2', i); store.set('pk-accent-vars', JSON.stringify([a.l, a.d, a.o[0], a.o[1], a.bl ? 1 : 0]));
  }
  function setMode(m, anim) {
    if (anim) theming();
    if (m === 'system') { R.removeAttribute('data-mode'); R.removeAttribute('data-theme'); R.style.removeProperty('color-scheme') }
    else { R.setAttribute('data-mode', m); R.setAttribute('data-theme', m); R.style.setProperty('color-scheme', m, 'important') }
    $$('#seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); store.set('pk-mode', m);
  }
  setAccent(+(store.get('pk-accent2') || 0)); setMode(store.get('pk-mode') || 'system');
  $('#dots').addEventListener('click', e => { const b = e.target.closest('.dot'); if (b) setAccent(+b.dataset.i, 1) });
  $('#seg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m, 1) });

  /* dock popovers */
  const pop = $('#pop'), setBtn = $('#setBtn'), menu = $('#menu'), workBtn = $('#workBtn');
  menu.innerHTML = CATS.map(c => `<a href="/work/${c.k}/" data-g="${c.g}"><i>${ART[c.a]()}</i>${esc(c.t)}</a>`).join('');
  const closePops = () => { pop.hidden = true; menu.hidden = true; setBtn.setAttribute('aria-expanded', 'false'); workBtn.setAttribute('aria-expanded', 'false') };
  setBtn.addEventListener('click', e => { e.stopPropagation(); const o = pop.hidden; closePops(); pop.hidden = !o; setBtn.setAttribute('aria-expanded', o) });
  workBtn.addEventListener('click', e => { e.stopPropagation(); const o = menu.hidden; closePops(); menu.hidden = !o; workBtn.setAttribute('aria-expanded', o) });
  document.addEventListener('click', e => { if (!pop.contains(e.target) && !menu.contains(e.target)) closePops() });
  const on = document.body.dataset.nav; if (on) $$('.dock .di[data-k]').forEach(d => d.classList.toggle('on', d.dataset.k === on));
  /* dock labels: short words under the icons; the longer names stay as hover tips and screen reader labels */
  const DL = { home: 'Home', case: 'Cases', work: 'Work', about: 'About', contact: 'Contact', search: 'Search', setBtn: 'Theme' };
  $$('#dock .di').forEach(d => {
    const w = DL[d.dataset.k] || (d.hasAttribute('data-k-open') ? DL.search : DL[d.id]); if (!w) return;
    const tip = d.querySelector('.tip'); if (!d.getAttribute('aria-label') && tip) d.setAttribute('aria-label', tip.textContent);
    d.insertAdjacentHTML('beforeend', `<span class="dl" aria-hidden="true">${w}</span>`);
  });
  $('#dock').classList.add('labels');

  /* tall or square artwork (posters, phones, carousels) is framed from the top, so headlines are not cropped */
  const frame = i => { if (i.tagName === 'IMG' && !i.style.objectPosition && i.closest('.card-art,.cs-img') && i.naturalWidth && i.naturalWidth / i.naturalHeight < 1.15) i.style.objectPosition = '50% 0' };
  document.addEventListener('load', e => frame(e.target), true);
  addEventListener('load', () => $$('.card-art>img,.cs-img>img').forEach(i => i.complete && frame(i)));
  /* small helpers for page content */
  const card = p => {
    const c = catBy(p.c) || {};
    const gal = !p.case && !p.c && p.img ? (p.gal || [p.img]) : null;
    const href = p.case || (p.c ? `/work/${p.c}/` : gal ? gal[0] : '#');
    const im = (src, cls) => `<img${cls ? ` class="${cls}"` : ''} src="${src}" alt="${cls ? '' : esc(p.t)}" loading="lazy" decoding="async"${p.pos ? ` style="object-position:${p.pos}"` : ''}>`;
    const alt = gal && gal.length > 1 && gal[1] !== p.img && !gal[1].includes('-cover') ? gal[1] : '';
    const isVid = p.case && p.case.endsWith('.mp4');
    const art = p.img ? im(p.img) + (alt ? im(alt, 'alt') : '') + (gal && gal.length > 1 ? `<span class="count">${gal.length} images</span>` : '') + (p.wip ? '<span class="wip">In development</span>' : '') + (isVid ? '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>' : '') : ART[p.a]();
    return `<a class="card rv"${p.g ? ` data-g="${p.g}"` : ''}${p.grp ? ` data-grp="${esc(p.grp)}"` : ''} href="${href}"${gal ? ` data-gal="${gal.join(' ')}" data-cursor="view"` : ''}><div class="card-art${alt ? ' has-alt' : ''}${isVid ? ' vid' : ''}">${art}</div><div class="card-meta">${c.t ? `<div class="cat">${esc(c.t)}</div>` : ''}<h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div></a>`;
  };

  /* home page */
  if (page === 'home') {
    const plates = [0, 1, 2, 3, 4, 5].map(i => `<i class="pl" style="--i:${i}"></i>`).join('');
    const tileHTML = c => { const n = (c.projects || []).length; return `<a class="tile" href="/work/${c.k}/" data-g="${c.g}"><div class="tile-in">${ART[c.a]()}<div class="cap"><b>${esc(c.t)}</b><span>${esc(c.s)}</span></div><div class="mech" aria-hidden="true">${plates}<div class="bot"><span class="bk">${n ? n + (n > 1 ? ' projects' : ' project') : 'In progress'}</span><b>${esc(c.t)}</b><span>${esc(c.s)}</span><em>Open <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></em></div></div></div></a>` };
    $('#track').innerHTML = CATS.map(tileHTML).join('') + CATS.map(tileHTML).join('');
    $$('#track .tile').slice(CATS.length).forEach(t => { t.setAttribute('aria-hidden', 'true'); t.tabIndex = -1 });
    /* flying cards: the strip glides and banks, steered by the pointer; swipe on touch */
    const drift = $('.drift'), track = $('#track');
    if (drift && track && !reduce) {
      drift.classList.add('fly');
      const BASE = -34;
      let x = 0, v = BASE, target = BASE, half = 1, last = 0, over = false, onTile = false, drag = null, moved = 0, pfx = 0, pfy = 0, fRaf = 0, bank = '', live = true, running = false;
      const measure = () => { half = (track.scrollWidth + 22) / 2 };
      const tins = $$('#track .tile-in'), faces = (k, val) => tins.forEach(t => t.style.setProperty(k, val));
      measure(); addEventListener('resize', measure);
      drift.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return;
        const r = drift.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width * 2 - 1, fy = (e.clientY - r.top) / r.height * 2 - 1;
        over = true; target = -fx * 300; pfx = fx; pfy = fy;
        if (!fRaf) fRaf = requestAnimationFrame(() => { fRaf = 0; faces('--fx', pfx.toFixed(2)); faces('--fy', pfy.toFixed(2)) });
      });
      drift.addEventListener('pointerleave', () => { over = false; target = BASE; pfx = pfy = 0; faces('--fx', 0); faces('--fy', 0) });
      track.addEventListener('pointerover', e => { onTile = !!e.target.closest('.tile') });
      track.addEventListener('pointerout', e => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('.tile')) onTile = false });
      drift.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; drag = { x: e.clientX, t: performance.now() }; moved = 0 });
      addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, now = performance.now(); x += dx; moved += Math.abs(dx); v = dx / Math.max(1, now - drag.t) * 1000; drag = { x: e.clientX, t: now } }, { passive: true });
      addEventListener('pointerup', () => { if (drag) { drag = null; target = BASE } });
      addEventListener('pointercancel', () => { drag = null; target = BASE });
      track.addEventListener('click', e => { if (moved > 8) { e.preventDefault(); moved = 0 } }, true);
      const tick = now => {
        const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
        if (!drag) { const goal = onTile ? target * .06 : target; v += (goal - v) * Math.min(1, dt * 3.2); x += v * dt }
        if (x <= -half) x += half; if (x > 0) x -= half;
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
        /* --bank restyles every tile, so only touch it when it really changes */
        const b = (Math.round(Math.max(-1, Math.min(1, v / 300)) * 50) / 50).toFixed(2);
        if (b !== bank) { bank = b; faces('--bank', b) }
        if (live && !document.hidden) requestAnimationFrame(tick); else { running = false; last = 0 }
      };
      const start = () => { if (!running && live && !document.hidden) { running = true; requestAnimationFrame(tick) } };
      /* rest the strip while it is scrolled out of view or the tab is hidden */
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { live = es[0].isIntersecting; drift.classList.toggle('off', !live); start() }).observe(drift);
      document.addEventListener('visibilitychange', start);
      start();
    }
    $('#marq').innerHTML = [0, 1].map(() => CATS.map(c => `<span>${esc(c.t)}</span>`).join('')).join('');
    $('#grid').innerHTML = D.featured.map(card).join('');
    /* Try it: every game, one tap away */
    const gb = $('#games');
    if (gb && D.games) gb.innerHTML = D.games.map(g => `<a class="gcard rv" href="${g.href}" data-cursor="open" style="--g1:${g.c[0]};--g2:${g.c[1]}"><span class="g-ico" aria-hidden="true"><svg viewBox="0 0 24 24">${g.ic}</svg></span><span class="g-meta"><span class="cat">${esc(g.k)}</span><b>${esc(g.t)}</b><span class="g-d">${esc(g.d)}</span><span class="g-play">Play <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span></span></a>`).join('');
    const TI = window.PK_TOOL_ICONS || {};
    const badge = t => { const i = TI[t]; if (!i) return `<span>${esc(t)}</span>`;
      const g = i.p ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i.p}"/></svg>` : `<b aria-hidden="true"${i.m.length > 2 ? ' class="sm"' : ''}>${esc(i.m)}</b>`;
      return `<span class="ti" role="img" tabindex="0" aria-label="${esc(t)}" data-n="${esc(t)}" style="--bc:${i.c}">${g}${i.b ? `<em aria-hidden="true">${esc(i.b)}</em>` : ''}</span>` };
    $('#tools').innerHTML = D.tools.map(g => `<div class="tgroup"><h4>${esc(g.g)}</h4><div>${g.items.map(badge).join('')}</div></div>`).join('');
    const roles = ['Brand identity', 'Visual design', 'UI/UX design', 'Game design', 'Packaging']; let ri = 0; const roleEl = $('#role');
    setInterval(() => { ri = (ri + 1) % roles.length; roleEl.textContent = roles[ri]; if (!reduce) roleEl.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.16,1,.3,1)' }) }, 2600);
    const foot = $('.foot'); foot.addEventListener('click', e => { if (!e.target.closest('a')) foot.querySelector('.btn').click() });
  }

  /* category page */
  if (page === 'category') {
    const c = catBy(document.body.dataset.cat);
    $('#catArt').dataset.g = c.g; $('#catArt').innerHTML = c.cover ? `<img src="${c.cover}" alt="${esc(c.t)} work" decoding="async" fetchpriority="high">` : ART[c.a]();
    $('#grid').innerHTML = c.projects.length ? c.projects.map(p => card(Object.assign({ c: '' }, p))).join('')
      : (() => { const plan = { software: ['Product tools', 'Dashboards', 'Browser utilities'], video: ['Studio Blend opener loop', '92° Coffee product film', 'PulseLeaf smartwatch launch', 'Dogsee Chew pack shot', 'Hellios logo reveal'], game: ['Game UI and HUD concepts', 'Character sheets', 'World and level mood boards'], '3d': ['Product renders', 'Packaging in 3D', 'Icon and object collages'] }[c.k] || [];
          return `<div class="empty"><div class="empty-orb" aria-hidden="true"></div><p class="kick">In the studio</p><h3>New ${esc(c.t.toLowerCase())} work is on its way</h3><p>Here's what's being made right now.</p>${plan.length ? `<ul>${plan.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<a class="btn" href="/work/brand/">See brand work meanwhile →</a></div>` })();
    if (!c.projects.length) $('#grid').style.display = 'block';
    const grps = [...new Set(c.projects.map(p => p.grp).filter(Boolean))];
    if (grps.length > 1) {
      const bar = document.createElement('div'); bar.className = 'fchips'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Filter work');
      bar.innerHTML = ['All', ...grps].map((g, i) => `<button type="button" data-f="${esc(g)}" aria-pressed="${i === 0}">${esc(g)}</button>`).join('');
      $('#grid').before(bar);
      bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = b.dataset.f;
        bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
        $$('#grid .card').forEach(cd => { cd.hidden = f !== 'All' && cd.dataset.grp !== f; if (!cd.hidden) cd.classList.add('in') }) });
    }
    $('#others').innerHTML = CATS.map(o => `<a href="/work/${o.k}/"${o.k === c.k ? ' aria-current="page"' : ''}>${esc(o.t)}</a>`).join('');
  }

  /* case study page */
  if (page === 'case') {
    const PM = '/img/case/paramantra/';
    $('#caseArt').innerHTML = `<picture><source media="(max-width:700px)" srcset="${PM}hero-m.webp"><img src="${PM}hero.webp" alt="Paramantra social banners: Est. 2008, ONE CRM engine, and CRM that sees people" decoding="async" fetchpriority="high"></picture>`;
    const pic = (id, src, alt) => { const el = $(id); if (el) el.innerHTML = `<img src="${src}" alt="${alt}" loading="lazy" decoding="async">` };
    pic('#a1', PM + 'stationery.webp', 'Paramantra stationery: letterheads, business cards and envelopes');
    pic('#a2', PM + 'business-areas.webp', 'Hexagons mapping Paramantra business areas to customer journeys');
    pic('#a3', PM + 'typography.webp', 'Paramantra typography: Metropolis type specimen');
    const pg = [['welcome-kit', 'Employee welcome kit'], ['letterhead', 'Letterhead'], ['web-devices', 'Social pages on desktop and mobile'], ['banners', 'Social banners'], ['social-phone', 'Instagram profile and posts'], ['app-grid', 'App and social grid'], ['laptop', 'Website hero'], ['social-posts', 'Social post series'], ['stationery-yellow', 'Stationery in a function colour'], ['lumen-band', 'Lumen Band: a colour per business function'], ['iconography', 'Iconography'], ['photography', 'Photography style'], ['trusted-globally', 'Trusted globally'], ['logo', 'The mark']];
    const all = pg.map(([f]) => PM + f + '.webp').join(' ');
    $('#pmGal').innerHTML = pg.map(([f, t], i) => `<a class="pm-t rv" href="${PM + f}.webp" data-gal="${all}" data-cursor="view" style="--i:${i % 3}"><img src="${PM + f}.webp" alt="${esc(t)}" loading="lazy" decoding="async"><h3>${esc(t)}</h3></a>`).join('');
    $('#band9').innerHTML = ['#7C3AED', '#EC4899', '#F97316', '#FBBF24', '#84CC16', '#14B8A6', '#06B6D4', '#2563EB', '#6366F1'].map(c => `<i style="background:${c}"></i>`).join('');
    $('#baBefore').innerHTML = `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-400" width="1600" height="400" fill="var(--tile)"/><g fill="none" stroke="var(--mute)" stroke-opacity=".4"><circle cx="400" cy="200" r="150"/><circle cx="400" cy="200" r="110"/><path d="M-400 200H1200M400 0V400"/></g>${hex(400, 200, 120, 1)}</svg>`;
    $('#baAfter').innerHTML = `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-400" width="1600" height="400" fill="var(--surface)"/>${hex(400, 200, 120).replace(/var\(--tile\)/g, 'var(--surface)')}</svg>`;
    $('#baRange').addEventListener('input', e => $('#ba').style.setProperty('--p', e.target.value + '%'));
  }

  /* count-up metrics on case study pages */
  if (!reduce) $$('.metrics .big').forEach(b => { const n = +b.dataset.n, sfx = b.dataset.s || ''; let t0 = null; const step = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1100); b.textContent = Math.round(n * (1 - (1 - k) ** 3)) + sfx; if (k < 1) requestAnimationFrame(step) }; requestAnimationFrame(step) });

  /* gallery viewer for project cards */
  const lb = document.createElement('div'); lb.className = 'lb'; lb.hidden = true; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Project images');
  lb.innerHTML = '<button class="lb-x" type="button" aria-label="Close">×</button><div class="lb-in"><header><h3></h3><p></p></header><div class="lb-g"></div></div>'; document.body.appendChild(lb);
  let lbFrom = null;
  const closeLb = () => { lb.classList.remove('open'); setTimeout(() => { lb.hidden = true; lb.querySelector('.lb-g').innerHTML = '' }, reduce ? 0 : 280); document.body.style.overflow = ''; lbFrom?.focus() };
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-x')) closeLb() });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb() });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-gal]'); if (!a) return; e.preventDefault(); lbFrom = a;
    const t = a.querySelector('h3')?.textContent || '', imgs = a.dataset.gal.split(' ');
    lb.querySelector('h3').textContent = t; lb.querySelector('header p').textContent = a.querySelector('.card-meta p')?.textContent || '';
    lb.querySelector('.lb-g').innerHTML = imgs.map((src, i) => `<figure style="--i:${i}"><img src="${src}" alt="${esc(t)}, image ${i + 1} of ${imgs.length}" decoding="async"${i ? ' loading="lazy"' : ''}></figure>`).join('');
    lb.hidden = false; lb.scrollTop = 0; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => lb.classList.add('open'))); lb.querySelector('.lb-x').focus();
  });

  /* how I work: one stage, five steps */
  const proc = $('#proc');
  if (proc) {
    const steps = $$('.pr-step'), frames = $$('.pr-frame');
    /* the pencil sketch draws itself each time it is shown (static image if motion is reduced) */
    let skSvg = null;
    const sketch = box => {
      if (reduce || !box) return;
      const play = () => { if (!box.querySelector('svg')) { box.insertAdjacentHTML('beforeend', skSvg); box.querySelector('img').src = '/img/process/sketch-paper.webp' } box.classList.remove('sk-on'); void box.offsetWidth; box.classList.add('sk-on') };
      if (skSvg) return play();
      const paper = new Image(); paper.src = '/img/process/sketch-paper.webp';
      fetch('/img/process/sketch.svg').then(r => r.ok ? r.text() : Promise.reject()).then(t => (paper.decode ? paper.decode().catch(() => {}) : 0).then(() => { skSvg = t; play() })).catch(() => {});
    };
    const show = i => { steps.forEach((s, k) => { const on = k === i; s.classList.toggle('on', on); s.firstElementChild.setAttribute('aria-pressed', on); frames[k].classList.toggle('on', on) }); if (frames[i].querySelector('.sk-box') && getComputedStyle(proc.querySelector('.pr-stage')).display !== 'none') sketch(frames[i].querySelector('.sk-box')) };
    const inl = proc.querySelector('.pr-inline .sk-box');
    if (inl && 'IntersectionObserver' in window) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting && getComputedStyle(inl.parentNode).display !== 'none') { sketch(inl); o.disconnect() } }), { threshold: .4 }).observe(inl);
    steps.forEach((s, i) => { const b = s.firstElementChild; b.addEventListener('click', () => show(i)); b.addEventListener('focus', () => show(i)); if (fine) b.addEventListener('pointerenter', () => show(i)) });
  }

  /* scroll progress and reveal */
  const prog = $('#prog'), rootEl = document.documentElement;
  const aura = document.createElement('div'); aura.className = 'aura'; aura.setAttribute('aria-hidden', 'true'); aura.innerHTML = '<i></i><i></i><i></i><i></i>'; document.body.prepend(aura);
  let spRaf = 0; const setSp = () => { spRaf = 0; const h = rootEl.scrollHeight - innerHeight, v = h > 0 ? (scrollY / h).toFixed(4) : 0; prog.style.setProperty('--sp', v); aura.style.setProperty('--sp', v) };
  addEventListener('scroll', () => { if (!spRaf) spRaf = requestAnimationFrame(setSp) }, { passive: true }); setSp();
  $$('.sec-head,.traj>div:first-child,.tl li,.proc,.pr-more,.row,.foot,.ba,.next,.tools,.others,.sig,.swatch').forEach(el => el.classList.add('rv'));
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach((el, i) => { if (el.classList.contains('card')) el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el) });
    setTimeout(() => $$('.rv').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in') }), 1200);
  } else $$('.rv').forEach(el => el.classList.add('in'));

  /* pointer effects */
  if (fine && !reduce) {
    const hero = $('.hero');
    let hRaf = 0, hx = 0, hy = 0;
    /* the hero glow only shows outside the blend theme; update it at most once a frame */
    if (hero) hero.addEventListener('pointermove', e => { if (R.classList.contains('blend')) return; const r = hero.getBoundingClientRect(); hx = e.clientX - r.left; hy = e.clientY - r.top; if (!hRaf) hRaf = requestAnimationFrame(() => { hRaf = 0; hero.style.setProperty('--mx', hx + 'px'); hero.style.setProperty('--my', hy + 'px') }) });
    $$('.card').forEach(c => { c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; c.style.setProperty('--ry', ((x - .5) * 6).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-(y - .5) * 5).toFixed(2) + 'deg'); c.style.setProperty('--gx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--gy', (y * 100).toFixed(1) + '%') }); c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') }) });
    $$('.tile').forEach(t => { const tin = t.firstElementChild; t.addEventListener('pointermove', e => { const b = t.getBoundingClientRect(); tin.style.setProperty('--ry', (((e.clientX - b.left) / b.width - .5) * 22).toFixed(2) + 'deg'); tin.style.setProperty('--rx', (-((e.clientY - b.top) / b.height - .5) * 18).toFixed(2) + 'deg') }); t.addEventListener('pointerleave', () => { tin.style.setProperty('--rx', '0deg'); tin.style.setProperty('--ry', '0deg') }) });
    const dock = $('#dock'), dis = $$('#dock .di');
    dock.addEventListener('pointermove', e => dis.forEach(el => { const r = el.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)); el.style.transform = `scale(${(1 + .32 * Math.max(0, 1 - d / 110)).toFixed(3)})` }));
    dock.addEventListener('pointerleave', () => dis.forEach(el => el.style.transform = ''));
    $$('.mag').forEach(m => { m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)` }); m.addEventListener('pointerleave', () => m.style.transform = '') });

    const cur = $('#cur'), trail = $('#trail'); let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y, tx = x, ty = y; R.classList.add('curs');
    let curRaf = 0;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY; cur.classList.add('on'); trail.style.opacity = .7; if (!curRaf) curRaf = requestAnimationFrame(loop);
      const t = e.target.closest('[data-cursor],.card,.tile,.pop.menu a,.others a,.dock,.kbtn,.btn,.ghost,.mail,.back,.next,.crumbs a,input,button');
      let c = 'dot';
      if (t) { if (t.matches('.card')) c = 'view'; else if (t.matches('.tile,.pop.menu a,.next,.others a')) c = 'open'; else if (t.matches('[data-cursor]')) c = t.dataset.cursor === 'ring' ? 'dot' : t.dataset.cursor; else if (t.matches('a,button,.btn,.kbtn,.ghost,.mail,.back,.crumbs a,.dock')) c = 'hand'; }
      if (e.target.closest('.foot') && !e.target.closest('a')) c = 'hi';
      if (e.target.closest('.ba')) c = 'drag';
      cur.dataset.c = c;
    });
    document.addEventListener('pointerleave', () => { cur.classList.remove('on'); trail.style.opacity = 0 });
    /* follow the pointer, then sleep once the cursor and trail have caught up */
    const loop = () => { cx += (x - cx) * .28; cy += (y - cy) * .28; tx += (x - tx) * .1; ty += (y - ty) * .1; cur.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`; trail.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px)`; curRaf = Math.abs(x - tx) + Math.abs(y - ty) > .3 ? requestAnimationFrame(loop) : 0 };
  }

  /* Cmd+K palette */
  const K = $('#cmdk'), kIn = $('#kIn'), kList = $('#kList'); let sel = 0, shown = [];
  const go = u => location.href = u;
  const CMDS = [
    { l: 'Home', h: 'Page', r: () => go('/') },
    { l: 'Paramantra brand system', h: 'Case study', r: () => go('/case-studies/paramantra/') },
    { l: '92° Coffee packaging', h: 'Case study', r: () => go('/case-studies/92-coffee/') },
    { l: 'Link messaging app', h: 'Case study', r: () => go('/case-studies/link/') },
    { l: 'OG Online Game landing page', h: 'Case study', r: () => go('/case-studies/og-online-game/') },
    { l: 'Pepper AI Native carousel', h: 'Case study', r: () => go('/case-studies/pepper/') },
    ...CATS.map(c => ({ l: c.t, h: 'Category', r: () => go(`/work/${c.k}/`) })),
    { l: 'About me', h: 'Page', r: () => go('/#about') },
    { l: 'Contact', h: 'Page', r: () => go('/#contact') },
    ...['system', 'light', 'dark'].map(m => ({ l: 'Theme: ' + m[0].toUpperCase() + m.slice(1), h: 'Appearance', r: () => setMode(m, 1) })),
    ...ACC.map((a, i) => ({ l: 'Accent: ' + a.n, h: 'Appearance', r: () => setAccent(i, 1) })),
    { l: 'Copy email address', h: 'Contact', r: () => { try { navigator.clipboard.writeText(D.email).then(() => toast('Email copied'), () => toast(D.email)) } catch (e) { toast(D.email) } } }];
  function renderK() {
    const q = kIn.value.trim().toLowerCase(); shown = CMDS.filter(c => (c.l + ' ' + c.h).toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, shown.length - 1));
    kList.innerHTML = shown.length ? shown.map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === sel}">${esc(c.l)}<span>${c.h}</span></li>`).join('') : '<li>No matches</li>';
  }
  function openK() { closePops(); K.hidden = false; kIn.value = ''; sel = 0; renderK(); kIn.focus() }
  function closeK() { K.hidden = true }
  function runK(i) { const c = shown[i]; if (!c) return; closeK(); c.r() }
  $$('[data-k-open]').forEach(b => b.addEventListener('click', openK));
  kIn.addEventListener('input', () => { sel = 0; renderK() });
  kList.addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) runK(+li.dataset.i) });
  K.addEventListener('click', e => { if (e.target === K) closeK() });
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); K.hidden ? openK() : closeK(); return }
    if (e.key === 'Escape') { closeK(); closePops() }
    if (K.hidden) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, shown.length); renderK() }
    if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(1, shown.length); renderK() }
    if (e.key === 'Enter') { e.preventDefault(); runK(sel) }
  });
})();
