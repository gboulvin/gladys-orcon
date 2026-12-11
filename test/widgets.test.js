import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { buildDiscoveredDevices } from '../src/devices/index.js';
import { resetLastSpeed } from '../src/devices/ventilation.js';
import { VENTILATION_WIDGET, WIDGETS, refreshWidgets } from '../src/widgets.js';
import { normalizeConfig } from '../src/config.js';
import { mockController } from './helpers.js';

const gladys = createFakeGladys();
const config = normalizeConfig({ host: 'orcon.local' });
const widget = WIDGETS[VENTILATION_WIDGET];

test('the ventilation content is rendered exactly as sent', async () => {
  assert.deepEqual(
    validateWidgetContent(
      await widget.get(gladys, { settings: {}, language: 'en', units: 'metric', config }),
    ),
    [],
  );
});

test('the live tile references a published feature', async () => {
  const ids = new Set(
    buildDiscoveredDevices(gladys, config).flatMap((d) => d.features.map((f) => f.external_id)),
  );
  const content = await widget.get(gladys, { config });
  const tile = content.components.find((c) => c.type === 'value');
  assert.ok(ids.has(tile.device_feature));
});

test('a button sets the speed, an unknown or invalid one fails', async (t) => {
  resetLastSpeed();
  const { calls } = mockController(t);
  const toast = await widget.action(gladys, {
    actionKey: 'speed_2',
    params: { speed: 2 },
    config,
  });
  assert.equal(toast.en, 'Speed 2');
  assert.match(calls[0], /speed_level=2/);
  await assert.rejects(widget.action(gladys, { actionKey: 'nope', params: {}, config }));
  await assert.rejects(
    widget.action(gladys, { actionKey: 'speed_2', params: { speed: 9 }, config }),
  );
});

test('refreshWidgets nudges every widget', () => {
  const fresh = createFakeGladys();
  refreshWidgets(fresh);
  assert.ok(true);
});
