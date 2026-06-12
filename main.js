/* ===========================
   Śniadecki Intelligence — main.js
   =========================== */

(function () {
  'use strict';

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');
  function handleScroll() {
    if (window.scrollY > 40) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --- Mobile menu ---
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mmLinks = document.querySelectorAll('.mm-link');
  let menuOpen = false;

  function toggleMenu(open) {
    menuOpen = open;
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    const spans = burger.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(6px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  burger.addEventListener('click', () => toggleMenu(!menuOpen));
  mmLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
  });

  // --- Scroll reveal ---
  const revealEls = document.querySelectorAll(
    '.card, .format-card, .eco-node, .hub-format, .roadmap-item, .pillar, .dataroom-block, .content-hub, .intro-text, .intro-pillars'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));

  // --- Contact form (client-side, no backend) ---
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();

      if (!name || !email) {
        showFormMessage(form, 'Proszę uzupełnić imię i adres e-mail.', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormMessage(form, 'Podaj poprawny adres e-mail.', 'error');
        return;
      }

      btn.textContent = 'Wysyłanie…';
      btn.disabled = true;

      // Simulate async (replace with fetch to real endpoint)
      setTimeout(() => {
        showFormMessage(form, 'Dziękujemy! Odezwiemy się w ciągu jednego dnia roboczego.', 'success');
        form.reset();
        btn.textContent = 'Wyślij wiadomość';
        btn.disabled = false;
      }, 1200);
    });
  }

  function showFormMessage(form, text, type) {
    const existing = form.querySelector('.form-message');
    if (existing) existing.remove();

    const msg = document.createElement('p');
    msg.className = 'form-message';
    msg.textContent = text;
    msg.style.cssText = `
      font-size: 0.82rem;
      padding: 0.75rem 1rem;
      border-radius: 4px;
      border: 1px solid ${type === 'success' ? 'rgba(201,169,110,0.35)' : 'rgba(220,80,80,0.35)'};
      color: ${type === 'success' ? '#c9a96e' : '#e07070'};
      background: ${type === 'success' ? 'rgba(201,169,110,0.08)' : 'rgba(220,80,80,0.08)'};
    `;
    form.appendChild(msg);

    setTimeout(() => msg.remove(), 5000);
  }

  // --- Smooth anchor scroll (fallback for older browsers) ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

})();
