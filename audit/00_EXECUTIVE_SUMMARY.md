# LinkSentry — Audit Executive Summary

**Audit date:** 27 December 2026 (Asia/Kolkata)  
**Assessment:** PARTIAL — static review of the small application, build, deployment and security surface.  
**Portfolio opportunity score:** 40/100. See the [portfolio ranking](https://github.com/PSP-YN/PSP-YN/blob/main/audit/PORTFOLIO_STARTUP_RANKING.md).

## Product thesis
A privacy-aware, browser-side phishing-awareness utility. Users paste a URL or message and receive explainable warnings, a heuristic score, suggested caution and a locally generated PDF report.

## Executive finding
The current product is a transparent educational demonstrator, not a production anti-phishing control:
- It performs local pattern checks and does not fetch the URL, follow redirects, inspect destination content, verify TLS/domain ownership or query threat-intelligence feeds.
- Message analysis extracts only the first URL-like match. Additional links in the same message can remain unexamined.
- The score is a fixed-points heuristic, not a calibrated maliciousness probability or reputation verdict.
- Static brand, shortener, TLD, urgency and credential lists have limited coverage and can create false negatives/false positives.
- IPv4 detection checks four numeric segments but not octet ranges.
- Scan history is held in component state and resets on reload.
- Clipboard copy has no explicit denied/unsupported fallback.
- No test files or test script were found. CI only defines npm ci and a Vite build.
- Several package declarations use latest tags; a lockfile is present, but no dependency audit was performed.
- Google Fonts are loaded externally. No repository-defined host security headers/CSP were found; actual Vercel response headers have not been inspected.
- Root MIT license exists.

## Commercial assessment
**40/100.** The broad URL-checker market is crowded with free tools and integrated anti-phishing protections. LinkSentry's explainable, local-only approach may be useful for student/NGO cyber-awareness sessions, but no detection benchmark, learning-outcome evidence, paying buyer, retention or revenue was verified. Keep it as an educational portfolio project unless a narrow funded training workflow is proven.

## Priority work
Analyse every URL in each message, improve parser/domain/IP handling, keep low scores explicitly non-assuring, add unit/fuzz tests and a held-out labelled benchmark, handle clipboard failures, test accessibility/PDF output, and validate an actual education/small-business buyer before adding backend reputation services.

## Evidence boundary
The detailed findings are in [audit/INDEX.md](./INDEX.md). No install/build/test, dependency scan, live deployment check, URL corpus benchmark, browser/assistive-technology test, penetration test or customer validation was run. No application code, secrets, deployment, repository settings or Actions configuration was changed.

**Audit status: PARTIAL / NOT COMPLETE.** This does not certify product security or efficacy, and the score is not a revenue forecast.