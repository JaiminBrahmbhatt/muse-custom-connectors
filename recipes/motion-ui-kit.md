# Motion UI Kit

Give Muse a real motion toolkit for pages and apps it builds, using proven free animation libraries and design rules instead of generic effects.

- Category: Community package
- Transport: Prompt recipe. Muse installs the chosen open-source libraries into your project with npm or the shadcn CLI. No account, key or external service.
- Auth: None. Free libraries only; skip paid Pro items.
- Maturity: Community recipe, unverified
- Risk: Low. Installing packages changes your project, so Muse should show what it will install first and pin versions. Licenses differ: Motion, Magic UI, NumberFlow, dnd kit and bezier-easing are MIT; React Bits and Animate UI are MIT plus Commons Clause (use in your product, do not sell or redistribute the components themselves); affectUI has 75 free MIT items and paid Pro items. Only use the free items unless you choose to buy Pro.
- Source: https://www.threads.com/@atul_kudarha/post/Dhk3woLEeg5
- Found via: Found via @atul_kudarha on Threads, https://www.threads.com/@atul_kudarha/post/Dhk3woLEeg5, 2026-12-30

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named motion-ui-kit that makes Muse good at UI motion and animation in the pages and apps it builds for me. My project type is <project-type> (example: a landing page, or a dashboard). When I ask for motion, pick at most 2-3 libraries by job, never install all of them: Motion (npm package motion, MIT, motion.dev) for core animation, layout and gestures; Magic UI (magicui.design, MIT, shadcn registry) or React Bits (reactbits.dev, MIT plus Commons Clause) or Animate UI (animate-ui.com, MIT plus Commons Clause) for ready-made animated components; NumberFlow (@number-flow/react, MIT) for animated numbers; dnd kit (@dnd-kit/react for new projects, MIT) for drag and drop; bezier-easing (MIT) for custom easing curves; affectUI (affectui.com, free MIT items only, skip Pro) for AI-product components like tool-call cards. Check each library's current docs and license before installing, pin versions, and show me the install list before running it. Motion rules: define easing and duration tokens once and reuse them, no random timings per component; animate transform and opacity only; keep layout and tap targets stable so nothing jumps; respect prefers-reduced-motion; never block interaction with animation; one hero moment per screen, subtle everywhere else. Verify on phone width and check it stays smooth before calling it done, and tell me which libraries you used and why.

Guide me through this one step at a time, in plain words. Read the current steps at https://www.threads.com/@atul_kudarha/post/Dhk3woLEeg5 first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <project-type> is still above, ask me for it before you build anything and help me find it: it's a detail only I know, so explain what it means. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
