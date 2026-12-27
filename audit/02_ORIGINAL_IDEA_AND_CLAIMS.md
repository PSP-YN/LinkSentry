# Original Idea and Claims Review — LinkSentry

## Product proposition
A user pastes a URL or message and receives an understandable warning report. The product is intended to help non-specialists notice suspicious URL and message patterns before opening a link.

## Claims supported by source
- The app is a static browser-side React client.
- It uses local heuristics for scheme, credential-like URL syntax, IP literals, selected shorteners/TLDs, hostname complexity, punycode and a small set of brand/urgency/credential/reward patterns.
- It labels the result using a deterministic points score and a few severity bands.
- It supports copying a text report and exporting a PDF.
- The README/SECURITY.md disclose that it does not resolve links, fetch destinations, use live reputation feeds or guarantee safety.

## Claims not established
- No empirical false-positive/false-negative rate or calibrated score is published.
- No phishing feed, domain age, registrar, DNS, certificate, redirect-chain or page-content evidence is retrieved.
- No test corpus or independent efficacy evaluation is present.
- No enterprise dashboard, browser extension, email gateway or endpoint protection is implemented.
- No customer, user retention or revenue evidence was verified.

## Audit interpretation
The credible current description is a small educational/checklist utility. It should not be marketed as a standalone security control or represented as proof that an unflagged link is safe.