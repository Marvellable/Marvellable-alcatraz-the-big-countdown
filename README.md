# The Big Countdown — Alcatraz Milano

Landing page statica per Capodanno 2026: video header, programma musicale,
countdown per città e CTA per biglietti e tavoli. HTML, CSS e JavaScript;
nessuna dipendenza da installare e nessun backend.

## Anteprima locale

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Aprire http://127.0.0.1:8765.

## Configurazione

- `config.js`: impostare `ticketUrl` con l'URL HTTPS ufficiale dei biglietti.
  Finché è vuoto le CTA rimandano alla nota «Link biglietti da confermare».
- `index.html`: testi, CTA tavoli (`tel:+393807532229`) e video.
- `app.js`: tappe musicali e countdown al 1 gennaio 2027.
- `refinements.css`: personalizzazione grafica; `styles.css`: stile originario.
- `assets/videoo header.mp4`: video in autoplay, muto e in loop.
- `assets/fonts`: GT America Expanded e Condensed forniti localmente.

I countdown indicano le mezzanotti reali delle città. Gli orari musicali sono
italiani. One World usa il countdown di Milano.

## Pacchetto per hosting statico

```sh
python3 scripts/build.py
```

Caricare il contenuto di `dist/` nella cartella pubblica dell'hosting.
Non occorrono variabili d'ambiente, database o comandi di avvio in produzione.
I percorsi relativi funzionano anche sotto una sottocartella.
Per una nuova build spostare la precedente `dist/`: lo script evita di
sovrascrivere o includere file obsoleti. Su CI ogni checkout è pulito.

## GitHub Pages (pubblicazione manuale)

1. Nella repository: Settings → Pages → Source → GitHub Actions.
2. Actions → Publish GitHub Pages → Run workflow, sul branch `main`.
3. Attendere il job `deploy`: il suo environment mostra l'URL pubblicato.

Il push del codice **non pubblica** il sito. Il workflow parte solo manualmente.
GitHub Pages per repository private richiede un piano compatibile; in alternativa
usare il pacchetto `dist/` su un hosting statico mantenendo privata la repository.
Riferimento: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Materiali e diritti

Grafica, video e font sono materiali dell'evento, non risorse open source.
La repository non concede licenze di riutilizzo. Per la pubblicazione usare
la licenza web appropriata dei font GT America.

## Esclusioni

`original-local.html` è solo una copia di lavorazione ed è esclusa dalla repository
e dal pacchetto pubblico. Il build copia soltanto pagina, CSS, JS e asset.
