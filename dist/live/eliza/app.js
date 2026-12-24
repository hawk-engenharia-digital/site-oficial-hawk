function isAdmin(interaction) {
  return interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild) ||
    interaction.memberPermissions?.has(PermissionFlagsBits.Administrator);
}
function snapshot(category, channels) {
  const serialize = channel => ({
    id:channel.id, name:channel.name, type:channel.type, parentId:channel.parentId,
    overwrites:channel.permissionOverwrites.cache.map(o=>({
      id:o.id, type:o.type, allow:o.allow.bitfield.toString(), deny:o.deny.bitfield.toString()
    }))
  });
  return {
    savedAt:new Date().toISOString(), guildId:category.guild.id,
    category:serialize(category), channels:channels.map(serialize)
  };
}
async function handleCommand(i) {
  if (!i.inGuild() || i.guildId !== DISCORD_GUILD_ID) {
    return i.reply({content:'Este comando só pode ser usado no servidor configurado.',flags:MessageFlags.Ephemeral});
  }
  if (!isAdmin(i)) return i.reply({content:'Você precisa de Gerenciar Servidor para usar este comando.',flags:MessageFlags.Ephemeral});
  if (i.commandName === 'estrutura') {
    const roles=i.guild.roles.cache.filter(r=>r.id!==i.guild.id).sort((a,b)=>b.position-a.position)
      .map(r=>r.name+' (ID: '+r.id+')').slice(0,45);
    const categories=i.guild.channels.cache.filter(c=>c.type===ChannelType.GuildCategory)
      .map(c=>c.name+' (ID: '+c.id+')').slice(0,45);
    return i.reply({content:'**Categorias**\n'+(categories.join('\n')||'Nenhuma')+
      '\n\n**Cargos**\n'+(roles.join('\n')||'Nenhum'),flags:MessageFlags.Ephemeral});
  }
  if (i.commandName === 'verificacao') {
    const channel=i.options.getChannel('canal',true), role=i.options.getRole('cargo',true);
    if (role.managed || role.id===i.guild.id || role.position>=i.guild.members.me.roles.highest.position) {
      return i.reply({content:'Não consigo atribuir esse cargo. Coloque o cargo do bot acima dele.',flags:MessageFlags.Ephemeral});
    }
    const embed=new EmbedBuilder().setTitle('Boas-vindas a Aetherion')
      .setDescription('Para confirmar sua entrada e receber acesso às áreas liberadas, clique em **Verificar**.')
      .setColor(0x8b5cf6);
    const button=new ButtonBuilder().setCustomId('verify:'+role.id).setLabel('Verificar').setStyle(ButtonStyle.Success);
    await channel.send({embeds:[embed],components:[new ActionRowBuilder().addComponents(button)]});
    return i.reply({content:'✅ Painel criado em '+channel.toString()+'. Configure agora as permissões de @everyone e do cargo '+role.toString()+'.',flags:MessageFlags.Ephemeral});
  }
  if (i.commandName === 'permissoes') {
    await i.deferReply({flags:MessageFlags.Ephemeral});
    const category=i.options.getChannel('categoria',true);
    const channels=i.guild.channels.cache.filter(c=>c.parentId===category.id);
    const backup=snapshot(category,[...channels.values()]);
    if(i.options.getSubcommand()==='configurar') {
      const role=i.options.getRole('cargo',true), mode=i.options.getString('acesso',true);
      const access=mode==='escrever'?{ViewChannel:true,SendMessages:true,ReadMessageHistory:true}:
        mode==='ler'?{ViewChannel:true,SendMessages:false,ReadMessageHistory:true}:{ViewChannel:false};
      const label='Categoria: **'+category.name+'**\nCargo: **'+role.name+'**\nRegra: **'+mode+'**\nCanais sincronizados acompanharão a categoria; os demais não serão modificados.';
      return confirmAndApply(i,label,backup,async()=>{
        await category.permissionOverwrites.edit(role,access,{reason:'Aetherion Manager: autorizado por '+i.user.tag});
        return 1;
      });
    }
    const notSynced=[...channels.values()].filter(c=>!c.permissionsLocked);
    const label='Categoria: **'+category.name+'**\nCanais diretos: **'+channels.size+
      '**\nCanais com permissões diferentes: **'+notSynced.length+
      '**\n⚠️ Isto substitui permissões específicas desses canais pelas permissões atuais da categoria.';
    return confirmAndApply(i,label,backup,async()=>{
      let done=0;
      for (const c of notSynced) {
        await c.lockPermissions();
        done++;
      }
      return done;
    });
  }
}
const DISCORD_GUILD_ID='local',PermissionFlagsBits={},ChannelType={GuildCategory:1},MessageFlags={},role={name:'Membros',id:'2',position:1}
const ops={cache:[],edit:async(r,a)=>{ops.cache=[{id:r.id,type:0,allow:{bitfield:1},deny:{bitfield:0}}]}}
const category={name:'Comunidade',id:'1',guild:{id:'local'},type:1,permissionOverwrites:ops}
const channels=[category,...['geral','avisos'].map((name,n)=>({id:String(n+3),name,parentId:'1',permissionOverwrites:{cache:[]},async lockPermissions(){this.permissionsLocked=true}}))]
class EmbedBuilder{setTitle(t){this.title=t;return this}setDescription(d){this.text=d;return this}setColor(){return this}}
class ButtonBuilder{setCustomId(){return this}setLabel(){return this}setStyle(){return this}}
class ActionRowBuilder{addComponents(){return this}}
const ButtonStyle={}
document.querySelector('#root').innerHTML='<main><h1>Aetherion Manager</h1><p>Comandos do bot em um servidor local de demonstração. Selecione uma ação para ver a resposta.</p><button>/estrutura</button><button>/verificacao criar</button><br><select aria-label="Acesso"><option>ler</option><option>escrever</option><option>ocultar</option></select><button>/permissoes configurar</button><button>/permissoes sincronizar</button><pre></pre><aside></aside></main>'
const output=document.querySelector('pre'),panel=document.querySelector('aside')
async function confirmAndApply(i,label,backup,operation){output.textContent=label.replaceAll('**','');panel.innerHTML='<button>Aplicar localmente</button><button>Cancelar</button>';panel.firstChild.onclick=async()=>{output.textContent='Alterações aplicadas localmente · '+await operation();panel.innerHTML=''};panel.lastChild.onclick=()=>{panel.innerHTML='';output.textContent='Cancelado'}}
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{panel.innerHTML='';let [commandName,sub]=b.textContent.slice(1).split(' ');handleCommand({commandName,inGuild:()=>true,guildId:'local',memberPermissions:{has:()=>true},guild:{id:'local',roles:{cache:[role]},channels:{cache:{filter(f){let a=channels.filter(f);a.size=a.length;return a}}},members:{me:{roles:{highest:{position:3}}}}},reply:o=>output.textContent=o.content.replaceAll('**',''),deferReply:()=>{},options:{getChannel:k=>k==='categoria'?category:{toString:()=>'#geral',send:({embeds:[e]})=>{panel.innerHTML=e.title+'<br>'+e.text.replaceAll('**','')+'<button>Verificar</button>';panel.lastChild.onclick=()=>panel.textContent='Cargo Membros atribuído localmente.'}},getRole:()=>role,getString:()=>document.querySelector('select').value,getSubcommand:()=>sub},user:{tag:'Demo'}})})
document.querySelector('button').click()
