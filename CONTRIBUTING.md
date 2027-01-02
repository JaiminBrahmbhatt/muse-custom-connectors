# Contributing

Add a connector recipe by editing `catalog.json`, then run:

```text
python3 scripts/build.py
```

That validates the catalog, generates the recipe page under `recipes/`, and builds the website into `docs/`. Commit all of it. Every catalog or website change also adds a dated entry to `CHANGELOG.md` in the same pull request, newest first; the website changelog page is generated from that file, so the two never drift. Write it like Valve patch notes: date heading, a `[NEW CONNECTORS]`, `[WEBSITE]`, or `[FIXES]` section, then short plain bullets in simple language. User-facing changes only: do not overshare internal process, security reasoning, pull request mechanics, or tooling details. Summarize a batch in one bullet where possible. It needs Python 3 and Node.js 20 or later; the website's packages install themselves the first time. To give the connector a logo and plain-language copy on the website, add it to `site/connectors.json` first. Its `ask` is the example question shown under the name in the list: one thing a person could really ask that connector, in under 45 characters. `site/search-words.json` lists the everyday words that should find an app, such as "fitness" for Garmin; add yours to the lines that fit.

## Entry requirements

- **Not already official**: check Muse's official connector catalog first. If Muse already offers an official connector for the same service, do not add a custom recipe for it; a different service that merely does a similar job is fine.
- **Source-backed and attributed**: link the official API/MCP docs or the project repository as `source`. When a recipe was found through a person or post, record it in `attribution` with the author handle, platform, post link, and date found, for example "Found via @handle on Threads, <post URL>, 2026-12-24". Credit the finder, verify against the primary source, and do not copy large text or code from a source whose license does not allow it; link instead.
- **Exact boundaries**: transport, endpoint shape, auth type and header placement, and which hosts the credential may go to.
- **Setup prompt**: one paste-able prompt that tells Muse the service, endpoint, and auth, says to collect the credential through the secure flow and never in chat, and ends with a read-only verification step. You don't need to write setup help: the build adds instructions for Muse to ask for missing `<...>` parts, find keys and explain errors. If a `<...>` part isn't the app's address, say what it is in `fill`, for example `"fill": {"<my-instance>": "my Mastodon server, such as mastodon.social"}`. Muse is sent to `source` for the current steps, so don't copy them into the prompt. If the steps are on a different page, such as a `SKILL.md`, put its link in `steps`, or use `"steps": ""` when there are none.
- **Topics**: give the app one or two `topics` in `site/connectors.json`, or `site/official.json` for official apps, for example `"topics": "food shopping"`. Pick where people would look for it. The list is in `site/topics.json`, and the build stops if an app has none.
- **Least privilege**: a dedicated user or scoped key where the service supports it, read-only first, and explicit approval before writes, sends, purchases, or deletes.
- **Risk note**: blast radius in plain language. Code execution, physical-world control, customer messaging, broad account access, and admin keys must be called out.
- **Honest maturity**: use the labels in the README. "Verified" requires a real install and a described live test. Derived-from-docs recipes are "Community recipe, unverified" until someone tests them.
- **No secrets or personal data**: no API keys, tokens, passwords, private hostnames, tailnet names, IP addresses, user IDs, or account details anywhere, including examples. Use `<my-host>` style placeholders.

## Full packages

A recipe that needs code, like Seerr, lives in its own folder under `recipes/<id>/` with a README, a setup prompt, parameterized helper code with no personal values, and a connector doc template. The catalog entry points at it and `scripts/build.py` leaves it alone.

## Credit for superseded pull requests

When a contributor's pull request cannot merge as-is (for example it is based on old main, or checks cannot run on a fork) and a maintainer opens a superseding pull request with their work, credit the original author so GitHub counts the contribution: add a `Co-authored-by: Name <id+login@users.noreply.github.com>` trailer to the superseding commit (use the author's GitHub no-reply email), name them in the pull request body, comment on and link the original pull request, and add them to `CONTRIBUTORS.md` if they are not listed yet. A closed, unmerged pull request alone does not put its author in the repository Contributors list; the co-author trailer on the merged commit does.

## Review bar

A recipe is rejected if its prompt asks a user to paste a credential in chat, hides a write inside a read, disables approval prompts, or cannot say what data the connector can reach.

## Website design system

Reuse the shared pieces instead of adding one-off styles: design tokens live in `:root` in `site/site.css` (tile size/radius/logo fill, pill shape), connector logos render through the single `Tile` component in `site/page.mjs` for every app in the list, and actions use the shared `.pill` classes. New UI should compose these so the list and the details cannot drift apart visually.
