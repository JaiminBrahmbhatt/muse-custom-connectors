# Paperless-ngx

Search and read scanned documents, tags, and correspondents in a self-hosted document manager.

- Category: Self-hosted
- Transport: REST API under /api/
- Auth: Token in Authorization: Token header
- Maturity: Community recipe, unverified
- Risk: Documents are sensitive. Use a dedicated user and token, read-only first.
- Source: https://docs.paperless-ngx.com/api/

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector to my Paperless-ngx at https://<my-host>. REST API under /api/, authenticated with an Authorization: Token header; ask for the token through the secure credential flow. Start read-only: search my documents and show matches. Ask before uploading, tagging, or deleting.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
