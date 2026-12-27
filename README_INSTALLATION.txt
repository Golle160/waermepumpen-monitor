WÄRMEPUMPEN-MONITOR 4.5
=======================

Inhalt
------
- index.html: vollständige Web-App
- manifest.webmanifest: PWA-Metadaten
- sw.js: Offline-Cache (Cache-Version 4.6)
- icons/: App-Symbole

Neu in Version 4.6
------------------
1. Optionale Temperaturfelder je Ablesung: Sole-Eintritt, Heizungs-Vorlauf, Heizungs-Rücklauf und Warmwasser-Solltemperatur. Die Außentemperatur bleibt wie bisher enthalten.
2. Temperaturverlauf und COP/Außentemperatur-Darstellung. Die Diagramme verwenden ausschließlich tatsächlich gespeicherte Werte bzw. tatsächliche Intervall-COP-Werte.
3. Ausführliche lokale, regelbasierte Analyse mit konkreten Hinweisen zu kurzen und langen Intervallen, auffälligem COP, Warmwasser-COP, negativen Zählerdifferenzen und HT/NT-Abgleich.
4. Zusätzliche Temperaturfelder in Historie, JSON- und CSV-Export/Import.
5. Versionsanzeige und Offline-Cache auf 4.5 aktualisiert.

Daten und Kompatibilität
------------------------
- Die IndexedDB-Datenbank und der Object Store bleiben unverändert (wp-monitor-db / readings). Ein Update ergänzt nur optionale Felder; bestehende Messwerte werden nicht gelöscht oder überschrieben.
- Vor dem Update trotzdem eine vollständige JSON-Sicherung erstellen.
- JSON-Import führt Datensätze anhand des Zeitstempels zusammen. Bestehende Datensätze werden nicht automatisch ersetzt.
- Temperaturfelder sind optional. Fehlende Werte werden nicht geschätzt.
- Alle Analysen laufen lokal im Browser. Es gibt keine Cloud-KI und keine Datenübertragung an einen KI-Dienst.
- Die Tagesverteilung bleibt eine Modellschätzung, keine Tagesmessung.
- Ein Intervall-COP ist keine Jahresarbeitszahl. Eine belastbare JAZ erfordert einen geeigneten vollständigen Jahreszeitraum und konsistente Zählergrenzen.

Update auf GitHub Pages
-----------------------
1. Auf dem bisherigen Gerät in Version 4.4 eine JSON-Sicherung exportieren.
2. ZIP entpacken und den Inhalt des Ordners waermepumpen_monitor_v4_5 in das bestehende GitHub-Repository hochladen; vorhandene Dateien ersetzen.
3. Sicherstellen, dass index.html, sw.js, manifest.webmanifest und icons/ im Veröffentlichungs-Stammordner liegen.
4. Auf iPhone/iPad die Website neu laden. Falls die alte Version angezeigt wird, Safari vollständig schließen und erneut öffnen; der neue Service Worker verwendet wp-monitor-v4-5.
5. Nach dem Update kontrollieren, ob Messwerte vorhanden sind. Bei Bedarf JSON-Sicherung importieren. Nicht vorschnell lokale Websitedaten löschen.

Hinweis
-------
Die automatische Bewertung ist eine nachvollziehbare Plausibilitätsprüfung und keine Diagnose der Wärmepumpe. Sensorwerte müssen korrekt zugeordnet und zum selben Zeitpunkt abgelesen werden.


NEU IN VERSION 4.6 – GRUNDEINSTELLUNGEN
- Heizkreis 1: Komforttemperatur, ECO-Temperatur, Minimaltemperatur (Aus oder °C), Heizkurvensteigung.
- Warmwasser: Hysterese, Lernfunktion, Korrektur, Antilegionellenbehandlung.
- Letzter Einstellungsstand wird bei neuen Ablesungen automatisch vorausgefüllt.
- Änderungen werden mit Zeitstempel gespeichert; alte Stände bleiben in der Historie.
- Einstellungen werden als Snapshot dem Messwert zugeordnet und in JSON/CSV berücksichtigt.
- Die Auswertung weist Einstellungsänderungen und betroffene Messintervalle aus.
- Der erste Ausgangsstand wird beim ersten Start aus den bereitgestellten Gerätefotos vorbelegt: 20 °C Komfort, 18 °C ECO, Minimaltemperatur Aus, Heizkurve 0,37, WW-Hysterese 3 K, Lernfunktion Aus, WW-Korrektur 3 °C, Antilegionellenbehandlung Aus.
WICHTIG: Vor dem Update JSON-Backup exportieren. Die bestehende IndexedDB-Datenbank bleibt unter gleichem Namen und gleicher Version erhalten.
