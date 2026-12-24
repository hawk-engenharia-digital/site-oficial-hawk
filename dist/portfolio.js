const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const arrow='<svg><use href="#up"/></svg>'
$('.talk').href=$('.contact').href
projects.forEach(([name,cat,img,path,id,task],i)=>{
 $('.switches').insertAdjacentHTML('beforeend',`<button aria-pressed="${i===0}" onclick="demo(${i},true)"><small>0${i+1}</small><b>${name}</b>${arrow}</button>`)
})
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
let phone=false,active=-1
const frame=$('iframe')
function size(){
 let width=$('.screen').clientWidth,scale=phone||width<570?1:Math.min(1,width/1190)
 frame.style.width=(phone?Math.min(390,width):width/scale)+'px'
 frame.style.height=100/scale+'%'
 frame.style.transform='translate(-50%,-50%) scale('+scale+')'
}
new ResizeObserver(size).observe($('.screen'))
all('.modes button').forEach((button,i)=>button.onclick=()=>{
 phone=!!i;size()
 all('.modes button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
})
let timer,visible=false,locked=reduce,over=false
const shell=$('.sandbox'),toggle=$('#rotate')
function schedule(){
 clearTimeout(timer)
 toggle.textContent=locked?'▶ Retomar troca automática':over?'Ⅱ Pausado enquanto você navega':'Ⅱ Pausar troca automática'
 if(!visible||locked||over||document.hidden)return
 timer=setTimeout(()=>demo((active+1)%projects.length),4000)
}
function pin(){locked=true;schedule()}
toggle.onclick=()=>{locked=!locked;schedule()}
shell.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;schedule()}})
shell.addEventListener('pointerleave',()=>{over=false;schedule()})
shell.addEventListener('pointerdown',pin)
shell.addEventListener('focusin',pin)
frame.addEventListener('load',()=>{
 const doc=frame.contentDocument
 if(!doc)return
 for(const type of ['pointerdown','keydown','touchstart','wheel'])doc.addEventListener(type,pin,{capture:true,passive:true,once:true})
})
document.addEventListener('visibilitychange',schedule)
function demo(i,manual=false){
 if(manual)pin()
 if(active===i)return
 active=i
 const [name,,,path,,,guide]=projects[i]
 $('#title').textContent=name
 $('#guide').textContent=guide
 $('#full').href=path+'.html'
 frame.title='Site demonstrativo · '+name
 frame.contentWindow.location.replace($('#full').href)
 const ahead=projects[(i+1)%projects.length][3]+'.html'
 if(!navigator.connection?.saveData&&!document.querySelector('link[href="'+ahead+'"]')){
 const hint=document.createElement('link');hint.rel='prefetch';hint.href=ahead;document.head.append(hint)
 }
 all('.switches button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 schedule()
}
new IntersectionObserver(([e])=>{
 visible=e.intersectionRatio>=.25
 if(visible&&active<0)demo(0)
 schedule()
},{threshold:[0,.25]}).observe($('.screen'))
const dialog=$('dialog'),input=$('dialog input')
const links=[...[...clientes,...sistemas,...demos.slice(4)].map(p=>[p[0],p[3]]),...projects.map(p=>[p[0]+' · '+p[1],p[3]+'.html']),['Computador da HAWK','#experimente'],['Conheça a HAWK','#sobre'],['Muse · Seu Instagram tem um copiloto','ebook.html'],['Portfólio','#projetos'],['Soluções','#servicos'],['Falar pelo WhatsApp',$('.talk').href]]
function results(){
 const simplify=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 $('#results').innerHTML=links.filter(([name])=>simplify(name).includes(simplify(input.value.trim()))).map(([name,url])=>`<a href="${url}" ${url[0]==='#'?'':'target="_blank" rel="noopener"'}>${name}${arrow}</a>`).join('')||'<p>Nenhum resultado.</p>'
}
$('.search').onclick=()=>{input.value='';results();dialog.showModal();input.focus()}
$('.query button').onclick=()=>dialog.close()
$('#results').onclick=()=>dialog.close()
input.oninput=results
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dialog.open?dialog.close():$('.search').click()}
 if(dialog.open&&e.target===input&&e.key==='Enter')$('#results a')?.click()
})
function category(n){
 const next=$('#other')
 next.textContent=n?'Voltar aos sites ↑':'Ver sistemas criados →'
 next.onclick=()=>{category(1-n);$('#projetos').scrollIntoView({behavior:reduce?'instant':'smooth'})}
 
 all('.categories button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))
 $('.grid').innerHTML=[[...clientes,...demos],sistemas][n].map(([name,tag,art,url],i)=>{
 const item=toolsData[art]
 const media=item?mini(item):'<i class="photo '+art+'"></i>'
 return '<a class="tile '+art+'" href="'+url+'" target="_blank" rel="noopener" style="--delay:'+i*.055+'s"><div class="visual" aria-hidden="true">'+media+(item?'':'<b>'+name+'</b>')+'</div><div class="legend"><div><strong>'+name+'</strong><span>'+(demos.some(d=>d[2]===art)?'Demonstração · ':'')+tag+'</span></div>'+arrow+'</div></a>'
 }).join('')
}
category(location.hash==='#sistemas'?1:0)
if(location.hash==='#sistemas')requestAnimationFrame(()=>$('#projetos').scrollIntoView({behavior:'instant'}))
all('.categories button').forEach((b,i)=>b.onclick=()=>category(i))
all('.service-menu button').forEach((b,i)=>b.onclick=()=>{
 all('.service-menu button').forEach((v,j)=>v.setAttribute('aria-pressed',i===j))
 all('#solution article').forEach((el,j)=>el.hidden=i!==j)
})
let hue=267,brandRGB=[.55,.18,1]
const swatches=['#9856fa','#238bff','#ff962b'],colorInput=$('.palette input[type=color]'),hex=$('#hex')
function tint(value,notify=true){
 if(!/^#[0-9a-f]{6}$/i.test(value))return
 value=value.toLowerCase()
 const root=document.documentElement.style
 brandRGB=value.slice(1).match(/../g).map(t=>parseInt(t,16)/255)
 const [r,g,b]=brandRGB,m=Math.max(r,g,b),d=m-Math.min(r,g,b)
 hue=d?((m===r?(g-b)/d:m===g?2+(b-r)/d:4+(r-g)/d)*60+360)%360:0
 const luminance=brandRGB.reduce((v,x,i)=>v+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4),0)
 root.setProperty('--h',hue)
 root.setProperty('--v',value)
 root.setProperty('--word',luminance<.075?'color-mix(in srgb,'+value+' 72%,white)':value)
 if(notify){
  $('#feedback').textContent='Cor aplicada à página ✓'
  if(!reduce) $('.mast').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:430,easing:'ease-out'})
 }
 root.setProperty('--contrast',luminance>.18?'#060607':'#fff')
 root.setProperty('--sat',(d/(m||1)).toFixed(3))
 root.setProperty('--accent','color-mix(in srgb,'+value+' 54%,white)')
 colorInput.value=value;hex.value=value.toUpperCase()
 all('.palette button').forEach((el,j)=>el.setAttribute('aria-pressed',value===swatches[j]))
 try{localStorage.setItem('hawk-color',value)}catch{}
}
all('.palette button').forEach((b,i)=>b.onclick=()=>tint(swatches[i]))
colorInput.oninput=()=>tint(colorInput.value,false)
colorInput.onchange=()=>tint(colorInput.value)
hex.oninput=()=>tint('#'+hex.value.replace('#',''))
hex.onblur=()=>tint(colorInput.value,false)
hex.onkeydown=e=>{if(e.key==='Enter')hex.blur()}
try{tint(localStorage.getItem('hawk-color')||swatches[0],false)}catch{tint(swatches[0],false)}
const lights=$('#lights'),ctx=lights.getContext('2d')
let mx=.46,my=.48,px=mx,py=my,running=false
$('.intro').onpointermove=e=>{
 const r=lights.getBoundingClientRect()
 mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height
}
$('.intro').onpointerleave=()=>{mx=.46;my=.48}
const stars=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()])
function animate(t){
 if(!running)return
 const w=lights.width,h=lights.height
 px+=(mx-px)*.055;py+=(my-py)*.055
 ctx.clearRect(0,0,w,h)
 const shine=ctx.createRadialGradient(px*w,py*h,0,px*w,py*h,w*.23)
 shine.addColorStop(0,colorInput.value+'38');shine.addColorStop(1,'#a86bff00')
 ctx.fillStyle=shine;ctx.fillRect(0,0,w,h)
 for(const [a,b,z] of stars){
  const x=(a+(px-.5)*z*.05)*w,y=((b+1-t*.000018*(.15+z)%1)%1+(py-.5)*z*.04)*h
  ctx.fillStyle='rgba('+brandRGB.map(c=>Math.round(105+c*150)).join(',')+','+(.24+.21*Math.cos(z*210+t*.001))+')'
  ctx.beginPath();ctx.arc(x,y,z*1.6,0,7);ctx.fill()
 }
 if(!reduce)requestAnimationFrame(animate)
}
new IntersectionObserver(([e])=>{running=e.isIntersecting;if(running){lights.width=lights.clientWidth;lights.height=lights.clientHeight;requestAnimationFrame(animate)}}).observe(lights)

if(!reduce){
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  e.target.classList.add('arrive')
  reveal.unobserve(e.target)
 }),{threshold:.04})
 all('.grid,.closing,.services').forEach(el=>reveal.observe(el))
}

function advise(){
 const [goals,channels,team]=all('.quiz fieldset').map(group=>[...group.querySelectorAll('input:checked')].map(el=>el.value))
 const answers=['Uma página que apresenta seus serviços e leva o visitante ao orçamento.','Um painel para acompanhar cada pedido até a entrega.','Um atendimento automático para dúvidas frequentes, com a opção de chamar sua equipe.','Uma identidade visual que conecta seu site, suas redes e suas propostas.']
 const rec=all('.quiz fieldset:first-child input').flatMap((el,i)=>el.checked?[answers[i]]:[])
 $('#advice').innerHTML=rec.length?'<b>Por onde começar</b><ul>'+rec.map(s=>'<li>'+s+'</li>').join('')+'</ul>':''
 const ideas={
  'Conseguir clientes':'Identificar o que o cliente procura e reunir as informações para um orçamento.',
  'Organizar pedidos':'Transformar a conversa em um pedido com itens, quantidades e prazo para confirmação.',
  'Responder perguntas repetidas':'Responder dúvidas frequentes e chamar uma pessoa quando faltar informação.',
  'Apresentar minha marca':'Usar o tom da minha marca e sugerir exemplos do portfólio conforme o interesse do cliente.'
 }
 const section=(title,items)=>items.length?['*'+title+'*',...items.map(item=>'• '+item)].join('\n'):''
 const message=[
  'Olá, HAWK! '+(goals.length||channels.length||team.length?'Fiz o diagnóstico no site e quero conversar sobre meu projeto.':'Quero conversar sobre meu projeto.'),
  section('Meus objetivos',goals),
  channels.length&&'*Onde atendo hoje*\n'+channels.join(' • '),
  team.length&&'*Quem cuida do atendimento*\n'+(team.length===2?'Eu e minha equipe':team[0]),
  section('Como a IA poderia ajudar',goals.map(goal=>ideas[goal]).filter(Boolean)),
  goals.length===1?'*Por onde começar?*\nComo vocês configurariam a IA para essa tarefa no meu negócio?':goals.length?'*Por onde começar?*\nQual dessas tarefas vale a pena automatizar primeiro e como vocês configurariam a IA para o meu negócio?':'Como a IA poderia facilitar meu atendimento?'
 ].filter(Boolean).join('\n\n')
 $('.quiz a').href='https://wa.me/5551993580077?text='+encodeURIComponent(message)
}
$('.quiz').onchange=advise
advise()
