const { SlashCommandBuilder, ChannelType } = require('discord.js');
const supabase = require('../config/supabase');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('logs_sugestao')
    .setDescription('🤖 | Setar canal de logs de sugestão')
    .addChannelOption(option =>
      option
        .setName('canal')
        .setDescription('Selecione o canal de logs de sugestões')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true)
    ),

  async execute(interaction) {
    const channel = interaction.options.getChannel('canal');
    const guildId = interaction.guild.id;

    const { data, error } = await supabase
      .from('guild_settings')
      .select('guild_id')
      .eq('guild_id', guildId)
      .maybeSingle();

    if (error) {
      return await interaction.reply({
        content: '❌ | Erro ao configurar o canal de logs.',
        flags: 64
      });
    }

    if (data) {
      const { error: updateError } = await supabase
        .from('guild_settings')
        .update({ logs_channel_id: channel.id, updated_at: new Date() })
        .eq('guild_id', guildId);

      if (updateError) {
        return await interaction.reply({
          content: '❌ | Erro ao atualizar o canal de logs.',
          flags: 64
        });
      }
    } else {
      const { error: insertError } = await supabase
        .from('guild_settings')
        .insert({
          guild_id: guildId,
          logs_channel_id: channel.id
        });

      if (insertError) {
        return await interaction.reply({
          content: '❌ | Erro ao salvar o canal de logs.',
          flags: 64
        });
      }
    }

    await interaction.reply({
      content: `✅ | Canal de logs de sugestões configurado com sucesso: ${channel}`,
      flags: 64
    });
  },
};
