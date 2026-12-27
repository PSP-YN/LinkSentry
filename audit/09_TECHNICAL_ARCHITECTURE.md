# Technical Architecture — LinkSentry

## Current architecture
Static React/TypeScript/Vite SPA. The browser receives user-entered text, extracts a URL candidate and applies deterministic local checks. Results and six recent scans remain in component state. Text report copy uses the Clipboard API; PDF export dynamically loads jsPDF. No backend, database, authentication, threat feed or destination fetch exists.

## Main components
- React app UI and local input/scan state.
- URL parsing using the platform URL API.
- Static heuristic lists for suspicious TLDs, shorteners and impersonated brands.
- Fixed risk points and severity mapping.
- Report text and client-side PDF generation.
- Vite static build and minimal build-only CI.

## Architectural constraints
- Message parser inspects the first URL only, not every URL in a message.
- Score is deterministic but not statistically calibrated.
- The static rules have no scheduled update, source provenance or threat-intelligence context.
- No network destination analysis avoids sending pasted content to an API, but also means no redirect, DNS, TLS or page inspection.
- There is no persistent history, account model or telemetry to measure product adoption.
- External Google Fonts are fetched by the browser on application load.

## Future architecture — only after validating a buyer
1. Keep parsing and safe normalization in a well-tested client library.
2. Add a versioned, reviewed rules package with evidence and expiry metadata.
3. For optional server reputation, send only a normalized URL when the user explicitly opts in; define retention and deletion before launch.
4. If adding server lookups, isolate URL fetchers against SSRF, DNS rebinding, private IP ranges, redirect abuse and oversized response bodies. Never use the user's browser credentials.
5. Separate individual privacy from an optional organisation policy/report layer.
6. Store result provenance and ruleset version so reports are reproducible.
7. Use measured classifier/rule performance before assigning risk probability.

Do not add cloud APIs or paid threat-intelligence services until a customer funds the use case. A static browser tool remains useful as an educational demonstrator.