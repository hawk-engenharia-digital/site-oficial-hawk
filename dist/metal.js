// Extruded HAWK mark, with rounded bevels formed from the brand silhouette.
(()=>{
const canvas=document.querySelector('#metal'),gl=canvas.getContext('webgl',{alpha:true,antialias:true})
if(!gl)return layeredMark()
const program=gl.createProgram()
function shader(type,s){
 const a=gl.createShader(type);gl.shaderSource(a,s);gl.compileShader(a)
 if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a))
 gl.attachShader(program,a)
}
shader(gl.VERTEX_SHADER,`
attribute vec3 p;
uniform vec2 turn;
varying vec3 pos;
void main(){
 float a=turn.x,b=turn.y;
 vec3 q=vec3(cos(a)*p.x+sin(a)*p.z,p.y,-sin(a)*p.x+cos(a)*p.z);
 pos=vec3(q.x,cos(b)*q.y-sin(b)*q.z,sin(b)*q.y+cos(b)*q.z);
 gl_Position=vec4(pos.xy,-pos.z,1.-pos.z*.24);
}`)
if(!gl.getExtension('OES_standard_derivatives'))return layeredMark()
shader(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives : enable
precision highp float;
varying vec3 pos;
uniform vec3 color;
uniform float clock;
void main(){
 vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
 n=normalize(n+vec3(pos.xy*.25,0.));
 vec3 r=reflect(normalize(pos-vec3(0.,0.,3.5)),n);
 float s=sin(4.*r.y+2.2*r.x+clock*.8+pos.y*1.5);
 float m=smoothstep(.35,.95,s);
 vec3 c=mix(.15*color,vec3(.93,.91,1.),m);
 c+=color*(.5+.5*cos(r.y*7.+clock))*.64;
 c+=vec3(.75)*pow(abs(sin(5.*r.x-r.y*3.+clock)),24.);
 c+=vec3(.45)*pow(1.-abs(n.z),2.);
 gl_FragColor=vec4(c,1.);
}`)
gl.linkProgram(program)
if(!gl.getProgramParameter(program,gl.LINK_STATUS))return
const mark=new Image()
mark.onload=()=>{
 const N=200,mask=document.createElement('canvas');mask.width=mask.height=N
 const c=mask.getContext('2d');c.drawImage(mark,4,7,N-8,N-14)
 const a=c.getImageData(0,0,N,N).data,d=Float32Array.from({length:N*N},(_,i)=>a[i*4+3]>128?20:0)
 for(let k=0;k<4;k++)for(let i=N+1;i<N*N-N-1;i++)if(d[i])d[i]=Math.min(d[i],1+Math.min(d[i-1],d[i+1],d[i-N],d[i+N]))
 const mesh=[],v=(x,y,z)=>mesh.push((x/N-.5)*1.76,(.5-y/N)*1.76,z)
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){
  const i=y*N+x
  if(!d[i])continue
  let center=.071+.009*Math.min(4,d[i])
  for(let [u,w] of [[1,0],[0,1],[-1,0],[0,-1]]){
   const x1=x+(u-w)*.5,y1=y+(w+u)*.5,x2=x+(u+w)*.5,y2=y+(w-u)*.5
   function height(x,y){let j=Math.floor(y)*N+Math.floor(x);return .069+.01*Math.min(4,(d[j]+d[j+1]+d[j+N]+d[j+N+1])*.25)}
   const a=height(x1,y1),b=height(x2,y2)
   for(let f of [1,-1]){v(x,y,center*f);v(x1,y1,a*f);v(x2,y2,b*f)}
   if(!d[i+u+N*w]){v(x1,y1,a);v(x2,y2,b);v(x1,y1,-a);v(x2,y2,b);v(x1,y1,-a);v(x2,y2,-b)}
  }
 }
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST)
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh),gl.STATIC_DRAW)
 const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,3,gl.FLOAT,false,0,0)
 const uniform=name=>gl.getUniformLocation(program,name),turn=uniform('turn'),clock=uniform('clock'),color=uniform('color')
 let yaw=0,drag=0,active=false,last=0,target=0,angle=0
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){target+=(e.clientX-drag)*.015;drag=e.clientX}}
 canvas.onpointerup=()=>target=Math.round(target/(2*Math.PI))*Math.PI*2
 function draw(ms){
  if(!active)return
  if(!reduce)requestAnimationFrame(draw)
  if(ms-last<40&&!reduce)return
  last=ms;let t=reduce?0:ms*.001
  angle+=(target-angle)*.14
  yaw=angle+Math.sin(t*.85)*.48
  gl.uniform2f(turn,yaw,.15*Math.cos(t));gl.uniform1f(clock,t)
  gl.uniform3fv(color,brandRGB)
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,mesh.length/3)
  canvas.parentNode.style.background='none'
 }
 new IntersectionObserver(([e])=>{active=e.isIntersecting;if(active)requestAnimationFrame(draw)}).observe(canvas)
}
mark.src='1-4.webp'
})()
function layeredMark(){
 const box=document.querySelector('.emblem')
 box.classList.add('stacked')
 box.innerHTML='<div class="layers" role="img" aria-label="Símbolo da HAWK em relevo">'+Array.from({length:15},(_,i)=>'<span style="--z:'+i+'px"></span>').join('')+'</div>'
 const mark=box.firstChild
 box.onpointermove=e=>{
 if(reduce)return
 const r=box.getBoundingClientRect()
 mark.style.animation='none'
 mark.style.transform='rotateY('+((e.clientX-r.left)/r.width-.5)*105+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*50+'deg)'
 }
 box.onpointerleave=()=>mark.removeAttribute('style')
}
