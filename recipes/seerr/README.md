# Seerr connector for Muse

Ask Muse to get a movie or TV show, and it searches your own Seerr instance and places the request as a limited Seerr user, so Radarr/Sonarr pick it up as usual.

This is a template, not a hosted service. Every person runs it against their own NAS, their own Tailscale network, and their own Seerr API key. Nothing here contains anyone's key, hostname, or user ID.

## What you need

- A Seerr (Overseerr/Jellyseerr family) instance you administer, with Radarr/Sonarr already working.
- Tailscale on the machine running Seerr, and Muse joined to that tailnet (or the NAS device shared to the tailnet Muse joined).
- Tailscale Serve exposing Seerr over HTTPS on the machine's MagicDNS name, for example `https://nas.<your-tailnet>.ts.net:8443`. Muse only injects a saved API key into HTTPS requests to a registered hostname, never to an IP address or plain HTTP, so this step is required.
- A dedicated, limited Seerr user for Muse, for example "Muse", with Request permission and Auto-Approve only if you want requests to start downloading without your approval. Note its numeric user ID.

## Why the X-Api-User header matters

Seerr has a single API key and it has admin rights. There is no per-user key. Sending `X-Api-User: <id>` on every call is what limits and attributes Muse's requests to the limited user. Never call the API without it.

## Setup

1. Give your Muse the prompt in `setup-prompt.md`, or point it at this folder.
2. Muse registers a custom connector named `custom.seerr` for your MagicDNS host with auth placement `custom_header:X-Api-Key`, and shows you a secure form. Enter the Seerr API key there. Never paste it in chat.
3. Muse installs `bin/seerr.py` plus a `config.json` with your host, port, and Seerr user ID, writes the connector doc from `CONNECTOR.template.md`, and adds the skill in `skill/SKILL.md`.
4. Muse verifies with read-only calls first: `status`, then a search. Only after those return 200 should it place a real request.

## Commands the helper provides

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py status
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py search Dune Part Two
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py requests --take 10
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py request-movie <tmdb_id>
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py request-tv <tmdb_id> --seasons 1,2
```

Search results: `id` is the TMDB id. `mediaInfo.status` 5 means available, 4 partially available, 3 processing, 2 pending, and a missing `mediaInfo` means not in the library yet.

## Safety rules baked in

- The API key lives only in Muse's secure credential store. It never appears in files, scripts, logs, or chat.
- Redirects are disabled on authenticated requests.
- The helper always sends `X-Api-User`, so requests stay limited to the Muse user.
- After a failed or timed-out request, check `requests` before retrying, since the first attempt may have completed.
- A request response alone does not prove a download finished. Report the status Seerr returns.
