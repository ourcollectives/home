// Source of truth for public, indicative USD prices. Review and approve before live sales.
export const CATALOG_VERSION = '2026-11-17-draft';
export const PLANNING_USD_TO_PHP = 60;
export const PRICES = Object.freeze({
  job: { none:0, foundation:950, growth:1500, scale2:3200, scale3:4700, scale4:6200 },
  creative: { none:0, essential:599, growth:1199, partner:2199 },
  care: { none:0, basic:99, enhanced:149, premium:299 },
  media: { none:0, media599:599 },
  project: {
    none:0, launch899:899, launch1299:1299, launch1499:1499,
    launchplus1699:1699, launchplus1899:1899,
    grow1999:1999, grow2999:2999, grow3999:3999,
    automate899:899, ecommerce2999:2999, pwa4999:4999, software7999:7999
  },
  brand: { none:0, logo699:699, brand1499:1499, brand3499:3499, strategy5999:5999 }
});
const MONTHLY = ['job','creative','care','media'];
export const BUNDLES = Object.freeze([
  { name:'Collective Launch', job:'foundation', creative:'essential', care:'basic', media:'none', discount:49 },
  { name:'Collective Growth', job:'growth', creative:'growth', care:'enhanced', media:'none', discount:49 },
  { name:'Collective Enterprise', job:'scale2', creative:'partner', care:'premium', media:'none', discount:99 }
]);
export function calculateQuote(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Choose valid services.');
  const selections = {};
  const lines = {};
  for (const [division, options] of Object.entries(PRICES)) {
    const value = input[division] ?? 'none';
    if (typeof value !== 'string' || !Object.prototype.hasOwnProperty.call(options,value)) {
      throw new Error(`Invalid option for ${division}.`);
    }
    selections[division]=value;
    lines[division]=options[value];
  }
  const match = BUNDLES.find(b=>['job','creative','care','media'].every(k=>b[k]===selections[k]));
  const monthlySubtotal = MONTHLY.reduce((n,k)=>n+lines[k],0);
  const oneTime = lines.project + lines.brand;
  const discount = match?.discount ?? 0;
  return {
    catalogVersion:CATALOG_VERSION, currency:'USD', selections, lines,
    package:match?.name ?? 'Custom package', monthlySubtotal,
    discount, monthly:monthlySubtotal-discount, oneTime,
    phpPlanningEquivalent: {monthly:(monthlySubtotal-discount)*PLANNING_USD_TO_PHP,oneTime:oneTime*PLANNING_USD_TO_PHP},
    disclaimer:'Indicative estimate, not a binding offer. Scope, taxes, media spend, third-party fees and availability are subject to a written proposal.'
  };
}
