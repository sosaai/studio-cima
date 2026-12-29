<p class="hm-tag">Le tue campagne</p>
<h2>Quanto ti resta <em>dopo la pubblicità?</em></h2>
<p>Usa lo stesso periodo per tutte le voci. Conta solo i soggiorni aggiuntivi che attribuisci agli annunci, al netto di cancellazioni e rimborsi.</p>
<div class="roi-campi">
  <label>Ricavi dei soggiorni aggiuntivi
    <span><input id="roi-ricavi" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="20" aria-describedby="roi-errore"> €</span>
  </label>
  <label>Costi per ospitare quei clienti
    <span><input id="roi-ospitalita" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="20" aria-describedby="roi-errore"> €</span>
  </label>
  <label>Spesa per gli annunci
    <span><input id="roi-ads" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="20" aria-describedby="roi-errore"> €</span>
  </label>
  <label>Gestione e contenuti
    <span><input id="roi-gestione" inputmode="decimal" autocomplete="off" placeholder="0,00" maxlength="20" aria-describedby="roi-errore"> €</span>
  </label>
</div>
<p id="roi-errore" role="alert" hidden></p>
<div id="roi-risultato" aria-live="polite" aria-atomic="true">
  <p id="roi-istruzione">Inserisci i quattro importi. Se un costo è assente, scrivi zero.</p>
  <dl hidden>
    <div><dt>Margine dopo la campagna</dt><dd id="roi-margine"></dd></div>
    <div><dt>Ritorno sull’investimento (ROI)</dt><dd id="roi-percentuale"></dd></div>
    <div><dt>Ricavi per euro di annunci (ROAS)</dt><dd id="roi-roas"></dd></div>
  </dl>
</div>
<div class="roi-azioni">
  <button type="button" id="roi-reset">Azzera</button>
  <small>I dati restano sul tuo dispositivo.</small>
</div>
<details>
  <summary>Come leggiamo i risultati?</summary>
  <p>Per le camere che avresti lasciato vuote, sottrai dai ricavi i costi in più per accogliere gli ospiti, come pulizie, colazioni e lavanderia. Togli anche l’investimento in annunci, gestione e contenuti. Il risultato è il margine aggiuntivo stimato.</p>
  <p>Il ROI è questo margine diviso per l’investimento nella campagna, espresso in percentuale. A zero hai coperto i costi inseriti. Il ROAS indica quanti euro incassi per ogni euro di annunci, prima di dedurre i costi.</p>
  <p>Se il cliente avrebbe prenotato comunque tramite un portale, confronta il costo della vendita diretta con la commissione risparmiata. In quel caso il valore dell’intero soggiorno non è un ricavo aggiuntivo.</p>
</details>
