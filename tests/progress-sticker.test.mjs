import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {initialState,validateAndNormalize} from '../js/core/migrate.js';
const read=p=>fs.readFileSync(new URL(p,import.meta.url),'utf8');
test('progress sticker settings default safely and preserve left/right placement in backups',()=>{
 const state=initialState();assert.equal(state.settings.hasProgressSticker,false);assert.equal(state.settings.progressStickerPosition,'right');
 state.settings.hasProgressSticker=true;state.settings.progressStickerPosition='left';
 const restored=validateAndNormalize(state);assert.equal(restored.settings.hasProgressSticker,true);assert.equal(restored.settings.progressStickerPosition,'left');
 state.settings.progressStickerPosition='center';assert.equal(validateAndNormalize(state).settings.progressStickerPosition,'right');
});
test('settings allow users to upload, preview, position, and remove their own GIF or sticker',()=>{
 const settings=read('../js/features/settings.js');
 assert.match(settings,/progressStickerFile/);assert.match(settings,/image\/gif,image\/png,image\/jpeg,image\/webp/);
 assert.match(settings,/progressStickerPosition/);assert.match(settings,/progress-sticker-preview/);assert.match(settings,/remove-progress-sticker/);
 assert.match(settings,/5\*1024\*1024/);assert.match(settings,/saveProgressSticker/);assert.match(settings,/removeProgressSticker/);
});
test('progress sticker is restricted to Profile and does not clutter the dashboard',()=>{
 const dashboard=read('../js/features/dashboard.js'),settings=read('../js/features/settings.js');assert.doesNotMatch(dashboard,/academic-progress-sticker/);assert.doesNotMatch(dashboard,/getProgressSticker/);assert.match(settings,/progress-sticker-preview/);assert.match(settings,/getProgressSticker/);
});
test('GIF and sticker media are stored in IndexedDB and included in JSON backup/restore',()=>{
 const media=read('../js/core/profile-media.js');const settings=read('../js/features/settings.js');
 assert.match(media,/progress-sticker/);assert.match(media,/progressStickerAsDataURL/);assert.match(media,/restoreProgressStickerDataURL/);
 assert.ok(media.includes('image\\/(?:gif|png|jpeg|webp)'));assert.match(settings,/progressStickerData/);
});
test('service worker cache is versioned for the user-uploaded sticker update',()=>{
 const sw=read('../sw.js');assert.match(sw,/trackerist-v4\.8\.1-profile-glance-refinement/);assert.match(sw,/\.\/js\/core\/profile-media\.js/);
});

test('academic progress card remains compact without a profile sticker',()=>{
 const dashboard=read('../js/features/dashboard.js');
 const start=dashboard.indexOf('aria-label=\"Academic progress and XP\"');
 const end=dashboard.indexOf('</section>',start);
 const card=dashboard.slice(start,end);
 assert.doesNotMatch(card,/academic-progress-sticker/);
 assert.match(card,/Open productivity/);
});
