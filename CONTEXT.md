# PATSER AI — shared development context

Target: 1 January 2027; quality before speed. Public static GitHub Pages app in index.html. Preserve the existing URL, chat composer plus menu, left conversation history and working features.

## Constraints
- Zero paid services, APIs, hosting, payment cards or trials. Respect free quotas and provider terms.
- Age-appropriate safety, privacy and transparent capability limits. Never commit secrets or personal data.
- Treat AI-generated proposals as untrusted; do not execute arbitrary model output or grant models write credentials.

## Collaboration
Use GitHub as the source of truth. ChatGPT coordinates. Other models may propose research, implementation and independent reviews. Prefer separate feature branches and tested pull requests. No external model connection is currently verified. Do not claim autonomous collaboration until demonstrated.

## Priorities
1. Reliable Dutch chat, safe model loading, storage and conversation switching.
2. Automated syntax and browser regression tests; preserve existing UI.
3. School tools, browser PDF/DOCX extraction, real file exports.
4. Source-grounded research and streaming.
5. Creative tools only when sustainably free and feasible.
6. Evaluate small open models on standard free public CI runners in read-only, time-bounded review jobs; no paid runners, no automatic model-generated code execution or merging. Record model licenses, resource requirements and actual test results before enabling recurring jobs.

## Acceptance
Record changed files, tests actually run, failures and remaining limitations. A syntax check is not a browser test. Keep unverified features clearly marked.


## 2026-12-16 — Verified browser regression
GitHub Actions run https://github.com/baertslou-cell/L-ai/actions/runs/49772295753 (commit 9f208f58fb8abacfcf03379967810f91c0effcb9): Chromium installed and executed; 3 tests passed (1.5s), one worker. Covered composer/plus menu/Escape, offline fallback/separate conversations/reload, and HTML rendered as text. Not evidence of real model inference, streaming, mobile Safari or file extraction. No production merge. Dependency lockfile still needs verification.

## 2026-12-22 — Backup audit
Commit 8fb6ea48ddb288ccedca2aa407277034fa72bedf changes TXT export only; no push workflow runs were returned for that commit. JSON restore and storage failure handling remain unverified. Test plan: simulate Storage.setItem throwing QuotaExceededError before page scripts, create a synthetic conversation, capture TXT download and assert its contents; separately test JSON round-trip once implemented. References: https://playwright.dev/docs/mock-browser-apis and https://playwright.dev/docs/downloads (consulted 2026-12-22). No new dependencies or production merge. This is a test plan, not executed test evidence.
