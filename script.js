import { icon, projectIcons } from './src/icons.js';
import { projects, certificates, socialLinks } from './src/content.js';
import { animate, stagger, ease, reduced, entrance, setupReveals, setupInteractions, setupBackground } from './src/motion.js';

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
 $('#project-detail').innerHTML=`<span class="eyebrow">${escapeHTML(p.label)}</span><h2 id="detail-title">${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p>${tags(p.tags)}<dl class="detail-facts"><div><dt>Contribution</dt><dd>${escapeHTML(p.contribution)}</dd></div><div><dt>Status</dt><dd>${escapeHTML(p.scope)}</dd></div></dl>`;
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
  button.append(image,title,description);
  button.addEventListener('click',()=>{
   $('#certificate-title').textContent=c.title;
   const fullImage=$('#certificate-image');fullImage.src=c.image;fullImage.alt=`${c.title} — ${c.recipient} — ${c.description}`;fullImage.width=c.width;fullImage.height=c.height;
   $('#certificate-description').textContent=`${c.recipient} · ${c.description}`;
   const download=$('#certificate-download');download.hidden=!c.pdf;
   if(c.pdf){download.href=c.pdf;download.download=c.pdf.split('/').pop();}else download.removeAttribute('href');
   openDialog($('#certificate-dialog'),button);
  });
  $('#certificate-gallery').append(button);
 });
}

$('#contact-links').innerHTML=socialLinks.map(link=>`<a class="social-link" href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer"><span class="social-label">${icon(link.label.toLowerCase())}<span>${escapeHTML(link.label)}</span></span>${icon('arrow-up-right','link-arrow')}<span class="sr-only"> (opens in a new tab)</span></a>`).join('');

setupReveals();setupInteractions();setupBackground();entrance();
const activeSection=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('nav a').forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}}),{rootMargin:'-15% 0px -65% 0px'});
$$('main section[id]').forEach(section=>activeSection.observe(section));
