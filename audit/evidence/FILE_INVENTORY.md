# Evidence — File Inventory

**Repository:** PSP-YN/LinkSentry · main  
**Snapshot:** 27 December 2026 (Asia/Kolkata)  
**Tree:** 21 entries, 16 file blobs.

## Files inspected
- README.md, SECURITY.md, LICENSE, CONTRIBUTING.md, CLOUD-REDEPLOYMENT.md, docs/DEMO-SCRIPT.md.
- package.json, package-lock.json, vite.config.ts, index.html, .gitignore.
- src/App.tsx, src/main.tsx, src/style.css.
- .github/workflows/ci.yml.
- Existing audit/00_EXECUTIVE_SUMMARY.md.

## Tree-level findings
- No test files or test directories found.
- No test, lint, typecheck or audit scripts found in package.json.
- CI defines npm ci and npm run build only.
- Root MIT licence exists.
- No API/backend/server project, database schema, threat-feed integration or URL-fetch endpoint was found in the tracked tree.
- No vercel.json or host response-header manifest found; CLOUD-REDEPLOYMENT.md names a Vercel project.

The inventory does not include local working-tree files, ignored content, non-default branches or live deployment settings.