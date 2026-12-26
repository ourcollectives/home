(()=>{'use strict';
 const C=window.TC_SERVICE_CATALOG, $=s=>document.querySelector(s);
 const all=C.flatMap(d=>d.categories.flatMap(cat=>cat.plans.map(p=>({...p,division:d.key,divisionName:d.name,category:cat.key,color:d.color}))));
 const byId=id=>all.find(p=>p.id===id), division=k=>C.find(d=>d.key===k);
 const h=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const num=(amount,currency)=> (currency==='PHP'?'₱':'$')+Number(amount).toLocaleString('en-US',{maximumFractionDigits:0});
 const price=p=>p.cycle==='quote'?'Tailored quote':(p.from?'From ':'')+num(p.amount,p.currency)+(p.max?'–'+num(p.max,p.currency):'')+(p.cycle==='monthly'?'/month':' one-time');
 let step='goal',goal='',category='',choice='',special=0,items=[];
 const plan=()=>byId(choice), label={goal:'01 · Your goal',category:'02 · Service area',plan:'03 · Choose a plan',review:'04 · Review'};
 const title={goal:'What would you like to achieve?',category:'Which service fits your goal?',plan:'Choose a starting scope.',review:'Your service estimate'};
 const desc={goal:'Start with one outcome. You can add another service later.',category:'Only relevant service categories appear here.',plan:'Choose the plan that matches your needs. Final scope is confirmed in writing.',review:'Review what you chose, then continue to the inquiry or add another service.'};
 const stage=['goal','category','plan','review'];
 const option=(a,kind,color,more='')=>`<button class="fit-option" type="button" data-${kind}="${h(a.key||a.id)}" style="--fit-color:${color}"><strong>${h(a.name)}</strong>${a.desc?'<span>'+h(a.desc)+'</span>':''}${more}</button>`;
 function selectedLines(){return items.map(i=>{const p=byId(i.id);return {...p,special:i.special||0};});}
 function totals(){
  const result=[];
  for(const cycle of ['monthly','project'])for(const currency of ['USD','PHP']){
   const rows=selectedLines().filter(p=>p.cycle===cycle&&p.currency===currency); if(!rows.length)continue;
   const min=rows.reduce((s,p)=>s+p.amount+355*p.special,0),max=rows.reduce((s,p)=>s+(p.max||p.amount)+355*p.special,0);
   result.push({cycle,currency,min,max,from:rows.some(p=>p.from)});
  } return result;
 }
 const totalLabel=t=>`${t.from?'From ':''}${num(t.min,t.currency)}${t.max!==t.min?'–'+num(t.max,t.currency):''}`;
 function formatSummary(){return ['My preliminary service selections:',...selectedLines().map(p=>p.divisionName+' — '+p.name+': '+price(p)+(p.special?' + '+p.special+' specialist upgrade(s) × $355/month':'')),...totals().map(t=>(t.cycle==='monthly'?'Monthly':'One-time')+' ('+t.currency+'): '+totalLabel(t)),...(selectedLines().some(p=>p.cycle==='quote')?['Quote-only services are not included in numeric totals.']:[]),'Final scope, availability, fees and taxes subject to written proposal.'].join('\n');}
 function summary(){
  $('#fit-items').innerHTML=selectedLines().length?selectedLines().map(p=>`<div class="fit-line"><div><b>${h(p.name)}</b><span>${h(price(p))}${p.special?' + '+num(355*p.special,'USD')+'/mo specialist upgrades':''}</span></div><button type="button" data-remove="${h(p.id)}" aria-label="Remove ${h(p.name)}">Remove</button></div>`).join(''):'<p class="fit-note">No services selected yet.</p>';
  $('#fit-totals').innerHTML=totals().map(t=>`<div class="fit-total"><span>${t.cycle==='monthly'?'Monthly':'One-time'} · ${t.currency}</span><strong>${h(totalLabel(t))}</strong></div>`).join('')+(selectedLines().some(p=>p.cycle==='quote')?'<p class="fit-note">Quote-only items are not in the numeric totals.</p>':'');
  $('#fit-copy').disabled=!items.length;$('#fit-inquiry').disabled=!items.length;
  $('#fit-email').href='mailto:justineluisinacay@gmail.com?subject='+encodeURIComponent('Collectives service inquiry')+'&body='+encodeURIComponent(items.length?formatSummary():'I would like to discuss my project.');
 }
 function render(focus=true){
  const d=division(goal),cat=d?.categories.find(c=>c.key===category);
  let content='';
  if(step==='goal')content=C.map(d=>option(d,'goal',d.color)).join('');
  if(step==='category')content=d.categories.map(c=>option(c,'category',d.color)).join('');
  if(step==='plan')content=cat.plans.map(p=>option(p,'plan',d.color,'<small>'+p.scope.map(h).join(' · ')+'</small><span class="fit-price">'+h(price(p))+'</span>')).join('');
  if(step==='review'){
    const p=plan();
    if(p?.roles){
     content=`<div class="fit-special"><label for="fit-special">Upgrade existing role(s) to specialist (+$355 per role / month)</label><select id="fit-special">${Array.from({length:p.roles+1},(_,i)=>`<option value="${i}" ${i===special?'selected':''}>${i} specialist upgrade${i===1?'':'s'}</option>`).join('')}</select></div><p class="fit-note">This is an upgrade to assigned roles, not additional headcount.</p>`;
    }
    if(p)content+=`<div class="fit-actions"><button class="tc-btn tc-btn-primary" type="button" id="fit-add">Add ${h(p.name)}</button></div>`;
    else content+='<p class="fit-desc">You can add more services or continue to a proposal request when ready.</p>';
  }
  $('#fit-step').innerHTML=`<p class="fit-kicker">${label[step]}</p><h2 class="fit-title" id="fit-title" tabindex="-1">${title[step]}</h2><p class="fit-desc">${desc[step]}</p><div class="${step==='review'?'':'fit-options'}">${content}</div><div class="fit-actions">${step!=='goal'?'<button class="tc-btn tc-btn-ghost" type="button" id="fit-back">Back</button>':''}${step==='review'&&!choice?'<button class="tc-btn tc-btn-primary" type="button" id="fit-more">Add another service</button>':''}<a class="fit-link" href="#tc-divisions">Browse all prices</a></div>`;
  document.querySelectorAll('.fit-stepbar li').forEach((li,i)=>li.classList.toggle('active',i<=stage.indexOf(step)));summary();if(focus)$('#fit-title').focus({preventScroll:true});
 }
 function begin(g,cat='',id=''){goal=g;category=cat;choice=id;special=0;step=id?'review':cat?'plan':g?'category':'goal';render();}
 function add(){const p=plan();if(!p)return;
  // One staffing, one website-care and one monthly-retainer plan; choosing another replaces rather than doubles that plan.
  items=items.filter(i=>{const q=byId(i.id);return q.division!==p.division||q.category!==p.category;});
  items.push({id:p.id,special});choice='';special=0;step='review';render();
 }
 $('#fit-step').addEventListener('click',e=>{let x=e.target.closest('button');if(!x)return;
  if(x.dataset.goal){begin(x.dataset.goal);}
  else if(x.dataset.category){begin(goal,x.dataset.category);}
  else if(x.dataset.plan){begin(goal,category,x.dataset.plan);}
  else if(x.id==='fit-add'){add();}
  else if(x.id==='fit-more'){begin('');}
  else if(x.id==='fit-back'){if(step==='review'&&choice){choice='';step='plan';}else if(step==='review'){begin('');return;}else if(step==='plan'){category='';step='category';}else {goal='';step='goal';}render();}
 });
 $('#fit-step').addEventListener('change',e=>{if(e.target.id==='fit-special')special=Math.max(0,Math.min(plan()?.roles||0,Number(e.target.value)||0));});
 $('#fit-items').addEventListener('click',e=>{const x=e.target.closest('[data-remove]');if(x){items=items.filter(i=>i.id!==x.dataset.remove);summary();}});
 $('#fit-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(formatSummary());$('#fit-feedback').textContent='Estimate copied.';}catch{$('#fit-feedback').textContent='Clipboard unavailable. Use Email estimate to retain your choices.';}});
 function requestInquiry(){
  const legacy={job:'none',creative:'none',care:'none',media:'none',project:'none',brand:'none'};
  for(const p of selectedLines())if(p.legacy)legacy[p.legacy[0]]=p.legacy[1];
  try{sessionStorage.setItem('tc_inquiry_draft',JSON.stringify(legacy));sessionStorage.setItem('tc_inquiry_details',formatSummary());sessionStorage.setItem('tc_inquiry_divisions',JSON.stringify([...new Set(selectedLines().map(p=>p.division))]));}catch{}
  location.assign('./index.html#contact');
 }
 $('#fit-inquiry').addEventListener('click',requestInquiry);
 $('#fit-catalogue').innerHTML=C.map(d=>`<details id="tc-${d.key==='all'?'bundles':d.key}"><summary style="border-left:4px solid ${d.color};padding-left:12px">${h(d.name)}</summary>${d.categories.map(cat=>`<section class="fit-category"><h3>${h(cat.name)}</h3><div class="fit-options">${cat.plans.map(p=>`<article class="fit-option" style="--fit-color:${d.color}"><strong>${h(p.name)}</strong><span class="fit-price">${h(price(p))}</span><small>${p.scope.map(h).join(' · ')}</small><a href="#tc-ux-wizard" data-catalogue-id="${h(p.id)}">Select this service ↗</a></article>`).join('')}</div></section>`).join('')}${d.site?'<p class="fit-note"><a href="'+h(d.site)+'">Visit '+h(d.name)+' ↗</a></p>':''}</details>`).join('');
 $('#fit-catalogue').addEventListener('click',e=>{const a=e.target.closest('[data-catalogue-id]');if(a){const p=byId(a.dataset.catalogueId);begin(p.division,p.category,p.id);}});
 function hash(){const id=location.hash.slice(1);const target=document.getElementById(id);if(target?.tagName==='DETAILS'){target.open=true;requestAnimationFrame(()=>target.scrollIntoView());}}
 addEventListener('hashchange',hash);
 const query=new URLSearchParams(location.search),g=query.get('goal'),cat=query.get('category');
 if(division(g)){goal=g;category=division(g).categories.some(x=>x.key===cat)?cat:'';step=category?'plan':'category';}
 render(false);hash();
 $('#tc-footer-contact')?.addEventListener('click',()=>items.length?requestInquiry():location.assign('./index.html#contact'));
})();
