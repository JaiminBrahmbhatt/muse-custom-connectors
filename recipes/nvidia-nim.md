# NVIDIA NIM

Free prototyping access to hosted open models like Kimi, GLM, Nemotron and DeepSeek on NVIDIA's API catalog, rate-limited instead of billed per token.

- Category: Hosted API
- Transport: REST API at https://integrate.api.nvidia.com/v1 (OpenAI-compatible)
- Auth: API key as a Bearer token in the Authorization header, collected through the secure flow
- Maturity: Community recipe, unverified
- Risk: Trial terms allow internal testing and evaluation only, not production, and NVIDIA records prompts and answers to improve its products. Hosted models retire often, so a model that worked last month may return an error.
- Source: https://build.nvidia.com
- Found via: Added 2026-12-25 after a free-tier comparison for second-opinion models

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named nvidia-nim for the NVIDIA API catalog endpoint at https://integrate.api.nvidia.com/v1. Auth is my NVIDIA API key sent as a Bearer token in the Authorization header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to integrate.api.nvidia.com. Verify by listing models from GET /models, then, only if I say yes, send one short test message to a free-endpoint model. Remind me this is evaluation-only with prompts recorded, keep private material out, and if a model returns an end-of-life error, pick another free model instead of retrying.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
