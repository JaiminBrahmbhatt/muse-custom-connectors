# HathiTrust

Look up books by ISBN, OCLC or LCCN to check HathiTrust holdings and whether a work is public domain.

- Category: Hosted API
- Transport: HTTPS API at https://catalog.hathitrust.org/api/volumes
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low, but narrow: the Bibliographic API only looks up known identifiers such as ISBN, OCLC and LCCN. There is no keyword search and no full-text access through this API; the old Data API was retired in 2024. Use it to check holdings and rights, not to discover or read books.
- Source: https://www.hathitrust.org/member-libraries/resources-for-librarians/data-resources/bibliographic-api/
- Found via: Found via free education and books research, 2026-12-30

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named hathitrust using the HathiTrust Bibliographic API at https://catalog.hathitrust.org/api/volumes, no account or key needed. Verify read-only first by looking up an ISBN I give you, for example 9780140449136, and showing the title, holdings and rights status. Be honest about limits: this API only resolves identifiers like ISBN, OCLC and LCCN, with no keyword search and no full-text reading. Use it to tell me whether a work is public domain and which libraries hold it, and suggest Open Library or Project Gutenberg for discovery and reading.

Guide me through this one step at a time, in plain words. Read the current steps at https://www.hathitrust.org/member-libraries/resources-for-librarians/data-resources/bibliographic-api/ first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
