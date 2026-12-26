# Cloudflare Workers AI

Run open models on Cloudflare's GPUs with 10,000 free Neurons a day on every account; on the free plan the cap just errors, no surprise bill.

- Category: Hosted API
- Transport: REST API at https://api.cloudflare.com/client/v4/accounts/<account-id>/ai/v1 (OpenAI-compatible)
- Auth: Scoped API token as a Bearer token in the Authorization header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Use a token scoped to Workers AI only, never a global API key. On Workers Paid, usage past the free daily Neurons is billed, and some frontier models need a paid plan. Muse also has an official Cloudflare connector for managing your account; this recipe is inference only.
- Source: https://developers.cloudflare.com/workers-ai/configuration/open-ai-compatibility/
- Found via: Added 2026-12-25 after a free-tier comparison for second-opinion models

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named cloudflare-workers-ai for Cloudflare Workers AI at https://api.cloudflare.com/client/v4/accounts/<account-id>/ai/v1. Ask me for my account ID and a Workers AI scoped API token through the secure credential flow, never in this chat, and only ever send the token to api.cloudflare.com. Verify by listing models, then, only if I say yes, send one short test message to a small free-plan model. Prefer small models to stretch the 10,000 free Neurons a day, tell me when the daily cap is hit instead of retrying, and never change my Workers plan or token permissions.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
