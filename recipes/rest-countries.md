# REST Countries

Country facts for travel: currency, language, calling code, timezones, borders.

- Category: Hosted API
- Transport: HTTPS API at https://restcountries.com/v3.1
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in.
- Source: https://restcountries.com/
- Found via: Added 2026-12-26 from an open APIs and self-hosted shortlist

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named rest-countries using https://restcountries.com/v3.1, no key needed. Verify by looking up a country I name: capital, currency, languages, calling code and timezones. Then answer travel fact questions and compare countries when I ask.

Guide me through this one step at a time, in plain words. Read the current steps at https://restcountries.com/ first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
