import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const js = readFileSync(new URL('../js/features/settings.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../css/app.css', import.meta.url), 'utf8');
test('profile leads with banner and identity without redundant My Profile page heading', () => {
  const profile = js.slice(js.indexOf('export function renderProfile()'), js.indexOf('export function bind()'));
  assert.match(profile, /<section class="profile-page-hero/);
  assert.doesNotMatch(profile, /pageHead\('Account','My Profile'/);
  assert.doesNotMatch(profile, /profile-page-heading|<h2>\$\{html\(name\)\}/);
});
test('profile shortcuts are full-width icon-label-chevron rows, not separate tiles', () => {
  assert.match(js, /profile-shortcut-chevron/);
  assert.match(css, /\.profile-shortcuts\{display:flex;flex-direction:column/);
  assert.match(css, /grid-template-columns:32px minmax\(0,1fr\) 20px/);
});
test('profile banner and avatar are enlarged for the banner-first layout', () => {
  assert.match(css, /\.profile-page-banner\{height:clamp\(190px,30vw,270px\)/);
  assert.match(css, /\.profile-page-avatar\{width:104px;height:104px/);
});

test('Today at a Glance keeps the attendance ring left and stacks totals on the right', () => {
  const dashboard = readFileSync(new URL('../js/features/dashboard.js', import.meta.url), 'utf8');
  assert.match(dashboard, /dashboard-hero-progress[\s\S]*?dashboard-hero-side[\s\S]*?dashboard-hero-stats[\s\S]*?Total present[\s\S]*?Total absent/);
  assert.match(css, /dashboard-hero\{grid-template-columns:minmax\(128px,180px\) minmax\(0,1fr\);/);
  assert.match(css, /dashboard-hero-stats\{grid-template-columns:minmax\(0,1fr\)/);
});
