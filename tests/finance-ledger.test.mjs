import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('finance navigation is consolidated while legacy finance URLs redirect to the ledger',()=>{
 const index=read('../index.html'),app=read('../js/app.js'),ledger=read('../js/features/ledger.js'),sw=read('../sw.js');
 assert.match(index,/href="#\/ledger" data-route="ledger"/);
 assert.doesNotMatch(index,/data-route="bills"|data-route="fines"|data-route="payments"/);
 for(const route of ['bills','fines','payments'])assert.match(app,new RegExp(`${route}:'ledger'`));
 for(const filter of ['all','bills','fines','paid'])assert.ok(ledger.includes(`'${filter}'`),`missing ${filter} filter`);
 assert.match(ledger,/openBillEditor/);assert.match(ledger,/openAdjustmentEditor/);assert.match(ledger,/openPaymentEditor/);
 assert.match(sw,/\.\/js\/features\/ledger\.js/);
});
test('legacy planner URL redirects to Courses while schedule planner stays available in Courses tools',()=>{
 const app=read('../js/app.js'),courses=read('../js/features/courses.js');
 assert.match(app,/planner:'courses'/);assert.match(courses,/planner\.renderPanel\(\)/);
});
