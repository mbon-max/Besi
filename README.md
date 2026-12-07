# Besichtigung – lokale Foto-App (PWA), Version 1.14.1

Aufträge anlegen → Fotos aufnehmen und benennen → per Ziehen sortieren → Notizen und Bericht → Termin abschließen → in LORA hochladen.
Alle Daten bleiben auf dem iPhone. Es werden keine Daten an Server gesendet.

## Bereitstellung
- Repository: github.com/mbon-max/Besi (GitHub Pages, Branch `main`, Ordner `/ (root)`)
- App-Adresse: https://mbon-max.github.io/Besi/
- Adresse und Repository-Namen nie ändern – die Daten gehören zur Adresse.

## Update einspielen
1. Neue Dateien in einen **neuen, leeren Ordner** in „Dateien“ sichern (sonst hängt iOS „ 2“ an die Namen).
2. In Safari `github.com/mbon-max/Besi/upload/main` öffnen, Dateien wählen, „Commit changes“.
3. App ganz schließen und 1–2× neu öffnen. Einstellungen → Info zeigt die Version.
4. Bei jeder Änderung in `sw.js` die Zeile `CACHE = 'besichtigung-v…'` hochzählen.

## Bedienung
- **Neuer Auftrag:** nur die Adresse eintippen, Eingabetaste.
- **Foto:** großer Knopf unten; daneben Mediathek-Import.
- **Benennen:** Baustein antippen (übernimmt ins Feld) oder tippen – Vorschläge erscheinen unter dem Feld,
  „Zuletzt“ zeigt die letzten Bezeichnungen. Bei Bedarf anpassen, dann „Speichern“.
  Bausteine mit „()“ (z. B. „Detailaufnahme (…)“) setzen den Cursor direkt in die Klammer.
- **Nachbenennen:** Foto antippen oder Hinweis „… ohne Bezeichnung“ – nach dem Speichern geht es zum nächsten unbenannten Foto.
- **Sortieren:** Foto gedrückt halten und ziehen; am oberen/unteren Rand scrollt die Liste mit.
- **Rückgängig:** Nach jedem Löschen ca. 8 Sekunden „Rückgängig“; danach unter Einstellungen › Zuletzt gelöscht
  (15 Tage aufbewahrt, dann endgültig entfernt). Fotos löschen: Foto antippen → Papierkorb.
- **Notizen:** Tab „Notizen“, einfach lostippen, speichert automatisch.
- **Bericht:** Tab „Bericht“ – Gebäude, Ausstattung, Modernisierungen, Restarbeiten nur antippen, alles optional, speichert sofort. Bei „teilweise“ erscheint 25/50/75 %, bei Obergeschosse „4+“ ein Zähler (−/+ oder eintippen), bei Zählern (Garage, Balkon …) erhöht jedes Antippen, „−“ verringert. Jede Modernisierung bekommt Anteil (25–100 %) und Jahr der Fertigstellung (−/+ oder eintippen, „19“ wird 2019). Ein zweites Antippen hebt eine Auswahl wieder auf.
- **Auftrag löschen:** auf der Startseite nach links wischen.
- **Textbausteine:** Einstellungen → hinzufügen, antippen zum Umbenennen, ✕ löschen, am Griff ≡ sortieren.

## Termin abschließen (oben rechts „Abschließen“)
Drei feste Knöpfe, beliebige Reihenfolge, jeder lässt sich wiederholen (✓ = erledigt). Schließen mit ✕ oben rechts.
1. In Mediathek sichern – alle Fotos auf einmal, Teilen-Menü „Bilder sichern“.
2. ZIP in Dateien sichern – Teilen-Menü „In Dateien sichern“ → Downloads.
   Die ZIP heißt wie der Auftrag; einmal antippen → gleichnamiger Ordner mit `01_Bezeichnung.jpg` … und `Notizen.txt`.
3. LORA in Safari → Auftrag → Foto-Upload → **„Datei auswählen“** (nicht „Fotomediathek“) → Downloads › Ordner → alle markieren.
4. Danach „Archivieren“.
- Zusätzlich: „Per Mail senden“ öffnet das Teilen-Menü mit der ZIP (Betreff = Name des Auftrags – iOS-Mail übernimmt ihn nicht selbst; die App kopiert ihn, in Mail ins Betreff-Feld tippen › Einsetzen).
  Zählt nicht als Sicherung.
- `Besichtigungsprotokoll.pdf` in der ZIP und in der Mail: Seite 1 mit Bericht (A Gebäude, B Ausstattung, C Modernisierungen, D Restarbeiten – nur ausgefüllte Angaben) und E Notizen, danach Fotoübersicht mit Vorschaubildern und den Nummern der Dateinamen. Wird ohne Internet direkt auf dem iPhone erzeugt.
- `Notizen.txt` in der ZIP: oben der Bericht (nur ausgefüllte Angaben), dann die Notizen, darunter die Fotoliste.

## Datensicherheit
- Der Bericht ist Teil des Auftrags: Er landet im Papierkorb mit (15 Tage wiederherstellbar) und ist im Gesamtbackup enthalten.
- Einstellungen → Gesamtbackup monatlich in iCloud Drive ablegen; „Backup wiederherstellen“ spielt es in jede Kopie der App ein.
- Diesen Ordner mit den App-Dateien zusätzlich in iCloud Drive aufbewahren.
- Einstellungen → „Speichertest durchführen“ nach jedem iOS-Update.

## App-Symbol
- Seit 1.12.0 neues Symbol (Haus im Sucher). iOS übernimmt ein neues Symbol nur beim erneuten Hinzufügen zum Home-Bildschirm.
- Achtung: Das Entfernen der App vom Home-Bildschirm löscht ihre Daten. Vorher alle Aufträge abschließen und ein Gesamtbackup in iCloud Drive sichern, nach dem Neuhinzufügen „Backup wiederherstellen“.

## Dateien
`index.html` (App), `sw.js` (Offline-Cache), `manifest.webmanifest`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `README.md`
