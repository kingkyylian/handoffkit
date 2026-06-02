# Changelog

## 0.7.1

- Fixed the published CLI version metadata so `handoffkit --version` reports the package version.
- Added a regression test that keeps CLI version metadata aligned with `package.json`.

## 0.7.0

- Added `handoffkit checkpoint save` for explicit timestamped progress checkpoints under `docs/checkpoints`.
- Added `docs/checkpoints/LATEST.md` update support for checkpoint-to-resume workflows.
- Added checkpoint unit and integration coverage for rendering, redaction, and CLI file writes.
- Hardened `--include-diff` so untracked binary files and symlinks are summarized without inlining unsafe previews.
- Hardened verification runs with destructive-script skipping and per-command timeouts.
- Hardened local scanner runs with timeout reporting and gitleaks temporary report cleanup.
- Added release smoke testing to CI and the manual release workflow.
- Updated roadmap and README guidance for verification, scanner, and diff-preview behavior.

## 0.6.0

- Added representative Claude Code JSONL, Codex raw transcript, Cursor Markdown, and Gemini copied response fixtures for `handoffkit resume`.
- Improved resume parsing for JSON/JSONL transcript text blocks, bare section headings, and common copied chat role wrappers.

## 0.5.0

- Added `handoffkit cache export <kind> [name] --output <path>` for writing portable redacted cache artifacts.
- Added `handoffkit cache import <path>` for validating portable cache artifacts and restoring them into the current repository cache.
- Documented cache import/export workflows for moving resume or verification context between clones.

## 0.4.0

- Added `handoffkit cache list` and `handoffkit cache show` for inspecting local `.handoffkit` artifacts.
- Added `handoffkit resume --from-cache latest` and cache refs such as `resume/latest` for continuing from cached resume sources.
- Added `handoffkit pack --include-cache` to include recent cache summaries in handoff packets.
- Added cache-backed handoff workflow documentation and an end-to-end example.

## 0.3.0

- Added richer deterministic risk notes that map changed file groups to common failure modes across release, CI, tooling, CLI, resume, report rendering, docs, security, and generated artifact workflows.
- Raised release and package publishing changes to high-severity risk guidance with explicit `pnpm pack:dry-run` and `pnpm smoke:release` verification prompts.
- Added transcript parsing for Codex, Claude, Cursor, and Gemini-style exported or copied agent sessions.
- Added opt-in local `.handoffkit` cache artifacts for `verify --cache`, `resume --cache`, and `pack --verify --cache`.
- Documented the `.handoffkit` cache layout and kept cache/checkpoint artifacts out of changed-file reports by default.

## 0.2.0

- Added meaningful target-specific Markdown profiles for Codex, Claude Code, Cursor, and generic handoffs.
- Made `--for` adjust packet titles, section order, and next-agent action notes while preserving the same collected source facts.
- Added local secret scanner config discovery for `gitleaks` and `secretlint`.
- Added scanner installation and config guidance when optional local scanners are unavailable.
- Fixed secret redaction so scanner names such as `secretlint` are not mistaken for secret assignment keys.
- Updated tests to cover target profile rendering, unchanged JSON source facts across targets, scanner config discovery, direct `scan-secrets` guidance, and scanner-name redaction.

## 0.1.1

- Added automated release tarball install smoke testing.
- Improved first-run CLI help and non-git error messages.
- Prepared GitHub Actions npm publishing with provenance.
- Added structured resume state parsing and Markdown rendering for prior handoffs and checkpoints.

## 0.1.0

- Initial TypeScript ESM CLI scaffold.
- Added `handoffkit pack`.
- Added Markdown and JSON reports.
- Added git status, recent commit, changed file, diff summary, and optional diff collection.
- Added instruction file detection with compact redacted previews.
- Added package manager and verification script detection.
- Added best-effort secret redaction.
- Added `pack --since`, `pack --verify`, and `pack --for`.
- Added `verify`, `risk`, and `resume` commands.
- Added deterministic risk notes.
- Added optional `gitleaks` and `secretlint` availability metadata and bounded redacted scan results.
- Added release checklist documentation and CI package dry-run validation.
- Added unit and integration tests.
