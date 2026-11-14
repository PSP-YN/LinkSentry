# Contributing

Thanks for helping improve LinkSentry.

## Development

```bash
npm ci
npm run dev
npm run build
```

## Contribution guidelines

- Keep analysis explainable: every warning should have a clear reason.
- Never label a link “safe” based only on missing warning patterns.
- Do not silently transmit pasted URLs or messages to external services.
- Document any external API, data sharing, key requirements and failure modes.
- Add reproducible examples for new detection rules.
- Prefer accessible controls, responsive layouts and clear language.
- Keep dependencies minimal and review security advisories.

## Pull requests

Describe the problem, the change, manual or automated tests performed, and known limitations. Avoid submitting real personal data, credentials or live malicious URLs in screenshots and test fixtures.
