const db = require('quick.db')
const Discord = require('discord.js')
const client = new Discord.Client();
exports.run = async (bot, message, args) => {
 
  let ghost = args[0]
  if (!ghost) return message.channel.send('Bir kullanıcının IDsini girmelisin?')
  
  db.set(`gold_${ghost}`, 'gold') 
  
  message.channel.send(`**${ghost}** IDli kullanıcı artık gold üye oldu!`)
}
exports.conf = {
  enabled: true,
  guildOnly: false,
  aliases: [],
  permLevel: 4
};
exports.help = {
  name: 'd',
  description: '[Admin Komutu]',
  usage: 'karaliste <ID>'
};