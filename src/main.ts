import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import './styles.css';

import { business, contactPending, locationLine } from './config';

/* -------------------------------------------------------------------------
   Small DOM helpers
   ------------------------------------------------------------------------- */

const $ = <T extends Element>(selector: string, scope: ParentNode = document): T | null =>
  scope.querySelector<T>(selector);

const $$ = <T extends Element>(selector: string, scope: ParentNode = document): T[] =>
  Array.from(scope.querySelectorAll<T>(selector));

/* -------------------------------------------------------------------------
   Header state on scroll
   ------------------------------------------------------------------------- */

const header = $<HTMLElement>('[data-header]');
const hero = $<HTMLElement>('.hero');

const syncHeader = (): void => {
  if (!header) return;
  const threshold = hero ? hero.offsetHeight - 120 : 40;
  header.classList.toggle('is-scrolled', window.scrollY > Math.min(threshold, 400));
};

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });
window.addEventListener('resize', syncHeader, { passive: true });

/* -------------------------------------------------------------------------
   Mobile navigation
   ------------------------------------------------------------------------- */

const menuToggle = $<HTMLButtonElement>('[data-menu-toggle]');
const mobileMenu = $<HTMLElement>('[data-mobile-menu]');
const mainEl = $<HTMLElement>('main');
const footerEl = $<HTMLElement>('.site-footer');

const setMenu = (open: boolean): void => {
  if (!menuToggle || !mobileMenu) return;

  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  document.documentElement.style.overflow = open ? 'hidden' : '';

  // Keep keyboard focus inside the overlay while it is open.
  if (mainEl) mainEl.inert = open;
  if (footerEl) footerEl.inert = open;

  if (open) {
    const firstLink = $<HTMLAnchorElement>('a', mobileMenu);
    firstLink?.focus({ preventScroll: true });
  }
};

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  mobileMenu.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.closest('a')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 921px)');
  const onBreakpoint = (event: MediaQueryListEvent): void => {
    if (event.matches) setMenu(false);
  };
  desktopQuery.addEventListener('change', onBreakpoint);
}

/* -------------------------------------------------------------------------
   Active section highlighting
   ------------------------------------------------------------------------- */

const navLinks = $$<HTMLAnchorElement>('.site-nav__list a');
const sections = $$<HTMLElement>('main section[id]');

if (navLinks.length && 'IntersectionObserver' in window) {
  const visible = new Map<string, number>();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      });

      let activeId = '';
      let best = 0;
      visible.forEach((ratio, id) => {
        if (ratio > best) {
          best = ratio;
          activeId = id;
        }
      });

      if (!activeId) return;
      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        if (href === `#${activeId}`) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    },
    { threshold: [0, 0.25, 0.5, 0.75], rootMargin: '-40% 0px -45% 0px' },
  );

  sections.forEach((section) => observer.observe(section));
}

/* -------------------------------------------------------------------------
   Scroll reveals
   ------------------------------------------------------------------------- */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = $$<HTMLElement>('[data-reveal]');

if (revealItems.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
  document.documentElement.classList.add('reveal-ready');

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        el.style.setProperty('--reveal-delay', `${Math.min(index * 70, 210)}ms`);
        el.classList.add('is-visible');
        obs.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

/* -------------------------------------------------------------------------
   Business information (single source: src/config.ts)
   ------------------------------------------------------------------------- */

const locationEl = $<HTMLElement>('[data-biz="location"]');
if (locationEl) locationEl.textContent = locationLine;

const streetEl = $<HTMLElement>('[data-biz-street]');
if (streetEl && business.streetAddress) {
  streetEl.textContent = business.streetAddress;
  streetEl.hidden = false;
}

const phoneEl = $<HTMLAnchorElement>('[data-biz="phone"]');
if (phoneEl && business.phone && business.phoneRaw) {
  phoneEl.href = `tel:+${business.phoneRaw}`;
  phoneEl.textContent = business.phone;
  phoneEl.hidden = false;
  $('[data-biz-pending="phone"]')?.setAttribute('hidden', '');
}

const emailEl = $<HTMLAnchorElement>('[data-biz="email"]');
if (emailEl && business.email) {
  emailEl.href = `mailto:${business.email}`;
  emailEl.textContent = business.email;
  emailEl.hidden = false;
  $('[data-biz-pending="email"]')?.setAttribute('hidden', '');
}

const whatsappEl = $<HTMLAnchorElement>('[data-biz="whatsapp"]');
if (whatsappEl && business.phoneRaw) {
  const message = encodeURIComponent(
    'Hello Yash Modular World, I would like to discuss an interior design consultation.',
  );
  whatsappEl.href = `https://wa.me/${business.phoneRaw}?text=${message}`;
  whatsappEl.target = '_blank';
  whatsappEl.rel = 'noopener noreferrer';
  whatsappEl.hidden = false;
}

const consultCta = $<HTMLAnchorElement>('[data-consult-cta]');
if (consultCta) {
  if (business.phone && business.phoneRaw) {
    consultCta.href = `tel:+${business.phoneRaw}`;
  } else if (business.email) {
    consultCta.href = `mailto:${business.email}?subject=Consultation%20enquiry`;
  }
}

const pendingNote = $<HTMLElement>('[data-contact-pending]');
if (pendingNote) pendingNote.hidden = !contactPending;

// With no verified channel configured yet, the CTA points at the pending note
// instead of pretending an enquiry was sent anywhere.
if (consultCta && contactPending && pendingNote) {
  consultCta.addEventListener('click', (event) => {
    event.preventDefault();
    pendingNote.tabIndex = -1;
    pendingNote.focus();
    pendingNote.classList.remove('is-flash');
    // Force a reflow so the animation can replay on repeat clicks.
    void pendingNote.offsetWidth;
    pendingNote.classList.add('is-flash');
  });
}

const footerPending = $<HTMLElement>('.site-footer__pending');
if (footerPending) footerPending.hidden = !contactPending;

const yearEl = $<HTMLElement>('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
