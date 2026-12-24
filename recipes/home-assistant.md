# Home Assistant

Read and control exposed smart-home entities through Home Assistant's built-in MCP server.

- Category: Self-hosted
- Transport: Streamable HTTP MCP at https://<ha-host>/api/mcp
- Auth: OAuth sign-in
- Maturity: Community recipe, unverified
- Risk: Physical-world writes. Expose only intended entities; keep locks, garage, and alarm unexposed.
- Source: https://www.home-assistant.io/integrations/mcp_server

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named home-assistant for the remote MCP server at https://<my-ha-host>/api/mcp using OAuth sign-in. After connecting, list tools and read the state of my exposed entities; do not control anything until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
