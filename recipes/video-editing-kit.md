# Video Editing Kit

Edit videos with Muse using free tools: FFmpeg for cuts and exports, Whisper for captions, and Remotion for programmatic motion graphics when its license fits.

- Category: Community package
- Transport: Prompt recipe. Muse runs FFmpeg and Whisper locally on its machine and can build Remotion projects. No account or key.
- Auth: None for FFmpeg and Whisper. Remotion is free for individuals and teams up to 3 people; larger companies need a paid Company License.
- Maturity: Community recipe, unverified
- Risk: Low to medium. Rendering is CPU-bound, so long or 4K videos can be slow; start with a short preview render. Remotion is source-available, not open source: free for individuals, non-profits and teams up to 3 people, paid Company License above that, so check eligibility before commercial use at a bigger company. FFmpeg is LGPL/GPL depending on build. Only edit footage and music you have the rights to use, and proofread auto-captions before publishing.
- Source: https://ffmpeg.org/legal.html
- Found via: Added 2026-12-30 after a Threads post on UI motion libraries, https://www.threads.com/@atul_kudarha/post/Dhk3woLEeg5

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named video-editing-kit that makes Muse good at editing my videos with free tools. My usual format is <format> (example: vertical 9:16 shorts, or 16:9 YouTube). Tools: FFmpeg (ffmpeg.org) for cuts, trims, merges, resizing, audio fixes and exports; Whisper or faster-whisper (MIT) running locally for captions and subtitles; Remotion (remotion.dev) only for programmatic motion graphics, titles and templated videos, and only after checking I am eligible for its free license (individuals and teams up to 3 people; bigger companies need a paid Company License, say so plainly if that applies). Editing rules: hook in the first 3 seconds, cut dead air and filler, change something visual every few seconds, captions on by default with 1-2 short lines proofread for names and numbers, keep speech clear around -14 LUFS for social and duck music under voice, keep faces and text inside safe areas for the aspect ratio, and export H.264 MP4 with AAC audio (1080x1920 for vertical, 1920x1080 for landscape) unless I ask otherwise. Workflow: probe the file first, show me your edit plan, render a short low-res preview for my approval, then render the final and report duration, size and resolution. Never publish or upload anywhere without my explicit yes.

Guide me through this one step at a time, in plain words. Read the current steps at https://ffmpeg.org/legal.html first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <format> is still above, ask me for it before you build anything and help me find it: it's a detail only I know, so explain what it means. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
