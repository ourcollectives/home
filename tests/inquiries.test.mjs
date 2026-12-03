import test from 'node:test';
import assert from 'node:assert/strict';
import {onRequestPost} from '../functions/api/inquiries.js';
const sample={name:'Test Visitor',email:'visitor@example.org',organization:'Example',phone:'',collective:'Connected ecosystem',timeline:'Within 1 month',budget:'$2,000–$5,000 USD',message:'We want a new professional website for our organization.',consent:true,selections:{job:'foundation',creative:'essential',care:'basic'}};
const request=(body)=>new Request('https://example.org/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://example.org'},body:JSON.stringify(body)});
test('invalid inquiry is rejected without calling any backend',async()=>{
 const response=await onRequestPost({request:request({...sample,email:'invalid'}),env:{}});
 assert.equal(response.status,400);assert.equal((await response.json()).ok,false);
});
test('no fake success without Supabase configuration',async()=>{
 const response=await onRequestPost({request:request(sample),env:{}});
 assert.equal(response.status,503);assert.match((await response.json()).error,/not configured/i);
});
test('valid lead writes verified quote and returns reference',async()=>{
 let saved;
 const oldFetch=globalThis.fetch;
 globalThis.fetch=async(_url,options)=>{saved=JSON.parse(options.body);return new Response(null,{status:201});};
 try{
  const response=await onRequestPost({request:request(sample),env:{SUPABASE_URL:'https://test.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'test-key'}});
  assert.equal(response.status,201);assert.equal((await response.json()).ok,true);
  assert.equal(saved.pricing_snapshot.monthly,1599);
  assert.equal(saved.email,'visitor@example.org');
  assert.equal(saved.status,'new');
 }finally{globalThis.fetch=oldFetch;}
});
