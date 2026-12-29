# Docker Deployment

Docker is the easiest way to get LavaMusic up and running with a single command. It handles all dependencies, databases, and networking for you.

---

## Prerequisites

Before starting, ensure you have the following installed:

* **[Docker](https://docs.docker.com/get-started/get-docker/)**
* **[Docker Compose](https://docs.docker.com/compose/install/)**

---

## Quick Start

### 1. Prepare configuration

Clone the repository, then create the configuration files:

```bash
git clone https://github.com/azureacademia/Music.git
cd Music
cp .env.example .env
cp Lavalink/example.application.yml Lavalink/application.yml
```

Set `TOKEN`, `CLIENT_ID`, and `OWNER_IDS` in `.env`. For this Docker setup, leave the sample `NODES` host as `lavalink`. Enable **Message Content Intent** in the Discord Developer Portal.

### 2. Launch with profiles

#### Standard setup (recommended)

This launches the bot and a local Lavalink node. The bot uses PGlite by default and stores its data in the persistent `lavamusic-pgdata` Docker volume.

```bash
docker compose --profile lavalink up -d
```

#### External Lavalink

If you use a hosted Lavalink node, set its connection details in `NODES` in `.env`, then start only the bot:

```bash
docker compose up -d
```

#### PostgreSQL

To use the included PostgreSQL service, change `DATABASE_URL` in `.env` to `postgresql://lavamusic:YOUR_PASSWORD@postgres:5432/lavamusic` and set `POSTGRES_PASSWORD` to the same password. Then start the services:

```bash
docker compose --profile postgres up -d
```

To run PostgreSQL and local Lavalink together, use `--profile all`. Change `POSTGRES_PASSWORD` from its local-development default before deploying outside a trusted environment.

Compose builds the bot image from this checkout, so local changes are included when you run `docker compose up`. To use a published image instead, remove `build: .` from the `lavamusic` service. For updates from the registry, run `docker compose pull` followed by `docker compose up --no-build -d --force-recreate`.

---

## Maintenance

### Updating the Bot

To update to the latest version of LavaMusic, use the following commands:

```bash
docker compose pull
docker compose up --no-build -d --force-recreate
```

*Note: use the same profile(s), such as `--profile lavalink`, that you used during initial setup.*

---

## Technical Notes

### Persistence

PGlite data is stored in the named `lavamusic-pgdata` Docker volume. PostgreSQL data is stored in `./lavamusic-postgres`.

### Environment Variables

Most configuration can be done directly in the `.env` file. Docker Compose will automatically inject these into the container environments.

::: info NEED HELP?
If you encounter any issues with Docker, feel free to join our [Support Server](https://discord.gg/jgGEbxFbyM) for assistance!
:::
