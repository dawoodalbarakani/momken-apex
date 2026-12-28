import { afterEach, describe, expect, it } from 'vitest';
import { buildRuntimeServer } from './server.js';

const servers: ReturnType<typeof buildRuntimeServer>[] = [];

afterEach(async () => {
  await Promise.all(servers.splice(0).map((server) => server.close()));
});

describe('runtime health endpoint', () => {
  it('returns runtime readiness without opening a network port', async () => {
    const server = buildRuntimeServer();
    servers.push(server);

    const response = await server.inject({ method: 'GET', url: '/health' });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({ status: 'ok', service: 'momken-apex-runtime' });
  });
});
