# Linear

Search and read your Linear issues, projects and comments.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.linear.app/mcp/readonly
- Auth: OAuth sign-in
- Maturity: Community recipe, unverified
- Risk: Work data. This prompt uses the read-only address, so Muse cannot change anything in Linear.
- Source: https://linear.app/docs/mcp
- Found via: Found via a Reddit demo listed on shipwithmuse.live, https://shipwithmuse.live/builds/linear-connector-built-by-muse-in-under-a-minute, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named linear for the remote MCP server at https://mcp.linear.app/mcp/readonly over streamable HTTP, using OAuth sign-in. Use exactly this read-only address. Open the sign-in so I can approve it, then list its tools and show me the open issues assigned to me.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
