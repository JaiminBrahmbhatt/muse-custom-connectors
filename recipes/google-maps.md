# Google Maps

Search places, compute routes and check weather with Google Maps data.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mapstools.googleapis.com/mcp
- Auth: API key in X-Goog-Api-Key header
- Maturity: Community recipe, unverified
- Risk: Billing. It needs a Google Cloud project with billing on, so restrict the key to this API and set a quota.
- Source: https://developers.google.com/maps/ai/grounding-lite
- Found via: Found via @29meat_ai on X, https://x.com/29meat_ai/status/2130152125649097205, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named google-maps for Google's Maps Grounding Lite remote MCP server at https://mapstools.googleapis.com/mcp over streamable HTTP. Auth is an API key sent in the X-Goog-Api-Key header; ask me for the key through the secure credential flow, not in this chat. After connecting, list its tools and find three cafes near <a place>, with links.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
