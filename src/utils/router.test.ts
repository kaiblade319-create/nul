import assert from 'node:assert/strict';
import test from 'node:test';
import { getProductRoute, getRouteMeta, parseHashRoute, toRouteHash } from './router.ts';

test('parseHashRoute maps empty and root hashes to home route', () => {
  assert.equal(parseHashRoute(''), '/');
  assert.equal(parseHashRoute('#'), '/');
  assert.equal(parseHashRoute('#/'), '/');
});

test('parseHashRoute resolves valid multi-page hashes including sandbox and all 6 products', () => {
  assert.equal(parseHashRoute('#/pipeline'), '/pipeline');
  assert.equal(parseHashRoute('#pipeline'), '/pipeline');
  assert.equal(parseHashRoute('#/sandbox'), '/sandbox');
  assert.equal(parseHashRoute('#/agents/'), '/agents');
  assert.equal(parseHashRoute('#/security?profile=bfsi'), '/security');
  assert.equal(parseHashRoute('#/products'), '/products');
  assert.equal(parseHashRoute('#/products/sentinel'), '/products/sentinel');
  assert.equal(parseHashRoute('#/products/sentimark'), '/products/sentimark');
  assert.equal(parseHashRoute('#/products/geo'), '/products/geo');
  assert.equal(parseHashRoute('#/products/horizon-unbiased'), '/products/horizon-unbiased');
  assert.equal(parseHashRoute('#/products/aethelgard'), '/products/aethelgard');
  assert.equal(parseHashRoute('#/products/prism-nexsus'), '/products/prism-nexsus');
  assert.equal(parseHashRoute('#/demo'), '/demo');
});

test('parseHashRoute safely falls back to home for unknown routes', () => {
  assert.equal(parseHashRoute('#/does-not-exist'), '/');
  assert.equal(parseHashRoute('#/products/unknown-tool'), '/');
  assert.equal(parseHashRoute('#top'), '/');
});

test('getProductRoute maps product IDs to dedicated routes and preserves Prism-Nexsus slug', () => {
  assert.equal(getProductRoute('sdlc-studio'), '/');
  assert.equal(getProductRoute('sentinel'), '/products/sentinel');
  assert.equal(getProductRoute('horizon-unbiased'), '/products/horizon-unbiased');
  assert.equal(getProductRoute('prism-nexsus'), '/products/prism-nexsus');
  assert.equal(getProductRoute('nonexistent'), '/products');
});

test('toRouteHash produces canonical hash strings and getRouteMeta returns titles', () => {
  assert.equal(toRouteHash('/'), '#/');
  assert.equal(toRouteHash('/sandbox'), '#/sandbox');
  assert.equal(toRouteHash('/products/prism-nexsus'), '#/products/prism-nexsus');
  assert.equal(getRouteMeta('/products').label, 'Products');
  assert.equal(getRouteMeta('/products/prism-nexsus').label, 'Prism-Nexsus');
  assert.ok(getRouteMeta('/security').title.includes('Security'));
});
