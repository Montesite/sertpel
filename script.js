/* ============================================================
   SERTPEL — SCRIPT.JS
   ============================================================ */

/* ── BARRA DE PROGRESSO ─────────────────────────────────────── */
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);

window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight > 0) progressBar.style.width = ((scrollTop / docHeight) * 100) + '%';
}, { passive: true });

/* ── PARTÍCULAS HERO ────────────────────────────────────────── */
(function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const colors = [
    'rgba(255,255,255,.07)',
    'rgba(143,230,163,.14)',
    'rgba(184,237,202,.10)',
    'rgba(255,255,255,.05)',
    'rgba(56,184,79,.18)',
  ];
  for (let i = 0; i < 20; i++) {
    const p    = document.createElement('div');
    const size = Math.random() * 5 + 2;
    p.className = 'hero-particle';
    p.style.cssText = [
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `width:${size}px`,
      `height:${size}px`,
      `background:${colors[Math.floor(Math.random() * colors.length)]}`,
      `animation-delay:${(Math.random() * 12).toFixed(2)}s`,
      `animation-duration:${(Math.random() * 10 + 9).toFixed(2)}s`,
    ].join(';');
    container.appendChild(p);
  }
})();

/* ── HEADER SCROLL ──────────────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MENU MOBILE ────────────────────────────────────────────── */
const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');
const navClose   = document.getElementById('navClose');

function openMenu() {
  navMenu.classList.add('open');
  navOverlay.style.display = 'block';
  requestAnimationFrame(() => navOverlay.classList.add('active'));
  menuToggle.classList.add('active');
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navMenu.classList.remove('open');
  navOverlay.classList.remove('active');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  setTimeout(() => { navOverlay.style.display = ''; }, 320);
}

menuToggle.addEventListener('click', () =>
  navMenu.classList.contains('open') ? closeMenu() : openMenu()
);
navClose.addEventListener('click', closeMenu);
navOverlay.addEventListener('click', closeMenu);
navMenu.querySelectorAll('.nav-link, .nav-wpp-mob').forEach(l =>
  l.addEventListener('click', closeMenu)
);

/* ── SCROLL REVEAL ──────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

revealEls.forEach(el => observer.observe(el));

/* ── SMOOTH SCROLL ──────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const headerH   = document.getElementById('header').offsetHeight;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerH;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
});

/* ── NAV LINK ATIVO ─────────────────────────────────────────── */
const sections    = document.querySelectorAll('section[id]');
const allNavLinks = document.querySelectorAll('#desktopNav .nav-link');

function updateActiveNav() {
  const scrollY = window.pageYOffset;
  sections.forEach(section => {
    const top    = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    const id     = section.getAttribute('id');
    if (scrollY >= top && scrollY < bottom) {
      allNavLinks.forEach(l => l.classList.remove('active'));
      allNavLinks.forEach(l => {
        if (l.getAttribute('href') === `#${id}`) l.classList.add('active');
      });
    }
  });
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ── CONTADOR ANIMADO NAS STATS ─────────────────────────────── */
(function animateCounters() {
  const stats = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const raw   = el.textContent.trim();
      const match = raw.match(/^([^0-9]*)(\d+)([^0-9]*)$/);
      if (!match) return;
      const [, prefix, numStr, suffix] = match;
      const target  = parseInt(numStr, 10);
      const start   = target > 100 ? target - 20 : 0;
      let current   = start;
      const step    = Math.ceil((target - start) / 38);

      const tick = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = prefix + current + suffix;
        if (current >= target) clearInterval(tick);
      }, 28);

      counterObserver.unobserve(el);
    });
  }, { threshold: 0.7 });

  stats.forEach(s => counterObserver.observe(s));
})();

/* ── RIPPLE NOS BOTÕES ──────────────────────────────────────── */
(function addRipple() {
  document.querySelectorAll('.btn-primary, .btn-outline, .btn-wpp-grande').forEach(btn => {
    btn.addEventListener('click', e => {
      const rect   = btn.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.cssText =
        `width:${size}px;height:${size}px;` +
        `left:${e.clientX - rect.left - size / 2}px;` +
        `top:${e.clientY - rect.top  - size / 2}px;`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });
})();

/* ── STAGGER NAS GRIDS ───────────────────────────────────────── */
document.querySelectorAll('.produtos-grid, .mvv-grid, .seg-grid').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    child.style.transitionDelay = `${(i * 0.07).toFixed(2)}s`;
  });
});

/* ═══════════════════════════════════════════════════════════════
   EFEITOS EXTRAS
   ═══════════════════════════════════════════════════════════════ */


/* ── SPOTLIGHT NOS CARDS ─────────────────────────────────────── */
document.querySelectorAll('.produto-card, .mvv-card, .sobre-card, .seg-item').forEach(card => {
  const spot = document.createElement('div');
  spot.className = 'card-spotlight';
  card.prepend(spot);

  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    spot.style.background =
      `radial-gradient(circle at ${x}% ${y}%, rgba(28,125,44,.09) 0%, transparent 55%)`;
    spot.style.opacity = '1';
  }, { passive: true });

  card.addEventListener('mouseleave', () => { spot.style.opacity = '0'; });
});

/* ── TYPEWRITER HERO SLOGAN ──────────────────────────────────── */
(function typewriter() {
  const el = document.querySelector('.hero-slogan');
  if (!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  const cursor = document.createElement('span');
  cursor.className = 'tw-cursor';
  el.appendChild(cursor);

  let i = 0;
  setTimeout(() => {
    const tick = setInterval(() => {
      if (i < text.length) {
        el.insertBefore(document.createTextNode(text[i]), cursor);
        i++;
      } else {
        clearInterval(tick);
        setTimeout(() => cursor.remove(), 3500);
      }
    }, 60);
  }, 900);
})();
