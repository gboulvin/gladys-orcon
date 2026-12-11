# Orcon

Control your Orcon MVS ventilation unit from Gladys, entirely on your local network.

## Prerequisites

The unit must be driven by an ESPHome controller (for example the OrconWifiController board) with the `web_server` component enabled and a `fan` entity (speeds 1 to 3). The integration talks to it over HTTP on your network: no cloud, no account.

## Installation

1. In Gladys, open **Integrations**, then the external integrations store.
2. Search for **Orcon** and click **Install**.
3. Wait for the container to start.

## Configuration

In the **Configuration** tab, enter the **controller address** (IP or host name) and, if it differs, the **fan entity id** (default `orcon_ventilation`, URL `/fan/<id>`). Click **Test the connection** to check.

## Usage

In the Discovery tab, add the **Orcon ventilation** device: a _Fan speed_ feature from 0 (off) to 3, readable and controllable, refreshed at the chosen interval (one minute minimum).

## Scenes and dashboards

- Trigger **Ventilation speed changed**: fired when the speed changes (remote, scene, dashboard); filter on the new speed; variables `speed` and `previous_speed`.
- Action **Set the ventilation speed**: off or speed 1 to 3; output `speed`.
- Action **Read the ventilation speed**: reads the unit now; output `speed`.
- Widget **Ventilation**: current speed and buttons Off, 1, 2, 3.

## Help

A question or a problem? Ask on the [Gladys community forum](https://community.gladysassistant.com) or open an issue on the [GitHub repository](https://github.com/gboulvin/gladys-orcon/issues).
