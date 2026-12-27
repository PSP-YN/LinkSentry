# Feature Inventory — LinkSentry

| Capability | Implementation state | Evidence / limitation |
|---|---|---|
| URL paste and scan | Implemented | One URL string is analysed per call. |
| Message paste and scan | Implemented, partial extraction | Extracts only the first matching URL; other URLs in the same message are not evaluated. |
| Scheme check | Implemented | Flags non-HTTPS; candidate parsing defaults to HTTPS when no scheme is supplied. |
| Userinfo / @ check | Implemented | Heuristic based on URL credentials or @ character. |
| IPv4 literal check | Implemented, shape only | Regex does not verify that octets are valid addresses. |
| URL shortener check | Implemented | Exact local list of seven services; no redirect resolution. |
| Risky TLD check | Implemented | Static list of nine suffixes; not an authoritative reputation verdict. |
| Host complexity checks | Implemented | Hostname length and dot-depth heuristic. |
| Punycode signal | Implemented | Flags xn-- labels; no full Unicode homograph simulation. |
| Brand impersonation check | Implemented, narrow | Small local brand list, substring matching and root allowlist; limited coverage and false positives/negatives possible. |
| Urgency/credential/reward text checks | Implemented, narrow | Small keyword/pattern rules; only first matching urgency/credential phrase is recorded. |
| Risk score / severity label | Implemented | Fixed point weights and thresholds; not calibrated probability. |
| Scan history | Implemented, session-only | React state limited to six entries; reload clears history. |
| Copy report | Implemented | Clipboard API call has no explicit error/fallback path. |
| PDF report | Implemented | jsPDF dynamically imported; output is a client-side summary, not forensic evidence. |
| Destination fetch / redirect inspection | Absent by design | No crawl, DNS, TLS or reputation checks. |
| Backend, accounts, cloud history | Absent | No server-side state or user identity. |
| Automated tests | Not found | No test files or test script were present in inspected tree/package. |
| Build CI | Present | CI runs install and build, not tests/security scan. |