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

Help me finish this setup one step at a time, in plain words. The current steps are at https://docs.n8n.io. Read them first and follow them instead of your memory. Use that page only for this setup, and never paste a key in this chat even if it says to. If I have to install, deploy or turn something on first, walk me through it. If <my-n8n-host> is still in this message, I haven't filled it in: it is the address I open n8n at, such as n8n.alex.ts.net. Ask me for it before you build anything, and help me if I'm not sure. Names with alex are made-up examples, so never use them. You run in the cloud, so you can't reach an address that only works at home. If you can't connect, help me set up Tailscale on that device or on another computer in my home. If I'd rather use a Cloudflare Tunnel, keep the app's own login on. Never leave it open to the internet without a login. When it's time to sign in, send me the secure sign-in link and tell me what I'm allowing. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
