# n8n

Search and run explicitly enabled n8n workflows through its instance-level MCP server.

- Category: Self-hosted
- Transport: Streamable HTTP MCP at https://<n8n-host>/mcp-server/http
- Auth: OAuth preferred, or personal MCP access token
- Maturity: Community recipe, unverified
- Risk: Workflows can do anything their credentials allow. Expose few, prefer OAuth, keep n8n updated.
- Source: https://docs.n8n.io

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named n8n for the remote MCP server at https://<my-n8n-host>/mcp-server/http using OAuth sign-in. List the workflows exposed to MCP; do not run or edit any workflow until I ask.

Guide me through this one step at a time, in plain words. Read the current steps at https://docs.n8n.io first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <my-n8n-host> is still above, ask me for it before you build anything and help me find it: it's the address I open n8n at, such as n8n.alex.ts.net. Names with alex are made up, so never use them. You can't reach an address that only works in my home. If you can't connect, help me set up Tailscale on that device or another computer there, or a Cloudflare Tunnel with the app's own login on. Never leave it open to the internet without a login. When it's time to sign in, send me the secure sign-in link and tell me what I'm allowing. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
