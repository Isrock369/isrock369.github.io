// A projected network surface. Topology stays connected as the surface bends.
// Canvas is decorative and always sits below the unchanged photograph.
export function createNetworkField(canvas) {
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
