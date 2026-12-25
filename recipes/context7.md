# Context7

Look up current documentation and code examples for programming libraries.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.context7.com/mcp
- Auth: None needed at low limits, optional API key as Bearer token
- Maturity: Community recipe, unverified
- Risk: Low. Read-only public docs. Your questions go to Context7, so leave private code out.
- Source: https://github.com/upstash/context7
- Found via: Found via keeptheworkflowllc-cmd/muse-custom-connectors on GitHub, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named context7 for the remote MCP server at https://mcp.context7.com/mcp over streamable HTTP. It works without a key at low limits; if I want higher limits later, ask me for an API key through the secure credential flow and send it as an Authorization: Bearer header. After connecting, list its tools and look up the docs for one library I name.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
