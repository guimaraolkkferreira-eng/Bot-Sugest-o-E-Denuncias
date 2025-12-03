const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mensagem_sugestao')
    .setDescription('🤖 | Envie a mensagem de sugestão'),

  async execute(interaction) {
    const embedImage = 'https://cdn.discordapp.com/attachments/1388288032150393124/1445891590546522203/image.png?ex=6931fefa&is=6930ad7a&hm=a8180e626a9bdd65b9747eda38f2ecda99c386a8360e13ea8004cc4807ba951e&';

    const embed = new EmbedBuilder()
      .setAuthor({
        name: 'Nexus Store',
        iconURL: embedImage
      })
      .setTitle('💡 | Sugestão')
      .setDescription(
        '* **<:1183872250445844584:1360054335102521474> Deseja contribuir com alguma melhoria para o servidor?**\n\n' +
        '* **<:1195957783976218625:1360054333143650466> Envie sua sugestão abaixo. Após análise, informaremos via DM se ela for aprovada ou não.**'
      )
      .setColor('#000000')
      .setFooter({
        text: 'Nexus Store - Todos os direitos reservados',
        iconURL: embedImage
      });

    await interaction.reply({ embeds: [embed] });
  },
};
