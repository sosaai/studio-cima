/* Navigazione e invito mobile. */
(() => {
  const menu = document.getElementById('m-nav');
  const toggle = document.querySelector('[aria-controls="m-nav"]');
  const mobile = matchMedia('(max-width: 800px)');
  const cta = document.getElementById('sticky-cta');
  const consent = document.getElementById('cookie-banner');
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    sync();
  }
  function sync() {
    if (cta) cta.toggleAttribute('data-active', menu.hidden && (!consent || !consent.offsetHeight) && scrollY > 45);
  }
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  document.addEventListener('click', event => {
    if (!menu.hidden && !toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) {setMenu(false); toggle.focus();}
  });
  mobile.addEventListener('change', () => setMenu(false));
  if (cta) {
    window.addEventListener('scroll', sync, {passive:true});
    if (consent) new ResizeObserver(sync).observe(consent);
    sync();
  }
})();
