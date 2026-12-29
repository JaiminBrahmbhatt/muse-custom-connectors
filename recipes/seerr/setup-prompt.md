# Prompt to give your Muse

Set up a Seerr connector so I can ask you to get movies and TV shows on my NAS.

My setup:
- Seerr runs on my NAS and is reachable over Tailscale Serve at https://<my-magicdns-host>:8443 (I will give you the exact hostname).
- I have created a limited Seerr user for you with Request permission. Its numeric user ID is <id> (I will give you the exact number).
- Seerr has a single admin API key. I will enter it only through your secure API-key form, never in chat.

Please do this:
1. Read the custom connector setup skill. Register a custom connector `custom.seerr` with provider `seerr`, auth scheme `api_key`, placement `custom_header:X-Api-Key`, and my MagicDNS host as the only API host. Show me the secure form for the key.
2. Install the helper from this package at `~/workspace/custom-connectors/custom.seerr/bin/seerr.py`, with a `config.json` beside the connector doc containing my host, port 8443, and my Seerr user ID. The helper must route through the Tailscale tunnel proxy, disable redirects, attach the saved-key surrogate, and send `X-Api-User: <id>` on every call. Never call the Seerr API without that header, because the key itself has admin rights.
3. Write the connector doc from the template in this package with my host and user ID filled in, and install the NAS media requests skill.
4. Verify read-only first: run `status`, then search for a title I name. Report the results. Do not place any request until both return 200 and I ask for a title.
5. After that, when I ask for a movie or show: search first, match title, year, and media type, skip it if `mediaInfo.status` is 5 (already available), say it is on its way if status is 2 or 3, and otherwise request it. For a show, request all seasons unless I name specific ones. Report exactly what Seerr returns, including pending approval, and never claim a download finished from a request response alone.

Help me finish this setup one step at a time, in plain words. If <my-magicdns-host> or <id> is still in this message, ask me for it before you build anything: the first is my NAS's Tailscale name, such as nas.alex.ts.net (a made-up example), and the second is the number at the end of the limited user's page address in Seerr. If I haven't made that user or found the API key yet, tell me exactly where to do it. If something fails, tell me why in plain words and what to try next.
