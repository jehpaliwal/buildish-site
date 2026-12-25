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
{ const io = new IntersectionObserver(l => l.forEach(e => step(e.target.id || e.target.className || 'footer', e.isIntersecting)), { rootMargin: '0px 0px -40px 0px' }); for (const q of ['.hero .cta', '#faq', '#contact', 'footer']) io.observe($(q)); }

/* opening: tap a time of day, swipe, or let the day pass by itself (section 1 below runs the clock) */
const show = { i: 0, t: 0, held: !fx, go() {} };
{
  const top = $('#top'), act = $$('.act', top), tab = $$('.day [aria-pressed]', top), hold = $('.hold', top), sky = ['#d56f9d', '#123f8f', '#dc8442', '#101f74'], theme = $('meta[name=theme-color]'); let turn = 0, x0 = null;
  const get = n => { act[n].hidden = false; const im = $('img', act[n]); im.loading = 'eager'; return im.decode().catch(() => 0); };   // a haveli rises only once its picture is ready
  const paint = n => { show.i = n; show.t = 0; top.dataset.sky = n; R.classList.toggle('lite', !(n % 2)); theme.content = sky[n]; act.forEach((a, k) => a.classList.toggle('on', k === n)); tab.forEach((b, k) => b.setAttribute('aria-pressed', k === n)); };
  show.go = async n => { n = (n + 4) % 4; const my = ++turn; await get(n); if (my !== turn || n === show.i) return; act[n].offsetWidth; paint(n); if (fx) get((n + 1) % 4); };
  paint(0); if (fx) addEventListener('load', () => get(1));
  tab.forEach((b, n) => b.onclick = () => show.go(n));
  hold.onclick = () => { show.held = !show.held; hold.classList.toggle('off', show.held); hold.setAttribute('aria-label', show.held ? 'Slides chalayein' : 'Slides rokein'); };
  top.addEventListener('pointerdown', e => x0 = e.pointerType === 'mouse' ? null : e.clientX); top.addEventListener('pointercancel', () => x0 = null);
  top.addEventListener('pointerup', e => { const d = x0 === null ? 0 : e.clientX - x0; x0 = null; if (Math.abs(d) > 45) show.go(show.i - Math.sign(d)); });
}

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

/* pictures further down start with the first touch, the nearest ones ahead first, so a quick scroll on a phone connection does not meet empty frames */
let left, lanes = 0;
const fill = most => {   // most = how many at once
  left = left || $$('main img').filter(i => i.loading === 'lazy' && i.getClientRects().length);
  const next = () => {
    if (!left.length) return; const [i] = left.splice(Math.max(0, left.findIndex(i => i.getBoundingClientRect().bottom > 0)), 1); if (i.complete && i.naturalWidth) return next();
    for (const e of ['load', 'error']) i.addEventListener(e, next, { once: true }); i.loading = 'eager';
  };
  while (lanes < most) { lanes++; next(); }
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
const small = k => k === 'p' && innerWidth * devicePixelRatio <= 720 ? '-s' : '';   // the same file the page itself picked
/* ---------- 1. the day passes: five seconds a haveli, the sun walks along its line ---------- */
{
  const top = $('#top'), sun = $('.sun', top); let x = .125;
  part(top, (r, dt) => {
    if (r.bottom < vh * .4 || sheet.open) return; if (!show.held && (show.t += dt) > 5) { show.t = -9; show.go(show.i + 1); }   // -9: room for a slow connection before it asks again
    const to = (show.i + clamp((show.t < 0 ? 5 : show.t) / 5)) / 4; x = Math.abs(to - x) < .0004 ? to : x + (to - x) * Math.min(1, dt * 6); setVar(sun, '--at', x.toFixed(4));
  }, () => fill(4));
  for (const k of ['touchstart', 'wheel', 'keydown', 'scroll', 'pointerdown']) addEventListener(k, () => fill(2), { once: true, passive: true });
  if (fine) addEventListener('load', () => setTimeout(fill, 600, 2));
}

/* ---------- 2. facts light up word by word ---------- */
{
  const p = $('.facts'), bits = words(p); let k = -1;
  part($('#about'), () => { const r = p.getBoundingClientRect(), n = Math.round(span(vh * .86 - r.top, 0, r.height + vh * .3) * bits.length); if (n !== k) { k = n; bits.forEach((b, i) => b.classList.toggle('on', i < n)); } });
}

/* ---------- 4. projects: each name climbs up behind its haveli ---------- */
{
  const sec = $('#projects'), sc = $$('.scene'), low = b => Math.max(...sc.map(s => Math.max(...[...$('.tx', s).children].map(k => k.getBoundingClientRect().bottom)) - s.getBoundingClientRect().top)) <= b;
  /* each haveli stops at full screen and the next one slides over it, but only where a whole one fits */
  const deck = () => {
    R.classList.remove('deck', 'tight'); const room = R.clientHeight - head.offsetHeight;
    if (innerWidth >= 900) return R.classList.toggle('deck', sc[0].offsetHeight <= room);
    if (!low(room - 84)) R.classList.add('tight');
    R.classList.toggle('deck', low(room - 84)) || R.classList.remove('tight');
  };
  let w = innerWidth, h = innerHeight; D.fonts.ready.then(deck);
  addEventListener('resize', () => { if (innerWidth === w && (innerWidth < 900 || innerHeight === h)) return; w = innerWidth; h = innerHeight; deck(); });
  /* the Tab key can reach a haveli that is already covered: bring it back up */
  sec.addEventListener('focusin', e => {
    const i = sc.indexOf(e.target.closest('.scene')); if (i < 0 || !R.classList.contains('deck') || !e.target.matches(':focus-visible')) return;
    const y = sec.getBoundingClientRect().top + scrollY + $('.pi', sec).offsetHeight - head.offsetHeight + 1 + i * (sc[0].offsetHeight + parseFloat(getComputedStyle(sc[0]).marginBottom));
    lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo({ top: y, behavior: 'instant' });
  });
  part(sec, () => sc.forEach(s => setVar(s, '--e', ease(span(vh - s.getBoundingClientRect().top, vh * .3, vh * .85)).toFixed(4))));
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
