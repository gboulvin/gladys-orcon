import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_CONFIG, normalizeConfig } from '../src/config.js';

test('normalizeConfig applies the defaults', () => {
  const config = normalizeConfig();
  assert.equal(config.fan_entity, DEFAULT_CONFIG.fan_entity);
  assert.equal(config.poll_frequency, 60);
  assert.equal(config.host, '');
});

test('normalizeConfig cleans the host and forces the types', () => {
  const config = normalizeConfig({ host: ' http://192.168.1.5/ ', poll_frequency: '120' });
  assert.equal(config.host, '192.168.1.5');
  assert.equal(config.poll_frequency, 120);
});
