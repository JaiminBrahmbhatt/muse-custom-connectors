# FODMAP Checker

Check foods against an open low-FODMAP database with portion guidance and swaps, no account needed.

- Category: Community package
- Transport: Public JSON food database fetched directly by Muse
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Health-adjacent guidance from a community dataset, not Monash University data and not medical advice. Portions matter and tolerances vary; confirm important decisions in the Monash FODMAP app or with a dietitian.
- Source: https://github.com/ts-sz/fodmap-data
- Found via: Requested by a commenter on Reddit, https://www.reddit.com/r/MuseAgent/s/6FZy6V55E5, 2026-12-26

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named fodmap-checker. Fetch the open low-FODMAP food database from https://raw.githubusercontent.com/ts-sz/fodmap-data/refs/heads/main/fodmap.json fresh when I ask about a food, and answer from that data: rating, safe portion if listed, which FODMAP groups are the issue, and a low-FODMAP swap. If a food is not in the database, say so plainly instead of guessing. Remind me when it matters that this is a community dataset, not the Monash University app, and not medical advice; for elimination or reintroduction decisions I should check Monash or my dietitian. Verify setup by checking garlic, onion and firm tofu and showing me the three answers. You may also scan a recipe or shopping list I paste and flag likely high-FODMAP ingredients with swaps.

Help me finish this setup one step at a time, in plain words. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
