// Scene actions (manifest `scene_actions`). Scene TRIGGERS are fired by the
// device itself, see src/devices/ventilation.js.

import { createLogger } from '@gladysassistant/integration-sdk';
import { publishSpeed } from './devices/ventilation.js';
import { readSpeed, writeSpeed } from './orcon.js';

const logger = createLogger({ name: 'scenes' });

export const SCENE_ACTIONS = {
  async set_speed(gladys, { fields, config }) {
    logger.info(`Scene action set_speed <- ${fields.speed}`);
    const speed = await writeSpeed(config, fields.speed);
    await publishSpeed(gladys, speed);
    return { speed };
  },

  async refresh(gladys, { config }) {
    const speed = await readSpeed(config);
    await publishSpeed(gladys, speed);
    return { speed };
  },
};
