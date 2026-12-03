/* The Collectives — UX Release v2. Additive progressive enhancement.
 * Uses the existing pricing catalogue and inquiry handler: never creates independent prices.
 * Browser analytics are dispatched locally only unless an analytics provider is configured.
 */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion=reduced?'auto':'smooth';
const evt=(event,properties={})=>{const detail={event,...properties};document.dispatchEvent(new CustomEvent('tc:ux-event',{detail}));if(Array.isArray(window.dataLayer))window.dataLayer.push({event:'tc_'+event,...properties});};
const escape=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const reveal=()=>{if(!('IntersectionObserver' in window)||reduced)return; const obs=new IntersectionObserver(items=>{for(const item of items){if(item.isIntersecting){item.target.classList.add('is-visible');obs.unobserve(item.target);}}},{threshold:.09,rootMargin:'0px 0px -24px 0px'}); $$('.tc-ux-reveal:not(.is-visible)').forEach(e=>obs.observe(e));};
const openPricing=(target)=>{const launch=$('#tc-price-launch');if(launch){launch.click();requestAnimationFrame(()=>requestAnimationFrame(()=>{const section=$(target||'#tc-ux-wizard');section?.scrollIntoView({behavior:motion,block:'start'});if(section?.id==='tc-ux-wizard')$('#tc-ux-wizard .tc-ux-goal:first-child')?.focus({preventScroll:true});}));evt('pricing_opened',{source:target||'unknown'});} };
const hasPricing=()=>$('#tc-pricing-layer')?.classList.contains('tc-visible');
const navigate=(id)=>{$(id)?.scrollIntoView({behavior:motion,block:'start'});};
function installIntro(){
 const story=$('#tc-story');if(!story)return;
 // The complete narrative is driven by the visitor's scrolling.
 // No skip, preference, replay control, or stored bypass state is created.
 const hint=$('.tc-story-bottom',story);
 if(hint)hint.innerHTML='<span class="tc-story-scroll-indicator" aria-hidden="true"></span><span>Scroll to connect</span>';
}
const GOALS=[
 {key:'job',title:'I need reliable people',desc:'Dedicated support, specialist skills and managed workforce capacity.',eyebrow:'HIRE · JOB',price:'From $950 / month',accent:'job',link:'#tc-job'},
 {key:'code',title:'I need a website or software',desc:'Beautiful websites, useful applications, and practical automation.',eyebrow:'BUILD · CODE',price:'From $899 / project',accent:'code',link:'#tc-code'},
 {key:'creative',title:'I need branding or marketing',desc:'Distinctive identities, campaigns and content built to connect.',eyebrow:'CREATE · CREATIVE',price:'From $599 / month',accent:'creative',link:'#tc-creative'},
 {key:'all',title:'I need a complete solution',desc:'Combine people, technology and creative work in one proposal.',eyebrow:'THE ECOSYSTEM',price:'Custom or bundled',accent:'all',link:'#tc-bundles'}
];
function installGoals(){
 const hero=$('#root #top');if(!hero||$('#tc-ux-goals'))return;
 const section=document.createElement('section');section.id='tc-ux-goals';section.className='tc-ux-goals';section.setAttribute('aria-labelledby','tc-ux-goal-title');
 section.innerHTML='<div class="tc-ux-shell"><div class="tc-ux-overline">FIND YOUR STARTING POINT <span>·</span> BUILT FOR YOUR NEEDS</div><div class="tc-ux-head"><h2 id="tc-ux-goal-title">What would you like to accomplish?</h2><p>You don’t need to know our divisions to know what your business needs. Start with a goal—we’ll guide you.</p></div><div class="tc-ux-goal-grid">'+GOALS.map((g,i)=>`<button type="button" class="tc-ux-goal tc-ux-${g.accent} tc-ux-reveal" data-goal="${g.key}" aria-label="Explore ${escape(g.title.toLowerCase())}"><span class="tc-ux-index">0${i+1} / ${escape(g.eyebrow)}</span><strong>${escape(g.title)}</strong><span class="tc-ux-goal-desc">${escape(g.desc)}</span><span class="tc-ux-goal-foot"><span>${escape(g.price)}</span><span aria-hidden="true">↗</span></span></button>`).join('')+'</div><p class="tc-ux-goals-note">Choose one or combine multiple services. No purchase is required to request a proposal.</p></div>';
 hero.insertAdjacentElement('afterend',section);
 section.addEventListener('click',e=>{const b=e.target.closest('[data-goal]');if(!b)return;let g=GOALS.find(x=>x.key===b.dataset.goal);if(!g)return;window.__tcUxGoal=g.key;evt('goal_selected',{goal:g.key,source:'homepage'});openPricing('#tc-ux-wizard');setTimeout(()=>{const wizard=$('#tc-ux-wizard');const btn=$(`[data-ux-goal="${g.key}"]`,wizard||document);if(btn){btn.click();state.step=1;renderWizard();}},120);});reveal();
}
function installWork(){
 const after=$('#root #collectives');if(!after||$('#tc-ux-work'))return;
 const section=document.createElement('section');section.id='tc-ux-work';section.className='tc-ux-work tc-ux-reveal';section.setAttribute('aria-labelledby','tc-ux-work-title');
 const projects=[
  {tag:'TRAVEL · WEBSITE',name:'EZAM Tours',type:'Travel website',desc:'A travel-focused digital experience with trip discovery and clear booking pathways.',url:'https://ezamtours.github.io/ezam/',visual:'travel',cta:'View public website'},
  {tag:'FOOD · DIGITAL EXPERIENCE',name:'Dulce & Banana',type:'Brand storefront',desc:'A food brand web presence focused on product discovery and customer engagement.',url:'https://dulceandbanana.github.io/home/',visual:'food',cta:'View public website'},
  {tag:'OPERATIONS · PRODUCT DEVELOPMENT',name:'Collective Connect',type:'Internal platform',desc:'A work-in-progress operations platform for coordinating projects, people, clients and approvals.',url:null,visual:'connect',cta:'See our technology approach'}
 ];
 section.innerHTML='<div class="tc-ux-shell"><div class="tc-ux-overline">SELECTED WORK & PRODUCT DEVELOPMENT</div><div class="tc-ux-head"><h2 id="tc-ux-work-title">Built for real use.<br><em>Designed to make a difference.</em></h2><p>A look at web experiences and products in our ecosystem. We share actual outcomes only when verified.</p></div><div class="tc-ux-work-grid">'+projects.map((p,i)=>`<article class="tc-ux-project tc-ux-reveal"><div class="tc-ux-project-art tc-ux-art-${p.visual}" aria-hidden="true"><div class="tc-ux-project-device"><span class="tc-ux-browserbar"><i></i><i></i><i></i></span><span class="tc-ux-device-title">${escape(p.name)}</span><span class="tc-ux-device-rule"></span><span class="tc-ux-device-line"></span><span class="tc-ux-device-line short"></span><span class="tc-ux-device-pill"></span></div></div><div class="tc-ux-project-body"><span class="tc-ux-index">${escape(p.tag)}</span><h3>${escape(p.name)}</h3><p>${escape(p.desc)}</p>${p.url?`<a href="${p.url}" target="_blank" rel="noopener noreferrer" data-ux-project="${escape(p.name)}">${p.cta} <span aria-hidden="true">↗</span></a>`:'<a href="#process" data-ux-project="Collective Connect">See our technology approach <span aria-hidden="true">↗</span></a>'}</div></article>`).join('')+'</div><p class="tc-ux-work-disclosure">Project visuals are illustrative layouts, not screenshots or performance claims. Collective Connect is in development; commercial availability is not implied.</p></div>';
 after.insertAdjacentElement('afterend',section);
 section.addEventListener('click',e=>{const a=e.target.closest('[data-ux-project]');if(a)evt('portfolio_opened',{project:a.dataset.uxProject});});reveal();
}
function installTrust(){
 const contact=$('#root #contact');if(!contact||$('#tc-ux-trust'))return;
 const section=document.createElement('section');section.id='tc-ux-trust';section.className='tc-ux-trust tc-ux-reveal';section.setAttribute('aria-labelledby','tc-ux-trust-title');
 section.innerHTML='<div class="tc-ux-shell"><div class="tc-ux-overline">A CLEAR WORKING RELATIONSHIP</div><div class="tc-ux-head"><h2 id="tc-ux-trust-title">Know exactly what happens next.</h2><p>No vague promises or surprise handoffs. Every engagement begins with a clear scope and an accountable team.</p></div><div class="tc-ux-trust-grid"><div><b>01</b><strong>Tell us your goal</strong><span>Share what you need—one service or several.</span></div><div><b>02</b><strong>We review the scope</strong><span>We assess requirements, fit, capacity and availability.</span></div><div><b>03</b><strong>Receive a proposal</strong><span>Review deliverables, timeline, fees and approval terms.</span></div><div><b>04</b><strong>Begin together</strong><span>Once agreed, the appropriate team takes responsibility.</span></div></div><div class="tc-ux-trust-foot"><span>Philippines-based talent · International collaboration</span><a href="#contact">Tell us about your project <span aria-hidden="true">↗</span></a></div></div>';
 contact.insertAdjacentElement('beforebegin',section);reveal();
}
function installUnifiedNav(){
 // One visible navigation architecture: reuse the primary React header instead
 // of adding a second fixed nav over it.
 const rules={
   '#ecosystem':['Services','#tc-ux-goals'],
   '#collectives':['Work','#tc-ux-work'],
   '#process':['How it works','#process'],
   '#contact':['Inquire','#contact']
 };
 const update=()=>{
   const nav=$('#root nav.desktop-nav');if(!nav)return;
   nav.querySelectorAll('a').forEach(a=>{
     const old=a.getAttribute('href');const rule=rules[old];
     if(rule){a.textContent=rule[0];a.setAttribute('href',rule[1]);}
   });
   nav.setAttribute('aria-label','Primary site navigation');
   const pricing=nav.querySelector('[data-tc-pricing-nav]');if(pricing)pricing.textContent='Pricing';
 };
 update();
 const root=$('#root');if(root){new MutationObserver(update).observe(root,{childList:true,subtree:false})}
 // Expose a stable section target for direct navigation and screen readers.
 document.documentElement.classList.add('tc-v7-unified-nav');
}
const PLAN_OPTIONS={
 job:[{v:'foundation',label:'Foundation',price:'$950 / month',desc:'20 hours per week of managed support',includes:'Task oversight · Part-time capacity'},{v:'growth',label:'Growth',price:'$1,500 / month',desc:'40 hours per week with dedicated capacity',includes:'Regular reporting · Managed delivery'},{v:'scale2',label:'Scale',price:'From $3,200 / month',desc:'Two specialists, managed together',includes:'Coordinated assignments · Team oversight'}],
 code:[{v:'launch899',label:'Launch',price:'From $899',desc:'A responsive landing page and lead capture',includes:'One-time project · Defined revisions'},{v:'launchplus1699',label:'Launch Plus',price:'From $1,699',desc:'An advanced landing page or compact microsite',includes:'One-time project · Extra interactions'},{v:'grow2999',label:'Grow',price:'$2,999',desc:'Professional multi-page business website',includes:'One-time project · Custom interface'}],
 creative:[{v:'essential',label:'Essential',price:'$599 / month',desc:'Six original graphics for one social channel',includes:'Captions · Scheduling · Basic report'},{v:'growth',label:'Growth',price:'$1,199 / month',desc:'Twelve graphics and content planning',includes:'Up to two channels · Reporting'},{v:'partner',label:'Partner',price:'$2,199 / month',desc:'Sixteen graphics and up to four edited videos',includes:'Campaign support · Strategy'}],
 all:[{v:'launch',label:'Collective Launch',price:'$1,599 / month',desc:'Foundation staffing + Essential creative + basic site care',includes:'Three divisions · Modest bundle saving'},{v:'growth',label:'Collective Growth',price:'$2,799 / month',desc:'Growth staffing + Growth creative + enhanced care',includes:'Three divisions · One managed relationship'},{v:'enterprise',label:'Collective Enterprise',price:'$5,599 / month',desc:'Scale staffing + Partner creative + premium care',includes:'Two specialists · Premium creative support'}]
};
const PRESETS={launch:{job:'foundation',creative:'essential',care:'basic'},growth:{job:'growth',creative:'growth',care:'enhanced'},enterprise:{job:'scale2',creative:'partner',care:'premium'}};
const EXTRAS=[
 {k:'care',v:'basic',goals:['code'],label:'Website care',desc:'Monthly support for a qualifying existing website',note:'Requires a supported website'},
 {k:'brand',v:'brand1499',goals:['code','creative','all'],label:'Brand identity',desc:'One-time identity package: logo system, color and typography'},
 {k:'media',v:'media599',goals:['creative','all'],label:'Advertising management',desc:'One managed channel per month; ad spend billed separately'},
 {k:'project',v:'launch899',goals:['job','creative','all'],label:'Landing page',desc:'One-time responsive lead-generation page'},
 {k:'creative',v:'essential',goals:['job'],label:'Social content',desc:'Six graphics monthly, captions and scheduling for one channel'}
];
let state={step:0,goal:'',plan:'',extras:{},websiteStatus:'unknown'};
function availableExtras(){return EXTRAS.filter(x=>x.goals.includes(state.goal)&&(x.k!=='care'||state.websiteStatus==='existing'))}
function priceForOption(p){
 const P=window.__TC_PRICES||{};let price=0,monthly=state.goal!=='code';
 if(state.goal==='all'){
  const match=(window.__TC_BUNDLES||[]).find(b=>b.name.toLowerCase()===`collective ${p.v}`);
  if(match)price=(P.job?.[match.job]||0)+(P.creative?.[match.creative]||0)+(P.care?.[match.care]||0)-match.discount;
 }else price=P[state.goal==='code'?'project':state.goal]?.[p.v]||0;
 if(!price)return p.price;
 const php=$('#tc-php')?.getAttribute('aria-pressed')==='true';
 const amount=new Intl.NumberFormat('en-US',{maximumFractionDigits:0}).format(price*(php?60:1));
 return `${p.price.startsWith('From')?'From ':''}${php?'≈ ₱':'$'}${amount}${monthly?'/mo':''}`;
}

function selectValue(k,v){const node=$('#tc-'+k+'-choice');if(!node)return;node.value=v;node.dispatchEvent(new Event('change',{bubbles:true}));}
function clearValues(){['job','creative','care','brand','media','project'].forEach(k=>selectValue(k,'none'));}
function setPlan(){if(!state.goal||!state.plan)return;clearValues();if(state.goal==='all'){Object.entries(PRESETS[state.plan]||{}).forEach(([k,v])=>selectValue(k,v));}else{selectValue(state.goal==='code'?'project':state.goal,state.plan);}state.extras={};}
function moneyText(id){return $(id)?.textContent?.trim()||'$0'}
function updatePriceMirror(){const mobile=$('#tc-ux-mobile-estimate');if(mobile)mobile.classList.toggle('has-selection',Boolean(state.goal&&state.plan));const month=moneyText('#tc-monthly-total');const once=moneyText('#tc-onetime-total');$$('[data-ux-total-month]').forEach(n=>n.textContent=month);$$('[data-ux-total-once]').forEach(n=>n.textContent=once);const disc=moneyText('#tc-sum-discount');$$('[data-ux-discount]').forEach(n=>n.textContent=disc);}
function wizardHTML(){return `<section id="tc-ux-wizard" class="tc-section tc-ux-wizard" aria-labelledby="tc-ux-wizard-title"><div class="tc-ux-wizard-heading"><div><p class="tc-tag">GUIDED ESTIMATE · NO OBLIGATION</p><h2 id="tc-ux-wizard-title">Let's build the right solution.</h2><p>Four simple steps, with a transparent estimate before you share your details. Prefer control? The full builder is still below.</p></div><button type="button" id="tc-ux-advanced" class="tc-ux-text-action">Use detailed builder ↗</button></div><div class="tc-ux-wizard-grid"><div class="tc-ux-wizard-main"><nav class="tc-ux-stepper" aria-label="Quotation steps"><span class="tc-ux-step is-current"><b>01</b> Your goal</span><span class="tc-ux-step"><b>02</b> Plan</span><span class="tc-ux-step"><b>03</b> Extras</span><span class="tc-ux-step"><b>04</b> Review</span></nav><div class="tc-ux-step-content" id="tc-ux-step-content" aria-live="polite"></div><div class="tc-ux-wizard-actions"><button type="button" id="tc-ux-back" class="tc-ux-secondary">← Back</button><button type="button" id="tc-ux-next" class="tc-ux-primary">Continue <span aria-hidden="true">↗</span></button></div></div><aside class="tc-ux-wizard-aside" aria-label="Current estimate"><p class="tc-ux-overline">YOUR ESTIMATE</p><p class="tc-ux-wizard-hint">Updates as you select services. Final pricing is confirmed in your proposal.</p><div class="tc-ux-side-item"><span>Monthly services</span><strong data-ux-total-month>$0</strong></div><div class="tc-ux-side-item"><span>One-time projects</span><strong data-ux-total-once>$0</strong></div><div class="tc-ux-side-item"><span>Bundle saving</span><strong data-ux-discount>—</strong></div><p class="tc-ux-privacy-hint">No payment or personal information is required to calculate an estimate.</p></aside></div></section>`;}
function installWizard(){
 const builder=$('#tc-builder');if(!builder||$('#tc-ux-wizard'))return;
 ($('#tc-pricing-layer .tc-hero')||builder).insertAdjacentHTML('afterend',wizardHTML());const root=$('#tc-ux-wizard');
 const mobile=document.createElement('div');mobile.id='tc-ux-mobile-estimate';mobile.innerHTML='<div><span>Monthly</span><strong data-ux-total-month>$0</strong></div><div><span>One-time</span><strong data-ux-total-once>$0</strong></div><button type="button" id="tc-ux-mobile-review">Review ↗</button>';$('#tc-pricing-layer').appendChild(mobile);$('#tc-ux-mobile-review').addEventListener('click',()=>{state.step=3;renderWizard();navigate('#tc-ux-wizard');evt('estimate_reviewed',{source:'mobile_summary'})});if('IntersectionObserver' in window){new IntersectionObserver(entries=>{mobile.classList.toggle('is-visible',entries[0]?.isIntersecting&&hasPricing())},{root:$('#tc-pricing-layer'),threshold:0,rootMargin:'-90px 0px -80px 0px'}).observe(root)};
 $('#tc-ux-advanced').addEventListener('click',()=>{evt('advanced_builder_opened');navigate('#tc-builder')});
 $('#tc-ux-back').addEventListener('click',()=>{state.step=Math.max(0,state.step-1);renderWizard();focusWizardTitle();evt('wizard_step_changed',{step:state.step+1})});
 $('#tc-ux-next').addEventListener('click',()=>{if(state.step===0&&!state.goal)return;if(state.step===1&&!state.plan)return;if(state.step===3){evt('proposal_started',{source:'guided_builder',goal:state.goal});$('#tc-ask-quote')?.click();return;}state.step=Math.min(3,state.step+1);renderWizard();focusWizardTitle();evt('wizard_step_changed',{step:state.step+1})});
 root.addEventListener('click',e=>{
 const goal=e.target.closest('[data-ux-goal]');if(goal){state={step:0,goal:goal.dataset.uxGoal,plan:'',extras:{},websiteStatus:'unknown'};clearValues();renderWizard();evt('wizard_started',{goal:state.goal});return;}
 const plan=e.target.closest('[data-ux-plan]');if(plan){state.plan=plan.dataset.uxPlan;setPlan();renderWizard();evt('package_selected',{goal:state.goal,plan:state.plan});return;}
 const status=e.target.closest('[data-ux-website]');if(status){state.websiteStatus=status.dataset.uxWebsite;if(state.websiteStatus!=='existing'&&state.extras.care){delete state.extras.care;if(state.goal==='code')selectValue('care','none')}renderWizard();evt('website_status_selected',{status:state.websiteStatus});return;}
 const x=e.target.closest('[data-ux-extra]');if(x){const key=x.dataset.uxExtra;const extra=availableExtras().find(z=>z.k===key);if(!extra)return;const prior=!!state.extras[key];state.extras[key]=!prior;selectValue(extra.k,!prior?extra.v:'none');renderWizard();evt('service_addon_changed',{service:key,enabled:!prior});return;}
 });
 for(const k of ['job','creative','care','media','project','brand'])$('#tc-'+k+'-choice')?.addEventListener('change',updatePriceMirror);
 ['tc-usd','tc-php'].forEach(id=>$('#'+id)?.addEventListener('click',()=>setTimeout(()=>{renderWizard();updatePriceMirror()},30)));
 renderWizard();
}
function focusWizardTitle(){const el=$('#tc-ux-step-content h3');if(el){el.tabIndex=-1;el.focus({preventScroll:true})}}
function renderWizard(){
 const area=$('#tc-ux-step-content');if(!area)return;
 const titles=['What would you like to accomplish?','Choose a starting plan','Make it your own','Review your estimate'];
 const subs=['Choose the outcome that matters most. You can add other services later.','Understand what each plan includes before deciding.','These optional services have their own scope and fees.','Your estimate is preliminary. A team member confirms requirements before quoting.'];
 let content=`<div class="tc-ux-step-intro"><p class="tc-ux-index">STEP ${state.step+1} OF 4</p><h3>${titles[state.step]}</h3><p>${subs[state.step]}</p></div>`;
 if(state.step===0){content+='<div class="tc-ux-tiles">'+GOALS.map(g=>`<button type="button" class="tc-ux-tile tc-ux-${g.accent} ${g.key===state.goal?'is-selected':''}" data-ux-goal="${g.key}" aria-pressed="${g.key===state.goal}"><span class="tc-ux-tile-top">${escape(g.eyebrow)} <span aria-hidden="true">${g.key===state.goal?'✓':'↗'}</span></span><strong>${escape(g.title)}</strong><span>${escape(g.desc)}</span></button>`).join('')+'</div>'}
 if(state.step===1){content+='<div class="tc-ux-plan-grid">'+(PLAN_OPTIONS[state.goal]||[]).map(p=>`<button type="button" class="tc-ux-plan ${state.goal==='job'?'tc-ux-job':state.goal==='code'?'tc-ux-code':state.goal==='creative'?'tc-ux-creative':'tc-ux-all'} ${state.plan===p.v?'is-selected':''}" data-ux-plan="${p.v}" aria-pressed="${state.plan===p.v}"><span class="tc-ux-plan-kicker">${state.plan===p.v?'✓ Selected plan':'Choose plan'}</span><strong>${p.label}</strong><span class="tc-ux-plan-desc">${p.desc}</span><small>${p.includes}</small><span class="tc-ux-plan-price">${escape(priceForOption(p))}</span><span class="tc-v7-plan-audience">${state.goal==='job'?'Best for: ongoing team support':state.goal==='code'?'Best for: a defined one-time build':state.goal==='creative'?'Best for: regular brand content':'Best for: teams combining services'}</span></button>`).join('')+'</div>'}
 if(state.step===2){
  if(['code','all'].includes(state.goal))content+=`<fieldset class="tc-v7-site-status"><legend>Do you already have a website?</legend><p>This helps us recommend maintenance only when it's relevant.</p><div class="tc-v7-status-options"><button type="button" data-ux-website="existing" aria-pressed="${state.websiteStatus==='existing'}" class="${state.websiteStatus==='existing'?'is-selected':''}">Yes, I have a website</button><button type="button" data-ux-website="new" aria-pressed="${state.websiteStatus==='new'}" class="${state.websiteStatus==='new'?'is-selected':''}">No, I need a new one</button></div></fieldset>`;
  const options=availableExtras();
  content+='<p class="tc-v7-section-label">OPTIONAL ENHANCEMENTS — CHOOSE ONLY IF NEEDED</p><div class="tc-ux-extra-grid">'+options.map(x=>{const on=!!state.extras[x.k];return `<button type="button" data-ux-extra="${x.k}" class="tc-ux-extra ${on?'is-selected':''}" aria-pressed="${on}"><span class="tc-ux-extra-indicator">${on?'✓':'+'}</span><span><strong>${escape(x.label)}</strong><small>${escape(x.desc)}</small></span><span class="tc-ux-extra-action">${on?'Added':'Add'}</span></button>`}).join('')+'</div>';
  if(state.goal==='all'&&state.websiteStatus==='new')content+='<p class="tc-ux-helper" role="note">Your integrated package includes website care, which depends on a supported website. We will clarify eligibility or adjust the scope in your written proposal.</p>';
  if(state.goal==='code'&&state.websiteStatus==='new')content+='<p class="tc-ux-helper" role="note">Ongoing website care may be quoted after your new website launches; it is not added to this estimate yet.</p>';
  content+='<p class="tc-ux-helper">All upgrades are optional. Advertising spend, external subscriptions, and applicable taxes are excluded unless stated otherwise.</p>';
 }
 if(state.step===3){
  const plan=PLAN_OPTIONS[state.goal]?.find(p=>p.v===state.plan);const additions=EXTRAS.filter(e=>state.extras[e.k]);
  content+=`<div class="tc-v7-review-title"><strong>${escape(plan?.label||'Custom solution')}</strong><span>${escape(plan?.desc||'Scoped services')}</span></div><div class="tc-ux-review"><div><span>Monthly services</span><strong data-ux-total-month>$0</strong></div><div><span>One-time projects</span><strong data-ux-total-once>$0</strong></div><div><span>Selected services</span><strong>${escape(plan?.includes?.replaceAll('·',' • ')||'Defined in proposal')}${additions.length?' • '+additions.map(e=>escape(e.label)).join(' • '):''}</strong></div></div><details class="tc-v7-review-details"><summary>What is included and excluded?</summary><p>Service levels, handover, support eligibility, revision limits, delivery dates and usage costs are confirmed in a written proposal. Advertising spend, third-party subscriptions and any applicable taxes are separate unless explicitly stated.</p></details><p class="tc-ux-helper">This is an estimate, not a binding order. No payment is required to request a proposal.</p>`;
 }
 area.innerHTML=content;
 $$('.tc-ux-step').forEach((n,i)=>{n.classList.toggle('is-current',i===state.step);n.classList.toggle('is-done',i<state.step)});
 $('#tc-ux-back').disabled=state.step===0;const n=$('#tc-ux-next');n.disabled=state.step===0?!state.goal:state.step===1?!state.plan:false;n.innerHTML=state.step===3?'Request a proposal <span aria-hidden="true">↗</span>':state.step===2?'Review my estimate <span aria-hidden="true">↗</span>':'Continue <span aria-hidden="true">↗</span>';
 setTimeout(updatePriceMirror,25);
}
function installHomePricing(){
 const home=$('#tc-home-pricing');if(!home||$('#tc-ux-pricing-actions'))return;
 const more=document.createElement('div');more.id='tc-ux-pricing-actions';more.className='tc-ux-pricing-actions';more.innerHTML='<div><strong>Not sure which package fits?</strong><span>Compare inclusions or build a tailored estimate—without having to commit.</span></div><button type="button" id="tc-ux-start-quote">Build a guided estimate <span aria-hidden="true">↗</span></button>';
 home.appendChild(more);$('#tc-ux-start-quote').addEventListener('click',()=>{evt('pricing_started',{source:'homepage'});openPricing('#tc-ux-wizard')});
}
function installFormUX(){
 const form=$('.inquiry-form');if(!form||$('#tc-ux-form-helper'))return;
 const intro=document.createElement('div');intro.id='tc-ux-form-helper';intro.className='tc-ux-form-helper';intro.innerHTML='<strong>Tell us what you’re working on.</strong><span>We’ll review your message, clarify the scope and discuss a written proposal. There is no charge to inquire.</span>';
 form.prepend(intro);
 const message=form.querySelector('textarea');if(message){message.setAttribute('aria-describedby','tc-ux-message-help');const help=document.createElement('p');help.id='tc-ux-message-help';help.className='tc-ux-form-tip';help.textContent='Helpful details: your goal, timeline, current website (if any), and what success looks like.';message.insertAdjacentElement('afterend',help);}
 const status=$('#tc-submit-status');if(status){status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');}
 const submit=form.querySelector('button[type="submit"]');submit?.addEventListener('click',()=>evt('inquiry_submit_attempt',{source:'contact'}));
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting){evt('form_viewed');observer.disconnect()}},{threshold:.35});observer.observe(form)}
}
function installEvents(){
 document.addEventListener('toggle',e=>{if(e.target.matches('#tc-commercial-faq details'))evt('faq_toggled',{open:e.target.open,question:e.target.querySelector('summary')?.textContent?.slice(0,70)})},true);
 document.addEventListener('tc:commercial-event',e=>{if(e.detail?.event==='inquiry_submitted')evt('qualified_inquiry_submitted',{hasEstimate:Boolean(e.detail.hasEstimate)});if(e.detail?.event==='inquiry_failed')evt('inquiry_failed')});
 const layer=$('#tc-pricing-layer');if(layer){new MutationObserver(()=>{if(layer.classList.contains('tc-visible')){evt('pricing_opened',{source:'base_ui'})}}).observe(layer,{attributes:true,attributeFilter:['class']})}
}
let ready=false;function init(){if(ready)return;ready=true;installIntro();installUnifiedNav();installWizard();installEvents();
 document.documentElement.classList.add('tc-ux-motion-ready');const root=$('#root');let scheduled=false;const refresh=()=>{scheduled=false;installGoals();installWork();installTrust();installHomePricing();installFormUX();reveal()};
 root&&new MutationObserver(()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(refresh)}).observe(root,{childList:true,subtree:false});
 refresh();setTimeout(refresh,1200);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
