# Gutschein zum 85. Geburtstag

Druckbarer Gutschein (2 Seiten, A4 quer): ein Wochenende im Münsterland mit Schloss und Hotel.

- `gutschein.pdf` – fertig zum Ausdrucken (beidseitig oder als zwei Blätter)
- `gutschein.html` – Quelle; oben im `<script>`-Block (`window.GUTSCHEIN`) lassen sich
  Namen, Zeitraum, Schlossname und eigene Fotos eintragen. Leere Felder werden als
  gestrichelte Linie zum Ausfüllen mit dem Stift gedruckt.
- Fotos: liegen in `fotos/` (Wikimedia Commons, Dietmar Rabich, CC BY-SA 4.0 – Bildnachweis steht auf Seite 2).
  Eigene Fotos: Datei nach `fotos/` legen und bei `fotos` eintragen; leerer Eintrag = Illustration.

PDF neu erzeugen (Node + Playwright):

```sh
node build-pdf.mjs          # nur PDF
node build-pdf.mjs --png    # zusätzlich Vorschaubilder
```
