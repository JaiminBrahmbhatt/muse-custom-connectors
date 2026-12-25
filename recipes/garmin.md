# Garmin

Ask about your sleep, heart rate, activities and training from Garmin Connect. Unofficial, runs on your own free Cloudflare account.

- Category: Self-hosted
- Transport: Streamable HTTP MCP at https://garmin-mcp-app.<you>.workers.dev/mcp
- Auth: OAuth sign-in on your own server
- Maturity: Official project guide
- Risk: Health data. It stays in your own Cloudflare account. Unofficial, not made by Garmin.
- Source: https://github.com/chenhunghan/garmin-mcp-app
- Found via: Found on GitHub, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Install garmin-mcp-app as a custom connector named garmin. I have already deployed my own copy from https://github.com/chenhunghan/garmin-mcp-app and my Worker is https://garmin-mcp-app.<you>.workers.dev. The MCP endpoint is that address plus /mcp, over streamable HTTP, with OAuth sign-in and dynamic client registration. Setup notes from the author: https://raw.githubusercontent.com/chenhunghan/garmin-mcp-app/main/docs/muse.md. Send me the secure sign-in link; never ask for my Garmin password or passphrase in this chat. Then show me today's briefing. Do not create or change workouts until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
