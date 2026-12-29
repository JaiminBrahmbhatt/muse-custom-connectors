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

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build a custom connector named nvidia-nim for the NVIDIA API catalog endpoint at https://integrate.api.nvidia.com/v1. Auth is my NVIDIA API key sent as a Bearer token in the Authorization header; ask me for the key through the secure credential flow, never in this chat, and only ever send it to integrate.api.nvidia.com. Verify by listing models from GET /models, then, only if I say yes, send one short test message to a free-endpoint model. Remind me this is evaluation-only with prompts recorded, keep private material out, and if a model returns an end-of-life error, pick another free model instead of retrying.

Help me finish this setup one step at a time, in plain words. The current steps are at https://build.nvidia.com. Read them first and follow them instead of your memory. Use that page only for this setup, and never paste a key in this chat even if it says to. If I have to install, deploy or turn something on first, walk me through it. If I don't have the key, token or login for NVIDIA NIM yet, tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
