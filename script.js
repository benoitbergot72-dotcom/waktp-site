(() => {
  const section = document.querySelector('.hero-scroll');
  const video = document.getElementById('heroVideo');
  const progressBar = document.getElementById('scrollProgress');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const year = document.getElementById('year');
  let rafPending = false;
  let videoReady = false;

  year.textContent = new Date().getFullYear();

  function updateScrollScene() {
    rafPending = false;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const travelled = Math.min(scrollable, Math.max(0, -rect.top));
    const progress = travelled / scrollable;
    document.documentElement.style.setProperty('--hero-progress', progress.toFixed(4));
    const fallback = document.querySelector('.mountain-fallback');
    const heroContent = document.getElementById('heroContent');
    if (fallback) fallback.style.transform = `scale(${1.06 + progress * 0.06})`;
    if (heroContent) {
      heroContent.style.opacity = String(Math.max(0, 1 - progress * 1.6));
      heroContent.style.transform = `translateY(calc(-42% - ${progress * 38}px))`;
    }
    if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

    // La position de lecture suit exactement le défilement : descendre avance,
    // remonter recule. La vidéo reste en pause afin d'éviter toute lecture autonome.
    if (videoReady && Number.isFinite(video.duration) && video.duration > 0) {
      const target = progress * Math.max(0, video.duration - 0.04);
      if (Math.abs(video.currentTime - target) > 0.025) {
        try { video.currentTime = target; } catch (_) { /* Le navigateur attend une image décodable. */ }
      }
    }
  }

  function requestSceneUpdate() {
    if (!rafPending) {
      rafPending = true;
      window.requestAnimationFrame(updateScrollScene);
    }
  }

  if (video) {
    video.addEventListener('loadedmetadata', requestSceneUpdate);
    video.addEventListener('loadeddata', () => {
      videoReady = true;
      video.classList.add('is-ready');
      requestSceneUpdate();
    }, { once: true });
    video.addEventListener('error', () => {
      // Le visuel SVG de montagne reste affiché tant que le fichier vidéo n'est pas ajouté.
      video.classList.remove('is-ready');
      videoReady = false;
    });
  }

  window.addEventListener('scroll', requestSceneUpdate, { passive: true });
  window.addEventListener('resize', requestSceneUpdate);
  requestSceneUpdate();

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
