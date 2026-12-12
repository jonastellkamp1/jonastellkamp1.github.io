# CLAUDE.md – Handbuch für die Portfolio-Website

Lies diese Datei zuerst, bevor du an der Seite arbeitest. Sie gilt für jede Claude-Session in diesem Repo.

> Achtung: Das Repo ist öffentlich, und alles darin ist auch über https://www.jonastellkamp.de abrufbar. Hier gehören keine Passwörter, Zugangsdaten, privaten Infos oder internen Absprachen hinein. Die stehen in den Anweisungen des Claude-Projekts und in Jonas' Obsidian-Vault.

## Worum es geht
- Portfolio von **Jonas Tellkamp**, Konzertfotograf und Videograf aus Leipzig: Foto, Video, Content.
- Live unter **https://www.jonastellkamp.de** (GitHub Pages, Repo `jonastellkamp1/jonastellkamp1.github.io`, Branch `main`). Domain seit 12.12.2026 bei goneo (Inklusiv-Domain), DNS: A @ → 185.199.108–111.153, CNAME www → jonastellkamp1.github.io. Die Datei `CNAME` nicht löschen. https://jonastellkamp1.github.io leitet automatisch weiter.
- Zielgruppe: Bands, Festivals, Veranstalter, Agenturen und Arbeitgeber, bei denen Jonas sich bewirbt.
- Eine einzige statische Seite: kein Baukasten, kein Build-Schritt, keine Cookies, kein Tracking. Schriften lokal in `fonts/` (Anton, Space Grotesk, Inter).

## Aufbau
| Datei | Zweck |
|---|---|
| `content.js` | **Alle Inhalte** als `window.SITE`: Galerie, Porträts, Reels, Startclips, YouTube-Videos |
| `index.html` | Baut die Bereiche aus `content.js` (Start, Events & Live, Reels & Video, Produktionen, Porträts, Über mich, Kontakt) |
| `style.css` | Ganzes Design. Neue Regeln **unten anhängen**, mit kurzem deutschem Kommentar |
| `impressum.html`, `datenschutz.html` | Rechtliches (Impressum nach § 5 DDG, geprüft 02.12.2026) |
| `robots.txt`, `sitemap.xml` | Für Suchmaschinen |
| `tour.js`, `media/tour/` | Galerie-Rundgang, zurzeit ausgeblendet. Nicht löschen |
| `.nojekyll` | Nicht löschen |
| `media/events/` (+ `sm/`) | Galerie-Fotos, groß und 900 px breit in `sm/` (gleicher Name) |
| `media/portraits/` (+ `sm/`) | Porträts, genauso |
| `media/reels/` | Reels (mp4) mit Standbild `.jpg` gleichen Namens |
| `media/hero/` | 3 Startclips (360×640, 9 s, ohne Ton) |
| `media/videos/` (+ `sm/`) | Vorschaubilder der YouTube-Videos, 1280×720 und 320×180 in `sm/` (gleicher Name, für Leiste und Hintergrund) |
| `og.jpg`, `jonas.jpg`, `hero.jpg`, `apple-touch-icon.png` (in `media/`) | Vorschaubild für Messenger, Kontaktfoto, Hintergrund, App-Icon |
| `tools/arrange.py`, `tools/top.json` | Galerie automatisch mischen (Top-Liste fest vorne). **Nur auf ausdrücklichen Wunsch**, siehe unten |
| `tools/gap-check.py` | Prüft die Galerie auf Lücken bei allen Breiten (gegen `python3 -m http.server 8790`) |

### Felder in `content.js`
- `events[]`: `src`, `alt`, `form`, optional `pos`, optional `sm`.
  - `form`: leer = 1×1, `w` = breit 2×1, `t` = hoch 1×2, `b` = groß 2×2, `bt` = groß hoch 2×4.
  - `pos`: Bildausschnitt als `object-position`, z. B. `"46% 63%"`.
  - `sm: "n"` = bei 561–1099 px als normale Kachel, `sm: "n3"` = nur bei 821–1099 px normal (gegen Lücken).
- `portraits[]`: `form` `q` = quer, `c1`/`c2` = Paar nebeneinander, `pos` wie oben.
- `reels[]`: `src`, `poster`, `title`. `reelsMobile`: Reihenfolge nur am Handy (bis 560 px), der Rest folgt automatisch.
- `heroReels`: die 3 Startclips (Reihenfolge links, Mitte, rechts).
- `videos[]`: `id` (YouTube), `short`, `tag`, `title`, `role`, `thumb`, optional `more`.

## Galerie-Raster
- Ab 1100 px 4 Spalten, 821–1099 px 3 Spalten, 561–820 px 2 Spalten, bis 560 px Wischstreifen.
- Damit keine Lücken entstehen, muss die Fläche aufgehen (normal 1, breit/hoch 2, groß 4, groß hoch 8 Felder). Nach jeder Änderung an der Galerie `tools/gap-check.py` laufen lassen: 0 Löcher bei allen Breiten.
- **Die aktuelle Reihenfolge, Kachelgrößen und Ausschnitte hat Jonas selbst festgelegt** (Drag-and-Drop-Editor, 02.12.2026). Nicht neu mischen. Neue Fotos dort einfügen, wo Jonas es sagt; ohne Angabe ans Ende und vorher kurz fragen. `arrange.py` nur, wenn Jonas ausdrücklich neu mischen will.
- Für größere Umbauten baut Claude Jonas den Drag-and-Drop-Editor im Chat neu (Reihenfolge, Größe, Ausschnitt). Das Ergebnis wird genau so übernommen.

## Neue Inhalte einbauen
- **Foto:** große Version nach `media/events/` (bzw. `media/portraits/`), dazu 900 px breit in `sm/` mit gleichem Namen. Dateiname `NN-kurzbeschreibung.jpg`. Eintrag in `content.js` mit gutem deutschem `alt`-Text (Band, Situation, Ort, wenn bekannt). Für `arrange.py` Farbe und Motiv in `M` ergänzen.
- **Reel:** 720×1280, H.264, CRF 29, `-preset veryfast`, `-movflags +faststart`, Ton AAC 96 kbit/s. Standbild `.jpg` gleichen Namens. Eintrag in `reels`.
- **Startclip:** 9 s aus dem Reel, 360×640, ohne Ton, nach `media/hero/`.
- **YouTube-Video:** Eintrag in `videos` mit Video-ID, Vorschaubild 1280×720 nach `media/videos/`, dazu 320×180 in `media/videos/sm/` (gleicher Name, sonst fehlt das Bild in der Leiste). YouTube lädt erst nach Klick (Datenschutz), so lassen.

## Arbeitsablauf bei jeder Änderung
1. `git pull`.
2. Ändern: Inhalte in `content.js`, Design in `style.css`, Aufbau in `index.html`.
3. **Version hochzählen** (sonst zeigen Browser die alte Fassung): in `index.html`, `impressum.html` und `datenschutz.html` die Zahl hinter `style.css?v=` und `content.js?v=` um 1 erhöhen (Stand 12.12.2026: `v=85`).
   ```bash
   v=$(( $(grep -o 'style.css?v=[0-9]*' index.html | head -1 | grep -o '[0-9]*$') + 1 ))
   sed -i -E "s/(style\.css|content\.js)\?v=[0-9]+/\1?v=$v/g" index.html impressum.html datenschutz.html
   ```
4. Testen mit Playwright gegen `python3 -m http.server 8790`:
   - Handy 390×844 (`is_mobile`, `has_touch`), Tablet 1000 und 768 px, Rechner 1440×900.
   - Keine `pageerror`, keine kaputten Bilder oder Videos, Screenshot der geänderten Stelle ansehen.
   - Bei Galerie-Änderungen `tools/gap-check.py`.
5. Temporäre Vorschau-Dateien (z. B. `media/_preview`) vor dem Commit löschen.
6. Commit mit deutscher Nachricht, dann
   ```bash
   git -c push.negotiate=true push -q origin main
   ```
7. Nach 1–2 Minuten live prüfen: `curl -s "https://www.jonastellkamp.de/?nc=$RANDOM" | grep …`.
8. Statuszeile in Jonas' Obsidian-Vault anhängen: `Projekte/Portfolio-Website.md` (Format `- TT.MM.JJJJ: …`). Bei Änderungen am Aufbau auch `Projekte/Portfolio-Website/Website-Handbuch.md` nachziehen.

## Feste Regeln (von Jonas)
- Bilder immer in voller Farbe, keine Filter, auch nicht beim Drüberfahren.
- Schlank halten: kein Slogan „Einfach, einfach. Punkt.“ auf der Seite (gehört nur in Angebote), kein Laufband, keine zusätzlichen Stationen bei „Über mich“.
- Instagram nur als „Instagram“ bzw. „Hier geht's zu Instagram“ verlinken, den Handle nicht ausschreiben.
- Keine Pfeil-Zeichen wie ↗, das iPhone zeigt sie als Emoji.
- Links immer vollständig mit `https://`, die eigene Adresse immer als https://www.jonastellkamp.de.
- Kein versteckter Text für Suchmaschinen. SEO nur über Titel, Texte, Alt-Texte und strukturierte Daten (JSON-LD in `index.html`).
- Keine Cookies, kein Tracking, keine externen Schriften oder Skripte ohne Rücksprache.
- Nur ändern, was gefragt ist. Auffälliges ansprechen statt still mitkorrigieren. Annahmen offen nennen.

## Typische Aufträge
- **„Hier ein neues Foto“** → groß + `sm/` anlegen, `alt` schreiben, einfügen (Position laut Jonas), Lücken prüfen, Version hoch, testen, pushen.
- **„Neues Reel“** → umwandeln wie oben, Standbild, Eintrag in `reels`; fragen, ob es in `reelsMobile` oder `heroReels` soll.
- **Text ändern** → direkt in `index.html` bzw. `content.js`, Wortlaut genau wie von Jonas vorgegeben.
- **Ausschnitt nachjustieren** → `pos` des Eintrags ändern.
