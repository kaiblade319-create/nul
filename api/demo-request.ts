import type { IncomingMessage, ServerResponse } from 'node:http';
import { MAX_DEMO_BODY_BYTES, processDemoRequest } from '../lib/demoRequest';

type VercelRequest = IncomingMessage & { body?: unknown };

class PayloadTooLargeError extends Error {}

function readJsonBody(req: VercelRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_DEMO_BODY_BYTES) {
        return Promise.reject(new PayloadTooLargeError());
      }
      return Promise.resolve(JSON.parse(req.body));
    }
    return Promise.resolve(req.body);
  }

  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;

    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > MAX_DEMO_BODY_BYTES) {
        reject(new PayloadTooLargeError());
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });

    req.on('error', reject);
  });
}

export default async function handler(req: VercelRequest, res: ServerResponse): Promise<void> {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Allow', 'POST');
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  let rawBody: unknown;
  try {
    rawBody = await readJsonBody(req);
  } catch (err) {
    if (err instanceof PayloadTooLargeError) {
      res.statusCode = 413;
      res.end(JSON.stringify({ ok: false, error: 'Request payload is too large.' }));
      return;
    }
    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }));
    return;
  }

  const result = await processDemoRequest(rawBody);
  res.statusCode = result.status;
  res.end(JSON.stringify(result.body));
}
