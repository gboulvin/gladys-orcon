// -----------------------------------------------------------------------------
// Device type: Orcon ventilation unit (one fan, speed 0 = off, 1 to 3).
// -----------------------------------------------------------------------------

import {
  createLogger,
  DEVICE_FEATURE_CATEGORIES,
  DEVICE_FEATURE_TYPES,
  DEVICE_POLL_FREQUENCIES,
} from '@gladysassistant/integration-sdk';
import { MAX_SPEED, MIN_SPEED, readSpeed, writeSpeed } from '../orcon.js';

const DEVICE_TYPE = 'ventilation';
const logger = createLogger({ name: DEVICE_TYPE });

// External id forever: the unit is the only one behind the configured
// controller, so the platform id is fixed (do not derive it from a label).
const PLATFORM_DEVICE_ID = 'orcon-mvs';
const FEATURE = { SPEED: 'speed' };

// Scene trigger key, as declared in the manifest `scene_triggers`.
export const SPEED_CHANGED_TRIGGER = 'speed_changed';

// Last speed seen, to fire the trigger only on a real change.
let lastSpeed;

export function resetLastSpeed() {
  lastSpeed = undefined;
}

export function getLastSpeed() {
  return lastSpeed;
}

/**
 * Publish a speed read from (or sent to) the unit and fire `speed_changed`
 * when it differs from the previous one. The first read only sets the baseline.
 */
export async function publishSpeed(gladys, speed) {
  const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
  await gladys.publishState(ids.feature(FEATURE.SPEED), speed);
  const previous = lastSpeed;
  lastSpeed = speed;
  if (previous !== undefined && previous !== speed) {
    await gladys.publishSceneEvent(SPEED_CHANGED_TRIGGER, {
      device: ids.device,
      speed,
      previous_speed: previous,
    });
  }
}

export const ventilation = {
  key: DEVICE_TYPE,
  sceneTriggers: [SPEED_CHANGED_TRIGGER],

  deviceExternalId(gladys) {
    return gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID).device;
  },

  buildDevice(gladys) {
    const ids = gladys.externalIds(DEVICE_TYPE, PLATFORM_DEVICE_ID);
    return {
      name: 'Orcon ventilation',
      external_id: ids.device,
      // Gladys polls once a minute; the configured interval is applied by
      // skipping polls (see createPoller).
      poll_frequency: DEVICE_POLL_FREQUENCIES.EVERY_MINUTES,
      features: [
        {
          name: 'Fan speed',
          external_id: ids.feature(FEATURE.SPEED),
          category: DEVICE_FEATURE_CATEGORIES.FAN,
          type: DEVICE_FEATURE_TYPES.FAN.SPEED,
          min: MIN_SPEED,
          max: MAX_SPEED,
          read_only: false,
          has_feedback: true,
          keep_history: true,
        },
      ],
    };
  },

  async onPoll(gladys, config) {
    await publishSpeed(gladys, await readSpeed(config));
  },

  actions: {
    // `test_connection` button of the Configuration screen.
    async test_connection(gladys, { config }) {
      try {
        const speed = await readSpeed(config);
        return {
          en: `Connected: the ventilation is at speed ${speed}.`,
          fr: `Connecté : la ventilation est à la vitesse ${speed}.`,
          de: `Verbunden: Die Lüftung läuft auf Stufe ${speed}.`,
          es: `Conectado: la ventilación está en la velocidad ${speed}.`,
        };
      } catch (err) {
        logger.warn(`Connection test failed: ${err.message}`);
        return {
          en: 'The controller does not answer: check the address and the entity name.',
          fr: "Le contrôleur ne répond pas : vérifiez l'adresse et le nom de l'entité.",
          de: 'Der Controller antwortet nicht: Adresse und Entitätsname prüfen.',
          es: 'El controlador no responde: compruebe la dirección y el nombre de la entidad.',
        };
      }
    },
  },

  async onSetValue(gladys, { value, config }) {
    logger.info(`Command received: speed ${value}`);
    // Throws when the unit does not answer: the UI shows the failure.
    const speed = await writeSpeed(config, value);
    await publishSpeed(gladys, speed);
  },
};
