if(!document.body.classList.contains("viewer")){
(()=>{
const $=id=>document.getElementById(id),u=$('controls'),o=$('out'),msg=$('msg')
const key=new URLSearchParams(location.search).get('s')
const data={...toolsData,sober:['Soberania Studio','Escolha os serviços e simule um horário.','#86f696'],bora:['Bora Açaí','Monte sua garrafa de açaí de 500 ml.','#cc99ff']}
const id=Object.hasOwn(data,key)?key:'ternes'
const [name,subtitle,tone]=data[id]
if(toolsData[id])document.querySelector('nav a').href='index.html#sistemas'
document.title=name+' · Demonstração HAWK'
document.body.style.setProperty('--a',tone)
if(['sober','bora','tempo','riqueza','caixa','os'].includes(id))document.querySelector('aside').textContent='Demonstração interativa com dados fictícios, sem banco de dados. Nada será enviado ou salvo.'
$('head').innerHTML=(id==='sober'?'<img class="brand" alt="" src="soberania.png">':'')+'<h1>'+name+'</h1><p>'+subtitle+'</p>'
$('reset').onclick=()=>location.reload()
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),row=(a,b)=>'<div class="row"><span>'+a+'</span><strong>'+b+'</strong></div>',hero=(a,b)=>'<small>'+a+'</small><b>'+b+'</b>',button=(s)=>'<button class="primary" id="apply">'+s+'</button>',number=(title,v,step=1,max=999999)=>'<label>'+title+'<input id="num" type="number" min="1" max="'+max+'" step="'+step+'" value="'+v+'"></label>',sel=(k,label,arr)=>'<label>'+label+'<select id="'+k+'">'+arr.map(a=>'<option>'+a+'</option>').join('')+'</select></label>',val=()=>Math.max(0,Math.min(Number($('num').max),+$('num').value))
let render=()=>{}
u.oninput=()=>{msg.textContent='';render()}
if(id==='ternes'){
 const rooms=['101','102','103','104','201','202','203','204'],occupied=new Set([0,2,3,4,5,7])
 let i=1
 u.innerHTML='<h2>Mapa de ocupação</h2><div class="matrix"></div><p>Selecione um apartamento para gerenciar a estadia.</p>'
 render=()=>{
  u.querySelector('.matrix').innerHTML=rooms.map((r,j)=>'<button aria-label="Apartamento '+r+(occupied.has(j)?' ocupado':' livre')+'" class="'+(i===j?'active':'')+'">'+r+'<br>'+(occupied.has(j)?'●':'○')+'</button>').join('')
  o.innerHTML=hero('Apto. '+rooms[i],occupied.has(i)?'Ocupado':'Livre')+row('Ocupação',occupied.size+' de 8')+row('Diária',money(240))+button(occupied.has(i)?'Simular check-out':'Simular check-in')
  $('apply').onclick=()=>{occupied.has(i)?occupied.delete(i):occupied.add(i);render()}
 }
 u.onclick=e=>{if(e.target.matches('button')){i=[...u.querySelectorAll('button')].indexOf(e.target);render()}}
}else if(id==='pedidos'){
 let stock=120,total=2400
 u.innerHTML='<h2>Novo pedido</h2>'+sel('item','Produto',['Grampos 80/14','Grampos 92 GT'])+number('Quantidade de caixas',5,1,120)+button('Registrar pedido')
 const inventory=[stock,80]
 render=()=>{
  let j=$('item').selectedIndex,n=val(),sum=n*[42,58][j]
  o.innerHTML=hero('Valor do pedido',money(sum))+row('Comissão simulada · 5%',money(sum*.05))+row('Estoque atual',inventory[j])+row('Vendas até agora',money(total))
  $('apply').disabled=!Number.isInteger(n)||n<1||n>inventory[j]||!$('num').checkValidity()
  if(n>inventory[j])o.innerHTML+='<p>Estoque insuficiente.</p>'
 }
 $('apply').onclick=()=>{let j=$('item').selectedIndex;inventory[j]-=val();total+=val()*[42,58][j];render();msg.textContent='Pedido simulado. Estoque e comissão atualizados.'}
}else if(id==='facil'||id==='caixa'){
 const barber=id==='facil'
 let a=barber?180:3200,b=barber?40:1350,count=0
 u.innerHTML='<h2>'+ (barber?'Novo atendimento':'Novo lançamento')+'</h2>'+sel('type',barber?'Pagamento':'Movimento',barber?['Recebido','Pendente']:['Entrada','Saída'])+sel('desc',barber?'Serviço':'Categoria',barber?['Corte','Barba','Combo']:['Trabalho','Casa','Mercado','Transporte'])+number('Valor em reais',barber?45:120,.01)+button('Adicionar')
 render=()=>{o.innerHTML=hero(barber?'Recebido':'Saldo',money(barber?a:a-b))+row(barber?'Pendente':'Saídas',money(b))+row(barber?'Faturamento':'Entradas',money(barber?a+b:a))+row('Novos registros',count);$('apply').disabled=!val()||!$('num').checkValidity()}
 $('apply').onclick=()=>{if($('type').selectedIndex)b+=val();else a+=val();count++;render();msg.textContent=$('desc').value+' · '+money(val())+' adicionado.'}
}else if(id==='riqueza'){
 u.innerHTML='<h2>Divida sua renda</h2>'+number('Renda mensal em reais',5000,.01)+'<label>Investir <span id="percent"></span><input type="range" min="0" max="50" value="10" id="pct"></label><p>A parcela de contas se ajusta para manter o total em 100%.</p>'
 render=()=>{let n=+$('pct').value;$('percent').textContent=n+'%';o.innerHTML=hero('Total distribuído',money(val()))+['Investir','Pró-labore','Dízimo','Contas','Sonhos','Abundar'].map((s,i)=>{let p=[n,5,10,70-n,10,5][i];return row(s+' · '+p+'%',money(val()*p/100))}).join('')}
}else if(id==='tempo'){
 let start=0,acc=[5040,0,0],i=0
 const stop=()=>{if(start)acc[i]+=Math.floor((Date.now()-start)/1000);start=0}
 u.innerHTML='<h2>Sessão de foco</h2>'+sel('project','Projeto',['Desenvolvimento','Leitura','Planejamento'])+button('Iniciar')
 render=()=>{const t=acc[i]+(start?Math.floor((Date.now()-start)/1000):0);o.innerHTML=hero($('project').value,[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(x=>String(x).padStart(2,'0')).join(':'))+'<div class="meter"><i style="width:'+Math.min(100,t/72)+'%"></i></div>'+row('Meta diária','2 horas');$('apply').textContent=start?'Pausar':'Iniciar'}
 $('project').onchange=()=>{stop();i=$('project').selectedIndex;render()}
 $('apply').onclick=()=>{if(start)stop();else start=Date.now();render()};setInterval(()=>{if(start)render()},1000)
}else if(id==='agape'){
 const used=new Set([4,8,15,21]),chosen=new Set()
 u.innerHTML='<h2>Escolha seus números</h2><div class="matrix"></div>'
 render=()=>{u.querySelector('div').innerHTML=Array.from({length:30},(_,i)=>'<button '+(used.has(i+1)?'disabled':'')+' class="'+(chosen.has(i+1)?'active':'')+'">'+(i+1)+'</button>').join('');o.innerHTML=hero('Disponíveis',30-used.size+' / 30')+row('Seleção',[...chosen].join(', ')||'—')+button('Simular reserva');$('apply').disabled=!chosen.size;$('apply').onclick=()=>{chosen.forEach(n=>used.add(n));chosen.clear();render();msg.textContent='Reserva simulada. Nenhum pagamento foi realizado.'}}
 u.onclick=e=>{if(e.target.matches('button')){let n=+e.target.textContent;chosen.has(n)?chosen.delete(n):chosen.add(n);render()}}
}else if(id==='eliza'){
 const groups=['Visitantes','Membros','Equipe'],channels=['boas-vindas','avisos','conversa','eventos','projetos','equipe']
 const permissions=groups.map((_,i)=>channels.map((_,j)=>j<(i+1)*2))
 u.innerHTML='<h2>Simulador de cargos</h2>'+sel('role','Cargo',groups)+'<div id="list"></div>'
 render=()=>{const p=permissions[$('role').selectedIndex];$('list').innerHTML=channels.map((c,i)=>'<label class="row"># '+c+'<input type="checkbox" value="'+i+'" '+(p[i]?'checked':'')+'></label>').join('');o.innerHTML=hero('Canais visíveis',p.filter(Boolean).length+' de 6')+channels.filter((_,i)=>p[i]).map(c=>row('# '+c,'✓')).join('')}
 u.oninput=e=>{if(e.target.type==='checkbox')permissions[$('role').selectedIndex][e.target.value]=e.target.checked;render()}
}else if(id==='os'){
 const notes=[['Design','Usar o símbolo em alto contraste.'],['Vendas','Retomar os orçamentos de sexta.'],['Site','Revisar o catálogo no celular.'],['Conteúdo','Fotografar os bastidores da equipe.'],['Produto','Separar as amostras para a feira.'],['Equipe','Reunião de planejamento às 14h.']]
 u.innerHTML='<h2>Consultar notas</h2><input id="query" type="search" placeholder="Busque por equipe ou catálogo" aria-label="Buscar notas">'
 render=()=>{const clean=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const hits=notes.filter(n=>clean(n.join(' ')).includes(clean($('query').value)));o.innerHTML=hero('Notas encontradas',hits.length)+hits.map(([t,d])=>'<details><summary class="row">'+t+' ＋</summary><p>'+d+'</p></details>').join('')}
}else{
 const cut=id==='sober',items=cut?['Degradê navalhado','Corte express','Barba','Risquinho']:['Açaí 500 ml','Morango','Banana','Leite em pó','Granola'],prices=cut?[40,30,25,5]:[16,4,3,3,2]
 u.innerHTML=(cut?'<img class="brand" style="margin:0" src="soberania.png" alt="">':'')+'<h2>'+(cut?'Seu atendimento':'Seu açaí')+'</h2>'+items.map((x,i)=>'<label class="row">'+x+' · '+money(prices[i])+'<input type="checkbox" '+(!i?'checked '+(cut?'':'disabled'):'')+'></label>').join('')+(cut?sel('hour','Horário',['09:30','11:00','15:30','17:00']):'')
 render=()=>{const checks=[...u.querySelectorAll('input')],sum=prices.reduce((s,v,i)=>s+(checks[i].checked?v:0),0);o.innerHTML=hero('Total',money(sum))+items.map((x,i)=>checks[i].checked?row(x,money(prices[i])):'').join('')+button(cut?'Simular agendamento':'Simular pedido');$('apply').disabled=!sum;$('apply').onclick=()=>{msg.textContent=cut?'Simulação concluída para '+$('hour').value+'. Nenhum horário foi reservado.':'Pedido simulado. Nenhuma cobrança foi feita.';o.innerHTML+='<p>'+msg.textContent+'</p>'}}
 u.oninput=e=>{if(cut&&e.target.checked){const c=u.querySelectorAll('input');if(e.target===c[0])c[1].checked=false;if(e.target===c[1])c[0].checked=false}msg.textContent='';render()}
}
render()
})()
}
