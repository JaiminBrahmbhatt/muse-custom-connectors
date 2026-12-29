# macro102 textbook

Read-only MCP over an open data science and macroeconomics textbook. A safe first custom connector.

- Category: Hosted MCP
- Transport: Hosted remote MCP at https://macro102-mcp.vercel.app/mcp
- Auth: None, public and read-only
- Maturity: Academic project
- Risk: Low. No credentials; queries go to the project's hosted endpoint.
- Source: https://quarcs-lab.github.io/macro102-hub/for-ai.html

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector called macro102 for the remote MCP server at https://macro102-mcp.vercel.app/mcp (public, no sign-in or API key). After connecting, list its tools and answer one test question from the book so I can see it works.

Guide me through this one step at a time, in plain words. Read the current steps at https://quarcs-lab.github.io/macro102-hub/for-ai.html first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
