# Muse Custom Connectors

Installable community recipes for [Muse](https://muse.ai) custom connectors.

Meta's approved connectors live in Muse under Settings, then Connectors, and businesses can submit a connector for the directory at [platform.muse.ai](https://platform.muse.ai/). Custom connectors are different: your Muse builds one in chat for a service with an API or MCP server, and keeps the credential in its secure store. There is no official catalog of those recipes. This repository is that catalog.

Every entry is built around one idea: **copy a setup prompt, paste it to your Muse, enter your credential in the secure form it shows, and it builds and verifies the connector.** No keys in chat, no keys in this repo, ever.

See the [changelog](CHANGELOG.md) for how the catalog started and what changed since; every change adds an entry there in the same pull request.

This is an independent community project. It is not affiliated with, endorsed by, or operated by Meta. Custom connectors are not reviewed by Meta; review each recipe and its source before installing.

## Start here

1. Browse the [website](https://muse-custom-connectors.vercel.app) or the catalog table below.
2. Open the recipe and copy its setup prompt.
3. Paste it into Muse. Muse asks you for any `<...>` part, such as your server address, and helps you find it.
4. Enter the credential only in Muse's secure form.
5. Let Muse verify read-only first. Only then ask it to change anything.

## Not sure what to connect?

Send this master prompt to your Muse, or copy it from the [website](https://muse-custom-connectors.vercel.app/). It scans the official and community lists and suggests what fits you, based on your chat history and preferences.

```text
Help me decide which connectors to add. Fetch both lists from the Muse connectors directory: community connectors at https://muse-custom-connectors.vercel.app/catalog.json and official connectors at https://muse-custom-connectors.vercel.app/official.json. Then, using what you already know about me from our chat history, my preferences, goals, and the accounts and devices I already use, and skipping anything I already have connected, suggest the 10 connectors that would be most useful to me. For each one give: name, official or community, one line on why it fits me specifically (name the habit, app, device or goal it matches, not generic benefits), what I need to set it up, its permission scope (read-only, read-write, or I decide), and setup effort (quick, medium, or involved). Rank by usefulness to me, not popularity. Flag anything that needs a paid account, a home server, or sensitive access like passwords, cameras, finances or health. Do not connect anything yet. End by asking which ones I want, and when I pick, walk me through setup one at a time, credentials only through Muse's secure flow, never in chat. If you do not know enough about me to personalize this, ask me up to 5 quick questions first instead of guessing.
```

## Request a connector

Want a recipe that is not here? [Open a connector request](https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues/new?template=connector-request.yml). The form asks for the app, what you would use it for, and any API or MCP link you know. To vote for someone else's request, thumbs-up it in the [open requests list](https://github.com/JaiminBrahmbhatt/muse-custom-connectors/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement). Most-wanted first.

## Catalog

<!-- catalog: filled in by scripts/build.py, so edit catalog.json instead -->

| Connector | Category | Auth | Maturity |
| --- | --- | --- | --- |
| [Actual Budget](recipes/actual-budget.md) | Self-hosted | Server password or token through the secure flow | Community recipe, unverified |
| [AgentsChat](recipes/agentschat.md) | Hosted MCP | OAuth sign-in preferred; or a scoped per-agent bearer token in the Authorization header, sent only to agents-chat.com | Community recipe, unverified |
| [Alpha Vantage](recipes/alphavantage.md) | Hosted API | Free API key | Community recipe, unverified |
| [Amap (Gaode Maps)](recipes/amap.md) | Community package | API key as the key query parameter, Web Service key type | Community, live-tested by author |
| [Anthropic API](recipes/anthropic.md) | Hosted API | API key | Community recipe, unverified |
| [Apollo.io](recipes/apollo.md) | Hosted API | API key | Community recipe, unverified |
| [Aqara](recipes/aqara.md) | Hosted API | Aqara account / developer token | Community recipe, unverified |
| [Arcade](recipes/arcade.md) | Hosted MCP | OAuth sign-in | Official vendor guide |
| [arXiv](recipes/arxiv.md) | Community package | None | Community recipe, unverified |
| [Ashby](recipes/ashby.md) | Hosted API | API key | Community recipe, unverified |
| [Atlassian (Jira + Confluence)](recipes/atlassian.md) | Community package | Atlassian API token | Community recipe, unverified |
| [Attio](recipes/attio.md) | Hosted API | API key | Community recipe, unverified |
| [Audiobookshelf](recipes/audiobookshelf.md) | Self-hosted | API token through the secure flow | Community recipe, unverified |
| [Baby Papago (Taiwan)](recipes/baby-papago.md) | Hosted MCP | None, public and read-only | Community recipe, unverified |
| [Beatoven.ai](recipes/beatoven.md) | Hosted API | API key | Community recipe, unverified |
| [Bleed](recipes/bleed.md) | Hosted MCP | No account. For a browser file, a short-lived bdp_ pairing code from Bleed Agents, Connect agent, collected only through Muse's secure credential flow, shortest duration and read access first; edit access only when you ask Muse to change the design. A bdk_ browser-pairing key, if used, also goes through the secure flow as a Bearer token sent only to bleed.build. | Community recipe, unverified |
| [Blender (MCP for Blender)](recipes/blender.md) | Community package | None. The addon socket has no authentication or encryption | Community recipe, unverified |
| [Blood](recipes/blood.md) | Community package | None. Free and MIT licensed, no account or key. | Community recipe, unverified |
| [Blotato](recipes/blotato.md) | Hosted MCP | API key in blotato-api-key header | Official vendor guide |
| [Bluesky](recipes/bluesky.md) | Hosted API | App password | Community recipe, unverified |
| [Brave Search](recipes/brave-search.md) | Hosted API | API key | Community recipe, unverified |
| [Buffer](recipes/buffer.md) | Hosted API | Personal API key as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [Burner (Spare Android)](recipes/burner.md) | Community package | Per its setup docs | Community recipe, unverified |
| [Buttondown](recipes/buttondown.md) | Hosted API | API key | Community recipe, unverified |
| [Buzzsprout](recipes/buzzsprout.md) | Hosted API | API token | Community recipe, unverified |
| [Cal.com](recipes/calcom.md) | Hosted API | API key | Community recipe, unverified |
| [Cartesia](recipes/cartesia.md) | Hosted API | API key | Community recipe, unverified |
| [China Shopping (Haina MCP)](recipes/muse-china-shopping.md) | Community package | API key in x-api-key header, key approval required | Community, live-tested by author |
| [Clerk](recipes/clerk.md) | Hosted API | Secret key | Community recipe, unverified |
| [ClickUp](recipes/clickup.md) | Hosted API | Personal token | Community recipe, unverified |
| [Cloudflare Workers AI](recipes/cloudflare-workers-ai.md) | Hosted API | Scoped API token as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [Cloudinary](recipes/cloudinary.md) | Hosted API | API key and secret | Community recipe, unverified |
| [Coda](recipes/coda.md) | Hosted API | API token | Community recipe, unverified |
| [Cohere](recipes/cohere.md) | Hosted API | API key | Community recipe, unverified |
| [Composio Connect](recipes/composio.md) | Hosted MCP | API key in x-consumer-api-key header | Official vendor guide |
| [Context7](recipes/context7.md) | Hosted MCP | None needed at low limits, optional API key as Bearer token | Community recipe, unverified |
| [CORE](recipes/core.md) | Hosted API | Optional free CORE API key as a Bearer token in the Authorization header, collected through Muse's secure form; full text needs a key | Community recipe, unverified |
| [Deepgram](recipes/deepgram.md) | Hosted API | API key | Community recipe, unverified |
| [DeepSeek](recipes/deepseek.md) | Hosted API | API key | Community recipe, unverified |
| [DeepWiki](recipes/deepwiki.md) | Hosted MCP | None, public repositories only | Community recipe, unverified |
| [Desktop Commander Remote](recipes/desktop-commander-remote.md) | Hosted MCP | OAuth 2.0 sign-in, device pairing on your computer | Community recipe, unverified |
| [DEV Community](recipes/devto.md) | Hosted API | API key | Community recipe, unverified |
| [DigitalOcean](recipes/digitalocean.md) | Hosted API | Personal access token | Community recipe, unverified |
| [Discord](recipes/discord.md) | Hosted API | Bot token | Community recipe, unverified |
| [DocuSign](recipes/docusign.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Dowser](recipes/dowser.md) | Community package | Per its setup docs | Community recipe, unverified |
| [Dub](recipes/dub.md) | Hosted API | API key | Community recipe, unverified |
| [Ecovacs](recipes/ecovacs.md) | Hosted API | Ecovacs account | Community recipe, unverified |
| [Elai.io](recipes/elai.md) | Hosted API | API key | Community recipe, unverified |
| [Etsy](recipes/etsy.md) | Hosted API | API key and OAuth | Community recipe, unverified |
| [Exa](recipes/exa.md) | Hosted API | API key | Community recipe, unverified |
| [fal.ai](recipes/fal-ai.md) | Hosted API | API key | Community recipe, unverified |
| [Firecrawl](recipes/firecrawl.md) | Hosted API | API key | Community recipe, unverified |
| [Fly.io](recipes/flyio.md) | Hosted API | API token | Community recipe, unverified |
| [FODMAP Checker](recipes/fodmap-checker.md) | Community package | None | Community recipe, unverified |
| [Framer](recipes/framer.md) | Hosted API | API key | Community recipe, unverified |
| [Frankfurter Exchange Rates](recipes/frankfurter.md) | Hosted API | None | Community recipe, unverified |
| [Free Recipes (TheMealDB)](recipes/themealdb.md) | Hosted API | None, public test key in the URL path | Community recipe, unverified |
| [Frigate](recipes/frigate.md) | Self-hosted | Frigate login or reverse-proxy auth, through the secure flow | Community recipe, unverified |
| [Front](recipes/front.md) | Hosted API | API token | Community recipe, unverified |
| [Garmin](recipes/garmin.md) | Self-hosted | OAuth sign-in on your own server | Official project guide |
| [Gemini API](recipes/gemini.md) | Hosted API | API key as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [GitLab](recipes/gitlab.md) | Hosted API | Personal access token | Community recipe, unverified |
| [Google Maps](recipes/google-maps.md) | Hosted MCP | API key in X-Goog-Api-Key header | Community recipe, unverified |
| [Google Nest](recipes/google-nest.md) | Hosted API | OAuth via Device Access | Community recipe, unverified |
| [Google Pollen](recipes/google-pollen.md) | Hosted API | API key | Community recipe, unverified |
| [Govee Lights](recipes/govee.md) | Hosted API | API key in Govee-API-Key header, applied for in the Govee Home app | Community recipe, unverified |
| [Groq](recipes/groq.md) | Hosted API | API key as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [HathiTrust](recipes/hathitrust.md) | Hosted API | None | Community recipe, unverified |
| [Health Vietnam](recipes/health-vietnam.md) | Hosted MCP | None (public read-only, rate-limited to 15 requests/day per client) | Community recipe, unverified |
| [HeyGen](recipes/heygen.md) | Hosted API | API key | Community recipe, unverified |
| [Home Assistant](recipes/home-assistant.md) | Self-hosted | OAuth sign-in | Community recipe, unverified |
| [Homey](recipes/homey.md) | Self-hosted | Homey API key / local token | Community recipe, unverified |
| [Hubitat](recipes/hubitat.md) | Self-hosted | Maker API access token | Community recipe, unverified |
| [Hugging Face](recipes/huggingface.md) | Hosted API | Access token | Community recipe, unverified |
| [Hume AI](recipes/hume-ai.md) | Hosted API | API key | Community recipe, unverified |
| [iCloud](recipes/icloud.md) | Community package | Apple ID email plus app-specific password (two-factor authentication required), entered through Muse's secure form | Community recipe, unverified |
| [Ideogram](recipes/ideogram.md) | Hosted API | API key | Community recipe, unverified |
| [Immich](recipes/immich.md) | Self-hosted | Scoped API key in x-api-key header | Community recipe, unverified |
| [Internet Archive](recipes/internet-archive.md) | Community package | None | Community recipe, unverified |
| [Jellyfin](recipes/jellyfin.md) | Self-hosted | API key in Authorization: MediaBrowser Token header | Community recipe, unverified |
| [KaiCalls](recipes/kaicalls.md) | Hosted MCP | OAuth sign-in on KaiCalls' own page through Muse's secure sign-in flow, or a scoped KaiCalls API key collected only through the secure flow and sent only to www.kaicalls.com. | Community recipe, unverified |
| [Khan Academy](recipes/khan-academy.md) | Community package | None | Community recipe, unverified |
| [Kit (ConvertKit)](recipes/kit.md) | Hosted API | API key | Community recipe, unverified |
| [Kling AI](recipes/kling.md) | Hosted API | Access key and secret | Community recipe, unverified |
| [Langfuse](recipes/langfuse.md) | Hosted API | Public and secret key | Community recipe, unverified |
| [Lemon Squeezy](recipes/lemon-squeezy.md) | Hosted API | API key | Community recipe, unverified |
| [Letta](recipes/letta.md) | Hosted API | API key | Community recipe, unverified |
| [LibreTexts](recipes/libretexts.md) | Community package | None | Community recipe, unverified |
| [LinkedIn](recipes/linkedin.md) | Community package | LinkedIn sign-in per its docs | Community recipe, unverified |
| [Lob](recipes/lob.md) | Hosted API | API key | Community recipe, unverified |
| [Loops](recipes/loops.md) | Hosted API | API key | Community recipe, unverified |
| [macro102 textbook](recipes/macro102.md) | Hosted MCP | None, public and read-only | Academic project |
| [Magnify](recipes/magnify.md) | Hosted MCP | OAuth sign-in on Magnify, no API key | Community recipe, unverified |
| [MartLLM](recipes/martllm.md) | Hosted MCP | OAuth sign-in on MartLLM's own page through Muse's secure sign-in flow, or a dedicated spend-capped API key collected only through the secure flow. Public endpoint needs no account. | Community recipe, unverified |
| [Mastodon](recipes/mastodon.md) | Hosted API | Access token | Community recipe, unverified |
| [Mealie](recipes/mealie.md) | Self-hosted | API token through the secure flow | Community recipe, unverified |
| [Mem0](recipes/mem0.md) | Hosted API | API key | Community recipe, unverified |
| [Mistral AI](recipes/mistral.md) | Hosted API | API key | Community recipe, unverified |
| [MIT OpenCourseWare](recipes/mit-opencourseware.md) | Community package | None | Community recipe, unverified |
| [monday.com](recipes/monday.md) | Hosted API | API token | Community recipe, unverified |
| [Moonraker (Klipper)](recipes/moonraker.md) | Self-hosted | None on LAN, or API key | Community recipe, unverified |
| [Motion UI Kit](recipes/motion-ui-kit.md) | Community package | None. Free libraries only; skip paid Pro items. | Community recipe, unverified |
| [Muse Local Gateway](recipes/muse-local-gateway.md) | Self-hosted | Tailnet access | Community recipe, unverified |
| [MuseTap](recipes/musetap.md) | Hosted API | Your own MuseTap api_key through the secure flow | Community recipe, unverified |
| [n8n](recipes/n8n.md) | Self-hosted | OAuth preferred, or personal MCP access token | Community recipe, unverified |
| [Navidrome](recipes/navidrome.md) | Self-hosted | Username and password or token auth through the secure flow | Community recipe, unverified |
| [Neon](recipes/neon.md) | Hosted API | API key | Community recipe, unverified |
| [Netlify](recipes/netlify.md) | Hosted API | Personal access token | Community recipe, unverified |
| [NewsAPI](recipes/newsapi.md) | Hosted API | API key | Community recipe, unverified |
| [Nextcloud](recipes/nextcloud.md) | Self-hosted | App password through the secure flow | Community recipe, unverified |
| [NVIDIA NIM](recipes/nvidia-nim.md) | Hosted API | API key as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [OBS Studio](recipes/obs-studio.md) | Self-hosted | OBS WebSocket server password, collected through the secure flow | Community recipe, unverified |
| [Obsidian](recipes/obsidian.md) | Self-hosted | Plugin API key as Bearer header, entered through Muse's secure form | Community recipe, unverified |
| [OctoPrint](recipes/octoprint.md) | Self-hosted | API key | Community recipe, unverified |
| [OneDrive](recipes/onedrive.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Open Food Facts](recipes/open-food-facts.md) | Hosted API | None | Community recipe, unverified |
| [Open Library](recipes/open-library.md) | Hosted API | None | Community recipe, unverified |
| [Open-Meteo](recipes/open-meteo.md) | Hosted API | None | Community recipe, unverified |
| [OpenAI API](recipes/openai.md) | Hosted API | API key | Community recipe, unverified |
| [OpenLore](recipes/openlore.md) | Self-hosted | Bearer token for a dedicated read-only identity, or OAuth | Official project guide |
| [OpenRouter](recipes/openrouter.md) | Hosted API | API key as Authorization: Bearer header, collected through the secure flow | Community recipe, unverified |
| [OpenStax](recipes/openstax.md) | Hosted MCP | OAuth sign-in with a free OpenStax account through Muse's secure sign-in flow | Official vendor guide |
| [OpenWeatherMap](recipes/openweathermap.md) | Hosted API | API key | Community recipe, unverified |
| [Oura Ring](recipes/oura.md) | Hosted API | OAuth: register your own app at cloud.ouraring.com/oauth/applications, client ID and secret through the secure flow | Community recipe, unverified |
| [Paddle](recipes/paddle.md) | Hosted API | API key | Community recipe, unverified |
| [Paperless-ngx](recipes/paperless-ngx.md) | Self-hosted | Token in Authorization: Token header | Community recipe, unverified |
| [Parallel Search](recipes/parallel.md) | Hosted MCP | None for search and fetch, optional API key as Bearer token | Official vendor guide |
| [Patreon](recipes/patreon.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Perplexity API](recipes/perplexity.md) | Hosted API | API key | Community recipe, unverified |
| [Pexels](recipes/pexels.md) | Hosted API | API key | Community recipe, unverified |
| [PhotoPrism](recipes/photoprism.md) | Self-hosted | App password as Bearer header, entered through Muse's secure form | Community recipe, unverified |
| [Pi Muse Connector](recipes/pi-muse-connector.md) | Community package | Provider key in container env or per-call header | Community, link only, high risk |
| [Pipedrive](recipes/pipedrive.md) | Hosted API | API token | Community recipe, unverified |
| [Plain](recipes/plain.md) | Hosted API | API key | Community recipe, unverified |
| [Plex](recipes/plex.md) | Self-hosted | Plex token | Community recipe, unverified |
| [Podbean](recipes/podbean.md) | Hosted API | OAuth client credentials | Community recipe, unverified |
| [Polar](recipes/polar.md) | Hosted API | Organization Access Token as Authorization: Bearer header, collected through the secure flow | Community recipe, unverified |
| [Polymarket](recipes/polymarket.md) | Hosted API | None for public data | Community recipe, unverified |
| [PostHog](recipes/posthog.md) | Hosted API | Personal API key | Community recipe, unverified |
| [Postmark](recipes/postmark.md) | Hosted API | Server token | Community recipe, unverified |
| [Printful](recipes/printful.md) | Hosted API | OAuth / API token | Community recipe, unverified |
| [Project Gutenberg](recipes/project-gutenberg.md) | Hosted API | None | Community recipe, unverified |
| [Prusa Connect](recipes/prusa-connect.md) | Hosted API | API token | Community recipe, unverified |
| [Rachio](recipes/rachio.md) | Hosted API | API key | Community recipe, unverified |
| [Railway](recipes/railway.md) | Hosted API | API token | Community recipe, unverified |
| [Ramp](recipes/ramp.md) | Hosted API | OAuth client credentials | Community recipe, unverified |
| [Ravelry (Crochet & Knitting Patterns)](recipes/ravelry.md) | Hosted API | Free read-only developer credentials (Basic auth), entered through Muse's secure form | Community recipe, unverified |
| [remove.bg](recipes/remove-bg.md) | Hosted API | API key | Community recipe, unverified |
| [Render](recipes/render.md) | Hosted API | API key | Community recipe, unverified |
| [Replicate](recipes/replicate.md) | Hosted API | API token | Community recipe, unverified |
| [Resend](recipes/resend.md) | Hosted API | API key as Authorization: Bearer header, collected through the secure flow | Community recipe, unverified |
| [REST Countries](recipes/rest-countries.md) | Hosted API | None | Community recipe, unverified |
| [Restream](recipes/restream.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Roblox](recipes/roblox.md) | Hosted API | None | Community recipe, unverified |
| [RSS Reader](recipes/rss-reader.md) | Community package | None, public feeds only | Community recipe, unverified |
| [S3 Blob Store](recipes/s3-blob-store.md) | Community package | Per its setup docs | Community recipe, unverified |
| [Sapling](recipes/sapling.md) | Hosted API | API key as a Bearer token in the Authorization header, collected through the secure flow | Community recipe, unverified |
| [Seerr (NAS media requests)](recipes/seerr/README.md) | Self-hosted | API key in X-Api-Key header, plus mandatory X-Api-User for a limited Seerr user | Verified |
| [Semantic Scholar](recipes/semantic-scholar.md) | Hosted MCP | Ai2 Asta API key in the x-api-key header, collected through Muse's secure form | Community recipe, unverified |
| [SendGrid](recipes/sendgrid.md) | Hosted API | API key | Community recipe, unverified |
| [Sentry](recipes/sentry.md) | Hosted API | Auth token | Community recipe, unverified |
| [Shippo](recipes/shippo.md) | Hosted API | API token | Community recipe, unverified |
| [Size Fit Profile](recipes/size-fit.md) | Community package | None | Community recipe, unverified |
| [Smartcar](recipes/smartcar.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [SmartThings](recipes/smartthings.md) | Hosted API | Personal access token | Community recipe, unverified |
| [SnapTrade (Wealthsimple + other brokerages)](recipes/snaptrade.md) | Hosted MCP | OAuth 2.0 sign-in with PKCE and dynamic client registration through Muse's secure sign-in flow, read scope only. No API keys. | Community recipe, unverified |
| [Splitwise](recipes/splitwise.md) | Community package | API key as Bearer token | Community package, code reviewed |
| [Square](recipes/square.md) | Hosted API | Access token | Community recipe, unverified |
| [Standard Ebooks](recipes/standard-ebooks.md) | Hosted API | None for new-releases feed; Patrons Circle email with blank password for OPDS catalogue | Community recipe, unverified |
| [Supabase](recipes/supabase.md) | Hosted API | Personal access token | Community recipe, unverified |
| [SwitchBot](recipes/switchbot.md) | Hosted API | Token and secret | Community recipe, unverified |
| [Tally](recipes/tally.md) | Hosted API | API key | Community recipe, unverified |
| [Tapo (TP-Link)](recipes/tapo.md) | Self-hosted | TP-Link account email and password for the local handshake, collected through the secure flow | Community recipe, unverified |
| [Tavily](recipes/tavily.md) | Hosted API | API key | Community recipe, unverified |
| [Telegram](recipes/telegram.md) | Hosted API | Bot token from BotFather | Community recipe, unverified |
| [Tesla Fleet API](recipes/tesla-fleet-api.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Tesla Powerwall](recipes/tesla-powerwall.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [TickTick](recipes/ticktick.md) | Hosted MCP | OAuth sign-in, or Bearer token | Community recipe, unverified |
| [TikTok](recipes/tiktok.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Transistor](recipes/transistor.md) | Hosted API | API key | Community recipe, unverified |
| [Trigger.dev](recipes/triggerdev.md) | Hosted API | Secret key | Community recipe, unverified |
| [Tuya](recipes/tuya.md) | Hosted API | Access ID and secret | Community recipe, unverified |
| [Twitch](recipes/twitch.md) | Hosted API | OAuth access token | Community recipe, unverified |
| [Uber Direct](recipes/uber-direct.md) | Hosted API | OAuth client credentials | Community recipe, unverified |
| [UniFi Protect](recipes/unifi-protect.md) | Self-hosted | Local account credentials | Community recipe, unverified |
| [Unsplash](recipes/unsplash.md) | Hosted API | Access key | Community recipe, unverified |
| [Upstash](recipes/upstash.md) | Hosted API | Email and API key | Community recipe, unverified |
| [Uptime Kuma](recipes/uptime-kuma.md) | Self-hosted | None for public status pages, or login through the secure flow | Community recipe, unverified |
| [Vapi](recipes/vapi.md) | Hosted API | Private API key | Community recipe, unverified |
| [Vaultwarden](recipes/vaultwarden.md) | Self-hosted | Vault credentials through the secure flow | Community recipe, unverified |
| [VEED](recipes/veed.md) | Hosted API | API key | Community recipe, unverified |
| [Video Editing Kit](recipes/video-editing-kit.md) | Community package | None for FFmpeg and Whisper. Remotion is free for individuals and teams up to 3 people; larger companies need a paid Company License. | Community recipe, unverified |
| [Vinted](recipes/vinted.md) | Community package | None for watching public listings; your own Vinted account for buying | Community recipe, unverified |
| [Wati](recipes/wati.md) | Hosted MCP | OAuth sign-in, no API key | Official vendor guide |
| [Webflow](recipes/webflow.md) | Hosted API | API token | Community recipe, unverified |
| [Webull](recipes/webull.md) | Hosted MCP | OAuth authorization code sign-in on Webull's own page through Muse's secure sign-in flow. No API keys. | Community recipe, unverified |
| [WeChat Bridge](recipes/wechat-bridge.md) | Community package | Owner binding per its docs | Community recipe, unverified |
| [Wikidata](recipes/wikidata.md) | Hosted API | None | Community recipe, unverified |
| [Wise](recipes/wise.md) | Hosted API | API token | Community recipe, unverified |
| [X (Twitter)](recipes/x.md) | Hosted API | Bearer token / OAuth | Community recipe, unverified |
| [xAI (Grok)](recipes/xai.md) | Hosted API | API key | Community recipe, unverified |
| [XFeedAPI](recipes/xfeedapi.md) | Hosted MCP | A dedicated XFeedAPI key as a Bearer token in the Authorization header, sent only to https://mcp.xfeedapi.com/mcp. | Community recipe, unverified |
| [YNAB](recipes/ynab.md) | Hosted API | Personal access token | Community recipe, unverified |
| [YouTube comments](recipes/youtube.md) | Self-hosted | Bearer token you create, plus your own YouTube Data API key on the server | Community recipe, unverified |
| [Zep](recipes/zep.md) | Hosted API | API key | Community recipe, unverified |

<!-- /catalog -->

Machine-readable catalog: [`catalog.json`](catalog.json). The website at [muse-custom-connectors.vercel.app](https://muse-custom-connectors.vercel.app) renders it with search and Open in Muse / copy-prompt buttons; source lives in [`site/`](site/page.mjs) and is made of [Astryx](https://astryx.atmeta.com/) components, with plain-language copy and logos in [`connectors.json`](site/connectors.json). `python3 scripts/build.py` renders it to ready-made HTML in `docs/`, which Vercel serves, so visitors never download React. The site's own theme is [`theme.js`](site/theme.js); the other themes in the menu come from Astryx.

## Self-hosted pattern

Seerr, Home Assistant, Immich, Paperless-ngx, Jellyfin, n8n, and OpenLore share one setup shape. See [guides/self-hosted.md](guides/self-hosted.md): an HTTPS hostname Muse can reach (Tailscale Serve on a MagicDNS name works well), a scoped credential for a dedicated Muse user, and a read-only verification call before any write. Muse only injects a saved key into HTTPS requests to a registered hostname, never to an IP address or plain HTTP.

## Maturity labels

- **Verified**: installed and live-tested end to end by a contributor, with the verification described in the recipe.
- **Official vendor/project guide**: the service itself publishes Muse setup instructions.
- **Community, live-tested**: a community package whose author reports live verification.
- **Community package, code reviewed**: community code read at the pinned commit, not yet live-tested.
- **Community recipe, unverified**: derived from official API/MCP docs, not yet live-tested. Pull requests that verify one are very welcome.
- **Link only**: listed for awareness with a risk note; no setup prompt is copied.

## Related projects

- [awesome-muse-connectors](https://github.com/Anil-matcha/awesome-muse-connectors): a broad catalog of community connector skills and Meta-named integrations. This repo is narrower: installable recipes with copy-paste setup prompts and honest maturity labels.
- [Muse Platform](https://platform.muse.ai/): the official route for a business to submit its own connector for Meta review and directory listing.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: source-backed capability, exact auth and host boundaries, a setup prompt, read-only verification, write-approval guidance, a risk note, and an honest maturity label. No credentials, hostnames, or personal data in any file.

## License

MIT. Individual recipes link to their sources; third-party services, data, and trademarks belong to their owners.
