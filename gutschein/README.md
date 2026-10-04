# Gutschein zum 85. Geburtstag

Druckbarer Gutschein (3 Seiten, A4 quer): ein Wochenende im Münsterland vom 26.–28. März 2027,
mit Schloss Nordkirchen, Hofhotel Grothues-Potthoff (Senden) und Transfer ab/bis Osnabrück.

Seiten: 1. Titel · 2. persönlicher Brief · 3. Reiseplan

- `gutschein.pdf` – fertig zum Ausdrucken (beidseitig oder als zwei Blätter)
- `gutschein.html` – Quelle; oben im `<script>`-Block (`window.GUTSCHEIN`) lassen sich
  Namen, Zeitraum, Schlossname und eigene Fotos eintragen. Leere Felder werden als
  gestrichelte Linie zum Ausfüllen mit dem Stift gedruckt.
- Hotelfoto: ein eigenes Bild vom Hofhotel als `fotos/hotel.jpg` ablegen. Die Datei ist per
  `.gitignore` ausgeschlossen, weil das Repo öffentlich ist und Hotelfotos urheberrechtlich geschützt sind.
  Ohne die Datei erscheint eine Illustration.
- Fotos: liegen in `fotos/` (Wikimedia Commons, Dietmar Rabich, CC BY-SA 4.0 – Bildnachweis steht auf Seite 2).
  Eigene Fotos: Datei nach `fotos/` legen und bei `fotos` eintragen; leerer Eintrag = Illustration.

PDF neu erzeugen (Node + Playwright):

```sh
node build-pdf.mjs          # nur PDF
node build-pdf.mjs --png    # zusätzlich Vorschaubilder
```
