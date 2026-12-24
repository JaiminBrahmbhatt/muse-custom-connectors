# OpenLore

Search and read a self-hosted shared Markdown knowledge base through a restricted read-only MCP server.

- Category: Self-hosted
- Transport: Remote streamable HTTP MCP at your own https://<host>/mcp
- Auth: Bearer token for a dedicated read-only identity, or OAuth
- Maturity: Official project guide
- Risk: You operate a public HTTPS server holding team knowledge. Require auth, scope the identity read-only, and follow the project's production checklist.
- Source: https://openlore.sh/docs/meta-muse/

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector to OpenLore, our team's knowledge server. It is a remote MCP server over Streamable HTTP at https://<my-host>/mcp. Every request needs an Authorization: Bearer token header; ask me for the token through the secure credential flow, not in this chat. The server exposes two tools, shell and list_commands; shell runs a read-only command against a virtual filesystem of Markdown. Connect to it, call list_commands, then run tree and a grep through shell, show me the output, and save the integration as a reusable skill called openlore.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
