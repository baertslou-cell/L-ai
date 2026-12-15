# PATSER AI — shared development context

Target: 28 December 2026; quality before speed. Public static GitHub Pages app in index.html. Preserve the existing URL, chat composer plus menu, left conversation history and working features.

## Constraints
- Zero paid services, APIs, hosting, payment cards or trials. Respect free quotas and provider terms.
- Age-appropriate safety, privacy and transparent capability limits. Never commit secrets or personal data.
- Treat AI-generated proposals as untrusted; do not execute arbitrary model output or grant models write credentials.

## Collaboration
Use GitHub as the source of truth. ChatGPT coordinates. Other models may propose research, implementation and independent reviews. Prefer separate feature branches and tested pull requests. No external model connection is currently verified. Do not claim autonomous collaboration until demonstrated.

### 15 December 2026
- GitHub access verified: ADMIN permission on the public `baertslou-cell/L-ai` repository.
- Baseline repository is limited to `index.html` and `CONTEXT.md`; no automated test suite or package manifest is present yet.
- Baseline browser check served the app successfully and confirmed the chat composer, history, function menu and model controls render. One browser console error was identified: a missing `/favicon.ico`.
- Fix branch `fix/inline-favicon`: added `favicon.svg` and verified that a fresh browser session has no console errors; JavaScript syntax also passes.

## Priorities
1. Reliable Dutch chat, safe model loading, storage and conversation switching.
2. Automated syntax and browser regression tests; preserve existing UI.
3. School tools, browser PDF/DOCX extraction, real file exports.
4. Source-grounded research and streaming.
5. Creative tools only when sustainably free and feasible.
6. Evaluate small open models on standard free public CI runners in read-only, time-bounded review jobs; no paid runners, no automatic model-generated code execution or merging. Record model licenses, resource requirements and actual test results before enabling recurring jobs.

## Acceptance
Record changed files, tests actually run, failures and remaining limitations. A syntax check is not a browser test. Keep unverified features clearly marked.
