// Shared client behaviors: scroll state, clock, reveal, counters, copy, menu, magnetic buttons.

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header + scroll progress ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const progress = document.querySelector<HTMLElement>('[data-progress]');

function updateScrollState() {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 24);

  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, y / max) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }
}

let scrollTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateScrollState();
      scrollTicking = false;
    });
  },
  { passive: true },
);
updateScrollState();

/* ---------- Austin clock ---------- */
const clockFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
  timeZoneName: 'short',
});

const clocks = Array.from(document.querySelectorAll<HTMLElement>('[data-clock]'));

function updateClocks() {
  const text = clockFormat.format(new Date());
  for (const clock of clocks) clock.textContent = text;
}

if (clocks.length) {
  updateClocks();
  window.setInterval(updateClocks, 1000);
}

/* ---------- Scroll reveals ---------- */
const revealElements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if (revealElements.length) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    for (const el of revealElements) el.classList.add('is-visible');
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    for (const el of revealElements) revealObserver.observe(el);
  }
}

/* ---------- Count-up numbers ---------- */
const counters = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));

function formatCounter(el: HTMLElement, value: number) {
  const prefix = el.dataset.prefix ?? '';
  const suffix = el.dataset.suffix ?? '';
  const format = el.dataset.format ?? 'plain';
  const body = format === 'locale' ? Math.round(value).toLocaleString('en-US') : String(Math.round(value));
  el.textContent = `${prefix}${body}${suffix}`;
}

function animateCounter(el: HTMLElement) {
  const target = Number(el.dataset.count ?? 0);
  const duration = 1300;
  const start = performance.now();

  const step = (now: number) => {
    const progressRatio = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progressRatio, 3);
    formatCounter(el, target * eased);
    if (progressRatio < 1) requestAnimationFrame(step);
  };

  formatCounter(el, 0);
  requestAnimationFrame(step);
}

if (counters.length) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    for (const el of counters) formatCounter(el, Number(el.dataset.count ?? 0));
  } else {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          animateCounter(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.4 },
    );
    for (const el of counters) {
      formatCounter(el, 0);
      counterObserver.observe(el);
    }
  }
}

/* ---------- Copy email ---------- */
for (const button of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'))) {
  let resetTimer = 0;
  const label = button.querySelector<HTMLElement>('[data-copy-label]');

  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail;
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      field.remove();
    }

    button.classList.add('is-copied');
    if (label) label.textContent = 'Copied ✓';
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.classList.remove('is-copied');
      if (label) label.textContent = 'Copy email';
    }, 1800);
  });
}

/* ---------- Mobile menu ---------- */
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');

function setMenuOpen(open: boolean) {
  if (!menuToggle || !mobileMenu) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.hidden = !open;
  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';
}

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!open);
});

for (const link of Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-mobile-menu] a'))) {
  link.addEventListener('click', () => setMenuOpen(false));
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

/* ---------- Magnetic buttons ---------- */
if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
  for (const el of Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))) {
    el.addEventListener('pointermove', (event) => {
      const bounds = el.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      el.style.transform = `translate(${x * 10}px, ${y * 6}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  }
}
