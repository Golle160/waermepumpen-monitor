WÄRMEPUMPEN-MONITOR 4.15

Update
1. In der App eine JSON-Sicherung exportieren.
2. ZIP entpacken und den INHALT des Ordners waermepumpen_monitor_v4_15 ins GitHub-Repository hochladen (Dateien ersetzen).
3. Nach der Veröffentlichung die App neu laden, ggf. zweimal. Websitedaten nicht löschen.

Korrekturen
- Tageswerte mit lokalem Datum
- Richtiger Tarif wird gelöscht
- Prognosegüte nur mit plausiblen Intervallen; Prognosen werden nur bei neuer Ablesung protokolliert
- JSON-Import prüft vorab alle Datensätze und löscht keine Tarife durch leere Listen
- Nachträge ändern den Einstellungsverlauf nicht
- Einstellungen einer Ablesung sind beim Bearbeiten korrigierbar (der Verlauf bleibt unverändert)
- CSV-Import liest deutsche Datumsangaben und meldet übersprungene Zeilen
- Service Worker speichert nur erfolgreiche Antworten

Neu: Dashboard mit 4 Kennzahlen und Hinweis, echte Zeitachse, Intervallwerte in kWh/Tag.
Neu in 4.15: optionale Felder HK 1 Ist/Soll mit Heizkreis-Diagramm.
Neu in 4.15: Tageswerte nach Stunden, Prognosevergleich über 7 Tage, WW-Warnung ab 5 kWh, gewichteter Strompreis.
Neu in 4.15: fünf Bild-Themen (Ordner assets mit hochladen).
