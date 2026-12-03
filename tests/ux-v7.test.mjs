import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const index=readFileSync(new URL('../site/index.html',import.meta.url),'utf8');
const pricing=readFileSync(new URL('../site/pricing.html',import.meta.url),'utf8');
const ux=readFileSync(new URL('../site/assets/ux-v7.js',import.meta.url),'utf8');
const css=readFileSync(new URL('../site/assets/ux-v7.css',import.meta.url),'utf8');
const canonical=readFileSync(new URL('../site/assets/pricing-data.js',import.meta.url),'utf8');
test('one consolidated UX bundle, not repeated v6 layers',()=>{
 assert.match(index,/\/assets\/collectives-home-v71\.css/);
 assert.match(index,/\/assets\/collectives-home-v71\.js/);
 assert.doesNotMatch(index,/(?:ux-next|ux-clarity-v6|portfolio-editorial)\.(?:css|js)/);
});
test('use existing primary nav, no duplicate installed contextual navigation',()=>{
 assert.match(ux,/function installUnifiedNav\(/);
 assert.match(ux,/installUnifiedNav\(\);installWizard\(\)/);
 assert.doesNotMatch(ux,/function installContextNav\(/);
});
test('goal-based flow uses original pricing fields and conditional care',()=>{
 for(const field of ['job','creative','care','media','project','brand']) assert.match(ux,new RegExp(`['"]#tc-['"]\\+k\\+['"]-choice`));
 assert.match(ux,/websiteStatus:'unknown'/);
 assert.match(ux,/state\.websiteStatus==='existing'/);
 assert.match(ux,/function availableExtras\(/);
 assert.match(ux,/window\.__TC_PRICES/);
 assert.match(ux,/window\.__TC_BUNDLES/);
 assert.match(ux,/tc-ask-quote/);
});
test('intro retains connected narrative with direct services access, no unwanted controls',()=>{
 assert.match(index,/Different Minds\./);
 assert.match(index,/One Direction\./);
 assert.match(index,/href="#tc-ux-goals">Explore services/);
 assert.doesNotMatch(index,/Remember my choice|Skip intro/);
 assert.match(css,/#tc-story\{height:245svh/);
});
test('mobile pricing navigation and responsive bounds exist',()=>{
 assert.match(pricing,/id="tc-v7-pricing-menu"/);
 assert.match(ux,/tc-v7-pricing-nav/);
 assert.match(css,/@media\(max-width:760px\)/);
 assert.match(css,/tc-v7-status-options/);
 assert.match(css,/prefers-reduced-motion/);
});
test('pricing catalogue and backend stay unchanged for integrated bundles',()=>{
 assert.match(canonical,/foundation":950/);
 assert.match(canonical,/"essential":599/);
 assert.match(canonical,/"partner":2199/);
 assert.doesNotMatch(ux,/const\s+PRICES\s*=/);
});
test('dedicated service pages and privacy terms remain present',()=>{
 for(const page of ['job.html','code.html','creative.html','privacy.html','terms.html']){
   assert.equal(typeof readFileSync(new URL(`../site/${page}`,import.meta.url),'utf8'),'string');
 }
});
