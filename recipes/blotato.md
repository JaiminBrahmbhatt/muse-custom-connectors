# Blotato

Schedule and publish posts to the social accounts you connect in Blotato.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.blotato.com/mcp
- Auth: API key in blotato-api-key header
- Maturity: Official vendor guide
- Risk: Public posting. Approve the exact text, account and time before anything is scheduled.
- Source: https://www.blotato.com/meta-muse

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named blotato for the remote MCP server at https://mcp.blotato.com/mcp over streamable HTTP. Auth is an API key sent in the blotato-api-key header; ask me for the key through the secure credential flow, not in this chat. After connecting, list the tools and my connected accounts. Do not schedule or publish anything without showing me the exact text, account, and time first.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
