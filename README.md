# TV Waldgirmes - Saison 2025/26

Statische Webseite mit Spielkarten zur Saison 2025/26 von TV Waldgirmes in der Sparda 2. Liga Pro.

Die Seite enthält:

- alle 28 Saisonspiele
- Ergebnisse, Satzstände und Ballpunkte
- Tabellenplatz nach dem jeweiligen Spiel
- Spielnummern und matchIds
- Spieldauer, Zuschauer und Spielhalle
- planmäßige Uhrzeit je Spiel
- Teamlogos und Links zu Teamseiten
- MVPs mit Spielerinnenlinks
- individuelle Kurzberichte mit jeweils drei Sätzen aus Spielverlauf, VBL-Berichten und MVP-Daten
- Links zu Spieldetails, offiziellem SAMS-Spielbericht und separater VBL-Spielstatistik
- alle 68 auf den VBL-Spieldetailseiten zugeordneten Vor- und Nachberichte
- YouTube-Direktlinks für alle 28 Spiele
- Punkteverlauf als Kreis-Kette
- Tabellenverlauf und Abschlusstabellen
- Kreuztabelle
- Saisonbilanz
- Waldgirmeser MVP-Auswertung
- Footer mit Copyright, Impressum und Datenschutz

## Dateien

Die Seite besteht nur aus statischen Dateien:

- `index.html` - HTML-Struktur
- `styles.css` - Layout und Responsive Design
- `app.js` - Rendering, Filter, Sortierung und Berechnungen
- `games.js` - Spieldaten, Links, Logos, MVPs und YouTube-Aufrufe
- `cross-table.js` - Kreuztabelle der Liga

Es gibt keinen Build-Schritt und keine Server-Abhängigkeit.

## Lokal anschauen

Im Projektordner:

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen:

```text
http://localhost:8000/
```

## Veröffentlichung auf knud-zabrocki.de

Empfohlen ist eine statische Unterseite auf dem Webspace.

1. Per FTP/SFTP oder Webhosting-Dateimanager einen Ordner anlegen, zum Beispiel:

```text
/tv-waldgirmes-2025-26/
```

2. Diese fünf Dateien in den Ordner hochladen:

```text
index.html
styles.css
app.js
games.js
cross-table.js
```

3. Danach sollte die Seite erreichbar sein unter:

```text
https://knud-zabrocki.de/tv-waldgirmes-2025-26/
```

## In WordPress einbinden

Wenn die Seite als eigene statische Unterseite auf dem Webspace liegt, kann sie in WordPress per Custom-HTML-Block eingebettet werden:

```html
<iframe
  src="https://knud-zabrocki.de/tv-waldgirmes-2025-26/"
  style="width:100%; height:900px; border:0;"
  loading="lazy">
</iframe>
```

Bei sehr langer Seite kann die Hoehe erhoeht werden. Alternativ ist ein normaler Link auf die Unterseite oft sauberer.

## GitHub Pages

Falls ein Repository angelegt wird, kann es auch direkt mit GitHub Pages veroeffentlicht werden:

Repository:

```text
https://github.com/Zappi77/tv-waldgirmes-2025-26
```

1. GitHub-Repository oeffnen.
2. `Settings` -> `Pages`.
3. `Deploy from a branch` auswaehlen.
4. Branch `main`, Ordner `/root` waehlen.
5. Speichern.

Danach stellt GitHub eine Pages-URL bereit, typischerweise:

```text
https://zappi77.github.io/tv-waldgirmes-2025-26/
```

Diese URL kann ebenfalls in WordPress verlinkt oder per iframe eingebettet werden.

## Daten aktualisieren

Die meisten Inhalte stehen in `games.js`.

Typische Anpassungen:

- YouTube-Aufrufe: `youtubeViews`
- Stichtag der YouTube-Aufrufe: `youtubeViewsDate`
- neue/andere Links: `videoUrl`, `articleUrl`, `articleLinks`, `statsUrl`
- Spieltexte: `summary` innerhalb der Spiele
- MVPs: `mvps`
- Logos: `teamLogoUrls`

Nach Aenderungen:

```bash
git add .
git commit -m "Update season data"
git push
```

## Hinweise

Die Teamlogos, Spieldetails, Statistik-PDFs, Spielartikel und YouTube-Videos werden extern verlinkt. Bildergalerien sind derzeit nicht hinterlegt.

## Änderungshistorie

### 04.07.2026

- SAMS-PDFs einheitlich als `Offizieller Spielbericht` bezeichnet
- 26 verfügbare VBL-Spielstatistiken nach dem Schema `https://live.volleyball-bundesliga.de/2025-26/Women/[SPIELNUMMER].pdf` ergänzt; die bei VBL fehlenden PDFs für #3026 und #3134 eindeutig gekennzeichnet
- alle 68 Artikel aus den VBL-Spieldetails als eigene, betitelte Artikelchips dargestellt
- Kurzberichte aller 28 Spiele auf jeweils drei Sätze erweitert
- Copyright, Impressum und Datenschutz im Footer ergänzt
- übernommene Köln-/Straubing-Bezeichner in JavaScript, HTML und CSS bereinigt
- Responsive-, Syntax- und Linkchecks erneuert

### 27.06.2026

- Projekt aus der NawaRo-Straubing-Vorlage für TV Waldgirmes angelegt
- 28 Waldgirmeser Ligaspiele aus der offiziellen VBL-Teamseite übernommen
- Einzelsatzergebnisse, Ballpunkte, Spielnummern und matchIds ergänzt
- planmäßige Uhrzeiten, Spielhallen, Zuschauer und Spieldauer aus VBL-Daten ergänzt
- Tabellenplatz nach jedem Waldgirmeser Spiel aus allen 210 Ligaergebnissen berechnet
- MVPs mit Spielerinnenprofilen aus den VBL-Spieldetails ergänzt
- sämtliche auf den 28 VBL-Spieldetailseiten zugeordneten Vor- und Nachberichte mit Artikeltitel verlinkt; externe Nachberichte bleiben zusätzlich erhalten
- YouTube-Direktlinks für alle 28 Saisonspiele hinterlegt; zwölf zuvor offene Videos anhand der gelieferten Links ergänzt
- alle 28 Kurzberichte anhand von Spielverlauf, Satzständen und Berichten individuell formuliert
- YouTube-Aufrufzahlen aller 28 Direktvideos mit Stichtag 27.06.2026 aktualisiert
- MVP-Rubrik mit fest ausgerichteten Spalten für Rang, Spielerin, Gold-, Silber- und Gesamtmedaillen überarbeitet
- Bildergalerie-Links vorerst nicht hinterlegt
- Punkteverlauf, Tabellenverlauf, Abschlusstabellen, Kreuztabelle und Saisonbilanz angepasst
- Syntax-, Browser- und externer Linkcheck durchgeführt
