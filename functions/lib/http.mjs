export const json=(payload,status=200)=>new Response(JSON.stringify(payload),{status,headers:{
  'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',
  'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin',
}});
export function sameOrigin(request){
  const origin=request.headers.get('Origin');
  if(!origin)return true; // Some legitimate browser/non-browser requests omit Origin; protection also comes from CAPTCHA/WAF.
  try {return new URL(origin).origin===new URL(request.url).origin;} catch{return false;}
}
export async function readLimitedJson(request,limit=20000){
  const type=request.headers.get('Content-Type')||'';
  if(!type.includes('application/json'))throw new Error('Expected application/json.');
  if(Number(request.headers.get('Content-Length')||0)>limit)throw new Error('Request too large.');
  const body=await request.text();
  if(body.length>limit)throw new Error('Request too large.');
  return JSON.parse(body);
}
export function trimmed(x,max=400){return typeof x==='string'?x.trim().slice(0,max):'';}
export async function verifyTurnstile(token,env,ip){
  if(!env.TURNSTILE_SECRET_KEY)return {success:true, configured:false};
  if(!token)return {success:false, configured:true};
  const form=new URLSearchParams({secret:env.TURNSTILE_SECRET_KEY,response:token});
  if(ip)form.set('remoteip',ip);
  const result=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
    method:'POST',body:form,headers:{'Content-Type':'application/x-www-form-urlencoded'}
  });
  if(!result.ok)return {success:false,configured:true};
  const verification=await result.json();
  return {success:verification.success===true,configured:true};
}
