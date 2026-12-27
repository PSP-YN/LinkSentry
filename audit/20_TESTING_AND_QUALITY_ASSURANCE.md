# Testing and Quality Assurance — LinkSentry

## Test inventory
No test files, test directory or test script were found in the inspected 16-file repository tree.

## CI/build evidence
The GitHub Actions workflow declares only:
1. checkout;
2. setup Node 22;
3. `npm ci`;
4. `npm run build`.

No workflow was triggered during this review. No test, lint, typecheck, dependency audit, security scan or deployment step is present in the inspected workflow.

## Execution record
- npm ci: NOT RUN.
- Vite production build: NOT RUN.
- Unit tests: NONE FOUND / NOT RUN.
- URL parser fuzzing: NOT RUN.
- Phishing/benign corpus benchmark: NOT RUN.
- Clipboard/PDF browser acceptance: NOT RUN.
- Keyboard/screen-reader/mobile responsive acceptance: NOT RUN.
- Dependency vulnerability/licence audit: NOT RUN.
- Penetration test: NOT RUN.

## Required test plan
1. Rule unit tests: HTTP, credentialed URLs, IP literals (valid/invalid octets), shorteners, TLDs, punycode, brand lookalikes, urgency, credential and reward signals.
2. Parser tests: no URL, malformed URL, Unicode/IDN, trailing punctuation, nested/escaped URL, multiple links and links inside quoted messages.
3. Multi-link acceptance: each extracted URL independently receives results; ensure skipped/failed links are visibly disclosed.
4. Scoring tests: fixed weight sum, cap 100, severity boundaries 24/25 and 54/55, duplicate and overlapping signal behavior.
5. Benchmark: representative labelled benign/phishing corpus; report precision, recall, FPR, FNR by attack class and language. Keep training/tuning corpus separate from held-out evaluation.
6. Report tests: PDF long content/page breaks, Unicode text, empty findings, clipboard denied/unsupported and copy fallback.
7. Accessibility: keyboard flow, visible focus, labels, contrast, screen reader and narrow viewport.
8. Privacy: confirm scan content never leaves the app in the default local-only flow, including error and export paths.

No pass result should be inferred from the presence of a CI workflow.