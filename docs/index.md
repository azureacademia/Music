---
layout: home

hero:
  name: "LavaMusic"
  text: "The Next Generation of Music"
  tagline: "Experience crystal-clear audio with a powerful, fast, and feature-rich Discord bot."
  image:
    src: /logo.png
    alt: LavaMusic Logo
  actions:
    - theme: brand
      text: Get Started
      link: /installation
    - theme: alt
      text: Read Guide
      link: /installation#1-download-and-install
    - theme: alt
      text: Configuration
      link: /configuration

features:
  - icon: ⚡
    title: Extreme Performance
    details: Built on Bun for lightning-fast command processing and low latency music playback.
  - icon: 🎵
    title: High-Fidelity Audio
    details: Play tracks through configured Lavalink sources such as YouTube and SoundCloud.
  - icon: 🌍
    title: Global Support
    details: Localized in more than 20 languages.
  - icon: 🛠️
    title: Developer Choice
    details: Customizable and deployable with Docker or a local Bun setup.
  - icon: 🎮
    title: Interactive UI
    details: Clean, responsive interface with easy-to-use buttons and intuitive commands.
  - icon: 🗃️
    title: Persistent Data
    details: Store guild settings and playlists using PGlite, SQLite, or PostgreSQL.
---

## Setup in 3 Simple Steps

Install the bot and its dependencies, configure a Discord bot and Lavalink node, then start the application:

1. **Clone and install**: `git clone https://github.com/azureacademia/Music.git && cd Music && bun install`
2. **Configure**: `cp .env.example .env` and set your Discord credentials and owner ID.
3. **Run**: Start Lavalink, then follow the [installation guide](/installation) to start and register the bot.

::: tip NEW TO THIS?
Check out our [Beginner's Installation Guide](/installation) for a detailed, step-by-step walkthrough.
:::

---

## Why LavaMusic?

LavaMusic is designed for server owners who care about quality. We prioritize stability, speed, and ease of use.

### Powerful Integrations

Sync with Spotify, SoundCloud, and YouTube seamlessly. Import your favorite playlists and share them with your community.

### Advanced Customization

Control everything from DJ roles and volume limits to custom server prefixes. Make the bot truly yours.

### Secure & Reliable

Built with TypeScript and Drizzle ORM, with persistent database options and migration on startup.

---

::: warning NEED HELP?
Join our community on [Discord](https://discord.gg/jgGEbxFbyM) for support.
:::

<div style="display: flex; justify-content: center; gap: 20px; margin-top: 50px; opacity: 0.8;">
  <a href="https://github.com/azureacademia/Music">GitHub</a>
  <a href="https://discord.gg/jgGEbxFbyM">Support</a>
</div>
