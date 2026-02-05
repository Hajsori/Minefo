import * as Discord from "discord.js";
import { database } from "../../index";


export default {
    command: new Discord.SlashCommandBuilder()
        .setName("recruit")
        .setDescription("Start a recruit phase for a Minecraft server")
        .setDescriptionLocalizations({
            de: "Starte eine Bewerbungsphase für einen Minecraft-Server"
        })
        .setContexts(Discord.InteractionContextType.Guild)
        .addSubcommand((subcommand) => {
            return subcommand
                .setName("start")
                .setDescription("Start a recruit phase for a Minecraft server")
                .setDescriptionLocalizations({
                    de: "Starte eine Bewerbungsphase für einen Minecraft-Server"
                })
                .addStringOption((option) => {
                    return option
                        .setName("server")
                        .setDescription("The Minecraft server you want to start a recruit phase for")
                        .setDescriptionLocalizations({
                            de: "Der Minecraft-Server, für den du eine Bewerbungsphase starten möchtest"
                        })
                        .setRequired(true);
                })
                .addStringOption((option) => {
                    return option
                        .setName("edition")
                        .setDescription("The Minecraft edition of the server")
                        .setDescriptionLocalizations({
                            de: "Die Minecraft-Edition des Servers"
                        })
                        .setRequired(true)
                        .addChoices(
                            { name: "Java Edition", value: "java" },
                            { name: "Bedrock Edition", value: "bedrock" },
                            { name: "Java & Bedrock Edition", value: "java_bedrock" }
                        );
                })
                .addIntegerOption((option) => {
                    return option
                        .setName("max-players")
                        .setDescription("The maximum number of players to recruit")
                        .setDescriptionLocalizations({
                            de: "Die maximale Anzahl an Spielern, die rekrutiert werden sollen"
                        })
                        .setMinValue(1)
                        .setRequired(false);
                })
                .addRoleOption((option) => {
                    return option
                        .setName("required-role")
                        .setDescription("A role that applicants must have to apply")
                        .setDescriptionLocalizations({
                            de: "Eine Rolle, die Bewerber haben müssen, um sich zu bewerben"
                        })
                        .setRequired(false);
                })
                .addBooleanOption((option) => {
                    return option
                        .setName("requires-verification")
                        .setDescription("Whether applicants must have a verified Minecraft account (default: false)")
                        .setDescriptionLocalizations({
                            de: "Ob Bewerber ein verifiziertes Minecraft-Konto haben müssen (Standard: falsch)"
                        })
                        .setRequired(false);
                });
        })
        .toJSON(),

    execute: async (interaction: Discord.ChatInputCommandInteraction) => {
        console.log("QwQ")
        if (!interaction.guild) {
            return;
        }

        if (interaction.options.getSubcommand() === "start") {
            const server = interaction.options.getString("server", true);
            const edition = interaction.options.getString("edition", true) as "java" | "bedrock" | "java_bedrock";
            const maxPlayers = interaction.options.getInteger("max-players") ?? null;
            const requiredRole = interaction.options.getRole("required-role") ?? null;
            const requiresVerification = interaction.options.getBoolean("requires-verification") ?? false;

            database.addRecruit(interaction.guild.id, server, edition, maxPlayers, requiredRole?.id, requiresVerification);

            const embed = new Discord.EmbedBuilder()
                .setTitle("Recruit Phase Started")
                .setDescription(`A recruit phase has been started for the Minecraft server **${server}**.`)
                .addFields(
                    { name: "Edition", value: edition.charAt(0).toUpperCase() + edition.slice(1).replace("_", " & "), inline: true },
                    { name: "Max Players", value: maxPlayers ? maxPlayers.toString() : "No limit", inline: true },
                    { name: "Required Role", value: requiredRole ? `<@&${requiredRole.id}>` : "None", inline: true },
                    { name: "Requires Verification", value: requiresVerification ? "Yes" : "No", inline: true }
                )
                .setColor(Discord.Colors.Green)
                .setTimestamp();

            await interaction.reply({ embeds: [embed], flags: [Discord.MessageFlags.Ephemeral] });
        }
    }
}
