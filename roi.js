// Stima locale per i soli soggiorni aggiuntivi. I valori monetari sono in centesimi.
(() => {
  const panel = document.getElementById('roi');
  const fields = [...panel.querySelectorAll('input')];
  const error = panel.querySelector('#roi-errore');
  const hint = panel.querySelector('#roi-istruzione');
  const result = panel.querySelector('dl');
  const euro = new Intl.NumberFormat('it-IT', {style:'currency', currency:'EUR', useGrouping:'always'});
  const percent = new Intl.NumberFormat('it-IT', {style:'percent', maximumFractionDigits:2});

  function cents(input) {
    let value = input.trim().replace(/^€\s*|\s*€$/g, '');
    if (/^\d{1,3}([. \u00a0\u202f]\d{3})+(,\d{1,2})?$/.test(value)) value = value.replace(/[.\s]/g, '');
    if (!/^\d{1,10}([,.]\d{0,2})?$/.test(value)) return null;
    const [whole, fraction=''] = value.split(/[,.]/);
    return Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  }

  function update() {
    const values = fields.map(field => cents(field.value));
    let message = '';
    fields.forEach((field, i) => {
      field.removeAttribute('aria-invalid');
      if (field.value.trim() && values[i] === null) {
        field.setAttribute('aria-invalid', 'true');
        message = 'Usa importi da zero in su, con al massimo due decimali.';
      }
    });
    const [revenue, hospitality, ads, management] = values;
    if (ads === 0) {
      panel.querySelector('#roi-ads').setAttribute('aria-invalid', 'true');
      message = 'Per calcolare il rendimento degli annunci, inserisci una spesa pubblicitaria maggiore di zero.';
    }
    error.textContent = message;
    error.hidden = !message;
    result.hidden = values.includes(null) || Boolean(message);
    hint.hidden = !result.hidden || Boolean(message);
    if (result.hidden) {
      result.querySelectorAll('dd').forEach(item => item.textContent = '');
      return;
    }
    const investment = ads + management;
    const margin = revenue - hospitality - investment;
    panel.querySelector('#roi-margine').textContent = euro.format(margin / 100);
    panel.querySelector('#roi-percentuale').textContent = percent.format(margin / investment);
    panel.querySelector('#roi-roas').textContent = euro.format(revenue / ads);
  }
  panel.addEventListener('input', update);
  panel.querySelector('#roi-reset').addEventListener('click', () => {
    fields.forEach(field => field.value = '');
    update();
    fields[0].focus();
  });
  update();
})();
