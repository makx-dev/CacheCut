import dotenv from 'dotenv';
dotenv.config();

import express, { Request, Response } from 'express';
import urlRoutes from './routes/url.routes';
import { initDb } from './db/migrate';
import { redis } from './db/redis';
import { pool } from './db/pool';
import {
  startClickSyncScheduler,
  shutdownClickSync,
  getClickQueueMetrics,
} from './services/clickSyncQueue';
import { renderLandingPage } from './views/landingPage';
import { getErrorMessage } from './utils/error';

const app = express();

// 1. Trust Render's reverse proxy for accurate IP rate limiting
app.set('trust proxy', 1);

app.disable('x-powered-by');
app.disable('etag');
app.use(express.json({ limit: '10kb' }));

// 2. Health & Readiness Endpoint
app.get('/health', async (_req: Request, res: Response) => {
  try {
    const [dbRes, redisPong] = await Promise.all([
      pool.query('SELECT 1'),
      redis.ping(),
    ]);

    const queueMetrics = await getClickQueueMetrics();

    return res.status(200).json({
      status: 'healthy',
      postgres: dbRes.rowCount === 1 ? 'connected' : 'error',
      redis: redisPong === 'PONG' ? 'connected' : 'error',
      clickQueue: queueMetrics,
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    return res.status(503).json({
      status: 'unhealthy',
      error: getErrorMessage(err),
      timestamp: new Date().toISOString(),
    });
  }
});

// 4. Interactive Portfolio Landing Page
app.get('/', async (_req: Request, res: Response) => {
  return res.send(renderLandingPage());
});

// 5. Mount Core URL and API Routes
app.use('/', urlRoutes);

// 6. Catch-all for undefined routes
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// 7. Server Boot & Database Initialization
const PORT = Number(process.env.PORT) || 3000;

async function bootstrap() {
  try {
    // Run idempotent database migrations (table creation & index setup)
    await initDb();

    // Start the embedded BullMQ 10s click persistence scheduler
    startClickSyncScheduler(10000);

    const server = app.listen(PORT, () => {
      console.log(`[CacheCut] High-throughput URL engine running on port ${PORT}`);
      console.log(`[CacheCut] Embedded BullMQ click-sync worker & scheduler active`);
    });

    // Graceful Shutdown Handling
    const handleShutdown = async (signal: string) => {
      console.log(`[CacheCut] ${signal} received. Initiating graceful shutdown...`);
      server.close();
      await shutdownClickSync();
      await redis.quit();
      await pool.end();
      console.log('[CacheCut] Graceful shutdown complete.');
      process.exit(0);
    };

    process.on('SIGTERM', () => handleShutdown('SIGTERM'));
    process.on('SIGINT', () => handleShutdown('SIGINT'));
  } catch (err: unknown) {
    console.error('[CacheCut] Startup bootstrap failed:', getErrorMessage(err));
    process.exit(1);
  }
}

bootstrap();
