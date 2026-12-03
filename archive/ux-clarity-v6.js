/* Client-first, progressive UI for The Collectives.
 * No prices or native form controls are replaced: the source selects remain the source of truth.
 */
(()=>{'use strict';
 const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 const details={
  job:{foundation:['20 hours/week of managed support','Task tracking and oversight'],growth:['40 hours/week of dedicated support','Ongoing task management and reporting'],scale2:['Two coordinated specialists','Management oversight and reporting'],scale3:['Three coordinated specialists','Management oversight and reporting'],scale4:['Four coordinated specialists','Management oversight and reporting']},
  creative:{essential:['Six original graphics each month','Captions and scheduling for one channel'],growth:['Twelve original graphics each month','Content planning and reporting'],partner:['Sixteen graphics and up to four edited short videos','Campaign support and reporting']},
  care:{basic:['Routine checks and updates','Basic support requests for an eligible website'],enhanced:['Expanded website support','Maintenance for an eligible existing site'],premium:['Priority care and coordinated support','Maintenance for an eligible existing site']},
  project:{launch899:['Responsive landing page and lead capture','Standard defined project scope'],launch1299:['Signature landing page treatment','Defined refinements and interactions'],launch1499:['Advanced landing page experience','Custom interactions within an agreed scope'],launchplus1699:['Enhanced landing page or compact microsite','Additional content or interactions'],launchplus1899:['Custom small microsite','Scoped functionality and refinements'],grow1999:['Professional multi-page website','Responsive design and core pages'],grow2999:['Custom multi-page business website','Conversion-focused page design'],grow3999:['Premium business website','Expanded custom presentation and interactions'],automate899:['Initial workflow discovery','Scoped automation setup'],ecommerce2999:['E-commerce website starting scope','Storefront and purchase flow requirements review'],pwa4999:['Custom PWA or minimum viable product','Project scope and integrations confirmed in a proposal'],software7999:['Business software discovery and scoped build','Technical requirements and integrations reviewed']},
  brand:{logo699:['Logo exploration and refinements','Primary and alternate logo lockups'],brand1499:['Visual identity foundations','Logo system, color and typography'],brand3499:['More comprehensive brand system','Guidelines and key brand applications'],strategy5999:['Brand positioning and identity discovery','Expanded visual system and messaging']},
  media:{media599:['Management of one advertising channel','Campaign monitoring and reporting']}
 };
 const fieldNames={job:['JOB','Staffing & team support'],creative:['CREATIVE','Social content'],care:['CODE','Website maintenance'],media:['CREATIVE','Advertising management'],project:['CODE','Website or software project'],brand:['CREATIVE','Brand identity']};
 const none=v=>!v||v==='none';
 const sanitize=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function reformatBuilder(){const root=$('#tc-builder');if(!root||root.dataset.clarityReady==='true')return false;
  const grid=$('.tc-form-grid',root);if(!grid)return false;
  const fields={};for(const id of Object.keys(fieldNames))fields[id]=$(`#tc-${id}-choice`,grid)?.closest('.tc-field');
  if(Object.values(fields).some(v=>!v))return false;
  root.dataset.clarityReady='true';
  const pane=$('.tc-builder-pane',root);if(pane){const title=$('h3',pane);if(title)title.textContent='Choose only what you need'; const lead=pane.querySelector(':scope > p');if(lead)lead.textContent='Start with a single service or combine several. Select an option to see its price; open inclusions only when you need more detail.';}
  const group=(label,hint,keys)=>{const section=document.createElement('section');section.className='tc-custom-group';section.innerHTML=`<div class="tc-custom-group-head"><h4>${sanitize(label)}</h4><p>${sanitize(hint)}</p></div><div class="tc-custom-group-grid"></div>`;const dest=$('.tc-custom-group-grid',section);keys.forEach(k=>dest.append(fields[k]));return section;};
  grid.append(group('Monthly services','Ongoing support, billed monthly',['job','creative','care','media']),group('One-time projects','Scoped work, priced separately',['project','brand']));
  for(const [key,el] of Object.entries(fields)){
   const [division,name]=fieldNames[key];el.querySelector('label').innerHTML=`<span class="tc-label-division">${division}</span><span>${sanitize(name)}</span>`;
   const trigger=$('.tc-choice-trigger',el);if(trigger)trigger.setAttribute('aria-label',`Choose ${name.toLowerCase()}`);
   const sel=$(`#tc-${key}-choice`,el),panel=document.createElement('details');panel.className='tc-scope-details';panel.innerHTML='<summary>What is included?</summary><div class="tc-scope-content"></div>';el.appendChild(panel);
   const refresh=()=>{const v=sel.value,inc=details[key]?.[v],isNone=none(v);panel.hidden=isNone;const body=$('.tc-scope-content',panel);
    if(isNone){panel.open=false;body.innerHTML='';return;}
    const items=inc||['A defined scope confirmed in writing','Final deliverables and schedule reviewed with you'];
    body.innerHTML='<ul>'+items.map(t=>`<li>${sanitize(t)}</li>`).join('')+'</ul><p class="tc-scope-note">Final scope, revisions and exclusions are confirmed in your proposal.</p>';
   };
   sel.addEventListener('change',refresh);refresh();
   trigger?.addEventListener('click',()=>{$('#tc-pricing-layer')?.setAttribute('data-tc-active-division',division.toLowerCase());});
  }
  const estimate=$('.tc-estimate',root);
  if(estimate && !estimate.dataset.tcSimplified){
   estimate.dataset.tcSimplified='1';
   const head=$('.tc-estimate-head',estimate);
   const month=$('.tc-estimate-total',estimate);
   const once=$('#tc-onetime-total',estimate)?.closest('.tc-estimate-line');
   const rows=$$('.tc-estimate-line',estimate).filter(x=>x!==once);
   const breakdown=document.createElement('details');breakdown.className='tc-estimate-breakdown';
   breakdown.innerHTML='<summary>View itemized costs</summary><div class="tc-estimate-breakdown-list"></div>';
   const inner=$('.tc-estimate-breakdown-list',breakdown);rows.forEach(x=>inner.appendChild(x));
   if(head && month && once){head.after(month);month.after(once);once.after(breakdown);}
   const copy=$('#tc-copy-quote',estimate),ask=$('#tc-ask-quote',estimate);
   if(ask&&copy){ask.textContent='Request a tailored proposal ↗';ask.className='tc-btn tc-btn-primary';copy.textContent='Copy estimate details';copy.className='tc-btn tc-btn-ghost';copy.before(ask);}
  }
  return true;
 }
 function amountForCurrency(usdText){const match=usdText.match(/\$([\d,]+)/);if(!match)return usdText;
  const php=$('#tc-php')?.getAttribute('aria-pressed')==='true';if(!php)return usdText.replace(' / month','/mo');
  const value=Number(match[1].replace(/,/g,''))*60;
  return `${usdText.startsWith('From')?'From ≈ ':'≈ '}₱${value.toLocaleString('en-PH')}${/month/i.test(usdText)?'/mo':''}`;
 }
 function simplifyPlans(){
  const area=$('#tc-ux-step-content');if(!area)return;
  $$('.tc-ux-plan',area).forEach(b=>{
   if(b.dataset.clarityDone!=='1'){
    const name=$('strong',b)?.textContent.trim()||'Package';
    const desc=$('.tc-ux-plan-desc',b)?.textContent.trim()||'';
    const includes=$('small',b)?.textContent.trim()||'';
    const price=$('.tc-ux-plan-price',b)?.textContent.trim()||'';
    b.dataset.clarityDone='1';b.dataset.rawPrice=price;
    const parts=includes.split(/\s*·\s*/).filter(Boolean);
    b.innerHTML=`<div class="tc-ux-plan-head"><strong class="tc-ux-plan-name">${sanitize(name)}</strong><span class="tc-ux-plan-amount">${sanitize(amountForCurrency(price))}</span></div><p class="tc-ux-plan-purpose">${sanitize(desc)}</p><div class="tc-ux-plan-highlights">${parts.map(p=>`<span>${sanitize(p)}</span>`).join('')}</div><span class="tc-ux-plan-action">${b.getAttribute('aria-pressed')==='true'?'Selected':'Choose this package'}</span>`;
   }else{const amt=$('.tc-ux-plan-amount',b);if(amt){const next=amountForCurrency(b.dataset.rawPrice||'');if(amt.textContent!==next)amt.textContent=next;}}
  });
 }
 function init(){
  if(reformatBuilder()){};
  const body=document.body;
  if(!body.dataset.tcClarityObserved){body.dataset.tcClarityObserved='1';
   let scheduled=false;new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;reformatBuilder();});}).observe(body,{childList:true,subtree:true});

  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
