if(!reduce){
 const c=document.createElement('canvas');c.id='flow8';c.ariaHidden='true';document.body.prepend(c)
 const g=c.getContext('2d'),points=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()])
 let last=-100
 function pulse(t){
 requestAnimationFrame(pulse)
 if(t-last<40||document.hidden)return
 last=t
 const w=innerWidth,h=innerHeight
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 g.clearRect(0,0,w,h)
 const rgb=brandRGB.map(n=>Math.round(n*190+65))
 g.strokeStyle=g.fillStyle='rgb('+rgb.join(',')+')'
 for(let j=0;j<11;j++){
 g.globalAlpha=.055+.025*Math.sin(j*.7+t*.002)
 g.beginPath()
 for(let x=0;x<=w+12;x+=12){let u=x/w;g.lineTo(x,h*(.63+.15*Math.sin(u*5+t*.00048+j*.06)+.065*Math.cos(u*9-t*.00062)+j*.009)-scrollY%100*.06)}
 g.stroke()}
 for(let [x,y,z] of points){
 g.globalAlpha=(.22+.35*z)*(.72+.28*Math.sin(t*.002+z*99))
 g.beginPath();g.arc((x*w+t*.012*z)%w,(y*h-t*.018*(.45+z)%h-scrollY*.1%h+2*h)%h,.55+z*1.1,0,Math.PI*2);g.fill()
 }
 }
 requestAnimationFrame(pulse)
}
