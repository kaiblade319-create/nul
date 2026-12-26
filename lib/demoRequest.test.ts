import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getHealthStatus,
  isSafeWebhookUrl,
  processDemoRequest,
  validateDemoSubmission,
} from './demoRequest';

test('isSafeWebhookUrl allows public HTTPS endpoints and blocks unsafe schemes/hosts', () => {
  assert.equal(isSafeWebhookUrl('https://hooks.slack.com/services/T00/B00/XXX'), true);
  assert.equal(isSafeWebhookUrl('http://hooks.slack.com/services/T00/B00/XXX'), false);
  assert.equal(isSafeWebhookUrl('https://localhost:3000/hook'), false);
  assert.equal(isSafeWebhookUrl('https://127.0.0.1/hook'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data'), false);
  assert.equal(isSafeWebhookUrl('https://10.0.0.5/hook'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.10/hook'), false);
  assert.equal(isSafeWebhookUrl('https://172.16.0.1/hook'), false);
  assert.equal(isSafeWebhookUrl('https://internal-api.local/hook'), false);
  assert.equal(isSafeWebhookUrl('not-a-url'), false);
  assert.equal(isSafeWebhookUrl(''), false);
});

test('validateDemoSubmission rejects missing/invalid fields and trims valid fields', () => {
  const invalid = validateDemoSubmission({ fullName: 'A', workEmail: 'bad', company: '' });
  assert.equal(invalid.valid, false);
  if (!invalid.valid) {
    assert.ok(invalid.errors.fullName);
    assert.ok(invalid.errors.workEmail);
    assert.ok(invalid.errors.company);
  }

  const valid = validateDemoSubmission({
    fullName: '  Priya Sharma  ',
    workEmail: ' priya@acme.com ',
    company: ' Acme Financial ',
  });
  assert.equal(valid.valid, true);
  if (valid.valid) {
    assert.equal(valid.data.fullName, 'Priya Sharma');
    assert.equal(valid.data.workEmail, 'priya@acme.com');
    assert.equal(valid.data.company, 'Acme Financial');
    assert.equal(valid.data.product, 'Neluvi SDLC Studio');
  }
});

test('processDemoRequest returns 400 on invalid payloads and 201 with NLV ref ID when valid', async () => {
  const bad = await processDemoRequest({});
  assert.equal(bad.status, 400);
  assert.equal(bad.body.ok, false);

  const prevWebhook = process.env.DEMO_WEBHOOK_URL;
  process.env.DEMO_WEBHOOK_URL = '';
  try {
    const good = await processDemoRequest({
      fullName: 'Priya Sharma',
      workEmail: 'priya@acme.com',
      company: 'Acme Financial',
      compliance: 'bfsi',
    });
    assert.equal(good.status, 201);
    assert.equal(good.body.ok, true);
    if (good.body.ok) {
      assert.match(good.body.id, /^NLV-[A-F0-9]{6}$/);
      assert.equal(good.body.mode, 'queued');
    }
  } finally {
    process.env.DEMO_WEBHOOK_URL = prevWebhook;
  }
});

test('getHealthStatus reflects webhook safety status', () => {
  const prevWebhook = process.env.DEMO_WEBHOOK_URL;
  try {
    process.env.DEMO_WEBHOOK_URL = 'http://localhost:9999/unsafe';
    assert.equal(getHealthStatus().webhookConfigured, false);
    process.env.DEMO_WEBHOOK_URL = 'https://hooks.slack.com/services/T/B/X';
    assert.equal(getHealthStatus().webhookConfigured, true);
  } finally {
    process.env.DEMO_WEBHOOK_URL = prevWebhook;
  }
});
