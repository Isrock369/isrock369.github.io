(function(){
'use strict';
// Personal content preserved from the original portfolio. No inferred links or results.
const projects = [
  { id: 'miu-connect', title: 'MIU-CONNECT', category: 'software', label: 'Software + IoT', description: 'An IoT-enabled collaborative waste-management platform for Pondok Pesantren Sabilurrosyad. My contribution included application and IoT development, as well as my assigned scientific writing and presentation. The prototype was tested on a limited scale.', tags: ['ESP32-CAM', 'Smart Waste Scale', 'Web application', 'IoT'], context: 'Collaborative waste management', contribution: 'Application and connected-device components, assigned scientific writing, and presentation.', scope: 'Prototype tested on a limited scale. Gold medal as part of the MIU-CONNECT team at OASE III 2026.' },
  { id: 'f1-history', title: 'F1 History', category: 'mobile', label: 'Mobile', description: 'A Flutter mobile application project exploring Formula 1 race information, standings and season data using the OpenF1 API, with user interface design developed in Figma.', tags: ['Flutter', 'Dart', 'OpenF1 API', 'Figma'], context: 'Formula 1 race information app', contribution: 'Mobile application development and user interface exploration.', scope: 'Race information, standings and season data through the OpenF1 API.' },
  { id: 'f1-prediction', title: 'F1 Prediction', category: 'research', label: 'Machine learning', description: 'An academic project exploring prediction of Formula 1 Top 10 race outcomes with Random Forest and LightGBM, using historical features and temporal evaluation.', tags: ['Python', 'Random Forest', 'LightGBM', 'Streamlit'], context: 'Formula 1 Prediction using Random Forest and LightGBM', contribution: 'Exploration of historical features and temporal evaluation for Top 10 race outcome prediction.', scope: 'Academic project.' },
  { id: 'brantas', title: 'DAS Brantas', category: 'research', label: 'Research', description: 'Ongoing academic research: Analisis Cluster Daerah Aliran Sungai Berdasarkan Tingkat Pencemaran dan Potensi Keberhasilan Intervensi. The work focuses on assembling and validating environmental indicators for the Brantas watershed.', tags: ['Data validation', 'Water quality', 'Clustering', 'Research in progress'], context: 'Brantas River — environmental data & clustering', contribution: 'Assembling and validating environmental indicators for the Brantas watershed.', scope: 'Research in progress.' }
];
const skillGroups = [
 { id:'software', title:'Software', subtitle:'Development', items:['Python','Dart','Flutter','SQL'] },
 { id:'data', title:'Machine learning', subtitle:'Data', items:['Pandas','Matplotlib','Random Forest','LightGBM'] },
 { id:'hardware', title:'Hardware', subtitle:'Hardware', items:['ESP32-CAM','Load cell','HX711','IoT'] },
 { id:'creative', title:'Design & tools', subtitle:'Design & tools', items:['Figma','Blender','Android Studio','GitHub'] }
];
// Add only original, verified documents. image: local PNG/JPG/WebP path; category: filter label.
const certificates = [{
 id:'oase-2026',title:'OASE III 2026',category:'Competition',
 description:'Juara I · Ekoteologi: Tata Kelola Limbah dan Lingkungan Hidup',
 descriptionLang:'id',
 recipient:"Moh Isro' Ridzaul Karim",sourcePage:1,
 image:'assets/certificates/oase-2026-isro-karim.webp',
 pdf:'assets/certificates/oase-2026-isro-karim.pdf',width:1800,height:1308
}];

// Only owner-supplied contact details and profile URLs. No inferred usernames.
const contactEmail = 'moh.isrock182@gmail.com';
const socialLinks = [
 { label: 'GitHub', url: 'https://github.com/Isrock369' },
 { label: 'LinkedIn', url: 'https://www.linkedin.com/in/moh-isro-ridzaul-karim-200086320/' },
 { label: 'Instagram', url: 'https://www.instagram.com/is_rockk/' }
];

// Local symbols live in index.html and work from disk without network requests.
function icon(name, extraClass = '') {
 return `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`;
}
const projectIcons = {'miu-connect':'cpu','f1-history':'phone','f1-prediction':'chart','brantas':'water'};

// A projected network surface. Topology stays connected as the surface bends.
// Canvas is decorative and always sits below the unchanged photograph.
function createNetworkField(canvas) {
 const ctx = canvas.getContext('2d', {alpha:true});
 if (!ctx) return null;
 let width=1,height=1,columns=30,rows=10,reveal=1,scroll=0,reduced=false,lastPhase=0;
 let targetX=.62,targetY=.45,pointerX=.62,pointerY=.45,engaged=0,targetEngaged=0;
 let lastDraw=0,slowFrames=0,lowPower=(navigator.hardwareConcurrency || 8)<=4;
 let points=[];
 const tau=Math.PI*2;
 function resize() {
  const rect=canvas.getBoundingClientRect();
  width=Math.max(1,rect.width);height=Math.max(1,rect.height);
  const compact=width<650 || matchMedia('(max-width:600px)').matches;
  const dpr=Math.min(devicePixelRatio || 1,compact || lowPower ? 1.5 : 2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  columns=compact || lowPower ? 23 : 32;rows=compact || lowPower ? 7 : 11;
  draw(lastPhase,true);
 }
 function project(u,v,phase) {
  // A folded ribbon, not independent floating particles. Parallel rows encode links.
  const bend=u*tau+phase;
  const twist=u*4.8+Math.sin(phase)*.55;
  const expansion=1+scroll*.3;
  let x=(u-.5)*width*1.35*expansion;
  let y=Math.sin(bend)*height*.15 + v*height*.23*Math.cos(twist);
  const z=Math.cos(bend)*90+v*110*Math.sin(twist);
  const perspective=820/(820-z);
  const rotation=-.28+Math.sin(phase)*.08-scroll*.12;
  const px=(x*Math.cos(rotation)-y*Math.sin(rotation))*perspective+width*.57;
  const py=(x*Math.sin(rotation)+y*Math.cos(rotation))*perspective+height*.50+scroll*height*.10;
  const dx=px-pointerX*width,dy=py-pointerY*height;
  const radius=Math.min(width,height)*.42;
  const force=Math.exp(-(dx*dx+dy*dy)/(radius*radius))*engaged;
  x=px+dx*force*.24;
  y=py+dy*force*.24+Math.sin(u*9+phase)*force*16;
  return {x,y:height*.56+(y-height*.56)*reveal,z,alpha:Math.max(.06,Math.min(.4,(z+160)/700))};
 }
 function path(nodes,alpha,color='159,180,176',lineWidth=.75) {
  if(nodes.length<2)return;
  ctx.beginPath();ctx.moveTo(nodes[0].x,nodes[0].y);
  for(let i=1;i<nodes.length;i++)ctx.lineTo(nodes[i].x,nodes[i].y);
  ctx.strokeStyle=`rgba(${color},${alpha*reveal})`;ctx.lineWidth=lineWidth;ctx.stroke();
 }
 function routePoint(route,position) {
  const index=Math.min(route.length-2,Math.floor(position));
  const fraction=position-index,a=route[index],b=route[index+1];
  return {x:a.x+(b.x-a.x)*fraction,y:a.y+(b.y-a.y)*fraction};
 }
 function draw(phase,force=false) {
  const now=performance.now(),delta=lastDraw ? now-lastDraw : 16.7;
  if(!force && lowPower && delta<31)return;
  if(!force && delta>24 && delta<100)slowFrames++;
  if(slowFrames>90)lowPower=true;
  const smoothing=1-Math.exp(-Math.min(delta,48)/160);
  pointerX+=(targetX-pointerX)*smoothing;pointerY+=(targetY-pointerY)*smoothing;
  engaged+=(targetEngaged-engaged)*smoothing;
  lastDraw=now;lastPhase=phase;
  ctx.clearRect(0,0,width,height);
  points=Array.from({length:rows+1},(_,r)=>Array.from({length:columns+1},(_,c)=>project(c/columns,(r/rows-.5)*2,phase)));
  const extent=Math.max(2,Math.ceil((columns+1)*reveal));
  // Continuous contours supply depth; sparse cross-links preserve the topology.
  for(let r=0;r<=rows;r++) {
   const line=points[r].slice(0,extent);
   const edge=r===0 || r===rows;
   path(line,edge ? .4 : .12+r/rows*.1,edge ? '184,201,182' : '151,173,172',edge ? 1 : .65);
  }
  for(let c=0;c<Math.min(extent,columns+1);c++)path(points.map(row=>row[c]),.10+(c/columns)*.12);
  // Two routed transmissions traverse adjacent links, with a short fading tail.
  for(let routeIndex=0;routeIndex<2;routeIndex++) {
   const route=Array.from({length:columns+1},(_,c)=>{
    const row=Math.min(rows,Math.max(0,Math.round(rows*(routeIndex ? .7 : .3))+Math.floor(c/8)%2));
    return points[row][c];
   });
   path(route,.16,'192,209,171',1);
   if(reduced || reveal<.8)continue;
   const position=((phase/tau*3+routeIndex*.47)%1)*(route.length-1);
   for(let segment=0;segment<8;segment++) {
    const end=position-segment*.17,start=end-.19;
    if(start<0)continue;
    path([routePoint(route,start),routePoint(route,end)],.8*(1-segment/8),'207,222,183',1.8);
   }
   const head=routePoint(route,position);
   ctx.beginPath();ctx.arc(head.x,head.y,2.4,0,tau);ctx.fillStyle='#d0deb9';ctx.fill();
   const arrival=position%1;
   if(arrival<.3){ctx.beginPath();ctx.arc(head.x,head.y,3+arrival*20,0,tau);ctx.strokeStyle=`rgba(207,222,183,${(.3-arrival)*1.2})`;ctx.lineWidth=.8;ctx.stroke();}
  }
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 resize();
 return {
  draw,
  setReveal(value){reveal=value;},
  setScroll(value){scroll=value;},
  setPointer(x,y){targetX=x;targetY=y;targetEngaged=1;},
  resetPointer(){targetEngaged=0;},
  setReduced(value){reduced=value;if(value){engaged=targetEngaged=0;scroll=0;reveal=1;}},
  destroy(){observer.disconnect();ctx.clearRect(0,0,width,height);}
 };
}

const motionAnimate = window.Motion.animate;
const { inView, stagger } = window.Motion;
const ease = [.22, 1, .36, 1];
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => preference.matches;
const running = new Set();

// Track finite animations so a live accessibility change can finish them immediately.
function animate(...args) {
 const animation = motionAnimate(...args);
 running.add(animation);
 animation.then(() => running.delete(animation));
 return animation;
}
preference.addEventListener('change', () => {
 if (reduced()) {
  for (const animation of running) animation.complete();
  running.clear();
 }
});

function setupReveals() {
 document.querySelectorAll('.reveal,.social-link').forEach(element => {
  const siblings = [...element.parentElement.children].filter(child => child.matches('.reveal,.social-link'));
  const delay = Math.min(siblings.indexOf(element) * .065, .2);
  inView(element, () => {
   if (reduced()) return;
   const award = element.matches('.award-result');
   animate(element, {opacity:[0,1],y:[award ? 32 : 22,0]}, {duration:award ? .9 : .65,delay,ease});
  }, {amount:.12});
 });
}

function entrance() {
 if (reduced()) return;
 animate('.site-header', {opacity:[0,1]}, {duration:.55,ease});
 animate('.hero-kicker', {opacity:[0,1],y:[12,0]}, {duration:.65,delay:.08,ease});
 animate('.hero h1 span', {opacity:[0,1],y:[24,0],clipPath:['inset(0 0 100% 0)','inset(0 0 -12% 0)']}, {duration:.8,delay:stagger(.12,{startDelay:.16}),ease});
 animate('.hero .arrow-link', {opacity:[0,1],y:[12,0]}, {duration:.6,delay:.46,ease});
 animate('.hero-portrait', {opacity:[0,1],y:[28,0]}, {duration:.95,delay:.12,ease});
}

function setupInteractions() {
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 // Move content inside a stable hit area; keyboard focus gets the same feedback.
 document.querySelectorAll('.project-link,.social-link,#menu-dialog nav a').forEach(control => {
  const label = control.querySelector('.social-label') || (control.matches('.project-link') ? control.firstElementChild : control);
  let hovered = false, focused = false, current;
  const update = () => {
   if (reduced()) {
    current?.cancel();current=undefined;
    label.style.transform='none';
    return;
   }
   current?.stop();
   // Own this transform locally, so finishing entrance animations cannot restore a hover offset.
   current = motionAnimate(label, {transform:`translateX(${hovered || focused ? 8 : 0}px)`}, {duration:.35,ease});
  };
  control.addEventListener('pointerenter',event => {if(fine.matches && event.pointerType !== 'touch'){hovered=true;update();}});
  control.addEventListener('pointerleave',() => {hovered=false;update();});
  control.addEventListener('focus',() => {focused=true;update();});
  control.addEventListener('blur',() => {focused=false;update();});
  preference.addEventListener('change',() => {if(reduced()){hovered=focused=false;update();}});
 });

 const hero = document.querySelector('.hero');
 const portrait = document.querySelector('.portrait-response');
 const frame = document.querySelector('.portrait-position');
 const copy = document.querySelector('.hero-type');
 const desktop = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
 let cleanup = () => {};
 function configureParallax() {
  cleanup();cleanup=() => {};
  frame.style.transform = copy.style.transform = '';
  copy.style.opacity = '1';
  portrait.style.transform = '';
  if (reduced() || !desktop.matches) return;
  // Separate elements own scroll, entrance and pointer transforms to avoid conflicts.
  const portraitScroll = motionAnimate(frame,{y:[0,-56],scale:[1,.94]},{ease:'linear'});
  const copyScroll = motionAnimate(copy,{y:[0,-44],opacity:[1,.35]},{ease:'linear'});
  const stopPortrait = window.Motion.scroll(portraitScroll,{target:hero,offset:['start start','end start']});
  const stopCopy = window.Motion.scroll(copyScroll,{target:hero,offset:['start start','end start']});
  let raf = 0, x = 0, y = 0, follow;
  const move = event => {
   if(event.pointerType === 'touch' || document.hidden || document.body.classList.contains('modal-open')) return;
   const rect = hero.getBoundingClientRect();
   x = Math.max(-14, Math.min(14, ((event.clientX-rect.left)/rect.width-.5)*28));
   y = Math.max(-7, Math.min(7, ((event.clientY-rect.top)/rect.height-.5)*14));
   if(!raf) raf=requestAnimationFrame(() => {
    raf=0;follow?.stop();
    follow=motionAnimate(portrait,{transform:`translate(${x}px, ${y}px)`},{type:'spring',stiffness:100,damping:22,mass:.8});
   });
  };
  const reset = () => {
   cancelAnimationFrame(raf);raf=0;follow?.stop();
   follow=motionAnimate(portrait,{transform:'translate(0px, 0px)'},{duration:.6,ease});
  };
  hero.addEventListener('pointermove',move);
  hero.addEventListener('pointerleave',reset);
  cleanup = () => {
   stopPortrait();stopCopy();portraitScroll.stop();copyScroll.stop();
   cancelAnimationFrame(raf);follow?.cancel();
   hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',reset);
  };
 }
 configureParallax();
 desktop.addEventListener('change',configureParallax);
 preference.addEventListener('change',configureParallax);
 window.addEventListener('pagehide',() => cleanup());
 window.addEventListener('pageshow',event => {if(event.persisted)configureParallax();});
}


function setupBackground() {
 const hero=document.querySelector('.hero'),canvas=hero.querySelector('.hero-field');
 const toggle=hero.querySelector('.background-toggle');
 const field=createNetworkField(canvas);
 if(!field){canvas.hidden=true;return;}
 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 let clock,unfold,visible=false,paused=false,first=true,phase=0,revealProgress=1;
 function stopRendering() {
  // JS-driven Motion pauses retain their ticker. Stop it entirely when not visible,
  // preserving the phase so resuming never snaps the surface back to its start.
  clock?.stop();unfold?.stop();clock=unfold=undefined;
 }
 function update() {
  const play=visible&&!document.hidden&&!paused&&!reduced()&&!document.body.classList.contains('modal-open');
  hero.dataset.backgroundMotion=reduced()?'static':play?'running':'paused';
  if(!play){stopRendering();return;}
  if(!clock)clock=motionAnimate(phase,phase+Math.PI*2,{duration:24,repeat:Infinity,ease:'linear',onUpdate:value=>{phase=value;field.draw(value);}});
  if(revealProgress<1&&!unfold)unfold=motionAnimate(revealProgress,1,{duration:Math.max(.12,1.8*(1-revealProgress)),ease,onUpdate:value=>{revealProgress=value;field.setReveal(value);}});
 }
 function configure() {
  stopRendering();field.setReduced(reduced());toggle.hidden=reduced();
  revealProgress=first&&!reduced()?0:1;
  field.setReveal(revealProgress);field.draw(phase,true);
  first=false;update();
 }
 toggle.addEventListener('click',()=>{
  paused=!paused;toggle.dataset.paused=String(paused);
  toggle.title=paused?'Resume background animation':'Pause background animation';
  toggle.setAttribute('aria-label',toggle.title);update();
 });
 hero.addEventListener('pointermove',event=>{
  if(!fine.matches||event.pointerType==='touch'||reduced()||paused)return;
  const rect=canvas.getBoundingClientRect();
  field.setPointer((event.clientX-rect.left)/rect.width,(event.clientY-rect.top)/rect.height);
 });
 hero.addEventListener('pointerleave',()=>field.resetPointer());
 const viewport=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();});viewport.observe(hero);
 const modalObserver=new MutationObserver(update);modalObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
 document.addEventListener('visibilitychange',update);
 preference.addEventListener('change',configure);
 window.Motion.scroll(progress=>{if(!reduced())field.setScroll(progress);},{target:hero,offset:['start start','end start']});
 window.addEventListener('pagehide',stopRendering);
 window.addEventListener('pageshow',event=>{if(event.persisted)update();});
 configure();
}


const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = values => `<div class="tags">${values.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div>`;

// Native dialog supplies keyboard containment, inert background and Escape handling.
let dialogTrigger;
function openDialog(dialog,trigger) {
 dialogTrigger=trigger;dialog.showModal();document.body.classList.add('modal-open');
 if(!reduced())animate(dialog,{opacity:[0,1],y:[16,0]},{duration:.3,ease});
}
$$('dialog').forEach(dialog=>{
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');$('.menu-button').setAttribute('aria-expanded','false');dialogTrigger?.focus({preventScroll:true});});
});
const menu=$('#menu-dialog');
$('.menu-button').addEventListener('click',e=>{
 openDialog(menu,e.currentTarget);e.currentTarget.setAttribute('aria-expanded','true');
 if(!reduced())animate('#menu-dialog nav a',{opacity:[0,1],y:[16,0]},{duration:.5,delay:stagger(.025),ease});
});
$$('#menu-dialog nav a').forEach(a=>a.addEventListener('click',e=>{
 e.preventDefault();const target=$(a.hash);menu.close();
 // Embedded previews may disallow history changes; navigation still scrolls normally.
 try { history.pushState(null,'',a.hash); } catch { /* Keep local navigation usable in srcdoc. */ }
 requestAnimationFrame(()=>{target.scrollIntoView({behavior:reduced()?'instant':'smooth'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});});
}));

$('#project-list').innerHTML=projects.map((p,i)=>`<article class="project-spread reveal" data-category="${p.category}"><h3 class="project-copy"><button class="project-link" data-project="${i}" aria-haspopup="dialog"><span>${escapeHTML(p.title)}</span><span class="project-category">${icon(projectIcons[p.id])}${escapeHTML(p.label)}</span>${icon('arrow-up-right','project-arrow')}</button></h3></article>`).join('');
$$('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const p=projects[Number(button.dataset.project)];
 const linksMarkup=p.links?.length?`<div class="detail-links">${p.links.map(l=>`<a class="arrow-link" href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(l.label)} ${icon('arrow-up-right','link-arrow')}<span class="sr-only"> (opens in a new tab)</span></a>`).join('')}</div>`:'';
 $('#project-detail').innerHTML=`<span class="eyebrow">${escapeHTML(p.label)}</span><h2 id="detail-title">${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p>${tags(p.tags)}<dl class="detail-facts"><div><dt>Contribution</dt><dd>${escapeHTML(p.contribution)}</dd></div><div><dt>Status</dt><dd>${escapeHTML(p.scope)}</dd></div></dl>${linksMarkup}`;
 openDialog($('#project-dialog'),button);
}));
function setProjectFilter(filter, animateChange=false) {
 const rows=$$('.project-spread');
 rows.forEach(row=>row.hidden=filter!=='all'&&row.dataset.category!==filter);
 $$('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===filter)));
 const visible=rows.filter(row=>!row.hidden);$('#project-count').textContent=`${visible.length} projects`;
 if(animateChange&&!reduced())animate(visible,{opacity:[.3,1],y:[12,0]},{duration:.4,delay:stagger(.05),ease});
}
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>setProjectFilter(button.dataset.filter,true)));setProjectFilter('all');

// Display only owner-supplied, verified certificate pages.
$('#certificate-empty').hidden=certificates.length>0;
if(certificates.length) {
 $('#certificate-empty').hidden=true;
 const categories=['All',...new Set(certificates.map(c=>c.category))];
 const filters=$('#certificate-filters');filters.hidden=categories.length<3;
 categories.forEach((category,i)=>{const button=document.createElement('button');button.textContent=category;button.setAttribute('aria-pressed',String(i===0));button.addEventListener('click',()=>{[...filters.children].forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$$('.certificate-preview').forEach(b=>b.hidden=category!=='All'&&b.dataset.category!==category);});filters.append(button);});
 certificates.forEach(c=>{
  const button=document.createElement('button');button.className='certificate-preview';button.dataset.category=c.category;
  button.setAttribute('aria-haspopup','dialog');
  const image=document.createElement('img');image.src=c.image;image.alt=`${c.title} — ${c.recipient}`;
  image.width=c.width;image.height=c.height;image.loading='lazy';image.decoding='async';
  const title=document.createElement('span');title.className='certificate-label';title.textContent=c.title;
  const description=document.createElement('span');description.className='certificate-caption';description.textContent=c.description;
  if(c.descriptionLang)description.lang=c.descriptionLang;
  button.append(image,title,description);
  button.addEventListener('click',()=>{
   $('#certificate-title').textContent=c.title;
   const fullImage=$('#certificate-image');fullImage.src=c.image;fullImage.alt=`${c.title} — ${c.recipient} — ${c.description}`;fullImage.width=c.width;fullImage.height=c.height;
   const descEl=$('#certificate-description');descEl.textContent=`${c.recipient} · ${c.description}`;
   if(c.descriptionLang)descEl.lang=c.descriptionLang;else descEl.removeAttribute('lang');
   const download=$('#certificate-download');download.hidden=!c.pdf;
   if(c.pdf){download.href=c.pdf;download.download=c.pdf.split('/').pop();}else download.removeAttribute('href');
   openDialog($('#certificate-dialog'),button);
  });
  $('#certificate-gallery').append(button);
 });
}

$('#contact-links').innerHTML=socialLinks.map(link=>`<a class="social-link" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer"><span class="social-label">${icon(link.label.toLowerCase())}<span>${escapeHTML(link.label)}</span></span>${icon('arrow-up-right','link-arrow')}<span class="sr-only"> (opens in a new tab)</span></a>`).join('');

const copyButton=$('.copy-email');
if(copyButton&&contactEmail){
 let copyTimer;
 copyButton.addEventListener('click',async()=>{
  const value=copyButton.dataset.copy||contactEmail;
  let copied=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);copied=true;}}catch{}
  if(!copied){const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();try{copied=document.execCommand('copy');}catch{}field.remove();}
  clearTimeout(copyTimer);
  copyButton.textContent=copied?'Copied':'Email ready';
  $('#copy-status').textContent=copied?'Email address copied to clipboard.':'Unable to copy automatically.';
  copyTimer=setTimeout(()=>{copyButton.textContent='Copy';},2000);
 });
}

setupReveals();setupInteractions();setupBackground();entrance();
const activeSection=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('nav a').forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}}),{rootMargin:'-15% 0px -65% 0px'});
$$('main section[id]').forEach(section=>activeSection.observe(section));

})();
