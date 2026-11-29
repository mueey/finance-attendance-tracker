import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {initialState} from '../js/core/migrate.js';
import {initStore,replaceState} from '../js/core/store.js';
import {render} from '../js/features/dashboard.js';
const memory=new Map();
globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v))};
initStore();
test('dashboard follows the three-part above-the-fold hierarchy',()=>{
 const s=initialState();s.settings.studentName='Taylor Student';s.semesters=[{id:'current',name:'Current Semester',startDate:'2026-08-01',endDate:'2026-12-31'}];s.settings.selectedSemesterId='current';replaceState(s);const out=render();
 assert.match(out,/dashboard-header/);assert.match(out,/Welcome back, Taylor Student/);assert.match(out,/id="dashboard-semester-select"/);assert.match(out,/aria-label="Notifications"/);
 assert.match(out,/class="dashboard-hero card/);assert.match(out,/attendance-ring--overall/);
 assert.equal((out.match(/class="dashboard-action"/g)||[]).length,4);
 assert.match(out,/Scan schedule/);assert.match(out,/Log attendance/);assert.match(out,/Add task/);assert.match(out,/Calendar/);
 assert.doesNotMatch(out,/<div class="row g-3 mb-4">/);
});
test('dashboard uses three accessible summary pills for Semester, To-Do, and Balance',()=>{
 const state=initialState();state.tasks=[{id:'task-1',title:'Submit assignment',type:'assignment',priority:'high',status:'todo',dueDate:'2026-11-30'}];replaceState(state);const out=render();
 for(const tab of ['semester','todo','balance']){assert.match(out,new RegExp(`data-dashboard-tab=\"${tab}\"`));assert.match(out,new RegExp(`data-dashboard-panel=\"${tab}\"`));}
 assert.match(out,/class=\"summary-pills-row\"/);assert.match(out,/Your To-Do List/);assert.match(out,/Outstanding Balance/);assert.match(out,/dashboard-balance-total/);
 assert.doesNotMatch(out,/academic-progress-sticker/);assert.match(out,/data-dashboard-panel=\"achievements\"/);
 assert.match(out,/data-dashboard-task-toggle/);
});
test('empty dashboard states are compact one-line messages',()=>{
 replaceState(initialState());const out=render();
 assert.match(out,/No classes scheduled today/);assert.match(out,/No pending bills/);assert.match(out,/No attendance records yet/);assert.match(out,/No upcoming deadlines/);
 assert.doesNotMatch(out,/empty-state/);
});
test('dashboard theme uses 60-30-10 surfaces, consistent cards, and mobile bento layout',()=>{
 const css=fs.readFileSync(new URL('../css/theme.css',import.meta.url),'utf8');
 assert.match(css,/--canvas:#F4F5F7/);assert.match(css,/--canvas:#121316/);assert.match(css,/--dashboard-surface:#FFFFFF/);assert.match(css,/--dashboard-surface:#1C1E24/);
 assert.match(css,/--dashboard-radius:16px/);assert.match(css,/grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/box-shadow:none/);assert.match(css,/--ring-progress:var\(--dashboard-accent\)/);
});
test('summary pills have a direct click handler that switches selected panel',()=>{
 const js=fs.readFileSync(new URL('../js/features/dashboard.js',import.meta.url),'utf8');
 assert.match(js,/querySelectorAll\('\[data-dashboard-tab\]'\)/);assert.match(js,/button\.setAttribute\('aria-selected',String\(active\)\)/);assert.match(js,/panel\.hidden=!active/);
});
