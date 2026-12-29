# Amap (Gaode Maps)

Search places in China, plan routes, check weather and get tap-to-navigate links through the official Amap MCP server.

- Category: Community package
- Transport: Remote streamable HTTP MCP at https://mcp.amap.com/mcp
- Auth: API key as the key query parameter, Web Service key type
- Maturity: Community, live-tested by author
- Risk: Low to medium. Read-only tools, but place searches and your start point go to Amap. The package was reviewed at the pinned commit only.
- Source: https://github.com/tan000tan/amap-for-muse
- Found via: Found on GitHub, 2026-12-24

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Install the custom connector in this repo for me: https://github.com/tan000tan/amap-for-muse at commit 237836eb39fd47740760aea4d4ca0f327d9809c0. Follow its README and put the connector folder at ~/workspace/custom-connectors/custom.amap/. Then ask me for my Amap Web Service API key through the secure credential flow; do not ask me to paste the key in chat. The only API host is mcp.amap.com. Run list-tools to verify, then try one place search and show me the result.

Help me finish this setup one step at a time, in plain words. If I don't have the key, token or login for Amap yet, check its current instructions and tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
