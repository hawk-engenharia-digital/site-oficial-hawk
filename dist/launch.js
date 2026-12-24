(()=>{
const id=new URLSearchParams(location.search).get('s')
if(!['sober','ternes','pedidos','agape','tempo','riqueza','caixa','facil','eliza','os'].includes(id))return
const name=id==='sober'?'Soberania Studio':toolsData[id][0]
document.title=name+' · HAWK'
document.body.className='viewer'
document.body.innerHTML='<header><a href="index.html#'+(id==='sober'?'projetos':'sistemas')+'">← Portfólio</a><strong>'+name+'</strong><small>'+(id==='sober'?'Demonstração · O agendamento é simulado.':id==='os'?'Apresentação do projeto':'Demonstração do sistema de uso exclusivo do contratante. Sem conexão com o banco de dados. Use apenas dados de exemplo.')+'</small></header><iframe title="'+name+'" src="live/'+id+'/index.html"></iframe>'
})()
