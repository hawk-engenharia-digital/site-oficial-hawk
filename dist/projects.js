// Cada registro novo usa [nome, segmento, capa, URL].
const clientes=[]
const sistemas=[]
// Demonstrações com atalhos para o simulador
const projects=[
 ['Wok Dourado','Gastronomia','3-2.webp','wok','ato2','Monte sua mesa','Escolha os pratos e veja a mesa girar.'],
 ['FORJA','Academia','gym.webp','forja','montador','Planeje seu treino','Escolha o objetivo e os dias de treino.'],
 ['Odonto Premium','Saúde','clinic.webp','odonto','simulador','Simule tratamentos','Combine tratamentos para calcular o valor.'],
 ['Vasconcellos & Prado','Advocacia','5-14.jpg','prado','avaliador','Teste a triagem','Explore as perguntas com um caso fictício.']
]
const demos=[...projects.map(([name,cat,,slug,,,desc])=>[name,desc,slug,slug+'.html']),
 ['Soberania Studio','Conheça o espaço, combine serviços e simule o agendamento.','sober','demo.html?s=sober'],
 ['The Best Barber Place','Combine serviços e monte sua agenda.','best','best/index.html'],
 ['Bora Açaí','Monte seu pedido de açaí na garrafa.','bora','demo.html?s=bora']]
clientes.push(['DCT Fixação','Uma loja virtual com atendimento pelo WhatsApp. O cliente escolhe os produtos, define as quantidades e envia o pedido completo para a equipe da DCT.','dct','https://dct-fixacao.vendadct.workers.dev/'],
 ['HAWK','É meio óbvio, mas fomos nós que criamos este site aqui. Ver de novo ↻','hawkSite','index.html'],
 ['Fio Nobre','O pedido era simples. A equipe queria parar de enviar fotos uma a uma pelo WhatsApp. Agora, um único link mostra o catálogo de ferramentas e serviços de afiação.','fio','https://fio-nobre.contadobrunoamaral20.chatgpt.site/'],
 ['Serralheria LC','Quem quer um pergolado pode conferir projetos já executados e pedir um orçamento pelo WhatsApp direto da página.','lc','https://serralheria-lc.contadobrunoamaral20.chatgpt.site/'])
const toolsData={
 ternes:['Residencial Ternes','Reservas e hospedagens','#e3ba75','Ocupação','75%'],
 pedidos:['Sistema de Pedidos DCT','Pedidos e comissões','#f3cc39','Vendas','R$ 2.400'],
 facil:['Super Fácil','Gestão de barbearias','#6bebad','Recebido','R$ 180'],
 riqueza:['Métricas do Enriquecimento','Distribuição de renda','#bf8aff','Receita','R$ 5.000'],
 tempo:['Métricas do Tempo','Cronômetro por projeto','#77befd','Tempo focado','01:24:00'],
 caixa:['Meu Financeiro','Controle de caixa','#ff9264','Saldo','R$ 1.850'],
 agape:['Entre Mulheres · Ágape','Organização de números','#ff9abf','Disponíveis','26 / 30'],
 eliza:['Aetherion Manager','Automação para Discord','#9497ff','Canais','06'],
 os:['Bruno OS','E se o ChatGPT sair do ar? O Bruno OS conecta várias IAs para você levar o contexto dos seus projetos de uma para outra, sem começar do zero.','#bade54','Bruno OS','IA ↔ IA']
}
for(const [id,[name,tag]] of Object.entries(toolsData))sistemas.push([name,tag,id,'demo.html?s='+id])
function mini([name,,color,label,num]){
 const seed=name.charCodeAt(0)+name.length
 return '<div class="mini" style="--ink:'+color+'"><div><small>'+label+'</small><b>'+num+'</b><section>'+Array.from({length:15},(_,i)=>'<i style="height:'+(20+(seed*(i+4)%48)+i*2)+'%"></i>').join('')+'</section></div></div>'
}
