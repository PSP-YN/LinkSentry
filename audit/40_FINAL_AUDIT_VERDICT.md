# Final Audit Verdict — LinkSentry

## Verdict
**PRIVACY-AWARE PHISHING-EDUCATION DEMONSTRATOR — NOT A PRODUCTION ANTI-PHISHING CONTROL OR VALIDATED BUSINESS.**

## What the source establishes
- Single-page React/TypeScript/Vite browser application.
- Client-side URL and pasted-message heuristics with a visible fixed-points score.
- Checks for protocol, embedded credentials/@ structure, IP-shaped hosts, selected shorteners/TLDs, hostname length/depth, punycode, selected brand impersonation, urgency, credential phrases and reward lures.
- Session-only history (six items), clipboard report and client-side PDF export.
- Clear README/SECURITY.md disclaimers: no destination fetch, no live reputation feed, no safety guarantee and no scan payload sent to an app backend.
- Root MIT licence and a build-only CI workflow.

## Principal limitations
1. Only the first URL-like match in a message is analysed; later URLs can be missed.
2. Static signals are narrow and uncalibrated. The score is not a probability or live reputation.
3. IP recognition checks textual shape, not valid octet ranges.
4. Brand matching uses a short list and substring rules; it can miss and falsely flag domains.
5. No automated tests or held-out detection dataset were found.
6. Clipboard copy has no explicit failure fallback.
7. Package manifest uses several `latest` ranges; lockfile exists, but future lockfile updates need deliberate review.
8. No repository-defined security response headers/CSP were found; actual host response configuration has not been checked.
9. External Google Fonts are loaded by stylesheet.
10. No user, customer, retention or revenue evidence exists in this review.

## Business assessment
**40/100.** Keep as a portfolio/education demonstrator. A school or NGO cyber-awareness training use case may be tested, but a generic scanner subscription has little evident differentiation. Do not invest in backend threat-intelligence infrastructure before a buyer and measured detection/learning benefit are proven.

## Required release gates
- Analyse every URL.
- Remove any implication that low score means safe.
- Add parser/rule tests and independent labelled evaluation.
- Validate score semantics and false-positive/false-negative rates.
- Improve IDN, registrable domain and IPv4 parsing.
- Test clipboard, PDF, accessibility and browser behavior.
- Review dependencies and host-level security headers.

## Audit limitations
No builds, tests, dependency audits, live reputation lookups, browser tests, accessibility checks, packet captures, fuzzing, penetration tests, customer interviews or revenue validation were performed. This is a static source review, not a production security certification. No source code, secrets, deployment, repository settings or Actions config were modified.

**Audit status: PARTIAL / NOT COMPLETE.**