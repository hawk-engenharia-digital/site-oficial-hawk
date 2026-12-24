(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const members=all('.member'),details=[
 ['Implantes',3,'Reposição de dentes e planejamento da reabilitação.'],
 ['Ortodontia',4,'Aparelhos e alinhadores para cuidar do alinhamento do sorriso.'],
 ['Estética',2,'Clareamento, facetas e harmonia do sorriso.'],
 ['Próteses',8,'Coroas e próteses para recuperar a função e a estética.']
]
const navigator=document.createElement('section')
navigator.id='especialidades'
navigator.innerHTML='<div class="wrap"><small>ESPECIALIDADES</small><h2>Quem vai cuidar de você?</h2><div class="careTabs"></div><div class="careProfile"><img alt=""><div><small></small><h3></h3><p></p><button class="btn btn-mint">Simular consulta ↗</button> <a class="text-link" href="#simulador">Ver valores</a></div></div></div>'
q('#heroZone').after(navigator)
const modal=document.createElement('dialog')
modal.id='agendaDemo'
modal.innerHTML='<button class="exit" aria-label="Fechar">×</button><small>AGENDA DEMONSTRATIVA</small><h3></h3><p></p><div class="days"></div><div class="slots"></div><button class="confirm btn btn-mint">Simular agendamento</button><div class="receipt" role="status"></div><a href="#agendar" class="more text-link">Abrir formulário completo ↓</a>'
document.body.append(modal)
let chosen=0
function display(i){
 chosen=i
 const person=members[i],img=q('.careProfile img')
 img.src=person.querySelector('img').src;img.alt=person.querySelector('h3').textContent
 q('.careProfile h3').textContent=img.alt
 q('.careProfile small').textContent=details[i][0]
 q('.careProfile p').textContent=details[i][2]
 all('.careTabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)img.animate([{opacity:.35},{opacity:1}],{duration:420})
}
function schedule(i){
 const name=members[i].querySelector('h3').textContent
 modal.querySelector('h3').textContent=name
 modal.querySelector('p').textContent=details[i][0]+' · Escolha um dia e um horário.'
 const days=q('.days'),slots=q('.slots'),receipt=q('.receipt')
 days.replaceChildren();receipt.textContent=''
 let date,time
 const pick=(node,group)=>[...group.children].forEach(b=>b.setAttribute('aria-pressed',b===node))
 for(let offset=1;days.children.length<5;offset++){
  const day=new Date();day.setDate(day.getDate()+offset)
  if(day.getDay()===0)continue
  const b=document.createElement('button')
  b.textContent=day.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'})
  b.onclick=()=>{
   date=day.toLocaleDateString('pt-BR');pick(b,days);slots.replaceChildren()
   all('#timeChips button').slice(0,day.getDay()===6?3:6).forEach(chip=>{
    const t=document.createElement('button');t.textContent=chip.textContent
    t.onclick=()=>{time=chip;pick(t,slots);receipt.textContent=''}
    slots.append(t)
   });slots.firstChild.click()
  }
  days.append(b)
 }
 days.firstChild.click()
 function transfer(){
  q('#fDoctor').selectedIndex=i+1;q('#fService').selectedIndex=details[i][1]
  q('#fDate').value=date;q('#fDate').dispatchEvent(new Event('change'));time.click()
 }
 q('.confirm').onclick=()=>{transfer();receipt.textContent='Consulta simulada com '+name+' em '+date+' às '+time.textContent+'. Nenhuma reserva foi enviada.'}
 q('.more').onclick=()=>{transfer();modal.close()}
 modal.showModal()
}
q('.exit').onclick=()=>modal.close()
members.forEach((el,i)=>{
 const b=document.createElement('button');b.textContent=details[i][0];b.onclick=()=>display(i);q('.careTabs').append(b)
 const book=document.createElement('button');book.className='text-link';book.textContent='Ver agenda ↗';book.onclick=()=>schedule(i);el.querySelector('.m-in').append(book)
})
display(0);q('.careProfile button').onclick=()=>schedule(chosen)
})()
