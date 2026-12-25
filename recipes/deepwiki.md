# DeepWiki

Ask questions about any public GitHub repository and get answers from its generated docs.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.deepwiki.com/mcp
- Auth: None, public repositories only
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in. Answers are AI-generated, so check important ones against the code.
- Source: https://docs.devin.ai/work-with-devin/deepwiki-mcp
- Found via: Found via @Akki_AI7 on X, https://x.com/Akki_AI7/status/2125511159860052117, 2026-12-24

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named deepwiki for the remote MCP server at https://mcp.deepwiki.com/mcp over streamable HTTP (public, no sign-in or API key). After connecting, list its tools and explain in three plain sentences what this repository does: <owner/repo>.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
