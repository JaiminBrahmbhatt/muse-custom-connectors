# Postiz

Plan and schedule social posts across the channels you connect in Postiz.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.postiz.com/mcp-oauth-dynamic
- Auth: OAuth sign-in, no API key
- Maturity: Official vendor guide
- Risk: Public posting. Approve the exact text, channel and time before anything is scheduled.
- Source: https://postiz.com/blog/meta-muse-ai-connectors-schedule-social-media-posts
- Found via: Found via shipwithmuse.live, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named postiz for the remote MCP server at https://mcp.postiz.com/mcp-oauth-dynamic over streamable HTTP, using OAuth sign-in. Send me the sign-in link so I can approve it. After connecting, list my connected channels. Do not schedule or publish anything without showing me the exact text, channel, and time first.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
