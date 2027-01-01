# CycleTwin

Digitales Werkstattbuch für Motorräder und Autos. Alle Daten bleiben im Browser (IndexedDB).

- `index.html`: Oberfläche und Logik
- `storage.js`: Speicherung im Browser
- `lang.js`: englische Texte. Neue Texte in `index.html` mit `tr("…")` ausgeben und hier übersetzen
- `help.js`: Text der Hilfeseite, deutsch und englisch. Nach einer Änderung `help.js?v=` in `index.html` erhöhen
- `releases.js`: Versionen und ihre Änderungen. Vor jeder Veröffentlichung oben einen Eintrag ergänzen (deutsch und englisch) und `releases.js?v=` in `index.html` auf die neue Version setzen
