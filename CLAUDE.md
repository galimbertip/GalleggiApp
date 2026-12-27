# GalleggiApp
App personale di Paolo (marchio GPverse) per il bilancio "ce la faccio ad arrivare a fine mese?". React 18 in un solo file, dati su Firebase, pubblicata su GitHub Pages (galimbertip.github.io/GalleggiApp). Si scrive in italiano, in parole semplici.

## Come si lavora
- Sorgente leggibile: `index.src.html` (JSX). Pagina pubblicata: `index.html`, compilata (niente Babel nel browser, avvio veloce). Si modifica SOLO il sorgente, poi si compila:
  `npm i --no-save @babel/standalone@7.23.2 terser@5.31.0 && node scripts/build.js`
- Versioni V.maggiore.minore.patch: a ogni versione aggiornare `APP_VERSION`, `<meta name="version">`, il commento in testa, l'array `CHANGELOG` nel codice (il più recente in cima: l'app mostra le novità una volta per dispositivo) e `CHANGELOG.md`.
- Paolo vuole che le versioni le carichi direttamente Claude: commit su `main` e push. Autore `galimbertip`, email `galimbertip@users.noreply.github.com` (mai l'email vera).
- Prima del push provare l'app senza browser (Playwright) con un finto Firebase in memoria: si intercettano gstatic (modulo finto con initializeApp, Firestore, Auth che restituisce subito un utente), React dai node_modules, e si imposta `localStorage.galleggiapp_seen_version` per non far uscire le novità.
- Mai pubblicare documenti personali veri (buste paga, ricevute): solo dati inventati nei test.

## Dati (Firebase `benzinapp-f4763`, in comune con BenzinApp)
- `users/{uid}/transactions/{id}`: {type "in"|"out", amount, category, date ISO, note, source manuale|fissa|ricorrente|pdf|notifica|lista|salvadanaio, fixedId?, oneOff?, reimb?, trip?, reimbBy?, covers?}.
- `users/{uid}/meta/budget`: payday, expectedSalary, startDate, startBalance, limits {categoria: €}, dismissedRecurring, fixed [{id,name,amount,day,category,every (mesi: 1,2,3,4,6,12),month (0-11),auto,since,lastDebit}].
- Altri meta: categories, shoppingHistory, shoppingAisles, salvadanaio, security (PIN/sequenza con hash). Poi shopping/, collette/, offerte/. BenzinApp: `refuels/`, `settings/garage` (i rifornimenti entrano nel bilancio in sola lettura).
- Quando si salva il budget conservare gli altri campi (`{start:_s,...keep}=budget`): `start` è calcolato, non va salvato.

## Logica del bilancio
- "Ce la fai" e budget al giorno: da stipendio a stipendio (`computeCycle`, `cycleOf`, `paydayOf`; lo stipendio arrivato fino a 3 giorni prima conta nel mese nuovo).
- Grafici, "Dove vanno i soldi", limiti per categoria ed export CSV: mese di calendario (`monthOf`). Movimenti: si sceglie tra le due viste.
- Spese ricorrenti con `auto`: il giorno dell'addebito l'app crea il movimento con id fisso `ric-<voce>-<aaaammgg>` (niente doppioni tra dispositivi); `lastDebit` evita di ricreare un addebito cancellato; `looksLikeFixed` riconosce quelle già segnate a mano.
- Il Salvadanaio è per progetti particolari (es. Quaresima), separato dall'accantonamento mensile.

## Prezzi carburanti
- Il sito MIMIT blocca i server (GitHub Actions compreso). Li pubblica il PC di casa di Paolo (Linux Mint) con un timer systemd alle 8:40 e 13:40: `scripts/pubblica-carburanti.sh` scarica `scripts/carburanti.py` dal repo e fa force-push sul ramo orfano `dati-carburanti` (zone da 0,5°). L'app legge da raw.githubusercontent.com.

## Grafica
- Per icone, disegni e interfaccia usare gli strumenti `gpverse-graphics` (collegati da `.mcp.json`). Le icone sono gratuite; per i disegni controllare prima `quota_status` e dire il costo in neuroni.
- Colori: fondo #0b1120, blu #3b6ef0, viola #8b5cf6, ambra #f5a623, verde #34d399, rosso #f0596e.
- Icone: `generate_icon`, stile `semirealistico`, `colore_linea` #f4f7ff, `lato` 22. Originali in `grafica/icone`, copiate nella pagina in `ICONE_MENU`.
- L'icona dell'app (moneta che galleggia) resta quella attuale.
- Sul computer serve `gpverse-engine` nella cartella personale (o la variabile `GPVERSE_ENGINE`) e la chiave salvata con `client/salva_chiave.py`. La chiave non va mai scritta nel progetto.
