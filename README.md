# Besichtigung – lokale Foto-App (PWA)

Fotos aufnehmen → direkt benennen → sortieren → pro Auftrag mit Notizen exportieren.
Alle Daten bleiben auf dem iPhone (IndexedDB). Es werden keine Daten an Server gesendet.

## Einmalig bereitstellen (kostenlos, HTTPS nötig)
Eine PWA braucht eine https-Adresse, damit iOS sie installieren und offline cachen darf.

**GitHub Pages (empfohlen)**
1. Auf github.com ein neues öffentliches Repository anlegen (z. B. `besichtigung`).
2. Alle Dateien aus diesem Ordner hochladen (Add file → Upload files).
3. Settings → Pages → Branch `main` / Ordner `/ (root)` → Save.
4. Nach ca. 1 Minute ist die App unter `https://<name>.github.io/besichtigung/` erreichbar.

(Alternativ: Netlify oder Cloudflare Pages – Ordner hochladen, fertig.)
Die Adresse enthält keine Fotos oder Auftragsdaten, nur den App-Code.

## Auf dem iPhone installieren
1. Adresse in **Safari** öffnen (nicht in einem anderen Browser).
2. Teilen-Symbol → **Zum Home-Bildschirm** → Hinzufügen.
3. Ab jetzt nur noch über das Symbol auf dem Home-Bildschirm starten.
   Die App läuft danach auch ohne Internet.

## Bedienung
- **+ Neuer Auftrag** → Objekt/Titel eintragen.
- **Foto aufnehmen**: Kamera öffnet sich, danach Bezeichnung antippen/tippen (oder per Diktat),
  „Speichern & nächstes Foto“ öffnet direkt wieder die Kamera.
  Jedes Foto wird sofort gespeichert; wer später benennen will, tippt „Später benennen“.
- **Aus Mediathek**: mehrere Fotos auf einmal wählen.
- **Sortieren**: am Griff ≡ ziehen, Pfeile ▲▼, oder automatisch nach Zeit/Name.
- **Notizen**: eigener Tab pro Auftrag, wird automatisch gespeichert.
- **Exportieren**: ZIP mit nummerierten Fotos (`01_Küche.jpg`, `02_Bad - WC.jpg` …) und `Auftrag.txt`
  (Fotoliste + Notizen). Über „Teilen“ in „Dateien“/iCloud, AirDrop oder Mail sichern.
  „Einzelbilder teilen“ legt die benannten Bilder in der Reihenfolge in Fotos/Dateien ab.
- Fotos werden auf max. 2560 px Kantenlänge (JPEG) verkleinert, um Speicher zu sparen.

## Langfristig zuverlässig – wichtig
- Als Home-Bildschirm-App installieren (siehe oben). In Safari-Tabs kann iOS Daten nach längerer Nichtnutzung löschen.
- **Einstellungen → Gesamtbackup** regelmäßig (z. B. monatlich) in iCloud/Dateien ablegen.
  Die App erinnert nach 30 Tagen ohne Backup.
- Beim Löschen der App oder der Website-Daten gehen die lokalen Daten verloren – das Backup stellt alles wieder her.
- Updates: geänderte Dateien hochladen und in `sw.js` die Zeile `CACHE = 'besichtigung-v…'` hochzählen.

## Dateien
`index.html` (App), `sw.js` (Offline-Cache), `manifest.webmanifest`, `icon-*.png`
