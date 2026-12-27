# Dependency and Licence Review — LinkSentry

## Repository evidence
- Root MIT licence exists.
- README describes the client as a React/Vite project.
- `package.json` includes React, React DOM, Vite, TypeScript, lucide-react, jsPDF and associated type/build dependencies.
- Several manifest entries use the `latest` dist-tag. A package lockfile is present, so `npm ci` can use the locked graph; a future lockfile refresh can still select materially newer versions.
- CI performs clean dependency installation and a production build only.

## Findings
1. No dependency vulnerability audit was executed, so no claim about current CVE status is made.
2. Broad `latest` declarations reduce the clarity of supported version ranges and can create unexpected lockfile changes during dependency refresh.
3. jsPDF is dynamically imported, which keeps the PDF feature loading path separate from initial app startup.
4. Google Fonts are loaded remotely through CSS and should be considered as a third-party privacy/availability dependency.
5. No third-party notices or package licence compatibility scan was run. The root MIT file covers the project licence, not automatically every dependency.

## Recommendations
- Replace `latest` declarations with tested version ranges and commit lockfile updates deliberately.
- Run a dependency licence and vulnerability audit as part of a maintainer-controlled release.
- Pin CI Node/npm toolchain versions and retain build output metadata.
- Consider self-hosting fonts for supply-chain/privacy and offline consistency.
- Review jsPDF's current security advisories before publishing a new production build.

No package files were modified and no install/audit command was executed.