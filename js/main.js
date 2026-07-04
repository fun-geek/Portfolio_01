/* ============================================
   PORTFOLIO — MEGHNA CHATTERJEE
   Main Application — Animations & Interactions
   ============================================ */

(function () {
  'use strict';

  // ─── Wait for all scripts to load ───
  window.addEventListener('load', init);

  function init() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initialize modules
    initPreloader();
  }

  // ─── PRELOADER ───
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    const preloaderText = document.getElementById('preloaderText');

    if (!preloader) return initApp();

    // Animate preloader text
    const chars = preloaderText.textContent.split('');
    preloaderText.innerHTML = chars.map(c =>
      c === ' ' ? ' ' : `<span class="char">${c}</span>`
    ).join('');

    const charEls = preloaderText.querySelectorAll('.char');

    gsap.to(charEls, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.06,
      ease: 'power3.out',
      onComplete: () => {
        gsap.to(preloader, {
          opacity: 0,
          duration: 0.6,
          delay: 0.4,
          ease: 'power2.inOut',
          onComplete: () => {
            preloader.classList.add('is-hidden');
            initApp();
          }
        });
      }
    });
  }

  // ─── MAIN APP ───
  function initApp() {
    initLenis();
    initCursor();
    initNavbar();
    initScrollProgress();
    initHeroAnimations();
    initFloatingLabels();
    initTextSplitReveals();
    initSectionReveals();
    initTimelineAnimations();
    initProjectAnimations();
    initCardAnimations();
    initCounters();
    initMagneticButtons();
    initCardTilt();
    initMobileMenu();
    initBackToTop();
  }

  // ─── LENIS SMOOTH SCROLLING ───
  let lenis;

  function initLenis() {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Handle anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });
  }

  // ─── CUSTOM CURSOR ───
  function initCursor() {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const cursor = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursorDot');
    if (!cursor || !cursorDot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let dotX = 0, dotY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.classList.add('is-active');
      cursorDot.classList.add('is-active');
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-active');
      cursorDot.classList.remove('is-active');
    });

    // Hover states
    const interactiveEls = document.querySelectorAll('a, button, .btn, .project-card, .ai-card, .skill-card, .timeline-card, .hero-label, input, textarea');

    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (el.matches('a, button, .btn, .hero-label')) {
          cursor.classList.add('is-link');
        } else {
          cursor.classList.add('is-hover');
        }
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('is-hover', 'is-link');
      });
    });

    // Smooth cursor follow
    function updateCursor() {
      const speed = 0.15;
      const dotSpeed = 0.5;

      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;
      dotX += (mouseX - dotX) * dotSpeed;
      dotY += (mouseY - dotY) * dotSpeed;

      cursor.style.transform = `translate(${cursorX - 20}px, ${cursorY - 20}px)`;
      cursorDot.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`;

      requestAnimationFrame(updateCursor);
    }
    updateCursor();
  }

  // ─── NAVBAR ───
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    ScrollTrigger.create({
      start: 'top -100',
      end: 99999,
      toggleClass: { className: 'is-scrolled', targets: navbar }
    });
  }

  // ─── SCROLL PROGRESS ───
  function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;

    gsap.to(progressBar, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      }
    });
  }

  // ─── HERO ANIMATIONS ───
  function initHeroAnimations() {
    const heroLines = document.querySelectorAll('.hero-line');
    if (!heroLines.length) return;

    const tl = gsap.timeline({ delay: 0.2 });

    // Split each line and animate words
    heroLines.forEach((line, i) => {
      if (typeof SplitType !== 'undefined') {
        const split = new SplitType(line, { types: 'words' });
        tl.from(split.words, {
          y: '110%',
          rotateX: -80,
          opacity: 0,
          duration: 1,
          ease: 'power4.out',
          stagger: 0.08,
        }, i * 0.12);
      } else {
        tl.from(line, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        }, i * 0.15);
      }
    });

    // Animate CTAs
    tl.from('.hero-cta .btn', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
    }, '-=0.4');

    // Animate stats
    tl.from('.hero-stat', {
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power3.out',
    }, '-=0.4');

    // Animate Hero Illustration
    const heroIllustration = document.querySelector('.hero-illustration-wrap');
    if (heroIllustration) {
      tl.from(heroIllustration, {
        scale: 0.9,
        opacity: 0,
        rotation: -5,
        duration: 1,
        ease: 'power3.out',
      }, '-=0.8');
    }

    // Background text parallax
    const bgText = document.querySelector('.hero-bg-text');
    if (bgText) {
      gsap.to(bgText, {
        y: -100,
        rotation: -5,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });
    }

    // Scroll indicator
    gsap.from('.hero-scroll', {
      opacity: 0,
      y: -10,
      duration: 1,
      delay: 2.5,
      ease: 'power2.out'
    });
  }

  // ─── FLOATING LABELS ───
  function initFloatingLabels() {
    const labels = document.querySelectorAll('.hero-label');
    if (!labels.length) return;

    // Fade in labels with stagger
    gsap.to(labels, {
      opacity: 1,
      duration: 0.6,
      stagger: { each: 0.1, from: 'random' },
      delay: 1.2,
      ease: 'power2.out',
    });

    // Float animation for each label
    labels.forEach((label, i) => {
      const yAmount = 8 + Math.random() * 12;
      const xAmount = 3 + Math.random() * 6;
      const duration = 3 + Math.random() * 2;

      gsap.to(label, {
        y: `+=${yAmount}`,
        x: `+=${xAmount}`,
        duration: duration,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      });
    });
  }

  // ─── TEXT SPLIT REVEALS ───
  function initTextSplitReveals() {
    if (typeof SplitType === 'undefined') return;

    const titles = document.querySelectorAll('[data-split-lines]');

    titles.forEach(title => {
      const split = new SplitType(title, { types: 'lines, words' });

      // Wrap lines for overflow hidden
      split.lines.forEach(line => {
        const wrapper = document.createElement('div');
        wrapper.style.overflow = 'hidden';
        wrapper.style.display = 'block';
        line.parentNode.insertBefore(wrapper, line);
        wrapper.appendChild(line);
      });

      gsap.from(split.lines, {
        y: '100%',
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    });
  }

  // ─── SECTION REVEALS ───
  function initSectionReveals() {
    // Section labels
    gsap.utils.toArray('.section-label').forEach(label => {
      gsap.from(label, {
        x: -30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: label,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      });
    });

    // Section subtitles
    gsap.utils.toArray('.section-subtitle, .about-tagline, .about-text p, .contact-subtitle').forEach(el => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none',
        }
      });
    });

    // About pullquote
    const pullquote = document.querySelector('.about-pullquote');
    if (pullquote) {
      gsap.from(pullquote, {
        x: -40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: pullquote,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }
  }

  // ─── TIMELINE ANIMATIONS ───
  function initTimelineAnimations() {
    const items = document.querySelectorAll('.timeline-item');

    items.forEach((item, i) => {
      const card = item.querySelector('.timeline-card');
      const date = item.querySelector('.timeline-date');
      const dot = item.querySelector('.timeline-dot');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: 'top 82%',
          toggleActions: 'play none none none',
        }
      });

      if (dot) {
        tl.from(dot, {
          scale: 0,
          duration: 0.4,
          ease: 'back.out(1.7)',
        });
      }

      if (date) {
        tl.from(date, {
          x: -20,
          opacity: 0,
          duration: 0.5,
          ease: 'power3.out',
        }, '-=0.2');
      }

      if (card) {
        tl.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        }, '-=0.3');
      }
    });
  }

  // ─── PROJECT ANIMATIONS ───
  function initProjectAnimations() {
    const cards = document.querySelectorAll('.project-card');

    cards.forEach((card) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    });
  }

  // ─── CARD ANIMATIONS (AI, Skills, Education) ───
  function initCardAnimations() {
    // AI cards
    const aiCards = document.querySelectorAll('.ai-card');
    if (aiCards.length) {
      gsap.from(aiCards, {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: { each: 0.04, grid: 'auto', from: 'start' },
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ai-grid',
          start: 'top 82%',
          toggleActions: 'play none none none',
        }
      });
    }

    // Skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length) {
      gsap.from(skillCards, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 82%',
          toggleActions: 'play none none none',
        }
      });
    }

    // Achievement items
    const achieveItems = document.querySelectorAll('.achievement-item');
    if (achieveItems.length) {
      gsap.from(achieveItems, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.achievements-grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }

    // Education cards
    const eduCards = document.querySelectorAll('.edu-card');
    if (eduCards.length) {
      gsap.from(eduCards, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.education-grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }

    // Contact form + info
    const contactForm = document.querySelector('.contact-form');
    const contactInfo = document.querySelector('.contact-info');
    if (contactForm) {
      gsap.from(contactForm, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }
    if (contactInfo) {
      gsap.from(contactInfo, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.contact-grid',
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      });
    }
  }

  // ─── ANIMATED COUNTERS ───
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');

    counters.forEach(counter => {
      const target = parseFloat(counter.dataset.counter);
      const decimals = parseInt(counter.dataset.decimals) || 0;
      const suffix = counter.dataset.suffix || '';
      const duration = target > 100 ? 2 : 1.5;

      const obj = { value: 0 };

      ScrollTrigger.create({
        trigger: counter,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            value: target,
            duration: duration,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = obj.value.toFixed(decimals) + suffix;
            }
          });
        }
      });
    });
  }

  // ─── MAGNETIC BUTTONS ───
  function initMagneticButtons() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const magnetics = document.querySelectorAll('.magnetic');

    magnetics.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
        });
      });
    });
  }

  // ─── CARD TILT ───
  function initCardTilt() {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const tiltCards = document.querySelectorAll('.project-card, .skill-card, .edu-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const rotateX = (y - 0.5) * -6;
        const rotateY = (x - 0.5) * 6;

        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          transformPerspective: 800,
          duration: 0.4,
          ease: 'power2.out',
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: 'power2.out',
        });
      });
    });
  }

  // ─── MOBILE MENU ───
  function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('is-open');
      toggle.classList.toggle('is-active');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // Close on link click
    links.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!links.contains(e.target) && !toggle.contains(e.target)) {
        links.classList.remove('is-open');
        toggle.classList.remove('is-active');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ─── BACK TO TOP ───
  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    btn.addEventListener('click', () => {
      if (lenis) {
        lenis.scrollTo(0, { duration: 2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

})();
