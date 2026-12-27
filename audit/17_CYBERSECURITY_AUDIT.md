# Cybersecurity Audit — LinkSentry

**Scope:** Static review of the small React scanner, URL parsing and heuristic rules, deployment references, package/build configuration and security documentation. No penetration test or browser runtime test was performed.

## Positive controls
- Scan analysis occurs in the browser; no server-side scan endpoint or remote destination-fetch function was found in the inspected app.
- The app does not require or request account credentials.
- The SECURITY.md clearly warns users not to enter passwords, OTPs or sensitive data and states that no result guarantees safety.
- No API secret or service credential was identified in the inspected application files.
- PDF export generates a local report; the app does not claim to submit a report to a provider.

## Findings
| ID | Severity | Finding |
|---|---|---|
| LS-SEC-01 | High | Multi-link messages are only partially analysed: the parser extracts the first URL-like match, leaving other embedded links unchecked without a per-link warning. |
| LS-SEC-02 | High | A low score can be misinterpreted by users as a safe-link verdict. The deterministic rules have no empirical calibration or completeness proof. Ensure result language is explicitly non-assuring. |
| LS-SEC-03 | Medium | IPv4 check validates only the textual four-octet shape and does not enforce 0–255 values, which can create misleading reports. |
| LS-SEC-04 | Medium | Brand impersonation logic uses a short local brand list and hostname substring matching. It can miss unlisted brands and flag unrelated names; it is not a registrable-domain or brand ownership check. |
| LS-SEC-05 | Medium | Clipboard copy does not handle denied/unsupported Clipboard API use with an error path or fallback. |
| LS-SEC-06 | Medium | Repository build/deployment config does not establish CSP or other response security headers; the actual host configuration must be checked. |
| LS-SEC-07 | Low | Static shortener/TLD/keyword lists have no source, update process, version or expiry metadata. |
| LS-SEC-08 | Low | No automated test suite, parser fuzzing or regression corpus was identified. |

## Scope exclusions
Because current architecture intentionally does not fetch destinations, this audit did not test server-side request forgery, DNS rebinding or redirect handling in the product. These become mandatory controls if server-side link expansion/reputation is added. Do not add an unauthenticated URL fetch proxy.

## Required remediation
1. Treat every input as untrusted and analyse all links independently.
2. Add deterministic regression tests plus a labelled external evaluation corpus.
3. Use a vetted domain/IDN parser and an evidence-based source for brand domains.
4. Keep low-confidence/unknown output distinct from “safe”.
5. Add clipboard error handling and validate actual deployment headers.
6. Define secure SSRF boundaries before introducing any server fetch.

No code changes, dependency updates, deployment changes or security testing were performed in this audit.