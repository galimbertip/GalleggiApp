# GalleggiApp
- Sorgente leggibile: `index.src.html`. Pagina pubblicata: `index.html` (compilata). Ogni modifica va riportata in tutte e due.
- A ogni versione aggiornare il numero nei due file, `CHANGELOG` nel codice e `CHANGELOG.md`.

## Grafica
- Per icone, disegni e interfaccia usare gli strumenti `gpverse-graphics` (collegati da `.mcp.json`). Le icone sono gratuite; per i disegni controllare prima `quota_status` e dire il costo in neuroni.
- Colori: fondo #0b1120, blu #3b6ef0, viola #8b5cf6, ambra #f5a623, verde #34d399, rosso #f0596e.
- Icone: `generate_icon`, stile `semirealistico`, `colore_linea` #f4f7ff, `lato` 22. Originali in `grafica/icone`, copiate nella pagina in `ICONE_MENU`.
- L'icona dell'app (moneta che galleggia) resta quella attuale.
- Sul computer serve `gpverse-engine` nella cartella personale (o la variabile `GPVERSE_ENGINE`) e la chiave salvata con `client/salva_chiave.py`. La chiave non va mai scritta nel progetto.
