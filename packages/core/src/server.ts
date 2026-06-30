import Fastify from 'fastify';

const app = Fastify({ logger: true });

app.get('/health', async () => ({ status: 'ok' }));

app.listen({ port: Number(process.env.CORE_PORT) || 8080, host: '0.0.0.0' }, (err, address) => {
  if (err) throw err;
  console.log(`Core listening at ${address}`);
});
