/**
 * Counsel and Chambers — Advocates & Legal Consultants
 * Modular Vanilla JavaScript (ES2020+, Zero Frameworks)
 * Handles: Sticky Header, Dropdowns, Mobile Menu, Smooth Scroll,
 * Searchable Practice Areas, FAQ Accordion, Testimonial Slider,
 * Consultation Form Validation, Active Nav Highlight, Scroll Reveal, Back-to-Top.
 */

(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  /* --------------------------------------------------------------------------
     1. Active Navigation Highlighting
     -------------------------------------------------------------------------- */
  function initActiveNav() {
    const rawPath = window.location.pathname.split('/').pop() || 'index.html';
    const currentFile = rawPath === '' ? 'index.html' : rawPath;

    const practicePages = new Set([
      'practice-areas.html',
      'corporate-law.html',
      'civil-litigation.html',
      'criminal-law.html',
      'family-law.html',
      'property-law.html',
      'banking-finance-law.html',
      'consumer-protection-law.html',
      'employment-labour-law.html',
      'intellectual-property-law.html',
      'arbitration-dispute-resolution.html'
    ]);

    document.querySelectorAll('.nav-link, .nav-mobile__link, .dropdown-menu__link, .sidebar-links a').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const target = href.split('#')[0] || 'index.html';
      if (target === currentFile) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });

    if (practicePages.has(currentFile)) {
      document.querySelectorAll('.nav-dropdown-toggle').forEach((btn) => {
        btn.classList.add('is-active');
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Sticky Header & Back-to-Top Visibility
     -------------------------------------------------------------------------- */
  function initScrollControls() {
    const header = document.querySelector('.site-header');
    const backToTop = document.getElementById('backToTop');

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', y > 16);
      }
      if (backToTop) {
        backToTop.classList.toggle('is-visible', y > 380);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. Desktop Dropdown & Responsive Mobile Navigation
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const dropdownItem = document.querySelector('.nav-item--dropdown');
    const dropdownToggle = document.querySelector('.nav-dropdown-toggle');

    if (dropdownItem && dropdownToggle) {
      dropdownToggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = dropdownItem.classList.toggle('is-open');
        dropdownToggle.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (e) => {
        if (!dropdownItem.contains(e.target)) {
          dropdownItem.classList.remove('is-open');
          dropdownToggle.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropdownItem.classList.remove('is-open');
          dropdownToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const mobileBtn = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobilePracticeToggle = document.getElementById('mobilePracticeToggle');
    const mobilePracticeList = document.getElementById('mobilePracticeList');

    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
        mobileBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      });

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileNav.classList.remove('is-open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (mobilePracticeToggle && mobilePracticeList) {
      mobilePracticeToggle.addEventListener('click', () => {
        const isOpen = mobilePracticeList.classList.toggle('is-open');
        mobilePracticeToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }
  }

  /* --------------------------------------------------------------------------
     4. Smooth Anchor Scrolling
     -------------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerOffset = 84;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Searchable & Filterable Practice Areas
     -------------------------------------------------------------------------- */
  function initPracticeSearch() {
    const searchInput = document.getElementById('practiceSearch');
    const filterButtons = document.querySelectorAll('.filter-tab[data-filter]');
    const cards = document.querySelectorAll('.practice-card[data-category]');
    const emptyState = document.getElementById('practiceEmpty');
    const resetBtn = document.getElementById('practiceResetBtn');

    if (!cards.length) return;

    let activeFilter = 'all';
    let searchTerm = '';

    function updateGrid() {
      let visibleCount = 0;
      const query = searchTerm.trim().toLowerCase();

      cards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        const keywords = (card.getAttribute('data-keywords') || '').toLowerCase();
        const text = card.textContent.toLowerCase();

        const matchesCategory = activeFilter === 'all' || category.includes(activeFilter);
        const matchesQuery = !query || text.includes(query) || keywords.includes(query);
        const show = matchesCategory && matchesQuery;

        card.style.display = show ? 'flex' : 'none';
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        updateGrid();
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        updateGrid();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchTerm = '';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-filter') === 'all');
        });
        updateGrid();
      });
    }
  }

  /* --------------------------------------------------------------------------
     6. FAQ Accordion
     -------------------------------------------------------------------------- */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        faqItems.forEach((other) => {
          other.classList.remove('is-open');
          const otherBtn = other.querySelector('.faq-question');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        });

        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     7. Testimonial Carousel
     -------------------------------------------------------------------------- */
  function initTestimonialSlider() {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.getElementById('testimonialPrev');
    const nextBtn = document.getElementById('testimonialNext');

    if (!slides.length) return;

    let currentIndex = 0;

    function showSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        const active = idx === currentIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIndex);
        dot.setAttribute('aria-pressed', String(idx === currentIndex));
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => showSlide(idx));
    });

    showSlide(0);
  }

  /* --------------------------------------------------------------------------
     8. Consultation Enquiry Form Validation
     -------------------------------------------------------------------------- */
  function initConsultationForm() {
    const forms = document.querySelectorAll('.js-consultation-form');
    if (!forms.length) return;

    forms.forEach((form) => {
      const feedbackEl = form.querySelector('.form-feedback');

      function setFieldError(input, message) {
        const group = input.closest('.form-group');
        const errEl = group ? group.querySelector('.form-error') : null;
        if (message) {
          input.classList.add('is-invalid');
          input.setAttribute('aria-invalid', 'true');
          if (errEl) {
            errEl.textContent = message;
            errEl.classList.add('is-visible');
          }
          return false;
        } else {
          input.classList.remove('is-invalid');
          input.setAttribute('aria-invalid', 'false');
          if (errEl) {
            errEl.textContent = '';
            errEl.classList.remove('is-visible');
          }
          return true;
        }
      }

      function validateField(input) {
        const name = input.getAttribute('name');
        const value = input.value.trim();

        if (name === 'fullName') {
          if (value.length < 2) return setFieldError(input, 'Please enter your full name (at least 2 characters).');
          return setFieldError(input, '');
        }

        if (name === 'mobile') {
          const digits = value.replace(/[\s\-()+]/g, '');
          if (!/^\d{10,15}$/.test(digits)) {
            return setFieldError(input, 'Please enter a valid 10 to 15 digit mobile number.');
          }
          return setFieldError(input, '');
        }

        if (name === 'email') {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(value)) {
            return setFieldError(input, 'Please enter a valid email address.');
          }
          return setFieldError(input, '');
        }

        if (name === 'practiceArea' || name === 'consultationMethod') {
          if (!value) {
            return setFieldError(input, 'Please make a selection.');
          }
          return setFieldError(input, '');
        }

        if (name === 'matterDescription') {
          if (value.length < 15) {
            return setFieldError(input, 'Please provide a brief summary of at least 15 characters.');
          }
          return setFieldError(input, '');
        }

        return true;
      }

      form.querySelectorAll('.form-control').forEach((input) => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
          if (input.classList.contains('is-invalid')) {
            validateField(input);
          }
        });
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();

        const fields = Array.from(form.querySelectorAll('.form-control[required]'));
        let allValid = true;
        let firstInvalid = null;

        fields.forEach((field) => {
          const valid = validateField(field);
          if (!valid) {
            allValid = false;
            if (!firstInvalid) firstInvalid = field;
          }
        });

        if (!allValid) {
          if (firstInvalid) firstInvalid.focus();
          if (feedbackEl) {
            feedbackEl.className = 'form-feedback form-feedback--error is-visible';
            feedbackEl.innerHTML = '<strong>Please review the highlighted fields.</strong> All required consultation details must be completed accurately before preparing your enquiry.';
          }
          return;
        }

        const data = {
          fullName: form.querySelector('[name="fullName"]').value.trim(),
          mobile: form.querySelector('[name="mobile"]').value.trim(),
          email: form.querySelector('[name="email"]').value.trim(),
          practiceArea: form.querySelector('[name="practiceArea"]').value,
          consultationMethod: form.querySelector('[name="consultationMethod"]').value,
          matterDescription: form.querySelector('[name="matterDescription"]').value.trim()
        };

        const summaryText = [
          'LEGAL CONSULTATION ENQUIRY DRAFT',
          `Name: ${data.fullName}`,
          `Mobile: ${data.mobile}`,
          `Email: ${data.email}`,
          `Practice Area: ${data.practiceArea}`,
          `Preferred Method: ${data.consultationMethod}`,
          `Brief Summary: ${data.matterDescription}`
        ].join('\n');

        if (feedbackEl) {
          feedbackEl.className = 'form-feedback form-feedback--success is-visible';
          feedbackEl.innerHTML = `
            <strong>Enquiry details validated.</strong>
            <p style="margin-top:6px;">No automated transmission occurred because this static site has not been connected to a live server or form endpoint yet. Submitting an enquiry does not establish an advocate-client relationship.</p>
            <div class="form-feedback__actions">
              <button type="button" class="btn btn--navy btn--sm js-copy-draft">Copy Enquiry Summary</button>
              <a class="btn btn--outline-navy btn--sm" href="mailto:consultations@counselandchambers.example?subject=${encodeURIComponent('Consultation Request: ' + data.practiceArea)}&body=${encodeURIComponent(summaryText)}">Open in Email Client</a>
            </div>
          `;

          const copyBtn = feedbackEl.querySelector('.js-copy-draft');
          if (copyBtn && navigator.clipboard) {
            copyBtn.addEventListener('click', () => {
              navigator.clipboard.writeText(summaryText).then(() => {
                copyBtn.textContent = 'Summary Copied';
              }).catch(() => {
                copyBtn.textContent = 'Copy Unavailable';
              });
            });
          }
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. Searchable & Filterable Case Studies
     -------------------------------------------------------------------------- */
  function initCaseStudyFilter() {
    const searchInput = document.getElementById('caseSearch');
    const filterButtons = document.querySelectorAll('.filter-tab[data-case-filter]');
    const cards = document.querySelectorAll('.case-detail[data-case-category]');
    const emptyState = document.getElementById('caseEmpty');
    const resetBtn = document.getElementById('caseResetBtn');

    if (!cards.length) return;

    let activeFilter = 'all';
    let searchTerm = '';

    function updateCases() {
      let visibleCount = 0;
      const query = searchTerm.trim().toLowerCase();

      cards.forEach((card) => {
        const category = card.getAttribute('data-case-category') || '';
        const keywords = (card.getAttribute('data-case-keywords') || '').toLowerCase();
        const text = card.textContent.toLowerCase();

        const matchesCategory = activeFilter === 'all' || category.includes(activeFilter);
        const matchesQuery = !query || text.includes(query) || keywords.includes(query);
        const show = matchesCategory && matchesQuery;

        card.style.display = show ? 'block' : 'none';
        if (show) visibleCount += 1;
      });

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        updateCases();
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeFilter = btn.getAttribute('data-case-filter') || 'all';
        updateCases();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeFilter = 'all';
        searchTerm = '';
        if (searchInput) searchInput.value = '';
        filterButtons.forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-case-filter') === 'all');
        });
        updateCases();
      });
    }
  }

  /* --------------------------------------------------------------------------
     10. Scroll Reveal Animation (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Initialize All Modules
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initScrollControls();
    initNavigation();
    initSmoothScroll();
    initPracticeSearch();
    initCaseStudyFilter();
    initFaqAccordion();
    initTestimonialSlider();
    initConsultationForm();
    initScrollReveal();
  });
})();
