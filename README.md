# LinkSentry

**Know before you click.** LinkSentry is a privacy-first, explainable phishing-awareness tool. Paste a suspicious URL or message and inspect the signals that contribute to a transparent risk indicator.

> **Prototype scope:** LinkSentry currently uses client-side heuristics. It is an educational first-pass screening aid, not a production threat-intelligence service and not a guarantee that a link is safe.

## Why LinkSentry?

People receive suspicious links in SMS, email, messaging apps and social platforms. A binary “safe / unsafe” label gives little context. LinkSentry instead shows the observable warning patterns, their severity and their contribution to a 0–100 heuristic score.

## Features

- **URL + message inspection:** extract a URL from a pasted message or inspect a bare domain.
- **Explainable signals:** HTTP transport, IP-address destinations, URL shorteners, unusual TLDs, long/nested hosts, punycode, possible brand impersonation, urgency language, credential requests and reward lures.
- **Transparent score:** each finding displays its severity and score contribution.
- **Actionable guidance:** recommendations explain what to do next without opening the suspicious destination.
- **PDF incident summary:** export the findings and limitations for sharing or record-keeping.
- **Demo scenarios:** built-in suspicious bank SMS, lookalike payment link and ordinary website examples.
- **Privacy-first operation:** analysis runs in the browser; there is no application backend and no scan input is sent to a server.
- **Responsive interface:** desktop and mobile layouts.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Demo flow (about 90 seconds)

1. Open the application and choose **Suspicious bank SMS**.
2. Point out the risk indicator and the individual signals (domain, urgency and OTP request).
3. Explain that the score is a heuristic, not a probability.
4. Export the PDF report and show that the limitations are included.
5. Choose **Ordinary website** and explain why “no obvious red flags” does not mean “verified safe”.
6. Open **How it works** to show the transparent methodology and privacy boundary.

## Scoring model

The prototype adds fixed weights for configured warning patterns and caps the result at 100. The displayed number is a **heuristic risk indicator**, not a calibrated probability, reputation score or verdict from a threat-intelligence provider. Signals may overlap, and the rules can produce false positives and false negatives.

## Security and privacy

- Do not paste passwords, OTPs, payment details or other secrets into any scanner.
- Do not open suspicious links to test them.
- LinkSentry does not fetch, crawl or execute the submitted destination.
- All scan analysis is performed client-side. The static website host receives normal web requests for the app assets, but the app does not transmit scan contents to an API.
- Read [SECURITY.md](SECURITY.md) for reporting guidance and limitations.

## Technology

React, TypeScript, Vite, Lucide icons and jsPDF.

## Roadmap

- Add optional, clearly disclosed reputation lookups through reputable threat-intelligence providers.
- Add safe URL canonicalisation and robust registrable-domain parsing.
- Add a browser extension with an explicit user-triggered check.
- Add a versioned ruleset, test corpus and false-positive evaluation.
- Add multilingual message analysis.

## Hackathon

Built for TrishulX HACKDAY, 14–15 November 2026, by **CHAKRAVYUHA**.

## License

MIT. See [LICENSE](LICENSE).
