import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATA_DIR = path.resolve(__dirname, '.data');
const REQUESTS_FILE = path.join(DATA_DIR, 'demo-requests.json');

interface DemoRequestRecord {
  id: string;
  createdAt: string;
  fullName: string;
  workEmail: string;
  company: string;
  product: string;
  compliance: string;
  gateMode: string;
  cloudTarget: string;
  notes: string;
  deliveredToWebhook: boolean;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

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
    res.json({
      ok: true,
      webhookConfigured: Boolean(process.env.DEMO_WEBHOOK_URL?.trim()),
      smtpConfigured: Boolean(process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim()),
      notifyEmail: process.env.DEMO_NOTIFY_EMAIL?.trim() || 'helpdesk@neluvi.in',
    });
  });

  app.post('/api/demo-request', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as Record<string, unknown>;
    const fullName = cleanText(body.fullName, 120);
    const workEmail = cleanText(body.workEmail, 160);
    const company = cleanText(body.company, 140);
    const product = cleanText(body.product, 120) || 'Neluvi SDLC Studio';
    const compliance = cleanText(body.compliance, 40) || 'standard';
    const gateMode = cleanText(body.gateMode, 40) || 'full_hitl';
    const cloudTarget = cleanText(body.cloudTarget, 40) || 'aks';
    const notes = cleanText(body.notes, 2000);

    const errors: Record<string, string> = {};
    if (fullName.length < 2) errors.fullName = 'Please enter your full name.';
    if (!workEmail || !EMAIL_PATTERN.test(workEmail)) {
      errors.workEmail = 'Please enter a valid work email address.';
    }
    if (company.length < 2) errors.company = 'Please enter your company or team name.';

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ ok: false, errors });
      return;
    }

    const id = `NLV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const webhookUrl = process.env.DEMO_WEBHOOK_URL?.trim() || '';
    let deliveredToWebhook = false;

    const record: DemoRequestRecord = {
      id,
      createdAt: new Date().toISOString(),
      fullName,
      workEmail,
      company,
      product,
      compliance,
      gateMode,
      cloudTarget,
      notes,
      deliveredToWebhook: false,
    };

    if (webhookUrl && /^https:\/\//i.test(webhookUrl)) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: `New Neluvi Demo Request (${id}) — ${fullName} (${company}, ${workEmail}) · ${product}`,
            submission: record,
          }),
          signal: controller.signal,
        });
        clearTimeout(timeout);
        deliveredToWebhook = webhookRes.ok;
      } catch {
        deliveredToWebhook = false;
      }
    }

    record.deliveredToWebhook = deliveredToWebhook;
    persistLocalRecord(record);

    res.status(201).json({
      ok: true,
      id,
      deliveredToWebhook,
      mode: deliveredToWebhook ? 'webhook' : 'queued',
      message: deliveredToWebhook
        ? 'Your request has been forwarded directly to the Neluvi team.'
        : 'Your request is saved with a reference ID. Connect DEMO_WEBHOOK_URL or SMTP in .env for instant team alerts.',
    });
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
