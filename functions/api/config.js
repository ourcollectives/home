import {json} from '../lib/http.mjs';
export async function onRequestGet({env}){
 return json({turnstileSiteKey:env.TURNSTILE_SITE_KEY||null});
}
