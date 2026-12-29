# Studio Cima — Sito web

Sito di **Studio Cima**, agenzia di marketing per ristoranti e attività ricettive della **Valtellina e Valchiavenna**.

🌐 **Online:** https://studio-cima.it

## Com'è fatto

Il sito pubblico comprende la home e il caso studio Arnoga. Le altre pagine rimangono nel repository. La build inserisce nella home il modulo di candidatura di Hotel e Resort e integra le informative in entrambe le pagine.

## Sviluppo in locale

Genera il sito statico con Node.js e servi solo la cartella di pubblicazione.

```bash
node build.cjs
python3 -m http.server 4555 --bind 127.0.0.1 --directory dist
```

Dopo le modifiche riesegui la build. Vercel applica i reindirizzamenti dei vecchi URL definiti in `vercel.json`.

## Come si pubblica (deploy)

L'hosting è su **Vercel**, collegato a questo repo GitHub.

> ⚡ Ogni `push` sul branch **`main`** va **online in automatico** su https://studio-cima.it — non serve fare altro.

Flusso di lavoro tipico:

```bash
git clone https://github.com/sosaai/studio-cima.git
cd studio-cima
# ...modifiche ai file...
git add -A
git commit -m "descrizione delle modifiche"
git push          # -> deploy automatico su studio-cima.it
```

Per scaricare le modifiche fatte dall'altro collaboratore: `git pull`.

## Contatti

- Tel / WhatsApp: +39 351 133 4151
- Email: info@studio-cima.it
