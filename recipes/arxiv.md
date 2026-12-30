# arXiv

Search and read arXiv preprints in physics, math, computer science and more with a mature community MCP server.

- Category: Community package
- Transport: Local stdio MCP server (uvx arxiv-mcp-server)
- Auth: None
- Maturity: Community recipe, unverified
- Risk: Low. Read-only. Preprints are not peer reviewed; say so when summarizing. Respect arXiv's rate limit of about one request every three seconds and cache downloaded papers.
- Source: https://github.com/blazickjp/arxiv-mcp-server
- Found via: Found via free education and books research, 2026-12-30

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Install the community arxiv-mcp-server from https://github.com/blazickjp/arxiv-mcp-server as a custom connector named arxiv, running locally over stdio with uvx. No account or key is needed. Verify read-only first by searching for a topic I name and showing recent paper titles, authors and dates. Respect arXiv's rate limit of about one request every three seconds and cache papers you download. Remind me these are preprints that may not be peer reviewed when you summarize one.

Guide me through this one step at a time, in plain words. Read the current steps at https://github.com/blazickjp/arxiv-mcp-server first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
