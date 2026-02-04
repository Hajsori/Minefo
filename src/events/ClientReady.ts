import * as Discord from "discord.js";

import client, { commands } from '../index.js';


client.on(Discord.Events.ClientReady, () => {
    console.log(!!client.user, !!client.application, commands);
    if (!client.user || !client.application || !commands) return;

    console.log(`Logged in as ${client.user.tag} (${client.user.id})`);

    client.application.commands.set(commands.map((cmd) => cmd.command));
});