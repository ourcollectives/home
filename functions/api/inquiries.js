import {calculateQuote} from '../lib/catalog.mjs';
import {json,readLimitedJson,trimmed,sameOrigin,verifyTurnstile} from '../lib/http.mjs';
const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validate(body){
  const data={
    name:trimmed(body.name,120),email:trimmed(body.email,200).toLowerCase(),
    organization:trimmed(body.organization,160),phone:trimmed(body.phone,70),
    collective:trimmed(body.collective,100),timeline:trimmed(body.timeline,100),
    budget:trimmed(body.budget,100),message:trimmed(body.message,4000),
    source_url:trimmed(body.source_url,500)
  };
  if(data.name.length<2||!validEmail.test(data.email)||data.message.length<10||!data.collective||!data.timeline||!data.budget) {
    throw new Error('Complete your name, valid email, service, timeline, budget and project description.');
  }
  if(body.consent!==true)throw new Error('Please agree to the Privacy Notice before submitting.');
  if(body.selections && (typeof body.selections!=='object'||Array.isArray(body.selections)))throw new Error('Invalid estimate.');
  return data;
}
export async function onRequestPost({request,env}){
  if(!sameOrigin(request))return json({ok:false,error:'Origin not allowed.'},403);
  let body,data,quote=null;
  try {
    body=await readLimitedJson(request,16000);
    if(trimmed(body.website,200))return json({ok:true,reference:'RECEIVED'}); // Honeypot; never persisted.
    data=validate(body);
    quote=body.selections?calculateQuote(body.selections):null;
  } catch(e){return json({ok:false,error:e instanceof SyntaxError?'Invalid JSON.':e.message},400);}
  const ip=request.headers.get('CF-Connecting-IP')||'';
  try{
    const turnstile=await verifyTurnstile(trimmed(body.turnstile_token,4000),env,ip);
    if(!turnstile.success)return json({ok:false,error:'Please complete the verification challenge and retry.'},403);
  }catch{return json({ok:false,error:'Verification service is temporarily unavailable.'},503);}
  if(!env.SUPABASE_URL||!env.SUPABASE_SERVICE_ROLE_KEY){
    return json({ok:false,error:'Inquiry receiving system is not configured yet. Your message has NOT been sent.'},503);
  }
  const id=crypto.randomUUID();
  const record={id, ...data, pricing_snapshot:quote, consent_at:new Date().toISOString(), status:'new'};
  try {
    const endpoint=env.SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/site_leads';
    const r=await fetch(endpoint,{
      method:'POST',headers:{apikey:env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization:`Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`,
        'Content-Type':'application/json','Prefer':'return=minimal'},
      body:JSON.stringify(record)
    });
    if(!r.ok){console.error('Supabase insertion failed',r.status);return json({ok:false,error:'Unable to record your inquiry. Please retry shortly.'},502);}
  }catch(e){console.error('Database connection failed');return json({ok:false,error:'Unable to submit your inquiry at this time.'},502);}
  // Notification is secondary; lead is safely stored even if email delivery fails.
  if(env.RESEND_API_KEY&&env.SALES_NOTIFICATION_EMAIL&&env.FROM_EMAIL){
    try {
      const lines=[`New inquiry: ${id}`,`Name: ${data.name}`,`Email: ${data.email}`,`Company: ${data.organization}`,
        `Division: ${data.collective}`,`Timeline: ${data.timeline}`,`Budget: ${data.budget}`,
        `Estimate: ${quote?`$${quote.monthly}/mo, $${quote.oneTime} one-time`: 'None'}`,`Message: ${data.message}`];
      const response=await fetch('https://api.resend.com/emails',{
        method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},
        body:JSON.stringify({from:env.FROM_EMAIL,to:[env.SALES_NOTIFICATION_EMAIL],subject:`New The Collectives inquiry ${id.slice(0,8)}`,text:lines.join('\n\n')})
      });
      if(!response.ok)console.error('Notification sending failed',response.status);
    }catch{console.error('Notification service unreachable');}
  }
  return json({ok:true,reference:id.slice(0,8).toUpperCase(),message:'Inquiry received. Our team will review it.'},201);
}
