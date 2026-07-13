require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  Events
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.once("ready", () => {
  console.log(`${client.user.tag} 로그인 완료!`);
});

client.on(Events.InteractionCreate, async (interaction) => {

  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "팀") {

    const 모집 = interaction.options.getString("모집");

    const voice = interaction.member.voice.channel;

    if (!voice) {
      return interaction.reply({
        content: "❌ 먼저 음성채널에 들어가세요.",
        ephemeral: true,
      });
    }

   
  const embed = new EmbedBuilder()
  .setColor("#2F80ED")
  .setImage("https://cdn.discordapp.com/attachments/1486764145364832336/1525341224284852407/ChatGPT_Image_2026_3_27_01_01_29.png")
  .setTitle("🔥 ORI TEAM RECRUIT")
 .setDescription(`
👤 **${interaction.user}** 님이 팀원을 모집 중입니다!
────────────────
`)
  .addFields(
    {
      name: "📝 모집",
      value: `> ${모집}`,
      inline: false,
    },
    {
      name: "🎧 음성채널",
      value: `>>> ${voice.name}`,
      inline: false,
    },
    {
      name: "👥 현재 인원",
      value: `**${voice.members.size} / 4**`,
      inline: false,
    }
  )
  .setFooter({
    text: "ORI CLAN",
  })
  .setTimestamp();
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("음성채널 참가하기")
        .setStyle(ButtonStyle.Link)
        .setURL(`https://discord.com/channels/${interaction.guild.id}/${voice.id}`)
    );

    await interaction.reply({
      embeds: [embed],
      components: [row],
      content: "@here",
    });

  }

});

client.login(process.env.TOKEN);