import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const get=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
test('homepage and pricing share the same header and navigation markup',()=>{
 const header=s=>s.match(/<header class="tc-shared-header"[\s\S]*?<\/header>/)?.[0];
 assert.ok(header(get('site/index.html')));assert.equal(header(get('site/index.html')),header(get('site/pricing.html')));
 assert.match(header(get('site/index.html')), /href="\/pricing\.html"/);
});
test('shared shell runs before currency and pricing logic on both routes',()=>{
 for(const route of ['home','pricing']){const js=get('site/assets/collectives-'+route+'-v71.js');assert.ok(js.indexOf('source: site-shell.js')<js.indexOf('source: pricing-data.js'));assert.match(js,/tc_display_currency/);assert.match(js,/tcReadCurrency/);assert.match(js,/tcSetCurrency/)}
});
test('preview builder connects pages and quote drafts without old preview filenames',()=>{
 const generator=get('scripts/build_unified_preview.py');assert.match(generator,/frame\.srcdoc=doc/);assert.match(generator,/tc:navigate/);assert.match(generator,/tc:clear-draft/);
 assert.match(get('site/assets/ux-v71.js'),/go\('\/index\.html#contact',selections\)/);
 assert.match(get('site/assets/commercial.js'),/__TC_PREVIEW_STATE\?\.draft/);
});
test('division pages now route to the relevant guided estimate',()=>{
 for(const name of ['job','code','creative']){const html=get('site/'+name+'.html');assert.ok(html.includes('/pricing.html?goal='+name+'#tc-ux-wizard'));assert.doesNotMatch(html,/href="\/#pricing"/)}
});
