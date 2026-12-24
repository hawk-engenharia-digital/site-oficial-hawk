(()=>{
const by=s=>document.querySelector(s),small=matchMedia('(max-width:1020px)'),wrap=by('#susanWrap'),planBlock=by('#ato1')
const popup=document.createElement('dialog')
popup.id='dinner'
popup.setAttribute('aria-label','Montar minha mesa')
popup.innerHTML=`<div class="dinnerTop"><button id="leaveTable" aria-label="Sair da tela cheia">← Sair</button><b>Minha mesa</b><button id="myBill">Pedido</button></div>
<div class="tray"></div><div class="sheet">
<button class="handle" aria-label="Expandir ou recolher cardápio"><i></i><span>Cardápio</span><strong></strong></button>
<div class="foodTabs"></div><div class="choices"></div></div>`
document.body.append(popup)
const sheet=by('.sheet'),list=by('.choices'),tabs=by('.foodTabs'),grip=by('.handle')
const marker=document.createComment('mesa'),planMark=document.createComment('salão')
wrap.before(marker);planBlock.before(planMark)
let cat='entradas',level=1,angle=0
const cats=[['sala','Salão'],['entradas','Entradas'],['principais','Principais'],['sobremesas','Doces'],['bebidas','Bebidas'],['drinks','Drinks'],['pedido','Pedido']]
for(const [key,name] of cats){
 const b=document.createElement('button')
 b.textContent=name;b.dataset.cat=key;b.onclick=()=>select(key)
 tabs.append(b)
}
function resize(levelNew){
 level=Math.max(0,Math.min(2,levelNew))
 popup.dataset.size=level
 grip.setAttribute('aria-expanded',String(level>0))
 grip.querySelector('span').textContent=level===0?'Abrir cardápio':level===2?'Recolher painel':'Cardápio'
}
function select(id){
 cat=id;resize(id==='sala'?2:Math.max(level,1));paint()
 list.scrollTop=0
 const active=tabs.querySelector('[aria-pressed=true]')
 tabs.scrollLeft=id==='entradas'?0:active.offsetLeft-16
}
function paint(){
 if(!popup.open)return
 grip.querySelector('strong').textContent=BRL(cartTotal())
 tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===cat))
 if(cat==='sala'){
  if(!list.contains(planBlock))list.replaceChildren(planBlock)
  return
 }
 if(list.contains(planBlock))planMark.after(planBlock)
 const scroll=list.scrollTop
 const items=cat==='pedido'?Object.keys(cart).map(byId):ALL_ITEMS.filter(d=>cat==='drinks'?d.drink:d.cat===cat)
 list.innerHTML=items.map(d=>`<div class="food" data-food="${d.id}"><img alt="" src="${d.img}"><div><b>${d.name}</b><span>${BRL(d.price)}</span></div><div class="portion">${cart[d.id]?`<button data-delta="-1" aria-label="Retirar ${d.name}">−</button><b>${cart[d.id]}</b>`:''}<button data-delta="1" aria-label="Adicionar ${d.name}">+</button></div></div>`).join('')||'<p>Escolha os pratos nas categorias acima.</p>'
 if(cat==='pedido')list.insertAdjacentHTML('beforeend','<button id="goPlan">Escolher mesa no salão</button><button id="goReserve">Continuar para reserva</button>')
 list.scrollTop=scroll
}
list.addEventListener('click',e=>{
 const b=e.target.closest('[data-delta]')
 if(b){
  const id=b.closest('.food').dataset.food
  setQty(id,(cart[id]||0)+Number(b.dataset.delta))
  wrap.animate([{filter:'brightness(1.36)'},{filter:'brightness(1)'}],{duration:340})
 }
 if(e.target.id==='goPlan')select('sala')
 if(e.target.id==='goReserve'){popup.close();requestAnimationFrame(()=>by('#reserva').scrollIntoView())}
})
function enter(){
 if(!small.matches||popup.open)return
 popup.showModal();by('#dinner .tray').append(wrap)
 resize(1);select(cat)
}
popup.onclose=()=>{marker.after(wrap);planMark.after(planBlock);wrap.style.rotate='';angle=0}
by('#leaveTable').onclick=()=>popup.close()
by('#myBill').onclick=()=>select('pedido')
small.addEventListener('change',()=>{if(!small.matches&&popup.open)popup.close();else if(small.matches&&['mesa','ato2'].includes(new URLSearchParams(location.search).get('ir')))enter()})
document.addEventListener('click',e=>{
 if(!small.matches)return
 if(e.target.closest('a[href="#mesa"],.mesa-bar,.openDinner')){
  e.preventDefault();e.stopImmediatePropagation()
  if(by('#menuToggle').getAttribute('aria-expanded')==='true')by('#menuToggle').click()
  enter()
 }
},true)
by('#mesa .sec-head').insertAdjacentHTML('beforeend','<button class="openDinner btn btn-gold">Montar em tela cheia ↗</button>')
let y=0,moved=false
grip.onpointerdown=e=>{grip.setPointerCapture(e.pointerId);y=e.clientY;moved=false}
grip.onpointermove=e=>{
 if(!grip.hasPointerCapture(e.pointerId))return
 const delta=y-e.clientY
 if(Math.abs(delta)>9){moved=true;popup.style.setProperty('--offset',delta+'px');popup.classList.add('moving')}
}
grip.onpointerup=e=>{
 popup.style.removeProperty('--offset');popup.classList.remove('moving')
 if(moved)resize(level+Math.sign(y-e.clientY))
}
grip.onpointercancel=()=>{popup.style.removeProperty('--offset');popup.classList.remove('moving')}
grip.onclick=e=>{if(!moved||!e.detail)resize(level===2?1:level+1);moved=false}
let start=0,twist=false
function polar(e){const r=wrap.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI}
wrap.addEventListener('pointerdown',e=>{if(!popup.open)return;twist=false;start=polar(e)-angle})
wrap.addEventListener('pointermove',e=>{
 if(!popup.open||!e.buttons)return
 const next=polar(e)-start
 if(!twist&&Math.abs(next-angle)<5)return
 twist=true;wrap.setPointerCapture(e.pointerId);angle=next
 susan.style.rotate=angle+'deg'
})
wrap.addEventListener('click',e=>{
 if(!popup.open)return
 if(twist||e.target.closest('.plate-ghost')){e.stopImmediatePropagation();if(!twist)select('entradas');twist=false}
},true)
const key='hawk.wok.order.v1'
function update(){
 try{sessionStorage.setItem(key,JSON.stringify(cart))}catch{}
 paint()
}
document.addEventListener('wok-change',update)
try{
 const saved=JSON.parse(sessionStorage.getItem(key)||'{}')
 ALL_ITEMS.forEach(d=>{if(Number.isSafeInteger(saved[d.id])&&saved[d.id]>0)cart[d.id]=saved[d.id]})
 renderCart()
}catch{}
popup.addEventListener('close',()=>{susan.style.rotate=''})
if(small.matches&&['mesa','ato2'].includes(new URLSearchParams(location.search).get('ir')))enter()
})()
