# Changelog

All notable changes to Titi are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Codwen Standard conformance: `.env.example`, a third-party `NOTICE`, an SBOM
  workflow, this `CHANGELOG.md`, a `commitlint.config.mjs` and a root
  `vitest.config.ts`.

### Changed

- The relay now validates the whole environment once at startup and fails fast
  naming the offending variables.

## [0.2.0] - 2026-09-29

### Added

- Durable chat store with FTS5 search and drafts; signed message model v2.
- Replies, reactions, edits, deletes, forwards, mentions, search and drafts on
  every client surface.
- Chirp brand pack v1 rolled out to every surface.
- Delete-group-for-everyone across core, TV and desktop; TV group sheet and SOS
  overlay.
- iOS: first green build, push-to-talk wake, safety tools, App Intents / Control
  Center talk, NFC invites, App Store listing.
- Google Play listing brand assets sent for review.

### Breaking

- The message model moved to v2 with signed messages; older clients must update
  to interoperate.

### Changed

- Invite links are generated on `titi.dragoscatalin.ro`; legacy `titi.app` links
  are still parsed.

### Fixed

- Core: refresh reply quotes when the original message is edited or deleted.
- Android: launch NPE caused by initialisation order.
- Restore UTF-8 text that was double-encoded during the TV-parity rebase.

## [0.1.0]

- Initial pre-release: Rust core, Hono relay, web PWA, Android phone/Wear/TV,
  desktop and TV clients.

[Unreleased]: https://github.com/dragoscv/titi/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/dragoscv/titi/releases/tag/v0.2.0
