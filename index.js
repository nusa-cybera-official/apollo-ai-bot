const { Client, GatewayIntentBits, EmbedBuilder, ActivityType } = require('discord.js');
const express = require('express');

// ===== KEEP ALIVE (wajib untuk Render free tier) =====
const app = express();
app.get('/', (req, res) => res.send('Apollo AI Bot is Online! ✦'));
app.listen(3000, () => console.log('Keep-alive server running on port 3000'));

// ===== BOT CLIENT =====
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ]
});

// ===== CONFIG =====
const WELCOME_CHANNEL_ID = process.env.WELCOME_CHANNEL_ID;
const GOODBYE_CHANNEL_ID = process.env.GOODBYE_CHANNEL_ID;
const APOLLO_URL = 'https://apollo-ai-amber.vercel.app/';
const APOLLO_COLOR = 0x6c63ff;
const APOLLO_LOGO = 'https://cdn.discordapp.com/emojis/1234567890.png'; // opsional

// ===== READY =====
client.once('ready', () => {
  console.log(`✦ Apollo AI Bot aktif sebagai: ${client.user.tag}`);
  console.log(`✦ Terhubung ke ${client.guilds.cache.size} server`);

  client.user.setPresence({
    activities: [{
      name: 'Apollo AI | Powered by Groq',
      type: ActivityType.Watching
    }],
    status: 'online'
  });
});

// ===== WELCOME =====
client.on('guildMemberAdd', async (member) => {
  try {
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);
    if (!channel) {
      console.log('Welcome channel tidak ditemukan! Cek WELCOME_CHANNEL_ID');
      return;
    }

    const embed = new EmbedBuilder()
      .setColor(APOLLO_COLOR)
      .setTitle('✦ Selamat Datang di Server Apollo AI!')
      .setDescription(
        `Halo ${member} ! 👋\n\n` +
        `Selamat datang di komunitas resmi **Apollo AI**.\n` +
        `Kamu adalah anggota ke **${member.guild.memberCount}** di server ini! 🎉`
      )
      .addFields(
        {
          name: '📌 Mulai dari Sini',
          value:
            '📋 Baca peraturan di <#' + process.env.RULES_CHANNEL_ID + '>\n' +
            '💬 Ngobrol di <#' + process.env.GENERAL_CHANNEL_ID + '>\n' +
            '🤖 Coba Apollo AI: ' + APOLLO_URL,
          inline: false
        },
        {
          name: '👥 Tim Apollo AI',
          value: '⚡ **Iky** (Developer) · 🚀 **Lana** (DevOps) · 🧠 **Deii** (NLP)',
          inline: false
        },
        {
          name: '🔗 Link Penting',
          value: '[Coba Apollo AI](' + APOLLO_URL + ') | [Discord](https://discord.gg/KSQ88HjGM)',
          inline: false
        }
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setFooter({
        text: 'Apollo AI • Building the future, one prompt at a time.',
      })
      .setTimestamp();

    await channel.send({
      content: `> 🎉 Sambut **${member.user.username}** yang baru bergabung!`,
      embeds: [embed]
    });

    console.log(`✓ Welcome sent for: ${member.user.tag}`);
  } catch (err) {
    console.error('Error welcome:', err);
  }
});

// ===== GOODBYE =====
client.on('guildMemberRemove', async (member) => {
  try {
    const channel = member.guild.channels.cache.get(GOODBYE_CHANNEL_ID);
    if (!channel) {
      console.log('Goodbye channel tidak ditemukan! Cek GOODBYE_CHANNEL_ID');
      return;
    }

    const embed = new EmbedBuilder()
      .setColor(0xef4444)
      .setTitle('👋 Sampai Jumpa!')
      .setDescription(
        `**${member.user.username}** telah meninggalkan server.\n\n` +
        `Terima kasih sudah bergabung bersama kami 🙏\n` +
        `Semoga kita bisa bertemu lagi suatu saat nanti!\n\n` +
        `Server kini memiliki **${member.guild.memberCount}** anggota.`
      )
      .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 256 }))
      .setFooter({
        text: 'Apollo AI • Building the future, one prompt at a time.',
      })
      .setTimestamp();

    await channel.send({ embeds: [embed] });

    console.log(`✓ Goodbye sent for: ${member.user.tag}`);
  } catch (err) {
    console.error('Error goodbye:', err);
  }
});

// ===== SIMPLE COMMANDS =====
client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  // !apollo
  if (message.content === '!apollo') {
    const embed = new EmbedBuilder()
      .setColor(APOLLO_COLOR)
      .setTitle('✦ Apollo AI')
      .setDescription('Asisten kecerdasan buatan gratis, cepat, dan cerdas!')
      .addFields(
        { name: '🔗 Link', value: APOLLO_URL },
        { name: '🤖 Model', value: 'Llama 3.3 70B via Groq Cloud' },
        { name: '👥 Tim', value: 'Iky · Lana · Deii' }
      )
      .setTimestamp();
    await message.reply({ embeds: [embed] });
  }

  // !tim
  if (message.content === '!tim') {
    const embed = new EmbedBuilder()
      .setColor(APOLLO_COLOR)
      .setTitle('👥 Tim Apollo AI')
      .addFields(
        { name: '⚡ Iky', value: 'Developer & AI Architect | ID #1', inline: true },
        { name: '🚀 Lana', value: 'Upload & Deployment Engineer | ID #2', inline: true },
        { name: '🧠 Deii', value: 'NLP & Prompt Engineer | ID #3', inline: true }
      )
      .setTimestamp();
    await message.reply({ embeds: [embed] });
  }

  // !help
  if (message.content === '!help') {
    const embed = new EmbedBuilder()
      .setColor(APOLLO_COLOR)
      .setTitle('📋 Perintah Apollo AI Bot')
      .addFields(
        { name: '!apollo', value: 'Info tentang Apollo AI', inline: true },
        { name: '!tim', value: 'Info tim Apollo AI', inline: true },
        { name: '!help', value: 'Tampilkan daftar perintah', inline: true }
      )
      .setFooter({ text: 'Apollo AI Bot' })
      .setTimestamp();
    await message.reply({ embeds: [embed] });
  }
});

// ===== LOGIN =====
client.login(process.env.TOKEN);
