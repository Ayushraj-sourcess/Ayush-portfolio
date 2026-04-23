/* ─────────────────────────────────────────
   CyberEdition — main.js  (v2)
   ───────────────────────────────────────── */

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animateCursor() {
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animateCursor);
})();

/* ── Nav scroll state ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Generic scroll reveal (.reveal) ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
reveals.forEach(el => revealObserver.observe(el));

/* ── Portfolio cards — staggered entrance on scroll ── */
const pfCards = document.querySelectorAll('.pf-card');
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      cardObserver.unobserve(e.target); // fire once
    }
  });
}, { threshold: 0.15 });
pfCards.forEach(card => cardObserver.observe(card));

/* ── Portfolio drag-to-scroll ── */
const track = document.getElementById('portfolioScroll');
const progressFill = document.getElementById('pfProgress');

let isDown = false, startX, scrollLeft;

track.addEventListener('mousedown', e => {
  isDown = true;
  startX = e.pageX - track.offsetLeft;
  scrollLeft = track.scrollLeft;
  track.style.cursor = 'grabbing';
});
track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
track.addEventListener('mouseup',    () => { isDown = false; track.style.cursor = 'grab'; });
track.addEventListener('mousemove',  e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - track.offsetLeft;
  track.scrollLeft = scrollLeft - (x - startX) * 1.6;
});

/* Scroll progress bar */
track.addEventListener('scroll', () => {
  const max = track.scrollWidth - track.clientWidth;
  const pct = max > 0 ? (track.scrollLeft / max) * 100 : 0;
  progressFill.style.width = pct + '%';
});

/* Touch scroll progress (mobile) */
track.addEventListener('touchmove', () => {
  const max = track.scrollWidth - track.clientWidth;
  const pct = max > 0 ? (track.scrollLeft / max) * 100 : 0;
  progressFill.style.width = pct + '%';
});

/* ── Parallax hero bg ── */
window.addEventListener('scroll', () => {
  const bg = document.querySelector('.hero-bg');
  if (bg) bg.style.transform = `translateY(${window.scrollY * 0.38}px)`;
});

/* ── About image — subtle mouse parallax ── */
const aboutImg = document.querySelector('.about-img-wrap');
if (aboutImg) {
  document.addEventListener('mousemove', e => {
    const rect = aboutImg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / window.innerWidth;
    const dy = (e.clientY - cy) / window.innerHeight;
    const img = aboutImg.querySelector('.about-img');
    if (img) {
      img.style.transform = `scale(1.04) translate(${dx * 12}px, ${dy * 8}px)`;
    }
    const ghost = aboutImg.querySelector('.about-ghost-text');
    if (ghost) {
      ghost.style.transform = `translate(calc(-50% + ${dx * -20}px), calc(-50% + ${dy * -12}px))`;
    }
  });
}

/* ── CTA stripes — slow float animation ── */
const stripes = document.querySelectorAll('.cta-stripe');
let tick = 0;
(function animateStripes() {
  tick += 0.008;
  stripes.forEach((s, i) => {
    s.style.opacity = (0.25 + Math.sin(tick + i * 1.5) * 0.15).toFixed(3);
  });
  requestAnimationFrame(animateStripes);
})();

/* ── Number counter animation on stats ── */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 1200;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const raw = el.textContent.trim(); // e.g. "50+", "3M+", "100%"
    if (raw.includes('M')) {
      animateCounter(el, 3, 'M+');
    } else if (raw.includes('%')) {
      animateCounter(el, 100, '%');
    } else {
      const num = parseInt(raw);
      animateCounter(el, num, '+');
    }
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });

statNums.forEach(el => statObserver.observe(el));
