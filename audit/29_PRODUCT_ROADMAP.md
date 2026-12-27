# Product Roadmap — LinkSentry

## Phase 0 — Correct result semantics (P0)
- Make “heuristic only; not a safety guarantee” visible beside the score and inside every exported report.
- Replace “lower risk” copy with “no configured warning patterns detected” or equivalent non-assuring language.
- Analyse every URL in a pasted message separately; show each parsed URL and any parse failure.
- Correct IPv4 address validation to reject out-of-range octets.
- Handle clipboard API failure and provide a clear fallback.

## Phase 1 — Measured detection quality
- Build a labelled dataset of benign and malicious URLs/messages from lawful, reputable sources.
- Add parser/rule unit tests and fuzz cases.
- Measure precision, recall, false positives and false negatives on a held-out set.
- Add registrable-domain parsing and vetted IDN/confusable handling.
- Version every ruleset and report the ruleset version in exported evidence.
- Add source provenance and refresh cadence for any brand/shortener/reputation lists.

## Phase 2 — Narrow user validation
- Test as a cyber-awareness teaching aid with students, families or small organisations.
- Measure whether users correctly identify suspicious links after using the explanations.
- Do not claim that user education or a low score protects accounts.
- Test accessible flows and browser compatibility before distribution.

## Phase 3 — Optional paid product only if a buyer is proven
- Interview one narrow buyer group, such as small-business IT administrators or education providers.
- Prove a repeated workflow not served by free browser scanners, email gateway or endpoint protection.
- Only then consider opt-in reputation lookups or organisation policies.
- If any backend fetch is introduced, isolate it against SSRF, DNS rebinding, redirects, private IPs, oversized responses and credential leakage.

## Non-goals until justified
No generic enterprise threat platform, automatic link opening, silent scanning of messages, credential collection or unsupported “safe link” verdict.