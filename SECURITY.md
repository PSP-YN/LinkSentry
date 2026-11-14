# Security Policy

## Scope

LinkSentry is a hackathon prototype for phishing awareness. It uses local heuristic checks and does not provide a security guarantee.

## Reporting a vulnerability

Please do not publish sensitive exploit details in a public issue. Contact the repository maintainer privately through the GitHub profile and include:
- affected version or commit;
- steps to reproduce;
- expected and actual behaviour;
- potential impact.

## Safe-use limitations

- Never enter passwords, OTPs, PINs, CVVs or payment credentials into LinkSentry.
- Never visit a suspicious destination to “test” it.
- A low heuristic score is not evidence that a website is safe.
- The app does not fetch submitted URLs, inspect remote pages, validate TLS, resolve domain ownership or query live threat feeds.
- Do not treat its output as a substitute for an organisation's security team or official reporting channel.

## Data handling

The current application analyses the text in the browser and does not send scan contents to an application backend. The static host will receive standard HTTP request metadata for serving the website.
