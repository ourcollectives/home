import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=join(dirname(fileURLToPath(import.meta.url)),'..');
const source=readFileSync(join(root,'site/assets/ux-v7.js'),'utf8');
const compiled=readFileSync(join(root,'site/assets/collectives-home-v71.js'),'utf8');
const file=(s)=>join(root,'site/assets/images',s);
test('original high-resolution portfolio PNGs are 1672 by 941',()=>{
 for(const name of ['portfolio-travel-editorial','portfolio-food-editorial','portfolio-connect-editorial']){
  const buf=readFileSync(file(name+'.png'));
  assert.equal(buf.toString('hex',0,8),'89504e470d0a1a0a');
  assert.equal(buf.readUInt32BE(16),1672); assert.equal(buf.readUInt32BE(20),941);
 }
});
test('responsive WebP sources exist at useful desktop and mobile sizes',()=>{
 for(const name of ['portfolio-travel-editorial','portfolio-food-editorial','portfolio-connect-editorial']){
  for(const suffix of ['','-640','-1200'])assert.ok(statSync(file(name+suffix+'.webp')).size>5000);
 }
 assert.ok(source.includes('srcset='));
});
test('portfolio uses official selected-work brand names including Nexus',()=>{
 for(const name of ['EZAM Tours','Dulce & Banana','Collective Nexus'])assert.ok(source.includes(name));
 assert.ok(compiled.includes('Collective Nexus'));
});
test('portfolio concept disclosure remains present and verified prices are untouched',()=>{
 assert.match(source,/not a verified live screenshot/);
 const prices=readFileSync(join(root,'site/assets/pricing-data.js'),'utf8');
 assert.ok(prices.includes('Collective Launch')); assert.ok(prices.includes('Collective Growth')); assert.ok(prices.includes('Collective Enterprise')); assert.ok(prices.includes('\"foundation\":950')); assert.ok(prices.includes('\"partner\":2199'));
});

test('exact supplied brand marks are included and standalone previews avoid invalid data-URI srcsets',()=>{
 for(const k of ['travel','food','connect'])assert.ok(statSync(file('portfolio-logo-'+k+'.png')).size>500);
 assert.match(source,/tc-portfolio-brandmark/);assert.match(source,/img.startsWith\('data:'\)/);
});
