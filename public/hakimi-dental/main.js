(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = document.documentElement.classList.contains('fx'), clamp = n => Math.min(1, Math.max(0, n));

// menu
const nav = $('.nav'), burger = $('.burger');
const menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!nav.classList.contains('open'));
$('#menu').onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });
document.addEventListener('click', e => nav.contains(e.target) || menu(false));

// open or closed right now, on the clinic's clock (India), whatever the visitor's phone is set to
const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'long', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(p => [p.type, p.value]));
const h = +parts.hour, open = h >= 9 && h < 21, now = $('.now');
now.innerHTML = `<i class="dot${open ? '' : ' off'}"></i>${open ? 'Abhi khula hai, raat 9 baje tak' : (h < 9 ? 'Aaj' : 'Kal') + ' subah 9 baje khulega'}`;
now.hidden = false; $('.top .dot').classList.toggle('off', !open);
$$('tbody tr').forEach(r => r.firstElementChild.textContent === parts.weekday && r.classList.add('today'));

// hero film: toothache, relief, smile
const film = $('.film video'), say = $$('.say span');
const line = i => say.forEach((s, k) => s.classList.toggle('on', k === i));
const rest = () => { film.poster = 'img/film-smile.webp'; film.load(); line(2); };
film.ontimeupdate = () => line(film.currentTime < 1.5 ? 0 : film.currentTime < 3.8 ? 1 : 2);
$('.say').onclick = () => { film.currentTime = 0; film.play().catch(() => {}); };
if (fx) film.play().catch(rest); else { film.preload = 'none'; rest(); }
if (!fx) return;

const seen = (els, cls, o) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add(cls); io.unobserve(e.target); } }), o); els.forEach(e => io.observe(e)); };
seen($$('.r,.chat'), 'in', { rootMargin: '0px 0px -8% 0px' });
seen($$('.cards li,.last .art'), 'go', { threshold: .55 });
// tap or hover a treatment to play it again
$$('.cards li').forEach(li => { let t; const again = () => { if (t) return; li.classList.remove('go'); t = setTimeout(() => { li.classList.add('go'); setTimeout(() => t = 0, 1500); }, 550); }; li.onpointerenter = e => e.pointerType === 'mouse' && again(); li.onclick = again; });

// counters
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const n = +e.target.dataset.n, t0 = performance.now(); (function f(t) { const p = clamp((t - t0) / 1100); e.target.textContent = Math.round(n * (1 - (1 - p) ** 3)); p < 1 && requestAnimationFrame(f); })(t0); }), { threshold: .6 });
$$('[data-n]').forEach(e => io.observe(e));

// scroll-led parts: the opening line, the clinic picture, the stack of reasons, the sun over the clinic day
const wordsEl = $('.words'); wordsEl.innerHTML = wordsEl.textContent.split(' ').map(w => `<i>${w}</i>`).join(' ');
const words = $$('.words i'), pic = $('.grow img'), cards = $$('.stack li'), sky = $('.sky'), arc = $('#arc'), arc2 = $('#arc2'), sun = $('#sun'), clock = $('#clock'), len = arc.getTotalLength();
let tick = 0;
const draw = () => { tick = 0; $('.fab').classList.toggle('up', scrollY > 240); const vh = innerHeight; let b = wordsEl.getBoundingClientRect();
  if (b.top < vh && b.bottom > -vh) { const p = clamp((vh * .82 - b.top) / (vh * .3 + b.height * .7)); words.forEach((w, i) => w.classList.toggle('on', p * words.length > i)); }
  b = pic.parentNode.getBoundingClientRect(); if (b.top < vh && b.bottom > 0) pic.style.transform = `scale(${1.14 - .14 * clamp((vh - b.top) / (b.height + vh * .2))})`;
  const tops = cards.map(c => c.offsetTop); cards.forEach((c, i) => { const n = tops[i + 1]; c.style.transform = n === undefined ? '' : `scale(${1 - .05 * clamp(1 - (n - tops[i] - 12) / c.offsetHeight)})`; });
  b = sky.getBoundingClientRect(); if (b.top < vh && b.bottom > 0) { const p = clamp((vh * .92 - b.top) / (vh * .5 + b.height * .2)), q = arc.getPointAtLength(len * p), m = Math.round(p * 48) * 15 + 540, hr = m / 60 | 0;
    sun.setAttribute('transform', `translate(${q.x} ${q.y})`); arc2.setAttribute('stroke-dasharray', `${p} 1.1`); clock.textContent = `${hr % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hr < 12 ? 'AM' : 'PM'}`; } };
const ask = () => tick ||= requestAnimationFrame(draw);
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
})();
