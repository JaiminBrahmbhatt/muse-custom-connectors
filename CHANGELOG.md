# Changelog

How this catalog started, and what changed since. Every catalog or website change adds an entry here in the same pull request, newest first. This file is also the source for the website's [changelog page](https://muse-custom-connectors.vercel.app/changelog/).

## 2026-12-30

- Added 11 free education and books connectors in one batch: OpenStax (official MCP), Project Gutenberg via Gutendex, Semantic Scholar, arXiv, Internet Archive, Khan Academy, MIT OpenCourseWare, CORE, Standard Ebooks, LibreTexts, and HathiTrust. Community catalog reached **200**, total **575** with official connectors.
- Added this changelog, on GitHub and as a page on the website.
- Merged the five open community pull requests after fixing their checks: Buffer, Sapling (pricing corrected to paid-only detector), Health Vietnam, and XFeedAPI. Webull was redesigned around its official Cloud MCP with OAuth and a Non-Trading grant instead of a local secret file. Contributors were credited and thanked on their pull requests.
- Added iCloud (Mail, Calendar, Contacts) credited to MrGo2/icloud-mcp, and SnapTrade read-only for Wealthsimple Canada and other brokerages.
- Health Vietnam entry updated to 60 clinical tools after the author confirmed the count.

## 2026-12-29

- Every connector URL became a proper path, `/connectors/<id>/`, for all 557 connectors at the time, official and community. No more `#` links. Old hash links still convert to the path.
- Generated a full page for each of the 375 official connectors, with a Connect button and how-to-connect steps. Sitemap grew to 558 URLs.
- Tried removing the modal for full pages only, then reverted to the working modal view the same day after clicks broke. Lesson kept: content changes and navigation changes do not ship together.
- Made setup placeholders obvious: all 32 entries with `<you>`, `<host>`, or similar parts in their prompt got a filled fictional example, such as `garmin-mcp-app.alex.workers.dev`, plus where to find the real value.
- Google Search Console verified, sitemap submitted and read successfully with 183 discovered pages at the time. Bing Webmaster Tools imported from Search Console.

## 2026-12-28

- SEO basics shipped: meta description, canonical, Open Graph and Twitter cards, JSON-LD, `robots.txt`, and a generated `sitemap.xml`. Google site verification added; do not remove it.
- Per-connector pages launched for community connectors, each with its own title, description, setup prompt, source, and related connectors. Homepage rows link to them while the modal still opens in place.
- Added `llms.txt` and `llms-full.txt` so AI assistants can read the whole catalog as plain text.
- Fixed all 6 Dependabot alerts, one dev-only package (`domutils`) pinned through an npm override.
- AgentsChat added from the daily scan. Community catalog reached 182.

## 2026-12-27

- Harvested the awesome-muse lists: 123 connectors added in one batch, each verified against its primary source with a source link, attribution, and permission scope. Community catalog jumped from 61 to 184.
- Fixed 10 stale entries found in that batch: removed PlayHT, Amadeus self-service, and Black Forest Labs (now an official FLUX duplicate), and corrected Hume, Firecrawl, Pipedrive, Oura, DocuSign, Upstash, and Lemon Squeezy. Catalog settled at 181.
- GitHub Sponsors enrolled, funding file and support link added.
- Example chat got a play/pause icon button in its header; the duplicate outer button was removed.
- Vinted, MuseTap, and Roblox added from GitHub issues.
- Change rule set: always pull latest main first, never save over a file from an older copy, and make changes through a pull request, merging when clean or rebasing when not. Main is branch-protected with a validate check.
- Daily scan started: awesome lists, official list refresh, duplicate audit, and community feedback, quiet when nothing changes.

## 2026-12-26

- Official tab launched and expanded to **375 official connectors**, each with a Connect button and a verified logo or letter tile. Community and official sit side by side so duplicates are easy to spot.
- Permission scope tags added to community entries: Read-only, Read + write, or You decide the scope.
- All 8 Astryx themes restored, design system unified around shared tokens, one Tile component, and shared pill styles. Phone layout and modal scrolling fixed.
- Master prompt added: paste it into Muse and it fetches both lists and suggests the 10 connectors that fit you. Copy button included because long prompt links fail in the Android app.
- 14 open-API and self-hosted entries added, including Frigate, Nextcloud, Mealie, Actual Budget, Uptime Kuma, Open-Meteo, and Wikidata. Govee Lights added from feedback.
- Vercel Analytics script added; recording starts once Web Analytics is enabled in the Vercel dashboard.

## 2026-12-25

- Community feedback loop started on Threads, Reddit, and GitHub: Tapo, RSS Reader, Obsidian, and PhotoPrism added from requests, with finders credited.
- Free AI second-opinion recipes added: Gemini, Groq, NVIDIA NIM, and Cloudflare Workers AI.
- Magnify, Blender, OBS Studio, and Baby Papago added from Threads; Desktop Commander Remote, OpenRouter, Polar, and Resend from a shared directory. ElevenLabs and Crosswalk skipped as official duplicates.
- Logos added for 14 connectors, only real verified logos; letter tiles where none exists.
- Connector request form and vote links added on GitHub.
- Validate catalog workflow added, so every pull request checks the catalog and generated site.

## 2026-12-24

- The catalog started: recipes for Muse custom connectors scattered across GitHub, collected in one place with a copy-paste setup prompt each. First version had 25 entries and a simple website.
- First audit removed Linear and Postiz because Muse already offers official connectors for them, and the "not already official" rule was written into the contributing guide. Catalog settled at 23 verified entries.
- Website rebuilt with Astryx: search, filters, themes, dark mode, and Open in Muse buttons.
- Source attribution added to entries: who found a recipe, where, and when.
