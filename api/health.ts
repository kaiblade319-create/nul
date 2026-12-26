import type { IncomingMessage, ServerResponse } from 'node:http';
import { getHealthStatus } from '../lib/demoRequest';

export default function handler(req: IncomingMessage, res: ServerResponse): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  res.statusCode = 200;
  res.end(JSON.stringify(getHealthStatus()));
}
