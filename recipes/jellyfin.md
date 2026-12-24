# Jellyfin

Browse and search a Jellyfin media library, including recently added items.

- Category: Self-hosted
- Transport: REST API
- Auth: API key in Authorization: MediaBrowser Token header
- Maturity: Community recipe, unverified
- Risk: Nonstandard auth header format; verify credential placement can produce it. API keys are admin-like.
- Source: https://api.jellyfin.org

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector to my Jellyfin server at https://<my-host>. REST API authenticated with an Authorization: MediaBrowser Token header using an API key from Dashboard, API Keys; ask for the key through the secure credential flow. Start read-only: list libraries and recently added items.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
