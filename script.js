/* =========================================
   RENOVA — Reform Company LP — JavaScript
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Loading --- */
  const loading = document.getElementById('loading');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loading.classList.add('is-hidden');
    }, 800);
  });

  // Fallback: hide loading after 2s even if load event already fired
  setTimeout(() => {
    loading.classList.add('is-hidden');
  }, 2000);

  /* --- Fixed Header Scroll --- */
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  const handleHeaderScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* --- Hamburger Menu --- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('headerNav');

  burger.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    nav.classList.toggle('is-open');
    document.body.style.overflow = nav.classList.contains('is-open') ? 'hidden' : '';
  });

  // Close menu on link click
  nav.querySelectorAll('.header__nav-link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-active');
      nav.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });

  /* --- Smooth Scroll --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      const headerHeight = header.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    });
  });

  /* --- Scroll Reveal (IntersectionObserver) --- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --- Counter Animation --- */
  const statNums = document.querySelectorAll('.hero__stat-num[data-count]');
  let counterFired = false;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.count);
    const decimal = parseInt(el.dataset.decimal) || 0;
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      if (decimal > 0) {
        el.textContent = current.toFixed(decimal);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        if (decimal > 0) {
          el.textContent = target.toFixed(decimal);
        } else {
          el.textContent = target.toLocaleString();
        }
      }
    };

    requestAnimationFrame(update);
  };

  const statsSection = document.querySelector('.hero__stats');
  if (statsSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counterFired) {
          counterFired = true;
          statNums.forEach(el => animateCounter(el));
          counterObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    counterObserver.observe(statsSection);
  }

  /* --- FAQ Accordion --- */
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq__question');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all
      faqItems.forEach(faq => {
        faq.classList.remove('is-open');
        faq.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if it was closed)
      if (!isOpen) {
        item.classList.add('is-open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --- Form Validation --- */
  const contactForm = document.getElementById('contactForm');
  const successModal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOverlay = successModal ? successModal.querySelector('.modal__overlay') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Clear previous errors
      contactForm.querySelectorAll('.contact__error').forEach(el => {
        el.textContent = '';
      });
      contactForm.querySelectorAll('.is-error').forEach(el => {
        el.classList.remove('is-error');
      });

      // Name validation
      const nameInput = document.getElementById('contact-name');
      const nameError = document.getElementById('contact-name-error');
      if (!nameInput.value.trim()) {
        nameError.textContent = 'お名前を入力してください。';
        nameInput.classList.add('is-error');
        isValid = false;
      }

      // Phone validation
      const telInput = document.getElementById('contact-tel');
      const telError = document.getElementById('contact-tel-error');
      const telValue = telInput.value.replace(/[-\s]/g, '');
      if (!telInput.value.trim()) {
        telError.textContent = '電話番号を入力してください。';
        telInput.classList.add('is-error');
        isValid = false;
      } else if (!/^[0-9]+$/.test(telValue)) {
        telError.textContent = '電話番号は数字のみで入力してください。';
        telInput.classList.add('is-error');
        isValid = false;
      }

      // Email validation
      const emailInput = document.getElementById('contact-email');
      const emailError = document.getElementById('contact-email-error');
      if (!emailInput.value.trim()) {
        emailError.textContent = 'メールアドレスを入力してください。';
        emailInput.classList.add('is-error');
        isValid = false;
      } else if (!emailInput.value.includes('@')) {
        emailError.textContent = '正しいメールアドレスを入力してください。';
        emailInput.classList.add('is-error');
        isValid = false;
      }

      // Reform type validation
      const reformSelect = document.getElementById('contact-reform');
      const reformError = document.getElementById('contact-reform-error');
      if (!reformSelect.value) {
        reformError.textContent = 'リフォーム種別を選択してください。';
        reformSelect.classList.add('is-error');
        isValid = false;
      }

      // Privacy checkbox validation
      const privacyCheck = document.getElementById('contact-privacy');
      const privacyError = document.getElementById('contact-privacy-error');
      if (!privacyCheck.checked) {
        privacyError.textContent = 'プライバシーポリシーへの同意が必要です。';
        isValid = false;
      }

      if (isValid) {
        // Show success modal
        successModal.classList.add('is-active');
        document.body.style.overflow = 'hidden';
        // Reset form
        contactForm.reset();
      } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.is-error');
        if (firstError) {
          const headerHeight = header.offsetHeight;
          const targetPos = firstError.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      }
    });
  }

  // Close modal
  const closeModal = () => {
    successModal.classList.remove('is-active');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

});
