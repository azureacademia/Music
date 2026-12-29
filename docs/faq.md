# Frequently Asked Questions (FAQ)

Find answers to common questions and solutions to frequent issues below.

---

## General

### What are the usage terms?

This repository has a custom license. Public or commercial use requires a paid license; private non-commercial use is allowed under the terms described in `LICENSE`. Review that file before using or redistributing the project.

### Which audio sources are supported?

We support YouTube, Spotify, SoundCloud, Apple Music, and direct file links (MP3, WAV, FLAC, etc.).

---

## Troubleshooting

### The bot is online but not playing music

* **Check Lavalink**: Ensure your Lavalink server is active (default: `localhost:2333` locally, or `lavalink:2333` in Docker Compose).
* **Verify Credentials**: Double-check the Lavalink password in both `.env` and `application.yml`.
* **Check Permissions**: Ensure the bot has `Connect` and `Speak` permissions in your voice channel.

### Why is the music lagging or skipping?

Lag is typically caused by:

* Insufficient CPU/Memory on the host machine.
* Slow network connection between the bot and Lavalink or Lavalink and the audio source.
* Using an overloaded public Lavalink node. We highly recommend hosting your own node.

### "Permission Denied" errors

Ensure the bot has the following mandatory permissions:

* `View Channels`
* `Send Messages`
* `Embed Links`
* `Connect`
* `Speak`

---

## Configuration

### How do I change the prefix?

You can update the `PREFIX` variable in your `.env` file or use the `/prefix set` command if you have administrator permissions.

### How do I setup DJ roles?

Use the `/dj add <role>` command to register roles that can control the music player (skip, pause, stop, etc.).

---

::: tip STILL STUCK?
If your question isn't answered here, join our community on [Discord](https://discord.gg/jgGEbxFbyM) for instant support!
:::
