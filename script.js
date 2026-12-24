(() => {
  const section = document.querySelector('.hero-scroll');
  const video = document.getElementById('heroVideo');
  const backdrop = document.querySelector('.hero-backdrop');
  const progressBar = document.getElementById('scrollProgress');
  const heroContent = document.getElementById('heroContent');
  const fallback = document.querySelector('.mountain-fallback');
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const year = document.getElementById('year');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frameDuration = 1 / 25;
  const smoothingDuration = 95;

  let targetProgress = 0;
  let renderedProgress = 0;
  let frameRequest = null;
  let previousFrameTime = 0;
  let hasInitialProgress = false;
  let videoReady = false;

  if (year) year.textContent = new Date().getFullYear();

  function measureScroll() {
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const travelled = Math.min(scrollable, Math.max(0, -rect.top));
    targetProgress = travelled / scrollable;

    if (!hasInitialProgress) {
      renderedProgress = targetProgress;
      hasInitialProgress = true;
    }

    if (header) header.classList.toggle('scrolled', window.scrollY > 50);
    queueFrame();
  }

  function queueFrame() {
    if (frameRequest === null) {
      frameRequest = window.requestAnimationFrame(renderFrame);
    }
  }

  function renderFrame(now) {
    frameRequest = null;

    const elapsed = previousFrameTime ? Math.min(64, now - previousFrameTime) : 16.7;
    previousFrameTime = now;

    const remaining = targetProgress - renderedProgress;
    const easing = reducedMotion ? 1 : 1 - Math.exp(-elapsed / smoothingDuration);
    renderedProgress += remaining * easing;

    if (Math.abs(targetProgress - renderedProgress) < 0.0006) {
      renderedProgress = targetProgress;
    }

    const progress = renderedProgress;
    document.documentElement.style.setProperty('--hero-progress', progress.toFixed(4));

    if (fallback) {
      fallback.style.transform = `translate3d(0, 0, 0) scale(${1.045 + progress * 0.055})`;
    }

    if (heroContent) {
      const opacity = Math.max(0, 1 - progress * 1.65);
      heroContent.style.opacity = opacity.toFixed(3);
      heroContent.style.transform = `translate3d(0, calc(-42% - ${progress * 34}px), 0)`;
    }

    if (progressBar) {
      progressBar.style.transform = `scaleX(${progress})`;
    }

    // La lecture reste en pause. Le défilement indique la position désirée,
    // tandis qu'une seule recherche vidéo est lancée à la fois pour éviter
    // que le navigateur accumule des demandes de décodage pendant le scroll.
    if (videoReady && video && !video.seeking && Number.isFinite(video.duration) && video.duration > 0) {
      const targetTime = progress * Math.max(0, video.duration - frameDuration);
      if (Math.abs(video.currentTime - targetTime) > frameDuration * 0.38) {
        try {
          video.currentTime = targetTime;
        } catch (_) {
          // Le navigateur peut momentanément refuser une recherche pendant le chargement.
        }
      }
    }

    if (Math.abs(targetProgress - renderedProgress) > 0.0006) {
      queueFrame();
    }
  }

  if (video) {
    video.pause();

    video.addEventListener('loadedmetadata', () => {
      video.pause();
      queueFrame();
    });

    video.addEventListener('loadeddata', () => {
      videoReady = true;
      video.pause();
      video.classList.add('is-ready');
      if (backdrop) backdrop.classList.add('video-ready');
      queueFrame();
    }, { once: true });

    video.addEventListener('seeked', () => {
      // Relance une seule recherche si le visiteur a continué à défiler
      // pendant le décodage de l'image précédente.
      queueFrame();
    });

    video.addEventListener('error', () => {
      videoReady = false;
      video.classList.remove('is-ready');
      if (backdrop) backdrop.classList.remove('video-ready');
    });
  }

  window.addEventListener('scroll', measureScroll, { passive: true });
  window.addEventListener('resize', measureScroll, { passive: true });
  measureScroll();

  // Apparition progressive des contenus au fil de la page, sans animation
  // si le visiteur a demandé une réduction des mouvements dans son système.
  const revealSelectors = [
    '.intro .section-kicker', '.intro h2', '.intro-copy',
    '.section-heading', '.service-card',
    '.approach .section-kicker', '.approach-content h2', '.approach-content > p', '.principles > div',
    '.territory-copy > *', '.territory-art',
    '.faq-heading > *', '.faq-item',
    '.contact > .section-kicker', '.contact-layout > *'
  ];
  const revealItems = document.querySelectorAll(revealSelectors.join(','));

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
  } else {
    document.documentElement.classList.add('js-motion');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    revealItems.forEach(item => {
      item.classList.add('reveal-item');
      revealObserver.observe(item);
    });
  }

  // Préselectionne la prestation lorsque le visiteur arrive depuis certaines cartes.
  const serviceSelect = document.querySelector('select[name="Prestation"]');
  document.querySelectorAll('.service-card[data-service]').forEach(card => {
    card.addEventListener('click', () => {
      if (serviceSelect) serviceSelect.value = card.dataset.service;
    });
  });

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    }));
  }
})();
