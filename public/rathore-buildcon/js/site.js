/* Rathore Buildcon demo. Everything that moves lives here; without it the page is a normal still page. */
(() => {
const D = document, R = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (v, a, b) => clamp((v - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const fx = R.classList.contains('fx') && !!window.gsap, tall = matchMedia('(max-aspect-ratio: 70/100)'), fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!fx) R.classList.remove('fx', 'intro');
let lenis, vh = R.clientHeight, sweep;

/* which phone layout fits, read from the height with the address bar showing */
const small0 = $('.foot'), fit = () => { const h = small0.offsetHeight, a = R.clientWidth / h; for (const [c, on] of [['t3', a < .556], ['lo', a < .7 && h < 621]]) R.classList.toggle(c, on); };
fit(); addEventListener('resize', fit);

/* menu, links inside the page, header and bottom bar */
const sheet = $('#sheet'), head = $('#head'), bar = $('.bar');
$('.mn').onclick = () => sheet.showModal();
$('button', sheet).onclick = () => sheet.close();
const jump = id => {
  const el = $(id), r = el.getBoundingClientRect(), y = id === '#top' ? 0 : r.top + scrollY + (fx && id === '#contact' ? r.height - vh : 0);   // the last scene opens at night, where the buttons are
  lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' });
};
D.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); if (sheet.open) sheet.close();
  const id = a.getAttribute('href'); fx && D.startViewTransition ? D.startViewTransition(() => jump(id)) : jump(id);
  history.replaceState(null, '', id);
});
let last = 0;
const layers = $$('main>section,.sv,.scene');
const chrome = y => {
  if (Math.abs(y - last) < 4 && y > 4) return;
  const away = y > last && y > 90; head.classList.toggle('away', away); if (y > 90) head.classList.add('solid'); else if (y < 40) head.classList.remove('solid'); last = y;
  /* phones: over a full-screen scene the band would cut the top of the picture or the title, so only the menu button comes back there */
  if (!away) head.classList.toggle('mini', fx && tall.matches && head.classList.contains('solid') && (layers.filter(s => { const r = s.getBoundingClientRect(); return r.top < 60 && r.bottom > 60; }).pop() || D.body).matches('#top,.sv,.scene,#process'));   // the last one is on top
};

/* design and site: drag anywhere on the picture, or use the arrow keys */
const cmp = $('.cmp'), range = $('input', cmp), tags = $$('span', cmp), setX = v => { cmp.style.setProperty('--x', v + '%'); range.value = v; const w = cmp.offsetWidth; tags.forEach((t, i) => t.style.opacity = (i ? 100 - v : v) * w / 100 > t.offsetWidth + 40 ? 1 : 0); };
let held = false; range.style.pointerEvents = 'none';
range.oninput = () => { sweep?.kill(); setX(range.value); };
const slide = e => { const r = cmp.getBoundingClientRect(); setX(span(e.clientX, r.left, r.right) * 100); };
cmp.addEventListener('pointerdown', e => { sweep?.kill(); held = true; cmp.setPointerCapture(e.pointerId); slide(e); });
cmp.addEventListener('pointermove', e => held && slide(e));
for (const k of ['pointerup', 'pointercancel']) cmp.addEventListener(k, () => held = false);
cmp.addEventListener('dragstart', e => e.preventDefault());

if (!fx) {   // animations off or Data Saver on: a still page, and the bottom bar steps aside while the same buttons are on screen
  R.classList.add('calm'); addEventListener('scroll', () => chrome(scrollY), { passive: true });
  const rows = $$('.cta'), seen = rows.map(() => false), io = new IntersectionObserver(l => { for (const e of l) seen[rows.indexOf(e.target)] = e.isIntersecting; bar.classList.toggle('off', seen.includes(true)); });
  rows.forEach(c => io.observe(c)); return;
}

/* ---------- text helpers ---------- */
const letters = h => {   // one span per letter; screen readers still get the whole sentence
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  return $$('span', h).map(line => {
    const t = line.textContent; line.setAttribute('aria-hidden', 'true'); line.textContent = '';
    for (const ch of t) { if (ch === ' ') { line.append(' '); continue; } const c = D.createElement('span'); c.className = 'c'; c.textContent = ch; line.append(c); }
    return line;
  });
};
const words = el => {
  const w = D.createTreeWalker(el, 4), n = []; while (w.nextNode()) n.push(w.currentNode);
  for (const t of n) t.replaceWith(...t.data.split(/(\s+)/).filter(Boolean).map(s => { if (!/\S/.test(s)) return ' '; const c = D.createElement('span'); c.className = 'c'; c.textContent = s; return c; }));
  return $$('.c, img', el);
};

/* pictures come right behind the first frames of the walk-in film, the nearest ones ahead first, so a quick scroll on a phone connection does not meet empty frames */
let left, lanes = 0;
const fill = most => {   // most = how many at once
  left = left || $$('main img').filter(i => i.loading === 'lazy' && i.getClientRects().length);
  const next = () => {
    if (!left.length) return; const [i] = left.splice(Math.max(0, left.findIndex(i => i.getBoundingClientRect().bottom > 0)), 1); if (i.complete && i.naturalWidth) return next();
    for (const e of ['load', 'error']) i.addEventListener(e, next, { once: true }); i.loading = 'eager';
  };
  while (lanes < most) { lanes++; next(); }
};

/* ---------- film player: frames arrive in one file, coarse ones first, and only the ones near the current spot stay decoded ---------- */
const reel = (url, n, max) => {
  const raw = [], bmp = new Map(), busy = new Set(); let want = 0, dir = 1, began = false, awake = true, rd;
  const next = () => {
    for (let d = 0; d < 9; d++) for (const i of d ? [want + d * dir, want - d * dir] : [want]) if ((d < 4 || (i - want) * dir > 0) && raw[i] && !bmp.has(i) && !busy.has(i)) return i;
    for (let i = Math.max(0, Math.ceil((want - 32) / 8) * 8); i < Math.min(n, want + 40); i += 8) if (raw[i] && !bmp.has(i) && !busy.has(i)) return i;
    return -1;
  };
  const drop = i => { const o = bmp.get(i); bmp.delete(i); o.f.close(); o.m?.close(); };
  const pump = () => {
    while (awake && busy.size < 3) {
      const i = next(); if (i < 0) return; busy.add(i);
      Promise.all(raw[i].map(b => b && createImageBitmap(b))).then(([f, m]) => {
        bmp.set(i, { f, m }); me.fresh = true;
        if (bmp.size > max) for (const j of [...bmp.keys()].filter(j => j % 8 || Math.abs(j - want) > 40).sort((a, b) => Math.abs(b - want) - Math.abs(a - want))) { if (bmp.size <= max) break; drop(j); }
      }, () => { raw[i] = null; }).finally(() => { busy.delete(i); pump(); });
    }
  };
  const me = {
    n, fresh: false,
    async load() {
      if (began) return; began = true;
      try {
        rd = (await fetch(url, { priority: 'low' })).body.getReader(); let got = new Uint8Array(0), all, list, len = 0, off = 0, k = 0;
        for (;;) {
          const { done, value } = await rd.read(); if (done) break;
          if (all) { all.set(value, len); len += value.length; } else {
            const t = new Uint8Array(got.length + value.length); t.set(got); t.set(value, got.length); got = t; if (got.length < 4) continue;
            const hl = new DataView(got.buffer).getUint32(0, true); if (got.length < 4 + hl) continue;
            list = JSON.parse(new TextDecoder().decode(got.subarray(4, 4 + hl))); off = 4 + hl;
            all = new Uint8Array(list.reduce((s, f) => s + f[1] + f[2], off)); all.set(got); len = got.length;
          }
          while (k < list.length && len >= off + list[k][1] + list[k][2]) {
            const [i, a, b] = list[k++], cut = (s, l) => new Blob([all.subarray(s, s + l)], { type: 'image/webp' });
            raw[i] = [cut(off, a), b ? cut(off + a, b) : null]; off += a + b;
          }
          if (k > n / 8) fill(k < n / 4 ? 1 : 4); pump();
        }
        if (!list || k < list.length) began = false;   // stopped halfway: it starts again on the next visit
      } catch { began = false; fill(4); }   // connection dropped: the still picture stays, and the next visit to the section tries again
    },
    seek(x) { const i = clamp(Math.round(x), 0, n - 1); if (i !== want) { dir = i > want ? 1 : -1; want = i; } awake = true; pump(); },
    near(x) { const c = Math.round(x); for (let d = 0; d < n; d++) { if (bmp.has(c + d)) return bmp.get(c + d); if (bmp.has(c - d)) return bmp.get(c - d); } return null; },
    at: i => bmp.get(i),
    rest() { awake = false; rd?.cancel().catch(() => 0); for (const i of [...bmp.keys()]) drop(i); }
  };
  return me;
};

/* ---------- one loop for everything tied to the scroll ---------- */
const parts = [], part = (el, run, leave) => parts.push({ el, run, leave, live: false });
gsap.ticker.lagSmoothing(0);
gsap.ticker.add((t, ms) => {
  lenis?.raf(t * 1000); vh = R.clientHeight;
  const dt = Math.min(ms, 64) / 1000, rects = parts.map(p => p.el.getBoundingClientRect());
  parts.forEach((p, i) => { const r = rects[i], live = r.bottom > -vh * 1.2 && r.top < vh * 2.2; if (live) p.run(r, dt); else if (p.live) p.leave?.(); p.live = live; });
  chrome(scrollY);
});
const follow = (cur, to, dt, rate = 11) => Math.abs(to - cur) < .0004 || Math.abs(to - cur) > .6 ? to : cur + (to - cur) * (1 - Math.exp(-rate * dt));
const pic = src => { const o = {}; o.p = fetch(src).then(r => r.blob()).then(b => createImageBitmap(b)).then(b => o.b = b).catch(() => 0); return o; };   // decoded away from the main thread, so the scroll does not stop for it
const small = k => k === 'p' && innerWidth * devicePixelRatio <= 720 ? '-s' : '';   // the same file the page itself picked
const box = (el, of) => { const a = el.getBoundingClientRect(), b = of.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
const put = (c, im, r) => c.drawImage(im, r.x, r.y, r.w, r.h);

const vars = new WeakMap(), setVar = (el, k, v) => { if (vars.get(el) !== v) { vars.set(el, v); el.style.setProperty(k, v); } };   // rewriting the same value would restyle everything inside, on every frame

/* letters climb out from behind the haveli */
const rise = (h, lines, g, o = {}) => {
  const p = box(h, h.parentElement), low = tall.matches ? .8 : .905; h.style.clipPath = `inset(-60vh -100vw ${p.y + p.h - g.y - g.h * low}px -100vw)`;
  return lines.map((l, i) => { const b = box(l, h.parentElement), y = g.y + g.h * (tall.matches ? .6 : .83) - b.y; return gsap.fromTo($$('.c', l), { y }, { y: 0, duration: 1.5, ease: 'expo.out', stagger: .024, delay: i * .16, ...o }); });
};

/* ---------- 1. the haveli gets built, then you walk in ---------- */
{
  const top = $('#top'), pin = $('.pin', top), still = $('.still', top), cut = $('.cut', top), back = $('.back', top), front = $('.front', top), b = back.getContext('2d', { alpha: false }), f = front.getContext('2d');
  const h1 = $('h1'), lines = letters(h1), foot = $('.foot', top), spot = $('.spot', top), capBox = $('.caps', top), state = $('.state', top), say = words($('h2', state)), video = $('video', top);
  const caps = $$('p', capBox).map(p => [p, ...p.dataset.at.split(',').map(Number)]);
  const DOOR = [[0, .73], [6, .68], [12, .6], [19, .54], [27, .51], [34, .5]];   // where the door stands in the wide film, frame by frame
  let film, kind, W, HL, HS, g, q, cur = 0, drawn = '', stillImg, cutImg, court, opened = false, said = -1, was = 0, idle = 0;

  const size = () => {
    const k = tall.matches ? 'p' : 'w', w = pin.clientWidth, h = pin.clientHeight; if (w === W && h === HL && k === kind) return;
    W = w; HL = h; HS = foot.offsetHeight; g = box(still, pin); q = Math.min(devicePixelRatio || 1, k === 'p' ? 2 : 1.5, 1800 / W); drawn = '';
    for (const c of [back, front]) { c.width = Math.round(W * q); c.height = Math.round(HL * q); }
    if (k !== kind) { film?.rest(); kind = k; film = reel(`f/walk-${k}.bin`, 100, 24); stillImg = pic(`img/${k === 'p' ? 't-p1' : 'h-w1'}${small(k)}.webp`); cutImg = pic(`img/hero-${k}-cut.webp`); court = null; if (opened) film.load(); }
  };

  const draw = (x, dy) => {
    const P = kind === 'p', at = Math.floor(x), fr = film.at(at) || film.near(x), mix = fr === film.at(at) ? x - at : 0, nx = mix > .02 && film.at(at + 1), a = 1 - span(x, .15, 1.8), melt = (c, r) => { if (nx) { c.globalAlpha = mix; put(c, nx.f, r); c.globalAlpha = 1; } }; let r;
    if (P) {   // the tall picture first, then the film grows until it fills the screen
      const s = Math.max(W / 9, HL / 16), k = ease(span(x, 0, 18)); r = { x: lerp(g.x, (W - 9 * s) / 2, k), y: lerp(g.y + g.h * .17273 + dy, (HL - 16 * s) * (1 - ease(span(x, 72, 96))), k), w: lerp(g.w, 9 * s, k), h: lerp(g.h * .82727, 16 * s, k) };
    } else {
      const s = Math.max(W / 16, HL / 9), w = 16 * s, h = 9 * s; let i = DOOR.findIndex(d => d[0] >= x); if (i < 0) i = DOOR.length - 1;
      const c = i ? lerp(DOOR[i - 1][1], DOOR[i][1], span(x, DOOR[i - 1][0], DOOR[i][0])) : .73; r = { x: clamp(W / 2 - c * w, W - w, 0), y: (HL - h) * lerp(.85, .4, ease(x / 99)), w, h };
    }
    const full = P ? { x: r.x, y: r.y - r.h * .20879, w: r.w, h: r.h * 1.20879 } : r, near = full;
    let m = full;
    if (!fr) { const z = 1 + 1.7 * ease(span(x, 0, 60)), ox = full.x + full.w * (P ? .535 : .741), oy = full.y + full.h * .86; m = { x: ox - (ox - full.x) * z, y: oy - (oy - full.y) * z, w: full.w * z, h: full.h * z }; }   // film not here yet: move towards the door on the still picture
    b.setTransform(q, 0, 0, q, 0, 0); f.setTransform(q, 0, 0, q, 0, 0); f.clearRect(0, 0, W, HL); b.globalAlpha = 1;
    if (fr) { put(b, fr.f, r); melt(b, r); } else if (stillImg.b) put(b, stillImg.b, m);
    if (fr && P && r.y > -r.h * .2) {   // more sky above the film
      const e = r.y + r.h * .2, s = b.createLinearGradient(0, Math.min(full.y, 0), 0, e), at = clamp((r.y - Math.min(full.y, 0)) / (e - Math.min(full.y, 0))); s.addColorStop(0, '#103f88'); s.addColorStop(at, '#164c99'); s.addColorStop(1, 'rgba(26,82,160,0)');
      b.globalAlpha = 1 - ease(span(x, 12, 18)); b.fillStyle = s; b.fillRect(0, 0, W, e); b.globalAlpha = 1;
    }
    if (fr && a > 0 && stillImg.b) { b.globalAlpha = a; put(b, stillImg.b, near); b.globalAlpha = 1; }
    const low = m.y + m.h, s0 = stillImg.b; if (P && low < HL && s0) b.drawImage(s0, 0, s0.height - 2, s0.width, 2, m.x, low - 1, m.w, HL - low + 1);   // the ground runs on below the picture while the address bar slides away
    const c = P ? [.4, .44] : [.15, .8194], cr = { x: m.x, y: m.y + m.h * c[0], w: m.w, h: m.h * c[1] };
    if (fr?.m) { put(f, fr.m, r); f.globalCompositeOperation = 'source-in'; put(f, fr.f, r); f.globalCompositeOperation = 'source-atop'; melt(f, r); f.globalCompositeOperation = 'source-over'; if (a > 0 && cutImg.b) { f.globalAlpha = a; put(f, cutImg.b, cr); f.globalAlpha = 1; } }
    else if (!fr && cutImg.b && x < 40) put(f, cutImg.b, cr);
    if (x > 60 && !court) court = pic(`img/court-${kind}.webp`);
    const e = span(x, 97.9, 98.9); if (e > 0 && court?.b) { b.globalAlpha = e; put(b, court.b, r); b.globalAlpha = 1; }
  };

  part(top, (r, dt) => {
    size(); if (opened) film.load(); const len = r.height - 2 * HL - vh * (kind === 'p' ? .15 : .5), goal = opened ? span(-r.top, 0, len) : 0; idle = goal === was ? idle + dt : 0; was = goal; cur = follow(cur, idle > .15 ? Math.round(goal * 99) / 99 : goal, dt, fine ? 11 : 8); const x = cur * 99, dy = Math.min(Math.max(0, -r.top), HL - HS); film.seek(x);
    const on = x > .15, key = `${x.toFixed(2)}|${on ? dy | 0 : 0}`; if (key === drawn && !film.fresh) return; drawn = key; film.fresh = false;
    back.style.visibility = front.style.visibility = on ? 'visible' : 'hidden'; still.style.visibility = cut.style.visibility = on ? 'hidden' : 'visible'; if (on) draw(x, dy);
    const E = kind === 'p' ? 29 : 34, o = 1 - span(x, .3, 5), hide = (el, v) => { el.style.opacity = v; el.style.visibility = v ? 'visible' : 'hidden'; };
    if (opened) { hide(h1, 1 - span(x, E - 8, E)); h1.style.transform = on ? `translate3d(${kind === 'p' ? 0 : -x * .03}vw,${-x * .12}vh,0)` : ''; hide(foot, o); hide(spot, o); }
    let dim = 0; for (const [p, i, j] of caps) { const v = Math.min(span(x, i, i + 4), 1 - span(x, j - 4, j)); p.style.opacity = v; p.style.transform = `translate3d(0,${(1 - span(x, i, i + 5)) * 26}px,0)`; if (getComputedStyle(p).display !== 'none') dim = Math.max(dim, v); }
    if (kind === 'w') dim = Math.max(dim, span(x, 86, 93)); setVar(capBox, '--dim', dim.toFixed(3));
    const k = Math.ceil(span(x, 89, 98) * say.length); if (k !== said) { said = k; state.classList.toggle('on', k > 0); say.forEach((w, i) => w.classList.toggle('on', i < k)); }
    bar.classList.toggle('off', x < 6);
  }, () => { film.rest(); fill(4); bar.classList.remove('off'); });

  /* opening */
  const open = still => {   // still = no show, just the finished haveli
    if (opened) return; opened = true; R.classList.add('landed'); size(); R.classList.remove('intro'); video.pause(); video.removeAttribute('src'); video.load(); gsap.killTweensOf('.brand span');
    if (!still) { rise(h1, lines, g); gsap.delayedCall(2.2, () => h1.style.clipPath = ''); }
    film.load(); flock();
  };
  const start = async () => {
    size(); if (scrollY > 10 || location.hash.length > 1) return open(true);
    for (const k of ['wheel', 'touchmove', 'keydown']) addEventListener(k, () => open(true), { once: true, passive: true });
    addEventListener('scroll', () => scrollY > 6 && open(true), { passive: true });
    const first = performance.getEntriesByType('navigation')[0]?.responseStart || 0, late = new Promise(ok => setTimeout(ok, 2800, false));
    await Promise.race([late, Promise.all([$('.plot img', top).decode().catch(() => 0), stillImg.p, cutImg.p])]); if (opened) return;
    if (performance.now() - first > 2600) return open();   // pictures first: a phone or line this slow would wait too long for the film, so show the finished haveli
    const ready = new Promise(ok => { video.oncanplaythrough = () => ok(true); video.onsuspend = () => video.readyState < 4 && !opened && video.play().then(() => ok(true), () => ok(false)); });   // iPhones stop loading until the film is asked to play
    video.preload = 'auto'; video.src = `f/build-${kind}.mp4`; video.load();
    if (!await Promise.race([ready, late])) return open();
    try { await video.play(); } catch { return open(); }
    video.classList.add('go'); video.onended = () => open();
    gsap.delayedCall(.75, () => {   // the name leaves the sky and becomes the logo
      if (opened) return; const to = $$('.logo b span', head), from = $$('.brand span'), fs = e => parseFloat(getComputedStyle(e).fontSize);
      from.forEach((s, i) => { const a = s.getBoundingClientRect(), z = to[i].getBoundingClientRect(), n = fs(to[i]); gsap.to(s, { x: z.left - a.left, y: z.top - a.top + (z.height - a.height / fs(s) * n) / 2, scale: n / fs(s), duration: 1.15, delay: i * .07, ease: 'power3.inOut', onComplete: () => i && R.classList.add('landed') }); });
    });
  };
  D.fonts.load('80px Show').then(start, start);

  $('.door').onclick = () => {   // tap the door and the page walks in by itself
    const o = { v: scrollY }, t = gsap.to(o, { v: top.offsetTop + top.offsetHeight - 2 * HL - vh * .1, duration: 9, ease: 'sine.inOut', onUpdate: () => lenis ? lenis.scrollTo(o.v, { immediate: true, force: true }) : scrollTo(0, o.v) });
    setTimeout(() => { for (const k of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(k, () => t.kill(), { once: true, passive: true }); }, 60);
  };

  /* a small flock crosses the sky behind the letters */
  const sky = $('.birds', top), c = sky.getContext('2d'), flock = () => {
    const N = 5, z = tall.matches ? 1.45 : 1.9, kin = Array.from({ length: N }, (_, i) => ({ dx: -Math.abs(i - 2) * 26 * z - (i % 3) * 9, dy: (i - 2) * 15 * z + (i % 2) * 8, s: (4.6 + (i * 37 % 10) / 5) * z, f: 8 + (i * 13 % 7) / 2, p: i * 1.7 })); let t0 = 0, was = false;
    gsap.ticker.add(t => {
      if (cur > .04 || scrollY > vh) { if (was) c.clearRect(0, 0, sky.width, sky.height); was = false; t0 = 0; return; }
      if (!t0) t0 = t + 1.2; const u = (t - t0) % 17 / 10; if (sky.width !== back.width || sky.height !== back.height) { sky.width = back.width; sky.height = back.height; }
      c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, HL); was = true; if (u < 0 || u > 1) return;
      const X = lerp(-40, W + 260 * z, u), Y = g.y + g.h * (tall.matches ? lerp(.545, .5, u) : lerp(.79, .5, u)); c.fillStyle = 'rgba(255,255,255,.92)';
      for (const k of kin) {
        const w = Math.sin(t * k.f + k.p), x = X + k.dx + Math.sin(t * .9 + k.p) * 5, y = Y + k.dy + Math.cos(t * .7 + k.p) * 4, s = k.s, h = -w * s * .95;
        c.beginPath(); c.moveTo(x + s * .9, y); c.quadraticCurveTo(x + s * .2, y - s * .22, x - s * .1, y - s * .1); c.lineTo(x - s * .55, y + h - s * .1); c.lineTo(x - s * .45, y + s * .12); c.lineTo(x - s * 1.1, y + s * .18); c.lineTo(x - s * .3, y + s * .26); c.lineTo(x + s * .15, y + h * .8 + s * .1); c.lineTo(x + s * .35, y + s * .16); c.closePath(); c.fill();
      }
    });
  };
  if (fine) pin.addEventListener('pointermove', e => { if (cur < .01 && opened) gsap.to(lines, { x: (e.clientX / W - .5) * -14, y: (e.clientY / HL - .5) * -8, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); });
}

/* ---------- 2. facts light up word by word ---------- */
{
  const p = $('.facts'), bits = words(p); let k = -1;
  part($('#about'), () => { const r = p.getBoundingClientRect(), n = Math.round(span(vh * .86 - r.top, 0, r.height + vh * .3) * bits.length); if (n !== k) { k = n; bits.forEach((b, i) => b.classList.toggle('on', i < n)); } });
}

/* ---------- 3. services: all six names stay in view, the picture wipes to the next one ---------- */
{
  const sv = $('.sv'), im = $$('.pics figure', sv), li = $$('li', sv), list = $('ul', sv); let now = -1;
  part(sv, r => {
    if (now < 0) im.forEach(m => $('img', m).loading = 'eager');   // all six are ready before the list arrives
    const i = Math.min(5, Math.floor(span(-r.top, 0, r.height - vh) * 6)); if (i === now) return;
    list.style.setProperty('--i', i); li.forEach((l, n) => l.classList.toggle('on', n === i)); im.forEach((m, n) => { m.classList.toggle('was', n === now); m.classList.toggle('on', n === i); }); now = i;
  });
  li.forEach((l, i) => l.onclick = () => { const r = sv.getBoundingClientRect(), y = r.top + scrollY + (r.height - vh) * (i + .5) / 6; lenis ? lenis.scrollTo(y, { duration: .8 }) : scrollTo({ top: y, behavior: 'smooth' }); });
}

/* ---------- 4. projects: each name climbs up behind its haveli ---------- */
{
  const sec = $('#projects'), sc = $$('.scene'), intro = $('.pi', sec);
  part(sec, r => { const h = sc[0].offsetHeight, step = h + parseFloat(getComputedStyle(sc[0]).marginBottom); sc.forEach((s, i) => setVar(s, '--e', ease(span(vh - (r.top + intro.offsetHeight + i * step), vh * .4, vh * 1.12)).toFixed(4))); });
}

/* ---------- 5. the slider shows itself once ---------- */
new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); const v = { x: 50 }; sweep = gsap.timeline().to(v, { x: 92, duration: 1.2, ease: 'power2.inOut' }).to(v, { x: 10, duration: 1.9, ease: 'power2.inOut' }).to(v, { x: 50, duration: 1.2, ease: 'power3.out' }).eventCallback('onUpdate', () => setX(v.x)); }, { threshold: .7 }).observe(cmp);

/* ---------- 6. plot, drawing, colour, brick, haveli ---------- */
{
  const sec = $('#process'), pin = $('.pin', sec), cv = $('canvas', sec), li = $$('li', sec), txt = [$('.ph', sec), ...li.map(l => $('div', l))], pics = li.map(l => $('img', l)), gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false });
  let tex = [], map, kind, u, cur = 0, drawn = '', at = -1, word = [], none, written = '', reach = 1;
  if (gl) {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D a,b,m,p,n;uniform float k,t,g;uniform vec4 c;
float on(float h,float k){return smoothstep(h-.022,h+.022,k*1.044-.022);}
void main(){vec2 u=v*c.xy+c.zw,z=vec2(v.x,(1.-v.y)*g);u.y=1.-u.y;float h=texture2D(m,u).r,s=on(h,k),i=step(z.y,1.);
vec4 N=texture2D(n,z)*i,P=mix(texture2D(p,z)*i,N,on(h,t));vec3 x=texture2D(a,u).rgb*(1.-P.a)+P.rgb,y=texture2D(b,u).rgb*(1.-N.a)+N.rgb;float e=s*(1.-s)*4.;gl_FragColor=vec4(mix(mix(x,y,s),vec3(1.,.72,.2),e*.8),1.);}`));
    gl.linkProgram(pr); gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    if (gl.getProgramParameter(pr, gl.LINK_STATUS)) { u = Object.fromEntries(['a', 'b', 'm', 'p', 'n', 'k', 't', 'g', 'c'].map(n => [n, gl.getUniformLocation(pr, n)])); ['a', 'b', 'm', 'p', 'n'].forEach((n, i) => gl.uniform1i(u[n], i)); }
    cv.addEventListener('webglcontextlost', () => { u = null; sec.classList.remove('gl'); });   // a phone may drop the drawing: the plain pictures take over
  }
  const hold = (i, f) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, t); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, f === gl.RGBA); gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, i); t.ar = i.width / i.height; drawn = ''; return t; };
  const up = async src => { const i = await createImageBitmap(await (await fetch(src)).blob()), t = hold(i, gl.RGB); i.close(); return t; };
  /* phones: the words are drawn into the picture where the page has laid them out, so they burn away and come back with it and no step is left without text */
  let todo = [], turn = 0;   // one text every third frame, so scrolling never waits for them
  const write = (h, q) => {
    for (const t of word) gl.deleteTexture(t); const H = Math.ceil(Math.max(...txt.map(t => t.getBoundingClientRect().bottom)) - pin.getBoundingClientRect().top), c = D.createElement('canvas'), x = c.getContext('2d'), r = D.createRange(); reach = h / H; word = [];
    todo = txt.map((el, n) => () => {
      const o = pin.getBoundingClientRect(), w = D.createTreeWalker(el, 4); c.width = cv.width; c.height = Math.round(H * q); x.scale(q, q);
      while (w.nextNode()) {
        const n = w.currentNode, s = getComputedStyle(n.parentElement); x.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; x.fillStyle = s.color; if ('letterSpacing' in x) x.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing; const base = x.measureText('H').fontBoundingBoxAscent;
        for (const m of n.data.matchAll(/\S+/g)) { r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const b = r.getBoundingClientRect(); x.fillText(m[0], b.left - o.left, b.top - o.top + base, b.width); }
      }
      word[n] = hold(c, gl.RGBA);
    });
  };
  D.fonts.ready.then(() => written = drawn = '');
  const load = async k => {
    kind = k; sec.classList.remove('gl'); const old = [...tex, map]; tex = []; map = null; for (const t of old) t && gl.deleteTexture(t);
    const src = k === 'p' ? ['t-p0', 't-p2', 't-p2b', 't-p3', 't-p1'] : ['w-w0', 'w-w2', 'w-w2b', 'w-w3', 'w-w1'], mm = await up(`f/map-${k}.jpg`); if (kind !== k) return; map = mm;
    for (let i = 0; i < 5; i++) { const t = await up(`img/${src[i]}${small(k)}.webp`).catch(() => null); if (kind !== k) return; tex[i] = t; }
  };
  part(sec, (r, dt) => {
    const w = pin.clientWidth, h = pin.clientHeight, q = Math.min(devicePixelRatio || 1, 2, 1800 / w), k = tall.matches ? 'p' : 'w'; if (u && k !== kind) load(k);
    cur = follow(cur, span(-r.top, 0, r.height - 2 * h), dt, 9); const T = cur * 5.25, v = clamp(T - 1, 0, 4), i = Math.min(3, Math.floor(v)), f = v - i, s = ease(span(f, .12, .96)), first = T < 1, wave = first ? ease(span(T, .3, .95)) : 0; let step = -1;
    if (u && map && tex[i]) {
      if (todo.length && !(++turn % 3)) todo.shift()();
      const key = `${i}|${s.toFixed(4)}|${wave.toFixed(4)}|${w}|${h}`; if (key !== drawn) {
        if (!drawn) sec.classList.add('gl'); drawn = key; if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); gl.viewport(0, 0, cv.width, cv.height); }
        const at = `${k}|${w}|${h}|${q}`; if (at !== written) { written = at; none ||= hold(D.createElement('canvas'), gl.RGBA); if (k === 'p') write(h, q); else { word.forEach(t => gl.deleteTexture(t)); word = []; todo = []; } }
        const ca = w / h, ia = tex[i].ar, fw = Math.min(1, ca / ia), z = k === 'w' && ca < 1.1 ? .8 : 1, c = ca > ia ? [1, ia / ca, 0, k === 'p' ? clamp((1.613 * w - h) * ia / w, 0, .05) : 0] : [fw * z, z, k === 'p' ? (1 - fw) / 2 : clamp(.79 - fw * z / 2, 0, 1 - fw * z), 0];
        [tex[i], tex[i + 1] || tex[i], map, word[first ? 0 : i + 1] || none, word[first ? 1 : i + 2] || none].forEach((t, n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1f(u.k, tex[i + 1] ? s : 0); gl.uniform1f(u.t, wave); gl.uniform1f(u.g, reach); gl.uniform4f(u.c, ...c); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    } else pics.forEach((p, n) => p.style.opacity = n === i + 1 ? s : n <= i ? 1 : 0);
    if (!(k === 'p' && word.length && sec.classList.contains('gl'))) step = T < .55 ? 0 : first ? 1 : f > .4 && f < .64 ? -1 : 1 + i + (f >= .64 ? 1 : 0);   // wide screens: no words while the burning edge crosses their place
    if (step !== at) { at = step; txt.forEach((t, n) => t.classList.toggle('on', n === step)); }
  });
}

/* ---------- 7. pictures turn around the words ---------- */
{
  const sec = $('#instagram'), ring = $('.ring', sec), ul = $('ul', ring), li = $$('li', ul); let spin = 0, v = 0, x0 = null, moved = 0, size = '', goal = null, tilt = -20; const ang = [];
  const lay = () => {
    const wide = innerWidth >= 900, h = Math.round(clamp(Math.min(innerWidth * .36, vh * .24), 96, 220)), key = h + '|' + wide; if (key === size) return; size = key; tilt = wide ? -20 : -26; sec.style.setProperty('--ph', h + 'px'); sec.style.setProperty('--rh', wide ? 3.9 : 3.5);
    const w = li.map(l => { const i = $('img', l); return h * i.getAttribute('width') / i.getAttribute('height'); }), gap = h * (wide ? .62 : .2), sum = w.reduce((a, b) => a + b, 0) + gap * li.length, rad = sum / 6.2832; let c = 0;
    li.forEach((l, i) => { ang[i] = (c + w[i] / 2) / sum * 360; c += w[i] + gap; l.style.transform = `translate(-50%,-50%) rotateY(${ang[i]}deg) translateZ(${rad}px)`; });
  };
  part(sec, (r, dt) => { lay(); if (r.bottom < 0 || r.top > vh) return; if (goal !== null) spin += (goal - spin) * Math.min(1, dt * 5); else { if (x0 === null) { spin += (v - 13) * dt; v *= Math.exp(-2.2 * dt); } } ul.style.transform = `rotateX(${tilt}deg) rotateY(${spin}deg)`; li.forEach((l, i) => setVar(l, '--o', (.68 + .4 * Math.cos((ang[i] + spin) * .0174533)).toFixed(2))); });
  ring.addEventListener('pointerdown', e => { x0 = e.clientX; moved = 0; goal = null; });
  addEventListener('pointermove', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = e.clientX; moved += Math.abs(d); spin += d * .28; v = clamp(d * 16, -260, 260); });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => x0 = null);
  ring.addEventListener('click', e => { if (moved > 8) e.preventDefault(); }, true); ring.addEventListener('dragstart', e => e.preventDefault());
  ul.addEventListener('focusin', e => { const i = li.indexOf(e.target.closest('li')); if (e.target.matches(':focus-visible')) goal = -ang[i]; }); ul.addEventListener('focusout', () => goal = null);
}

/* ---------- 8. the sun goes down, the lamps come on ---------- */
{
  const sec = $('#contact'), pin = $('.pin', sec), still = $('.still', sec), back = $('.back', sec), front = $('.front', sec), b = back.getContext('2d', { alpha: false }), f = front.getContext('2d'), h = $('h2', sec), lines = letters(h), foot = $('.foot', sec);
  let film, kind, mask, W, H, g, q, cur = 0, drawn = '', up = null, lit = null; gsap.set(foot, { autoAlpha: 0 });
  const size = () => {
    const k = tall.matches ? 'p' : 'w', w = pin.clientWidth, hh = pin.clientHeight; if (w === W && hh === H && k === kind) return; W = w; H = hh; g = box(still, pin); q = Math.min(devicePixelRatio || 1, k === 'p' ? 2 : 1.5, 1800 / W); drawn = '';
    for (const c of [back, front]) { c.width = Math.round(W * q); c.height = Math.round(H * q); } if (k !== kind) { film?.rest(); kind = k; film = reel(`f/night-${k}.bin`, 26, 26); mask = pic(`f/night-${k}-mask.webp`); }
  };
  const veil = D.createElement('canvas'), vc = veil.getContext('2d'); veil.width = 4; veil.height = 64; vc.imageSmoothingQuality = 'high';
  const haze = (im, r, h, a) => {   // tall phones: more sky above the film, in the film's own colours, melting into it
    const s = vc.createLinearGradient(0, 0, 0, 64); s.addColorStop(r.y / h, '#000'); s.addColorStop(1, 'rgba(0,0,0,0)'); vc.globalCompositeOperation = 'copy'; vc.drawImage(im, 0, 0, im.width, im.height * .016, 0, 0, 4, 64);
    vc.globalCompositeOperation = 'destination-in'; vc.fillStyle = s; vc.fillRect(0, 0, 4, 64); b.globalAlpha = a; b.drawImage(veil, r.x, 0, r.w, h); b.globalAlpha = 1;
  };
  part(sec, (r, dt) => {
    size(); film.load(); cur = follow(cur, span(-r.top, 0, (r.height - H) * .82), dt, 9); const x = cur * 25, i = Math.floor(x), P = kind === 'p'; film.seek(x);
    const A = film.near(i), B = film.at(Math.min(25, i + 1)), key = x.toFixed(2); if (A && (key !== drawn || film.fresh)) {
      drawn = key; film.fresh = false; const bar = Math.max(0, H - g.y - g.h), rr = P ? { x: g.x, y: g.y + g.h * .17273 + bar, w: g.w, h: g.h * .82727 } : g;
      const lay = c => { put(c, A.f, rr); if (B && film.at(i)) { c.globalAlpha = x - i; put(c, B.f, rr); c.globalAlpha = 1; } };
      b.setTransform(q, 0, 0, q, 0, 0); f.setTransform(q, 0, 0, q, 0, 0); f.clearRect(0, 0, W, H); lay(b);
      if (P && rr.y > 0) { const e = rr.y + rr.h * .2; haze(A.f, rr, e, 1); if (B && film.at(i)) haze(B.f, rr, e, x - i); const s = b.createLinearGradient(0, 0, 0, e); s.addColorStop(0, 'rgba(7,18,48,.35)'); s.addColorStop(1, 'rgba(7,18,48,0)'); b.fillStyle = s; b.fillRect(0, 0, W, e); }
      if (P) { const d = (.3 * Math.sin(Math.PI * span(x, .5, 14.5))).toFixed(3), y = rr.y + rr.h * .37, e = rr.y + rr.h * .66, s = b.createLinearGradient(0, 0, 0, e); s.addColorStop(0, `rgba(52,18,58,${d})`); s.addColorStop(y / e, `rgba(52,18,58,${d})`); s.addColorStop(1, 'rgba(52,18,58,0)'); b.fillStyle = s; b.fillRect(0, 0, W, e); }   // the sky deepens behind the white words while the sunset is brightest
      if (mask.b) { lay(f); f.globalCompositeOperation = 'destination-in'; put(f, mask.b, rr); f.globalCompositeOperation = 'source-over'; }
      back.style.visibility = front.style.visibility = 'visible';
    } else if (!A) back.style.visibility = front.style.visibility = 'hidden';
    const night = cur > .56, on = P ? r.top < vh * (up ? 1 : .45) : night;   // phones: the words are there from the start, so the sky is never empty
    if (on !== up) { up = on; gsap.killTweensOf($$('.c', h)); if (on) { h.style.visibility = 'visible'; rise(h, lines, g); } else h.style.visibility = 'hidden'; }
    if (night !== lit) { lit = night; gsap.to(foot, { autoAlpha: night ? 1 : 0, duration: .6, delay: night && !P ? .9 : 0, overwrite: true }); }
    bar.classList.toggle('off', r.top < vh * .5 && cur > .5 && r.bottom > vh * .4);
  }, () => film?.rest());
}

/* smooth wheel scrolling on computers; phones keep their own */
if (fine) { const s = D.createElement('script'); s.src = 'js/lenis.min.js'; s.onload = () => lenis = new Lenis({ lerp: .075 }); D.body.append(s); }
})();
