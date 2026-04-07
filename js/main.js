/* ═══════════════════════════════════════════════════════════
   MANMORTEX — Main JS
   Nav · Gallery filter · Form validation · Scroll animations
═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── LUCIDE ICONS ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
});

/* ─── NAV: STICKY SCROLL ─────────────────────────────────── */
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ─── NAV: HAMBURGER MENU ────────────────────────────────── */
const hamburger = document.querySelector('.nav__hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ─── GALLERY FILTER ─────────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterBtns.forEach(b => {
      b.classList.remove('filter-btn--active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('filter-btn--active');
    btn.setAttribute('aria-selected', 'true');

    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.classList.remove('hidden');
        // Trigger fade-in reflow
        void item.offsetWidth;
        item.style.opacity = '1';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

/* ─── SCROLL ANIMATIONS ──────────────────────────────────── */
const animTargets = document.querySelectorAll(
  '.section__header, .services-grid, .why-grid, .gallery-grid, ' +
  '.process-steps, .testimonials-grid, .faq-list, .contact-grid, ' +
  '.stats-bar'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  animTargets.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
  });
}

/* ─── FORM VALIDATION ────────────────────────────────────── */
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (form) {
  const showError = (input, msg) => {
    input.classList.add('error');
    let errEl = input.nextElementSibling;
    if (!errEl || !errEl.classList.contains('field-error')) {
      errEl = document.createElement('span');
      errEl.className = 'field-error';
      errEl.style.cssText = 'font-family:var(--font-mono);font-size:10px;letter-spacing:0.06em;color:var(--accent);margin-top:4px;display:block';
      input.after(errEl);
    }
    errEl.textContent = msg;
  };

  const clearError = (input) => {
    input.classList.remove('error');
    const errEl = input.nextElementSibling;
    if (errEl && errEl.classList.contains('field-error')) errEl.remove();
  };

  // Live validation on blur
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', () => {
      if (input.required && !input.value.trim()) {
        showError(input, '[REQUERIDO]');
      } else if (input.type === 'email' && input.value && !input.value.includes('@')) {
        showError(input, '[EMAIL INVÁLIDO]');
      } else {
        clearError(input);
      }
    });
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let hasErrors = false;

    // Validate required fields
    const nombre = form.querySelector('#nombre');
    const telefono = form.querySelector('#telefono');
    const tipo = form.querySelector('#tipo');

    if (!nombre.value.trim()) { showError(nombre, '[REQUERIDO]'); hasErrors = true; }
    if (!telefono.value.trim()) { showError(telefono, '[REQUERIDO]'); hasErrors = true; }
    if (!tipo.value) { showError(tipo, '[SELECCIONA UNA OPCIÓN]'); hasErrors = true; }

    if (hasErrors) {
      formStatus.textContent = '[ERROR: COMPLETA LOS CAMPOS REQUERIDOS]';
      formStatus.className = 'form-status error';
      return;
    }

    // Simulate send (replace with real fetch to your backend/Formspree/etc.)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'ENVIANDO...';
    submitBtn.disabled = true;

    setTimeout(() => {
      formStatus.textContent = '[SOLICITUD ENVIADA — TE CONTACTAMOS EN 24H]';
      formStatus.className = 'form-status success';
      form.reset();
      submitBtn.textContent = 'ENVIAR SOLICITUD';
      submitBtn.disabled = false;
    }, 1200);
  });
}

/* ─── SMOOTH SCROLL POLYFILL ─────────────────────────────── */
// Handles anchor links in older browsers (CSS scroll-behavior covers modern ones)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
