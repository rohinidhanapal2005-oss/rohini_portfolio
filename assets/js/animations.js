/* ==========================================================================
   Rohini Dhanapal — GSAP, ScrollTrigger & Lenis Animation System
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  function initScrollProgress() {
    const progressEl = document.getElementById('scrollProgress');
    if (!progressEl) return;

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  function initCustomCursor() {
    if (isTouchDevice || prefersReducedMotion) return;

    const dot = document.getElementById('cursorDot');
    const follower = document.getElementById('cursorFollower');
    const labelEl = document.getElementById('cursorLabel');
    if (!dot || !follower) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let followerX = mouseX;
    let followerY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    const loop = () => {
      followerX += (mouseX - followerX) * 0.16;
      followerY += (mouseY - followerY) * 0.16;
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      window.requestAnimationFrame(loop);
    };
    window.requestAnimationFrame(loop);

    // Interactive targets
    document.querySelectorAll('a, button, .capability-card, .tool-card').forEach((el) => {
      el.addEventListener('mouseenter', () => follower.classList.add('is-hovering'));
      el.addEventListener('mouseleave', () => follower.classList.remove('is-hovering'));
    });

    // Visual Archive view label
    document.querySelectorAll('.archive-item, .visual-marquee-track img').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (labelEl) labelEl.textContent = 'View';
        follower.classList.add('has-label');
      });
      el.addEventListener('mouseleave', () => {
        follower.classList.remove('has-label');
        if (labelEl) labelEl.textContent = '';
      });
    });
  }

  function initMagneticButtons() {
    if (isTouchDevice || prefersReducedMotion) return;

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      const strength = parseFloat(btn.getAttribute('data-magnetic')) || 0.25;

      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  function initMouseParallax() {
    if (isTouchDevice || prefersReducedMotion) return;
    const items = document.querySelectorAll('[data-parallax-mouse]');
    if (!items.length) return;

    window.addEventListener('mousemove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      items.forEach((el) => {
        const factor = parseFloat(el.getAttribute('data-parallax-mouse')) || 12;
        if (window.gsap) {
          window.gsap.to(el, {
            x: nx * factor,
            y: ny * factor,
            duration: 0.9,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        } else {
          el.style.transform = `translate3d(${nx * factor}px, ${ny * factor}px, 0)`;
        }
      });
    });
  }

  function splitTextForChars(el) {
    if (!el || el.dataset.splitDone) return [];
    const text = el.textContent.trim();
    el.dataset.splitDone = 'true';
    el.innerHTML = '';
    const chars = [];

    for (const ch of text) {
      if (ch === ' ') {
        el.appendChild(document.createTextNode(' '));
        continue;
      }
      const wrap = document.createElement('span');
      wrap.className = 'split-char-wrap';
      const span = document.createElement('span');
      span.className = 'split-char';
      span.textContent = ch;
      wrap.appendChild(span);
      el.appendChild(wrap);
      chars.push(span);
    }

    return chars;
  }

  function splitWordsForReveal(el) {
    if (!el || el.dataset.wordsDone) return [];
    const words = el.textContent.trim().split(/\s+/);
    el.dataset.wordsDone = 'true';
    el.innerHTML = '';

    return words.map((word) => {
      const span = document.createElement('span');
      span.className = 'word-token';
      span.textContent = word;
      el.appendChild(span);
      return span;
    });
  }

  function initLenisAndGsap() {
    if (prefersReducedMotion) return;

    // 1. Lenis Smooth Scroll
    if (typeof window.Lenis === 'function') {
      const lenis = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5
      });

      window.__lenisInstance = lenis;

      if (window.gsap && window.ScrollTrigger) {
        lenis.on('scroll', window.ScrollTrigger.update);
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      } else {
        const raf = (time) => {
          lenis.raf(time);
          window.requestAnimationFrame(raf);
        };
        window.requestAnimationFrame(raf);
      }
    }

    // 2. GSAP & ScrollTrigger Animations (with safe fallback if CDN blocked)
    if (!window.gsap || !window.ScrollTrigger) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Character-by-character reveals
    document.querySelectorAll('[data-split-chars]').forEach((el) => {
      const chars = splitTextForChars(el);
      if (!chars.length) return;

      const inHero = Boolean(el.closest('.hero-section, .subpage-hero'));
      if (inHero) {
        gsap.from(chars, {
          yPercent: 110,
          opacity: 0,
          duration: 0.9,
          stagger: 0.045,
          ease: 'power4.out',
          delay: 0.15,
          clearProps: 'transform,opacity'
        });
      } else {
        gsap.from(chars, {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.04,
          ease: 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true
          }
        });
      }
    });

    // Hero Staggered Text + Portrait Mask Reveal
    const heroStaggers = document.querySelectorAll('.hero-stagger');
    if (heroStaggers.length) {
      gsap.from(heroStaggers, {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.25,
        clearProps: 'transform,opacity'
      });
    }

    const portraitMask = document.querySelector('.hero-portrait-mask');
    if (portraitMask) {
      gsap.from(portraitMask, {
        clipPath: 'inset(100% 0% 0% 0%)',
        scale: 1.06,
        duration: 1.1,
        ease: 'power4.out',
        delay: 0.2,
        clearProps: 'clipPath,transform'
      });
    }

    const heroFloats = document.querySelectorAll('.hero-float-card');
    if (heroFloats.length) {
      gsap.from(heroFloats, {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.4,
        clearProps: 'opacity'
      });
    }

    // Word-by-word scroll reveal
    document.querySelectorAll('[data-reveal-words]').forEach((el) => {
      const words = splitWordsForReveal(el);
      if (!words.length) return;

      gsap.from(words, {
        opacity: 0.18,
        y: 10,
        stagger: 0.02,
        duration: 0.5,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom 55%',
          scrub: 0.6
        }
      });
    });

    // Line / Editorial block reveals
    document.querySelectorAll('[data-reveal-lines]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        }
      });
    });

    // Clip-path image reveals
    document.querySelectorAll('[data-clip-reveal]').forEach((el) => {
      gsap.from(el, {
        clipPath: 'inset(14% 0% 14% 0% round 28px)',
        opacity: 0.6,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'clipPath,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Capabilities Stagger
    const capCards = document.querySelectorAll('.capability-card');
    if (capCards.length) {
      gsap.from(capCards, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'opacity',
        scrollTrigger: {
          trigger: '.capabilities-grid',
          start: 'top 86%',
          once: true
        }
      });
    }

    // Visual Archive Asymmetrical Column Parallax (Desktop only)
    if (window.innerWidth > 1024) {
      document.querySelectorAll('[data-parallax-col]').forEach((col) => {
        const delta = parseFloat(col.getAttribute('data-parallax-col')) || -40;
        gsap.to(col, {
          y: delta,
          ease: 'none',
          scrollTrigger: {
            trigger: '.archive-columns',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        });
      });
    }

    // Toolkit Stagger
    const toolCards = document.querySelectorAll('.tool-card');
    if (toolCards.length) {
      gsap.from(toolCards, {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.toolkit-grid',
          start: 'top 88%',
          once: true
        }
      });
    }

    // Timeline Line Draw & Item Stagger
    document.querySelectorAll('.timeline-line-fill').forEach((line) => {
      gsap.from(line, {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: line.closest('.timeline-list'),
          start: 'top 80%',
          end: 'bottom 65%',
          scrub: 0.5
        }
      });
    });

    document.querySelectorAll('.timeline-item').forEach((item) => {
      gsap.from(item, {
        x: -18,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Footer Oversized Reveal
    const footerBrand = document.querySelector('.footer-oversized-brand span');
    if (footerBrand) {
      gsap.from(footerBrand, {
        y: 60,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 90%',
          once: true
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initCustomCursor();
    initMagneticButtons();
    initMouseParallax();
    initLenisAndGsap();
  });
})();

