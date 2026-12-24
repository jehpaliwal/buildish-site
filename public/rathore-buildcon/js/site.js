/* Rathore Buildcon demo. Everything that moves lives here; without it the page is a normal still page. */
(() => {
const D = document, R = D.documentElement, $ = (s, r = D) => r.querySelector(s), $$ = (s, r = D) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (v, a, b) => clamp((v - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const fx = R.classList.contains('fx') && !!window.gsap, tall = matchMedia('(max-aspect-ratio: 70/100)'), fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (!fx) R.classList.remove('fx');
let lenis, vh = R.clientHeight, sweep;

/* tall phones stack the title; checked again only when the phone is turned, so nothing shifts when the address bar hides */
let wide0 = innerWidth; addEventListener('resize', () => { if (innerWidth !== wide0) { wide0 = innerWidth; R.classList.toggle('t3', innerWidth / innerHeight < .556); } });

/* menu, links inside the page, header and bottom bar */
const sheet = $('#sheet'), head = $('#head'), bar = $('.bar'), prog = $('.prog'), vars = new WeakMap();
const setVar = (el, k, v) => { if (vars.get(el) !== v) { vars.set(el, v); el.style.setProperty(k, v); } };   // rewriting the same value would restyle everything inside, on every frame
$('.mn').onclick = () => { sheet.showModal(); lenis?.stop(); };
$('button', sheet).onclick = () => sheet.close();
sheet.onclose = () => lenis?.start();
const jump = id => {   // every link lands with the heading just under the header
  const el = $(id); if (!el) return; const to = id === '#top' || fx && id === '#process' ? el : $('h2, .facts', el) || el, y = id === '#top' ? 0 : to.getBoundingClientRect().top + scrollY + (to === el ? 2 : -head.offsetHeight - 26);
  lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' });
};
D.addEventListener('click', e => {
  const b = e.target.closest('[data-to]'); if (b) return jump(b.dataset.to);
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  e.preventDefault(); if (sheet.open) sheet.close(); jump(a.getAttribute('href')); history.replaceState(null, '', a.getAttribute('href'));
});
if (location.hash.length > 1) addEventListener('load', () => D.fonts.ready.then(() => jump(location.hash)));
const chrome = y => head.classList.toggle('solid', y > 30);
/* the bottom bar steps aside while the same buttons are on screen */
const cover = {}, step = (k, on) => { if (cover[k] === on) return; cover[k] = on; bar.classList.toggle('off', Object.values(cover).includes(true)); };
{ const io = new IntersectionObserver(l => l.forEach(e => step(e.target.id || e.target.className || 'footer', e.isIntersecting)), { rootMargin: '0px 0px -40px 0px' }); for (const q of [...(fx ? [] : ['.hero .cta']), '#faq', '#contact', 'footer']) io.observe($(q)); }

/* design and site: drag anywhere on the picture, or use the arrow keys */
const cmp = $('.cmp'), range = $('input', cmp), tags = $$('span', cmp), setX = v => { cmp.style.setProperty('--x', v + '%'); range.value = v; const w = cmp.offsetWidth; tags.forEach((t, i) => t.style.opacity = (i ? 100 - v : v) * w / 100 > t.offsetWidth + 16 ? 1 : 0); };
let held = false; range.style.pointerEvents = 'none';
range.oninput = () => { sweep?.kill(); setX(range.value); };
const slide = e => { const r = cmp.getBoundingClientRect(); setX(span(e.clientX, r.left, r.right) * 100); };
cmp.addEventListener('pointerdown', e => { sweep?.kill(); held = true; cmp.setPointerCapture(e.pointerId); slide(e); });
cmp.addEventListener('pointermove', e => held && slide(e));
for (const k of ['pointerup', 'pointercancel']) cmp.addEventListener(k, () => held = false);
cmp.addEventListener('dragstart', e => e.preventDefault());

/* services: tap a name, the picture above or beside it changes */
{
  const im = $$('.pics figure'), b = $$('.sv button');
  b.forEach((x, i) => x.onclick = () => {
    if (x.getAttribute('aria-pressed') === 'true') return; b.forEach((o, n) => o.setAttribute('aria-pressed', n === i));
    im.forEach((m, n) => { m.classList.toggle('was', m.classList.contains('on')); m.classList.toggle('on', n === i); m.classList.toggle('go', n === i); $('img', m).loading = 'eager'; });
  });
}

/* project view: every project opens here, Instagram is one more tap */
{
  const view = $('#view'), im = $('img', view), [ask, insta] = $$('.go a', view), list = []; let at = 0;
  for (const a of $$('[data-view]')) {
    const s = a.closest('.scene'), src = a.dataset.view, tag = s && $('.tag', s); if (list.some(o => o.src === src)) continue;
    list.push({ src, href: a.href, alt: $('img', s || a).alt, name: s ? $('h3', s).textContent : $('img', a).alt, meta: tag ? `${$('b', tag).textContent}, ${$('span', tag).textContent}` : '', text: s ? $('.tag + p', s).textContent : '' });
  }
  const show = i => {
    at = (i + list.length) % list.length; const o = list[at]; im.removeAttribute('src'); im.src = o.src; im.alt = o.alt; $('h3', view).textContent = o.name; $('.vm', view).textContent = o.meta; $('.vd', view).textContent = o.text;
    insta.href = o.href; ask.href = 'https://wa.me/916263240462?text=' + encodeURIComponent(`Namaste, mujhe "${o.name}" jaisa design chahiye.`);
  };
  D.addEventListener('click', e => { const a = e.target.closest('[data-view]'); if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey) return; e.preventDefault(); show(list.findIndex(o => o.src === a.dataset.view)); view.showModal(); lenis?.stop(); });
  $('.x', view).onclick = () => view.close(); view.onclick = e => e.target === view && view.close(); view.onclose = () => view.open || lenis?.start();
  const [prev, next] = $$('.pn button', view); prev.onclick = () => show(at - 1); next.onclick = () => show(at + 1);
  view.onkeydown = e => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); };
}

/* enquiry. shortcut: a demo form, nothing leaves the phone; connect it to the firm's inbox when the site is signed off */
{
  const form = $('#enq'), ok = $('.ok'), say = { name: 'Apna naam likhiye.', phone: 'Sahi phone number likhiye.', place: 'City ya plot ki location likhiye.', type: 'Project type chuniye.', budget: 'Budget range chuniye.', when: 'Time chuniye.' }, el = Object.keys(say).map(n => form.elements[n]);
  const good = f => f.name === 'phone' ? /^\+?\d{10,14}$/.test(f.value.replace(/[\s()-]/g, '')) : f.value.trim() !== '';
  const mark = f => { const e = f.parentElement.querySelector('em'), bad = !good(f); e.id = f.id + 'e'; e.textContent = bad ? say[f.name] : ''; if (bad) { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', e.id); } else { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); } return bad; };
  $('button', form).disabled = false;
  form.addEventListener('change', e => e.target.hasAttribute('aria-invalid') && mark(e.target));
  form.onsubmit = e => {
    e.preventDefault(); const bad = el.filter(mark); if (bad.length) return bad[0].focus();
    const v = Object.fromEntries(el.map(f => [f.name, f.value.trim()])); $('h3', ok).textContent = `Dhanyavaad, ${v.name}.`;
    $('a', ok).href = 'https://wa.me/916263240462?text=' + encodeURIComponent(`Namaste, main ${v.name}.\nPhone: ${v.phone}\nLocation: ${v.place}\nProject: ${v.type}\nBudget: ${v.budget}\nKab shuru karna hai: ${v.when}`);
    form.hidden = true; ok.hidden = false; ok.focus({ preventScroll: true }); jump('#contact');
  };
  $('button', ok).onclick = () => { form.reset(); ok.hidden = true; form.hidden = false; el[0].focus(); };
}

if (!fx) { addEventListener('scroll', () => chrome(scrollY), { passive: true }); chrome(scrollY); return; }   // animations off or Data Saver on: a still page

/* ---------- text helpers ---------- */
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

/* ---------- between two film frames: both are bent along the measured movement (f/move-#.bin), so the walk can stop anywhere on one clean picture ---------- */
const glide = (cols, rows) => {
  const cv = D.createElement('canvas'), gl = cv.getContext('webgl', { antialias: false, depth: false }); if (!gl) return null;
  const p = gl.createProgram(), sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); };
  sh(gl.VERTEX_SHADER, 'attribute vec2 p, d; uniform float t, k; varying vec2 a, b; void main() { a = p - d * k * t; b = p + d * k * (1. - t); gl_Position = vec4(p.x * 2. - 1., 1. - p.y * 2., 0., 1.); }');
  sh(gl.FRAGMENT_SHADER, 'precision highp float; varying vec2 a, b; uniform sampler2D A, B; uniform float m; float inside(vec2 u) { vec2 e = smoothstep(0., .015, min(u, 1. - u)); return e.x * e.y; } void main() { gl_FragColor = mix(texture2D(A, a), texture2D(B, b), m < 1. ? m * inside(b) : 1.); }');
  gl.linkProgram(p); gl.useProgram(p);
  const u = n => gl.getUniformLocation(p, n), ut = u('t'), uk = u('k'), um = u('m'), pts = [], tri = []; gl.uniform1i(u('B'), 1);
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { pts.push(x / (cols - 1), y / (rows - 1)); if (x && y) { const i = y * cols + x; tri.push(i, i - 1, i - cols, i - 1, i - cols - 1, i - cols); } }
  const buf = (t, d) => { gl.bindBuffer(t, gl.createBuffer()); gl.bufferData(t, d, gl.STATIC_DRAW); }, attr = (n, ...o) => { const l = gl.getAttribLocation(p, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, ...o); return l; };
  buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(tri)); buf(gl.ARRAY_BUFFER, new Float32Array(pts)); attr('p', gl.FLOAT, false, 0, 0);
  const tex = Array.from({ length: 10 }, () => ({ t: gl.createTexture(), at: 0 })); let time = 0, size, n = 0, sent = false;
  const use = (unit, im) => {   // a picture is sent to the graphics chip once, the longest unused of ten makes room
    const s = tex.find(o => o.im === im) || tex.reduce((x, y) => y.at < x.at ? y : x); s.at = ++time; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, s.t); if (s.im === im) return; s.im = im; sent = true;
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  };
  gl.drawElements(gl.TRIANGLES, 3, gl.UNSIGNED_SHORT, 0);   // the first draw is the slow one: done now, while nothing moves
  return {
    load: url => fetch(url).then(r => r.arrayBuffer()).then(b => { n = b.byteLength / (cols * rows * 2 + 4); size = new Float32Array(b, 0, n); buf(gl.ARRAY_BUFFER, new Int8Array(b, n * 4)); }).catch(() => 0),
    fit(w, h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); },
    ahead(list) { if (!sent) { const im = list.find(o => o && !tex.some(s => s.im === o)); if (im) use(0, im); } sent = false; },   // sending takes a few milliseconds: one a frame, before it is needed
    draw(a, b, i, t) {   // one of the two may still be on its way
      if (!(i < n) || gl.isContextLost()) return null; use(0, a || b); use(1, b || a); attr('d', gl.BYTE, false, 0, i * cols * rows * 2);
      gl.uniform1f(ut, t); gl.uniform1f(uk, size[i] / 127); gl.uniform1f(um, !b ? 0 : !a ? 1 : ease(span(t, .25, .75))); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_SHORT, 0); return cv;
    }
  };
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
const follow = (cur, to, dt, rate = 11) => Math.abs(to - cur) < .00002 || Math.abs(to - cur) > .6 ? to : cur + (to - cur) * (1 - Math.exp(-rate * dt));
const pic = src => { const o = {}; o.p = fetch(src).then(r => r.blob()).then(b => createImageBitmap(b)).then(b => o.b = b).catch(() => 0); return o; };   // decoded away from the main thread, so the scroll does not stop for it
const small = k => k === 'p' && innerWidth * devicePixelRatio <= 720 ? '-s' : '';   // the same file the page itself picked
const box = (el, of) => { const a = el.getBoundingClientRect(), b = of.getBoundingClientRect(); return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }; };
const put = (c, im, r) => c.drawImage(im, r.x, r.y, r.w, r.h);

/* ---------- 1. you walk in ---------- */
{
  const top = $('#top'), pin = $('.pin', top), still = $('.still', top), cut = $('.cut', top), back = $('.back', top), front = $('.front', top), b = back.getContext('2d', { alpha: false }), f = front.getContext('2d');
  const ttl = $('.ttl', top), foot = $('.hero .cta', top), spot = $('.spot', top), capBox = $('.caps', top), state = $('.state', top), say = words($('h2', state)), skip = $('.skipf', top);
  const caps = $$('p', capBox).map(p => [p, ...p.dataset.at.split(',').map(Number)]);
  const DOOR = [[0, .73], [6, .68], [12, .6], [19, .54], [27, .51], [34, .5]];   // where the door stands in the wide film, frame by frame
  const N = 50, step50 = x => x < 97 ? span(x, 1.5, 97) * (N - 1) : N - 1 + span(x, 97, 99) * .999;   // 50 film frames, then the sharp courtyard picture as the last one; x runs 0 to 99
  let film, warp, kind, W, HL, HS, g, q, cur = 0, drawn = '', stillImg, cutImg, court, wanted = false, said = -1;

  const size = () => {
    const k = tall.matches ? 'p' : 'w', w = pin.clientWidth, h = pin.clientHeight; if (w === W && h === HL && k === kind) return;
    W = w; HL = h; HS = innerHeight; g = box(still, pin); q = Math.min(devicePixelRatio || 1, k === 'p' ? 2 : 1.5, 1800 / W); drawn = '';
    for (const c of [back, front]) { c.width = Math.round(W * q); c.height = Math.round(HL * q); }
    const s = k === 'p' ? Math.max(w / 9, h / 16) : Math.max(w / 16, h / 9), z = Math.min(q, 1600 / s / 16); if (k !== kind) warp = k === 'p' ? glide(25, 43) : glide(41, 24); warp?.fit(Math.round((k === 'p' ? 9 : 16) * s * z), Math.round((k === 'p' ? 16 : 9) * s * z));
    if (k !== kind) { film?.rest(); kind = k; film = reel(`f/step-${k}.bin`, N, 16); stillImg = pic(`img/${k === 'p' ? 't-p1' : 'h-w1'}${small(k)}.webp`); cutImg = pic(`img/hero-${k}-cut.webp`); court = null; }
  };

  let y0 = 0;
  const draw = (x, dy) => {
    const P = kind === 'p', y = step50(x), at = Math.floor(y), t = y - at, get = i => i < N ? film.at(i) : court?.b && { f: court.b }, A = get(at), B = t > .001 ? get(at + 1) : null, fr = (t > .5 ? B || A : A || B) || film.near(y), a = 1 - span(x, .15, 1.5), fast = Math.abs(y - y0) > .8, show = k => (!fast && t > .001 && (A?.[k] || B?.[k]) && warp?.draw(A?.[k], B?.[k], at, t)) || fr[k]; let r;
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
    if (fr) { put(b, show('f'), r); } else if (stillImg.b) put(b, stillImg.b, m);
    if (fr && P && r.y > -r.h * .2) {   // more sky above the film
      const e = r.y + r.h * .2, s = b.createLinearGradient(0, Math.min(full.y, 0), 0, e), at = clamp((r.y - Math.min(full.y, 0)) / (e - Math.min(full.y, 0))); s.addColorStop(0, '#103f88'); s.addColorStop(at, '#164c99'); s.addColorStop(1, 'rgba(26,82,160,0)');
      b.globalAlpha = 1 - ease(span(x, 12, 18)); b.fillStyle = s; b.fillRect(0, 0, W, e); b.globalAlpha = 1;
    }
    if (fr && a > 0 && stillImg.b) { b.globalAlpha = a; put(b, stillImg.b, near); b.globalAlpha = 1; }
    const low = m.y + m.h, s0 = stillImg.b; if (P && low < HL && s0) b.drawImage(s0, 0, s0.height - 2, s0.width, 2, m.x, low - 1, m.w, HL - low + 1);   // the ground runs on below the picture while the address bar slides away
    const c = P ? [.4, .44] : [.15, .8194], cr = { x: m.x, y: m.y + m.h * c[0], w: m.w, h: m.h * c[1] };
    if (fr?.m && x < (P ? 29 : 34)) { put(f, show('m'), r); f.globalCompositeOperation = 'source-in'; f.drawImage(back, 0, 0, W, HL); f.globalCompositeOperation = 'source-over'; if (a > 0 && cutImg.b) { f.globalAlpha = a; put(f, cutImg.b, cr); f.globalAlpha = 1; } }   // only while the title is there to stand in front of
    else if (!fr && cutImg.b && x < 40) put(f, cutImg.b, cr);
    if (warp && !fast) { const back0 = y < y0, l = []; for (let s = 0; s < 4; s++) { const o = film.at(back0 ? at - s : at + 1 + s); l.push(o?.f); if (x < 29) l.push(o?.m); } warp.ahead(l); }
    y0 = y;
    if (x > 45 && !court) { court = pic(`img/yard-${kind}.webp`); court.p.then(() => film.fresh = true); }
  };

  part(top, (r, dt) => {
    size(); if (wanted) { film.load(); if (warp && !warp.on) { warp.on = true; warp.load(`f/move-${kind}.bin`).then(() => film.fresh = true); } } const len = r.height - 2 * HL - vh * .15, goal = span(-r.top, 0, len); cur = follow(cur, goal, dt, fine ? 11 : 9); const x = cur * 99, dy = Math.min(Math.max(0, -r.top), HL - HS); film.seek(step50(x));
    setVar(prog, '--p', r.top < 0 && r.bottom > HL ? cur.toFixed(3) : 0); skip.classList.toggle('on', x > 3 && x < 88); step('hero', x < 6);
    const on = x > .15, key = `${x.toFixed(3)}|${on ? dy | 0 : 0}`; if (key === drawn && !film.fresh) return; drawn = key; film.fresh = false;
    back.style.visibility = front.style.visibility = on ? 'visible' : 'hidden'; still.style.visibility = cut.style.visibility = on ? 'hidden' : 'visible'; if (on) draw(x, dy);
    const E = kind === 'p' ? 29 : 34, o = 1 - span(x, .3, 5), hide = (el, v) => { el.style.opacity = v; el.style.visibility = v ? 'visible' : 'hidden'; };
    hide(ttl, 1 - span(x, E - 12, E)); ttl.style.transform = on ? `translate3d(0,${x * .3}vh,0)` : ''; hide(foot, o); hide(spot, o);
    let dim = 0; for (const [p, i, j] of caps) { const v = Math.min(span(x, i, i + 4), 1 - span(x, j - 4, j)); p.style.opacity = v; p.style.transform = `translate3d(0,${(1 - span(x, i, i + 5)) * 26}px,0)`; if (getComputedStyle(p).display !== 'none') dim = Math.max(dim, v); }
    dim = Math.max(dim, span(x, 86, 93)); setVar(capBox, '--dim', dim.toFixed(3));
    const k = Math.ceil(span(x, 89, 98) * say.length); if (k !== said) { said = k; state.classList.toggle('on', k > 0); say.forEach((w, i) => w.classList.toggle('on', i < k)); }
  }, () => { film.rest(); fill(4); step('hero', false); setVar(prog, '--p', 0); });

  /* the film loads by itself on computers and good lines, otherwise with the first touch, so a quick look costs no extra data */
  const want = () => { wanted = true; };
  for (const k of ['touchstart', 'wheel', 'keydown', 'scroll', 'pointerdown']) addEventListener(k, want, { once: true, passive: true });
  if (fine || navigator.connection?.type === 'wifi') addEventListener('load', () => setTimeout(want, 600));

  $('.door').onclick = () => {   // tap the door and the page walks in by itself
    const o = { v: scrollY }, t = gsap.to(o, { v: top.offsetTop + top.offsetHeight - 2 * HL - vh * .1, duration: 5, ease: 'sine.inOut', onUpdate: () => lenis ? lenis.scrollTo(o.v, { immediate: true, force: true }) : scrollTo(0, o.v) });
    setTimeout(() => { for (const k of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(k, () => t.kill(), { once: true, passive: true }); }, 60);
  };

  /* a small flock crosses the sky behind the letters */
  {
    const sky = $('.birds', top), c = sky.getContext('2d');
    const z = tall.matches ? 1.45 : 1.9, kin = Array.from({ length: 5 }, (_, i) => ({ dx: -Math.abs(i - 2) * 26 * z - (i % 3) * 9, dy: (i - 2) * 15 * z + (i % 2) * 8, s: (4.6 + (i * 37 % 10) / 5) * z, f: 8 + (i * 13 % 7) / 2, p: i * 1.7 })); let t0 = 0, was = false;
    gsap.ticker.add(t => {
      if (cur > .04 || scrollY > vh) { if (was) c.clearRect(0, 0, sky.width, sky.height); was = false; t0 = 0; return; }
      if (!g) return; if (!t0) t0 = t + 1.2; const u = (t - t0) % 17 / 10; if (sky.width !== back.width || sky.height !== back.height) { sky.width = back.width; sky.height = back.height; }
      c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, HL); was = true; if (u < 0 || u > 1) return;
      const X = lerp(-40, W + 260 * z, u), Y = g.y + g.h * (tall.matches ? lerp(.545, .5, u) : lerp(.79, .5, u)); c.fillStyle = 'rgba(255,255,255,.92)';
      for (const k of kin) {
        const w = Math.sin(t * k.f + k.p), x = X + k.dx + Math.sin(t * .9 + k.p) * 5, y = Y + k.dy + Math.cos(t * .7 + k.p) * 4, s = k.s, h = -w * s * .95;
        c.beginPath(); c.moveTo(x + s * .9, y); c.quadraticCurveTo(x + s * .2, y - s * .22, x - s * .1, y - s * .1); c.lineTo(x - s * .55, y + h - s * .1); c.lineTo(x - s * .45, y + s * .12); c.lineTo(x - s * 1.1, y + s * .18); c.lineTo(x - s * .3, y + s * .26); c.lineTo(x + s * .15, y + h * .8 + s * .1); c.lineTo(x + s * .35, y + s * .16); c.closePath(); c.fill();
      }
    });
  }
}

/* ---------- 2. facts light up word by word ---------- */
{
  const p = $('.facts'), bits = words(p); let k = -1;
  part($('#about'), () => { const r = p.getBoundingClientRect(), n = Math.round(span(vh * .86 - r.top, 0, r.height + vh * .3) * bits.length); if (n !== k) { k = n; bits.forEach((b, i) => b.classList.toggle('on', i < n)); } });
}

/* ---------- 4. projects: each name climbs up behind its haveli ---------- */
{
  const sc = $$('.scene'); part($('#projects'), () => sc.forEach(s => setVar(s, '--e', ease(span(vh - s.getBoundingClientRect().top, vh * .3, vh * .85)).toFixed(4))));
}

/* ---------- 5. the slider shows itself once ---------- */
new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); const v = { x: 50 }; sweep = gsap.timeline().to(v, { x: 92, duration: 1.2, ease: 'power2.inOut' }).to(v, { x: 10, duration: 1.9, ease: 'power2.inOut' }).to(v, { x: 50, duration: 1.2, ease: 'power3.out' }).eventCallback('onUpdate', () => setX(v.x)); }, { threshold: .7 }).observe(cmp);

/* ---------- 6. plot, drawing, colour, brick, haveli ---------- */
{
  const sec = $('#process'), pin = $('.pin', sec), cv = $('canvas', sec), li = $$('li', sec), txt = [$('.ph', sec), ...li.map(l => $('div', l))], pics = li.map(l => $('img', l)), gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false });
  const skip = $('.skipf', sec); let tex = [], map, kind, u, cur = 0, drawn = '', at = -1, word = [], none, written = '', reach = 1;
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
    cur = follow(cur, span(-r.top, 0, r.height - 2 * h), dt, 9); setVar(prog, '--p', r.top < 0 && r.bottom > h ? cur.toFixed(3) : 0); skip.classList.toggle('on', r.top < 0 && cur < .97); const T = cur * 5.25, v = clamp(T - 1, 0, 4), i = Math.min(3, Math.floor(v)), f = v - i, s = ease(span(f, .12, .96)), first = T < 1, wave = first ? ease(span(T, .3, .95)) : 0; let step = -1;
    if (u && map && tex[i]) {
      if (todo.length && !(++turn % 3)) todo.shift()();
      const key = `${i}|${s.toFixed(4)}|${wave.toFixed(4)}|${w}|${h}`; if (key !== drawn) {
        if (!drawn) sec.classList.add('gl'); drawn = key; if (cv.width !== Math.round(w * q) || cv.height !== Math.round(h * q)) { cv.width = Math.round(w * q); cv.height = Math.round(h * q); gl.viewport(0, 0, cv.width, cv.height); }
        const at = `${k}|${w}|${h}|${q}`; if (at !== written) { written = at; none ||= hold(D.createElement('canvas'), gl.RGBA); if (k === 'p') write(h, q); else { word.forEach(t => gl.deleteTexture(t)); word = []; todo = []; } }
        const ca = w / h, ia = tex[i].ar, fw = Math.min(1, ca / ia), z = k === 'w' && ca < 1.1 ? .8 : 1, c = ca > ia ? [1, ia / ca, 0, k === 'p' ? clamp((1.613 * w - h) * ia / w, 0, .05) : 0] : [fw * z, z, k === 'p' ? (1 - fw) / 2 : clamp(.79 - fw * z / 2, 0, 1 - fw * z), 0];
        [tex[i], tex[i + 1] || tex[i], map, word[first ? 0 : i + 1] || none, word[first ? 1 : i + 2] || none].forEach((t, n) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.uniform1f(u.k, tex[i + 1] ? s : 0); gl.uniform1f(u.t, wave); gl.uniform1f(u.g, reach); gl.uniform4f(u.c, ...c); gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    } else pics.forEach((p, n) => p.style.opacity = n === i + 1 ? s : n <= i ? 1 : 0);
    if (!(k === 'p' && word.length && sec.classList.contains('gl'))) step = T < .55 ? 0 : first ? 1 : f > .47 && f < .56 ? -1 : 1 + i + (f >= .56 ? 1 : 0);   // wide screens: no words while the burning edge crosses their place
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
part($('#contact'), r => setVar($('.nt img'), '--nt', ease(span(vh - r.top, vh * .35, vh)).toFixed(3)));

/* smooth wheel scrolling on computers; phones keep their own */
if (fine) { const s = D.createElement('script'); s.src = 'js/lenis.min.js'; s.onload = () => lenis = new Lenis({ lerp: .075 }); D.body.append(s); }
})();
