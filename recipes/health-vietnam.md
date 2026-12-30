# Health Vietnam

Run 60 read-only clinical calculators/tools, search 52 evidence-based health quizzes across 28 specialties, and look up Vietnam medical facilities via remote MCP.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://healthvietnam.com/mcp
- Auth: None (public read-only, rate-limited to 15 requests/day per client)
- Maturity: Community recipe, unverified
- Risk: Low. Public read-only educational health reference (not medical advice or diagnosis). Your queries go to healthvietnam.com, so do not submit personal health data or protected health information (Zero-PHI).
- Source: https://github.com/healthvietnam/healthvietnam.com/blob/main/mcp/README.md
- Found via: Contributed by @pluginmd (project maintainer) on GitHub, https://github.com/JaiminBrahmbhatt/muse-custom-connectors/pull/43, 2026-12-29

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named health-vietnam for the remote MCP server at https://healthvietnam.com/mcp over streamable HTTP (public, zero-auth, read-only). Do not collect or send any credentials or personal health data (Zero-PHI). Verify read-only first by calling list_health_topics or recommend_clinical_tools, then show the returned canonical https://healthvietnam.com citation links and clarify that outputs are educational reference only.

Guide me through this one step at a time, in plain words. Read the current steps at https://github.com/healthvietnam/healthvietnam.com/blob/main/mcp/README.md first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
