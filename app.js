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

// A projected topographic network surface. Topology stays connected as the surface bends.
// Canvas is decorative and always sits below the unchanged photograph.
function createNetworkField(canvas) {
 const ctx = canvas.getContext('2d', {alpha:true});
 if (!ctx) return null;
 let width=1,height=1,columns=30,rows=10,reveal=1,scroll=0,reduced=false,lastPhase=0;
 let targetX=.62,targetY=.45,pointerX=.62,pointerY=.45,engaged=0,targetEngaged=0;
 let velocity=0,targetVelocity=0;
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
  // A folded topographic ribbon; parallel contours flex with scroll velocity and pointer proximity.
  const surge=Math.max(-1.2,Math.min(1.2,velocity));
  const bend=u*tau+phase+surge*.35;
  const twist=u*4.8+Math.sin(phase)*.55+surge*.22;
  const expansion=1+scroll*.44+Math.abs(surge)*.06;
  let x=(u-.5)*width*1.35*expansion;
  let y=Math.sin(bend)*height*(.15+Math.abs(surge)*.025) + v*height*.23*Math.cos(twist);
  const z=Math.cos(bend)*90+v*115*Math.sin(twist);
  const perspective=820/(820-z);
  const rotation=-.28+Math.sin(phase)*.08-scroll*.18-surge*.045;
  const px=(x*Math.cos(rotation)-y*Math.sin(rotation))*perspective+width*.57;
  const py=(x*Math.sin(rotation)+y*Math.cos(rotation))*perspective+height*.50+scroll*height*.16;
  const dx=px-pointerX*width,dy=py-pointerY*height;
  const radius=Math.min(width,height)*.44;
  const force=Math.exp(-(dx*dx+dy*dy)/(radius*radius))*engaged;
  x=px+dx*force*.26;
  y=py+dy*force*.26+Math.sin(u*10+phase)*force*18;
  return {x,y:height*.56+(y-height*.56)*reveal,z,alpha:Math.max(.06,Math.min(.42,(z+160)/700))};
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
  const dt=Math.min(delta,48);
  const smoothing=1-Math.exp(-dt/150);
  pointerX+=(targetX-pointerX)*smoothing;pointerY+=(targetY-pointerY)*smoothing;
  engaged+=(targetEngaged-engaged)*smoothing;
  velocity+=(targetVelocity-velocity)*(1-Math.exp(-dt/140));
  targetVelocity*=Math.exp(-dt/180);
  if(Math.abs(targetVelocity)<.002)targetVelocity=0;
  lastDraw=now;lastPhase=phase;
  ctx.clearRect(0,0,width,height);
  points=Array.from({length:rows+1},(_,r)=>Array.from({length:columns+1},(_,c)=>project(c/columns,(r/rows-.5)*2,phase)));
  const extent=Math.max(2,Math.ceil((columns+1)*reveal));
  // Continuous contours supply topographic depth; cross-links preserve connected telemetry.
  for(let r=0;r<=rows;r++) {
   const line=points[r].slice(0,extent);
   const edge=r===0 || r===rows;
   path(line,edge ? .44 : .12+r/rows*.11,edge ? '184,201,182' : '151,173,172',edge ? 1.05 : .65);
  }
  for(let c=0;c<Math.min(extent,columns+1);c++)path(points.map(row=>row[c]),.09+(c/columns)*.12);
  // Two routed transmissions traverse adjacent contours with velocity-reactive trails.
  const boost=Math.min(1,Math.abs(velocity)*.6);
  for(let routeIndex=0;routeIndex<2;routeIndex++) {
   const route=Array.from({length:columns+1},(_,c)=>{
    const row=Math.min(rows,Math.max(0,Math.round(rows*(routeIndex ? .7 : .3))+Math.floor(c/8)%2));
    return points[row][c];
   });
   const accent=routeIndex ? '200,181,134' : '207,222,183';
   path(route,.16,routeIndex ? '184,171,138' : '192,209,171',1);
   if(reduced || reveal<.8)continue;
   const position=((phase/tau*3+routeIndex*.47)%1)*(route.length-1);
   const trailSegments=8+Math.round(boost*4);
   for(let segment=0;segment<trailSegments;segment++) {
    const end=position-segment*.16,start=end-.18;
    if(start<0)continue;
    path([routePoint(route,start),routePoint(route,end)],(.82+boost*.12)*(1-segment/trailSegments),accent,1.85);
   }
   const head=routePoint(route,position);
   ctx.beginPath();ctx.arc(head.x,head.y,2.5,0,tau);ctx.fillStyle=routeIndex ? '#c8b586' : '#d0deb9';ctx.fill();
   const arrival=position%1;
   if(arrival<.32){ctx.beginPath();ctx.arc(head.x,head.y,3+arrival*22,0,tau);ctx.strokeStyle=`rgba(${accent},${(.32-arrival)*1.15})`;ctx.lineWidth=.85;ctx.stroke();}
  }
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);
 resize();
 return {
  draw,
  setReveal(value){reveal=value;},
  setScroll(value){scroll=value;},
  setVelocity(value){if(!reduced)targetVelocity=Math.max(-1.5,Math.min(1.5,value));},
  setPointer(x,y){targetX=x;targetY=y;targetEngaged=1;},
  resetPointer(){targetEngaged=0;},
  setReduced(value){reduced=value;if(value){engaged=targetEngaged=0;scroll=0;velocity=targetVelocity=0;reveal=1;}},
  destroy(){observer.disconnect();ctx.clearRect(0,0,width,height);}
 };
}

const motionAnimate = window.Motion.animate;
const { inView, stagger } = window.Motion;
// Snappy motorsport expo-out for weighted settles; high-tension wipe curve for flips & curtains.
const ease = [.16, 1, .3, 1];
const wipeEase = [.76, 0, .24, 1];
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
  document.querySelectorAll('.section-line').forEach(line => {line.style.transform = 'scaleX(1)';});
 }
});

// Dual-layer vertical text roll on hover/focus (screen readers read the label once).
function wrapRollText(target) {
 if (!target || target.querySelector('.roll-text')) return;
 const textNodes = [...target.childNodes].filter(node => node.nodeType === 3 && node.textContent.trim().length > 0);
 if (!textNodes.length) return;
 const node = textNodes[0];
 const text = node.textContent.trim();
 const wrap = document.createElement('span');
 wrap.className = 'roll-text';
 const base = document.createElement('span');
 base.className = 'roll-base';
 base.textContent = text;
 const clone = document.createElement('span');
 clone.className = 'roll-clone';
 clone.setAttribute('aria-hidden', 'true');
 clone.textContent = text;
 wrap.append(base, clone);
 node.replaceWith(wrap);
}

function setupKineticText() {
 document.querySelectorAll('.desktop-nav a,#menu-dialog nav a,.filters button,.hero .arrow-link,.award-story .arrow-link,.project-link>span:first-child,.social-label>span').forEach(wrapRollText);
}

function openDialogMotion(dialog, isMenu = false) {
 if (reduced()) return;
 if (isMenu) {
  animate(dialog, {clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)'], opacity:[.5,1]}, {duration:.38, ease:wipeEase}).then(() => {dialog.style.clipPath = '';});
  animate('#menu-dialog nav a', {opacity:[0,1], y:[22,0]}, {duration:.48, delay:stagger(.03, {startDelay:.07}), ease});
 } else {
  animate(dialog, {opacity:[0,1], y:[26,0], scale:[.975,1]}, {duration:.36, ease});
  const detailItems = dialog.querySelectorAll('#project-detail > *');
  if (detailItems.length) {
   animate(detailItems, {opacity:[0,1], y:[14,0]}, {duration:.42, delay:stagger(.04, {startDelay:.06}), ease});
  }
 }
}

function setupReveals() {
 // Section hairline draws horizontally across the grid as each section enters view.
 document.querySelectorAll('main > .section').forEach(section => {
  if (!section.querySelector('.section-line')) {
   const line = document.createElement('span');
   line.className = 'section-line';
   line.setAttribute('aria-hidden', 'true');
   if (!reduced()) line.style.transform = 'scaleX(0)';
   section.prepend(line);
   inView(section, () => {
    if (reduced()) {line.style.transform = 'scaleX(1)'; return;}
    animate(line, {scaleX:[0,1]}, {duration:.85, ease:wipeEase});
   }, {amount:.06});
  }
 });

 document.querySelectorAll('.reveal,.social-link,.certificate-preview').forEach(element => {
  const siblings = [...element.parentElement.children].filter(child => child.matches('.reveal,.social-link,.certificate-preview'));
  const delay = Math.min(siblings.indexOf(element) * .055, .18);
  inView(element, () => {
   if (reduced()) return;
   if (element.matches('.award-result')) {
    animate(element, {opacity:[0,1], y:[38,0], scale:[.94,1], clipPath:['inset(0 0 100% 0)','inset(0 0 -10% 0)']}, {duration:.84, delay, ease}).then(() => {element.style.clipPath = '';});
   } else if (element.matches('h2.reveal')) {
    animate(element, {opacity:[0,1], y:[28,0], clipPath:['inset(0 0 100% 0)','inset(0 0 -12% 0)']}, {duration:.72, delay, ease}).then(() => {element.style.clipPath = '';});
   } else if (element.matches('.certificate-preview')) {
    animate(element, {opacity:[0,1], y:[24,0], clipPath:['inset(10% 0 0 0)','inset(0% 0 0 0)']}, {duration:.78, delay, ease:wipeEase}).then(() => {element.style.clipPath = '';});
   } else {
    animate(element, {opacity:[0,1], y:[24,0]}, {duration:.66, delay, ease});
   }
  }, {amount:.12});
 });
}

function entrance() {
 if (reduced()) return;
 animate('.site-header', {opacity:[0,1], y:[-10,0]}, {duration:.58, ease});
 animate('.hero-kicker', {opacity:[0,1], y:[16,0]}, {duration:.65, delay:.07, ease});
 animate('.hero h1 span', {opacity:[0,1], y:[36,0], skewY:[2.2,0], clipPath:['inset(0 0 100% 0)','inset(0 0 -14% 0)']}, {duration:.88, delay:stagger(.11, {startDelay:.14}), ease}).then(() => {
  document.querySelectorAll('.hero h1 span').forEach(span => {span.style.clipPath = '';});
 });
 animate('.hero .arrow-link', {opacity:[0,1], y:[16,0]}, {duration:.64, delay:.42, ease});
 animate('.hero-portrait', {opacity:[0,1], y:[32,0], scale:[1.045,1]}, {duration:.96, delay:.10, ease});
}

function setupInteractions() {
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 // Move content inside a stable hit area; keyboard focus gets the same kinetic response.
 document.querySelectorAll('.project-link,.social-link,#menu-dialog nav a').forEach(control => {
  const label = control.querySelector('.social-label') || (control.matches('.project-link') ? control.firstElementChild : control);
  let hovered = false, focused = false, current;
  const update = () => {
   if (reduced()) {
    current?.cancel(); current = undefined;
    label.style.transform = 'none';
    return;
   }
   current?.stop();
   // Own this transform locally, so finishing entrance animations cannot restore a hover offset.
   current = motionAnimate(label, {transform:`translateX(${hovered || focused ? 8 : 0}px)`}, {duration:.34, ease});
  };
  control.addEventListener('pointerenter', event => {if (fine.matches && event.pointerType !== 'touch') {hovered = true; update();}});
  control.addEventListener('pointerleave', () => {hovered = false; update();});
  control.addEventListener('focus', () => {focused = true; update();});
  control.addEventListener('blur', () => {focused = false; update();});
  preference.addEventListener('change', () => {if (reduced()) {hovered = focused = false; update();}});
 });

 // Subtle magnetic pull on key focal controls for fine-pointer desktop interaction.
 document.querySelectorAll('.brand,.menu-button,.copy-email,.hero .arrow-link').forEach(control => {
  let magnet;
  const move = event => {
   if (reduced() || !fine.matches || event.pointerType === 'touch' || document.body.classList.contains('modal-open')) return;
   const rect = control.getBoundingClientRect();
   const dx = Math.max(-5, Math.min(5, ((event.clientX - rect.left) / rect.width - .5) * 10));
   const dy = Math.max(-3.5, Math.min(3.5, ((event.clientY - rect.top) / rect.height - .5) * 7));
   magnet?.stop();
   magnet = motionAnimate(control, {transform:`translate(${dx}px, ${dy}px)`}, {type:'spring', stiffness:280, damping:20, mass:.45});
  };
  const reset = () => {
   magnet?.stop();
   if (reduced()) {
    magnet?.cancel(); magnet = undefined;
    control.style.transform = '';
    return;
   }
   magnet = motionAnimate(control, {transform:'translate(0px, 0px)'}, {duration:.45, ease});
  };
  control.addEventListener('pointermove', move);
  control.addEventListener('pointerleave', reset);
  preference.addEventListener('change', () => {
   if (reduced()) {
    magnet?.cancel(); magnet = undefined;
    control.style.transform = '';
   }
  });
 });

 // Top telemetry scroll-progress rail.
 const progressBar = document.querySelector('.scroll-progress');
 let stopProgress = () => {};
 function configureProgress() {
  stopProgress(); stopProgress = () => {};
  if (!progressBar) return;
  progressBar.hidden = reduced();
  progressBar.style.transform = '';
  if (reduced()) return;
  const barAnim = motionAnimate(progressBar, {scaleX:[0,1]}, {ease:'linear'});
  const unbind = window.Motion.scroll(barAnim);
  stopProgress = () => {unbind(); barAnim.stop(); progressBar.style.transform = '';};
 }
 configureProgress();
 preference.addEventListener('change', configureProgress);

 const hero = document.querySelector('.hero');
 const portrait = document.querySelector('.portrait-response');
 const frame = document.querySelector('.portrait-position');
 const copy = document.querySelector('.hero-type');
 const projectsSection = document.querySelector('#projects');
 const projectsHead = document.querySelector('.projects .section-heading');
 const projectFilters = document.querySelector('.project-filters');
 const projectList = document.querySelector('#project-list');
 const aboutSection = document.querySelector('#about');
 const aboutHead = document.querySelector('.about-head');
 const aboutText = document.querySelector('.about-text');
 const educationSection = document.querySelector('#education');
 const educationHead = document.querySelector('#education .journey-head');
 const educationTimeline = document.querySelector('#education .timeline');
 const experienceSection = document.querySelector('#experience');
 const experienceHead = document.querySelector('#experience .journey-head');
 const experienceTimeline = document.querySelector('#experience .timeline');
 const achievementsSection = document.querySelector('#achievements');
 const awardHeading = document.querySelector('.award-heading');
 const awardWord = document.querySelector('.award-result > span');
 const awardStory = document.querySelector('.award-story');
 const certificatesSection = document.querySelector('#certificates');
 const certificateHeading = document.querySelector('.certificate-heading');
 const certificateGallery = document.querySelector('#certificate-gallery');
 const contactSection = document.querySelector('#contact');
 const contactTop = document.querySelector('.contact-top');
 const contactBody = document.querySelector('.contact-body');
 const desktop = matchMedia('(min-width: 901px) and (hover: hover) and (pointer: fine)');
 let cleanup = () => {};

 function configureParallax() {
  cleanup(); cleanup = () => {};
  const certImages = [...document.querySelectorAll('.certificate-frame img')];
  for (const el of [frame, copy, portrait, projectsHead, projectFilters, projectList, aboutHead, aboutText, educationHead, educationTimeline, experienceHead, experienceTimeline, awardHeading, awardWord, awardStory, certificateHeading, certificateGallery, contactTop, contactBody, ...certImages]) {
   if (el) el.style.transform = '';
  }
  copy.style.opacity = '1';
  if (reduced()) return;

  // Separate elements own scroll, entrance and pointer transforms to avoid conflicts.
  const stops = [];
  const bindScroll = (el, keyframes, target, offset) => {
   if (!el || !target) return;
   const anim = motionAnimate(el, keyframes, {ease:'linear'});
   const stop = window.Motion.scroll(anim, {target, offset});
   stops.push(() => {stop(); anim.stop(); el.style.transform = '';});
  };

  if (desktop.matches) {
   // Multi-layer hero depth + pointer follow.
   bindScroll(frame, {y:[0,-104], scale:[1,.90]}, hero, ['start start','end start']);
   const copyScroll = motionAnimate(copy, {y:[0,-64], opacity:[1,.22]}, {ease:'linear'});
   const stopCopy = window.Motion.scroll(copyScroll, {target:hero, offset:['start start','end start']});
   stops.push(() => {stopCopy(); copyScroll.stop(); copy.style.transform = ''; copy.style.opacity = '1';});

   // Full-page counter-speed parallax across every section.
   bindScroll(projectsHead, {y:[30,-26]}, projectsSection, ['start end','end start']);
   bindScroll(projectFilters, {y:[20,-16]}, projectsSection, ['start end','end start']);
   bindScroll(projectList, {y:[46,-28]}, projectsSection, ['start end','end start']);

   bindScroll(aboutHead, {y:[-32,44]}, aboutSection, ['start end','end start']);
   bindScroll(aboutText, {y:[44,-38]}, aboutSection, ['start end','end start']);

   bindScroll(educationHead, {y:[-22,28]}, educationSection, ['start end','end start']);
   bindScroll(educationTimeline, {y:[32,-26]}, educationSection, ['start end','end start']);

   bindScroll(experienceHead, {y:[-26,34]}, experienceSection, ['start end','end start']);
   bindScroll(experienceTimeline, {y:[42,-30]}, experienceSection, ['start end','end start']);

   bindScroll(awardHeading, {y:[22,-22]}, achievementsSection, ['start end','end start']);
   bindScroll(awardWord, {y:[52,-52], scale:[.91,1.07]}, achievementsSection, ['start end','end start']);
   bindScroll(awardStory, {y:[-20,32]}, achievementsSection, ['start end','end start']);

   bindScroll(certificateHeading, {y:[-18,26]}, certificatesSection, ['start end','end start']);
   bindScroll(certificateGallery, {y:[54,-42]}, certificatesSection, ['start end','end start']);
   certImages.forEach(img => bindScroll(img, {scale:[1.09,1], y:[-12,12]}, certificatesSection, ['start end','end start']));

   bindScroll(contactTop, {y:[-22,24]}, contactSection, ['start end','end start']);
   bindScroll(contactBody, {y:[40,-18]}, contactSection, ['start end','end start']);

   let raf = 0, x = 0, y = 0, follow;
   const move = event => {
    if (event.pointerType === 'touch' || document.hidden || document.body.classList.contains('modal-open')) return;
    const rect = hero.getBoundingClientRect();
    x = Math.max(-14, Math.min(14, ((event.clientX - rect.left) / rect.width - .5) * 28));
    y = Math.max(-7, Math.min(7, ((event.clientY - rect.top) / rect.height - .5) * 14));
    if (!raf) raf = requestAnimationFrame(() => {
     raf = 0; follow?.stop();
     follow = motionAnimate(portrait, {transform:`translate(${x}px, ${y}px)`}, {type:'spring', stiffness:105, damping:21, mass:.78});
    });
   };
   const reset = () => {
    cancelAnimationFrame(raf); raf = 0; follow?.stop();
    follow = motionAnimate(portrait, {transform:'translate(0px, 0px)'}, {duration:.58, ease});
   };
   hero.addEventListener('pointermove', move);
   hero.addEventListener('pointerleave', reset);
   cleanup = () => {
    stops.forEach(fn => fn());
    cancelAnimationFrame(raf); follow?.cancel();
    hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', reset);
   };
  } else {
   // Gentle vertical scroll depth on compact/touch viewports; hero copy stays full opacity.
   bindScroll(frame, {y:[0,-36]}, hero, ['start start','end start']);
   bindScroll(projectList, {y:[18,-14]}, projectsSection, ['start end','end start']);
   bindScroll(awardWord, {y:[26,-26], scale:[.95,1.04]}, achievementsSection, ['start end','end start']);
   bindScroll(certificateGallery, {y:[24,-18]}, certificatesSection, ['start end','end start']);
   certImages.forEach(img => bindScroll(img, {scale:[1.07,1], y:[-8,8]}, certificatesSection, ['start end','end start']));
   cleanup = () => { stops.forEach(fn => fn()); };
  }
 }
 configureParallax();
 desktop.addEventListener('change', configureParallax);
 preference.addEventListener('change', configureParallax);
 window.addEventListener('pagehide', () => {cleanup(); stopProgress();});
 window.addEventListener('pageshow', event => {if (event.persisted) {configureParallax(); configureProgress();}});
}


function setupBackground() {
 const hero = document.querySelector('.hero'), canvas = hero.querySelector('.hero-field');
 const field = createNetworkField(canvas);
 if (!field) {canvas.hidden = true; return;}
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 let clock, unfold, visible = false, first = true, phase = 0, revealProgress = 1;
 let lastScrollY = window.scrollY, lastScrollTime = performance.now();

 function stopRendering() {
  // JS-driven Motion pauses retain their ticker. Stop it entirely when not visible,
  // preserving the phase so resuming never snaps the surface back to its start.
  clock?.stop(); unfold?.stop(); clock = unfold = undefined;
 }
 function update() {
  const play = visible && !document.hidden && !reduced() && !document.body.classList.contains('modal-open');
  hero.dataset.backgroundMotion = reduced() ? 'static' : play ? 'running' : 'paused';
  if (!play) {stopRendering(); return;}
  if (!clock) clock = motionAnimate(phase, phase + Math.PI * 2, {duration:22, repeat:Infinity, ease:'linear', onUpdate:value => {phase = value; field.draw(value);}});
  if (revealProgress < 1 && !unfold) unfold = motionAnimate(revealProgress, 1, {duration:Math.max(.12, 1.7 * (1 - revealProgress)), ease, onUpdate:value => {revealProgress = value; field.setReveal(value);}});
 }
 function configure() {
  stopRendering(); field.setReduced(reduced());
  revealProgress = first && !reduced() ? 0 : 1;
  field.setReveal(revealProgress); field.draw(phase, true);
  first = false; update();
 }
 hero.addEventListener('pointermove', event => {
  if (!fine.matches || event.pointerType === 'touch' || reduced()) return;
  const rect = canvas.getBoundingClientRect();
  field.setPointer((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
 });
 hero.addEventListener('pointerleave', () => field.resetPointer());
 window.addEventListener('scroll', () => {
  if (!visible || reduced()) {lastScrollY = window.scrollY; lastScrollTime = performance.now(); return;}
  const now = performance.now(), dt = Math.max(12, now - lastScrollTime);
  const delta = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY; lastScrollTime = now;
  field.setVelocity(delta / dt * .8);
 }, {passive:true});
 const viewport = new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; update();}); viewport.observe(hero);
 const modalObserver = new MutationObserver(update); modalObserver.observe(document.body, {attributes:true, attributeFilter:['class']});
 document.addEventListener('visibilitychange', update);
 preference.addEventListener('change', configure);
 window.Motion.scroll(progress => {if (!reduced()) field.setScroll(progress);}, {target:hero, offset:['start start','end start']});
 window.addEventListener('pagehide', stopRendering);
 window.addEventListener('pageshow', event => {if (event.persisted) update();});
 configure();
}


const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags = values => `<div class="tags">${values.map(t=>`<span>${escapeHTML(t)}</span>`).join('')}</div>`;

// Native dialog supplies keyboard containment, inert background and Escape handling.
let dialogTrigger;
function openDialog(dialog,trigger,isMenu=false) {
 dialogTrigger=trigger;dialog.showModal();document.body.classList.add('modal-open');
 openDialogMotion(dialog,isMenu);
}
$$('dialog').forEach(dialog=>{
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');$('.menu-button').setAttribute('aria-expanded','false');dialogTrigger?.focus({preventScroll:true});});
});
const menu=$('#menu-dialog');
$('.menu-button').addEventListener('click',e=>{
 openDialog(menu,e.currentTarget,true);e.currentTarget.setAttribute('aria-expanded','true');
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
 if(animateChange&&!reduced())animate(visible,{opacity:[0,1],y:[18,0],clipPath:['inset(0 0 20% 0)','inset(0 0 0% 0)']},{duration:.42,delay:stagger(.045),ease});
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
  const frame=document.createElement('span');frame.className='certificate-frame';
  const image=document.createElement('img');image.src=c.image;image.alt=`${c.title} — ${c.recipient}`;
  image.width=c.width;image.height=c.height;image.loading='lazy';image.decoding='async';
  frame.append(image);
  const title=document.createElement('span');title.className='certificate-label';title.textContent=c.title;
  const description=document.createElement('span');description.className='certificate-caption';description.textContent=c.description;
  if(c.descriptionLang)description.lang=c.descriptionLang;
  button.append(frame,title,description);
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

setupKineticText();setupReveals();setupInteractions();setupBackground();entrance();
const activeSection=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('nav a').forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}}),{rootMargin:'-15% 0px -65% 0px'});
$$('main section[id]').forEach(section=>activeSection.observe(section));

})();
