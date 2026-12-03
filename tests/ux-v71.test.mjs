import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const get=n=>readFileSync(new URL('../'+n,import.meta.url),'utf8');
const home=get('site/index.html'),price=get('site/pricing.html'),v71=get('site/assets/ux-v71.js');
const homejs=get('site/assets/home-pricing-v71.js'),catalog=get('site/assets/pricing-data.js');
const styles=get('site/assets/ux-v71.css');
test('pricing has a dedicated page and preserves the working builder',()=>{
 assert.match(price,/<title>Services & Pricing \| The Collectives<\/title>/);
 assert.match(price,/id="tc-builder"/);assert.match(price,/id="tc-pricing-layer" class="tc-visible"/);
 assert.doesNotMatch(price,/aria-modal="true"/);
 assert.match(price,/id="tc-v7-pricing-menu"/);
 assert.match(price,/\/assets\/collectives-pricing-v71\.js/);
});
test('homepage is no longer burdened by a hidden full-screen pricing app',()=>{
 assert.doesNotMatch(home,/id="tc-pricing-layer"/);
 assert.doesNotMatch(home,/\/assets\/app-2\.a2bbb72f8010\.js/);
 assert.match(get('site/assets/collectives-home-v71.js'),/home-pricing-v71/);
 assert.match(home,/\/assets\/collectives-home-v71\.js/);
 assert.match(homejs,/window\.__TC_PRICES/);assert.match(homejs,/tc71-home-pricing/);
});
test('pricing routes, homepage cards and goal links lead to one customer flow',()=>{
 assert.match(get('site/_redirects'),/\/pricing \/pricing\.html 301/);
 assert.match(v71,/pricingUrl/);
 assert.match(homejs,/\/pricing\.html\?goal=/);
 assert.match(v71,/pricing_navigation/);
});
test('monthly and one-time costs still use canonical pricing data',()=>{
 assert.match(catalog,/"foundation":950/);
 assert.match(catalog,/"essential":599/);
 assert.match(catalog,/"partner":2199/);
 assert.match(get('site/assets/app-2.a2bbb72f8010.js'),/monthlySubtotal/);
 assert.match(get('site/assets/ux-v7.js'),/tc-onetime-total/);
});
test('secure inquiry carryover transfers only selections, never browser prices',()=>{
 assert.match(v71,/sessionStorage\.setItem\('tc_inquiry_draft'/);
 assert.match(v71,/for\(const k of \['job','creative','care','media','project','brand'\]\)/);
 assert.match(get('site/assets/commercial.js'),/sessionStorage\.getItem\('tc_inquiry_draft'\)/);
 assert.match(get('functions/lib/catalog.mjs'),/calculate/);
});
test('division color identity and pricing-first readability are explicit',()=>{
 assert.match(styles,/--tc71-job:#4b96ff/);
 assert.match(styles,/--tc71-code:#34d7ad/);
 assert.match(styles,/--tc71-creative:#f5c849/);
 assert.match(styles,/never delay or blur its words/);
});
test('staging defaults to private indexing and domain configurator knows pricing',()=>{
 assert.match(get('site/robots.txt'),/Disallow: \/\n/);
 assert.match(get('site/_headers'),/X-Robots-Tag: noindex, nofollow/);
 assert.match(get('scripts/configure_domain.py'),/pricing\.html/);
});
