import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateQuote} from '../functions/lib/catalog.mjs';
import {onRequestPost as validateQuote} from '../functions/api/quotes.js';
test('integrated Launch $1,599',()=>{
 const r=calculateQuote({job:'foundation',creative:'essential',care:'basic'});
 assert.equal(r.monthly,1599);assert.equal(r.discount,49);assert.equal(r.package,'Collective Launch');
});
test('integrated Growth $2,799',()=>{
 const r=calculateQuote({job:'growth',creative:'growth',care:'enhanced'});
 assert.equal(r.monthly,2799);
});
test('integrated Enterprise $5,599',()=>{
 const r=calculateQuote({job:'scale2',creative:'partner',care:'premium'});
 assert.equal(r.monthly,5599);
});
test('one-time work is not part of monthly subtotal',()=>{
 const r=calculateQuote({project:'launchplus1699',brand:'brand1499'});
 assert.equal(r.monthly,0);assert.equal(r.oneTime,3198);
});
test('rejects arbitrary client price and unknown selection',()=>{
 assert.throws(()=>calculateQuote({job:'free_forever'}));
 const r=calculateQuote({job:'foundation',price:1,discount:999});
 assert.equal(r.monthly,950);assert.equal(r.discount,0);
});
test('quote API returns canonical numbers',async()=>{
 const req=new Request('https://example.com/api/quotes',{method:'POST',headers:{'Content-Type':'application/json','Origin':'https://example.com'},body:JSON.stringify({selections:{job:'foundation',creative:'essential',care:'basic'},monthly:0})});
 const res=await validateQuote({request:req});const body=await res.json();
 assert.equal(res.status,200);assert.equal(body.quote.monthly,1599);
});
