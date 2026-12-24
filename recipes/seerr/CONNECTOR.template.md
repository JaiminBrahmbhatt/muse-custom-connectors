# Seerr

- `custom.seerr` connects Muse to the user's Seerr media request service through its REST API at `https://<MAGICDNS_HOST>:<PORT>`, a tailnet-only HTTPS endpoint served by Tailscale Serve. It authenticates with the registered `api_key` credential and calls only `<MAGICDNS_HOST>`.

- Use the helper at `~/workspace/custom-connectors/custom.seerr/bin/seerr.py` for every call. It routes through the Tailscale tunnel proxy and sends `X-Api-User: <SEERR_USER_ID>`, the limited Muse user in Seerr, on every request. Host, port, and user ID come from `config.json` beside this doc.

- Seerr has a single API key with admin rights, found under Settings, General. The `X-Api-User` header is what limits and attributes Muse requests, so never drop it and never call the API without it.

## Connect

- The connection was registered with `credentials.request_api_access` and these details. Reuse them to reconnect.

```json
{
  "provider": "seerr",
  "auth_scheme": "api_key",
  "placement": "custom_header:X-Api-Key",
  "api_hosts": ["<MAGICDNS_HOST>"]
}
```

- Prove access with a harmless read before the first change in a conversation.

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py status
```

## Credentials

- The registered connection holds the credential. Helpers import `/opt/muse/skills/custom-connector-setup/bin/dynamic_credentials.py`, which returns an `hsurr:` surrogate and places it where the provider reads the key. Muse swaps in the real credential only on an approved request to a registered host.

- Never put a key, token, password or cookie in this doc, a helper, a command argument, an environment variable or a log. Never ask the user to paste one in chat.

- Keep redirects disabled on authenticated requests.

- On a 401 or 403, check the request first. Confirm that the helper attached the credential, that the host is registered and that the placement and scopes match.

- Only when a request that carried the credential is still rejected, call `credentials.request_api_access` with the details above and `"reconnect": true`.

## Search titles

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py search Dune Part Two
```

- Read `id` as the TMDB id, `mediaType` as movie or tv, and `releaseDate` or `firstAirDate` for the year. The helper returns at most 10 results.

- Read `mediaInfo.status` when present. Status 5 means available, 4 partially available, 3 processing, 2 pending, and a missing `mediaInfo` means not in the library yet.

## List recent requests

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py requests --take 10
```

## Request a movie

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py request-movie <tmdb_id>
```

- Confirm the exact title and year with the user before requesting when the search match is ambiguous. A clear single match the user named needs no extra confirmation.

## Request a show

```text
python3 ~/workspace/custom-connectors/custom.seerr/bin/seerr.py request-tv <tmdb_id> --seasons 1,2
```

## Recover from errors

- A 401 with a cookie message means the request went out without the API key. Check that the helper attached the surrogate and that the URL is HTTPS on the registered host, since plain HTTP and IP addresses never carry the credential.

- A connection failure usually means the NAS is not reachable from this tailnet, or the Tailscale Serve endpoint is down. If Muse joined a different tailnet than the NAS, share the NAS device to that tailnet or join Muse to the NAS tailnet. Check `status` again after fixing reachability instead of retrying in a loop.

- After a failed or timed out request call, check the current state with `requests` before trying again, because the first request may have completed.

## Limits

- Reach Seerr only through the HTTPS MagicDNS endpoint. The plain HTTP address and the tailnet IP work for unauthenticated status checks but never carry the saved key.

## Related skills

- [NAS Media Requests](~/workspace/custom-skills/nas-media-requests/SKILL.md)
