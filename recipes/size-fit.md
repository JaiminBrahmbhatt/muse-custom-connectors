# Size Fit Profile

Remember your clothing and shoe sizes per brand and convert AU, US, UK and EU sizes when shopping.

- Category: Community package
- Transport: Size profile kept by Muse, no external service
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. Fit guidance is only as good as the sizes you record and brand charts vary; treat recommendations as a starting point, not a guarantee.
- Source: https://muse-custom-connectors.vercel.app/#size-fit
- Found via: Requested by a commenter on Reddit, https://www.reddit.com/r/MuseAgent/s/6FZy6V55E5, 2026-12-26

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named size-fit that remembers my clothing and shoe sizes. Ask me for: shoe size and width, tops, bottoms, dress size if relevant, height, and any brands whose fit I already know (for example, size 10 in one brand, 12 in another), plus whether I prefer snug, regular or relaxed fit. Store that profile and use it whenever I shop: convert between AU, US, UK and EU sizes, compare against the brand's own size chart when you can fetch it, and tell me which size to order and how confident you are. When I report that something fit well or badly, update the profile. Verify setup by showing me my saved profile and converting my shoe size across AU, US, UK and EU. Never share my measurements outside our chat.

Help me finish this setup one step at a time, in plain words. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
