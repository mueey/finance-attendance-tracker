import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFileSync(resolve(root,p),'utf8');
const html=read('index.html'),css=read('css/mobile.css'),icons=read('css/bootstrap-icons-local.css'),sw=read('sw.js');

test('floating mobile dock has inset, rounded corners, and clearance for page content',()=>{
 assert.match(css,/\.mobile-bottom-nav\{[\s\S]*?position:fixed;bottom:calc\(12px \+ env\(safe-area-inset-bottom/);
 assert.match(css,/left:50%;right:auto;transform:translateX\(-50%\)/);
 assert.match(css,/width:min\(480px,calc\(100% - 24px\)\)/);
 assert.match(css,/border:1px solid var\(--border\);border-radius:24px/);
 assert.match(css,/padding-bottom:calc\(122px \+ env\(safe-area-inset-bottom/);
 assert.match(css,/\.mobile-tab:focus-visible/);
});
test('navigation icons use local Bootstrap Icon SVG masks with no icon CDN',()=>{
 for(const name of ['house-door-fill','calendar3','search','person-circle','three-dots']){
  assert.match(html,new RegExp(`bi-${name}`));
  assert.match(icons,new RegExp(`bi-${name}`));
  assert.ok(existsSync(resolve(root,`vendor/bootstrap-icons/${name}.svg`)));
  const svg=read(`vendor/bootstrap-icons/${name}.svg`);
  assert.match(svg,/<svg[^>]+viewBox=/);assert.match(svg,/<path[^>]+d="/);
  assert.match(sw,new RegExp(`vendor/bootstrap-icons/${name}\\.svg`));
 }
 assert.match(html,/css\/bootstrap-icons-local\.css/);
 assert.match(sw,/css\/bootstrap-icons-local\.css/);
 assert.doesNotMatch(html,/(https?:\/\/[^'" ]*(icon|font))/i);
});
test('sidebar icons use Bootstrap SVG assets, and offline shell is pre-cached',()=>{
 for(const name of ['speedometer2','journal-text','clipboard-check','cash-coin','graph-up','gear']){
  assert.ok(existsSync(resolve(root,`vendor/bootstrap-icons/${name}.svg`)));
 }
 assert.match(sw,/trackerist-v4\.8\.1-profile-glance-refinement/);
});
test('built-in finance labels use English only',()=>{
 for(const file of ['index.html','js/features/dashboard.js','js/features/ledger.js','js/features/reports.js']){
  assert.doesNotMatch(read(file),/bayronon|nabayaran/i,file);
 }
 assert.match(read('js/features/dashboard.js'),/Total charges/);
 assert.match(read('js/features/dashboard.js'),/Total paid/);
 assert.match(read('js/features/ledger.js'),/Finance/);assert.doesNotMatch(read('js/app.js'),/features\/(bills|fines|payments)\.js/);
});

test('floating navigation has the requested five destinations and working search/profile routes',()=>{
 for(const [route,label] of [['dashboard','Home'],['calendar','Calendar'],['search','Search'],['profile','Profile']]){
  assert.match(html,new RegExp(`href=\"#/${route}\" data-route=\"${route}\" class=\"mobile-tab\"`));
  assert.match(html,new RegExp(`>${label}<\\/span>`));
 }
 assert.match(html,/id=\"mobile-more\"/);
 assert.match(read('js/app.js'),/search/);assert.match(read('js/app.js'),/profile:\{render:settings\.renderProfile/);
 assert.match(read('js/features/search.js'),/global-search-input/);
});
