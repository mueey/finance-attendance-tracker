import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('dashboard at-a-glance places attendance ring before present and absent totals',()=>{
 const d=read('js/features/dashboard.js');
 assert.match(d,/dashboard-hero-progress[\s\S]*?attendanceRing\(stats\.rate/);
 assert.match(d,/dashboard-hero-stats[\s\S]*?Total present[\s\S]*?Total absent/);
 assert.doesNotMatch(d,/dashboard-action[^>]+href="#\/calendar"/);
 const css=read('css/app.css');assert.match(css,/dashboard-hero\{display:grid;grid-template-columns:minmax\(150px,190px\) minmax\(0,1fr\) minmax\(150px,190px\)/);
});
test('global search indexes academic, attendance, finance, fines, payments and task records',()=>{
 const s=read('js/features/search.js');
 for(const token of ['state.courses','state.attendance','state.bills','finance.automatic','state.payments','state.tasks','state.studyPlans','state.studySessions','global-search-input'])assert.ok(s.includes(token),token);
 assert.match(s,/href="#\/\$\{x\.route\}"/);
});
test('profile view includes editable identity, academic metrics and account shortcuts',()=>{
 const s=read('js/features/settings.js');
 for(const token of ['profile-stat-strip','Attendance health','Total present','Open tasks','Personalization','Notifications','Account &amp; security','Backup &amp; data'])assert.ok(s.includes(token),token);
});
