/* ==========================================================================
   Rohini Dhanapal — Core Interactive Functionality (main.js)
   ========================================================================== */

(function () {
  'use strict';

  const PROJECT_DATA = {
    zenvy: {
      category: 'UI/UX Case Study · 12/2025 – 02/2026',
      title: 'Zenvy – AI Lifestyle & Wellness App',
      image: 'assets/images/home_screen.png',
      summary:
        'A mobile wellness application designed across 15+ screens to help users track daily moods, build consistent habits, and gain personalized wellness insights through AI-driven recommendations.',
      highlights: [
        'Conducted user surveys to identify key pain points in existing wellness apps and defined the core problem statement.',
        'Developed 2 detailed user personas and an empathy map to align every screen with real user motivations.',
        'Mapped the end-to-end UX process — research, ideation, information architecture, user flows, wireframing, and prototyping.',
        'Created low-fidelity and high-fidelity wireframes for 15+ screens including onboarding, mood tracking, habit analytics, and dashboards.',
        'Built a cohesive, responsive Figma design system covering typography, color hierarchy, and reusable UI components.'
      ],
      tools: 'Figma · User Research · Personas · Empathy Mapping · Wireframing · Prototyping',
      primaryUrl: 'https://www.behance.net/gallery/248032171/Zenvy-AI-Wellness-Lifestyle-App',
      primaryLabel: 'Open Behance Case Study'
    },
    autoride: {
      category: 'Website UI Design · Concept Study',
      title: 'AUTO RIDE',
      image: 'assets/images/car.jpg',
      summary:
        'A clean, structured automotive website interface designed in Adobe Photoshop — focused on grid alignment, sharp typography contrast, product spotlighting, and clear visual hierarchy.',
      highlights: [
        'Structured a high-impact automotive hero layout balancing vehicle photography with scannable specification blocks.',
        'Refined typographic pairing and contrast ratios for quick visual scanning across landing sections.',
        'Established consistent spacing, alignment, and call-to-action placement for intuitive navigation.'
      ],
      tools: 'Adobe Photoshop · Grid Alignment · Visual Hierarchy · Web UI',
      primaryUrl: 'https://www.behance.net/gallery/234460885/AUTO-RIDE',
      primaryLabel: 'View on Behance'
    },
    ableton: {
      category: 'Frontend Build · HTML5 & CSS3',
      title: 'Ableton Website Recreation',
      image: 'assets/images/screenshot_2026-04-13_202915.png',
      summary:
        'A faithful frontend recreation of the Ableton editorial website built from scratch using semantic HTML5 and CSS3 — matching asymmetrical gallery layouts, proportions, and responsiveness.',
      highlights: [
        'Implemented multi-column editorial grids and overlapping media compositions using CSS Grid and Flexbox.',
        'Maintained accurate typographic scale, color blocks, and section spacing across desktop and mobile viewports.',
        'Delivered clean, semantic HTML markup structured for maintainability and accessibility.'
      ],
      tools: 'HTML5 · CSS3 · Flexbox & CSS Grid · Responsive Web Design',
      primaryUrl: 'https://rohinidhanapal2005-oss.github.io/portfolio/ableton.html',
      primaryLabel: 'Open Live Demo'
    },
    monogram: {
      category: 'Frontend Build · HTML5, CSS3 & Bootstrap',
      title: 'Monogram Website Recreation',
      image: 'assets/images/screenshot_2026-04-13_202154.png',
      summary:
        'A responsive e-commerce storefront recreation of Monogram built with HTML5, CSS3, and Bootstrap — emphasizing clean component architecture and reliable breakpoint behavior.',
      highlights: [
        'Recreated modular product grids, hero banners, and navigation bars using Bootstrap responsive utilities.',
        'Balanced whitespace and visual rhythm to keep product photography as the primary focal anchor.',
        'Tested fluid responsiveness across desktop, tablet, and mobile screen sizes.'
      ],
      tools: 'HTML5 · CSS3 · Bootstrap · Responsive Layout',
      primaryUrl: 'https://rohinidhanapal2005-oss.github.io/portfolio/monogram.html',
      primaryLabel: 'Open Live Demo'
    },
    branding: {
      category: 'Freelance Experience · 10/2024 – Present',
      title: 'Social Posters, Logos & Brand Creatives',
      image: 'assets/images/flash_sale.png',
      summary:
        'Ongoing freelance graphic design work producing social media posters, promotional banners, packaging concepts, and brand identities for local businesses and personal brands.',
      highlights: [
        'Designed promotional creatives, campaign posters, and digital banners tailored to distinct brand voices.',
        'Applied typography hierarchy, color psychology, and composition rules to boost visual clarity on social feeds.',
        'Delivered platform-ready exports across Adobe Photoshop, Adobe Illustrator, and Canva.'
      ],
      tools: 'Adobe Photoshop · Adobe Illustrator · Canva · Brand Identity',
      primaryUrl: 'https://www.behance.net/rohinid3',
      primaryLabel: 'Browse Full Behance'
    }
  };

  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const counterEl = document.getElementById('preloaderCounter');
    const barEl = document.getElementById('preloaderBarFill');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      preloader.classList.add('is-done');
      return;
    }

    let progress = 0;
    let dismissed = false;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      if (counterEl) counterEl.textContent = '100%';
      if (barEl) barEl.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('is-done');
        document.dispatchEvent(new CustomEvent('portfolio:ready'));
      }, 180);
    };

    const timer = setInterval(() => {
      progress = Math.min(progress + Math.floor(Math.random() * 18) + 12, 96);
      if (counterEl) counterEl.textContent = String(progress).padStart(2, '0') + '%';
      if (barEl) barEl.style.width = progress + '%';
      if (progress >= 96) {
        clearInterval(timer);
        dismiss();
      }
    }, 55);

    window.addEventListener('load', () => {
      clearInterval(timer);
      dismiss();
    });

    // Fail-safe: never block the website beyond 1.2s
    setTimeout(() => {
      clearInterval(timer);
      dismiss();
    }, 1200);
  }

  function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      setOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initHeaderVisibility() {
    const header = document.getElementById('siteHeader');
    if (!header) return;

    let lastY = window.scrollY || 0;
    let ticking = false;

    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY || 0;
          if (currentY > 180 && currentY > lastY + 8) {
            header.classList.add('is-hidden');
          } else if (currentY < lastY - 8 || currentY <= 120) {
            header.classList.remove('is-hidden');
          }
          lastY = currentY;
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        if (window.__lenisInstance) {
          window.__lenisInstance.scrollTo(target, { offset: -32 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const topBtn = document.getElementById('backToTopBtn');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        if (window.__lenisInstance) {
          window.__lenisInstance.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.filter-tab[data-filter]');
    const scenes = document.querySelectorAll('.sticky-project-scene[data-category]');
    if (!filterButtons.length || !scenes.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        scenes.forEach((scene) => {
          const category = scene.getAttribute('data-category');
          const matches = filter === 'all' || category === filter;
          scene.classList.toggle('is-filtered-out', !matches);
        });

        if (window.ScrollTrigger) {
          setTimeout(() => window.ScrollTrigger.refresh(), 60);
        }
      });
    });
  }

  function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;

    const imgEl = document.getElementById('lightboxImg');
    const titleEl = document.getElementById('lightboxTitle');
    const catEl = document.getElementById('lightboxCat');
    const closeBtn = document.getElementById('lightboxClose');
    const triggers = document.querySelectorAll('[data-lightbox-src]');

    const openLightbox = (src, title, cat) => {
      if (!src) return;
      imgEl.src = src;
      imgEl.alt = title || 'Visual archive artwork';
      titleEl.textContent = title || 'Visual Exploration';
      catEl.textContent = cat || 'Visual Archive';
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeLightbox = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    triggers.forEach((el) => {
      el.addEventListener('click', () => {
        openLightbox(
          el.getAttribute('data-lightbox-src'),
          el.getAttribute('data-lightbox-title'),
          el.getAttribute('data-lightbox-cat')
        );
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    modal.querySelectorAll('[data-close-lightbox]').forEach((el) => {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  function initProjectModal() {
    const modal = document.getElementById('projectModal');
    if (!modal) return;

    const bodyEl = document.getElementById('projectModalBody');
    const closeBtn = document.getElementById('projectModalClose');
    const openBtns = document.querySelectorAll('.js-open-project');

    const openModal = (key) => {
      const data = PROJECT_DATA[key];
      if (!data || !bodyEl) return;

      const highlightsMarkup = data.highlights
        .map((item) => `<li>${item}</li>`)
        .join('');

      bodyEl.innerHTML = `
        <p class="project-modal-meta">${data.category}</p>
        <h2 class="project-modal-title" id="projectModalTitle">${data.title}</h2>
        <img src="${data.image}" alt="${data.title}" class="project-modal-hero-img" referrerpolicy="no-referrer" />
        <p class="editorial-para">${data.summary}</p>
        <div>
          <h3 style="font-family: var(--font-display); font-size: 1.05rem; font-weight: 600; margin-bottom: 0.65rem;">Key Highlights</h3>
          <ul class="project-modal-highlights">${highlightsMarkup}</ul>
        </div>
        <p style="font-size: 0.9rem; color: var(--text-espresso-deep); font-weight: 500;">${data.tools}</p>
        <div class="project-modal-actions">
          <a href="${data.primaryUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-accent">
            <span>${data.primaryLabel}</span>
            <i data-lucide="external-link"></i>
          </a>
          <a href="assets/resume/rohini-resume.pdf" download="Rohini_Dhanapal_Resume.pdf" class="btn-pill btn-pill-outline">
            <span>Download Resume</span>
            <i data-lucide="download"></i>
          </a>
        </div>
      `;

      initIcons();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
    };

    const closeModal = () => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
    };

    openBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-project'));
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.querySelectorAll('[data-close-project]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  function showToast(message) {
    const toast = document.getElementById('toastNotice');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function initCopyEmail() {
    document.querySelectorAll('.js-copy-email').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.getAttribute('data-email') || 'rohinidhanapal2005@gmail.com';
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const temp = document.createElement('input');
            temp.value = email;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          showToast('Copied email: ' + email);
        } catch (_err) {
          showToast('Email: ' + email);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initPreloader();
    initMobileMenu();
    initHeaderVisibility();
    initSmoothAnchors();
    initProjectFilters();
    initLightbox();
    initProjectModal();
    initCopyEmail();
  });
})();

/* ===============================================
   CAPABILITY CARDS — PREMIUM 3D MOUSE TILT
   =============================================== */

document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(
        "#capabilities .capability-card"
    );

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (!canHover.matches || reducedMotion.matches) {
        return;
    }

    cards.forEach(function (card) {

        const inner = card.querySelector(".capability-inner");

        if (!inner) return;

        card.addEventListener("pointermove", function (event) {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((centerY - y) / centerY) * 8;
            const rotateY = ((x - centerX) / centerX) * 8;

            inner.style.setProperty(
                "--rotate-x",
                `${rotateX}deg`
            );

            inner.style.setProperty(
                "--rotate-y",
                `${rotateY}deg`
            );

            inner.style.setProperty(
                "--shine-x",
                `${(x / rect.width) * 100}%`
            );

            inner.style.setProperty(
                "--shine-y",
                `${(y / rect.height) * 100}%`
            );

        });

        card.addEventListener("pointerleave", function () {

            inner.style.setProperty("--rotate-x", "0deg");
            inner.style.setProperty("--rotate-y", "0deg");
            inner.style.setProperty("--shine-x", "20%");
            inner.style.setProperty("--shine-y", "10%");

        });

    });

});
/* ==================================================
   VISUAL ARCHIVE — SCROLL BLUR TO CLEAR REVEAL
   ================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const archive = document.querySelector("#archive");

    if (!archive) return;

    const images = archive.querySelectorAll(
        ".archive-item img"
    );

    const gallery = archive.querySelector(
        ".archive-columns"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    /* Create Decorative Floating Folders */

    if (gallery && !gallery.querySelector(".archive-folder")) {

        for (let i = 0; i < 4; i++) {

            const folder = document.createElement("span");

            folder.className = "archive-folder";

            folder.setAttribute("aria-hidden", "true");

            gallery.appendChild(folder);

        }

    }

    if (reducedMotion.matches) return;

    let ticking = false;

    function clamp(value, min, max) {
        return Math.max(
            min,
            Math.min(value, max)
        );
    }

    function updateArchiveReveal() {

        const viewportHeight = window.innerHeight;

        images.forEach(function (image) {

            const card = image.closest(".archive-item");

            if (!card) return;

            const rect = card.getBoundingClientRect();

            /* Blur Starts When Image Enters Viewport */

            const start = viewportHeight * 0.98;
            const end = viewportHeight * 0.62;

            let progress = (start - rect.top) / (start - end);

            progress = clamp(progress, 0, 1);

            /* Smooth Easing */

            const smoothProgress =
                progress * progress * (3 - 2 * progress);

            /* Blur 14px to 0px */

            const blur = 14 * (1 - smoothProgress);

            /* Opacity 35% to 100% */

            const opacity =
                0.35 + (smoothProgress * 0.65);

            /* Smooth Vertical Reveal */

            const translateY =
                25 * (1 - smoothProgress);

            /* Small Zoom Reveal */

            const scale =
                0.96 + (smoothProgress * 0.04);

            /* Top Image Mask Reveal */

            const clip =
                10 * (1 - smoothProgress);

            image.style.setProperty(
                "--archive-blur",
                blur.toFixed(2) + "px"
            );

            image.style.setProperty(
                "--archive-opacity",
                opacity.toFixed(3)
            );

            image.style.setProperty(
                "--archive-y",
                translateY.toFixed(2) + "px"
            );

            image.style.setProperty(
                "--archive-scale",
                scale.toFixed(3)
            );

            image.style.setProperty(
                "--archive-clip",
                clip.toFixed(2) + "%"
            );

        });

        ticking = false;

    }

    function requestArchiveUpdate() {

        if (!ticking) {

            window.requestAnimationFrame(
                updateArchiveReveal
            );

            ticking = true;

        }

    }

    window.addEventListener(
        "scroll",
        requestArchiveUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestArchiveUpdate
    );

    window.addEventListener(
        "load",
        requestArchiveUpdate
    );

    images.forEach(function (image) {

        image.addEventListener(
            "load",
            requestArchiveUpdate
        );

    });

    updateArchiveReveal();

});
