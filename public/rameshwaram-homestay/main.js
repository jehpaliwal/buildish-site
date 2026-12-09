(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- Works without GSAP ---------- */
  const nav = $('[data-nav]'), dock = $('[data-dock]'), hero = $('.hero');
  const menu = $('[data-menu]'), toggle = $('[data-menu-toggle]');
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('is-hidden', menu.hidden && y > lastY && y > hero.offsetHeight);
    dock.classList.toggle('is-on', y > hero.offsetHeight * 0.6);
    lastY = y;
  };
  let lenis = null;
  const setMenu = open => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    open ? lenis?.stop() : lenis?.start();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open && hasGsap && !reduced) gsap.fromTo($$('nav a, .btn, .menu__foot', menu), { y: 40, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.9, ease: 'expo.out', overwrite: true });
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });

  /* Video reviews in a dialog */
  const player = $('[data-player]'), pv = $('video', player);
  $$('.reel').forEach(b => b.addEventListener('click', () => {
    pv.src = b.dataset.src; pv.poster = $('img', b).src;
    player.showModal(); pv.play().catch(() => {});
  }));
  const closePlayer = () => { pv.pause(); pv.removeAttribute('src'); pv.load(); player.close(); };
  $('[data-close]', player).addEventListener('click', closePlayer);
  player.addEventListener('click', e => { if (e.target === player) closePlayer(); });
  player.addEventListener('cancel', () => pv.pause());

  /* Muted card videos play only while visible */
  $$('video[data-autoplay]').forEach(v => new IntersectionObserver(([en]) => {
    en.isIntersecting && !reduced ? v.play().catch(() => {}) : v.pause();
  }, { threshold: 0.3 }).observe(v));

  /* FAQ: one open at a time */
  const faqs = $$('.faq details');
  faqs.forEach(d => d.addEventListener('toggle', () => {
    if (!d.open) return;
    faqs.forEach(o => { if (o !== d) o.open = false; });
    if (hasGsap && !reduced) gsap.from($('div', d), { height: 0, opacity: 0, duration: 0.6, ease: 'expo.out', clearProps: 'height' });
  }));

  /* Booking form -> prefilled WhatsApp */
  const form = $('[data-book]'), err = $('.form__err', form);
  const today = new Date().toISOString().slice(0, 10);
  form.in.min = form.out.min = today;
  form.in.addEventListener('change', () => { form.out.min = form.in.value || today; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const missing = ['in', 'out', 'name'].filter(n => {
      const bad = !form[n].value.trim();
      form[n].setAttribute('aria-invalid', bad);
      return bad;
    });
    const badOrder = !missing.length && form.out.value <= form.in.value;
    if (badOrder) form.out.setAttribute('aria-invalid', true);
    if (missing.length || badOrder) {
      err.hidden = false;
      err.textContent = badOrder ? 'Check-out must be after check-in.' : 'Please fill in your dates and name.';
      form[missing[0] || 'out'].focus();
      return;
    }
    err.hidden = true;
    const fmt = d => new Date(d + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const note = form.msg.value.trim();
    const msg = `Namaste! I'd like to book a stay at Rameshwaram Homestay.\n\nName: ${form.name.value.trim()}\nCheck-in: ${fmt(form.in.value)}\nCheck-out: ${fmt(form.out.value)}\nGuests: ${form.guests.value}\nCab: ${form.cab.value}${note ? `\nNote: ${note}` : ''}\n\nPlease share availability and the direct rate.`;
    window.open('https://wa.me/918533861394?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  if (!hasGsap || reduced) {
    document.documentElement.classList.add('reduced');
    addEventListener('scroll', () => onScroll(scrollY), { passive: true });
    return;
  }

  /* ---------- Motion (Framer-style appear: fade, rise, slight blur) ---------- */
  window.__motion = true;
  gsap.registerPlugin(ScrollTrigger);
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    lenis.on('scroll', ({ scroll }) => onScroll(scroll));
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = $(a.getAttribute('href')); if (!t) return;
      e.preventDefault(); lenis.scrollTo(t, { offset: t.id === 'top' ? 0 : -72, duration: 1.4 });
    }));
  } else addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  const appear = { y: 36, opacity: 0, filter: 'blur(6px)', duration: 1.1, ease: 'expo.out', clearProps: 'filter' };

  /* Hero entrance */
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .fromTo('.hero__media img', { scale: 1.18 }, { scale: 1, duration: 2.4 }, 0)
    .fromTo('[data-hero]', { ...appear, opacity: 0 }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.12, clearProps: 'filter' }, 0.25);
  gsap.to('.hero__media img', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  /* Text and blocks rise in as they enter */
  $$('[data-up]').forEach(el => gsap.fromTo(el, appear, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'expo.out', clearProps: 'filter', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  $$('[data-stagger]').forEach(g => gsap.fromTo(g.children, appear, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1, ease: 'expo.out', stagger: 0.07, clearProps: 'filter', scrollTrigger: { trigger: g, start: 'top 88%' } }));

  /* Images: soft scale-in reveal (whole frame scales, so the photo is never cropped) */
  $$('[data-reveal]').forEach(el => gsap.fromTo(el, { opacity: 0, scale: 0.94, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));

  /* Full-bleed photo parallax */
  $$('[data-parallax]').forEach(img => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));

  /* Footer wordmark rises letter by letter */
  const word = $('.foot__word');
  word.innerHTML = [...word.textContent].map(ch => `<span style="display:inline-block">${ch}</span>`).join('');
  gsap.from($$('span', word), { yPercent: 60, opacity: 0, stagger: 0.04, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: word, start: 'top 95%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
