import mysql from "mysql";
import Discord from "discord.js";


export class Database {
    private connection: mysql.Connection;

    constructor() {
        this.connection = mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
        });
    }

    public connect() {
        this.connection.connect((err) => {
            if (err) {
                console.error('Error connecting to the database:', err);
                return;
            }
            console.log('Connected to the database.');
        });
    }


    public checkTables() {
        const createRecruitsTableQuery = `CREATE TABLE IF NOT EXISTS minefo_recruits (
            guild_id VARCHAR(255) NOT NULL,
            server VARCHAR(255) NOT NULL,
            edition ENUM('java', 'bedrock', 'java_bedrock') NOT NULL,
            max_players INT,
            required_role_id VARCHAR(255),
            requires_verification BOOLEAN NOT NULL
        )`;

        this.connection.query(createRecruitsTableQuery, (err) => {
            if (err) {
                console.error('Error creating minefo_recruits table:', err);
            } else {
                console.log('minefo_recruits table is ready.');
            }
        });
    }

    public addRecruit(guildId: Discord.Snowflake, server: string, edition: "java" | "bedrock" | "java_bedrock", maxPlayers: number | null, requiredRoleId: Discord.Snowflake | null | undefined, requiresVerification: boolean) {
        this.checkTables();
console.log("OwO")
        const query = `INSERT INTO minefo_recruits (guild_id, server, edition, max_players, required_role_id, requires_verification) VALUES (?, ?, ?, ?, ?, ?)`;
        const values = [guildId, server, edition, maxPlayers, requiredRoleId, requiresVerification];

        this.connection.query(query, values, (err) => {
            if (err) {
                console.error('Error adding/updating recruit:', err);
            } else {
                console.log('Recruit added/updated successfully.');
            }
        });
    }
}
