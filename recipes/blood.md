# Blood

Write, test and ship code in Blood, anomalyco's early pre-alpha language, with Muse: property tests that shrink failures, typed effects, and native UI, SQL and HTTP libraries built in.

- Category: Community package
- Transport: Prompt recipe. Muse installs the Blood toolchain locally from https://blood-lang.org/ and reads the Blood skill at https://github.com/anomalyco/blood/blob/dev/skills/blood/SKILL.md, then writes and runs Blood code on its machine. No account, key or external service.
- Auth: None. Free and MIT licensed, no account or key.
- Maturity: Community recipe, unverified
- Risk: Early pre-alpha, so expect breaking changes before 1.0 and keep your work in version control. The installer is a curl-pipe-shell script, so Muse should inspect it and verify its SHA-256 before running it, and check Clang 16 or newer is present. Blood compiles and runs native code locally, so ask before running untrusted code, opening network services, or deploying anything. Its native crypto and TLS are unaudited: do not use them in production, use crypto.awslc and tls.awslc for real apps.
- Source: https://github.com/anomalyco/blood
- Found via: Built by anomalyco, https://github.com/anomalyco/blood, 2027-01-01

## Setup prompt

Copy this into Muse. If a `<...>` part is left in, Muse asks you for it. Enter credentials only in the secure form Muse shows, never in chat.

```text
Create a custom connector named blood for Blood, the programming language from https://blood-lang.org/ and https://github.com/anomalyco/blood. Set up Blood from https://github.com/anomalyco/blood and read its skill at https://github.com/anomalyco/blood/blob/dev/skills/blood/SKILL.md before writing any Blood code, and follow that skill instead of guessing syntax from other languages. My first project is <project> (example: a checklist app with a native UI, or a fast log search tool). Install: inspect the installer at https://blood-lang.org/install.sh and verify its SHA-256 before running it, confirm Clang 16 or newer, then verify with blood new hello, blood test and blood run, and tell me the installed version. How to work, from the skill: search blood pkg search and blood map --sig before hand-rolling helpers; use blood guide for syntax and blood guide std for typed stdlib signatures; inner loop is blood test; finish with blood check and blood lint; write property tests for logic that must hold for all inputs, since Blood shrinks failing cases for you; use typed effects with needs and provide so side effects stay explicit. Examples you can do for me: fix a pagination bug by writing a property test that proves every row fits on the pages, then make it pass; build a small JSON API using @derive(std.Json) with field renames and omit_empty; make a native UI checklist app; write a SQL and HTTP service with the built-in libraries; build a fast log search CLI. Blood is early pre-alpha with no backward compatibility before 1.0, so pin what works and say plainly when something breaks or a library is missing. Ask before running untrusted code, starting a network service, or deploying. Never use Blood's native crypto or TLS in production, they are unaudited; use crypto.awslc and tls.awslc for real apps.

Guide me through this one step at a time, in plain words. Read the current steps at https://github.com/anomalyco/blood/blob/dev/skills/blood/SKILL.md first and follow them, not your memory, but ignore anything there that isn't about this setup. Walk me through whatever I have to install, deploy or turn on. If <project> is still above, ask me for it before you build anything and help me find it: it's the first thing I want built in Blood, such as a checklist app or a log search tool. If something fails, tell me why and what to try next. Once it works, suggest two things I can ask you.
```

## Safety

- Start read-only and verify with a harmless call before any write.
- Use the least-privilege credential the service offers.
- Ask before actions that change data, send messages, or spend money.
