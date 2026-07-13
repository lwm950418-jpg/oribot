
require("dotenv").config();

const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const commands = [
  new SlashCommandBuilder()
    .setName("팀")
    .setDescription("팀원을 모집합니다.")
    .addStringOption(option =>
      option
        .setName("모집")
        .setDescription("예: 3구인 빡겜")
        .setRequired(true)
    )
    .toJSON(),
];

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
  try {
    console.log("슬래시 명령어 등록 중...");

    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );

    console.log("슬래시 명령어 등록 완료!");
  } catch (error) {
    console.error(error);
  }
})();