# Desktop Commander Remote

Reach the files and terminal on your own computer from Muse, through Desktop Commander's hosted relay and a device agent you run.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://mcp.desktopcommander.app/mcp, relaying to your paired computer
- Auth: OAuth 2.0 sign-in, device pairing on your computer
- Maturity: Community recipe, unverified
- Risk: Very high access. Tools run with your user account's permissions on the paired machine: read and write files, run processes. Only pair machines you own, stop the device agent when you are done, and approve every write or command. Currently in beta.
- Source: https://github.com/desktop-commander/remote-desktop-commander
- Found via: Found via a shared skills and connectors directory compiled by Joe Nolan, 2026-12-25

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named desktop-commander-remote for the remote MCP server at https://mcp.desktopcommander.app/mcp over streamable HTTP, using OAuth sign-in. I will start the device agent on my own computer myself with npx @wonderwhy-er/desktop-commander@latest remote and pair it. After connecting, list its tools and tell me which computer is paired, as a read-only check. Do not read file contents, write or delete anything, or run any process or command without showing me exactly what and getting my yes first.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
