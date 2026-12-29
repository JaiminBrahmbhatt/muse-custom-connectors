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

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Install garmin-mcp-app as a custom connector named garmin. It runs as my own copy of https://github.com/chenhunghan/garmin-mcp-app at https://garmin-mcp-app.<you>.workers.dev. The MCP endpoint is that address plus /mcp, over streamable HTTP, with OAuth sign-in and dynamic client registration. Setup notes from the author: https://raw.githubusercontent.com/chenhunghan/garmin-mcp-app/main/docs/muse.md. Send me the secure sign-in link; never ask for my Garmin password or passphrase in this chat. Then show me today's briefing. Do not create or change workouts until I ask.

Help me finish this setup one step at a time, in plain words. I need my own copy running first. If I don't have one, walk me through it: open https://deploy.workers.cloudflare.com/?url=https://github.com/chenhunghan/garmin-mcp-app, sign in to a free Cloudflare account, connect GitHub, make up an OWNER_PASSPHRASE that isn't my Garmin password, and deploy. I type the passphrase only on Cloudflare's page and the sign-in page. If <you> is still in this message, I haven't filled it in: it is my Cloudflare name, the alex part of garmin-mcp-app.alex.workers.dev. Ask me for it before you build anything, and help me if I'm not sure. Names with alex are made-up examples, so never use them. When it's time to sign in, send me the secure sign-in link and tell me what I'm allowing. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
