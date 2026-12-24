# Wati

WhatsApp business workspace and Astra agents: contacts, conversations, leads, campaigns, and templates.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP, regional URLs
- Auth: OAuth sign-in, no API key
- Maturity: Official vendor guide
- Risk: Customer messaging is a sensitive write. Draft and approve before sending.
- Source: https://docs.wati.io/docs/connect-wati-to-your-ai-assistant-mcp

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a Custom Connector named wati: remote streamable HTTP, URL https://mcp.wati.io/mcp, OAuth sign-in. After connecting, list the tools and show me what you can read. Do not send any message without showing me the exact text first.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
