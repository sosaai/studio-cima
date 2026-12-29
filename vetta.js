/* Navigazione e invito mobile. */
(() => {
  const menu = document.getElementById('m-nav');
  const toggle = document.querySelector('[aria-controls="m-nav"]');
  const mobile = matchMedia('(max-width: 800px)');
  const cta = document.getElementById('sticky-cta');
  const consent = document.getElementById('cookie-banner');
  const primary = document.querySelector('.claim .btn-primary-lg');
  const target = cta?.querySelector('a')?.href;
  const inlineLinks = target
    ? [...document.querySelectorAll('main a[href], .site-head a[href]')].filter(a => a.href === target)
    : [];
  function showSticky() {
    if (!mobile.matches || (menu && !menu.hidden) || consent?.offsetHeight) return false;
    if (primary ? primary.getBoundingClientRect().bottom > 0 : scrollY <= 45) return false;
    return !inlineLinks.some(link => {
      const rect = link.getBoundingClientRect();
      return rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
    });
  }
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    sync();
  }
  function sync() {
    if (cta) cta.toggleAttribute('data-active', showSticky());
  }
  if (toggle && menu) {
    toggle.addEventListener('click', () => setMenu(menu.hidden));
    document.addEventListener('click', event => {
      if (!menu.hidden && !toggle.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !menu.hidden) {setMenu(false); toggle.focus();}
    });
    mobile.addEventListener('change', () => setMenu(false));
  }
  if (cta) {
    window.addEventListener('scroll', sync, {passive:true});
    window.addEventListener('resize', sync);
    window.addEventListener('pageshow', sync);
    if (inlineLinks.length) {
      const visibility = new IntersectionObserver(sync);
      inlineLinks.forEach(link => visibility.observe(link));
    }
    if (consent) new ResizeObserver(sync).observe(consent);
    sync();
  }
})();
