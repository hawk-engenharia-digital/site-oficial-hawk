(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
 const stage=document.querySelector('.intro'),bird=stage.querySelector('.hawk'),word=stage.querySelector('.mast')
 // Sample the straight edges once, preserving the counter inside A.
 const glyphs=[...word.querySelectorAll('path')].map(path=>{
  const original=path.getAttribute('d'),points=[]
  let x,y,x0,y0
  for(const [,op,a,b] of original.matchAll(/([MLHVZ])([0-9]*)(?: ([0-9]+))?/g)){
   if(op==='M'){x0=x=+a;y0=y=+b;points.push(['M',x,y]);continue}
   const X=op==='Z'?x0:op==='V'?x:+a,Y=op==='Z'?y0:op==='H'?y:op==='V'?+a:+b
   const n=Math.ceil(Math.hypot(X-x,Y-y)/6)
   for(let i=1;i<=n;i++)points.push(['L',x+(X-x)*i/n,y+(Y-y)*i/n])
   if(op==='Z')points.push(['Z'])
   x=X;y=Y
  }
  return {path,points,original}
 })
 const ns=word.namespaceURI
 const grad=document.createElementNS(ns,'radialGradient')
 grad.id='glint';grad.setAttribute('gradientUnits','userSpaceOnUse');grad.setAttribute('r','142')
 grad.innerHTML='<stop stop-color="white" stop-opacity=".46"/><stop offset=".46" stop-color="white" stop-opacity=".13"/><stop offset="1" stop-color="white" stop-opacity="0"/>'
 const defs=document.createElementNS(ns,'defs');defs.append(grad);word.append(defs)
 const gleam=document.createElementNS(ns,'path');gleam.setAttribute('fill-rule','evenodd');gleam.setAttribute('fill','url(#glint)');gleam.style.animation='none';word.append(gleam)
 let x=600,y=120,u=x,v=y,tx=0,ty=0,rx=0,ry=0,depth=0,target=0,raf=0,last=0
 function wake(){if(!raf)raf=requestAnimationFrame(update)}
 function track(e){
  const rect=word.getBoundingClientRect(),s=stage.getBoundingClientRect()
  x=(e.clientX-rect.left)*1200/rect.width;y=(e.clientY-rect.top)*240/rect.height
  tx=(e.clientX-s.left)/s.width-.5;ty=(e.clientY-s.top)/s.height-.5
  if(depth<.01){u=x;v=y}
  target=y>=-16&&y<=256&&x>=-12&&x<=1212?1:0
  wake()
 }
 function release(){tx=ty=target=0;wake()}
 function update(t){
  raf=0
  const step=Math.min(3,(t-last)/16.67);last=t
  const k=1-Math.pow(.84,step)
  rx+=(tx-rx)*k;ry+=(ty-ry)*k
  bird.style.transform='perspective(940px) rotateY('+rx*26+'deg) rotateX('+(-ry*19)+'deg) translate('+rx*4+'%,'+ry*3+'%)'
  depth+=(target-depth)*k
  const dx=x-u,dy=y-v
  u+=dx*k;v+=dy*k
  let d=''
  if(depth>.004){
   for(const {path,points} of glyphs){
    let part=''
    for(const [op,a,b] of points){
     if(op==='Z'){part+='Z';continue}
     const ax=a-u,ay=b-v,r2=ax*ax+ay*ay
     const w=depth*Math.exp(-r2/10800),bend=.145+.034*Math.sin(Math.sqrt(r2)*.052-t*.005)
     part+=op+(a+w*(ax*bend+8*Math.tanh(dx/54))).toFixed(2)+' '+(b+w*(ay*bend+8*Math.tanh(dy/42))).toFixed(2)
    }
    path.setAttribute('d',part);d+=part
   }
   grad.setAttribute('cx',u);grad.setAttribute('cy',v);gleam.setAttribute('opacity',depth)
  }else glyphs.forEach(g=>g.path.setAttribute('d',g.original))
  gleam.setAttribute('d',d)
  if(target||depth>.004||Math.abs(tx-rx)+Math.abs(ty-ry)>.001)wake()
 }
 stage.addEventListener('pointermove',track,{passive:true})
 stage.addEventListener('pointerdown',track,{passive:true})
 stage.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')release()})
 for(const event of ['pointerleave','pointercancel'])stage.addEventListener(event,release)
 window.addEventListener('blur',release)
})()
