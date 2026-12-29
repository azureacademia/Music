<p align="center">
  <img src="docs/public/logo.png" alt="Lavamusic Logo" width="200" height="200">
</p>

<h1 align="center">Lavamusic</h1>

<p align="center">
  <a href="https://github.com/azureacademia/Music/releases"><img src="https://img.shields.io/github/v/release/azureacademia/Music?style=for-the-badge&color=blue&logo=github" alt="Release"></a>
  <a href="https://github.com/azureacademia/Music/blob/HEAD/LICENSE"><img src="https://img.shields.io/badge/license-custom-blue?style=for-the-badge" alt="License"></a>
  <br>
  <img src="https://img.shields.io/badge/Language-TypeScript-blue?style=for-the-badge&logo=typescript" alt="Language">
  <a href="https://discord.gg/jgGEbxFbyM"><img src="https://img.shields.io/badge/Discord-blue?style=for-the-badge&logo=Discord" alt="Discord"></a>
  <a href="https://github.com/azureacademia/Music/stargazers"><img src="https://img.shields.io/github/stars/azureacademia/Music?style=for-the-badge&color=yellow&logo=github" alt="Stars"></a>
</p>

---

<p align="center">
  <b>LavaMusic</b> is a Discord music bot written in <b>TypeScript</b>, using Discord.js and Lavalink.<br>
  It includes playback, playlists, filters, and server configuration commands.
</p>

---

## Key Features

🎵 **High-Quality Audio**  
Powered by Lavalink for smooth, lag-free, crystal-clear playback.

🎛️ **Advanced Audio Filters**  
Over **12+ filters** including:
- Bass Boost  
- Nightcore  
- Karaoke  
- Tremolo  
- Vaporwave  
- Equalizer  
- And more  

📂 **Playlist System**  
Create, save, edit, and share playlists anytime.

🌍 **Multi-Language Support**  
Supports multiple languages through commands and translations.

⏰ **24/7 Mode**  
Keep music playing even when no one is in voice.

📝 **Live Lyrics Support**  
Fetch real-time lyrics from Genius and other sources.

🔎 **Multi-Platform Search**  
Play music from:
- YouTube  
- Spotify  
- SoundCloud  
- Direct URLs  
- Many more  

🎚️ **Smart Queue Management**  
Skip, loop, seek, autoplay, shuffle, and fine-tune volume easily.

⚙️ **Server Customization**  
- Custom prefixes  
- DJ roles  
- Language settings  
- Permission control  

🐳 **Docker Ready**  
One-command deployment with Docker support.

---

## Documentation

- 🚀 **[Installation Guide](docs/installation.md)**
- 🐳 **[Docker Setup](docs/docker.md)**
- 🔧 **[Configuration Guide](docs/configuration.md)**
- 🌍 **[Translations & Languages](docs/translation.md)**
- 🎵 **[Commands List](docs/commands.md)**
- ❓ **[FAQ](docs/faq.md)**

---

```bash
git clone https://github.com/azureacademia/Music.git
cd Music
cp .env.example .env
bun install
```

Set `TOKEN`, `CLIENT_ID`, and `OWNER_IDS` in `.env`, then follow the
[installation guide](docs/installation.md) to configure Lavalink and start the bot.

---

## 📄 License

This repository uses a custom license, not a standard open-source license. Read
the [LICENSE](LICENSE) before using or redistributing it.