// Shared behaviors: header theme + scroll spy, mobile menu, Austin clock, reveals, copy email.

import { copyText } from './clipboard';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header surface + scroll spy ---------- */

const header = document.querySelector<HTMLElement>('[data-header]');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const darkSurfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-surface="dark"]'));
const spySections = ['work', 'systems', 'experience', 'activity', 'writing', 'contact']
  .map((id) => document.getElementById(id))
  .filter((el): el is HTMLElement => el !== null);

function updateHeader() {
  if (!header) return;

  const headerBottom = header.getBoundingClientRect().bottom;
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 12);

  const overDark = darkSurfaces.some((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top <= headerBottom && rect.bottom >= headerBottom;
  });
  header.classList.toggle('is-dark', overDark);

  let current = '';
  for (const section of spySections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= headerBottom + 120 && rect.bottom > headerBottom + 80) {
      current = section.id;
    }
  }

  if (window.innerHeight + y >= document.documentElement.scrollHeight - 2) {
    current = 'contact';
  }

  for (const link of navLinks) {
    const active = link.dataset.navLink === current;
    link.classList.toggle('is-current', active);
    if (active) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

let headerTicking = false;
window.addEventListener(
  'scroll',
  () => {
    if (headerTicking) return;
    headerTicking = true;
    requestAnimationFrame(() => {
      updateHeader();
      headerTicking = false;
    });
  },
  { passive: true },
);
window.addEventListener('resize', updateHeader);
updateHeader();

/* ---------- Austin clock ---------- */

const clockFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Chicago',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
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
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );
    for (const el of revealElements) revealObserver.observe(el);
  }
}

/* ---------- Copy email ---------- */

for (const button of Array.from(document.querySelectorAll<HTMLButtonElement>('[data-copy-email]'))) {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const idleLabel = label?.textContent ?? 'Copy email';

  button.addEventListener('click', async () => {
    const email = button.dataset.copyEmail;
    if (!email) return;

    await copyText(email);
    button.classList.add('is-copied');
    if (label) label.textContent = 'Copied';
    window.setTimeout(() => {
      button.classList.remove('is-copied');
      if (label) label.textContent = idleLabel;
    }, 1900);
  });
}

/* ---------- Mobile menu ---------- */

const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu]');
const menuLabel = document.querySelector<HTMLElement>('[data-menu-label]');

function setMenuOpen(open: boolean) {
  if (!menuToggle || !menuPanel) return;

  menuToggle.setAttribute('aria-expanded', String(open));
  if (menuLabel) menuLabel.textContent = open ? 'Close' : 'Menu';
  document.body.style.overflow = open ? 'hidden' : '';

  if (open) {
    menuPanel.hidden = false;
    requestAnimationFrame(() => menuPanel.classList.add('is-open'));
  } else {
    menuPanel.classList.remove('is-open');
    window.setTimeout(() => {
      if (menuToggle.getAttribute('aria-expanded') === 'false') menuPanel.hidden = true;
    }, 260);
  }
}

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!open);
});

for (const link of Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-menu] a'))) {
  link.addEventListener('click', () => setMenuOpen(false));
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1000 && menuToggle?.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
  }
});
