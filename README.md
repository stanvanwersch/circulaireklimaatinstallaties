# CKI Studio

CKI Studio is een interactieve tool voor **circulaire klimaatinstallaties**: verwarming, koeling en ventilatie in
woningen en utiliteitsgebouwen. De tool helpt bij het verkennen van circulaire interventies en bij het vergelijken
van installatieconcepten op circulariteit, comfort en kosten.

Online: https://www.circulaireklimaatinstallaties.nl

Ontwikkeld door TU Delft, Dutch Green Building Council (DGBC) en LBP|SIGHT. De tool is nog in ontwikkeling (v1, beta).

## Onderdelen

| Onderdeel | Wat je doet |
|---|---|
| Huidige installaties | Breng in kaart wat er nu in het gebouw zit en hoelang onderdelen nog meegaan, in een overzicht of in een 3D-gebouw. |
| Interventies | Verken ruim 160 circulaire interventies in een 3D-gebouw of in een tabel, filter ze en verzamel een selectie (pdf of csv). Optioneel met de relatie met BREEAM-NL. |
| Vergelijken | Vergelijk installatieconcepten op circulariteit, comfort en kosten in een radardiagram of tabel. |
| Milieu-indicatie | Koppel de installaties aan kaarten uit de Nationale Milieudatabase (NMD) voor een indicatie van de milieu-impact. |
| Uitleg | Doel, werking en verantwoording van de tool. |

De tool is tweetalig (Nederlands en Engels). Wat je invult, blijft bewaard in je eigen browser (`localStorage`);
er gaat niets naar een server.

## Bronnen

- Interventies: verzameld in interviews met installatieprofessionals (TU Delft) en geordend met de R-strategieën
  (Potting e.a., 2017), de onderdelen van een installatie en schaalniveaus.
- BREEAM-NL: relatie per interventie uit het Design Framework van TU Delft. Indicatief: of een credit wordt
  toegekend, bepaalt de assessor.
- Milieu-indicatie: NMD-kaarten, verwerkt door LBP|SIGHT.

## Opbouw

Een statische website zonder build-stap: HTML, CSS en JavaScript. Je kunt `index.html` ook gewoon dubbelklikken.

```
index.html   pagina-opbouw
css/         stijlen, genummerd in laadvolgorde
js/          code, genummerd in laadvolgorde (3D-gebouw met Three.js)
data/        inhoud als window.*-variabelen: interventies, BREEAM-NL, NMD-kaarten, teksten
assets/      afbeeldingen en iconen
```

Externe bibliotheken via cdnjs en jsdelivr (Three.js voor het 3D-gebouw, html2pdf.js voor de pdf-export) en
lettertypen via Google Fonts.

Lokaal bekijken met een eenvoudige webserver:

```
py -m http.server 8000
```

en open dan http://localhost:8000.

## Bijdragen

De broncode wordt elders beheerd en hierheen gekopieerd. Pas bestanden dus niet rechtstreeks in deze repository
aan: die wijzigingen worden bij de volgende publicatie overschreven. Opmerkingen en ideeën zijn welkom via de knop
Feedback in de tool.
