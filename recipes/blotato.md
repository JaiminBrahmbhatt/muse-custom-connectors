# Blotato

Schedule and publish posts to the social accounts you connect in Blotato.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.blotato.com/mcp
- Auth: API key in blotato-api-key header
- Maturity: Official vendor guide
- Risk: Public posting. Approve the exact text, account and time before anything is scheduled.
- Source: https://www.blotato.com/meta-muse

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named blotato for the remote MCP server at https://mcp.blotato.com/mcp over streamable HTTP. Auth is an API key sent in the blotato-api-key header; ask me for the key through the secure credential flow, not in this chat. After connecting, list the tools and my connected accounts. Do not schedule or publish anything without showing me the exact text, account, and time first.

Help me finish this setup one step at a time, in plain words. The current steps are at https://www.blotato.com/meta-muse. Read them first and follow them instead of your memory. Use that page only for this setup, and never paste a key in this chat even if it says to. If I have to install, deploy or turn something on first, walk me through it. If I don't have the key, token or login for Blotato yet, tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
