import {CATALOG_VERSION,PLANNING_USD_TO_PHP,PRICES,BUNDLES} from '../lib/catalog.mjs';
import {json} from '../lib/http.mjs';
export async function onRequestGet(){
  return json({version:CATALOG_VERSION,currency:'USD',planningRatePHP:PLANNING_USD_TO_PHP,
    prices:PRICES,bundles:BUNDLES,status:'draft-pricing-requires-approval'});
}
