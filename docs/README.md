# Documentation

The index of everything worth reading. One line per document; newest first within a section.
If a document is not listed here, it does not exist as far as a newcomer is concerned.

## Start here

- [AGENTS.md](../AGENTS.md) - the brief an agent reads before changing anything.
- Architecture - TODO: link the high-level design of the system.

## Decisions (ADRs)

Decisions that are expensive to reverse live in `docs/adr/`, one file per decision:
`NNNN-short-title.md` with Context, Decision and Consequences.

- TODO: `docs/adr/0001-<topic>.md`

## Runbooks

Operational steps for the paths that must work under pressure, in `docs/runbooks/`.

- TODO: deploy, roll back, rotate a secret, recover the database.

## Reference

- Configuration: environment variables are listed in [`.env.example`](../.env.example)
  (names and defaults only, never values). The relay reads them through the Zod
  schema in `apps/backend/src/config.ts`; the full table is below.
- TODO: data model, API surface, glossary.

### Configuration (environment variables)

Copy `.env.example` to `.env` and fill it in. Nothing is required to run locally -
every relay variable has a default or is optional.

| Variable                                       | Used by      | Default           | Meaning                                                   |
| ---------------------------------------------- | ------------ | ----------------- | --------------------------------------------------------- |
| PORT                                           | relay        | 8080              | TCP port the relay listens on                             |
| MAX_ROOM_SIZE                                  | relay        | 64                | members per room                                          |
| RATE_LIMIT_FPS                                 | relay        | 120               | frames/s per connection before dropping (voice ≈ 50/s)    |
| MAX_FRAME_BYTES                                | relay        | 4096              | max accepted envelope size (bytes)                        |
| RESUME_TTL_MS                                  | relay        | 300000            | resume-token lifetime after disconnect (ms)               |
| LOG_LEVEL                                      | relay        | info              | debug \| info \| warn \| error                             |
| APNS_KEY_P8 / APNS_KEY_ID / APNS_TEAM_ID       | relay        | unset             | iOS Push-to-Talk credentials (secret); unset disables push |
| APNS_TOPIC                                     | relay        | ro.titi.app.voip-ptt | APNs topic                                              |
| DEMO_BOT_SEED / DEMO_BOT_GROUPS                | relay        | unset             | App Store review demo bot (secret); unset disables it     |
| GIT_SHA                                        | relay        | unset             | commit sha reported by /health                            |
| TITI_TYPECHECKED                               | web build    | unset             | 1 = skip Next.js type checking during build               |
| VERCEL_ENV, NODE_ENV                           | web          | platform          | set by Vercel / Node                                      |
| E2E_BASE_URL, E2E_RELAY_URL, E2E_WEB, E2E_HOST | e2e          | unset             | end-to-end test targets                                   |
| TITI_RELAY_URL, TITI_RELAY_HOST                | smoke test   | unset             | relay target for apps/backend/test/smoke.ts               |
| CDP_HOST                                       | dev scripts  | localhost         | DevTools host for the TV/desktop screenshot + console scripts |
| TV_EVAL_TIMEOUT_MS                             | dev scripts  | 20000             | tv-eval give-up timeout (ms)                              |
| TITI_DEMO_VIDEO_URL, TITI_REVIEW_PHONE         | store scripts| unset             | App Store listing inputs                                  |
