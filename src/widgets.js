// Dashboard widgets (manifest `widgets`): declarative content rendered by Gladys.

import { createLogger, DEVICE_FEATURE_CATEGORIES } from '@gladysassistant/integration-sdk';
import { publishSpeed, ventilation } from './devices/ventilation.js';
import { MAX_SPEED, writeSpeed } from './orcon.js';

const logger = createLogger({ name: 'widgets' });

export const VENTILATION_WIDGET = 'ventilation';

const LABELS = {
  0: { en: 'Off', fr: 'Arrêt', de: 'Aus', es: 'Apagado' },
  1: { en: 'Speed 1', fr: 'Vitesse 1', de: 'Stufe 1', es: 'Velocidad 1' },
  2: { en: 'Speed 2', fr: 'Vitesse 2', de: 'Stufe 2', es: 'Velocidad 2' },
  3: { en: 'Speed 3', fr: 'Vitesse 3', de: 'Stufe 3', es: 'Velocidad 3' },
};

export const WIDGETS = {
  [VENTILATION_WIDGET]: {
    async get(gladys, { config }) {
      logger.debug(`onWidgetGet <- ${VENTILATION_WIDGET}`);
      const feature = ventilation
        .buildDevice(gladys, config)
        .features.find((f) => f.category === DEVICE_FEATURE_CATEGORIES.FAN);
      const buttons = [0, 1, 2, 3].map((speed) => ({
        type: 'button',
        label: LABELS[speed],
        icon: speed === 0 ? 'power' : 'wind',
        style: speed === 0 ? 'secondary' : 'primary',
        // `params` are declared here and sent back as-is.
        action: { key: `speed_${speed}`, params: { speed } },
      }));
      return {
        ttl_seconds: 300,
        components: [
          // Live tile: follows the published state.
          {
            type: 'value',
            label: { en: 'Fan speed', fr: 'Vitesse', de: 'Lüfterstufe', es: 'Velocidad' },
            icon: 'wind',
            device_feature: feature.external_id,
          },
          ...buttons,
        ],
      };
    },

    async action(gladys, { actionKey, params, config }) {
      logger.info(`onWidgetAction <- ${VENTILATION_WIDGET}.${actionKey}`);
      if (!/^speed_[0-3]$/.test(actionKey)) {
        throw new Error(`Unknown widget action: ${actionKey}`);
      }
      const speed = Number(params.speed);
      if (!Number.isInteger(speed) || speed < 0 || speed > MAX_SPEED) {
        throw new Error(`Invalid speed: ${params.speed}`);
      }
      await publishSpeed(gladys, await writeSpeed(config, speed));
      return LABELS[speed];
    },
  },
};

/** Ask the core to re-pull every widget now (after a reconnection). */
export function refreshWidgets(gladys) {
  for (const key of Object.keys(WIDGETS)) {
    gladys.requestWidgetRefresh(key);
  }
}
