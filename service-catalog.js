/* Shared public service catalogue: retain each division's actual billing currency. */
(()=>{'use strict';
 const p=(id,name,amount,currency,cycle,scope,extra={})=>({id,name,amount,currency,cycle,scope,...extra});
 const usd=(id,name,amount,cycle,scope,extra)=>p(id,name,amount,'USD',cycle,scope,extra);
 const php=(id,name,amount,cycle,scope,extra)=>p(id,name,amount,'PHP',cycle,scope,extra);
 const quote=(id,name,scope)=>p(id,name,null,'','quote',scope);
 const j=(id,name,amount,scope,extra={})=>usd(id,name,amount,'monthly',scope,{legacy:['job',id],...extra});
 const c=(id,name,amount,scope,extra={})=>usd(id,name,amount,'project',scope,{legacy:['project',id],...extra});
 const b=(id,name,amount,scope,extra={})=>php(id,name,amount,'project',scope,{legacy:['brand',id],...extra});
 const r=(id,name,amount,scope,extra={})=>php(id,name,amount,'monthly',scope,{legacy:['creative',id],...extra});
 const catalog=[
 {key:'job',name:'Job Collectives',color:'#2474ED',tag:'HIRE',desc:'Find managed staffing and team support.',site:'https://ourjobcollectives.github.io/home/',categories:[
 {key:'staffing',name:'Managed team support',desc:'Choose capacity based on your workload.',plans:[
 j('foundation','Foundation',995,['20 hours/week of generalist support','Managed onboarding, task oversight and reporting']),
 j('growth','Growth',1595,['40 hours/week of generalist support','Managed delivery, reporting and replacement support'],{roles:1}),
 j('scale2','Scale · 2 staff',3200,['Two dedicated roles','Coordinated delivery and oversight'],{roles:2}),
 j('scale3','Scale · 3 staff',4700,['Three dedicated roles','Coordinated delivery and oversight'],{roles:3}),
 j('scale4','Scale · 4 staff',6200,['Four dedicated roles','Coordinated delivery and oversight'],{roles:4})
 ]}]},
 {key:'code',name:'Code Collectives',color:'#10AD89',tag:'BUILD',desc:'Develop websites, systems and automation.',site:'https://ourcodecollectives.github.io/home/',categories:[
 {key:'launch',name:'Launch · $899–$1,499',desc:'Focused landing pages.',plans:[
 c('launch899','Launch',899,['Focused landing-page direction','Responsive presentation and clear call to action','SEO and inquiry approach scoped in the brief'],{max:1499})]},
 {key:'grow',name:'Grow · $1,699–$1,899',desc:'Enhanced landing pages and compact microsites.',plans:[
 c('launchplus1699','Grow',1699,['Multi-page website direction','Reusable content and page structure','Form and CMS needs reviewed during scoping'],{max:1899})]},
 {key:'scale',name:'Scale · $1,999–$3,999',desc:'Custom multi-page business websites.',plans:[
 c('grow1999','Scale',1999,['Custom flows and integration planning','Scalable interface system','Development and handover requirements scoped'],{max:3999})]},
 {key:'software',name:'Software & automation',desc:'Apps, e-commerce and operational workflows.',plans:[
 c('automate899','Automate',899,['Workflow discovery and bounded automation'],{max:2499}),
 c('ecommerce2999','E-commerce website',2999,['Custom storefront and integrations'],{max:5999}),
 c('pwa4999','PWA / MVP',4999,['Focused application development and QA'],{max:9999}),
 c('software7999','Business software',7999,['Multi-role workflows and operational dashboards'],{from:true}),
 quote('ai-scope','Simple AI/workflow enhancement',['Small defined integration or adjustment; tailored quote'])
 ]},
 {key:'care',name:'Maintain an existing website',desc:'Ongoing support for eligible websites.',plans:['basic','enhanced','premium'].map((id,i)=>usd(id,['Basic','Enhanced','Premium'][i],[99,149,299][i],'monthly',[['Routine checks and updates','Basic support requests'],['Basic care and small fixes','Monthly status summary'],['Enhanced coverage','Priority support under agreed service levels']][i],{legacy:['care',id]}))}
 ]},
 {key:'creative',name:'Creative Collectives',color:'#FFC400',tag:'CREATE',desc:'Build your brand, website and marketing presence.',site:'https://ourcreativecollectives.github.io/home/',categories:[
 {key:'brand',name:'Branding',desc:'One-time identity projects. Defined revisions included.',plans:[
 b('logo699','Brand Starter',15000,['1 core visual concept, logo variants, palette and compact usage sheet','2 consolidated review rounds']),
 b('brand1499','Brand Identity',35000,['Primary, secondary and submarks; type/color system; 3 launch templates','2 consolidated review rounds']),
 b('brand3499','Brand System',60000,['Expanded guide, core brand applications and agreed collateral concepts','3 consolidated review rounds']),
 quote('strategy','Strategy + Identity (custom scope)',['Research, positioning, messaging and launch assets'])
 ]},
 {key:'website',name:'Websites',desc:'One-time creative website packages. Defined revisions included.',plans:[
 php('creative-launch','Launch Page',30000,'project',['1 responsive landing page + contact link/form handoff','2 consolidated review rounds']),
 php('creative-business','Business Website',60000,'project',['Up to 5 content-led pages + mobile layouts and basic SEO setup','2 consolidated review rounds']),
 php('creative-experience','Digital Experience',100000,'project',['UX plan + up to 8 agreed page templates or app screens','3 consolidated review rounds'])
 ]},
 {key:'retainer',name:'Monthly marketing',desc:'Recurring content and campaign support.',plans:[
 r('essential','Essentials',20000,['Up to 4 static content assets per month','One planning/review call','1 consolidated monthly review round']),
 r('growth','Momentum',40000,['Up to 8 static or short-form creative assets per month','2 consolidated monthly review rounds']),
 r('partner','Growth Partner',70000,['Up to 12 agreed cross-channel assets per month; reporting discussion','2 consolidated monthly review rounds'])
 ]},
 {key:'addons',name:'Additional creative support',desc:'Scope and price confirmed in your proposal.',plans:[
 quote('media','Paid media management',['Single-channel management; advertising spend excluded']),
 quote('video','Short-form video edit',['Client-supplied footage']),
 quote('graphic','Extra static graphic',['Per asset']),
 quote('carousel','Multi-slide carousel',['Per carousel']),
 quote('presentation','Presentation design',['Project scope']),
 quote('consultation','Strategy consultation',['Per session'])
 ]}]},
 {key:'civic',name:'Civic Collectives',color:'#CE1126',tag:'SERVE',desc:'Discuss public-service and community technology.',site:'https://ourciviccollectives.github.io/home/',categories:[
 {key:'civic-project',name:'Civic technology',desc:'Discovery, pilot and implementation requirements vary.',plans:[
 quote('balangay','BalangayOS',['Barangay service coordination; scope and readiness confirmed through consultation']),
 quote('ciudad','CiudadOS',['City-level service and operational technology; scope confirmed through consultation']),
 quote('lingkode','LingKode',['Public-service workflows; scope confirmed through consultation']),
 quote('civic-custom','Other public-service technology',['Custom discovery and pilot planning'])
 ]}]},
 {key:'all',name:'Multiple Collectives',color:'#8B51F5',tag:'TOGETHER',desc:'Choose one or more disciplines, or ask for a coordinated proposal.',categories:[
 {key:'bundle',name:'Coordinated service bundles',desc:'Mixed-currency bundles require a tailored proposal.',plans:[
 quote('bundle-launch','Collective Launch',['Job Foundation (20 hours/week)','Creative Essentials','Code Basic Maintenance']),
 quote('bundle-growth','Collective Growth',['Job Growth (40 hours/week)','Creative Momentum','Code Enhanced Maintenance']),
 quote('bundle-enterprise','Collective Enterprise',['Job Scale (2 staff)','Creative Growth Partner','Code Premium Maintenance']),
 quote('bundle-custom','Custom collective solution',['Combine only the services your business needs'])
 ]}]}
 ];
 window.TC_SERVICE_CATALOG=catalog;
})();
