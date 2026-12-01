(function(){
'use strict';
// Personal content supplied by the owner. No inferred links or results.
const projects = [
  {
    id: 'miu-connect',
    title: 'MIU-CONNECT',
    category: 'software',
    label: 'Software + IoT',
    url: 'https://uin-malang.ac.id/id/blog/berita-2/miu-connect-hadirkan-inovasi-pengelolaan-sampah-pesantren-berbasis-iot-822',
    description: 'An IoT-enabled collaborative waste-management platform for Pondok Pesantren Sabilurrosyad. My contribution included application and IoT development, assigned sections of the scientific paper, and team presentation. The prototype was tested on a limited scale.',
    tags: ['ESP32-CAM', 'Smart Waste Scale', 'Web application', 'IoT'],
    context: 'Collaborative waste management',
    contribution: 'Application and connected-device components, assigned sections of the scientific paper, and team presentation.',
    scope: 'Prototype tested on a limited scale. Gold medal as part of the MIU-CONNECT team at OASE III 2026.'
  }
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
 { label: 'Email', icon: 'mail', url: 'mailto:moh.isrock182@gmail.com', external: false },
 { label: 'GitHub', icon: 'github', url: 'https://github.com/Isrock369', external: true },
 { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/moh-isro-ridzaul-karim-200086320/', external: true },
 { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/is_rockk/', external: true }
];

// Local symbols live in index.html and work from disk without network requests.
function icon(name, extraClass = '') {
 return `<svg class="icon ${extraClass}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`;
}
const projectIcons = {'miu-connect':'cpu'};

// Full-page ambient studio background:
// - Subtle architectural dot matrix that illuminates near the cursor & scrolls with parallax
// - Deep drifting volumetric studio washes (slate-blue, sage-lime, warm gold)
// - Sparse floating 3D-parallax motes
// Ultra-lightweight (<1ms/frame), pauses when hidden/modal, static on reduced motion.
function createAmbientBackdrop(canvas) {
 const ctx = canvas.getContext('2d', {alpha:true});
 if (!ctx) return null;
 let width=1,height=1,dpr=1,reduced=false;
 let mouseX=.5,mouseY=.35,targetX=.5,targetY=.35,engaged=0,targetEngaged=0;
 let scrollY=window.scrollY,lastScrollY=window.scrollY,scrollVel=0;
 let rafId=0,lastTick=0,time=0;
 const tau=Math.PI*2;

 const motes=Array.from({length:28},(_,i)=>{
  const s1=Math.sin(i*17.13)*43758.5453;
  const s2=Math.sin(i*91.7)*24634.6345;
  const s3=Math.sin(i*43.21)*19283.1234;
  return {
   x:s1-Math.floor(s1),
   y:s2-Math.floor(s2),
   depth:.35+(s3-Math.floor(s3))*.95,
   size:.9+(i%3)*.55,
   tint:i%5===0?'200,181,134':i%4===0?'120,185,245':'194,218,186'
  };
 });

 function resize() {
  width=Math.max(1,window.innerWidth);
  height=Math.max(1,window.innerHeight);
  dpr=Math.min(devicePixelRatio||1,1.25);
  canvas.width=Math.round(width*dpr);
  canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  draw(0,true);
 }

 function drawOrb(cx,cy,r,rgb,alpha) {
  const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
  g.addColorStop(0,`rgba(${rgb},${alpha})`);
  g.addColorStop(.55,`rgba(${rgb},${alpha*.38})`);
  g.addColorStop(1,`rgba(${rgb},0)`);
  ctx.fillStyle=g;
  ctx.fillRect(cx-r,cy-r,r*2,r*2);
 }

 function draw(dt,force=false) {
  const smooth=1-Math.exp(-dt/.18);
  mouseX+=(targetX-mouseX)*smooth;
  mouseY+=(targetY-mouseY)*smooth;
  engaged+=(targetEngaged-engaged)*smooth;
  scrollVel*=Math.exp(-dt/.22);
  if(!reduced)time+=dt;

  ctx.clearRect(0,0,width,height);
  const maxScroll=Math.max(1,document.documentElement.scrollHeight-height);
  const sp=Math.min(1,Math.max(0,scrollY/maxScroll));

  // 1. Deep volumetric studio color washes shifting gently with scroll & time.
  const orbR=Math.max(width,height)*.58;
  drawOrb(
   width*(.78+Math.sin(time*.22)*.06),
   height*(.26-sp*.18+Math.cos(time*.18)*.05),
   orbR,'38,116,196',.075
  );
  drawOrb(
   width*(.20+Math.cos(time*.19)*.07),
   height*(.68-sp*.12+Math.sin(time*.24)*.06),
   orbR*.95,'166,204,116',.052
  );
  drawOrb(
   width*(.55+Math.sin(time*.15+2)*.10),
   height*(.88-sp*.42),
   orbR*.85,'200,181,134',.055+sp*.03
  );

  // 2. Subtle cursor-following studio light pool.
  if(!reduced&&engaged>.02) {
   drawOrb(mouseX*width,mouseY*height,Math.min(width,height)*.36,'214,226,204',.048*engaged);
  }

  // 3. Architectural parallax micro-dot grid (softly brightens near cursor).
  const step=width<640?52:60;
  const offsetY=-((scrollY*.22)%step);
  const mx=mouseX*width,my=mouseY*height;
  const glowR=210,glowRSq=glowR*glowR;
  for(let y=offsetY;y<height+step;y+=step) {
   for(let x=step*.5;x<width;x+=step) {
    let alpha=.085,rad=1.0;
    if(!reduced&&engaged>.02) {
     const dx=x-mx,dy=y-my,d2=dx*dx+dy*dy;
     if(d2<glowRSq) {
      const f=(1-d2/glowRSq)*engaged;
      alpha+=f*.28;
      rad+=f*1.05;
     }
    }
    ctx.fillStyle=`rgba(218,224,218,${alpha})`;
    ctx.fillRect(x-rad*.5,y-rad*.5,rad,rad);
   }
  }

  // 4. Floating depth-parallax ambient motes.
  for(const m of motes) {
   const px=((m.x*width+Math.sin(time*.28*m.depth+m.y*6)*18)+width)%width;
   const py=((m.y*height-scrollY*.16*m.depth-time*7*m.depth)%height+height)%height;
   const pulse=.45+.55*Math.sin(time*1.3+m.x*10);
   const alpha=(.12+.22*pulse)*Math.min(1,m.depth);
   ctx.beginPath();
   ctx.arc(px,py,m.size*(.7+m.depth*.4),0,tau);
   ctx.fillStyle=`rgba(${m.tint},${alpha})`;
   ctx.fill();
  }
 }

 function stop() {
  if(rafId){cancelAnimationFrame(rafId);rafId=0;}
  lastTick=0;
 }
 function tick(now) {
  rafId=0;
  if(document.hidden||reduced||document.body.classList.contains('modal-open')){lastTick=0;return;}
  const dt=lastTick?Math.min(.05,(now-lastTick)/1000):.016;
  lastTick=now;
  draw(dt);
  rafId=requestAnimationFrame(tick);
 }
 function update() {
  if(document.hidden||reduced||document.body.classList.contains('modal-open')){stop();return;}
  if(!rafId){lastTick=0;rafId=requestAnimationFrame(tick);}
 }

 const fine=matchMedia('(hover: hover) and (pointer: fine)');
 window.addEventListener('pointermove',e=>{
  if(!fine.matches||e.pointerType==='touch'||reduced)return;
  targetX=e.clientX/Math.max(1,width);
  targetY=e.clientY/Math.max(1,height);
  targetEngaged=1;
 },{passive:true});
 document.addEventListener('pointerleave',()=>{targetEngaged=0;});
 window.addEventListener('scroll',()=>{
  const cur=window.scrollY;
  scrollVel=Math.max(-2,Math.min(2,(cur-lastScrollY)/24));
  lastScrollY=scrollY=cur;
  if(reduced)draw(0,true);
 },{passive:true});
 window.addEventListener('resize',resize,{passive:true});
 document.addEventListener('visibilitychange',update);
 const modalObserver=new MutationObserver(update);
 modalObserver.observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pagehide',stop);
 window.addEventListener('pageshow',e=>{if(e.persisted)update();});

 resize();
 return {
  setReduced(value){reduced=value;if(value){stop();engaged=targetEngaged=0;draw(0,true);}else update();},
  start(){update();},
  stop
 };
}

// Interactive 3D projected scene behind the portrait:
// 1. Deforming 3D topographic terrain with routed telemetry streams
// 2. Lambert-shaded 3D geodesic polyhedron + warm gold inner octahedron
// 3. Depth-sorted 3D ambient spatial nodes & interactive click shockwaves
// Pure Canvas 3D math with zero external runtime requests; stays below the unchanged portrait.
function createNetworkField(canvas) {
 const ctx = canvas.getContext('2d', {alpha:true});
 if (!ctx) return null;
 let width=1,height=1,columns=30,rows=11,reveal=1,scroll=0,reduced=false,lastPhase=0;
 let targetX=.62,targetY=.45,pointerX=.62,pointerY=.45,engaged=0,targetEngaged=0;
 let velocity=0,targetVelocity=0;
 let portraitFocus=0,targetPortraitFocus=0;
 let spinBoostX=0,spinBoostY=0,spinAngleX=0,spinAngleY=0;
 let lastDraw=0,slowFrames=0,lowPower=(navigator.hardwareConcurrency || 8)<=4;
 let points=[];
 const pulses=[];
 const tau=Math.PI*2;

 // Generate unit icosahedron (12 vertices, 20 triangular faces, 30 unique edges).
 const phi=(1+Math.sqrt(5))/2;
 const icoVerts=[
  [-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],
  [0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],
  [phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]
 ].map(([x,y,z])=>{const l=Math.hypot(x,y,z);return [x/l,y/l,z/l];});
 const icoFaces=[
  [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
  [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
  [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
  [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
 ];
 const icoEdgeSet=new Set();
 const icoEdges=[];
 for(const [a,b,c] of icoFaces) {
  for(const [u,v] of [[a,b],[b,c],[c,a]]) {
   const key=u<v?`${u}-${v}`:`${v}-${u}`;
   if(!icoEdgeSet.has(key)){icoEdgeSet.add(key);icoEdges.push([u,v]);}
  }
 }
 // Inner nested octahedron core (warm gold accent).
 const octVerts=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
 const octEdges=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[4,3],[3,5],[5,2]];

 // Deterministic 3D spatial depth particles (no Math.random flicker on reload).
 const starCount=34;
 const stars=Array.from({length:starCount},(_,i)=>{
  const s1=Math.sin(i*12.9898)*43758.5453;
  const s2=Math.sin(i*78.233)*24634.6345;
  const s3=Math.sin(i*39.425)*19283.1234;
  return {
   x:((s1-Math.floor(s1))-.5)*2.1,
   y:((s2-Math.floor(s2))-.5)*1.6,
   z:((s3-Math.floor(s3))-.5)*2.0,
   size:.9+(i%3)*.55,
   gold:i%5===0
  };
 });

 function rot3D(x,y,z,ax,ay,az=0) {
  const cy=Math.cos(ay),sy=Math.sin(ay);
  let x1=x*cy+z*sy,z1=-x*sy+z*cy;
  const cx=Math.cos(ax),sx=Math.sin(ax);
  let y2=y*cx-z1*sx,z2=y*sx+z1*cx;
  if(!az)return [x1,y2,z2];
  const cz=Math.cos(az),sz=Math.sin(az);
  return [x1*cz-y2*sz,x1*sz+y2*cz,z2];
 }

 function resize() {
  const rect=canvas.getBoundingClientRect();
  width=Math.max(1,rect.width);height=Math.max(1,rect.height);
  const compact=width<650 || matchMedia('(max-width:600px)').matches;
  const dpr=Math.min(devicePixelRatio || 1,compact || lowPower ? 1.5 : 2);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  columns=compact || lowPower ? 24 : 32;rows=compact || lowPower ? 8 : 11;
  draw(lastPhase,true);
 }

 function projectTerrain(u,v,phase,camYaw,camPitch) {
  const surge=Math.max(-1.25,Math.min(1.25,velocity));
  const bend=u*tau+phase*1.15+surge*.38;
  const ripple=Math.sin(u*9.5-phase*1.7+v*2.2)*height*.03;
  const twist=u*4.8+Math.sin(phase*.9)*.65+surge*.24;
  const expansion=1+scroll*.48+Math.abs(surge)*.06;
  let wx=(u-.5)*width*1.36*expansion;
  let wy=Math.sin(bend)*height*(.16+Math.abs(surge)*.025)+ripple+v*height*.24*Math.cos(twist);
  let wz=Math.cos(bend)*105+v*125*Math.sin(twist);

  // True 3D camera pitch & yaw driven by mouse + scroll.
  const [rx,ry,rz]=rot3D(wx,wy,wz,camPitch*.55+scroll*.26,camYaw*.75,-.24+Math.sin(phase*.8)*.09-scroll*.16);
  const fov=860;
  const perspective=fov/Math.max(180,fov-rz-scroll*180);
  let px=rx*perspective+width*.57;
  let py=ry*perspective+height*.52+scroll*height*.16;

  // Interactive pointer magnetic gravity.
  const dx=px-pointerX*width,dy=py-pointerY*height;
  const distSq=dx*dx+dy*dy;
  const radius=Math.min(width,height)*.42;
  const proximity=Math.exp(-distSq/(radius*radius))*engaged;
  px+=dx*proximity*.28;
  py+=dy*proximity*.28+Math.sin(u*11+phase*1.4)*proximity*18;

  // Interactive click shockwave ripples propagating in 3D space.
  let shock=0;
  for(let i=0;i<pulses.length;i++) {
   const p=pulses[i];
   const pdx=px-p.x*width,pdy=py-p.y*height;
   const dist=Math.hypot(pdx,pdy);
   const band=dist-p.radius;
   const wave=Math.exp(-(band*band)/(68*68))*p.strength;
   if(wave>.01&&dist>1) {
    px+=(pdx/dist)*wave*26;
    py+=(pdy/dist)*wave*26;
    shock=Math.max(shock,wave);
   }
  }
  return {x:px,y:height*.55+(py-height*.55)*reveal,z:rz,glow:Math.min(1,proximity*1.15+shock)};
 }

 function draw3DSculpture(phase,camYaw,camPitch) {
  const compact=width<650;
  const radius=Math.min(width,height)*(compact ? .19 : .22)*(1+scroll*.22+portraitFocus*.10);
  const cx=width*(compact ? .74 : .78)-camYaw*26;
  const cy=height*(compact ? .24 : .26)-camPitch*18-scroll*height*.18;
  const fov=720;

  const ax=phase*(.48+portraitFocus*.25)+spinAngleX+camPitch*.9;
  const ay=phase*(.68+portraitFocus*.35)+spinAngleY+camYaw*1.2;
  const az=Math.sin(phase*.35)*.22;

  // Transform icosahedron vertices in 3D.
  const verts=icoVerts.map(([vx,vy,vz])=>{
   const [rx,ry,rz]=rot3D(vx*radius,vy*radius,vz*radius,ax,ay,az);
   const s=fov/Math.max(200,fov-rz);
   return {x:rx,y:ry,z:rz,px:cx+rx*s,py:cy+ry*s,s};
  });

  // Sort triangular faces back-to-front (painter's algorithm) with Lambertian lighting.
  const light=[-0.42,-0.58,0.70];
  const sortedFaces=icoFaces.map(([i0,i1,i2])=>{
   const a=verts[i0],b=verts[i1],c=verts[i2];
   const ux=b.x-a.x,uy=b.y-a.y,uz=b.z-a.z;
   const vx=c.x-a.x,vy=c.y-a.y,vz=c.z-a.z;
   const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
   const len=Math.hypot(nx,ny,nz)||1;
   const ndotl=(nx*light[0]+ny*light[1]+nz*light[2])/len;
   return {a,b,c,z:(a.z+b.z+c.z)/3,facing:nz>0,shade:Math.max(0,ndotl)};
  }).sort((f1,f2)=>f1.z-f2.z);

  // Render subtle dark-glass lit faces.
  for(const f of sortedFaces) {
   if(!f.facing)continue;
   ctx.beginPath();
   ctx.moveTo(f.a.px,f.a.py);ctx.lineTo(f.b.px,f.b.py);ctx.lineTo(f.c.px,f.c.py);
   ctx.closePath();
   const fillAlpha=(.025+f.shade*.075)*reveal;
   ctx.fillStyle=`rgba(196,216,194,${fillAlpha})`;
   ctx.fill();
  }

  // Render outer wireframe edges with depth-based brightness.
  for(const [u,v] of icoEdges) {
   const a=verts[u],b=verts[v];
   const depth=((a.z+b.z)/(2*radius)+1)*.5;
   const alpha=(.12+depth*.36)*reveal;
   ctx.beginPath();ctx.moveTo(a.px,a.py);ctx.lineTo(b.px,b.py);
   ctx.strokeStyle=`rgba(202,220,196,${alpha})`;
   ctx.lineWidth=.7+depth*.65;
   ctx.stroke();
  }

  // Render counter-rotating warm gold 3D inner octahedron core.
  const coreRadius=radius*.52;
  const oVerts=octVerts.map(([vx,vy,vz])=>{
   const [rx,ry,rz]=rot3D(vx*coreRadius,vy*coreRadius,vz*coreRadius,-ax*1.35,-ay*1.25,az);
   const s=fov/Math.max(200,fov-rz);
   return {z:rz,px:cx+rx*s,py:cy+ry*s};
  });
  for(const [u,v] of octEdges) {
   const a=oVerts[u],b=oVerts[v];
   const depth=((a.z+b.z)/(2*coreRadius)+1)*.5;
   ctx.beginPath();ctx.moveTo(a.px,a.py);ctx.lineTo(b.px,b.py);
   ctx.strokeStyle=`rgba(208,188,136,${(.16+depth*.44)*reveal})`;
   ctx.lineWidth=.85+depth*.55;
   ctx.stroke();
  }

  // Crisp glowing front vertices.
  for(const v of verts) {
   const depth=(v.z/radius+1)*.5;
   if(depth<.45)continue;
   ctx.beginPath();ctx.arc(v.px,v.py,1.1+depth*1.4,0,tau);
   ctx.fillStyle=`rgba(218,232,202,${(.25+depth*.55)*reveal})`;
   ctx.fill();
  }
 }

 function draw3DStars(phase,camYaw,camPitch) {
  const fov=680;
  for(const st of stars) {
   const [rx,ry,rz]=rot3D(st.x*width*.46,st.y*height*.44,st.z*260,camPitch*.5,camYaw*.7+phase*.12,0);
   const zDepth=rz+260-scroll*140;
   const s=fov/Math.max(160,fov-zDepth);
   const px=width*.58+rx*s;
   const py=height*.48+ry*s;
   if(px<0||px>width||py<0||py>height)continue;
   const alpha=Math.max(.06,Math.min(.55,(zDepth+240)/760))*reveal;
   ctx.beginPath();ctx.arc(px,py,st.size*s,0,tau);
   ctx.fillStyle=st.gold?`rgba(208,188,136,${alpha})`:`rgba(196,214,208,${alpha})`;
   ctx.fill();
  }
 }

 function path(nodes,alpha,color='159,180,176',lineWidth=.8) {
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
  if(!force && delta>28 && delta<100)slowFrames++;
  if(slowFrames>120)lowPower=true;
  const dt=Math.min(delta,48);
  const smoothing=1-Math.exp(-dt/130);
  pointerX+=(targetX-pointerX)*smoothing;pointerY+=(targetY-pointerY)*smoothing;
  engaged+=(targetEngaged-engaged)*smoothing;
  portraitFocus+=(targetPortraitFocus-portraitFocus)*smoothing;
  velocity+=(targetVelocity-velocity)*(1-Math.exp(-dt/140));
  targetVelocity*=Math.exp(-dt/180);
  if(Math.abs(targetVelocity)<.002)targetVelocity=0;

  // Integrate spin impulse from clicks/interactions smoothly.
  spinAngleX+=spinBoostX*(dt/1000);
  spinAngleY+=spinBoostY*(dt/1000);
  spinBoostX*=Math.exp(-dt/680);
  spinBoostY*=Math.exp(-dt/680);

  for(let i=pulses.length-1;i>=0;i--) {
   pulses[i].radius+=dt*.55;
   pulses[i].strength*=Math.exp(-dt/520);
   if(pulses[i].strength<.02)pulses.splice(i,1);
  }

  lastDraw=now;lastPhase=phase;
  ctx.clearRect(0,0,width,height);

  const camYaw=(pointerX-.55)*engaged*.55;
  const camPitch=(pointerY-.48)*engaged*.42;

  // Layer 1: Distant 3D spatial depth nodes.
  draw3DStars(phase,camYaw,camPitch);

  // Layer 2: Floating Lambert-shaded 3D geodesic polyhedron + gold core.
  draw3DSculpture(phase,camYaw,camPitch);

  // Layer 3: Foreground 3D deforming topographic terrain.
  points=Array.from({length:rows+1},(_,r)=>Array.from({length:columns+1},(_,c)=>projectTerrain(c/columns,(r/rows-.5)*2,phase,camYaw,camPitch)));
  const extent=Math.max(2,Math.ceil((columns+1)*reveal));

  for(let r=0;r<=rows;r++) {
   const line=points[r].slice(0,extent);
   const edge=r===0 || r===rows || r===Math.floor(rows/2);
   path(line,edge ? .56 : .18+r/rows*.14,edge ? '196,214,193' : '156,180,178',edge ? 1.15 : .75);
  }
  for(let c=0;c<Math.min(extent,columns+1);c++)path(points.map(row=>row[c]),.13+(c/columns)*.14);

  if(!reduced && reveal>.5 && (engaged>.04 || pulses.length)) {
   for(let r=0;r<=rows;r++) {
    for(let c=0;c<Math.min(extent,columns+1);c++) {
     const pt=points[r][c];
     if(pt.glow<.22)continue;
     ctx.beginPath();ctx.arc(pt.x,pt.y,1.3+pt.glow*2.2,0,tau);
     ctx.fillStyle=`rgba(210,226,186,${pt.glow*.72*reveal})`;ctx.fill();
    }
   }
  }

  // Three routed telemetry signals racing across the 3D terrain.
  const boost=Math.min(1,Math.abs(velocity)*.65+engaged*.3);
  const routes=[
   {ratio:.26,offset:.00,speed:1.0,accent:'208,226,184',line:'192,212,174',dot:'#d4e6bc'},
   {ratio:.54,offset:.37,speed:1.25,accent:'212,192,140',line:'188,174,136',dot:'#d8c48e'},
   {ratio:.78,offset:.68,speed:.85,accent:'182,214,208',line:'160,192,188',dot:'#bde0da'}
  ];
  for(let ri=0;ri<routes.length;ri++) {
   const cfg=routes[ri];
   const route=Array.from({length:columns+1},(_,c)=>{
    const row=Math.min(rows,Math.max(0,Math.round(rows*cfg.ratio)+Math.floor(c/7)%2));
    return points[row][c];
   });
   path(route,.22,cfg.line,1.05);
   if(reduced || reveal<.65)continue;
   const position=((phase/tau*2.4*cfg.speed+cfg.offset)%1)*(route.length-1);
   const trailSegments=9+Math.round(boost*4);
   for(let segment=0;segment<trailSegments;segment++) {
    const end=position-segment*.16,start=end-.19;
    if(start<0)continue;
    path([routePoint(route,start),routePoint(route,end)],(.88+boost*.1)*(1-segment/trailSegments),cfg.accent,2.0);
   }
   const head=routePoint(route,position);
   ctx.beginPath();ctx.arc(head.x,head.y,2.8,0,tau);ctx.fillStyle=cfg.dot;ctx.fill();
   const arrival=position%1;
   if(arrival<.38){ctx.beginPath();ctx.arc(head.x,head.y,3.5+arrival*24,0,tau);ctx.strokeStyle=`rgba(${cfg.accent},${(.38-arrival)*1.1})`;ctx.lineWidth=.95;ctx.stroke();}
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
  setPortraitHover(active){targetPortraitFocus=active&&!reduced?1:0;if(active&&!reduced){spinBoostY+=1.1;spinBoostX+=.45;}},
  pulse(x,y){if(!reduced){pulses.push({x,y,radius:6,strength:1});if(pulses.length>4)pulses.shift();spinBoostY+=2.8;spinBoostX+=1.4;}},
  setReduced(value){reduced=value;if(value){engaged=targetEngaged=0;portraitFocus=targetPortraitFocus=0;scroll=0;velocity=targetVelocity=0;spinBoostX=spinBoostY=0;pulses.length=0;reveal=1;}},
  destroy(){observer.disconnect();ctx.clearRect(0,0,width,height);}
 };
}

const motionAnimate = window.Motion.animate;
const { inView, stagger } = window.Motion;
// Framer Motion (Motion 14.14.0) springs & weighted curves for tactile 3D choreography.
const ease = [.16, 1, .3, 1];
const wipeEase = [.76, 0, .24, 1];
const springSnappy = {type:'spring', stiffness:360, damping:28, mass:.72};
const springSoft = {type:'spring', stiffness:230, damping:24, mass:.85};
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => preference.matches;
const running = new Set();
let heroFieldRef = null;

// Track finite animations so a live accessibility change can finish them immediately.
function animate(...args) {
 const animation = motionAnimate(...args);
 running.add(animation);
 animation.then(() => running.delete(animation));
 return animation;
}
function syncReducedClass() {
 document.documentElement.classList.toggle('reduced-motion', reduced());
}
syncReducedClass();
preference.addEventListener('change', () => {
 syncReducedClass();
 if (reduced()) {
  for (const animation of running) animation.complete();
  running.clear();
  document.querySelectorAll('.section-line').forEach(line => {line.style.transform = 'scaleX(1)';});
  document.querySelectorAll('.reveal,.social-link,.certificate-preview,.project-filters button,.award-heading,.icon-heading .icon').forEach(el => {
   el.style.opacity = '';
   el.style.transform = '';
   el.style.clipPath = '';
  });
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

 // Split hero display name into interactive per-character spans (preserving exact words & spaces).
 const heroTitle = document.querySelector('#hero-title');
 if (heroTitle && !heroTitle.dataset.split) {
  heroTitle.dataset.split = 'true';
  heroTitle.querySelectorAll(':scope > span').forEach(line => {
   line.classList.add('hero-line');
   const text = line.textContent;
   const frag = document.createDocumentFragment();
   for (const ch of text) {
    if (ch === ' ') {
     const sp = document.createElement('span');
     sp.className = 'hero-space';
     sp.textContent = '\u00A0';
     frag.append(sp);
    } else {
     const span = document.createElement('span');
     span.className = 'hero-char';
     span.textContent = ch;
     frag.append(span);
    }
   }
   line.textContent = '';
   line.append(frag);
  });
 }
}

function openDialogMotion(dialog, isMenu = false) {
 if (reduced()) return;
 if (isMenu) {
  animate(dialog, {clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)'], y:[22,0], rotateX:[7,0], opacity:[.5,1]}, {duration:.38, ease:wipeEase}).then(() => {dialog.style.clipPath = ''; dialog.style.transform = '';});
  animate('#menu-dialog nav a', {opacity:[0,1], y:[22,0]}, {duration:.48, delay:stagger(.03, {startDelay:.07}), ease});
 } else {
  animate(dialog, {opacity:[0,1], y:[32,0], scale:[.94,1], rotateX:[8,0]}, springSoft).then(() => {dialog.style.transform = '';});
  const detailItems = dialog.querySelectorAll('#project-detail > *');
  if (detailItems.length) {
   animate(detailItems, {opacity:[0,1], y:[16,0]}, {duration:.44, delay:stagger(.04, {startDelay:.06}), ease});
  }
 }
}

const sectionPlayers = new Map();

function triggerSectionEntrance(sectionOrId) {
 const section = typeof sectionOrId === 'string' ? document.querySelector(sectionOrId) : sectionOrId;
 if (!section || reduced()) return;
 const entry = sectionPlayers.get(section);
 if (entry) entry.replay();
}

function setupReveals() {
 // Distinct, re-triggerable Framer Motion entrance choreography for every section.
 const sections = [
  ...document.querySelectorAll('main > section[id]:not(#home)'),
  ...document.querySelectorAll('.journey > section[id]')
 ];

 // Add animated architectural top hairline to top-level sections.
 document.querySelectorAll('main > .section').forEach(section => {
  if (!section.querySelector('.section-line')) {
   const line = document.createElement('span');
   line.className = 'section-line';
   line.setAttribute('aria-hidden', 'true');
   if (!reduced()) line.style.transform = 'scaleX(0)';
   section.prepend(line);
  }
 });

 const clearInline = els => els.forEach(el => {
  if (!el) return;
  el.style.opacity = '';
  el.style.transform = '';
  el.style.clipPath = '';
 });

 const prepHidden = els => {
  if (reduced()) return;
  els.forEach(el => {if (el) el.style.opacity = '0';});
 };

 sections.forEach(section => {
  const id = section.id;
  const line = section.querySelector(':scope > .section-line') || (id === 'education' ? section.closest('.journey')?.querySelector(':scope > .section-line') : null);
  const heading = section.querySelector('h2.reveal');
  const headingIcon = heading?.querySelector('.icon') || section.querySelector('.award-heading .icon');

  const getTargets = () => {
   if (id === 'projects') return [heading, ...section.querySelectorAll('.project-filters button'), ...section.querySelectorAll('.project-spread:not([hidden])')];
   if (id === 'about') return [heading, ...section.querySelectorAll('.about-text p')];
   if (id === 'education' || id === 'organizations') return [heading, ...section.querySelectorAll('.timeline-item')];
   if (id === 'achievements') return [section.querySelector('.award-heading'), section.querySelector('.award-result'), ...section.querySelectorAll('.award-story > *')];
   if (id === 'certificates') return [heading, ...section.querySelectorAll('.certificate-preview')];
   if (id === 'contact') return [heading, ...section.querySelectorAll('.social-link')];
   return [...section.querySelectorAll('.reveal')];
  };

  let armed = true, lastPlayedAt = 0;

  function play() {
   if (reduced()) {
    if (line) line.style.transform = 'scaleX(1)';
    clearInline(getTargets());
    return;
   }
   armed = false;
   lastPlayedAt = performance.now();

   if (line) {
    animate(line, {scaleX:[0,1], opacity:[.2,1,.75]}, {duration:.85, ease:wipeEase});
   }
   if (headingIcon) {
    animate(headingIcon, {scale:[.45,1.16,1], rotate:[-22,4,0], opacity:[0,1]}, {type:'spring', stiffness:340, damping:18, mass:.7, delay:.06}).then(() => {headingIcon.style.transform = ''; headingIcon.style.opacity = '';});
   }

   if (id === 'projects') {
    if (heading) animate(heading, {opacity:[0,1], y:[48,0], rotateX:[26,0], clipPath:['inset(0 0 100% 0)','inset(0 0 -12% 0)']}, {duration:.72, ease}).then(() => clearInline([heading]));
    const filters = [...section.querySelectorAll('.project-filters:not([hidden]) button')];
    if (filters.length) animate(filters, {opacity:[0,1], x:[-18,0], y:[14,0]}, {duration:.54, delay:stagger(.055, {startDelay:.10}), ease}).then(() => clearInline(filters));
    const rows = [...section.querySelectorAll('.project-spread:not([hidden])')];
    if (rows.length) animate(rows, {opacity:[0,1], y:[52,0], x:[-16,0], rotateX:[16,0]}, {...springSoft, delay:stagger(.085, {startDelay:.12})}).then(() => clearInline(rows));
    return;
   }

   if (id === 'about') {
    if (heading) animate(heading, {opacity:[0,1], x:[-40,0], y:[18,0], clipPath:['inset(0 100% 0 0)','inset(0 -8% 0 0)']}, {duration:.72, ease}).then(() => clearInline([heading]));
    const paras = [...section.querySelectorAll('.about-text p')];
    if (paras.length) animate(paras, {opacity:[0,1], y:[44,0], rotateX:[10,0]}, {duration:.72, delay:stagger(.11, {startDelay:.10}), ease}).then(() => clearInline(paras));
    return;
   }

   if (id === 'education' || id === 'organizations') {
    if (heading) animate(heading, {opacity:[0,1], x:[-36,0], y:[16,0]}, {duration:.68, ease}).then(() => clearInline([heading]));
    const cards = [...section.querySelectorAll('.timeline-item')];
    if (cards.length) animate(cards, {opacity:[0,1], y:[56,0], rotateX:[20,0], scale:[.95,1]}, {...springSoft, delay:stagger(.11, {startDelay:.10})}).then(() => clearInline(cards));
    return;
   }

   if (id === 'achievements') {
    const badge = section.querySelector('.award-heading');
    const result = section.querySelector('.award-result');
    const storyItems = [...section.querySelectorAll('.award-story > *')];
    if (badge) animate(badge, {opacity:[0,1], y:[24,0]}, {duration:.55, ease}).then(() => clearInline([badge]));
    if (result) animate(result, {opacity:[0,1], y:[68,0], scale:[.84,1], rotateX:[22,0], clipPath:['inset(0 0 100% 0)','inset(0 0 -10% 0)']}, {duration:.82, delay:.06, ease}).then(() => clearInline([result]));
    if (storyItems.length) animate(storyItems, {opacity:[0,1], x:[40,0], y:[16,0]}, {duration:.64, delay:stagger(.07, {startDelay:.08}), ease}).then(() => clearInline(storyItems));
    return;
   }

   if (id === 'certificates') {
    if (heading) animate(heading, {opacity:[0,1], x:[-34,0], y:[18,0]}, {duration:.68, ease}).then(() => clearInline([heading]));
    const cards = [...section.querySelectorAll('.certificate-preview')];
    if (cards.length) animate(cards, {opacity:[0,1], y:[62,0], rotateX:[18,0], scale:[.92,1], clipPath:['inset(18% 0 0 0)','inset(0% 0 0 0)']}, {duration:.84, delay:stagger(.10, {startDelay:.10}), ease:wipeEase}).then(() => clearInline(cards));
    return;
   }

   if (id === 'contact') {
    if (heading) animate(heading, {opacity:[0,1], x:[-36,0], y:[18,0]}, {duration:.68, ease}).then(() => clearInline([heading]));
    const links = [...section.querySelectorAll('.social-link')];
    if (links.length) animate(links, {opacity:[0,1], x:[36,0], y:[24,0]}, {...springSnappy, delay:stagger(.075, {startDelay:.10})}).then(() => clearInline(links));
   }
  }

  function resetForReentry() {
   if (reduced()) return;
   armed = true;
   if (line) line.style.transform = 'scaleX(0)';
   prepHidden(getTargets());
  }

  // Prime offscreen sections before first scroll so every arrival visibly animates in.
  const rect = section.getBoundingClientRect();
  const initiallyVisible = rect.top < window.innerHeight * .92 && rect.bottom > 0;
  if (!initiallyVisible) prepHidden(getTargets());

  const enterObserver = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (entry.isIntersecting && armed) play();
   }
  }, {threshold:.08, rootMargin:'0px 0px -6% 0px'});
  enterObserver.observe(section);

  const exitObserver = new IntersectionObserver(entries => {
   for (const entry of entries) {
    if (!entry.isIntersecting && !armed) resetForReentry();
   }
  }, {threshold:0});
  exitObserver.observe(section);

  sectionPlayers.set(section, {
   replay() {
    if (performance.now() - lastPlayedAt < 750) return;
    resetForReentry();
    requestAnimationFrame(() => play());
   }
  });

  if (initiallyVisible && !reduced()) play();
 });
}

function entrance() {
 if (reduced()) return;
 animate('.site-header', {opacity:[0,1], y:[-10,0]}, {duration:.58, ease});
 const chars = document.querySelectorAll('.hero-char');
 if (chars.length) {
  animate(chars, {opacity:[0,1], y:[48,0], rotateX:[44,0]}, {duration:.78, delay:stagger(.028, {startDelay:.10}), ease}).then(() => {
   chars.forEach(c => {c.style.transform = '';});
  });
 } else {
  animate('.hero h1 span', {opacity:[0,1], y:[38,0], rotateX:[18,0], clipPath:['inset(0 0 100% 0)','inset(0 0 -14% 0)']}, {duration:.88, delay:stagger(.11, {startDelay:.12}), ease}).then(() => {
   document.querySelectorAll('.hero h1 span').forEach(span => {span.style.clipPath = ''; span.style.transform = '';});
  });
 }
 animate('.hero .arrow-link', {opacity:[0,1], y:[18,0]}, {duration:.64, delay:.45, ease});
 animate('.hero-portrait', {opacity:[0,1], y:[36,0], scale:[1.06,1]}, {duration:.96, delay:.10, ease});
}

function setupInteractions() {
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 // Move content inside a stable hit area with Framer Motion spring physics.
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
   current = motionAnimate(label, {transform:`translateX(${hovered || focused ? 8 : 0}px)`}, springSnappy);
  };
  control.addEventListener('pointerenter', event => {if (fine.matches && event.pointerType !== 'touch') {hovered = true; update();}});
  control.addEventListener('pointerleave', () => {hovered = false; update();});
  control.addEventListener('focus', () => {focused = true; update();});
  control.addEventListener('blur', () => {focused = false; update();});
  preference.addEventListener('change', () => {if (reduced()) {hovered = focused = false; update();}});
 });

 // Subtle magnetic pull on key focal controls for fine-pointer desktop interaction.
 document.querySelectorAll('.brand,.menu-button,.hero .arrow-link,.award-story .arrow-link').forEach(control => {
  let magnet;
  const move = event => {
   if (reduced() || !fine.matches || event.pointerType === 'touch' || document.body.classList.contains('modal-open')) return;
   const rect = control.getBoundingClientRect();
   const dx = Math.max(-5.5, Math.min(5.5, ((event.clientX - rect.left) / rect.width - .5) * 11));
   const dy = Math.max(-4, Math.min(4, ((event.clientY - rect.top) / rect.height - .5) * 8));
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

 // Cursor-tracking radial spotlight on interactive rows, cards, and 3D surfaces.
 document.querySelectorAll('.project-link,.social-link,.award-story,.certificate-preview,.timeline-item').forEach(surface => {
  surface.addEventListener('pointermove', event => {
   if (reduced() || !fine.matches || event.pointerType === 'touch') return;
   const rect = surface.getBoundingClientRect();
   const px = event.clientX - rect.left, py = event.clientY - rect.top;
   surface.style.setProperty('--mx', `${px}px`);
   surface.style.setProperty('--my', `${py}px`);
   surface.style.setProperty('--gx', `${((px / rect.width) * 100).toFixed(1)}%`);
   surface.style.setProperty('--gy', `${((py / rect.height) * 100).toFixed(1)}%`);
  });
 });

 // Tactile Framer Motion spring 3D tilt on certificate card, award showcase, and timeline entries.
 function bind3DTilt(trigger, target, maxDeg = 7, lift = -4) {
  if (!trigger || !target) return;
  let tilt;
  const move = event => {
   if (reduced() || !fine.matches || event.pointerType === 'touch' || document.body.classList.contains('modal-open')) return;
   const rect = trigger.getBoundingClientRect();
   const rx = (((event.clientY - rect.top) / rect.height) - .5) * -(maxDeg * 2);
   const ry = (((event.clientX - rect.left) / rect.width) - .5) * (maxDeg * 2);
   tilt?.stop();
   tilt = motionAnimate(target, {transform:`perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(${lift}px)`}, {type:'spring', stiffness:240, damping:22, mass:.55});
  };
  const reset = () => {
   tilt?.stop();
   if (reduced()) {tilt?.cancel(); tilt = undefined; target.style.transform = ''; return;}
   tilt = motionAnimate(target, {transform:'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)'}, {type:'spring', stiffness:200, damping:24, mass:.65});
  };
  trigger.addEventListener('pointermove', move);
  trigger.addEventListener('pointerleave', reset);
  preference.addEventListener('change', () => {if (reduced()) {tilt?.cancel(); tilt = undefined; target.style.transform = '';}});
 }
 document.querySelectorAll('.certificate-preview').forEach(card => bind3DTilt(card, card.querySelector('.certificate-frame'), 8, -6));
 document.querySelectorAll('.timeline-item').forEach(item => bind3DTilt(item, item, 3.2, -2));
 bind3DTilt(document.querySelector('#achievements .award-layout'), document.querySelector('.award-story'), 4, -2);

 // Interactive magnetic wave on hero display name (hover sweep + click ripple).
 const heroTitle = document.querySelector('#hero-title');
 const heroChars = [...document.querySelectorAll('.hero-char')];
 if (heroTitle && heroChars.length) {
  let waveRaf = 0, lastX = 0, lastY = 0;
  const applyWave = () => {
   waveRaf = 0;
   if (reduced() || !fine.matches) return;
   for (const ch of heroChars) {
    const r = ch.getBoundingClientRect();
    const cx = r.left + r.width * .5, cy = r.top + r.height * .5;
    const dist = Math.hypot(lastX - cx, lastY - cy);
    const radius = 150;
    const f = Math.max(0, 1 - dist / radius);
    const lift = -(f * f * 13);
    const sc = 1 + f * f * .11;
    const rot = ((lastX - cx) / radius) * f * 6;
    ch.style.transform = f > .01 ? `translate3d(0px, ${lift.toFixed(2)}px, 0px) scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)` : '';
    ch.classList.toggle('is-lit', f > .42);
   }
  };
  const resetName = () => {
   cancelAnimationFrame(waveRaf); waveRaf = 0;
   heroChars.forEach(ch => {ch.style.transform = ''; ch.classList.remove('is-lit');});
  };
  heroTitle.addEventListener('pointermove', e => {
   if (reduced() || !fine.matches || e.pointerType === 'touch') return;
   lastX = e.clientX; lastY = e.clientY;
   if (!waveRaf) waveRaf = requestAnimationFrame(applyWave);
  });
  heroTitle.addEventListener('pointerleave', resetName);
  heroTitle.addEventListener('click', () => {
   if (reduced()) return;
   animate(heroChars, {y:[0,-14,0], scale:[1,1.08,1]}, {duration:.52, delay:stagger(.022), ease}).then(() => {
    heroChars.forEach(c => {c.style.transform = '';});
   });
  });
  preference.addEventListener('change', () => {if (reduced()) resetName();});
 }

 // Interactive photo hover choreography: volumetric rim aura, 3D portrait zoom, directional light & click pulse.
 const portraitHit = document.querySelector('.portrait-position');
 const portraitImg = document.querySelector('.hero-portrait');
 const portraitAura = document.querySelector('.portrait-aura');
 if (portraitHit && portraitImg) {
  let imgAnim;
  const enterPortrait = () => {
   if (reduced() || !fine.matches) return;
   portraitHit.classList.add('is-hovered');
   heroFieldRef?.setPortraitHover(true);
   imgAnim?.stop();
   imgAnim = motionAnimate(portraitImg, {scale:1.05, y:-8}, {type:'spring', stiffness:240, damping:20, mass:.7});
  };
  const movePortrait = e => {
   if (reduced() || !fine.matches || e.pointerType === 'touch') return;
   const r = portraitHit.getBoundingClientRect();
   const nx = (e.clientX - r.left) / r.width - .5;
   const ny = (e.clientY - r.top) / r.height - .5;
   portraitAura?.style.setProperty('--px', `${(50 + nx * 56).toFixed(1)}%`);
   portraitAura?.style.setProperty('--py', `${(48 + ny * 48).toFixed(1)}%`);
   const sx = (-nx * 24).toFixed(1), sy = (14 - ny * 16).toFixed(1);
   portraitImg.style.filter = `drop-shadow(${sx}px ${sy}px 30px rgba(38,144,255,.32)) drop-shadow(${(-sx*.65).toFixed(1)}px 10px 24px rgba(196,236,54,.20))`;
  };
  const leavePortrait = () => {
   portraitHit.classList.remove('is-hovered');
   heroFieldRef?.setPortraitHover(false);
   portraitImg.style.filter = '';
   imgAnim?.stop();
   if (reduced()) {imgAnim?.cancel(); imgAnim = undefined; portraitImg.style.transform = ''; return;}
   imgAnim = motionAnimate(portraitImg, {scale:1, y:0}, {type:'spring', stiffness:210, damping:22, mass:.75});
  };
  portraitHit.addEventListener('pointerenter', e => {if (e.pointerType !== 'touch') enterPortrait();});
  portraitHit.addEventListener('pointermove', movePortrait);
  portraitHit.addEventListener('pointerleave', leavePortrait);
  portraitHit.addEventListener('pointerdown', e => {
   if (reduced()) return;
   const canvasEl = document.querySelector('.hero-field');
   if (canvasEl && heroFieldRef) {
    const cr = canvasEl.getBoundingClientRect();
    heroFieldRef.pulse((e.clientX - cr.left) / cr.width, (e.clientY - cr.top) / cr.height);
   }
   imgAnim?.stop();
   imgAnim = animate(portraitImg, {scale:[1.05,.99,1.06,1.045]}, {duration:.52, ease});
  });
  preference.addEventListener('change', () => {
   if (reduced()) {
    portraitHit.classList.remove('is-hovered');
    portraitImg.style.filter = '';
    imgAnim?.cancel(); imgAnim = undefined;
    portraitImg.style.transform = '';
   }
  });
 }

 // Top telemetry scroll-progress rail & frosted sticky header state.
 const siteHeader = document.querySelector('.site-header');
 const syncHeader = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 36);
 syncHeader();
 window.addEventListener('scroll', syncHeader, {passive:true});

 // Scroll-activated word-by-word reading highlight across About paragraphs.
 const aboutParagraphs = [...document.querySelectorAll('.about-text p')];
 const litWords = [];
 aboutParagraphs.forEach(p => {
  const words = p.textContent.trim().split(/\s+/);
  const frag = document.createDocumentFragment();
  words.forEach((word, index) => {
   const span = document.createElement('span');
   span.className = 'lit-word';
   span.textContent = word;
   if (reduced()) span.style.opacity = '1';
   litWords.push(span);
   frag.append(span);
   if (index < words.length - 1) frag.append(' ');
  });
  p.textContent = '';
  p.append(frag);
 });
 let stopReading = () => {};
 function configureReading() {
  stopReading(); stopReading = () => {};
  if (!litWords.length) return;
  if (reduced()) {
   litWords.forEach(w => {w.style.opacity = '1';});
   return;
  }
  const aboutTarget = document.querySelector('#about');
  if (!aboutTarget) return;
  const total = litWords.length;
  stopReading = window.Motion.scroll(progress => {
   const head = progress * (total + 8);
   for (let i = 0; i < total; i++) {
    const level = Math.max(.28, Math.min(1, (head - i) / 5));
    litWords[i].style.opacity = level.toFixed(2);
   }
  }, {target: aboutTarget, offset: ['start 82%', 'end 52%']});
 }
 configureReading();
 preference.addEventListener('change', configureReading);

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
 const organizationsSection = document.querySelector('#organizations');
 const organizationsHead = document.querySelector('#organizations .journey-head');
 const organizationsTimeline = document.querySelector('#organizations .timeline');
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
  for (const el of [frame, copy, portrait, projectsHead, projectFilters, projectList, aboutHead, aboutText, educationHead, educationTimeline, organizationsHead, organizationsTimeline, awardHeading, awardWord, awardStory, certificateHeading, certificateGallery, contactTop, contactBody, ...certImages]) {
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
   // Multi-layer 3D hero depth + Framer Motion spring 3D pointer tilt.
   bindScroll(frame, {y:[0,-108], scale:[1,.89], rotateX:[0,7]}, hero, ['start start','end start']);
   const copyScroll = motionAnimate(copy, {y:[0,-64], opacity:[1,.22]}, {ease:'linear'});
   const stopCopy = window.Motion.scroll(copyScroll, {target:hero, offset:['start start','end start']});
   stops.push(() => {stopCopy(); copyScroll.stop(); copy.style.transform = ''; copy.style.opacity = '1';});

   // Full-page counter-speed 3D parallax across every section.
   bindScroll(projectsHead, {y:[30,-26]}, projectsSection, ['start end','end start']);
   bindScroll(projectFilters, {y:[20,-16]}, projectsSection, ['start end','end start']);
   bindScroll(projectList, {y:[46,-28]}, projectsSection, ['start end','end start']);

   bindScroll(aboutHead, {y:[-32,44]}, aboutSection, ['start end','end start']);
   bindScroll(aboutText, {y:[44,-38]}, aboutSection, ['start end','end start']);

   bindScroll(educationHead, {y:[-22,28]}, educationSection, ['start end','end start']);
   bindScroll(educationTimeline, {y:[32,-26]}, educationSection, ['start end','end start']);

   bindScroll(organizationsHead, {y:[-26,34]}, organizationsSection, ['start end','end start']);
   bindScroll(organizationsTimeline, {y:[42,-30]}, organizationsSection, ['start end','end start']);

   bindScroll(awardHeading, {y:[22,-22]}, achievementsSection, ['start end','end start']);
   bindScroll(awardWord, {y:[54,-54], scale:[.90,1.08], rotateX:[12,-10]}, achievementsSection, ['start end','end start']);
   bindScroll(awardStory, {y:[-20,32]}, achievementsSection, ['start end','end start']);

   bindScroll(certificateHeading, {y:[-18,26]}, certificatesSection, ['start end','end start']);
   bindScroll(certificateGallery, {y:[54,-42]}, certificatesSection, ['start end','end start']);
   certImages.forEach(img => bindScroll(img, {scale:[1.10,1], y:[-14,14]}, certificatesSection, ['start end','end start']));

   bindScroll(contactTop, {y:[-22,24]}, contactSection, ['start end','end start']);
   bindScroll(contactBody, {y:[40,-18]}, contactSection, ['start end','end start']);

   let raf = 0, x = 0, y = 0, rx = 0, ry = 0, follow;
   const move = event => {
    if (event.pointerType === 'touch' || document.hidden || document.body.classList.contains('modal-open')) return;
    const rect = hero.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - .5;
    const ny = (event.clientY - rect.top) / rect.height - .5;
    x = Math.max(-14, Math.min(14, nx * 28));
    y = Math.max(-7, Math.min(7, ny * 14));
    ry = Math.max(-5.5, Math.min(5.5, nx * 10));
    rx = Math.max(-3.5, Math.min(3.5, -ny * 6.5));
    if (!raf) raf = requestAnimationFrame(() => {
     raf = 0; follow?.stop();
     // translate3d first preserves m41 === x while adding true 3D spatial tilt.
     follow = motionAnimate(portrait, {transform:`translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`}, {type:'spring', stiffness:115, damping:20, mass:.72});
    });
   };
   const reset = () => {
    cancelAnimationFrame(raf); raf = 0; follow?.stop();
    follow = motionAnimate(portrait, {transform:'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg)'}, {type:'spring', stiffness:140, damping:22, mass:.75});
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
 const ambientCanvas = document.querySelector('.ambient-canvas');
 const ambient = ambientCanvas ? createAmbientBackdrop(ambientCanvas) : null;
 if (ambient) {
  ambient.setReduced(reduced());
  preference.addEventListener('change', () => ambient.setReduced(reduced()));
 }

 const hero = document.querySelector('.hero'), canvas = hero.querySelector('.hero-field');
 const field = createNetworkField(canvas);
 heroFieldRef = field;
 if (!field) {canvas.hidden = true; return;}
 const fine = matchMedia('(hover: hover) and (pointer: fine)');
 const initialRect = hero.getBoundingClientRect();
 let rafId = 0, lastTick = 0, visible = initialRect.bottom > 0 && initialRect.top < window.innerHeight;
 let first = true, phase = 0, revealProgress = 1;
 let lastScrollY = window.scrollY, lastScrollTime = performance.now();

 function stopRendering() {
  if (rafId) {cancelAnimationFrame(rafId); rafId = 0;}
  lastTick = 0;
 }
 function tick(now) {
  rafId = 0;
  const play = visible && !document.hidden && !reduced() && !document.body.classList.contains('modal-open');
  if (!play) {lastTick = 0; return;}
  const dt = lastTick ? Math.min(0.05, (now - lastTick) / 1000) : 0.016;
  lastTick = now;
  phase += dt * 0.58;
  if (revealProgress < 1) {
   revealProgress = Math.min(1, revealProgress + dt / 1.15);
   field.setReveal(1 - Math.pow(1 - revealProgress, 3));
  }
  field.draw(phase);
  rafId = requestAnimationFrame(tick);
 }
 function update() {
  const play = visible && !document.hidden && !reduced() && !document.body.classList.contains('modal-open');
  hero.dataset.backgroundMotion = reduced() ? 'static' : play ? 'running' : 'paused';
  if (!play) {stopRendering(); return;}
  if (!rafId) {lastTick = 0; rafId = requestAnimationFrame(tick);}
 }
 function configure() {
  stopRendering(); field.setReduced(reduced());
  revealProgress = first && !reduced() ? 0.15 : 1;
  field.setReveal(revealProgress); field.draw(phase, true);
  first = false; update();
 }
 hero.addEventListener('pointermove', event => {
  if (!fine.matches || event.pointerType === 'touch' || reduced()) return;
  const rect = canvas.getBoundingClientRect();
  field.setPointer((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
 });
 hero.addEventListener('pointerdown', event => {
  if (reduced() || event.target.closest('a,button')) return;
  const rect = canvas.getBoundingClientRect();
  field.pulse((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
 });
 hero.addEventListener('pointerleave', () => field.resetPointer());
 window.addEventListener('scroll', () => {
  if (!visible || reduced()) {lastScrollY = window.scrollY; lastScrollTime = performance.now(); return;}
  const now = performance.now(), dt = Math.max(12, now - lastScrollTime);
  const delta = window.scrollY - lastScrollY;
  lastScrollY = window.scrollY; lastScrollTime = now;
  field.setVelocity(delta / dt * .95);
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
 requestAnimationFrame(()=>{
  target.scrollIntoView({behavior:reduced()?'instant':'smooth'});
  target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
  setTimeout(()=>triggerSectionEntrance(target),220);
 });
}));
$$('.desktop-nav a, .hero .arrow-link').forEach(a=>a.addEventListener('click',()=>{
 const target=$(a.hash);
 if(target)setTimeout(()=>triggerSectionEntrance(target),220);
}));

$('#project-list').innerHTML=projects.map((p,i)=>{
 const trigger=p.url
  ? `<a class="project-link" href="${escapeHTML(p.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHTML(p.title)}</span><span class="project-category">${icon(projectIcons[p.id])}${escapeHTML(p.label)}</span>${icon('arrow-up-right','project-arrow')}<span class="sr-only"> (opens in a new tab)</span></a>`
  : `<button class="project-link" data-project="${i}" aria-haspopup="dialog"><span>${escapeHTML(p.title)}</span><span class="project-category">${icon(projectIcons[p.id])}${escapeHTML(p.label)}</span>${icon('arrow-up-right','project-arrow')}</button>`;
 const summary=p.url?`<div class="project-summary"><p>${escapeHTML(p.description)}</p></div>`:'';
 return `<article class="project-spread reveal" data-category="${p.category}"><h3 class="project-copy">${trigger}</h3>${summary}</article>`;
}).join('');
$$('[data-project]').forEach(button=>button.addEventListener('click',()=>{
 const p=projects[Number(button.dataset.project)];
 const linksMarkup=p.links?.length?`<div class="detail-links">${p.links.map(l=>`<a class="arrow-link" href="${escapeHTML(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(l.label)} ${icon('arrow-up-right','link-arrow')}<span class="sr-only"> (opens in a new tab)</span></a>`).join('')}</div>`:'';
 $('#project-detail').innerHTML=`<span class="eyebrow">${escapeHTML(p.label)}</span><h2 id="detail-title">${escapeHTML(p.title)}</h2><p>${escapeHTML(p.description)}</p>${tags(p.tags)}<dl class="detail-facts"><div><dt>Contribution</dt><dd>${escapeHTML(p.contribution)}</dd></div><div><dt>Status</dt><dd>${escapeHTML(p.scope)}</dd></div></dl>${linksMarkup}`;
 openDialog($('#project-dialog'),button);
}));
const filterBar=$('.project-filters');
const projectCategories=['all',...new Set(projects.map(p=>p.category))];
let filterIndicator,filterAnim;
if(filterBar)filterBar.hidden=projectCategories.length<3;
function positionFilterIndicator(useSpring=false) {
 const active=filterBar?.querySelector('[aria-pressed="true"]');
 if(!active||!filterIndicator||filterBar.hidden)return;
 const left=active.offsetLeft,top=active.offsetTop+active.offsetHeight-1,width=active.offsetWidth;
 filterAnim?.stop();
 if(useSpring&&!reduced()){
  filterAnim=animate(filterIndicator,{width:`${width}px`,transform:`translate3d(${left}px, ${top}px, 0px)`},springSnappy);
 } else {
  filterIndicator.style.width=`${width}px`;
  filterIndicator.style.transform=`translate3d(${left}px, ${top}px, 0px)`;
 }
}
function setProjectFilter(filter, animateChange=false) {
 const rows=$$('.project-spread');
 rows.forEach(row=>row.hidden=filter!=='all'&&row.dataset.category!==filter);
 $$('[data-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===filter)));
 const visible=rows.filter(row=>!row.hidden);
 const countEl=$('#project-count');if(countEl)countEl.textContent=`${visible.length} ${visible.length===1?'project':'projects'}`;
 positionFilterIndicator(animateChange);
 if(animateChange&&!reduced())animate(visible,{opacity:[0,1],y:[22,0],rotateX:[10,0]},{...springSnappy,delay:stagger(.045)}).then(()=>visible.forEach(r=>{r.style.transform='';}));
}
if(filterBar&&!filterBar.hidden){
 filterIndicator=document.createElement('span');filterIndicator.className='filter-indicator';filterIndicator.setAttribute('aria-hidden','true');
 filterBar.append(filterIndicator);
 $$('[data-filter]').forEach(button=>button.addEventListener('click',()=>setProjectFilter(button.dataset.filter,true)));
 window.addEventListener('resize',()=>positionFilterIndicator(false),{passive:true});
}
setProjectFilter('all');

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

$('#contact-links').innerHTML=socialLinks.map(link=>{
 const attrs=link.external?' target="_blank" rel="noopener noreferrer"':'';
 const sr=link.external?'<span class="sr-only"> (opens in a new tab)</span>':'';
 return `<a class="social-link" href="${escapeHTML(link.url)}"${attrs}><span class="social-label">${icon(link.icon||link.label.toLowerCase())}<span>${escapeHTML(link.label)}</span></span>${icon('arrow-up-right','link-arrow')}${sr}</a>`;
}).join('');

setupKineticText();setupReveals();setupInteractions();setupBackground();entrance();
requestAnimationFrame(()=>positionFilterIndicator(false));
const activeSection=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('nav a').forEach(link=>{if(link.hash===`#${entry.target.id}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}}),{rootMargin:'-15% 0px -65% 0px'});
$$('main section[id]').forEach(section=>activeSection.observe(section));

})();
