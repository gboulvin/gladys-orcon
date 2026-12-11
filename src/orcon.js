// -----------------------------------------------------------------------------
// Local driver: the Orcon MVS ventilation unit is reached through an ESPHome
// controller (e.g. OrconWifiController) that exposes a `fan` entity on the
// ESPHome `web_server` REST API. Everything stays on the home network.
//
//   GET  http://<host>/fan/<id>                    -> { state: "ON"|"OFF", speed_level: 1..3 }
//   POST http://<host>/fan/<id>/turn_on?speed_level=N
//   POST http://<host>/fan/<id>/turn_off
// -----------------------------------------------------------------------------

export const MIN_SPEED = 0; // off
export const MAX_SPEED = 3; // the unit has three speeds

const TIMEOUT_MS = 5000;

function fanUrl(config, suffix = '') {
  if (!config.host) {
    throw new Error('The controller address is not configured');
  }
  return `http://${config.host}/fan/${encodeURIComponent(config.fan_entity)}${suffix}`;
}

async function call(url, method) {
  const response = await fetch(url, { method, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) {
    throw new Error(`The controller answered HTTP ${response.status}`);
  }
  return response;
}

/**
 * Convert the ESPHome fan state to a speed: 0 when off, else 1 to 3.
 */
export function speedFromState(state) {
  if (!state || String(state.state).toUpperCase() !== 'ON') {
    return 0;
  }
  const level = Math.round(Number(state.speed_level ?? 1));
  return Math.min(MAX_SPEED, Math.max(1, Number.isFinite(level) ? level : 1));
}

/** Read the current speed (0 to 3). */
export async function readSpeed(config) {
  const response = await call(fanUrl(config), 'GET');
  return speedFromState(await response.json());
}

/** Set the speed (0 = off, 1 to 3). */
export async function writeSpeed(config, speed) {
  const level = Math.round(Number(speed));
  if (!Number.isFinite(level) || level < MIN_SPEED || level > MAX_SPEED) {
    throw new Error(`Invalid speed: ${speed}`);
  }
  await call(
    level === 0 ? fanUrl(config, '/turn_off') : fanUrl(config, `/turn_on?speed_level=${level}`),
    'POST',
  );
  return level;
}
