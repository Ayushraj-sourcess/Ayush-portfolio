/* ─────────────────────────────────────────
   CyberEdition — main.js
   ───────────────────────────────────────── */

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animateCursor() {
  cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animateCursor);
}
animateCursor();

/* ── Nav scroll state ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ── Scroll reveal ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
reveals.forEach(el => revealObserver.observe(el));

/* ── Portfolio drag-to-scroll ── */
const ps = document.getElementById('portfolioScroll');
let isDown = false, startX, scrollLeft;

ps.addEventListener('mousedown', e => {
  isDown    = true;
  startX    = e.pageX - ps.offsetLeft;
  scrollLeft = ps.scrollLeft;
  ps.style.cursor = 'grabbing';
});
ps.addEventListener('mouseleave', () => { isDown = false; ps.style.cursor = 'grab'; });
ps.addEventListener('mouseup',    () => { isDown = false; ps.style.cursor = 'grab'; });
ps.addEventListener('mousemove',  e => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - ps.offsetLeft;
  ps.scrollLeft = scrollLeft - (x - startX) * 1.5;
});

/* ── Parallax hero background ── */
window.addEventListener('scroll', () => {
  const bg = document.querySelector('.hero-bg');
  if (bg) bg.style.transform = `translateY(${window.scrollY * 0.4}px)`;
});
