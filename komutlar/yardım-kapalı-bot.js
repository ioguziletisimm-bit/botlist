const Discord = require('discord.js');


exports.run = function(client, message, args) {
  
  if (!message.member.hasPermission("ADMINISTRATOR")) return message.channel.send(`:no_entry: Bu komutu kullanabilmek için "\`Yönetici\`" yetkisine sahip olmalısın.`);
	let botisim = args[0]
	let ghostsahip = args[1]
  let log = "821772740532240404" //  Bot Eklendi / Onaylandı / Rededildi Kanalı
	
	if (!botisim) return message.channel.send(`:no_entry: Botun idsini yazmalısın.`).then(x => x.delete({timeout: 3000}))
  message.delete()
		client.channels.cache.get(log).send(`<@${ghostsahip}> adlı kişinin <@${botisim}> adlı Reddedildi. Sebep: Bot Kapalı. Reddeden yetkili : ${message.author}`);
		message.channel.send(`:white_check_mark: Red edildi.`).then(x => x.delete({timeout: 3000}))
};

exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: ['bot-kapalı', 'kapalı'],
  permLevel: 3
};

exports.help = {
  name: 'botkapalı',
  description: "Sunucuya eklenen botu onaylar.",
  usage: 'botonayla <bot ismi>'
};