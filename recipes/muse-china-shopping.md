# China Shopping (Haina MCP)

Search and compare mainland China e-commerce listings on Taobao, JD, and Pinduoduo. Read-only, no ordering or payment.

- Category: Community package
- Transport: Remote streamable HTTP MCP
- Auth: API key in x-api-key header, key approval required
- Maturity: Community, live-tested by author
- Risk: Region and account gated key. Prices are API-stated; verify on the product page.
- Source: https://github.com/uuuuuuu33/muse-china-shopping

## Setup prompt

Copy this into Muse, filling in any `<...>` values first. Enter credentials only in the secure form Muse shows, never in chat.

```text
Please install this repo for me: https://github.com/uuuuuuu33/muse-china-shopping . Follow the installation guide in its README: install the connector to ~/workspace/custom-connectors/custom.zhidemai-haina/ and the skill to ~/workspace/custom-skills/china-shopping-assistant/. Then ask me for my Haina API key through the secure credential flow; do not ask me to paste the key in chat. After installation, run list-tools to verify all 8 tools and tell me the result. Do not order or pay for anything.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
