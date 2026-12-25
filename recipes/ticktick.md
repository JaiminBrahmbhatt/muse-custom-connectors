# TickTick

Read, create and complete your TickTick tasks, lists and habits.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.ticktick.com
- Auth: OAuth sign-in, or Bearer token
- Maturity: Community recipe, unverified
- Risk: Medium. Muse can change and complete tasks. Start read-only.
- Source: https://help.ticktick.com/articles/7438129581631995904
- Found via: Found via @PositiveInvst on X, https://x.com/PositiveInvst/status/2099328392894022072, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named ticktick for TickTick's official remote MCP server at https://mcp.ticktick.com over streamable HTTP, using OAuth sign-in. Open the sign-in so I can approve it. After connecting, list its tools and show me today's tasks. Do not create, change, complete, or delete anything until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
