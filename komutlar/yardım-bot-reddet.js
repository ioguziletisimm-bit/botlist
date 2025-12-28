const Discord = require('discord.js');


exports.run = function(client, message, args) {
  
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(`:no_entry: Bu komutu kullanabilmek için "\`Yönetici\`" yetkisine sahip olmalısın.`);
	let botisim = args[0]
	let ghostsahip = args[1]
  let sebep = args[2]
  let sebep2 = args[3]
  let sebep3 = args[4]
  let sebep4 = args[5]
  let log = "821772740532240404" //  Bot Eklendi / Onaylandı / Rededildi Kanalı
	
	if (!botisim) return message.channel.send(`:no_entry: Botun idsini yazmalısın.`).then(x => x.delete({timeout: 3000}))
  message.delete()
if (!sebep) return message.channel.send(`:no_entry: Sebep Yazmalısın!`).then(x => x.delete({timeout: 3000}))
  message.delete()
		client.channels.cache.get(log).send(`<@${ghostsahip}> adlı kişinin <@${botisim}> adlı Reddedildi. Sebep: ${sebep} ${sebep2} ${sebep3} ${sebep4} . Reddeden yetkili : ${message.author}`);
		message.channel.send(`:white_check_mark: Red edildi.`).then(x => x.delete({timeout: 3000}))
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['bot-reddet', 'reddet'],
  permLevel: 3
};

exports.help = {
  name: 'botreddet',
  description: "Sunucuya eklenen botu onaylar.",
  usage: 'botonayla <bot ismi>'
};