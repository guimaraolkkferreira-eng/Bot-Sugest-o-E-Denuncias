const { Client, GatewayIntentBits, Collection, REST, Routes, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const supabase = require('./config/supabase');

const AUTHORIZED_USERS = ['960213535340761088', '1413562136071770123'];

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ('data' in command && 'execute' in command) {
    client.commands.set(command.data.name, command);
  }
}

client.once('clientReady', async () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);

  const commands = [];
  for (const file of commandFiles) {
    const command = require(`./commands/${file}`);
    commands.push(command.data.toJSON());
  }

  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

  try {
    console.log('🔄 Iniciando registro de comandos slash...');

    await rest.put(
      Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
      { body: commands },
    );

    console.log('✅ Comandos slash registrados com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao registrar comandos:', error);
  }
});

client.on('interactionCreate', async interaction => {
  if (interaction.isChatInputCommand()) {
    if (!AUTHORIZED_USERS.includes(interaction.user.id)) {
      return await interaction.reply({
        content: '❌ | Você não tem permissão para usar este comando.',
        flags: 64
      });
    }

    const command = client.commands.get(interaction.commandName);

    if (!command) {
      return await interaction.reply({
        content: '❌ | Comando não encontrado.',
        flags: 64
      });
    }

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error('Erro ao executar comando:', error);
      await interaction.reply({
        content: '❌ | Houve um erro ao executar este comando.',
        flags: 64
      });
    }
  }

  if (interaction.isButton()) {
    if (!AUTHORIZED_USERS.includes(interaction.user.id)) {
      return await interaction.reply({
        content: '❌ | Você não tem permissão para usar este botão.',
        flags: 64
      });
    }

    const [action, userId] = interaction.customId.split('_');

    try {
      const user = await client.users.fetch(userId);
      const embed = interaction.message.embeds[0];
      const suggestionText = embed.description.split('```')[1];

      if (action === 'accept') {
        await user.send(
          `* **<:1183872250445844584:1360054335102521474> Olá ${user} a sua sugestão foi aceita pelo administrador ${interaction.user}**\n\n` +
          `* **<:1385709254287167649:1392253061958860870> Sugestão enviada:**\n\n` +
          `\`\`\`${suggestionText}\`\`\``
        );

        await interaction.reply({
          content: '✅ | Sugestão aceita e usuário notificado!',
          flags: 64
        });
      } else if (action === 'refuse') {
        await user.send(
          `* **<:1385714447661666345:1392276773873651754> Olá ${user} a sua sugestão foi recusada pelo administrador ${interaction.user}**\n\n` +
          `* **<:1385709254287167649:1392253061958860870> Sugestão enviada:**\n\n` +
          `\`\`\`${suggestionText}\`\`\``
        );

        await interaction.reply({
          content: '✅ | Sugestão recusada e usuário notificado!',
          flags: 64
        });
      }

      await interaction.message.edit({ components: [] });
    } catch (error) {
      console.error('Erro ao processar botão:', error);
      await interaction.reply({
        content: '❌ | Não foi possível enviar a mensagem para o usuário.',
        flags: 64
      });
    }
  }
});

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  const guildId = message.guild.id;

  const { data, error } = await supabase
    .from('guild_settings')
    .select('suggestion_channel_id, logs_channel_id')
    .eq('guild_id', guildId)
    .maybeSingle();

  if (error || !data) return;

  if (message.channel.id === data.suggestion_channel_id) {
    const suggestionContent = message.content;
    const author = message.author;

    try {
      await message.delete();

      if (!data.logs_channel_id) {
        return;
      }

      const logsChannel = await client.channels.fetch(data.logs_channel_id);

      if (!logsChannel) {
        return;
      }

      const embedImage = 'https://cdn.discordapp.com/attachments/1388288032150393124/1445891590546522203/image.png?ex=6931fefa&is=6930ad7a&hm=a8180e626a9bdd65b9747eda38f2ecda99c386a8360e13ea8004cc4807ba951e&';

      const embed = new EmbedBuilder()
        .setAuthor({
          name: 'Nexus Store',
          iconURL: embedImage
        })
        .setTitle('💡 | Sugestão Enviada')
        .setDescription(
          `* **<:1195957783976218625:1360054333143650466> Nova sugestão enviada por:**\n\n` +
          `* **<:1385709254287167649:1392253061958860870> ${author} - ${author.id}**\n\n` +
          `* **<:1183872250445844584:1360054335102521474> Sugestão Enviada:**\n\n` +
          `\`\`\`${suggestionContent}\`\`\``
        )
        .setColor('#000000')
        .setThumbnail(author.displayAvatarURL({ dynamic: true }))
        .setFooter({
          text: 'Nexus Store - Todos os direitos reservados',
          iconURL: embedImage
        });

      const row = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId(`accept_${author.id}`)
            .setLabel('Aceitar')
            .setEmoji('<:1333971752790917171:1386147184327790592>')
            .setStyle(ButtonStyle.Success),
          new ButtonBuilder()
            .setCustomId(`refuse_${author.id}`)
            .setLabel('Recusar')
            .setEmoji('<:1385714447661666345:1392276773873651754>')
            .setStyle(ButtonStyle.Danger)
        );

      await logsChannel.send({ embeds: [embed], components: [row] });
    } catch (error) {
      console.error('Erro ao processar sugestão:', error);
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
