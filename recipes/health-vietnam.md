# Health Vietnam

Run 60 read-only clinical calculators, search 52 health quizzes, and look up 134,700+ Vietnam medical facilities via remote MCP.

- Category: Hosted MCP
- Transport: Remote streamable HTTP MCP at https://healthvietnam.com/mcp
- Auth: None (public read-only, rate-limited to 15 requests/day per client)
- Maturity: Community recipe, unverified
- Risk: Low. Public read-only educational health reference (not medical advice or diagnosis). Your queries go to healthvietnam.com, so do not submit personal health data or protected health information (Zero-PHI).
- Source: https://github.com/healthvietnam/healthvietnam.com/blob/main/mcp/README.md

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named health-vietnam for the remote MCP server at https://healthvietnam.com/mcp over streamable HTTP (public, zero-auth, read-only). Do not collect or send any credentials or personal health data (Zero-PHI). Verify read-only first by calling list_health_topics or recommend_clinical_tools, then show the returned canonical https://healthvietnam.com citation links and clarify that outputs are educational reference only.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
