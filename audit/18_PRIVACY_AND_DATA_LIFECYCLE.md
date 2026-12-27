# Privacy and Data Lifecycle — LinkSentry

## Current data path
The scanned text is processed in the browser by the React application. No scan API or remote analysis service was found in the inspected client. Recent scan records are held in component state, capped at six and cleared on page reload. No localStorage or database persistence was identified for the scan history. Copy and PDF export are user-triggered browser actions.

## Privacy positives
- No account or profile is collected by the application.
- No scan payload is sent to the application backend because no backend scan endpoint exists.
- SECURITY.md explicitly describes the client-side processing boundary and warns users not to paste secrets, passwords or OTPs.
- The PDF report is generated locally.

## External request note
The stylesheet imports Google Fonts from fonts.googleapis.com. This is an external request made by the browser while rendering the app; it does not by itself transmit the user's scan text, but it does expose ordinary request metadata to the font provider and creates a third-party dependency.

## Risks and gaps
- A user may paste secrets or personal data despite the warning; content stays in memory during the page session but could be exposed through local device/browser compromise or screen sharing.
- No formal data-retention or incident contact policy beyond the repository's disclosure was verified.
- No telemetry means the maintainer cannot measure usage or quality without introducing a privacy-reviewed opt-in model.
- Any future server-side lookup or scan persistence would change the privacy boundary substantially.

## Recommendations
Keep the default scan path local. Self-host static fonts if the stricter privacy claim is important. Add a visible clear-history action and explain that page reload clears session history. If optional remote reputation is introduced, require opt-in, transmit only a normalized URL, define retention and redaction, and publish a clear privacy statement.

No user input, browser profile or network traffic was accessed in this audit.