# YouTube comments

Read your channel stats and new comments, and sort which ones need a reply. Runs on your own Cloudflare account.

- Category: Self-hosted
- Transport: Streamable HTTP MCP at https://youtube-mcp-worker.<you>.workers.dev/mcp
- Auth: Bearer token you create, plus your own YouTube Data API key on the server
- Maturity: Community recipe, unverified
- Risk: Low when read-only. Leave the optional OAuth part off unless you want Muse to reply as your channel.
- Source: https://github.com/dieguesmosken/youtube-mcp-worker-muse
- Found via: Found on GitHub, 2026-12-24

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named youtube for my own remote MCP server at https://youtube-mcp-worker.<you>.workers.dev/mcp over streamable HTTP. It is my own copy of https://github.com/dieguesmosken/youtube-mcp-worker-muse. Every request needs an Authorization: Bearer token header; ask me for the token through the secure credential flow, not in this chat. After connecting, list its tools, then show new comments on my recent videos grouped into questions, requests, praise, criticism, and spam. Do not reply to or moderate anything until I ask.

Help me finish this setup one step at a time, in plain words. I need my own copy running first. If I don't have one, walk me through it: I need a free Cloudflare account and Node.js on my computer. Give me the commands from the repo's README one at a time and check each result: npm install, npx wrangler secret put for YOUTUBE_API_KEY and MCP_AUTH_TOKEN, then npx wrangler deploy. Your secure form gets the MCP_AUTH_TOKEN I made up. The YouTube key goes only to Cloudflare. If <you> is still in this message, I haven't filled it in: it is my Cloudflare name, the alex part of youtube-mcp-worker.alex.workers.dev. Ask me for it before you build anything, and help me if I'm not sure. Names with alex are made-up examples, so never use them. If I don't have the key, token or login for YouTube comments yet, check its current instructions and tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
