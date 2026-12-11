# Orcon

Steuern Sie Ihre Orcon-MVS-Lüftung aus Gladys, ganz im lokalen Netzwerk.

## Voraussetzungen

Die Anlage muss über einen ESPHome-Controller (z. B. die Platine OrconWifiController) mit aktivierter Komponente `web_server` und einer `fan`-Entität (Stufen 1 bis 3) gesteuert werden. Die Integration spricht per HTTP im Heimnetz mit ihm: keine Cloud, kein Konto.

## Installation

1. Öffnen Sie in Gladys **Integrationen** und dann den Store für externe Integrationen.
2. Suchen Sie **Orcon** und klicken Sie auf **Installieren**.
3. Warten Sie, bis der Container gestartet ist.

## Konfiguration

Geben Sie im Reiter **Konfiguration** die **Adresse des Controllers** (IP oder Hostname) und gegebenenfalls die **Kennung der Lüfter-Entität** an (Standard `orcon_ventilation`, URL `/fan/<id>`). Mit **Verbindung testen** prüfen Sie die Eingaben.

## Verwendung

Fügen Sie im Reiter Erkennung das Gerät **Orcon ventilation** hinzu: eine Funktion _Lüfterstufe_ von 0 (Aus) bis 3, les- und steuerbar, im gewählten Intervall aktualisiert (mindestens eine Minute).

## Szenen und Dashboards

- Auslöser **Lüfterstufe geändert**: wird ausgelöst, wenn sich die Stufe ändert (Fernbedienung, Szene, Dashboard); Filter auf die neue Stufe; Variablen `speed` und `previous_speed`.
- Aktion **Lüfterstufe einstellen**: Aus oder Stufe 1 bis 3; Ausgabe `speed`.
- Aktion **Lüfterstufe auslesen**: liest die Anlage sofort aus; Ausgabe `speed`.
- Widget **Lüftung**: aktuelle Stufe und Tasten Aus, 1, 2, 3.

## Hilfe

Fragen oder Probleme? Fragen Sie im [Gladys-Community-Forum](https://community.gladysassistant.com) oder eröffnen Sie ein Issue im [GitHub-Repository](https://github.com/gboulvin/gladys-orcon/issues).
