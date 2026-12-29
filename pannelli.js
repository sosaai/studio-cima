// Gestisce anche le informative aperte dal modulo, senza perdere i dati inseriti.
(() => {
  const panels = [...document.querySelectorAll('dialog.pannello')];
  function openPanel(hash) {
    const panel = panels.find(p => '#' + p.id === hash);
    if (!panel) return false;
    if (!panel.open) {
      panel.showModal();
      panel.scrollTop = 0;
    }
    return true;
  }
  for (const panel of panels) {
    panel.querySelector('.chiudi').addEventListener('click', () => panel.close());
    panel.addEventListener('click', event => {
      if (event.target === panel) panel.close();
    });
    panel.addEventListener('close', () => {
      if (location.hash === '#' + panel.id) {
        history.replaceState(history.state, '', location.pathname + location.search);
      }
    });
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (link && openPanel(link.hash)) event.preventDefault();
  });
  window.addEventListener('hashchange', () => openPanel(location.hash));
  openPanel(location.hash);
})();
document.getElementById('hotel-brief')?.addEventListener('submit', event => {
 event.preventDefault();
 const form = event.currentTarget;
 const fields = [...form.querySelectorAll('input')];
 for (const field of fields) {
   field.value = field.value.trim();
   if (!field.reportValidity()) return;
 }
 const [hotel, period, rooms] = fields.map(field => field.value);
 const url = new URL(form.action);
 url.searchParams.set('text', 'Ciao Studio Cima, vorrei valutare una campagna per '+hotel+'.\nPeriodo: '+period+'\nCamere disponibili: '+rooms);
 window.open(url.href, '_blank', 'noopener,noreferrer');
});
