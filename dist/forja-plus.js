(()=>{
 const one=s=>document.querySelector(s),many=s=>[...document.querySelectorAll(s)]
 const {mods,days,state,render}=window.forjaPlan
 const portraits=many('.coach')
 const owners=[1,0,2,2,3,-1]
 const programs=[
 ['Força', [0,1,0,1,0,0],0],
 ['Cardio', [0,0,2,1,0,0],2],
 ['Mobilidade',[1,0,0,0,1,0],3],
 ['Misto',[2,1,1,0,0,0],0]
 ]
 const setup=document.createElement('div');setup.className='starter'
 one('#montador .sec-head').after(setup)
 setup.innerHTML='<span>Comece com uma semana sugerida ou monte a sua abaixo.</span><div></div><output aria-live="polite"></output>'
 programs.forEach(([title,counts,goal])=>{
  let b=document.createElement('button');b.textContent=title+' · '+counts.reduce((a,n)=>a+n,0)+'x'
  b.onclick=()=>{
   mods.forEach((m,i)=>m.count=counts[i])
   let totals=counts.reduce((a,n)=>a+n,0)
   const map={2:[1,3],3:[0,2,4],4:[0,1,3,4]}
   days.forEach((d,i)=>{
    let yes=map[totals].includes(i);state.days[d.id]=yes
    many('#dayChips button')[i].setAttribute('aria-pressed',yes)
   })
   many('#goalChips button')[goal].click();render()
   setup.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
   setup.querySelector('output').textContent='Semana aplicada. Ajuste os dias e as sessões abaixo.'
  }
  setup.querySelector('div').append(b)
 })
 one('.b-main').addEventListener('click',()=>{setup.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-pressed'));setup.querySelector('output').textContent=''})
 const cards=many('#modsGrid .mod')
 const feature=document.createElement('div');feature.className='arena'
 one('#modalidades .sec-head').after(feature)
 feature.innerHTML='<div class="sportTabs"></div><div class="sportView"><img alt=""><div><small></small><h3></h3><p></p><b></b><a class="btn btn-lime" href="#montador">Incluir no meu plano ↗</a></div></div>'
 let active=0
 function focusMod(i){
  active=i
  let m=mods[i];let img=one('.sportView img')
  img.src=m.img;img.alt=m.name
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)img.animate([{opacity:.35,transform:'scale(1.05)'},{opacity:1,transform:'none'}],{duration:450})
  one('.sportView small').textContent='0'+(i+1)+' / 06   •   '+m.desc
  one('.sportView h3').textContent=m.name
  one('.sportView p').textContent=cards[i].querySelector('.mod-body p').textContent
  one('.sportView b').textContent=owners[i]<0?'Equipe FORJA':'Com '+portraits[owners[i]].querySelector('h3').textContent
  many('.sportTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 }
 mods.forEach((m,i)=>{
  const b=document.createElement('button');b.textContent=m.short
  b.onclick=()=>focusMod(i);one('.sportTabs').append(b)
 })
 focusMod(0)
 one('.sportView a').onclick=()=>{mods[active].count=Math.min(5,mods[active].count+1);render()}
 const directory=document.createElement('details');directory.className='directory'
 directory.innerHTML='<summary>Comparar as seis modalidades e horários</summary>'
 one('#modsGrid').before(directory);directory.append(one('#modsGrid'))
 portraits.forEach((card,i)=>{
  const portrait=card.querySelector('.mono')
  portrait.textContent='';portrait.style.backgroundPosition=(i%2)*100+'% '+Math.floor(i/2)*100+'%'
  const btn=document.createElement('button');btn.textContent='Ver modalidade ↗'
  btn.onclick=()=>{focusMod(owners.indexOf(i));feature.scrollIntoView({block:'start'})}
  card.append(btn)
 })
})()
