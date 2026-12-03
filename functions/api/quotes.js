import {calculateQuote} from '../lib/catalog.mjs';
import {json,readLimitedJson,sameOrigin} from '../lib/http.mjs';
export async function onRequestPost({request}) {
  if(!sameOrigin(request))return json({error:'Origin not allowed.'},403);
  try {
    const body=await readLimitedJson(request,8000);
    return json({ok:true,quote:calculateQuote(body.selections)});
  } catch(e){return json({error:e instanceof SyntaxError?'Invalid request.':e.message},400);}
}
