/* ══════════════════════════════════════════════
   SERENITY YOGA STUDIO — INTERACTIONS
   ══════════════════════════════════════════════ */

(function () {
  'use strict';

  // ── THEME TOGGLE ──────────────────────────
  const THEME_KEY = 'yoga-theme';
  const html = document.documentElement;

  function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(value) {
    const resolved = value === 'system' ? getSystemTheme() : value;
    html.setAttribute('data-theme', resolved);

    // Update all toggle groups (desktop + mobile)
    document.querySelectorAll('[role="radiogroup"]').forEach(group => {
      const options = group.querySelectorAll('.theme-option');
      const slider = group.querySelector('.theme-slider');
      let activeIndex = 0;

      options.forEach((btn, i) => {
        const isActive = btn.getAttribute('data-theme-value') === value;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-checked', isActive ? 'true' : 'false');
        if (isActive) activeIndex = i;
      });

      // Move slider pill
      if (slider && options.length) {
        const activeBtn = options[activeIndex];
        slider.style.width = activeBtn.offsetWidth + 'px';
        slider.style.transform = `translateX(${activeBtn.offsetLeft - group.querySelector('.theme-option').offsetLeft}px)`;
      }
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'system';
    applyTheme(saved);

    // Listen for system changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (localStorage.getItem(THEME_KEY) === 'system') {
        applyTheme('system');
      }
    });

    // Bind click handlers
    document.querySelectorAll('.theme-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-theme-value');
        localStorage.setItem(THEME_KEY, value);
        applyTheme(value);
      });
    });
  }

  // ── MOBILE MENU ───────────────────────────
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileMenu.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  // ── HERO ENTRANCE ──────────────────────────
  function initHeroEntrance() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    // Stagger word reveals
    const words = hero.querySelectorAll('.word-reveal > span');
    words.forEach((word, i) => {
      word.style.transitionDelay = `${150 + i * 80}ms`;
    });

    // Trigger after a brief delay
    requestAnimationFrame(() => {
      setTimeout(() => {
        hero.classList.add('animated');
      }, 100);
    });
  }

  // ── SCROLL REVEAL ──────────────────────────
  function initScrollReveal() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = document.querySelectorAll('.reveal-fade:not(.hero .reveal-fade), .reveal-slide:not(.hero .reveal-slide)');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Stagger siblings
            const parent = entry.target.parentElement;
            const siblings = parent ? Array.from(parent.querySelectorAll('.reveal-fade, .reveal-slide')) : [];
            const siblingIndex = siblings.indexOf(entry.target);
            const delay = siblingIndex >= 0 ? siblingIndex * 120 : 0;

            setTimeout(() => {
              entry.target.classList.add('visible');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    elements.forEach(el => observer.observe(el));
  }

  // ── COUNT-UP ANIMATION ────────────────────
  function initCountUp() {
    const counters = document.querySelectorAll('[data-count]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-count'), 10);
            const duration = 1200;
            const start = performance.now();

            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // Ease-out
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.round(eased * target).toLocaleString();

              if (progress < 1) {
                requestAnimationFrame(update);
              } else {
                // Add + suffix for large numbers
                if (target >= 100) {
                  el.textContent = target.toLocaleString() + '+';
                }
              }
            }

            requestAnimationFrame(update);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => observer.observe(el));
  }

  // ── CLASS SCHEDULE FILTER ─────────────────
  function initClassFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.class-card');
    if (!buttons.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        // Update active button
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter cards
        cards.forEach(card => {
          const type = card.getAttribute('data-class');
          if (filter === 'all' || type === filter) {
            card.classList.remove('hidden');
            card.style.opacity = '0';
            card.style.transform = 'translateY(12px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // ── CUSTOM CURSOR ─────────────────────────
  function initCustomCursor() {
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    // Hide default cursor
    document.body.style.cursor = 'none';

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dot follows instantly
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    // Ring follows with lag via lerp
    function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Expand on interactive elements
    const interactives = 'a, button, input, select, textarea, .class-card, .instructor-card, .testimonial-card, .pricing-card, .stat-card, .social-icon, .filter-btn';

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactives)) {
        document.querySelector('.custom-cursor').classList.add('cursor-hover');
      }
    });

    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactives)) {
        document.querySelector('.custom-cursor').classList.remove('cursor-hover');
      }
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '0.9';
      ring.style.opacity = '0.45';
    });
  }

  // ── SMOOTH SCROLL (nav links) ─────────────
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ── FORM SUBMIT (demo) ────────────────────
  function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('.form-submit');
      const origText = submitBtn.textContent;
      submitBtn.textContent = 'Thank you! ✨';
      submitBtn.style.background = 'var(--color-success)';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = origText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  // ── INIT ALL ──────────────────────────────
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initHeroEntrance();
    initScrollReveal();
    initCountUp();
    initClassFilter();
    initCustomCursor();
    initSmoothScroll();
    initForm();

    // Recalculate slider positions on resize
    window.addEventListener('resize', () => {
      const saved = localStorage.getItem(THEME_KEY) || 'system';
      applyTheme(saved);
    });
  });

})();
