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

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named youtube for my own remote MCP server at https://youtube-mcp-worker.<you>.workers.dev/mcp over streamable HTTP. I deployed it from https://github.com/dieguesmosken/youtube-mcp-worker-muse. Every request needs an Authorization: Bearer token header; ask me for the token through the secure credential flow, not in this chat. After connecting, list its tools, then show new comments on my recent videos grouped into questions, requests, praise, criticism, and spam. Do not reply to or moderate anything until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
