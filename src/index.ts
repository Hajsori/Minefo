import * as Discord from "discord.js";
import * as fs from "fs";
import dotenv from "dotenv";
import path from "path";
import { Database } from "./Database";

dotenv.config();

const client = new Discord.Client({
    intents: [
        Discord.GatewayIntentBits.Guilds
    ]
});
const commands = new Discord.Collection<string, { command: Discord.ApplicationCommandData, execute: (interaction: Discord.ChatInputCommandInteraction) => Promise<any> }>();
const database = new Database();


fs.readdirSync(path.resolve(__dirname, "./chatCommands")).forEach((folder) => {
    fs.readdirSync(path.resolve(__dirname, `./chatCommands/${folder}`)).forEach(async (file) => {
        if (file.endsWith(".ts") || file.endsWith(".js")) {
            const cmd: { command: Discord.ApplicationCommandData, execute: (interaction: Discord.ChatInputCommandInteraction) => Promise<any> } = (await import(`./chatCommands/${folder}/${file}`)).default;
            commands.set(cmd.command.name, cmd);
        }
    })
});

fs.readdirSync(path.resolve(__dirname, "./events")).forEach((file) => {
    if (file.endsWith(".ts") || file.endsWith(".js")) {
        import(`./events/${file}`);
    }
})


client.login(process.env.DISCORD_BOT_TOKEN);
database.connect();


export default client;
export { commands, database };