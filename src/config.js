// Defaults: they MUST stay consistent with the `default` values declared in the
// `config_schema` of the manifest.
export const DEFAULT_CONFIG = {
  // Address of the ESPHome controller inside the Orcon unit (web_server).
  host: '',
  // ESPHome object id of the fan entity (URL: /fan/<id>).
  fan_entity: 'orcon_ventilation',
  // Seconds between two reads. Gladys polls at most once a minute.
  poll_frequency: 60,
};

/**
 * Merge the user config with the defaults and force the types (a form can
 * send strings).
 * @param {Record<string, unknown>} raw config returned by the SDK
 */
export function normalizeConfig(raw = {}) {
  const frequency = Number(raw.poll_frequency ?? DEFAULT_CONFIG.poll_frequency);
  return {
    ...DEFAULT_CONFIG,
    ...raw,
    host: String(raw.host ?? DEFAULT_CONFIG.host)
      .trim()
      .replace(/^https?:\/\//, '')
      .replace(/\/+$/, ''),
    fan_entity: String(raw.fan_entity || DEFAULT_CONFIG.fan_entity).trim(),
    poll_frequency: Number.isFinite(frequency) ? frequency : DEFAULT_CONFIG.poll_frequency,
  };
}
