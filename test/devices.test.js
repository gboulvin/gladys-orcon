import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import {
  DEVICE_BLUEPRINTS,
  buildDiscoveredDevices,
  createPoller,
  findBlueprintByDevice,
} from '../src/devices/index.js';
import { resetLastSpeed, ventilation } from '../src/devices/ventilation.js';
import { speedFromState, writeSpeed } from '../src/orcon.js';
import { normalizeConfig } from '../src/config.js';
import { mockController } from './helpers.js';

const config = normalizeConfig({ host: 'orcon.local' });

test('Gladys accepts the discovery payload, features are complete', async () => {
  const gladys = createFakeGladys();
  const devices = buildDiscoveredDevices(gladys, config);
  await gladys.publishDiscoveredDevices(devices);
  for (const feature of devices.flatMap((d) => d.features)) {
    assert.ok(feature.name);
    assert.ok(Number.isFinite(feature.min) && Number.isFinite(feature.max));
    assert.equal(typeof feature.read_only, 'boolean');
    assert.equal(typeof feature.has_feedback, 'boolean');
  }
});

test('speedFromState maps the ESPHome fan state', () => {
  assert.equal(speedFromState({ state: 'OFF' }), 0);
  assert.equal(speedFromState({ state: 'ON', speed_level: 2 }), 2);
  assert.equal(speedFromState({ state: 'ON' }), 1);
  assert.equal(speedFromState({ state: 'ON', speed_level: 9 }), 3);
});

test('writeSpeed rejects an out of range speed and an unset host', async (t) => {
  mockController(t);
  await assert.rejects(writeSpeed(config, 4));
  await assert.rejects(writeSpeed(normalizeConfig(), 1), /not configured/);
});

test('onSetValue sends the command and publishes the state', async (t) => {
  resetLastSpeed();
  const { calls } = mockController(t);
  const gladys = createFakeGladys();
  const feature = ventilation.buildDevice(gladys, config).features[0];
  await ventilation.onSetValue(gladys, { feature, value: 2, config });
  assert.match(
    calls[0],
    /POST http:\/\/orcon\.local\/fan\/orcon_ventilation\/turn_on\?speed_level=2/,
  );
  assert.equal(gladys.fake.lastState(feature.external_id), 2);
});

test('onSetValue fails when the controller refuses', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => ({ ok: false, status: 500 }));
  const gladys = createFakeGladys();
  await assert.rejects(ventilation.onSetValue(gladys, { value: 1, config }), /HTTP 500/);
});

test('onPoll publishes the speed and fires speed_changed only on a change', async (t) => {
  resetLastSpeed();
  const controller = mockController(t, { state: 'ON', speed_level: 1 });
  const gladys = createFakeGladys();
  await ventilation.onPoll(gladys, config);
  assert.equal(gladys.fake.sceneEvents.length, 0, 'the first read is the baseline');
  await ventilation.onPoll(gladys, config);
  assert.equal(gladys.fake.sceneEvents.length, 0, 'no change, no event');
  controller.set({ state: 'ON', speed_level: 3 });
  await ventilation.onPoll(gladys, config);
  assert.equal(gladys.fake.sceneEvents.length, 1);
  assert.equal(gladys.fake.sceneEvents[0].key, 'speed_changed');
  assert.equal(gladys.fake.sceneEvents[0].data.speed, 3);
  assert.equal(gladys.fake.sceneEvents[0].data.previous_speed, 1);
});

test('the poller routes to the blueprint and honours poll_frequency', async (t) => {
  resetLastSpeed();
  mockController(t, { state: 'OFF' });
  const gladys = createFakeGladys();
  const device = { external_id: ventilation.deviceExternalId(gladys) };
  assert.equal(findBlueprintByDevice(gladys, device), DEVICE_BLUEPRINTS[0]);
  const poll = createPoller();
  const slow = { ...config, poll_frequency: 600 };
  assert.equal(await poll(gladys, device, slow), true);
  assert.equal(await poll(gladys, device, slow), false, 'skipped: not due');
});

test('test_connection reports success and failure in four languages', async (t) => {
  mockController(t, { state: 'ON', speed_level: 2 });
  const gladys = createFakeGladys();
  const ok = await ventilation.actions.test_connection(gladys, { config });
  assert.ok(ok.en.includes('2') && ok.de && ok.es && ok.fr);
  t.mock.method(globalThis, 'fetch', async () => {
    throw new Error('down');
  });
  const ko = await ventilation.actions.test_connection(gladys, { config });
  assert.ok(ko.en && ko.fr && ko.de && ko.es);
});
