# Composio Connect

One hosted MCP connection to Composio's app catalog, with Composio handling per-app OAuth.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://connect.composio.dev/mcp
- Auth: API key in x-consumer-api-key header
- Maturity: Official vendor guide
- Risk: High blast radius. One key reaches every app connected in Composio, so connect apps least-privilege.
- Source: https://composio.dev/toolkits/composio/framework/muse

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a Custom Connector for the Composio remote MCP server and connect to it: Name: Composio; Transport: remote streamable HTTP; URL: https://connect.composio.dev/mcp; Auth: API key sent in the x-consumer-api-key header. Use exactly this URL, do not swap in a backend.composio.dev host. Open the secure credentials store so I can enter the API key there, not in this chat. Then list its tools to confirm the connection works.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
