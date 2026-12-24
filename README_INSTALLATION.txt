WÄRMEPUMPEN-MONITOR 4.1 – INSTALLATION UND UPDATE

Inhalt:
- index.html
- manifest.webmanifest
- sw.js
- icons/icon-192.png
- icons/icon-512.png

UPDATE ÜBER GITHUB PAGES
1. Vor dem Update in Version 4.2 unter Datenverwaltung eine vollständige JSON-Sicherung exportieren.
2. ZIP entpacken.
3. Alle enthaltenen Dateien und den Ordner icons in das Stammverzeichnis des bestehenden GitHub-Pages-Repositories hochladen (Ordnerstruktur beibehalten).
4. Commit/Änderungen speichern und die bisherige App-Adresse erneut öffnen.
5. Falls die alte Version angezeigt wird: Safari vollständig schließen und die App erneut öffnen; ggf. Website neu laden.
6. Unter Datenverwaltung kontrollieren, ob Messwerte vorhanden sind. Die IndexedDB-Datenbank und ihre bisherigen Messwerte werden weiterverwendet.
7. Anschließend eine neue JSON-Sicherung erstellen.

NEUE FUNKTIONEN 4.1
- Historische HT-/NT-Tarife mit Name, Gültig-ab/-bis, HT-/NT-Arbeitspreis und optionalem monatlichem Grundpreis.
- Bei Tarifwechsel innerhalb eines Messintervalls wird der Verbrauch zeitanteilig geschätzt. Solche Kosten sind mit * gekennzeichnet. Für exakte Abrechnung am Tarifwechseltag zusätzlich ablesen.
- Prognosekurve gestrichelt, Messwerte durchgezogen. Die Prognose ist eine einfache Fortschreibung der letzten bis zu fünf Intervalle und keine sichere Vorhersage.
- Prognosekontrolle vergleicht gespeicherte COP-Prognosen mit späteren zeitnahen Messintervallen.
- Lokale automatische Effizienzbewertung ausschließlich für die Wärmepumpe.

DATENSPEICHERUNG
- Messwerte: IndexedDB im jeweiligen Browser/Gerät.
- Tarife und Prognosekontrolle: lokaler Browser-Speicher.
- Keine Cloud-Synchronisierung. iPhone, iPad und PC haben getrennte Datenbestände.
- Für Gerätewechsel vollständige JSON-Sicherung verwenden. Der JSON-Export enthält Messwerte, Tarife und Prognosekontrolle.
- CSV bleibt für Messwerte verfügbar; Tarife und Prognoseprotokoll werden nur im JSON-Backup gesichert.

WICHTIGE HINWEISE
- Messintervalle beruhen auf tatsächlichen Zählerdifferenzen.
- Tageswerte sind modellbasierte Verteilungen und keine täglichen Ablesungen.
- Bei Tarifwechseln ohne Ablesung am Stichtag ist eine genaue Aufteilung von HT/NT nicht möglich; die App kennzeichnet die Kosten daher als Schätzung.
- Die Effizienzbewertung ist eine lokale regelbasierte Auswertung, kein externer KI-Dienst.
\n\nVersion 4.2: Messzeitpunkte werden beim manuellen Speichern gegen Duplikate geprüft. CSV- und JSON-Importe überspringen bereits vorhandene Messzeitpunkte. Intervall-Differenzen sind farblich hervorgehoben: grün Wärmemengen, orange Stromverbrauch, rot negative Werte. Tageswerte sind ausdrücklich modellbasierte Verteilungen und keine zusätzlichen Messungen.\n