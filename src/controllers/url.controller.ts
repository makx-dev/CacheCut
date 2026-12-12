import { Request, Response } from 'express';
import {
  createShortUrl,
  resolveUrl,
  validateLongUrl,
  getSeededDemoUrls,
} from '../services/url.service';
import { getClickQueueMetrics } from '../services/clickSyncQueue';
import { getErrorMessage } from '../utils/error';

/**
 * POST /shorten
 * Enforces URL validation, 7-day expiration, and cache pre-warming.
 */
export const shortenUrl = async (req: Request, res: Response) => {
  const { og_url } = req.body;

  const validation = validateLongUrl(og_url);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  try {
    const record = await createShortUrl(og_url);
    return res.status(201).json(record);
  } catch (err: unknown) {
    console.error('[CacheCut] Failed to create short URL:', getErrorMessage(err));
    return res.status(500).json({ error: 'Failed to create short URL' });
  }
};

/**
 * GET /:code
 * The production 302 redirect path.
 * Checks L1 -> L2 -> PG, tracks clicks in Redis, and redirects.
 */
export const redirectUrl = async (req: Request, res: Response) => {
  const { code } = req.params;

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Invalid short code' });
  }

  try {
    const result = await resolveUrl(code);

    if (!result) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    if (result.expired) {
      return res.status(410).json({
        error: 'Link Expired',
        message: 'This demo link has exceeded its 7-day lifetime to protect storage capacity.',
      });
    }

    return res.redirect(302, result.ogUrl);
  } catch (err: unknown) {
    console.error('[CacheCut] Redirect error:', getErrorMessage(err));
    return res.status(500).json({ error: 'Internal redirect error' });
  }
};

/**
 * POST /api/demo/hit/:code
 * Used by the portfolio interactive UI to simulate a redirect inspection without browser-opaque 302 masking.
 * Supports ?flush=L1 (to test L2 Redis hit) and ?flush=L2 (to test PG fallback).
 */
export const demoHitUrl = async (req: Request, res: Response) => {
  const { code } = req.params;
  
  // Strictly allow only 'L1' or 'L2' to prevent arbitrary parameter abuse
  let flushTier: 'L1' | 'L2' | undefined = undefined;
  const rawFlush = req.query.flush || req.body?.flushTier;
  if (rawFlush === 'L1' || rawFlush === 'L2') {
    flushTier = rawFlush;
  }

  if (!code || typeof code !== 'string') {
    return res.status(400).json({ error: 'Invalid short code' });
  }

  try {
    const result = await resolveUrl(code, {
      flushTier,
      fetchRealPersisted: true,
    });

    if (!result) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.json(result);
  } catch (err: unknown) {
    return res.status(500).json({ error: getErrorMessage(err) });
  }
};

/**
 * GET /api/demo/stats
 * Telemetry endpoint exposing queue depth, buffered clicks, and seeded demo URLs (prevents leaking private visitor URLs).
 */
export const demoStats = async (_req: Request, res: Response) => {
  try {
    const [queueMetrics] = await Promise.all([
      getClickQueueMetrics(),
    ]);

    return res.json({
      status: 'healthy',
      queue: queueMetrics,
      seededDemoLinks: getSeededDemoUrls(),
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    return res.status(500).json({ error: getErrorMessage(err) });
  }
};
