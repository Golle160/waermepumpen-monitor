WÄRMEPUMPEN-MONITOR 4.10
=======================

Update von Version 4.7
---------------------
1. Vor dem Update in Version 4.7 eine JSON-Sicherung exportieren.
2. ZIP-Datei entpacken.
3. Den Inhalt des Ordners waermepumpen_monitor_v4_7 in das GitHub-Pages-Repository kopieren und die bisherigen Dateien ersetzen.
4. Prüfen, dass index.html, sw.js, manifest.webmanifest und icons/ im veröffentlichten Stammverzeichnis liegen.
5. GitHub Pages aktualisieren lassen und die App in Safari neu laden.

Daten bleiben lokal in IndexedDB. Datenbankname, Datenbankversion und Tabellenstruktur bleiben kompatibel mit Version 4.7. Bitte Safari-Websitedaten nicht löschen.

NEU IN 4.10
----------
- Rückwirkende Zuordnung der vom Nutzer bestätigten, unveränderten Grundeinstellungen zu allen bisherigen Messdatensätzen, sofern dort noch kein Einstellungsstand gespeichert ist.
- Der Ausgangsstand wird zeitlich auf die erste vorhandene Messung gelegt.
- JSON-Import aktualisiert bei identischen Zeitstempeln gezielt die Einstellungszuordnung vorhandener Datensätze; Zählerstände, Temperaturen und Zeitstempel werden dabei nicht überschrieben.
- CSV-Import verhält sich entsprechend und ergänzt/aktualisiert die Einstellungszuordnung.
- Importmeldung unterscheidet neue Datensätze und aktualisierte Einstellungszuordnungen.
- JSON/CSV-Export enthält weiterhin die acht Einstellungsfelder je Messung sowie die Einstellungshistorie (JSON).

GRUNDEINSTELLUNGEN
------------------
Heizkreis 1:
Komforttemperatur 20,0 °C
ECO-Temperatur 18,0 °C
Minimaltemperatur Aus
Heizkurvensteigung 0,37

Warmwasser:
Hysterese 3,0 K
Lernfunktion Aus
Korrektur 3,0 °C
Antilegionellenbehandlung Aus

WICHTIG
-------
Die rückwirkende Zuordnung ist auf der ausdrücklichen Bestätigung aufgebaut, dass diese Werte während des gesamten bisherigen Messzeitraums unverändert waren. Die App kennzeichnet die Zuordnung im Einstellungsverlauf als bestätigten historischen Ausgangsstand.

Vor dem Import eines Backups immer eine aktuelle JSON-Sicherung exportieren. JSON-Import führt Datensätze anhand des Zeitstempels zusammen. Bei vorhandenen Datensätzen werden nur Einstellungszuordnungen aktualisiert, nicht die ursprünglichen Messwerte.

Technische Prüfung:
JavaScript-Syntaxprüfung und ZIP-Integritätsprüfung werden vor Auslieferung durchgeführt. Ein vollständiger Gerätetest auf iPhone/iPad muss nach Installation erfolgen.

GESTALTUNG IN 4.10
----------------
- Neue Farbwelt nach den vorgegebenen Grünnuancen (Mint Cream, Seafoam, Celadon, Sage, Eucalyptus, Moss und Forest).
- Nebliger Nadelwald als dezenter Header-Hintergrund.
- Helle, kontrastreiche Karten und Eingabeflächen; dunkles Waldgrün für Navigation und Aktionen.
- Bestehende Mess- und Analysefunktionen sowie IndexedDB-Struktur bleiben unverändert.

THEME-AUSWAHL IN 4.10
-------------------
Unter Darstellung kannst du zwischen Forest, Lavender und Ocean wechseln. Die Auswahl wird lokal im Browser gespeichert. Sie verändert ausschließlich die Darstellung, nicht die Messdaten oder Einstellungen. Die Theme-Auswahl bleibt auch nach einem Neustart erhalten.

NEU IN VERSION 4.10
-------------------
- Einheitliche SVG-Icons in allen Navigationspunkten, Überschriften, Messwert-Kennzahlen und Eingabegruppen.
- Icons verwenden currentColor und passen sich automatisch an Forest, Lavender und Ocean an.
- Icons für Heizung, Warmwasser, Strom, COP, Temperaturen, Verlauf, Prognose und Datenverwaltung.
- Die Bedienempfehlung bleibt bei maximal zwei Ablesungen pro Tag; es wird keine künstliche Begrenzung erzwungen.
