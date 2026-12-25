# Resend

Send email from your own verified domain through Resend, and check what was sent.

- Category: Hosted API
- Transport: REST API at https://api.resend.com
- Auth: API key as Authorization: Bearer header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Sending as you. Use a sending_access key limited to one domain, not full access. Muse should show you the exact recipient, subject and text and get your yes before every send, especially batch sends.
- Source: https://resend.com/docs/api-reference/introduction
- Found via: Found via a shared skills and connectors directory compiled by Joe Nolan, 2026-12-25

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named resend for the Resend API at https://api.resend.com. Auth is my API key sent as an Authorization: Bearer header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to api.resend.com. I will create a sending_access key limited to my verified domain. Verify by sending one test email to my own address, but only after showing me the exact from, to, subject and text and getting my yes. Never send, schedule or batch any other email without that same approval.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
