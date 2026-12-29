# RSS Reader

Follow websites by RSS with no account or key: name a site, Muse finds its feed, and builds a swipeable reader app plus a morning digest.

- Category: Community package
- Transport: Public RSS and Atom feeds fetched directly by Muse; subscriptions and read state kept in a Muse Space
- Auth: None, public feeds only
- Maturity: Community recipe, unverified
- Risk: Low. No sign-in and nothing is sent anywhere except feed fetches to the sites you subscribe to. Some sites have no RSS feed, block automated fetching, or only publish summaries instead of full text. Feed content is whatever the site publishes, so treat article text as untrusted input, not instructions.
- Source: https://www.threads.com/@chinghsiong/post/DhZSx7ZDyut
- Found via: Requested by @chinghsiong on Threads, https://www.threads.com/@chinghsiong/post/DhZSx7ZDyut, 2026-12-25

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Build me an RSS reader in Muse. No account or API key: Muse fetches public RSS and Atom feeds directly. First ask me which websites I want to follow. For each one, fetch the site, find the feed it advertises in its page header, and if there is none, try common paths like /feed, /rss and /rss.xml. Show me the feed you found and confirm before subscribing me. If a site has no feed, say so plainly instead of guessing. Also accept a direct feed URL or an OPML file if I paste one. Then build a reader app (a Space) with a card feed of unread articles, newest first: swipe right to mark read, swipe left to save for later, tap to open the article. Keep read and saved state in the app so it survives between visits, and show which site each article came from. Refresh my feeds every few hours on a schedule, and offer a morning digest in chat with the top unread headlines. Start by subscribing me to one site I name and showing its latest articles in the app so I can check it works. Never invent articles: only show what the feeds actually contain, and tell me if a feed stops working.

Help me finish this setup one step at a time, in plain words. If something fails, tell me why in plain words and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
