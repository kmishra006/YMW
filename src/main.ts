import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import './styles.css';

import {
  business,
  contactPending,
  locationLine,
  rating,
  ratingDisplayable,
  secondaryCategories,
  team,
} from './config';

/* -------------------------------------------------------------------------
   Small DOM helpers
   ------------------------------------------------------------------------- */

const $ = <T extends Element>(selector: string, scope: ParentNode = document): T | null =>
  scope.querySelector<T>(selector);

const $$ = <T extends Element>(selector: string, scope: ParentNode = document): T[] =>
  Array.from(scope.querySelectorAll<T>(selector));

/* -------------------------------------------------------------------------
   Team profiles (single source: src/config.ts)
   ------------------------------------------------------------------------- */

const teamGrid = $<HTMLElement>('[data-team-grid]');

if (teamGrid) {
  team.forEach((member, index) => {
    const card = document.createElement('article');
    card.className = 'profile';
    card.dataset.reveal = '';
    if (index % 2 === 1) card.classList.add('profile--offset');

    const media = document.createElement('figure');
    media.className = 'profile__media';

    if (member.image) {
      const img = document.createElement('img');
      img.src = member.image;
      img.alt = member.imageAlt;
      img.width = 880;
      img.height = 1100;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.append(img);
    } else {
      // Demonstration placeholder — never a fictional portrait.
      const placeholder = document.createElement('div');
      placeholder.className = 'profile__placeholder';

      const mark = document.createElement('img');
      mark.src = '/brand/ymw-mark.png';
      mark.alt = '';
      mark.width = 168;
      mark.height = 155;
      mark.className = 'profile__placeholder-mark';

      const label = document.createElement('span');
      label.textContent = 'Portrait to be supplied';

      placeholder.append(mark, label);
      media.append(placeholder);
    }

    const body = document.createElement('div');
    body.className = 'profile__body';

    const role = document.createElement('p');
    role.className = 'profile__role';
    role.textContent = member.role;

    const name = document.createElement('h3');
    name.className = 'profile__name';
    name.textContent = member.name ?? 'Name to be confirmed';

    const bio = document.createElement('p');
    bio.className = 'profile__bio';
    bio.textContent = member.bio ?? 'Profile and photograph to be supplied by the studio.';

    body.append(role, name, bio);

    if (!member.name || !member.bio || !member.image) {
      const chip = document.createElement('span');
      chip.className = 'profile__pending';
      chip.textContent = 'Placeholder — awaiting details';
      body.append(chip);
    }

    card.append(media, body);
    teamGrid.append(card);
  });

  // With a single owner-architect, the section becomes one wide editorial
  // profile rather than a half-empty two-column grid.
  if (team.length === 1) {
    teamGrid.classList.add('team__grid--single');
    const onlyCard = teamGrid.firstElementChild;
    if (onlyCard) onlyCard.classList.add('profile--single');
  }
}

/* -------------------------------------------------------------------------
   Secondary product categories (single source: src/config.ts)
   ------------------------------------------------------------------------- */

const secondaryList = $<HTMLUListElement>('[data-secondary-categories]');

if (secondaryList) {
  secondaryCategories.forEach((label, index) => {
    const item = document.createElement('li');

    const num = document.createElement('span');
    num.className = 'collections__secondary-num';
    num.textContent = String(index + 1).padStart(2, '0');
    num.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = label;

    item.append(num, text);
    secondaryList.append(item);
  });
}

/* -------------------------------------------------------------------------
   Optional rating (never shown without a named source and review count)
   ------------------------------------------------------------------------- */

const ratingEl = $<HTMLElement>('[data-rating]');

if (ratingEl && ratingDisplayable && rating.value !== null) {
  const valueEl = $<HTMLElement>('[data-rating-value]', ratingEl);
  const metaEl = $<HTMLElement>('[data-rating-meta]', ratingEl);

  if (valueEl) valueEl.textContent = `${rating.value}/5`;
  if (metaEl) {
    metaEl.textContent = `${rating.source} \u00b7 ${rating.count} reviews`;
  }
  ratingEl.hidden = false;
}

/* -------------------------------------------------------------------------
   Header state on scroll
   ------------------------------------------------------------------------- */

const header = $<HTMLElement>('[data-header]');

const syncHeader = (): void => {
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
};

syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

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

  const desktopQuery = window.matchMedia('(min-width: 981px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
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
        if (link.getAttribute('href') === `#${activeId}`) {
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
if (locationEl) {
  // The full street address already contains the locality; avoid repeating it.
  if (business.streetAddress) {
    locationEl.hidden = true;
  } else {
    locationEl.textContent = locationLine;
  }
}

const streetEl = $<HTMLElement>('[data-biz="street"]');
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
const emailRow = $<HTMLElement>('[data-contact-row="email"]');
if (emailEl && business.email) {
  emailEl.href = `mailto:${business.email}`;
  emailEl.textContent = business.email;
  emailEl.hidden = false;
  emailRow?.removeAttribute('hidden');
  $('[data-biz-pending="email"]')?.setAttribute('hidden', '');
}

const hoursEl = $<HTMLElement>('[data-biz="hours"]');
if (hoursEl) {
  business.hours.forEach((entry) => {
    const row = document.createElement('span');
    row.className = 'contact__hours-row';

    const days = document.createElement('span');
    days.textContent = entry.days;

    const time = document.createElement('span');
    time.textContent = entry.time;

    row.append(days, time);
    hoursEl.append(row);
  });
}

const mapsEl = $<HTMLAnchorElement>('[data-biz="maps"]');
if (mapsEl && business.mapsUrl) {
  mapsEl.href = business.mapsUrl;
  mapsEl.target = '_blank';
  mapsEl.rel = 'noopener noreferrer';
  mapsEl.hidden = false;
}

const footerContact = $<HTMLElement>('[data-footer-contact]');
if (footerContact) {
  if (business.streetAddress) {
    const street = document.createElement('span');
    street.textContent = business.streetAddress;
    footerContact.append(street);
  } else {
    const locality = document.createElement('span');
    locality.textContent = locationLine;
    footerContact.append(locality);
  }

  if (business.phone && business.phoneRaw) {
    const call = document.createElement('a');
    call.href = `tel:+${business.phoneRaw}`;
    call.textContent = business.phone;
    footerContact.append(call);
  }
}

const whatsappEl = $<HTMLAnchorElement>('[data-biz="whatsapp"]');
if (whatsappEl && business.phoneRaw) {
  const message = encodeURIComponent(
    'Hello Yash Modular World, I would like to discuss a modular kitchen or wardrobe consultation.',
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
    void pendingNote.offsetWidth;
    pendingNote.classList.add('is-flash');
  });
}

const yearEl = $<HTMLElement>('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* -------------------------------------------------------------------------
   Gallery lightbox
   ------------------------------------------------------------------------- */

const galleryItems = $$<HTMLButtonElement>('[data-lightbox-item]');
const lightbox = $<HTMLDialogElement>('[data-lightbox]');

if (galleryItems.length && lightbox && typeof lightbox.showModal === 'function') {
  const lightboxImg = $<HTMLImageElement>('[data-lightbox-img]', lightbox);
  const lightboxCaption = $<HTMLElement>('[data-lightbox-caption]', lightbox);
  let current = 0;

  const show = (index: number): void => {
    current = (index + galleryItems.length) % galleryItems.length;
    const trigger = galleryItems[current];
    if (!trigger) return;

    if (lightboxImg) {
      lightboxImg.src = trigger.dataset.full ?? '';
      lightboxImg.alt = trigger.dataset.alt ?? '';
    }
    if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption ?? '';
  };

  galleryItems.forEach((trigger, index) => {
    trigger.addEventListener('click', () => {
      show(index);
      lightbox.showModal();
    });
  });

  $('[data-lightbox-close]', lightbox)?.addEventListener('click', () => lightbox.close());
  $('[data-lightbox-prev]', lightbox)?.addEventListener('click', () => show(current - 1));
  $('[data-lightbox-next]', lightbox)?.addEventListener('click', () => show(current + 1));

  lightbox.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox || (event.target as HTMLElement).classList.contains('lightbox__inner')) {
      lightbox.close();
    }
  });
}
