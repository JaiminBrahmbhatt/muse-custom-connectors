# Immich

Search and browse a self-hosted photo library: albums, people, and statistics.

- Category: Self-hosted
- Transport: REST API under /api
- Auth: Scoped API key in x-api-key header
- Maturity: Community recipe, unverified
- Risk: Photo library privacy. Scope the key read-only, never All.
- Source: https://api.immich.app

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector to my Immich server at https://<my-host>. It is a REST API under /api authenticated by an API key in the x-api-key header; ask for the key through the secure credential flow. Start read-only: list my albums and search assets. Do not upload, delete, or share anything without asking.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
