# Orcon

Pilotez votre ventilation Orcon MVS depuis Gladys, entièrement sur votre réseau local.

## Prérequis

L'unité doit être pilotée par un contrôleur ESPHome (par exemple la carte OrconWifiController) avec le composant `web_server` activé et une entité `fan` (vitesses 1 à 3). L'intégration lui parle en HTTP sur votre réseau : pas de cloud, pas de compte.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le magasin d'intégrations externes.
2. Cherchez **Orcon** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur.

## Configuration

Dans l'onglet **Configuration**, saisissez l'**adresse du contrôleur** (IP ou nom d'hôte) et, si elle diffère, l'**identifiant de l'entité ventilateur** (par défaut `orcon_ventilation`, URL `/fan/<id>`). Cliquez sur **Tester la connexion** pour vérifier.

## Utilisation

Dans l'onglet Découverte, ajoutez l'appareil **Orcon ventilation** : une fonction _Vitesse_ de 0 (arrêt) à 3, lisible et commandable, rafraîchie à l'intervalle choisi (une minute minimum).

## Scènes et tableaux de bord

- Déclencheur **Vitesse de ventilation modifiée** : émis quand la vitesse change (télécommande, scène, tableau de bord) ; filtre sur la nouvelle vitesse ; variables `speed` et `previous_speed`.
- Action **Régler la vitesse de ventilation** : arrêt ou vitesse 1 à 3 ; sortie `speed`.
- Action **Lire la vitesse de ventilation** : lit l'unité tout de suite ; sortie `speed`.
- Widget **Ventilation** : vitesse actuelle et boutons Arrêt, 1, 2, 3.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez un ticket sur le [dépôt GitHub](https://github.com/gboulvin/gladys-orcon/issues).
