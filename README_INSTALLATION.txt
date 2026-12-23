WÄRMEPUMPEN-MONITOR – INSTALLATION AUF DEM IPHONE
================================================

WICHTIG
Die App kann nicht direkt aus einer heruntergeladenen HTML-Datei als echte
iPhone-Web-App installiert werden. Sie muss zuerst unter einer HTTPS-Adresse
im Internet bereitgestellt werden. Danach kann Safari sie zum Home-Bildschirm
hinzufügen. Die App selbst arbeitet anschließend offline und speichert
Ablesungen lokal auf dem Gerät.

TEIL 1 – APP KOSTENLOS MIT GITHUB PAGES BEREITSTELLEN
----------------------------------------------------
1. Öffne https://github.com/ im Browser und erstelle ein kostenloses Konto
   oder melde dich an.
2. Erstelle ein neues Repository (New repository).
3. Repository-Name z. B. waermepumpen-monitor.
4. Stelle es auf Public und erstelle das Repository.
5. Lade die Dateien aus diesem ZIP in das Repository hoch:
   - index.html
   - manifest.webmanifest
   - sw.js
   - Ordner icons mit beiden PNG-Dateien
   In GitHub: Add file > Upload files. Ziehe die Dateien und den icons-Ordner
   hinein und bestätige mit Commit changes.
6. Öffne im Repository Settings > Pages.
7. Bei Build and deployment als Source "Deploy from a branch" wählen.
8. Branch "main" und Ordner "/ (root)" wählen, dann Save.
9. Warte, bis GitHub Pages die Seite veröffentlicht hat. Die Adresse lautet:
   https://DEIN-GITHUB-NAME.github.io/waermepumpen-monitor/
   Ersetze DEIN-GITHUB-NAME durch deinen GitHub-Benutzernamen.
10. Öffne genau diese HTTPS-Adresse auf dem iPhone in Safari.

TEIL 2 – AUF DEM IPHONE INSTALLIEREN
------------------------------------
1. Öffne die veröffentlichte HTTPS-Adresse ausdrücklich in Safari.
2. Tippe unten auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).
3. Scrolle im Teilen-Menü nach unten.
4. Tippe auf "Zum Home-Bildschirm".
5. Name "WP Monitor" stehen lassen und "Hinzufügen" tippen.
6. Starte die App über das neue Symbol auf dem Home-Bildschirm.

DATEN UND SICHERHEIT
--------------------
- Die App überträgt keine Messwerte an einen Server.
- Ablesungen werden lokal im Browser-Speicher des iPhones gespeichert.
- Exportiere regelmäßig über "CSV exportieren" eine Sicherung.
- Beim Löschen der Website-Daten oder Entfernen der Browserdaten können
  lokale Messwerte verloren gehen.
- Wenn du die App auf mehreren Geräten verwendest, werden die Daten nicht
  automatisch synchronisiert.
- Für Updates die Dateien im GitHub-Repository ersetzen. Öffne danach die
  App erneut mit Internetverbindung. Gegebenenfalls Safari vollständig
  schließen und erneut öffnen.

FUNKTION
--------
- Zeitstempel und Außentemperatur
- Kumulierte Wärmemenge Heizen und Warmwasser (MWh)
- Kumulierte elektrische Energie Heizen und Warmwasser (MWh)
- COP je Bereich und insgesamt aus zwei Ablesungen
- Modellierte Tageswerte aus den kumulierten Zählerständen
- CSV-Export und -Import

HINWEIS ZUR TAGESAUSWERTUNG
---------------------------
Echte Tagesverbräuche lassen sich aus nur zwei kumulierten Zählerständen
nicht exakt rekonstruieren. Die Tagesverteilung ist eine Schätzung anhand
der Außentemperatur und des eingestellten Modells. Der Intervall-COP aus
den Zählerdifferenzen ist dagegen rechnerisch aus den Messwerten ermittelt.
