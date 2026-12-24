WÄRMEPUMPEN-MONITOR 4.0
========================

INSTALLATION / UPDATE
1. Vor dem Update in Version 3.0 unbedingt CSV exportieren und sicher aufbewahren.
2. ZIP entpacken.
3. Dateien und den Ordner icons in das bestehende GitHub-Repository im Branch main hochladen.
4. index.html, manifest.webmanifest und sw.js ersetzen.
5. icons/icon-192.png und icons/icon-512.png ersetzen.
6. Commit changes und auf die Veröffentlichung von GitHub Pages warten.
7. App über dieselbe GitHub-Pages-Adresse öffnen und neu laden.

DATENÜBERNAHME
Beim ersten Start prüft Version 4.0 den bisherigen localStorage-Schlüssel
wp-monitor-readings-v3 und kopiert vorhandene Messungen in IndexedDB.
Die alte localStorage-Kopie wird nicht gelöscht.
Zusätzlich wird dringend empfohlen, vor dem Update eine CSV-Sicherung anzulegen.
Nach erfolgreicher Migration eine JSON-Sicherung aus Version 4.0 erstellen.

NEUE FUNKTIONEN
- IndexedDB statt localStorage als Hauptspeicher
- HT (OBIS 1.8.1) und NT (OBIS 1.8.2)
- Direkte Leistungsaufnahme gesamt / Heizen / Warmwasser
- Berechnete durchschnittliche elektrische Leistung je Messintervall
- COP-, Tages- und Intervallauswertungen
- Messungen bearbeiten und einzeln löschen
- JSON-Sicherung und Wiederherstellung
- CSV-Import und -Export

WICHTIG
Die App synchronisiert ohne Cloud nicht automatisch zwischen iPhone, iPad und PC.
Jedes Gerät besitzt seine eigene IndexedDB. Zum Übertragen JSON exportieren und
auf dem anderen Gerät importieren. JSON-Wiederherstellung ersetzt die vorhandenen
Messdaten auf dem Zielgerät.

Die bisherigen vier kumulierten Wärmepumpenwerte bleiben in MWh.
HT/NT werden in kWh und Leistungswerte in kW erfasst.
Tageswerte bleiben modellbasierte Schätzungen, keine echten Tagesmessungen.
Die berechnete Leistung ist der Durchschnitt über das Messintervall.
