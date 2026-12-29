# Vinted

Watch Vinted for new secondhand listings matching your items, sizes and price caps, with alerts. You do the buying.

- Category: Community package
- Transport: Public Vinted search pages watched by Muse; no official API
- Auth: None for watching public listings; your own Vinted account for buying
- Maturity: Community recipe, unverified
- Risk: No official API. Automation can break Vinted terms and risk an account ban: watch and alert only, no auto-buying, no bulk scraping, human pace.
- Source: https://www.vinted.com/
- Found via: Requested by @offmybach on GitHub, https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues/14, 2026-12-27

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named vinted that watches Vinted for deals. Ask me which items, brands, sizes, condition and maximum price to watch, and which Vinted country site I use. Check public search results at a human pace a few times a day and alert me with title, price, size, condition, seller rating and link when a new listing matches. Verify first by showing me five current matches for one search I name. Never log in as me, never auto-buy, message sellers or make offers, and never scrape in bulk: Vinted has no official API and automation can get an account banned. I do the buying myself.

Help me finish this setup one step at a time, in plain words. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
