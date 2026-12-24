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
  const serviceSelect = document.querySelector('#quote-service');
  document.querySelectorAll('.service-card[data-service]').forEach(card => {
    card.addEventListener('click', () => {
      if (serviceSelect) serviceSelect.value = card.dataset.service;
    });
  });


  // Formulaire de devis WAKTP — envoi AJAX vers Forminit.
  // Le Form ID public est défini dans form-config.js (aucune clé secrète côté navigateur).
  const quoteForm = document.getElementById('quote-form');

  if (quoteForm) {
    const quoteButton = quoteForm.querySelector('.form-submit');
    const quoteStatus = document.getElementById('form-status');
    const emailFallback = document.getElementById('form-mail-fallback');
    const originalButtonHTML = quoteButton ? quoteButton.innerHTML : '';
    const formId = String(window.WAKTP_CONFIG && window.WAKTP_CONFIG.forminitFormId || '').trim();

    function showQuoteStatus(message, state) {
      if (!quoteStatus) return;
      quoteStatus.textContent = message;
      quoteStatus.dataset.state = state || 'info';
      quoteStatus.classList.add('is-visible');
    }

    function prepareEmailFallback() {
      if (!emailFallback) return;
      const fields = [
        ['Nom et prénom', 'fi-sender-fullName'],
        ['E-mail', 'fi-sender-email'],
        ['Téléphone', 'fi-text-telephone'],
        ['Commune', 'fi-text-commune'],
        ['Prestation', 'fi-select-prestation'],
        ['Situation', 'fi-text-message']
      ];
      const lines = fields.map(([label, name]) => {
        const field = quoteForm.elements.namedItem(name);
        const value = field ? String(field.value || '').trim() : '';
        return label + ' : ' + (value || 'Non renseigné');
      });
      lines.push('', 'Accord de contact : ' +
        (quoteForm.querySelector('[name="fi-checkbox-accord"]')?.checked ? 'Oui' : 'Non'));
      const subject = 'Demande de devis WAKTP';
      emailFallback.href =
        'mailto:contact.waktp@gmail.com?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      emailFallback.hidden = false;
    }

    if (formId) {
      quoteForm.action = 'https://forminit.com/f/' + encodeURIComponent(formId);
    }

    quoteForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      if (!quoteForm.reportValidity()) return;

      if (!formId) {
        prepareEmailFallback();
        showQuoteStatus(
          'Le formulaire est en cours de configuration. Votre message n’a pas été envoyé par le formulaire. Vous pouvez utiliser le lien e-mail ci-dessous.',
          'error'
        );
        return;
      }

      if (!window.Forminit) {
        prepareEmailFallback();
        showQuoteStatus(
          'Le service de formulaire ne se charge pas correctement. Vos réponses sont conservées. Vous pouvez les transmettre directement par e-mail.',
          'error'
        );
        return;
      }

      if (quoteButton) {
        quoteButton.disabled = true;
        quoteButton.textContent = 'Envoi en cours…';
      }
      if (emailFallback) emailFallback.hidden = true;
      showQuoteStatus('Transmission sécurisée de votre demande en cours…', 'loading');

      let timeoutId;
      let timedOut = false;

      try {
        const forminit = new window.Forminit();
        const submission = forminit.submit(formId, new FormData(quoteForm));
        const timeout = new Promise((_, reject) => {
          timeoutId = window.setTimeout(() => {
            timedOut = true;
            reject(new Error('WAKTP_TIMEOUT'));
          }, 30000);
        });

        const result = await Promise.race([submission, timeout]);
        window.clearTimeout(timeoutId);

        if (result && result.error) {
          const err = result.error;
          const code = Number(err.code || err.status || 0);
          let message = 'Votre demande n’a pas pu être confirmée. Vos réponses sont conservées. Vous pouvez réessayer ou nous écrire directement.';
          if (code === 429) {
            message = 'Un envoi vient d’être effectué depuis cette connexion. Patientez quelques secondes avant de réessayer.';
          } else if (code === 404) {
            message = 'Le formulaire n’a pas été retrouvé. WAKTP doit vérifier sa configuration.';
          } else if (code === 403) {
            message = 'Le formulaire est momentanément désactivé. Merci de nous contacter directement par e-mail.';
          } else if (err.message && code === 400) {
            message = 'Certaines informations semblent manquer ou être incorrectes. Vérifiez les champs signalés puis réessayez.';
          }
          throw new Error(message);
        }

        if (!result || !result.data) {
          throw new Error('Le service n’a pas confirmé la réception de votre demande.');
        }

        window.location.assign('merci.html');
      } catch (error) {
        if (timeoutId) window.clearTimeout(timeoutId);
        prepareEmailFallback();

        if (timedOut || (error && error.message === 'WAKTP_TIMEOUT')) {
          showQuoteStatus(
            'Le service met trop de temps à confirmer la réception. Vos réponses restent dans le formulaire. Pour éviter un doublon, contactez-nous par e-mail avant de renvoyer la demande.',
            'error'
          );
        } else {
          showQuoteStatus(
            error && error.message
              ? error.message
              : 'Une erreur de connexion empêche de confirmer l’envoi. Vos réponses sont conservées. Réessayez ou contactez-nous par e-mail.',
            'error'
          );
        }

        if (quoteButton) {
          quoteButton.disabled = false;
          quoteButton.innerHTML = originalButtonHTML;
        }
      }
    });
  }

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
