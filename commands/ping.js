import { SlashCommandBuilder } from 'discord.js';

export const data = new SlashCommandBuilder()
	.setName('ping')
	.setDescription('Ping !');

export async function execute(interaction) {
	const timeTaken = Date.now() - interaction.createdTimestamp;
	await interaction.reply(`Pong! This message had a latency of ${timeTaken}ms.`);
}