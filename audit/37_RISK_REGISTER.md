# Risk Register — LinkSentry

| ID | Risk | Likelihood | Impact | Priority | Mitigation |
|---|---|---|---|---|---|
| LS-R01 | A low heuristic score is interpreted as proof of safety | High | Critical | P0 | Non-assuring copy beside result and on exported report; user comprehension tests. |
| LS-R02 | Multiple URLs in one message are not all analysed | Certain in inspected parser | High | P0 | Extract and evaluate every URL independently; disclose parse failures. |
| LS-R03 | Novel or obfuscated phishing is missed by static rules | High | High | P1 | Held-out benchmark and carefully sourced reputation signals if justified. |
| LS-R04 | Benign domains are falsely flagged by brand substring logic | Medium/High | Medium/High | P1 | Registrable-domain parsing, verified brand domains and benchmark. |
| LS-R05 | Invalid IPv4-shaped host is treated as IP address | Medium | Low/Medium | P2 | Validate IPv4 octet ranges. |
| LS-R06 | Static TLD/shortener/keyword lists become stale | High | Medium | P1 | Source provenance, ruleset version and update cadence. |
| LS-R07 | No tests/effectiveness data | Certain in repo | High | P1 | Add parser/rule tests and held-out evaluation corpus. |
| LS-R08 | Clipboard permission failure has no recovery path | Medium | Low | P2 | Catch rejection and provide manual copy fallback. |
| LS-R09 | External Google Fonts expose standard request metadata | Certain by stylesheet | Low | P2 | Self-host fonts or disclose third-party request. |
| LS-R10 | A future reputation fetch introduces SSRF or data leakage | Not present today | Critical if added | P1 design gate | Opt-in, strict destination validation, isolated fetcher, redirect/IP/size constraints. |
| LS-R11 | No viable paying customer in saturated scanner market | High | High | P1 | Validate a distinct training/organisation workflow before expanding. |

This is a source-review risk register, not a probability model, benchmark or penetration-test result.