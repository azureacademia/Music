# Installation Guide

This guide covers a local Bun installation. For the shortest deployment, use
[Docker Compose](./docker.md).

## Requirements

- [Bun](https://bun.sh/) 1.3 or newer
- Java 17 or newer for a local Lavalink server
- A Discord application and bot token from the [Developer Portal](https://discord.com/developers/applications)

## 1. Download and install

```bash
git clone https://github.com/azureacademia/Music.git
cd Music
bun install
cp .env.example .env
cp Lavalink/example.application.yml Lavalink/application.yml
```

Edit `.env` and replace the example values for:

- `TOKEN`: the bot token (keep it private).
- `CLIENT_ID`: the Discord application's Application ID.
- `OWNER_IDS`: a JSON array of your Discord user ID(s), for example `["123456789012345678"]`.
- `NODES`: for local Lavalink, change the sample host from `lavalink` to `localhost`; for a hosted node, set its host, port, and password accordingly.

In the Discord Developer Portal, enable **Message Content Intent** under **Bot → Privileged Gateway Intents**. Invite the bot to your server with the `bot` and `applications.commands` scopes and the permissions it needs to read and send messages, embed links, and connect and speak in voice channels. The `setup create` command also needs Manage Channels.

## 2. Start Lavalink

The repository includes a Lavalink configuration, not the Lavalink executable. Download the current server JAR and start it in a separate terminal:

```bash
curl -fL https://github.com/lavalink-devs/Lavalink/releases/latest/download/Lavalink.jar \
  -o Lavalink/Lavalink.jar
cd Lavalink
java -jar Lavalink.jar
```

The local bot node uses host `localhost`, port `2333`, and password `youshallnotpass`. Keep those values consistent with `Lavalink/application.yml`. To use Docker for Lavalink instead, follow the [Docker guide](./docker.md) and keep the sample node host as `lavalink`.

## 3. Start the bot

From the project root, run:

```bash
bun run dev
```

For a production build:

```bash
bun run build
bun run start
```

The bot creates or migrates its database automatically on startup. The sample `DATABASE_URL` uses local PGlite storage; no separate database server or manual migration is required.

## 4. Register commands

In a server where the bot is installed, run `!deploy` (or your configured prefix followed by `deploy`) and choose guild deployment to make commands available immediately. Global commands can take longer to appear.

See the [commands guide](./commands.md) and [configuration guide](./configuration.md) for usage and settings.
