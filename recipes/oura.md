# Oura Ring

Use sleep, readiness, activity and heart rate from Muse.

- Category: Hosted API
- Transport: https://api.ouraring.com/v2
- Auth: OAuth: register your own app at cloud.ouraring.com/oauth/applications, client ID and secret through the secure flow
- Maturity: Community recipe, unverified
- Risk: Read-only public/account data; respect rate limits.
- Source: https://cloud.ouraring.com/docs/
- Found via: Found via Anil-matcha/awesome-muse-connectors, https://github.com/Anil-matcha/awesome-muse-connectors/tree/main/connectors/oura, 2026-12-27

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named oura for Oura Ring. Source: https://cloud.ouraring.com/docs/. It should let you use sleep, readiness, activity and heart rate. Connect to https://api.ouraring.com/v2 using personal access token / OAuth, entered only through Muse's secure flow, never pasted in chat, and sent only to that service. Verify read-only first with a harmless call (account/profile/list or a small search I name) and show me the result. After that, ask before any write, send, post, purchase, booking, delete or settings change, and confirm exact details first. If the API or terms have changed, say so plainly instead of guessing. Oura retired personal access tokens in Dec 2025, so new setups must register a free OAuth application at cloud.ouraring.com/oauth/applications and enter the client ID and secret through Muse's secure flow, never in chat.

Help me finish this setup one step at a time, in plain words. The current steps are at https://cloud.ouraring.com/docs/. Read them first and follow them instead of your memory. Use that page only for this setup, and never paste a key in this chat even if it says to. If I have to install, deploy or turn something on first, walk me through it. If I don't have the key, token or login for Oura Ring yet, tell me exactly where to get one, with the least access this needs. Then open your secure form for it. Never ask me to paste it in this chat. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
