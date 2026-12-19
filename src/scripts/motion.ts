// Animaciones e interacciones del sitio. Todo respeta "reducir movimiento".
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Aparición al hacer scroll ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
);
document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

/* ---------- Contadores ---------- */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  if (reduceMotion.matches || !target) return;
  const duration = 1400;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
}
const countObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      countUp(entry.target as HTMLElement);
      countObserver.unobserve(entry.target);
    }
  },
  { threshold: 0.6 },
);
document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => countObserver.observe(el));

/* ---------- Header, barra de progreso, link activo, parallax, cita ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const progress = document.querySelector<HTMLElement>('[data-progress]');
const nav = document.querySelector<HTMLElement>('[data-nav]');
const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
const sections = navLinks
  .map((a) => document.querySelector<HTMLElement>(a.getAttribute('href') ?? ''))
  .filter((s): s is HTMLElement => Boolean(s));
const portrait = document.querySelector<HTMLElement>('[data-parallax]');
const quote = document.querySelector<HTMLElement>('[data-scrub]');
const words = quote ? [...quote.querySelectorAll<HTMLElement>('.word')] : [];

let lastY = window.scrollY;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress?.style.setProperty('--p', String(max > 0 ? y / max : 0));

  if (header) {
    header.classList.toggle('is-scrolled', y > 8);
    const menuOpen = nav?.classList.contains('is-open');
    header.classList.toggle('is-hidden', !menuOpen && y > lastY && y > 400);
  }
  lastY = y;

  // Link activo
  let current: HTMLElement | undefined;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) current = s;
  }
  navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${current?.id}`));

  if (!reduceMotion.matches) {
    // Parallax suave del retrato
    if (portrait) {
      const r = portrait.getBoundingClientRect();
      if (r.bottom > 0) portrait.style.setProperty('--py', String(Math.min(y * 0.12, 60)));
    }
    // La cita se "enciende" palabra por palabra según el scroll
    if (quote && words.length) {
      const r = quote.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const lit = p * words.length;
      words.forEach((w, i) => w.style.setProperty('--o', String(Math.min(Math.max(lit - i, 0.18), 1))));
    }
  }
  ticking = false;
}

window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  },
  { passive: true },
);
onScroll();

/* ---------- Menú móvil ---------- */
function setMenu(open: boolean) {
  nav?.classList.toggle('is-open', open);
  menuBtn?.setAttribute('aria-expanded', String(open));
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) {
    setMenu(false);
    menuBtn?.focus();
  }
});

/* ---------- Experiencia: acordeón ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-job-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    const panel = document.getElementById(btn.getAttribute('aria-controls') ?? '');
    panel?.setAttribute('data-open', String(open));
  });
});

/* ---------- Stack: filtros ---------- */
const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
const chips = [...document.querySelectorAll<HTMLElement>('[data-chips] [data-group]')];
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.filter;
    filters.forEach((f) => f.setAttribute('aria-pressed', String(f === btn)));
    chips.forEach((chip) => {
      const match = group === 'all' || chip.dataset.group === group;
      chip.classList.toggle('is-dim', !match);
      chip.classList.toggle('is-match', match && group !== 'all');
    });
  });
});

/* ---------- Copiar correo ---------- */
const status = document.querySelector<HTMLElement>('[data-copy-status]');
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const label = btn.querySelector<HTMLElement>('[data-copy-label]');
  const original = label?.textContent ?? '';
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      if (label) label.textContent = `✓ ${btn.dataset.copied}`;
      if (status) status.textContent = btn.dataset.copied ?? '';
      setTimeout(() => {
        if (label) label.textContent = original;
      }, 2200);
    } catch {
      window.location.href = `mailto:${btn.dataset.copy}`;
    }
  });
});
