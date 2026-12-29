# Splitwise

See balances and shared expenses, and add an expense after you approve it. Needs Splitwise Pro.

- Category: Community package
- Transport: REST API at https://secure.splitwise.com/api/v3.0
- Auth: API key as Bearer token
- Maturity: Community package, code reviewed
- Risk: Medium. The key has full account access. The helper previews each expense and needs your approval. Reviewed at the pinned commit only.
- Source: https://github.com/alwynispat/muse-splitwise-connector
- Found via: Found on GitHub, 2026-12-24

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Install the custom connector in this repo for me: https://github.com/alwynispat/muse-splitwise-connector at commit 6a95e93e3116b6c9988075c1b139e1a9caec94a2. Follow its README and put it at ~/workspace/custom-connectors/custom.splitwise/. Then ask me for my Splitwise API key through the secure credential flow; do not ask me to paste it in chat. The only API host is secure.splitwise.com, with the key sent as an Authorization: Bearer header. Verify by reading my current user and balances. Never create or delete an expense without showing me the exact details and getting my yes.

Help me finish this setup one step at a time, in plain words. If I don't have the key, token or login for Splitwise yet, check its current instructions and tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
