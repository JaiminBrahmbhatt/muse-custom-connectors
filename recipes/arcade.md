# Arcade

One gateway that gives Muse the app tools you choose in Arcade, with Arcade handling sign-in for each app.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://api.arcade.dev/mcp/<your-gateway-slug>
- Auth: OAuth sign-in
- Maturity: Official vendor guide
- Risk: High blast radius. Muse can use every tool you put in the gateway, so start with a few read-only ones.
- Source: https://www.arcade.dev/blog/connect-meta-muse-mcp-gateway/

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named arcade for the remote MCP server at https://api.arcade.dev/mcp/<your-gateway-slug> over streamable HTTP, using OAuth sign-in. Open the sign-in so I can approve it. After connecting, list the tools and tell me which ones only read and which ones can change something. Do not run any tool that sends, changes, or deletes anything until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
