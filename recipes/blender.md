# Blender (MCP for Blender)

Describe a 3D scene and Muse builds and edits it in your own Blender through the MCP for Blender addon.

- Category: Community package
- Transport: Local MCP server (uvx mcp-for-blender) talking to the Blender addon socket on port 9876, reached over your tailnet
- Auth: None. The addon socket has no authentication or encryption
- Maturity: Community recipe, unverified
- Risk: High. Anyone who can reach the addon port can run Python inside Blender. Keep it on localhost or a private tailnet only, never expose or port-forward it, and save your work before Muse edits a scene.
- Source: https://github.com/ahujasid/mcp-for-blender
- Found via: Found via @wm_maull on Threads, https://www.threads.com/@wm_maull/post/DgybbyYkxmu, 2026-12-25

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named blender so you can work in my Blender. I will install the MCP for Blender addon from https://github.com/ahujasid/mcp-for-blender myself, enable it, and start its server; my computer is reachable on my tailnet at <my-host>. Run the mcp-for-blender MCP server on your side with BLENDER_HOST set to that host and BLENDER_PORT 9876. The addon socket has no authentication, so only ever connect over my private tailnet, never a public address. First verify read-only by listing the objects in my current scene. Do not create, change or delete anything, and do not run arbitrary Python, until I ask.

Guide me through this one step at a time, in plain words. Read the current steps at https://github.com/ahujasid/mcp-for-blender first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <my-host> is still above, ask me for it before you build anything and help me find it: it's the Tailscale name of the computer that runs Blender, such as alex-pc.alex.ts.net. Names with alex are made up, so never use them. You can't reach an address that only works in my home. If you can't connect, help me set up Tailscale on that device or another computer there. Never leave it open to the internet without a login. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
