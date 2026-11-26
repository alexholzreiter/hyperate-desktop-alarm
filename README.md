# Desktop Alarm

Desktop Alarm lässt die Außenkanten des gesamten Bildschirms rot aufleuchten, sobald die frei einstellbare Pulsgrenze erreicht wird. Die Bildschirmmitte bleibt frei und alle Klicks gehen durch das Overlay hindurch. Optional pulsiert der Leuchtrand langsam und sanft.

Das Add-on ist für [HypeRate Desktop](https://www.hyperate.io) gemacht und läuft nur, solange die App und ihr Overlay aktiv sind.

## Berechtigungen und Netzwerkzugriff

- `heartRate`: Liest den aktuellen Puls, um ihn mit der eingestellten Alarmgrenze zu vergleichen.
- `overlay`: Zeigt den roten Leuchtrand als bildschirmfüllendes, klickdurchlässiges Overlay an.
- Netzwerk-Hosts: keine. Das Add-on sendet keine Daten ins Internet.

Das Add-on verwendet außerdem weder Speicher noch Systembenachrichtigungen.

## Einstellungen

- **Alarm ab (BPM):** Pulsgrenze, ab der der rote Rand erscheint.
- **Abstand zum Ausschalten (BPM):** Schaltet den Alarm erst etwas unterhalb der Grenze wieder aus und verhindert dadurch Flackern.
- **Randbreite (%):** Breite des Leuchtrands relativ zur kürzeren Bildschirmseite.
- **Helligkeit (%):** Stärke des roten Leuchtens.
- **Sanft pulsieren:** Aktiviert oder deaktiviert die langsame Pulsanimation.
- **Testen: Rand sofort zeigen:** Zeigt den Rand sofort ohne Pulsdaten an.

## Ausprobieren

1. In [HypeRate Desktop](https://www.hyperate.io) unter **Integrationen** die Kachel **Desktop Alarm** öffnen, einschalten und die Berechtigungen bestätigen.
2. Das normale Overlay einschalten. Desktop Alarm deckt den Bildschirm ab, lässt aber alle Klicks zu den darunterliegenden Apps durch.
3. Unter **Try it out** beziehungsweise **Testen** auf **Durch die Zonen** klicken. Mit der Standardgrenze von 120 BPM erscheint der rote Rand, sobald die simulierte Herzfrequenz die Grenze erreicht.
4. Alternativ die Einstellung **Testen: Rand sofort zeigen** einschalten. Der Rand erscheint sofort und bleibt sichtbar, bis die Einstellung wieder ausgeschaltet wird.

Bei **Puls steigt** wird nur ungefähr 105 BPM erreicht. Für diesen Test muss **Alarm ab (BPM)** daher auf höchstens etwa 105 gestellt werden.

Made for [HypeRate Desktop](https://www.hyperate.io), your heart rate in games and streams.
