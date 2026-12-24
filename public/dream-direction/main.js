(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const wa = t => 'https://wa.me/919617159557?text=' + encodeURIComponent(t);
$$('[data-wa]').forEach(a => a.href = wa('Hello, I want to discuss a house design project'));

// menu
const nav = $('#nav'), burger = $('.burger'), menu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = e => e.target.closest('a') && menu(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); burger.focus(); } });

// hero: start the wipe only when both pictures are ready, or after 2.5s on a slow line
const hero = $('.hero'), go = () => hero.classList.add('go');
Promise.race([Promise.all($$('.scene img').map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(() => requestAnimationFrame(go)));

// service icons draw themselves
if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' }); $$('.serv li').forEach(l => io.observe(l)); }
else $$('.serv li').forEach(l => l.classList.add('in'));

// project pop-up
const dlg = $('#dlg');
$$('.card').forEach(c => c.onclick = () => { const i = c.querySelector('img'), d = dlg.querySelector('img'); d.src = i.currentSrc || i.src; d.alt = i.alt;
  dlg.querySelector('small').textContent = c.dataset.k; $('#dt').textContent = c.dataset.t; dlg.querySelector('p').textContent = c.dataset.d;
  dlg.querySelector('.btn').href = wa(`Hello, I want to discuss a house design project. I liked this design: ${c.dataset.t}`); dlg.showModal(); });
dlg.onclick = e => { if (e.target === dlg || e.target.closest('.x')) dlg.close(); };

// sample layouts in feet, road at the bottom: [name, x, y, width, depth]
const plans = [
  [20, 40, [['Bedroom', 9, 0, 11, 12], ['Wash', 0, 0, 9, 9], ['Kitchen', 0, 9, 9, 9], ['Pooja', 9, 12, 5, 6], ['Bath', 14, 12, 6, 6], ['Living', 0, 18, 20, 12], ['Parking', 0, 30, 11, 10], ['Stairs', 11, 30, 9, 10]]],
  [25, 50, [['Bedroom', 0, 0, 12, 11], ['Bedroom', 12, 0, 13, 12], ['Kitchen', 0, 11, 11, 12], ['Dining', 11, 12, 8, 11], ['Pooja', 19, 12, 6, 5], ['Bath', 19, 17, 6, 6], ['Living', 0, 23, 25, 14], ['Parking', 0, 37, 14, 13], ['Stairs', 14, 37, 11, 13]]],
  [30, 60, [['Bath', 0, 0, 8, 5], ['Wash', 8, 0, 7, 5], ['Bath', 15, 0, 8, 5], ['Store', 23, 0, 7, 5], ['Bedroom', 0, 5, 15, 14], ['Bedroom', 15, 5, 15, 14], ['Kitchen', 0, 19, 12, 11], ['Dining', 12, 19, 18, 11], ['Living', 0, 30, 18, 16], ['Pooja', 18, 30, 6, 8], ['Bath', 24, 30, 6, 8], ['Stairs', 18, 38, 12, 8], ['Parking', 0, 46, 16, 14], ['Garden', 16, 46, 14, 14]]]];
const planEl = $('#plan');
const showPlan = (n, anim) => { const [w, h, rooms] = plans[n], size = `${w} × ${h}`;
  planEl.setAttribute('viewBox', `-5 -4 ${w + 10} ${h + 8}`); planEl.setAttribute('aria-label', `Sample layout for a ${size} feet plot: ${rooms.map(r => r[0]).join(', ')}`);
  planEl.innerHTML = [['', 0, 0, w, h], ...rooms].map(([t, x, y, a, b], i) => `<path class="${i ? '' : 'out'}" pathLength="1" d="M${x} ${y}h${a}v${b}h${-a}z"/>` + (t ? `<text x="${x + a / 2}" y="${y + b / 2 + .7}">${t}</text>` : '')).join('') + `<text class="dim" x="${w / 2}" y="${h + 3.2}">${w} ft</text><text class="dim" transform="translate(-2.2 ${h / 2}) rotate(-90)">${h} ft</text>`;
  if (anim && !calm && planEl.animate) { [...planEl.querySelectorAll('path')].forEach((p, i) => p.animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 700, delay: i * 60, fill: 'backwards', easing: 'ease-out' })); [...planEl.querySelectorAll('text')].forEach((p, i) => p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 350 + i * 60, fill: 'backwards' })); }
  $$('.pick button').forEach((b, i) => b.setAttribute('aria-pressed', i === n)); const a = $('#planwa'); a.textContent = `Mere ${size} plot par baat karein`; a.href = wa(`Hello, I want to discuss a house design project. My plot is ${size} feet.`); };
$$('.pick button').forEach((b, i) => b.onclick = () => showPlan(i, true)); showPlan(1);

// 3D and real home, side by side
const cmp = $('.cmp'); cmp.querySelector('input').oninput = e => cmp.style.setProperty('--x', e.target.value + '%');

$('.ticks').innerHTML = Array.from({ length: 36 }, (_, i) => `<path d="M0-118v${i % 9 ? 7 : 14}" transform="rotate(${i * 10})"/>`).join('');

// enquiry form opens WhatsApp with the details
const form = $('#form'), err = $('.err');
form.onsubmit = e => { e.preventDefault(); const v = Object.fromEntries([...new FormData(form)].map(([k, x]) => [k, x.trim()])), digits = v.phone.replace(/\D/g, '');
  const bad = !v.name ? ['name', 'Apna naam likhiye.'] : digits.length < 10 || digits.length > 13 ? ['phone', '10 digit ka phone number likhiye.'] : !v.plot ? ['plot', 'Plot ka size likhiye, jaise 25 × 50.'] : !v.place ? ['place', 'Plot kahan hai, likhiye.'] : null;
  [...form.elements].forEach(i => i.name && i.setAttribute('aria-invalid', !!bad && i.name === bad[0])); err.textContent = bad ? bad[1] : '';
  if (bad) return form.elements[bad[0]].focus();
  const url = wa(`Hello, I want to discuss a house design project.\nName: ${v.name}\nPhone: ${v.phone}\nPlot size: ${v.plot}\nLocation: ${v.place}`); if (!open(url, '_blank')) location.href = url; };

// scroll: process film and compass
const film = $('.film'), lis = $$('.steps li'), dots = $$('.dots i'), needle = $('#needle'), comp = $('.comp'), fab = $('.fab');
const wipes = [$('.s2'), $('.s3'), $('.s4')], lay = $$('#air .lay path, #air .gr path'), drop = $('#air .drop'), nm = $('#air .nm'), sheet = $('.sheet'), air = $('#air');
// keep the plan sheet inside the visible part of the picture, above the plot, on any screen shape
const fit = () => { const r = air.clientHeight / air.clientWidth, top = Math.max(0, 1324 - 1080 * r), s = clamp(Math.min((960 - top) / 520, (1324 / r - 60) / 780), .4, 1), x = 540 * (1 - s), y = top + 70 - 80 * s;
  $('.naksha').setAttribute('transform', `translate(${x} ${y}) scale(${s})`); drop.firstElementChild.setAttribute('d', `M${150 * s + x} ${520 * s + y} 223 1071M${930 * s + x} ${520 * s + y} 967 1099`); };
if (!calm) { document.documentElement.classList.add('play'); lay.forEach(p => { p.setAttribute('pathLength', 1); p.style.strokeDasharray = '1 1'; }); fit(); addEventListener('resize', fit); }
else { wipes.forEach((w, i) => i < 2 && w.remove()); needle.setAttribute('transform', 'rotate(45)'); }
let tick = 0;
const draw = () => { tick = 0; const vh = innerHeight; fab.classList.toggle('up', scrollY > 240); if (calm) return;
  let b = film.getBoundingClientRect();
  if (b.top < vh && b.bottom > 0) { const p = clamp((62 - b.top) / (b.height - vh)) * 5, k = Math.min(4, p | 0);
    lis.forEach((l, i) => l.classList.toggle('on', i === k)); dots.forEach((d, i) => d.style.setProperty('--p', clamp(p - i)));
    const q = clamp((p - .85) / .8); lay.forEach((l, i) => l.style.strokeDashoffset = 1 - clamp(q * 1.5 - i * .12)); drop.style.opacity = clamp(q * 3 - 1.2); nm.style.opacity = clamp(q * 4 - 2.6); sheet.style.opacity = clamp(q * 6); air.style.visibility = q ? 'visible' : 'hidden';
    wipes.forEach((w, i) => { const t = clamp((p - (i + 1.85)) / .55), e = t * t * (3 - 2 * t); w.style.clipPath = `inset(${(1 - e) * 100}% 0 0 0)`; }); }
  b = comp.getBoundingClientRect(); if (b.top < vh && b.bottom > 0) needle.setAttribute('transform', `rotate(${45 - 400 * (1 - clamp((vh - b.top) / (vh * .75))) ** 2})`); };
const ask = () => tick ||= requestAnimationFrame(draw);
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
})();
