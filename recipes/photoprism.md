# PhotoPrism

Search and browse your self-hosted PhotoPrism photo library: recent photos, labels, places and albums.

- Category: Self-hosted
- Transport: REST API at https://<my-host>/api/v1 on your own PhotoPrism server, reached over your tailnet
- Auth: App password as Bearer header, entered through Muse's secure form
- Maturity: Community recipe, unverified
- Risk: Your photo library, including GPS locations and face labels in metadata. Use a read-scoped app password, keep the server tailnet-only, and never run PhotoPrism in public mode. Read-only first; confirm before any delete.
- Source: https://docs.photoprism.app/developer-guide/api/
- Found via: Requested by @lonly.tiger3 on Threads, https://www.threads.com/@jaimin_brahmbhatt_/post/DhYeTl0hip9, 2026-12-25

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named photoprism for my self-hosted PhotoPrism photo library at https://<my-host> (reachable from Muse over my tailnet, for example with Tailscale Serve). Use the PhotoPrism REST API under /api/v1. For auth, walk me through creating an app password in PhotoPrism under Settings, Account, Apps and Devices, with the read scope if offered, and ask me for it through Muse's secure form, never in chat. Send it as a Bearer Authorization header only to my PhotoPrism host. Verify read-only first: fetch my library statistics and my 10 most recent photos (GET /api/v1/photos?count=10) and show me titles and dates. After that I may ask you to search photos by keyword, label, place or date, and to list albums. Do not upload, edit, move, archive or delete any photo or album until I ask, and confirm with me before any delete. Photo metadata can include GPS locations and faces, so treat everything you read as private and do not quote locations or share photos outside our chat unless I ask.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
