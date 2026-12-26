import crypto from 'node:crypto';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const MAX_DEMO_BODY_BYTES = 64 * 1024;

export interface DemoRequestRecord {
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

export interface DemoSubmissionResult {
  status: number;
  body:
    | { ok: false; errors: Record<string, string> }
    | {
        ok: true;
        id: string;
        deliveredToWebhook: boolean;
        mode: 'webhook' | 'queued';
        message: string;
      };
  record?: DemoRequestRecord;
}

export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

/**
 * Ensures configured webhook destinations use public HTTPS endpoints only,
 * blocking loopback, private-network, and link-local addresses.
 */
export function isSafeWebhookUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }
  if (parsed.protocol !== 'https:') return false;

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return false;
  if (
    host === 'localhost' ||
    host === '::1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return false;
  }

  // Block IPv4 loopback, private, and link-local ranges
  const ipv4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (a === 10 || a === 127 || a === 0) return false;
    if (a === 169 && b === 254) return false;
    if (a === 192 && b === 168) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
  }

  // Block IPv6 unique local and link-local ranges
  if (/^(fc|fd|fe80)/i.test(host)) return false;

  return true;
}

export function getHealthStatus() {
  const webhookUrl = process.env.DEMO_WEBHOOK_URL?.trim() || '';
  return {
    ok: true,
    webhookConfigured: isSafeWebhookUrl(webhookUrl),
    smtpConfigured: Boolean(process.env.SMTP_HOST?.trim() && process.env.SMTP_USER?.trim()),
    notifyEmail: process.env.DEMO_NOTIFY_EMAIL?.trim() || 'helpdesk@neluvi.in',
  };
}

export function validateDemoSubmission(rawBody: unknown):
  | { valid: false; errors: Record<string, string> }
  | { valid: true; data: Omit<DemoRequestRecord, 'id' | 'createdAt' | 'deliveredToWebhook'> } {
  const body =
    rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)
      ? (rawBody as Record<string, unknown>)
      : {};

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
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { fullName, workEmail, company, product, compliance, gateMode, cloudTarget, notes },
  };
}

export async function processDemoRequest(rawBody: unknown): Promise<DemoSubmissionResult> {
  const validated = validateDemoSubmission(rawBody);
  if (!validated.valid) {
    return { status: 400, body: { ok: false, errors: validated.errors } };
  }

  const id = `NLV-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const webhookUrl = process.env.DEMO_WEBHOOK_URL?.trim() || '';
  let deliveredToWebhook = false;

  const record: DemoRequestRecord = {
    id,
    createdAt: new Date().toISOString(),
    ...validated.data,
    deliveredToWebhook: false,
  };

  if (isSafeWebhookUrl(webhookUrl)) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `New Neluvi Demo Request (${id}) — ${record.fullName} (${record.company}, ${record.workEmail}) · ${record.product}`,
          submission: record,
        }),
        signal: controller.signal,
      });
      deliveredToWebhook = webhookRes.ok;
    } catch {
      deliveredToWebhook = false;
    } finally {
      clearTimeout(timeout);
    }
  }

  record.deliveredToWebhook = deliveredToWebhook;

  return {
    status: 201,
    record,
    body: {
      ok: true,
      id,
      deliveredToWebhook,
      mode: deliveredToWebhook ? 'webhook' : 'queued',
      message: deliveredToWebhook
        ? 'Your request has been forwarded directly to the Neluvi team.'
        : 'Your request is saved with a reference ID. Connect DEMO_WEBHOOK_URL in your deployment environment for instant team alerts.',
    },
  };
}
