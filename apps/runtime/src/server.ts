import Fastify from 'fastify';

const server = Fastify({ logger: true, disableRequestLogging: false });

server.get('/health', async () => ({ status: 'ok', service: 'momken-apex-runtime' }));

const port = Number(process.env.RUNTIME_PORT ?? 4100);

try {
  await server.listen({ host: '0.0.0.0', port });
} catch (error) {
  server.log.error(error);
  process.exitCode = 1;
}
