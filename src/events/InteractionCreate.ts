import * as Discord from "discord.js";

import client, { commands } from '../index.js';


client.on(Discord.Events.InteractionCreate, (interaction) => {
    console.log(`Received interaction: ${interaction.type} from user ${interaction.user.id} in guild ${interaction.guild?.id ?? "DM"}`);

    if (interaction.isChatInputCommand()) {
        const command = commands.get(interaction.commandName);
        if (!command) {
            console.warn(`No command found for name: ${interaction.commandName}`);
            return;
        }
        command.execute(interaction).catch((err) => {
            console.error(`Error executing command ${interaction.commandName}:`, err);
            //interaction.reply({ content: "An error occurred while executing the command.", flags: [Discord.MessageFlags.Ephemeral] }).catch(console.error);
        });
    }
});
