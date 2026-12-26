# Gemini API

Ask Google's Gemini models for a second opinion through a free AI Studio key, with per-model daily limits on the free tier.

- Category: Hosted API
- Transport: REST API at https://generativelanguage.googleapis.com/v1beta/openai (OpenAI-compatible)
- Auth: API key as a Bearer token in the Authorization header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Free-tier content may be used to improve Google's products, so keep private material out. Daily request caps are per model and per project; linking a billing account moves you to paid usage, so check before enabling billing.
- Source: https://ai.google.dev/gemini-api/docs/openai
- Found via: Added 2026-12-25 after a free-tier comparison for second-opinion models

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named gemini for the Gemini API OpenAI-compatible endpoint at https://generativelanguage.googleapis.com/v1beta/openai. Auth is my AI Studio API key sent as a Bearer token in the Authorization header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to generativelanguage.googleapis.com. Verify by listing models from GET /models, then, only if I say yes, send one short test message to a Flash-Lite model. Stay on free-tier models unless I approve a paid one, warn me that free-tier content may be used to improve Google's products, and never enable billing or change project settings.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
