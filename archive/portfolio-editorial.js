/* The Collectives — focused portfolio enhancement, keeps original service/pricing logic intact. */
(()=>{'use strict';
  const data=[
   {kind:'travel',number:'01',kicker:'TRAVEL · WEB EXPERIENCE',name:'EZAM Tours',desc:'A travel-first website designed to help visitors discover trips and find their next adventure.',tags:['Trip discovery','Travel storytelling','Booking pathways'],url:'https://ezamtours.github.io/ezam/',cta:'Explore EZAM Tours'},
   {kind:'food',number:'02',kicker:'FOOD · DIGITAL BRAND',name:'Dulce & Banana',desc:'A welcoming digital presence that brings the brand, its products, and the customer experience together.',tags:['Product discovery','Brand storytelling','Responsive experience'],url:'https://dulceandbanana.github.io/home/',cta:'Explore Dulce & Banana'},
   {kind:'connect',number:'03',kicker:'PRODUCT · IN DEVELOPMENT',name:'Collective Connect',desc:'Our integrated workspace concept for managing people, projects, approvals, and operations across The Collectives.',tags:['Role-based workspaces','Projects & approvals','AI-assisted operations'],url:'#process',cta:'Explore our process'}
  ];
  const assets={travel:'/assets/images/portfolio-travel-editorial.webp',food:'/assets/images/portfolio-food-editorial.webp',connect:'/assets/images/portfolio-connect-editorial.webp'};
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const media=d=>{
   const url=d.url,ext=d.kind!=='connect';
   const img=(window.__TC_PORTFOLIO_ASSETS__&&window.__TC_PORTFOLIO_ASSETS__[d.kind])||assets[d.kind];
   return `<div class="tc-ux-project-art tc-portfolio-art"><img class="tc-ux-project-img" src="${img}" alt="Original illustrated concept mockup for ${escape(d.name)}, not a live screenshot" loading="lazy" decoding="async"><a href="${escape(url)}" class="tc-portfolio-media-link" data-ux-project="${escape(d.name)}" aria-label="${escape(d.cta)}" ${ext?'target="_blank" rel="noopener noreferrer"':''}><span class="tc-portfolio-media-action" aria-hidden="true">↗</span></a></div>`;
  };
  const body=d=>`<div class="tc-ux-project-body"><div class="tc-portfolio-topline"><span class="tc-portfolio-kicker">${escape(d.kicker)}</span><span class="tc-portfolio-number">${d.number} / 03</span></div><h3>${escape(d.name)}</h3><p class="tc-portfolio-desc">${escape(d.desc)}</p><div class="tc-portfolio-tags">${d.tags.map(x=>`<span>${escape(x)}</span>`).join('')}</div><div class="tc-portfolio-divider" aria-hidden="true"></div><a class="tc-portfolio-cta" href="${escape(d.url)}" data-ux-project="${escape(d.name)}" ${d.kind!=='connect'?'target="_blank" rel="noopener noreferrer"':''}>${escape(d.cta)} <span aria-hidden="true">↗</span></a></div>`;
  function render(){const section=document.querySelector('#tc-ux-work');if(!section||section.dataset.editorialReady)return false;
   const grid=section.querySelector('.tc-ux-work-grid');if(!grid)return false;
   section.dataset.editorialReady='true';grid.classList.add('tc-portfolio-editorial-grid');
   grid.innerHTML=data.map(d=>`<article class="tc-ux-project tc-portfolio-card tc-portfolio-card--${d.kind}" data-project="${d.kind}">${d.kind==='connect'?body(d)+media(d):media(d)+body(d)}</article>`).join('');
   const note=section.querySelector('.tc-ux-work-disclosure');if(note)note.textContent='Original editorial mockups illustrate each project; they are not screenshots of the live websites or operational product data. Visit the public websites for current versions. Collective Connect is in development.';
   // No invented results, testimonials, or metrics are shown.
   return true;
  }
  let observer=null;
  function boot(){if(render()){observer?.disconnect();return;}const root=document.querySelector('#root')||document.body;if(!root)return;
   observer=new MutationObserver(()=>{if(render())observer?.disconnect()});observer.observe(root,{childList:true,subtree:true});
   setTimeout(()=>observer?.disconnect(),15000);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
