#!/usr/bin/env python3
"""Seerr helper for a NAS (tailnet-only HTTPS via Tailscale Serve).

Commands:
  status                      GET /api/v1/status (no auth needed, still sent)
  search <query...>           GET /api/v1/search?query=...
  requests [--take N]         GET /api/v1/request (recent requests)
  request-movie <tmdb_id>     POST /api/v1/request {mediaType: movie}
  request-tv <tmdb_id> [--seasons 1,2|all]
                              POST /api/v1/request {mediaType: tv, seasons: [...]}

Every authenticated call carries the registered API key surrogate in the
X-Api-Key header (swapped in by Muse only for the registered MagicDNS host
over HTTPS) plus X-Api-User for the limited "Muse" Seerr user, so requests
are logged and limited as that user. The key itself never appears here.

Host, port, and Seerr user ID are read from config.json in the connector
folder (one level above this helper), for example:
{"host": "nas.example-tailnet.ts.net", "port": 8443, "api_user_id": "3"}
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

_CONFIG_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "config.json")
with open(_CONFIG_PATH) as _f:
    _CONFIG = json.load(_f)
HOST = _CONFIG["host"]
BASE = f"https://{HOST}:{_CONFIG.get('port', 8443)}"
API_USER_ID = str(_CONFIG["api_user_id"])


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused, verify the endpoint")


def opener():
    # Tailnet is only reachable through the Tailscale tunnel proxy (port 3130
    # of the runtime egress proxy). The ordinary proxy does not reach it.
    proxy = os.environ["HTTPS_PROXY"].rsplit(":", 1)[0] + ":3130"
    return urllib.request.build_opener(
        NoRedirect(), urllib.request.ProxyHandler({"https": proxy})
    )


def call(method, path, body=None):
    data = json.dumps(body).encode() if body is not None else None
    request = urllib.request.Request(BASE + path, data=data, method=method)
    request.add_header("X-Api-User", API_USER_ID)
    request.add_header("Accept", "application/json")
    if data is not None:
        request.add_header("Content-Type", "application/json")
    add_surrogate_to_request(request, "custom.seerr", allowed_hosts=[HOST])
    try:
        with opener().open(request, timeout=30) as response:
            return response.status, read_json_response(response)
    except urllib.error.HTTPError as e:
        raw = e.read().decode(errors="replace")
        try:
            payload = json.loads(raw)
        except ValueError:
            payload = {"raw": raw[:500]}
        return e.code, payload


def slim_result(r):
    keep = ("id", "mediaType", "title", "name", "releaseDate", "firstAirDate",
            "overview", "popularity", "voteAverage")
    out = {k: r[k] for k in keep if k in r}
    media = r.get("mediaInfo") or {}
    if media:
        out["mediaInfo"] = {k: media[k] for k in
                            ("status", "tmdbId", "requests") if k in media}
        # status: 1 unknown, 2 pending, 3 processing, 4 partially available, 5 available
    return out


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status")
    p = sub.add_parser("search")
    p.add_argument("query", nargs="+")
    p = sub.add_parser("requests")
    p.add_argument("--take", type=int, default=10)
    p = sub.add_parser("request-movie")
    p.add_argument("tmdb_id", type=int)
    p = sub.add_parser("request-tv")
    p.add_argument("tmdb_id", type=int)
    p.add_argument("--seasons", default="all",
                   help="comma list like 1,2 or 'all' (default all)")
    args = ap.parse_args()

    if args.cmd == "status":
        status, payload = call("GET", "/api/v1/status")
    elif args.cmd == "search":
        q = urllib.parse.quote(" ".join(args.query))
        status, payload = call("GET", f"/api/v1/search?query={q}&page=1")
        if status == 200 and isinstance(payload, dict):
            payload = {
                "totalResults": payload.get("totalResults"),
                "results": [slim_result(r) for r in payload.get("results", [])[:10]],
            }
    elif args.cmd == "requests":
        status, payload = call(
            "GET", f"/api/v1/request?take={args.take}&skip=0&sort=added")
    elif args.cmd == "request-movie":
        status, payload = call("POST", "/api/v1/request",
                               {"mediaType": "movie", "mediaId": args.tmdb_id})
    elif args.cmd == "request-tv":
        seasons = ("all" if args.seasons == "all"
                   else [int(s) for s in args.seasons.split(",") if s.strip()])
        status, payload = call("POST", "/api/v1/request",
                               {"mediaType": "tv", "mediaId": args.tmdb_id,
                                "seasons": seasons})
    print(json.dumps({"http_status": status, "data": payload}, indent=2))
    return 0 if status < 400 else 1


if __name__ == "__main__":
    sys.exit(main())
