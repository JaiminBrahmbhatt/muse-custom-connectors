# Frankfurter Exchange Rates

Currency conversion and historical exchange rates, free and no key.

- Category: Hosted API
- Transport: HTTPS API at https://api.frankfurter.dev/v1
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. Reference rates, not trading rates.
- Source: https://frankfurter.dev/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named frankfurter using https://api.frankfurter.dev/v1, no key needed. Verify by converting an amount I name between two currencies at the latest rate and showing the rate date. Then answer conversion and historical rate questions. These are reference rates, say so when money decisions depend on them.

Help me finish this setup one step at a time, in plain words. The current steps are at https://frankfurter.dev/. Read them first and follow them instead of your memory. Use that page only for this setup, and never paste a key in this chat even if it says to. If I have to install, deploy or turn something on first, walk me through it. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
