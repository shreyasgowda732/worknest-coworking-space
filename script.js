/**
 * WorkNest — Interactive Behavior & Accessible Validation
 * Handles mobile navigation, active section tracking, plan selection,
 * and client-side enquiry form validation (demonstration mode only).
 */

(function () {
  'use strict';

  /* ========================================================================
     1. DOM REFERENCES
     ======================================================================== */
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main > section[id]'));

  const choosePlanButtons = Array.from(document.querySelectorAll('.choose-plan-btn'));
  const pricingCards = Array.from(document.querySelectorAll('.pricing-card'));

  const enquiryForm = document.getElementById('enquiry-form');
  const successBanner = document.getElementById('form-success');
  const successSummary = document.getElementById('success-summary');
  const dismissSuccessBtn = document.getElementById('dismiss-success');

  const fields = {
    fullName: document.getElementById('full-name'),
    email: document.getElementById('email'),
    phone: document.getElementById('phone'),
    deskPlan: document.getElementById('desk-plan'),
    peopleCount: document.getElementById('people-count'),
    message: document.getElementById('message'),
  };

  /* ========================================================================
     2. MOBILE NAVIGATION & HEADER SCROLL STATE
     ======================================================================== */
  function setMobileMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('is-open', isOpen);
  }

  function initNavigation() {
    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', () => {
        const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenuOpen(!currentlyOpen);
      });

      // Close mobile menu when pressing Escape
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
          setMobileMenuOpen(false);
          navToggle.focus();
        }
      });

      // Close mobile menu when clicking outside the header
      document.addEventListener('click', (event) => {
        if (
          primaryNav.classList.contains('is-open') &&
          header &&
          !header.contains(event.target)
        ) {
          setMobileMenuOpen(false);
        }
      });

      // Reset mobile menu state when resizing to tablet/desktop width
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && primaryNav.classList.contains('is-open')) {
          setMobileMenuOpen(false);
        }
      });
    }

    // Smooth scroll for all in-page anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        event.preventDefault();
        setMobileMenuOpen(false);
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Subtle elevated shadow on sticky header when scrolled
    const updateHeaderScrollState = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', updateHeaderScrollState, { passive: true });
    updateHeaderScrollState();

    // Highlight active section link during scroll
    if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === activeHref;
              link.classList.toggle('is-active', matches);
            });
          });
        },
        {
          rootMargin: '-35% 0px -55% 0px',
          threshold: 0,
        }
      );

      sections.forEach((section) => observer.observe(section));
    }
  }

  /* ========================================================================
     3. DESK PLAN SELECTION SYNC
     ======================================================================== */
  function highlightSelectedPlanCard(planName) {
    pricingCards.forEach((card) => {
      const btn = card.querySelector('.choose-plan-btn');
      const matches = Boolean(btn && btn.dataset.plan === planName);
      card.classList.toggle('is-selected', matches);
    });
  }

  function initPlanSelection() {
    choosePlanButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedPlan = button.dataset.plan;
        if (!selectedPlan || !fields.deskPlan) return;

        fields.deskPlan.value = selectedPlan;
        highlightSelectedPlanCard(selectedPlan);
        clearFieldError('deskPlan');

        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Move focus into the form without interrupting the smooth scroll
        if (fields.fullName && !fields.fullName.value.trim()) {
          fields.fullName.focus({ preventScroll: true });
        } else {
          fields.deskPlan.focus({ preventScroll: true });
        }
      });
    });

    if (fields.deskPlan) {
      fields.deskPlan.addEventListener('change', () => {
        highlightSelectedPlanCard(fields.deskPlan.value);
      });
    }
  }

  /* ========================================================================
     4. FORM VALIDATION HELPERS
     ======================================================================== */
  const VALID_PLANS = new Set(['Hot Desk', 'Dedicated Desk', 'Private Cabin']);
  const NAME_PATTERN = /^[\p{L}\s.'-]{2,80}$/u;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /**
   * Normalizes and validates Indian mobile numbers:
   * Accepts 10-digit mobile numbers starting with 6-9,
   * optionally prefixed by +91, 91, or 0, with spaces or hyphens.
   */
  function isValidIndianMobile(rawValue) {
    const cleaned = rawValue.replace(/[\s()-]/g, '');
    return /^(?:\+?91|0)?[6-9]\d{9}$/.test(cleaned);
  }

  const fieldValidators = {
    fullName(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      if (!NAME_PATTERN.test(trimmed)) {
        return 'Please enter a valid name using letters and spaces only.';
      }
      return '';
    },

    email(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Please enter a valid email address (e.g., name@domain.com).';
      }
      return '';
    },

    phone(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter your Indian mobile number.';
      if (!isValidIndianMobile(trimmed)) {
        return 'Enter a valid 10-digit Indian mobile number starting with 6–9 (e.g., +91 98765 43210).';
      }
      return '';
    },

    deskPlan(value) {
      if (!value || !VALID_PLANS.has(value)) {
        return 'Please select a desk membership plan.';
      }
      return '';
    },

    peopleCount(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter the number of people.';
      const count = Number(trimmed);
      if (!Number.isInteger(count) || count < 1 || count > 100) {
        return 'Enter a whole number of people between 1 and 100.';
      }
      return '';
    },

    message(value) {
      const trimmed = value.trim();
      if (!trimmed) return 'Please enter a brief message about your workspace needs.';
      if (trimmed.length < 10) {
        return 'Message must be at least 10 characters so we can assist you properly.';
      }
      return '';
    },
  };

  function getErrorElement(fieldKey) {
    const input = fields[fieldKey];
    if (!input) return null;
    return document.getElementById(`${input.id}-error`);
  }

  function setFieldError(fieldKey, errorMessage) {
    const input = fields[fieldKey];
    const errorEl = getErrorElement(fieldKey);
    if (!input || !errorEl) return;

    const hasError = Boolean(errorMessage);
    input.classList.toggle('is-invalid', hasError);
    input.setAttribute('aria-invalid', String(hasError));
    errorEl.textContent = errorMessage;
  }

  function clearFieldError(fieldKey) {
    setFieldError(fieldKey, '');
  }

  function validateField(fieldKey) {
    const input = fields[fieldKey];
    const validator = fieldValidators[fieldKey];
    if (!input || !validator) return true;

    const errorMessage = validator(input.value);
    setFieldError(fieldKey, errorMessage);
    return errorMessage === '';
  }

  function showSuccessBanner(formData) {
    if (!successBanner || !successSummary) return;

    const peopleLabel = formData.peopleCount === 1 ? '1 person' : `${formData.peopleCount} people`;
    successSummary.textContent =
      `Thank you, ${formData.fullName}. Your enquiry for the ${formData.deskPlan} plan ` +
      `(${peopleLabel}) has been recorded locally for demonstration. No data was sent externally.`;

    successBanner.hidden = false;
    successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideSuccessBanner() {
    if (successBanner) {
      successBanner.hidden = true;
    }
  }

  function initFormValidation() {
    if (!enquiryForm) return;

    // Live re-validation after blur or once marked invalid
    Object.keys(fields).forEach((fieldKey) => {
      const input = fields[fieldKey];
      if (!input) return;

      const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventType, () => {
        if (input.classList.contains('is-invalid')) {
          validateField(fieldKey);
        }
      });

      input.addEventListener('blur', () => {
        if (input.value.trim() !== '' || input.classList.contains('is-invalid')) {
          validateField(fieldKey);
        }
      });
    });

    if (dismissSuccessBtn) {
      dismissSuccessBtn.addEventListener('click', hideSuccessBanner);
    }

    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      hideSuccessBanner();

      let firstInvalidInput = null;
      let isFormValid = true;

      Object.keys(fields).forEach((fieldKey) => {
        const valid = validateField(fieldKey);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidInput) {
            firstInvalidInput = fields[fieldKey];
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidInput) {
          firstInvalidInput.focus();
        }
        return;
      }

      const submissionSnapshot = {
        fullName: fields.fullName.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        deskPlan: fields.deskPlan.value,
        peopleCount: Number(fields.peopleCount.value.trim()),
        message: fields.message.value.trim(),
      };

      enquiryForm.reset();
      Object.keys(fields).forEach(clearFieldError);
      highlightSelectedPlanCard('');
      showSuccessBanner(submissionSnapshot);
    });
  }

  /* ========================================================================
     5. INITIALIZE APPLICATION
     ======================================================================== */
  initNavigation();
  initPlanSelection();
  initFormValidation();
})();
