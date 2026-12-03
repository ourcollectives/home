import {json} from '../lib/http.mjs';
export async function onRequestGet(){return json({ok:true,service:'the-collectives-site',status:'available'});}
