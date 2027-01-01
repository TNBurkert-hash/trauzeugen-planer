# Trauzeugen-Planer

Privates Projekt für den Freundeskreis.

Planer für Trauzeuginnen und Trauzeugen: Checkliste, JGA, Ablauf, Rede, Packlisten und Budget.
Läuft ohne Anmeldung und auch offline. Alle Einträge bleiben im Browser des jeweiligen Geräts.

`spiel.html` ist die JGA-Challenge, ein Partyspiel für ein gemeinsames Handy. Karten, Herzen und Punkte stehen oben im Skript.

`missionen.html` ist „Geheime Missionen“, ein eigenständiges Partyspiel ohne Bezug zum Planer, für 3 bis 12 Leute mit einem Handy. Punkte, Zeiten und Missionen stehen oben im Skript.

`schwindel.html` ist „Schwindelei“, ein Bluff-Spiel für 3 bis 12 Leute, bei dem jeder das eigene Handy benutzt, auch aus der Ferne. Fragen, Punkte und Vermittlungsserver stehen oben im Skript. Das Handy, das das Spiel eröffnet, leitet die Runde. Die Nachrichten laufen mit dem Spielcode verschlüsselt über zwei kostenlose öffentliche MQTT-Server (HiveMQ und EMQX). Für die Server gibt es keine Verfügbarkeitsgarantie, einer der beiden genügt.

## Veröffentlichen mit GitHub Pages

Im Repository unter Settings > Pages als Quelle „Deploy from a branch“ wählen, dann `main` und `/ (root)`.

## Ändern

Nach jeder Änderung in `sw.js` die Nummer in `trauzeugen-vN` erhöhen, sonst sehen Nutzer weiter die alte Version.

Schriften: Figtree und Playfair Display, siehe die beiden Lizenzdateien.
