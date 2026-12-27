# Gap Analysis — LinkSentry

## P0 — Safety and result interpretation
- Make the product's “heuristic only; not a safety guarantee” limitation visible beside every result and exported report.
- Change the message parser to enumerate and independently analyse every URL; present per-link results and an explicit “links not analysed” state if parsing fails.
- Do not phrase a low score as safe, trusted or clean. A low heuristic score means only that these limited local patterns were not matched.
- Validate the IP address octets rather than accepting any four numeric segments as an IPv4 shape.

## P1 — Detection quality
- Build a labelled URL/message test corpus with benign, malicious, shortened, internationalised and multi-link samples.
- Measure precision, recall, false-positive rate, false-negative rate and performance across representative phishing classes.
- Add a proper Public Suffix List / registrable-domain parser and carefully reviewed official brand-domain data.
- Normalize and render IDNs safely; add confusable/homograph test cases.
- Add explicit parsing outcomes for malformed URL, multiple URLs, non-HTTP schemes, credentials and redirecting shorteners.
- Add evidence explanations and rule-version provenance to reports.

## P1 — Product quality
- Add unit tests for every rule and integration tests for the complete message-to-report flow.
- Handle clipboard API rejection and unsupported contexts.
- Add keyboard/focus, accessible labels, contrast and responsive real-browser checks.
- Add input length/resource limits and explicit no-upload messaging.
- Use a reviewed dependency policy instead of broad `latest` ranges; run lockfile and vulnerability audits locally in a controlled environment.

## P2 — Deployment
- Add deployment response headers/CSP at the actual hosting layer and verify them against jsPDF and the font strategy.
- Decide whether remote Google Fonts are necessary; self-host for a stricter privacy and availability boundary.
- Add reproducible release/version metadata and a verified build artifact.

## Commercial validation
The current generic scanner is a crowded free-tool category. Validate a narrow buyer/use case before adding cloud services: for example a school anti-scam awareness workflow or a small-business branded-link triage tool. Do not claim enterprise-grade protection until a measured detection and response system exists.