import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeBrdBrief, SAMPLE_BRDS } from './sandboxEngine.ts';

test('SAMPLE_BRDS includes 3 realistic briefs with non-empty text', () => {
  assert.equal(SAMPLE_BRDS.length, 3);
  for (const sample of SAMPLE_BRDS) {
    assert.ok(sample.label.length > 0);
    assert.ok(sample.text.length > 100);
  }
});

test('analyzeBrdBrief scores complete BFSI sample above gate threshold and detects bfsi compliance', () => {
  const bfsiSample = SAMPLE_BRDS[0];
  const result = analyzeBrdBrief(bfsiSample.text);

  assert.equal(result.gateStatus, 'pass');
  assert.ok(result.score >= 60 && result.score <= 100);
  assert.equal(result.recommendedCompliance, 'bfsi');
  assert.equal(result.totalCriteria, 10);
  assert.ok(result.passedCount >= 8);
  assert.equal(result.sampleStories.length, 3);
  assert.equal(result.sampleEndpoints.length, 3);
  assert.ok(result.sampleEndpoints[0].path.includes('settlements'));
});

test('analyzeBrdBrief detects HIPAA compliance for clinic intake sample', () => {
  const hipaaSample = SAMPLE_BRDS[1];
  const result = analyzeBrdBrief(hipaaSample.text);

  assert.equal(result.gateStatus, 'pass');
  assert.equal(result.recommendedCompliance, 'hipaa');
  assert.ok(result.sampleEndpoints[0].path.includes('intakes'));
});

test('analyzeBrdBrief detects SOC 2 and vendors slug for Internal Vendor Approvals sample even with payout word', () => {
  const vendorSample = SAMPLE_BRDS[2];
  const result = analyzeBrdBrief(vendorSample.text);

  assert.equal(result.recommendedCompliance, 'soc2');
  assert.ok(result.sampleEndpoints[0].path.includes('vendors'));
});

test('analyzeBrdBrief rejects very short or empty briefs with actionable missing tips', () => {
  const empty = analyzeBrdBrief('');
  assert.equal(empty.score, 0);
  assert.equal(empty.gateStatus, 'needs_work');
  assert.equal(empty.passedCount, 0);
  assert.equal(empty.missingTips.length, 10);

  const brief = analyzeBrdBrief('Build app.');
  assert.equal(brief.score, 0);
  assert.equal(brief.gateStatus, 'needs_work');
  assert.equal(brief.timelineLabel, 'Fix gaps first (1 day)');
});
