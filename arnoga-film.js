/* Anteprima silenziosa della docuserie in home. */
(() => {
  const panel = document.querySelector('.home-arnoga .film');
  if (!panel) return;
  const film = panel.querySelector('video');
  const toggle = panel.querySelector('.film-toggle');
  const expand = panel.querySelector('.film-expand');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const visibleShare = .35;
  let visible = 0;
  let manual = null;

  function updateButton() {
    toggle.toggleAttribute('data-playing', !film.paused);
    toggle.setAttribute('aria-label', film.paused ? 'Riproduci il video di Arnoga' : 'Metti in pausa il video di Arnoga');
  }

  function sync() {
    const autoplay = !motion.matches && !navigator.connection?.saveData && visible >= visibleShare;
    if (!(manual ?? autoplay) || document.hidden || visible <= 0) {
      film.pause();
    } else if (film.paused) {
      film.muted = true;
      film.play().catch(updateButton);
    }
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    manual = film.paused;
    sync();
  });
  film.addEventListener('play', updateButton);
  film.addEventListener('pause', updateButton);
  film.addEventListener('error', () => {
    toggle.hidden = expand.hidden = true;
    film.hidden = true;
  });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', () => {
    manual = null;
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio;
    sync();
  }, {threshold: [0, .001, visibleShare]}).observe(panel);

  if (document.fullscreenEnabled && panel.requestFullscreen) {
    expand.hidden = false;
    expand.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement === panel) await document.exitFullscreen();
        else await panel.requestFullscreen();
      } catch {
        expand.hidden = true;
      }
    });
    document.addEventListener('fullscreenchange', () => {
      expand.setAttribute('aria-label', document.fullscreenElement === panel ? 'Esci da schermo intero' : 'Guarda il video a schermo intero');
    });
  } else if (film.webkitEnterFullscreen) {
    expand.hidden = false;
    expand.addEventListener('click', () => {
      if (film.readyState) film.webkitEnterFullscreen();
      else {
        film.addEventListener('loadedmetadata', () => film.webkitEnterFullscreen(), {once:true});
        film.load();
      }
    });
  }
})();
