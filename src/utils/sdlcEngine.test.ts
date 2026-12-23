import test from 'node:test';
import assert from 'node:assert/strict';
import { AGENTS, PIPELINE_STAGES } from '../data/sdlcData';
import {
  countActiveGates,
  estimateDelivery,
  filterAgents,
  getStageGateBehavior,
  validateDemoForm,
} from './sdlcEngine';

test('filterAgents returns all 15 agents when category is all and query is empty', () => {
  const all = filterAgents('all', '');
  assert.equal(all.length, 15);
  assert.equal(AGENTS.length, 15);
});

test('filterAgents partitions categories cleanly and matches search queries', () => {
  const discovery = filterAgents('discovery', '');
  const quality = filterAgents('quality', '');
  const build = filterAgents('build', '');
  const ops = filterAgents('operations', '');

  assert.equal(discovery.length + quality.length + build.length + ops.length, 15);

  const swagger = filterAgents('all', 'swagger');
  assert.equal(swagger.length, 3);
  assert.ok(swagger.some((a) => a.name === 'Swagger Spec Agent'));

  const empty = filterAgents('operations', 'swagger');
  assert.equal(empty.length, 0);
});

test('gate mode counts reduce manual checkpoints from Full HITL to Semi-Auto to Full Auto', () => {
  const full = countActiveGates('full_hitl');
  const semi = countActiveGates('semi_auto');
  const auto = countActiveGates('full_auto');

  assert.equal(PIPELINE_STAGES.length, 21);
  assert.ok(full.manual >= 8, `Expected at least 8 HITL gates in full mode, got ${full.manual}`);
  assert.ok(semi.manual > 0 && semi.manual < full.manual);
  assert.equal(auto.manual, 0);
  assert.equal(full.automatedThresholds, 2);
  assert.equal(semi.automatedThresholds, 2);
  assert.equal(auto.automatedThresholds, 2);
});

test('getStageGateBehavior keeps policy threshold active even in full_auto', () => {
  const scoreGate = PIPELINE_STAGES.find((s) => s.id === 'score-gate');
  assert.ok(scoreGate);
  const behavior = getStageGateBehavior(scoreGate, 'full_auto');
  assert.equal(behavior.mode, 'policy_threshold');
});

test('estimateDelivery produces consistent compression for enterprise app', () => {
  const standard = estimateDelivery('enterprise_app', 'standard', 'semi_auto');
  const bfsiFull = estimateDelivery('enterprise_app', 'bfsi', 'full_hitl');

  assert.equal(standard.baselineWeeks, 12);
  assert.ok(standard.projectedWeeks >= 2.5 && standard.projectedWeeks <= 4.5);
  assert.ok(bfsiFull.projectedWeeks > standard.projectedWeeks);
  assert.equal(bfsiFull.owaspThreshold, 92);
  assert.ok(standard.compressionPercent >= 65);
});

test('validateDemoForm rejects empty/invalid inputs and accepts valid submissions', () => {
  const invalid = validateDemoForm({
    fullName: '',
    workEmail: 'not-an-email',
    company: 'A',
    compliance: 'soc2',
    gateMode: 'semi_auto',
    cloudTarget: 'aws' as never,
    notes: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.company);

  const valid = validateDemoForm({
    fullName: 'Priya Nair',
    workEmail: 'priya@acme-bank.in',
    company: 'Acme Financial',
    compliance: 'bfsi',
    gateMode: 'full_hitl',
    cloudTarget: 'aks',
    notes: 'Payment settlement modernization BRD.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
