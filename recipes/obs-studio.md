# OBS Studio

Build and switch OBS scenes, sources and transitions by describing them, through the obs-websocket server built into OBS.

- Category: Self-hosted
- Transport: obs-websocket v5 protocol at ws://<my-host>:4455, reached over your tailnet
- Auth: OBS WebSocket server password, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Live output. Muse could switch scenes, mute sources, or start and stop a stream or recording. Keep authentication on, reach OBS only over your tailnet, never port-forward 4455, and approve before anything goes live.
- Source: https://github.com/obsproject/obs-websocket
- Found via: Found via @itswilberino on Threads, https://www.threads.com/@itswilberino/post/DhQ8WZqk75X, 2026-12-25

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named obs-studio for my OBS Studio. I have enabled the WebSocket server in OBS under Tools, WebSocket Server Settings, with authentication on, and my computer is reachable on my tailnet at <my-host> on port 4455. It speaks the obs-websocket v5 protocol. Ask me for the server password through the secure credential flow, never in this chat. First verify read-only by listing my scenes and the current program scene. Do not switch scenes, change sources, or start or stop streaming or recording until I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
