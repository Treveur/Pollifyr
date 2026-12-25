
import { REST, Routes } from 'discord.js';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Chargement des commandes
const commands = [];
const commandsPath = join(process.cwd(), 'commands');

const commandFiles = readdirSync(commandsPath)
	.filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
	const filePath = join(commandsPath, file);
	const command = await import(pathToFileURL(filePath).href);

	if ('data' in command && 'execute' in command) {
		commands.push(command.data.toJSON());
		console.log('Command loaded:', command.data.name);
	} else {
		console.warn(`Invalid command: ${file}`);
	}
}

// Configuration REST Discord
const rest = new REST({ version: '10' })
	.setToken(process.env.DISCORD_TOKEN);

// Déploiement des commandes
async function AddOrUpdateCommands() {
	if (process.env.GUILD_ID) {
		return await rest.put(
			Routes.applicationGuildCommands(
				process.env.CLIENT_ID,
				process.env.GUILD_ID
			),
			{ body: commands }
		);
	}

	return await rest.put(
		Routes.applicationCommands(process.env.CLIENT_ID),
		{ body: commands }
	);
}

// Exécution
try {
	console.log(`Started refreshing ${commands.length} application (/) commands.`);

	const data = await AddOrUpdateCommands();

	console.log(`Successfully reloaded ${data.length} application (/) commands.`);
} catch (error) {
	console.error(error);
}
