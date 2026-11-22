import { createNetworkField } from './field.js';
import '../vendor/motion.js';
const motionAnimate = window.Motion.animate;
export const { inView, stagger } = window.Motion;
export const ease = [.22, 1, .36, 1];
export const preference = matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = () => preference.matches;
const running = new Set();

// Track finite animations so a live accessibility change can finish them immediately.
export function animate(...args) {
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

export function setupReveals() {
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

export function entrance() {
 if (reduced()) return;
 animate('.site-header', {opacity:[0,1]}, {duration:.55,ease});
 animate('.hero-kicker', {opacity:[0,1],y:[12,0]}, {duration:.65,delay:.08,ease});
 animate('.hero h1 span', {opacity:[0,1],y:[24,0],clipPath:['inset(0 0 100% 0)','inset(0 0 -12% 0)']}, {duration:.8,delay:stagger(.12,{startDelay:.16}),ease});
 animate('.hero .arrow-link', {opacity:[0,1],y:[12,0]}, {duration:.6,delay:.46,ease});
 animate('.hero-portrait', {opacity:[0,1],y:[28,0]}, {duration:.95,delay:.12,ease});
}

export function setupInteractions() {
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


export function setupBackground() {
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
