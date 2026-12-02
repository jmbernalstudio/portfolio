// Half portrait: photo on one side of a split, a field of marks (dots, bars or letters) on the other.
// Marks flee the pointer and drift home. Optional: moving split, brush that reveals the photo, swapping the source image.
(function(){
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.JM=window.JM||{};
JM.half=function(cv,img,crop,o){
 const x=cv.getContext('2d');let D=[],W,H,box,st,mx=-1e4,my=-1e4,on=false,src=img;
 const mask=document.createElement('canvas'),mk=mask.getContext('2d'),MS=8;let md=null;
 const tmp=document.createElement('canvas'),tx=tmp.getContext('2d');
 const val=v=>typeof v==='function'?v():v;let last=-1e9;
 const split=()=>typeof o.split==='function'?o.split():o.split;
 function sample(im){const g=document.createElement('canvas');g.width=Math.ceil(box.w/st);g.height=Math.ceil(box.h/st);const c=g.getContext('2d');
  c.drawImage(im,crop.x,crop.y,crop.w,crop.h,0,0,g.width,g.height);const d=c.getImageData(0,0,g.width,g.height).data,out=[];
  for(let j=0;j<g.height;j++)for(let i=0;i<g.width;i++){const k=(j*g.width+i)*4,l=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;if(l>.9)continue;out.push({hx:box.x+i*st,hy:box.y+j*st,l})}
  return out}
 function retarget(T){const old=D;D=T.map((t,i)=>{const p=old.length?old[(i*7919)%old.length]:null;
  const ix=o.intro?box.x+box.w*split():t.hx;return{hx:t.hx,hy:t.hy,l:t.l,x:p?p.x:ix,y:p?p.y:t.hy+(o.intro?(Math.random()-.5)*40:0),vx:0,vy:0,k:i}})}
 function build(){const dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
  box=o.box(W,H,crop);st=o.step(W);D=[];retarget(sample(src));
  mask.width=Math.ceil(W/MS);mask.height=Math.ceil(H/MS);tmp.width=W*dpr;tmp.height=H*dpr;tx.setTransform(dpr,0,0,dpr,0,0)}
 const move=ev=>{last=performance.now();const r=cv.getBoundingClientRect();mx=ev.clientX-r.left;my=ev.clientY-r.top;
  if(o.brush){const g=mk.createRadialGradient(mx/MS,my/MS,0,mx/MS,my/MS,o.brush/MS);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');mk.fillStyle=g;mk.fillRect(0,0,mask.width,mask.height)}};
 (o.listen||cv).addEventListener('pointermove',move);
 (o.listen||cv).addEventListener('pointerleave',()=>{mx=my=-1e4});
 new IntersectionObserver(es=>on=es[0].isIntersecting).observe(cv);
 const photo=(clipW)=>{x.save();x.beginPath();x.rect(box.x,box.y,clipW,box.h);x.clip();x.globalCompositeOperation='multiply';x.filter=o.filter||'none';x.drawImage(img,crop.x,crop.y,crop.w,crop.h,box.x,box.y,box.w,box.h);x.restore()};
 function tick(t){if(on){x.globalCompositeOperation='source-over';x.fillStyle=val(o.bg);x.fillRect(0,0,W,H);
   if(o.auto&&!still&&performance.now()-last>2500){mx=box.x+box.w*(.55+.3*Math.sin(t/1700));my=box.y+box.h*(.45+.3*Math.sin(t/1100))}
   const sx=box.x+box.w*split();
   if(sx>box.x)photo(sx-box.x);
   if(o.brush){mk.globalCompositeOperation='destination-out';mk.fillStyle='rgba(0,0,0,.025)';mk.fillRect(0,0,mask.width,mask.height);mk.globalCompositeOperation='source-over';
    md=mk.getImageData(0,0,mask.width,mask.height).data;
    tx.globalCompositeOperation='source-over';tx.clearRect(0,0,W,H);tx.filter=o.filter||'none';tx.drawImage(img,crop.x,crop.y,crop.w,crop.h,box.x,box.y,box.w,box.h);tx.filter='none';
    tx.globalCompositeOperation='destination-in';tx.imageSmoothingEnabled=true;tx.drawImage(mask,0,0,W,H);
    x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='multiply';x.drawImage(tmp,0,0);x.restore();x.globalCompositeOperation='source-over'}
   const R=o.R(W);x.fillStyle=val(o.ink);
   const shape=o.shape||'dot',B=shape==='char'?[[],[],[],[]]:null;if(!B)x.beginPath();
   for(const p of D){if(!still){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<R*R){const d=Math.sqrt(d2)+.01,f=(1-d/R)*3;
      if(shape==='bar'){p.vy+=dy/d*f*1.4+Math.sin(p.hx*.05+t*.01)*.6}else{p.vx+=dx/d*f+(Math.random()-.5);p.vy+=dy/d*f-.4}}
     const sp=o.spring||.025;p.vx+=(p.hx-p.x)*sp;p.vy+=(p.hy-p.y)*sp;p.vx*=.88;p.vy*=.88;p.x+=p.vx;p.y+=p.vy}
    if(p.hx<sx)continue;
    if(md){const mi=((p.hy/MS|0)*mask.width+(p.hx/MS|0))*4+3;if(md[mi]>140)continue}
    const k=1-p.l;
    if(shape==='bar'){const h=k*st*.95+.4;x.rect(p.x-st/2,p.y-h/2,st+.5,h)}
    else if(shape==='char'){B[Math.min(3,k*4.6|0)].push(p)}
    else{const r=k*st*.6+.45;x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,7)}}
   if(B){const s=o.chars||'JOSEMARIABERNAL';x.textAlign='center';x.textBaseline='middle';
    B.forEach((b,i)=>{x.font=`${o.weight||700} ${st*(.55+i*.22)}px ${o.font||'sans-serif'}`;b.forEach(p=>x.fillText(s[p.k%s.length],p.x,p.y))})}
   else x.fill();
   if(sx>box.x&&sx<box.x+box.w){x.fillStyle=val(o.ink);x.fillRect(sx-1,box.y,2,box.h)}}
  requestAnimationFrame(tick)}
 addEventListener('resize',build);build();requestAnimationFrame(tick);
 return{swap(im){src=im;if(im.complete)retarget(sample(im));else im.onload=()=>retarget(sample(im))}}};
})();
