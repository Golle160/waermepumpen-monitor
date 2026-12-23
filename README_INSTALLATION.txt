Wärmepumpen-Monitor 3.0

INSTALLATION / UPDATE
1. Vor dem Update in der bisherigen App CSV exportieren und in Dateien sichern.
2. ZIP entpacken.
3. Dateien aus diesem Ordner in das bestehende GitHub-Repository im Branch main hochladen.
4. index.html, manifest.webmanifest und sw.js ersetzen.
5. icons/icon-192.png und icons/icon-512.png in den Ordner icons hochladen/ersetzen.
6. Commit changes.
7. App über dieselbe GitHub-Pages-Adresse öffnen und neu laden.

DATENHINWEIS
Diese Version verwendet localStorage-Schlüssel wp-monitor-readings-v3. Sie löscht keine Daten der alten App, liest deren Speicher aber nicht automatisch aus. Bitte die CSV aus der alten App exportieren und in Version 3.0 über „CSV importieren“ einspielen. Der Import erwartet die CSV-Spalten aus dem Export der bisherigen App bzw. Spalten mit Datum, Heizwärme, Warmwasserwärme, Heizstrom und Warmwasserstrom.
