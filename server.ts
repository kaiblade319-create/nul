import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import {
  type DemoRequestRecord,
  getHealthStatus,
  processDemoRequest,
} from './lib/demoRequest';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

const DATA_DIR = path.resolve(__dirname, '.data');
const REQUESTS_FILE = path.join(DATA_DIR, 'demo-requests.json');

function persistLocalRecord(record: DemoRequestRecord): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    let existing: DemoRequestRecord[] = [];
    if (fs.existsSync(REQUESTS_FILE)) {
      const raw = fs.readFileSync(REQUESTS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as DemoRequestRecord[];
      }
    }
    existing.unshift(record);
    fs.writeFileSync(REQUESTS_FILE, JSON.stringify(existing.slice(0, 200), null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only or ephemeral containers
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    res.json(getHealthStatus());
  });

  app.post('/api/demo-request', async (req: Request, res: Response) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    const result = await processDemoRequest(req.body);
    if (result.record) {
      persistLocalRecord(result.record);
    }
    res.status(result.status).json(result.body);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Neluvi SDLC Studio running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
