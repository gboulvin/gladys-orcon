// Fake ESPHome controller: replaces fetch, never touches the network.
export function mockController(t, initial = { state: 'OFF' }) {
  const calls = [];
  let state = { ...initial };
  t.mock.method(globalThis, 'fetch', async (url, init = {}) => {
    const method = init.method ?? 'GET';
    calls.push(`${method} ${url}`);
    const { pathname, searchParams } = new URL(url);
    if (pathname.endsWith('/turn_off')) state = { state: 'OFF' };
    if (pathname.endsWith('/turn_on')) {
      state = { state: 'ON', speed_level: Number(searchParams.get('speed_level')) };
    }
    return { ok: true, status: 200, json: async () => state };
  });
  return { calls, set: (next) => (state = next) };
}
