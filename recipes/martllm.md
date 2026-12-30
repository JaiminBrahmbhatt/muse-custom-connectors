# MartLLM

Make videos, pictures, music, speech and text in Muse through MartLLM's hosted MCP, priced with a free quote before anything is made. Generation is paid from a prepaid balance.

- Category: Hosted MCP
- Transport: Remote MCP (Streamable HTTP) at https://api.martllm.com/mcp/connect (OAuth sign-in), https://api.martllm.com/mcp (API key), or free read-only https://api.martllm.com/mcp/public
- Auth: OAuth sign-in on MartLLM's own page through Muse's secure sign-in flow, or a dedicated spend-capped API key collected only through the secure flow. Public endpoint needs no account.
- Maturity: Community recipe, unverified
- Risk: Unofficial Muse recipe, not live-tested. Generation is paid only: prepaid balance from $5, no free credits or trial, top-up fees apply, so keep a small balance or a dedicated spend-capped key. Always quote first and ask before every paid make call. Broader tools exist (Meta ads, Vault secret proxy, Drive/Sheets/WooCommerce publish and save, brand kits): do not connect Meta, Vault or Connections unless you mean to, and never publish, save, launch ads or call Vault without explicit approval. Disconnect on MartLLM's Apps page or revoke the key.
- Source: https://martllm.com/docs/mcp
- Found via: Requested by @al-global-tech (MartLLM team, disclosed) on GitHub, https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues/71, 2026-12-30

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named martllm for MartLLM's hosted MCP server. Prefer OAuth sign-in at https://api.martllm.com/mcp/connect through Muse's secure sign-in flow, never asking for my MartLLM password, key or codes in this chat. If an API key is used instead, it must be a dedicated spend-capped key for https://api.martllm.com/mcp, collected only through the secure credential flow and sent only to api.martllm.com; for example, create a key named <key-name> (example: muse-small) with a small spend cap in MartLLM API Keys, and keep only a small prepaid balance, since generation is paid from $5 with no free trial and top-up fees apply. Verify free and read-only first: use list_models and quote on a request I name (the public endpoint https://api.martllm.com/mcp/public also does this with no account and cannot spend) and show me the quoted price. Before every paid make call (image, video, music, speech, 3D or text), run quote, show me cost_usd and max_cost_usd, and ask me to approve that exact price; never make, retry or batch anything paid without my yes, and use idempotency keys where supported so a retry never pays twice. Do not connect or use Meta ads, Vault, or Connections (Drive, Sheets, WooCommerce) unless I explicitly tell you to, and never publish_to, save_to, launch or edit ads, or call vault_call without my explicit approval for that exact action. If prices, tools or terms have changed, say so plainly instead of guessing.

Guide me through this one step at a time, in plain words. Read the current steps at https://martllm.com/docs/mcp first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <key-name> is still above, ask me for it before you build anything and help me find it: it's a detail only I know, so explain what it means. When it's time to sign in, send me the secure sign-in link and tell me what I'm allowing. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
