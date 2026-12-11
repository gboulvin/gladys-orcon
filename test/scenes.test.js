import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { resetLastSpeed } from '../src/devices/ventilation.js';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { normalizeConfig } from '../src/config.js';
import { mockController } from './helpers.js';

const config = normalizeConfig({ host: 'orcon.local' });

test('set_speed drives the unit and returns the applied speed', async (t) => {
  resetLastSpeed();
  const { calls } = mockController(t);
  const gladys = createFakeGladys();
  const out = await SCENE_ACTIONS.set_speed(gladys, { fields: { speed: 3 }, config });
  assert.deepEqual(out, { speed: 3 });
  assert.match(calls[0], /speed_level=3/);
});

test('set_speed throws on an invalid speed (fails this action only)', async (t) => {
  mockController(t);
  await assert.rejects(
    SCENE_ACTIONS.set_speed(createFakeGladys(), { fields: { speed: 7 }, config }),
  );
});

test('refresh reads the speed', async (t) => {
  resetLastSpeed();
  mockController(t, { state: 'ON', speed_level: 2 });
  const gladys = createFakeGladys();
  assert.deepEqual(await SCENE_ACTIONS.refresh(gladys, { config }), { speed: 2 });
});
