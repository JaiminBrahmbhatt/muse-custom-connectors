# n8n

Search and run explicitly enabled n8n workflows through its instance-level MCP server.

- Category: Self-hosted
- Transport: Streamable HTTP MCP at https://<n8n-host>/mcp-server/http
- Auth: OAuth preferred, or personal MCP access token
- Maturity: Community recipe, unverified
- Risk: Workflows can do anything their credentials allow. Expose few, prefer OAuth, keep n8n updated.
- Source: https://docs.n8n.io

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named n8n for the remote MCP server at https://<my-n8n-host>/mcp-server/http using OAuth sign-in. List the workflows exposed to MCP; do not run or edit any workflow until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
