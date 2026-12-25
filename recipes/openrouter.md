# OpenRouter

Ask hundreds of AI models from many providers through one OpenRouter key, for a second opinion or a cheaper model for a job.

- Category: Hosted API
- Transport: REST API at https://openrouter.ai/api/v1
- Auth: API key as Authorization: Bearer header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Metered spend. Anyone with the key can spend your credits, and prompts go to the model provider you pick. Set a credit limit on the key, prefer free or cheap models, and keep private material out unless you mean to share it.
- Source: https://learn.openrouter.ai/courses/first-request/make-a-request
- Found via: Found via a shared skills and connectors directory compiled by Joe Nolan, 2026-12-25

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named openrouter for the OpenRouter API at https://openrouter.ai/api/v1. Auth is my API key sent as an Authorization: Bearer header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to openrouter.ai. Verify by listing a few models from GET /models, then, only if I say yes, send one short test message to a free model. Before any paid model call, tell me the model and rough cost and get my yes. Never buy credits or change key limits.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
