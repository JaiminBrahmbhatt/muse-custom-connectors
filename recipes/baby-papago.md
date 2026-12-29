# Baby Papago (Taiwan)

Find nursing rooms, parent-child and accessible toilets, and drinking fountains across Taiwan, with floor, distance and walking directions.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://baby-papago.hanigogoph.workers.dev/mcp
- Auth: None, public and read-only
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in. Your location questions go to the author's hosted server, and facility details come from Taiwan open government data, so check anything important on arrival.
- Source: https://www.threads.com/@yl.sunnyhi/post/DhWfKxFjmrR
- Found via: Found via @yl.sunnyhi on Threads, https://www.threads.com/@yl.sunnyhi/post/DhWfKxFjmrR, 2026-12-25

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named baby-papago for the remote MCP server at https://baby-papago.hanigogoph.workers.dev/mcp over streamable HTTP (public, no sign-in or API key). After connecting, list its tools and test it once by finding a nursing room or parent-child toilet near Taipei Main Station, showing the facility, floor and distance.

Help me finish this setup one step at a time, in plain words. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
