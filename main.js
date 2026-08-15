/**
 * ════════════════════════════════════════════════════════════════
 * ODONTOLOGIA PREMIUM — Main JavaScript
 * Landing Page • Clínica Odontológica
 * ════════════════════════════════════════════════════════════════
 */

(function () {
  'use strict';

  /* ─── DOM References ─── */
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navList = document.getElementById('nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  const contactForm = document.getElementById('contact-form');

  /* ════════════════════════════════════════════════════════════
     HEADER — Scroll Effect (Glass Morphism)
     ════════════════════════════════════════════════════════════ */
  let lastScrollY = 0;
  let ticking = false;

  function handleScroll() {
    const scrollY = window.scrollY;

    // Add glass effect on scroll
    if (scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    updateActiveNavLink(scrollY);

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });

  /* ════════════════════════════════════════════════════════════
     ACTIVE NAV LINK — Intersection-based
     ════════════════════════════════════════════════════════════ */
  function updateActiveNavLink(scrollY) {
    const sections = document.querySelectorAll('section[id]');
    let currentSection = '';

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href && href.substring(1) === currentSection) {
        link.classList.add('active');
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     MOBILE MENU — Hamburger Toggle
     ════════════════════════════════════════════════════════════ */
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', isOpen.toString());

      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  // Close menu on link click
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      navList.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navList.classList.contains('open')) {
      navList.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ════════════════════════════════════════════════════════════
     SMOOTH SCROLL — Anchor Links
     ════════════════════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  /* ════════════════════════════════════════════════════════════
     SCROLL REVEAL — Intersection Observer
     ════════════════════════════════════════════════════════════ */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show all elements
    revealElements.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* ════════════════════════════════════════════════════════════
     COUNTER ANIMATION — Stat Numbers
     ════════════════════════════════════════════════════════════ */
  function animateCounter(element, target, duration) {
    const start = 0;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easedProgress * target);

      element.textContent = currentValue;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(updateCounter);
  }

  // Observe stat values for counter animation
  const statValues = document.querySelectorAll('.hero-stat-value');
  if (statValues.length > 0 && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stats are already showing with text content, keep as-is
          // Counter animation would need number-only elements
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statValues.forEach(function (stat) {
      statsObserver.observe(stat);
    });
  }

  /* ════════════════════════════════════════════════════════════
     PHONE MASK — Brazilian Format
     ════════════════════════════════════════════════════════════ */
  const phoneInput = document.getElementById('form-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
      let value = e.target.value.replace(/\D/g, '');

      if (value.length > 11) {
        value = value.substring(0, 11);
      }

      if (value.length > 0) {
        if (value.length <= 2) {
          value = '(' + value;
        } else if (value.length <= 7) {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2);
        } else {
          value = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7);
        }
      }

      e.target.value = value;
    });
  }

  /* ════════════════════════════════════════════════════════════
     FORM SUBMISSION — With Feedback
     ════════════════════════════════════════════════════════════ */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const submitBtn = document.getElementById('form-submit');
      const originalText = submitBtn.innerHTML;

      // Loading state
      submitBtn.innerHTML = `
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" style="animation: spin 1s linear infinite; transform: none;" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" opacity="0.3"/>
          <path d="M12 2v4c3.31 0 6 2.69 6 6h4c0-5.52-4.48-10-10-10z"/>
        </svg>
        Enviando...
      `;
      submitBtn.disabled = true;

      // Simulate submission (replace with real API call)
      setTimeout(function () {
        submitBtn.innerHTML = `
          <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" style="transform: none;" aria-hidden="true">
            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
          </svg>
          Mensagem Enviada!
        `;
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Reset after 3 seconds
        setTimeout(function () {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1500);
    });
  }

  /* ════════════════════════════════════════════════════════════
     PARALLAX — Subtle parallax on hero floating cards
     ════════════════════════════════════════════════════════════ */
  const floatCards = document.querySelectorAll('.hero-float-card');

  if (floatCards.length > 0 && window.matchMedia('(min-width: 769px)').matches) {
    document.addEventListener('mousemove', function (e) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      floatCards.forEach(function (card, index) {
        const factor = (index + 1) * 6;
        const translateX = x * factor;
        const translateY = y * factor;

        card.style.transform = 'translate(' + translateX + 'px, ' + translateY + 'px)';
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     PRELOADER — Hide after page load
     ════════════════════════════════════════════════════════════ */
  window.addEventListener('load', function () {
    document.body.classList.add('loaded');

    // Trigger initial scroll handler
    handleScroll();
  });

  /* ════════════════════════════════════════════════════════════
     CSS ANIMATION — Add spin keyframes dynamically
     ════════════════════════════════════════════════════════════ */
  const styleSheet = document.createElement('style');
  styleSheet.textContent = '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
  document.head.appendChild(styleSheet);

})();
