/* ═══════════════════════════════════════
   HIMESH CHOUDHARY | GODMODE ENGINE v2.5
   Marvel × Kanye × Karan Aujla Vibes
   ═══════════════════════════════════════ */

// ── 1. Smooth Scroll (Lenis) ─────────────────────────────────
const lenis = new Lenis({
  duration: 1.4,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
gsap.registerPlugin(ScrollTrigger);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// ── 2. Custom Magnetic Cursor ────────────────────────────────
const $dot   = document.getElementById('cursor-dot');
const $ring  = document.getElementById('cursor-ring');
const $label = document.getElementById('cursor-label');
const isTouchDevice = window.matchMedia('(hover: none)').matches;

if (!isTouchDevice && $dot) {
  // Hide native cursor everywhere
  document.documentElement.style.cursor = 'none';
  document.addEventListener('mousemove', e => {
    // Catch-all for any element that might show pointer
    e.target.style && (e.target.style.cursor = 'none');
  });

  let mx = 0, my = 0; // mouse
  let rx = 0, ry = 0; // ring (lagged)

  window.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    // Dot snaps instantly
    $dot.style.left = mx + 'px';
    $dot.style.top  = my + 'px';
    // Label follows dot
    $label.style.left = mx + 'px';
    $label.style.top  = my + 'px';
  });

  // Ring lags behind with RAF
  (function ringLoop() {
    rx += (mx - rx) * 0.1;
    ry += (my - ry) * 0.1;
    $ring.style.left = rx + 'px';
    $ring.style.top  = ry + 'px';
    requestAnimationFrame(ringLoop);
  })();

  // Click burst
  window.addEventListener('mousedown', () => document.body.classList.add('cursor-clicking'));
  window.addEventListener('mouseup',   () => document.body.classList.remove('cursor-clicking'));

  // ── MAGNETIC PULL ─────────────────────────────────────────
  document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta, .about-link, .contact-social').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r  = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width  / 2)) * 0.35;
      const dy = (e.clientY - (r.top  + r.height / 2)) * 0.35;
      gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
      document.body.classList.add('cursor-on-link');
      $label.textContent = 'OPEN';
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' });
      document.body.classList.remove('cursor-on-link');
      $label.textContent = '';
    });
  });

  // Projects → VIEW
  document.querySelectorAll('.proj-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-on-project');
      $label.textContent = 'VIEW';
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-on-project');
      $label.textContent = '';
    });
  });
}


// ── 3. Preloader ─────────────────────────────────────────────
const preloaderBar     = document.getElementById('preloader-bar');
const preloaderCounter = document.getElementById('preloader-counter');
let pct = 0;
const tick = setInterval(() => {
  pct += Math.random() * 3.5 + 1;
  if (pct >= 100) { pct = 100; clearInterval(tick); setTimeout(doneLoading, 300); }
  preloaderBar.style.width = pct + '%';
  preloaderCounter.textContent = Math.round(pct) + '%';
}, 38);

function doneLoading() {
  gsap.to('#preloader', {
    yPercent: -100, duration: 1.1, ease: 'expo.inOut',
    onComplete: () => {
      document.body.classList.remove('loading');
      ScrollTrigger.refresh();
      heroReveal();
    }
  });
}

// ── 4. Auto glitch on hero photo ─────────────────────────────
const heroPhoto = document.querySelector('.hero-photo-glitch');
function fireGlitch() {
  if (!heroPhoto) return;
  heroPhoto.classList.add('glitch-active');
  setTimeout(() => heroPhoto.classList.remove('glitch-active'), 800);
}
setInterval(fireGlitch, 3800);

// ── 5. Nav scroll behaviour ──────────────────────────────────
const nav = document.getElementById('nav');
ScrollTrigger.create({
  start: 'top -60',
  onUpdate: self => nav.classList.toggle('scrolled', self.scroll() > 60)
});

// ── 6. Hero Reveal ───────────────────────────────────────────
function heroReveal() {
  const tl = gsap.timeline();
  tl.to('.hero-tag', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('.hero-name-line', { y: '0%', duration: 1.2, stagger: 0.1, ease: 'expo.out' }, '-=0.3')
    .to('.hero-sub',  { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.7')
    .to('.hero-ctas', { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.5')
    .to('.hero-photo-wrap', { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' }, '-=0.9')
    .to('.hero-stat', { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' }, '-=0.6');
  // Initial burst glitch 1.2s in
  setTimeout(fireGlitch, 1200);
}

// ── 7. Section Tags ──────────────────────────────────────────
gsap.utils.toArray('.section-tag').forEach(tag => {
  gsap.to(tag, {
    opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
    scrollTrigger: { trigger: tag, start: 'top 88%' }
  });
});

// ── 8. About section ─────────────────────────────────────────
gsap.from('.about-heading', {
  y: 80, opacity: 0, duration: 1.3, ease: 'expo.out',
  scrollTrigger: { trigger: '.about', start: 'top 70%' }
});
gsap.from('.about-desc', {
  y: 40, opacity: 0, duration: 0.9, stagger: 0.18, ease: 'power2.out',
  scrollTrigger: { trigger: '.about-right', start: 'top 72%' }
});
gsap.from('.about-photo-wrap', {
  x: -70, opacity: 0, duration: 1.3, ease: 'power3.out',
  scrollTrigger: { trigger: '.about-left', start: 'top 72%' }
});
gsap.from('.about-links .about-link', {
  y: 20, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(1.5)',
  scrollTrigger: { trigger: '.about-links', start: 'top 85%' }
});

// ── 9. Hackathon ─────────────────────────────────────────────
const hackTl = gsap.timeline({ scrollTrigger: { trigger: '.hackathon', start: 'top 65%' } });
hackTl
  .from('.hackathon-badge', { scale: 0.4, opacity: 0, duration: 0.7, ease: 'back.out(2.5)' })
  .from('.hackathon-heading', { y: 70, opacity: 0, duration: 1.1, ease: 'expo.out' }, '-=0.3')
  .from('.hackathon-sub',     { y: 30, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
  .from('.h-stat',            { y: 50, opacity: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(1.5)' }, '-=0.4');

// ── 10. Projects stagger reveal ──────────────────────────────
gsap.utils.toArray('.proj-item').forEach((item, i) => {
  gsap.to(item, {
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    delay: (i % 2) * 0.12,
    scrollTrigger: { trigger: item, start: 'top 82%' }
  });
});

// ── 11. Skills reveal + animated bars ────────────────────────
gsap.utils.toArray('.skill-card').forEach((card, i) => {
  gsap.to(card, {
    opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
    delay: i * 0.06,
    scrollTrigger: {
      trigger: '.skills-grid', start: 'top 78%',
      onEnter: () => {
        const fill = card.querySelector('.skill-fill');
        if (fill) fill.style.width = fill.dataset.w + '%';
      }
    }
  });
});

// ── 12. Contact section ──────────────────────────────────────
const contactTl = gsap.timeline({ scrollTrigger: { trigger: '.contact', start: 'top 72%' } });
contactTl
  .from('.contact-heading',    { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out' })
  .from('.contact-sub',        { y: 30, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.7')
  .from('.contact-email-link', { y: 40, opacity: 0, duration: 0.8, ease: 'expo.out' }, '-=0.5')
  .from('.contact-social',     { y: 30, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'back.out(1.5)' }, '-=0.4');

// ── 13. Parallax on section headings ────────────────────────
gsap.utils.toArray('.section-heading').forEach(h => {
  gsap.from(h, {
    y: 60, opacity: 0, duration: 1.3, ease: 'expo.out',
    scrollTrigger: { trigger: h, start: 'top 82%' }
  });
});
