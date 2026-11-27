// Page motion: smooth scroll + the scroll moments. Only runs when <html> has .motion
// (set inline in BaseLayout: on for every screen size unless the visitor prefers reduced motion).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const root = document.documentElement;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const small = matchMedia('(max-width: 767px)').matches; // phones: no pinned card stack (cards are taller than the screen)

// Hover bits that are fine everywhere except reduced motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  magnetic();
  jiggle();
  wall();
} else {
  // SVG (SMIL) animations ignore CSS; stop them by hand for reduced motion.
  document.querySelectorAll<SVGSVGElement>('[data-graph]').forEach((g) => g.pauseAnimations());
  document.querySelectorAll<HTMLVideoElement>('[data-wall-video], [data-film]').forEach((v) => (v.pause(), v.removeAttribute('autoplay')));
}

if (root.classList.contains('motion')) {
  gsap.registerPlugin(ScrollTrigger);

  const lenis = new Lenis({ duration: 1.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // Same-page anchors scroll smoothly through Lenis.
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([data-svc-pill])').forEach((a) =>
    a.addEventListener('click', (e) => {
      const el = document.querySelector(a.getAttribute('href')!);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement);
      }
    }),
  );
  // Pause smooth scroll while the menu dialog is open.
  const menu = document.getElementById('menu');
  if (menu) new MutationObserver(() => (menu.hasAttribute('open') ? lenis.stop() : lenis.start())).observe(menu, { attributes: true });

  hero();
  rise();
  mark();
  drift();
  servicesStack(lenis);
  tilt();
  road();
  work();
  roadStack(); // after work(): its pin (above the road) adds scroll length these triggers must account for
  collapse();
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

function hero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const sheet = document.querySelector<HTMLElement>('[data-sheet]');
  if (!hero) return;
  const stickers = gsap.utils.toArray<HTMLElement>('[data-sticker]', hero);

  // Stickers lean toward the pointer, each at its own depth.
  if (fine) {
    const movers = stickers.map((s) => ({
      x: gsap.quickTo(s, 'x', { duration: 0.8, ease: 'power3' }),
      y: gsap.quickTo(s, 'y', { duration: 0.8, ease: 'power3' }),
      d: Number(s.dataset.depth || 1),
    }));
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * 40 * m.d);
        m.y(ny * 30 * m.d);
      });
    });
  }

  // As the sheet slides over: stickers scatter outward, the hero sinks and dims.
  const tl = gsap.timeline({
    scrollTrigger: { trigger: sheet ?? hero, start: 'top bottom', end: 'top top', scrub: true },
  });
  tl.to(hero.querySelector('.wrap'), { scale: 0.9, opacity: 0.25, ease: 'none' }, 0);
  stickers.forEach((s) => {
    const r = s.getBoundingClientRect();
    const dir = r.left + r.width / 2 < innerWidth / 2 ? -1 : 1;
    tl.to(s.firstElementChild, { xPercent: dir * 60, yPercent: -120 * Number(s.dataset.depth || 1), rotate: dir * 18, ease: 'none' }, 0);
  });
  const spark = hero.querySelector('[data-spark]');
  if (spark) tl.to(spark, { rotate: 35, scale: 1.25, ease: 'none' }, 0);
}

// Headline words rise out of a mask, once, as the heading comes into view.
function rise() {
  document.querySelectorAll<HTMLElement>('[data-rise]').forEach((h) => {
    h.setAttribute('aria-label', h.textContent?.replace(/\s+/g, ' ').trim() ?? '');
    const wrap = (node: Node): Node[] =>
      [...node.childNodes].flatMap((n) => {
        if (n.nodeType === 3) {
          return (n.textContent ?? '').split(/(\s+)/).map((w) => {
            if (!w.trim()) return document.createTextNode(w);
            const m = document.createElement('span');
            m.className = 'rm';
            m.setAttribute('aria-hidden', 'true');
            const ri = document.createElement('span');
            ri.className = 'ri';
            ri.textContent = w; // text, never parsed as HTML
            m.append(ri);
            return m;
          });
        }
        const el = n as HTMLElement;
        el.replaceChildren(...wrap(el));
        return [el];
      });
    h.replaceChildren(...wrap(h));
    gsap.from(h.querySelectorAll('.ri'), {
      yPercent: 110,
      rotate: 4,
      duration: 0.9,
      ease: 'power4.out',
      stagger: 0.045,
      scrollTrigger: { trigger: h, start: 'top 80%', once: true },
    });
  });
}

// Service cards pin in turn; each new card slides over the last, which shrinks back and dims.
// A pill nav at the bottom shows which card is up and jumps between them.
function servicesStack(lenis: Lenis) {
  const sec = document.querySelector<HTMLElement>('[data-svcs]');
  if (!sec) return;
  const cards = gsap.utils.toArray<HTMLElement>('[data-svc-card]', sec);
  const nav = sec.querySelector<HTMLElement>('[data-svc-nav]');
  const pills = gsap.utils.toArray<HTMLAnchorElement>('[data-svc-pill]', sec);
  // The section right after the stack ([data-after-stack]) slides over the last card as the final sheet.
  const after = document.querySelector<HTMLElement>('[data-after-stack]');
  const last = cards[cards.length - 1];
  const setActive = (i: number) => pills.forEach((p, k) => (k === i ? p.setAttribute('aria-current', 'true') : p.removeAttribute('aria-current')));
  setActive(0);

  // Phones: tall cards stick by their bottom edge (CSS sticky, see index.astro) so the whole card is read first.
  if (small) {
    const stick = () => cards.forEach((c) => c.style.setProperty('--stick', `${Math.min(0, innerHeight - c.offsetHeight)}px`));
    stick();
    addEventListener('resize', stick);
  }

  const pins = cards.map((c, i) => {
    const next = cards[i + 1] ?? (small ? null : after); // phones: the section after the stack doesn't overlap the last card
    if (next) {
      gsap
        .timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true } })
        .to(c, { scale: 0.92, ease: 'none' }, 0)
        .to(c.querySelector('.svc-dim'), { opacity: 0.35, ease: 'none' }, 0);
    }
    const video = c.querySelector<HTMLVideoElement>('[data-svc-video]');
    // While a card is on screen its mock animation replays every 8s (each run takes ~4s, then holds to be read).
    let loop = 0;
    const replay = () => {
      c.classList.remove('is-live');
      void c.offsetWidth; // restart the CSS animations
      c.classList.add('is-live');
    };
    ScrollTrigger.create({
      trigger: small ? c.querySelector<HTMLElement>('.svc-visual') ?? c : c,
      start: small ? 'top 85%' : 'top center',
      end: small ? 'bottom 15%' : 'bottom center',
      onToggle(self) {
        c.classList.toggle('is-live', self.isActive);
        clearInterval(loop);
        if (self.isActive) loop = window.setInterval(replay, 8000);
        if (self.isActive) c.classList.add('played');
        if (self.isActive) setActive(i);
        if (video) self.isActive ? video.play().catch(() => {}) : video.pause();
      },
    });
    return ScrollTrigger.create({ trigger: c, start: 'top top', endTrigger: last, end: 'top top', pin: c !== last && !small, pinSpacing: false });
  });
  if (small) return; // phones: cards scroll normally; each card's demo plays when its visual is on screen
  // The last card holds still while the final sheet slides over it (its own pin, made after the others).
  if (after) ScrollTrigger.create({ trigger: last, start: 'top top', endTrigger: after, end: 'top top', pin: true, pinSpacing: false });

  if (nav) ScrollTrigger.create({ trigger: cards[0], start: 'top 60%', endTrigger: after ?? last, end: after ? 'top 60%' : 'bottom 80%', toggleClass: { targets: nav, className: 'is-on' } });
  pills.forEach((p, i) =>
    p.addEventListener('click', (e) => {
      e.preventDefault();
      lenis.scrollTo(pins[i].start);
    }),
  );
}

// Marker pen: each word of [data-mark] gets a lime swipe as the paragraph scrolls past.
function mark() {
  document.querySelectorAll<HTMLElement>('[data-mark]').forEach((p) => {
    const words = (p.textContent ?? '').trim().split(/\s+/);
    p.textContent = '';
    words.forEach((w, i) => {
      const s = document.createElement('span');
      s.className = 'mk';
      s.textContent = i < words.length - 1 ? `${w} ` : w;
      p.append(s);
    });
    gsap.to(p.querySelectorAll('.mk'), {
      backgroundSize: '100% 88%',
      stagger: 0.12,
      ease: 'none',
      scrollTrigger: { trigger: p, start: 'top 75%', end: 'bottom 40%', scrub: true },
    });
  });
}

// Floating chips drift at their own speeds as the section scrolls past.
function drift() {
  document.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) =>
    gsap.fromTo(el, { y: 60 * Number(el.dataset.speed) }, { y: -80 * Number(el.dataset.speed), ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }),
  );
}

// The tilted picture straightens a little and drifts as it scrolls through.
function tilt() {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) =>
    gsap.fromTo(el, { rotate: -9, y: 60 }, { rotate: -2, y: -40, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }),
  );
}

// The road: the line is drawn down to wherever the middle of the screen is, so its glowing tip rides
// along with your scroll and curls through the loops as you pass them. Stops light up once the line reaches them.
function road() {
  const sec = document.querySelector<HTMLElement>('[data-road]');
  const stage = sec?.querySelector<HTMLElement>('.road-stage');
  const line = sec?.querySelector<SVGPathElement>('[data-road-line]');
  const dot = sec?.querySelector<HTMLElement>('[data-road-dot]');
  if (!sec || !stage || !line || !dot || innerWidth < 900) return;
  const svg = line.ownerSVGElement!;
  const steps = gsap.utils.toArray<HTMLElement>('[data-road-step]', sec);
  const len = line.getTotalLength();
  const N = 800;

  // Sample the path once: length at each sample and the furthest-down y reached so far (viewBox units).
  // Using the running max means a loop is drawn as one piece as soon as the tip passes below it.
  const samples: { l: number; x: number; y: number; reach: number }[] = [];
  let reach = -Infinity;
  for (let i = 0; i <= N; i++) {
    const l = (len * i) / N;
    const pt = line.getPointAtLength(l);
    reach = Math.max(reach, pt.y);
    samples.push({ l, x: pt.x, y: pt.y, reach });
  }
  // Where each stop sits along the path (nearest sample to its marker).
  const stopAt = steps.map((st) => {
    const x = parseFloat(st.style.getPropertyValue('--x')) * 10;
    const y = parseFloat(st.style.getPropertyValue('--y')) * 16;
    return samples.reduce((b, s) => ((s.x - x) ** 2 + (s.y - y) ** 2 < (b.x - x) ** 2 + (b.y - y) ** 2 ? s : b)).l;
  });

  line.style.strokeDasharray = `${len}`;
  const state = { v: 0 };
  const draw = (l: number) => {
    line.style.strokeDashoffset = `${len - l}`;
    const pt = line.getPointAtLength(l);
    const box = svg.getBoundingClientRect();
    const host = stage.getBoundingClientRect();
    dot.style.transform = `translate(${box.left - host.left + (pt.x / 1000) * box.width}px, ${box.top - host.top + (pt.y / 1600) * box.height}px)`;
    dot.style.opacity = l > 2 ? '1' : '0';
    steps.forEach((st, i) => st.classList.toggle('is-on', l >= stopAt[i] - len * 0.004));
  };
  // Target: the path length whose y has reached 55% down the screen.
  const target = () => {
    const box = svg.getBoundingClientRect();
    const yView = ((innerHeight * 0.55 - box.top) / box.height) * 1600;
    let l = 0;
    for (const s of samples) {
      if (s.reach > yView) break;
      l = s.l;
    }
    return l;
  };
  // Ease the tip toward its target so it glides instead of jumping between scroll ticks.
  const follow = () => gsap.to(state, { v: target(), duration: 0.35, ease: 'power3', overwrite: true, onUpdate: () => draw(state.v) });
  draw(0);
  // Plain scroll + resize listeners: Lenis drives native scroll, so this fires on every frame of movement.
  addEventListener('scroll', follow, { passive: true });
  addEventListener('resize', () => draw((state.v = target())));
}

// Phones + tablets: the road's steps are a deck of sticky cards (CSS); as each next card slides up,
// the one it covers shrinks back a little and darkens.
function roadStack() {
  if (innerWidth >= 900) return;
  const steps = gsap.utils.toArray<HTMLElement>('[data-road-step]');
  steps.forEach((st, i) => {
    const next = steps[i + 1];
    if (!next) return;
    // Starts only once the next card is near the stack, so a card isn't dimmed while it's still being read.
    gsap.fromTo(st, { scale: 1, filter: 'brightness(1)' }, { scale: 0.93, filter: 'brightness(0.86)', ease: 'none', scrollTrigger: { trigger: next, start: 'top 55%', end: 'top 15%', scrub: true } });
  });
}

// Work page wall: same-size tiles in columns that loop forever. Wheel, touch and arrow keys move one offset;
// each column follows it at its own speed and every tile wraps round when it leaves the screen.
function wall() {
  const sec = document.querySelector<HTMLElement>('[data-wall]');
  if (!sec) return;
  root.classList.add('wall-on');
  const cols = [...sec.querySelectorAll<HTMLElement>('[data-col-speed]')].map((el, i) => ({
    speed: Number(el.dataset.colSpeed),
    start: [0.15, 0.6, 0.35, 0.8][i % 4], // each column starts part-way through a tile
    tiles: [...el.querySelectorAll<HTMLElement>('.wtile')],
  }));
  let step = 0;
  let cur = 0;
  let target = 0;
  let raf = 0;
  const mod = (a: number, n: number) => ((a % n) + n) % n;
  const place = () => {
    for (const c of cols) {
      const loop = c.tiles.length * step;
      c.tiles.forEach((t, j) => {
        t.style.transform = `translate3d(0,${mod(j * step + c.start * step - cur * c.speed, loop) - step}px,0)`;
      });
    }
  };
  // Tile height is set here, not by CSS aspect-ratio: iOS Safari ignores aspect-ratio on these absolutely placed tiles.
  const measure = () => {
    const col = cols[0].tiles[0].parentElement!;
    const h = Math.round(col.clientWidth * 1.3); // 10:13 tiles
    for (const c of cols) for (const t of c.tiles) t.style.height = `${h}px`;
    step = h + (parseFloat(getComputedStyle(col.parentElement!).columnGap) || 16);
    place();
  };
  const tick = () => {
    cur += (target - cur) * 0.085;
    if (Math.abs(target - cur) < 0.05) cur = target;
    place();
    raf = cur === target ? 0 : requestAnimationFrame(tick);
  };
  const go = (d: number) => {
    if (document.querySelector('dialog[open]')) return;
    target += d;
    if (!raf) raf = requestAnimationFrame(tick);
  };

  addEventListener('wheel', (e) => {
    if (document.querySelector('dialog[open]')) return;
    e.preventDefault();
    go(e.deltaY * (e.deltaMode === 1 ? 40 : 1));
  }, { passive: false });
  let ty = 0;
  let vy = 0;
  sec.addEventListener('touchstart', (e) => ((ty = e.touches[0].clientY), (vy = 0)), { passive: true });
  sec.addEventListener('touchmove', (e) => {
    const y = e.touches[0].clientY;
    vy = ty - y;
    ty = y;
    go(vy * 1.4);
  }, { passive: true });
  sec.addEventListener('touchend', () => go(vy * 10), { passive: true }); // a flick keeps gliding
  addEventListener('keydown', (e) => {
    const k = { ArrowDown: 1, ArrowUp: -1, PageDown: 3, PageUp: -3, ' ': e.shiftKey ? -3 : 3 }[e.key];
    if (!k || (e.target as HTMLElement).closest('input, textarea, dialog')) return;
    e.preventDefault();
    go(k * step * 0.5);
  });
  // Keyboard focus on a tile that is off screen: slide the wall until it sits in the middle.
  sec.addEventListener('focusin', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('.wtile');
    const c = t && cols.find((c) => c.tiles.includes(t));
    if (!t || !c) return;
    const r = t.getBoundingClientRect();
    if (r.top < 0 || r.bottom > innerHeight) go((r.top + r.height / 2 - innerHeight / 2) / c.speed);
  });

  // Entrance: tiles fade and settle column by column while the wall glides up a little.
  cols.forEach((c, i) => c.tiles.forEach((t, j) => t.style.setProperty('--d', `${i * 90 + j * 40}ms`)));
  measure();
  addEventListener('resize', measure);
  requestAnimationFrame(() => {
    root.classList.add('wall-in');
    go(step * 0.6);
  });
}

function work() {
  const sec = document.querySelector<HTMLElement>('[data-work]');
  const track = sec?.querySelector<HTMLElement>('[data-work-track]');
  const stage = sec?.querySelector<HTMLElement>('.work-stage');
  if (!sec || !track || !stage) return;
  const count = sec.querySelector('[data-work-count]');
  const cards = gsap.utils.toArray<HTMLElement>('.work-card', track);
  // Travel until the last card ("Your brand, next?") sits in the middle of the screen, then let go.
  const distance = () => {
    const lastCard = cards[cards.length - 1];
    return lastCard.offsetLeft + lastCard.offsetWidth / 2 - innerWidth / 2;
  };
  // The stage stays pinned one extra screen after the ride, so the road (pulled up by a screen, see collapse())
  // slides over it while it shrinks back.
  ScrollTrigger.create({ trigger: sec, start: 'top top', end: () => `+=${distance() + innerHeight}`, pin: stage, invalidateOnRefresh: true });
  gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: sec,
      start: 'top top',
      end: () => `+=${distance()}`,
      scrub: 0.6,
      invalidateOnRefresh: true,
      onUpdate(self) {
        if (count) count.textContent = String(Math.min(cards.length, Math.floor(self.progress * cards.length) + 1)).padStart(2, '0');
      },
    },
  });
  // Cards wobble a little as they travel.
  cards.forEach((c, i) =>
    gsap.fromTo(
      c,
      { rotate: i % 2 ? 12 : -12, y: i % 2 ? 60 : -40 },
      {
        rotate: i % 2 ? -4 : 4,
        y: 0,
        ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${distance()}`, scrub: 0.6 },
      },
    ),
  );
}

// Home page, after the services: the road slides up over the work section, then the closing CTA over the road.
// The section underneath holds still (both are GSAP pins: sticky positioning skews ScrollTrigger's measurements)
// and shrinks back and dims as the next one covers it.
function collapse() {
  const stage = document.querySelector<HTMLElement>('[data-work] .work-stage');
  const road = document.querySelector<HTMLElement>('[data-road]');
  const cta = road?.nextElementSibling as HTMLElement | null;
  if (!stage || !road || !cta) return;
  // Road starts a screen early, over the last (extra) screen of the work pin (see work()).
  const pull = () => (road.style.marginTop = `-${innerHeight}px`);
  pull();
  ScrollTrigger.addEventListener('refreshInit', pull);
  // Road holds by its bottom edge (so it's read in full first) while the CTA slides over it. On phones the CTA is
  // shorter than the screen, so the road lets go once the CTA is fully in view, before the footer scrolls in.
  const ctaEnd = () => (cta.offsetHeight < innerHeight ? 'bottom bottom' : 'top top');
  ScrollTrigger.create({ trigger: road, start: 'bottom bottom', endTrigger: cta, end: ctaEnd, pin: true, pinSpacing: false });
  for (const [shrink, over] of [
    [stage, road],
    [road, cta],
  ]) {
    shrink.style.transformOrigin = '50% 100%';
    gsap.fromTo(
      shrink,
      { scale: 1, filter: 'brightness(1)' },
      { scale: 0.92, filter: 'brightness(0.62)', ease: 'none', immediateRender: false, scrollTrigger: { trigger: over, start: 'top bottom', end: over === cta ? ctaEnd : 'top top', scrub: true } },
    );
  }
  ScrollTrigger.refresh();
}

function magnetic() {
  if (!fine) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.35);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener('pointerleave', () => {
      x(0);
      y(0);
    });
  });
}

// Letters hop when the pointer passes over them.
function jiggle() {
  if (!fine) return;
  document.querySelectorAll<HTMLElement>('[data-jiggle]').forEach((h) => {
    const text = h.dataset.jiggle!;
    h.setAttribute('aria-label', text);
    h.innerHTML = text
      .split(' ')
      .map((w) => `<span class="jw" aria-hidden="true">${[...w].map((c) => `<span class="jc">${c.replace(/[&<>"]/g, (x) => `&#${x.charCodeAt(0)};`)}</span>`).join('')}</span>`)
      .join(' ');
    h.querySelectorAll<HTMLElement>('.jc').forEach((c) =>
      c.addEventListener('pointerenter', () =>
        gsap.fromTo(c, { y: 0, rotate: 0 }, { keyframes: [{ y: '-0.18em', rotate: gsap.utils.random(-10, 10), duration: 0.18, ease: 'power2.out' }, { y: 0, rotate: 0, duration: 0.6, ease: 'elastic.out(1, 0.35)' }] }),
      ),
    );
  });
}
