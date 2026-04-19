/* ============================================================
   TGStudios · TGCore — script.js
   Scroll reveal, navbar, mobile menu, copy-to-clipboard, toast
   ============================================================ */

'use strict';

/* ── DOM ready ───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initCopyButtons();
  initSmoothScroll();
  setYear();
});

/* ── Navbar: scroll-based glass effect ───────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const update = () => {
    if (window.scrollY > 12) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update(); // run on load
}

/* ── Mobile menu toggle ──────────────────────────────────── */
function initMobileMenu() {
  const burger   = document.getElementById('navBurger');
  const menu     = document.getElementById('navMobile');
  const links    = document.querySelectorAll('.mobile-link');

  if (!burger || !menu) return;

  const toggle = () => {
    const isOpen = menu.classList.toggle('open');
    burger.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
    // prevent body scroll when menu open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const close = () => {
    menu.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  };

  burger.addEventListener('click', toggle);

  // Close when a link is clicked
  links.forEach(link => link.addEventListener('click', close));

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
}

/* ── Intersection Observer: fade-in on scroll ─────────────── */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // once is enough
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));

  // Immediately reveal elements already in viewport on load
  requestAnimationFrame(() => {
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('visible');
      }
    });
  });
}

/* ── Copy to clipboard ───────────────────────────────────── */
function initCopyButtons() {
  const buttons = document.querySelectorAll('.copy-btn');
  const toast   = document.getElementById('toast');

  buttons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Fallback for older browsers / http contexts
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }

      // Visual feedback on button
      btn.classList.add('copied');
      setTimeout(() => btn.classList.remove('copied'), 2200);

      // Show toast
      showToast(toast);
    });
  });
}

function showToast(toast) {
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ── Smooth scroll for anchor links ─────────────────────── */
function initSmoothScroll() {
  // Already handled by CSS scroll-behavior: smooth,
  // but we add offset for the fixed navbar.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;

      e.preventDefault();

      const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
      const offset = target.getBoundingClientRect().top + window.scrollY - navH - 12;

      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
}

/* ── Footer year ─────────────────────────────────────────── */
function setYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
