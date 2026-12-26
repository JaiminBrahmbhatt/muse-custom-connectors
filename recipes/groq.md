# Groq

Very fast answers from open models like GPT-OSS and Qwen on Groq's free plan, handy for a quick second opinion.

- Category: Hosted API
- Transport: REST API at https://api.groq.com/openai/v1 (OpenAI-compatible)
- Auth: API key as a Bearer token in the Authorization header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Free-plan limits are per organization (about 100 requests and 200,000 tokens a day per chat model as of December 2026) and prompts go to Groq. Upgrading to the Developer plan starts metered billing, so do not upgrade without asking.
- Source: https://console.groq.com/docs/quickstart
- Found via: Added 2026-12-25 after a free-tier comparison for second-opinion models

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named groq for the Groq API at https://api.groq.com/openai/v1. Auth is my API key sent as a Bearer token in the Authorization header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to api.groq.com. Verify by listing models from GET /models, then, only if I say yes, send one short test message to openai/gpt-oss-120b. Keep requests short to respect the free-plan daily caps, tell me if a call hits a rate limit instead of retrying in a loop, and never upgrade my plan or add a payment method.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
