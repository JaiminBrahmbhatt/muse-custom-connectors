# Changelog

What changed, newest first. This file also builds the website [changelog page](https://muse-custom-connectors.vercel.app/changelog/).

## 2026-12-30

[NEW CONNECTORS]
- Added 11 free education and book connectors: OpenStax, Project Gutenberg, Semantic Scholar, arXiv, Internet Archive, Khan Academy, MIT OpenCourseWare, CORE, Standard Ebooks, LibreTexts, and HathiTrust.
- Added Buffer, Sapling, Health Vietnam, XFeedAPI, and Webull from community pull requests. Contributors credited on each entry.
- Added iCloud for Mail, Calendar, and Contacts. Credit to MrGo2/icloud-mcp.
- Added SnapTrade read-only for Wealthsimple Canada and other brokerages.
- Community list is now 200. Total is 575 with official connectors.

[WEBSITE]
- Added this changelog page.
- Every change now adds a changelog entry in the same pull request.

[FIXES]
- Fixed Sapling pricing. The detector is paid only, there is no free detector.
- Rebuilt Webull around its official login. No secret key file, no trading access.
- Health Vietnam now says 60 clinical tools. The author confirmed the count.

## 2026-12-29

[WEBSITE]
- Every connector link is now a clean path, like `/connectors/immich/`. No more `#` links.
- Old `#` links still work. They turn into the clean path.
- Added a full page for each of the 375 official connectors.
- Each official page has a Connect button and simple setup steps.
- Tried removing the pop-up view. Clicks broke, so it was reverted the same day.
- Setup prompts with parts like `<you>` now show a filled example, like `garmin-mcp-app.alex.workers.dev`.
- Google verified the site and read the sitemap.
- Bing imported the site from Google.

## 2026-12-28

[NEW CONNECTORS]
- Added AgentsChat. Community list reached 182.

[WEBSITE]
- Added a full page for each community connector.
- Added page titles, descriptions, and share cards for search engines.
- Added `robots.txt` and a sitemap.
- Added `llms.txt` so AI assistants can read the full list as plain text.

[FIXES]
- Fixed all 6 Dependabot alerts. One dev-only package was the cause.

## 2026-12-27

[NEW CONNECTORS]
- Added 123 connectors from the awesome-muse lists. Community list went from 61 to 184.
- Added Vinted, MuseTap, and Roblox from GitHub issues.

[WEBSITE]
- Added a play and pause button to the example chat.
- Removed the duplicate play and pause button outside the chat.
- Added GitHub Sponsors and a support link.

[FIXES]
- Removed PlayHT, Amadeus self-service, and Black Forest Labs. They shut down or became official.
- Fixed Hume, Firecrawl, Pipedrive, Oura, DocuSign, Upstash, and Lemon Squeezy entries. Community list settled at 181.

[OTHER]
- New rule: pull the latest main first, change files in a pull request, merge when clean.
- Daily scan started for new connectors and community feedback.

## 2026-12-26

[NEW CONNECTORS]
- Added 14 open and self-hosted connectors, including Frigate, Nextcloud, Mealie, Actual Budget, Uptime Kuma, Open-Meteo, and Wikidata.
- Added Govee Lights from feedback.

[WEBSITE]
- Added the Official tab with 375 official connectors.
- Each official connector has a Connect button and a real logo or letter tile.
- Added permission tags: Read-only, Read + write, and You decide the scope.
- Restored all 8 themes. Fixed phone layout and pop-up scrolling.
- Added the master prompt. Paste it into Muse and it suggests 10 connectors for you.
- Added a copy button for the master prompt. Long links break in the Android app.

## 2026-12-25

[NEW CONNECTORS]
- Added Tapo, RSS Reader, Obsidian, and PhotoPrism from community requests.
- Added Gemini, Groq, NVIDIA NIM, and Cloudflare Workers AI recipes.
- Added Magnify, Blender, OBS Studio, and Baby Papago from Threads.
- Added Desktop Commander Remote, OpenRouter, Polar, and Resend.
- Skipped ElevenLabs and Crosswalk. Muse already offers them officially.

[WEBSITE]
- Added real logos for 14 connectors. Letter tiles where no real logo exists.
- Added a connector request form on GitHub.

[OTHER]
- Added the Validate catalog check for every pull request.

## 2026-12-24

[NEW CONNECTORS]
- The catalog started with 25 entries.
- Removed Linear and Postiz. Muse already offers them officially.
- First checked list settled at 23 entries.

[WEBSITE]
- First website shipped with search, filters, themes, dark mode, and Open in Muse buttons.
- Entries now credit who found each recipe, where, and when.

[OTHER]
- New rule: do not add a connector Muse already offers officially.
