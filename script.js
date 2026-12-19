const clock = document.getElementById('clock');
const year = document.getElementById('year');
const cursorGlow = document.querySelector('.cursor-glow');
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

function updateClock() {
  if (!clock) return;
  clock.textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  }).format(new Date());
}
updateClock();
setInterval(updateClock, 1000);
if (year) year.textContent = new Date().getFullYear();

window.addEventListener('pointermove', (event) => {
  if (!cursorGlow || window.matchMedia('(pointer: coarse)').matches) return;
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

menuToggle?.addEventListener('click', () => nav?.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));

// Reveal cards and rows as they enter the viewport.
const revealTargets = document.querySelectorAll('.cap-card, .project-row, .experience-card, .credential-card, .profile-grid, .contact-box');
if ('IntersectionObserver' in window) {
  revealTargets.forEach(el => el.classList.add('reveal-ready'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('is-visible'));
}
