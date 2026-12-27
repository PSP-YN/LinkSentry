# Repository Profile — LinkSentry

**Snapshot:** 27 December 2026 (Asia/Kolkata)  
**Repository:** PSP-YN/LinkSentry · public · default branch main  
**Portfolio opportunity score:** 40/100 (relative prioritisation, not revenue forecast).  
**Assessment:** PARTIAL — targeted source review of the entire small application surface.

## Product identity
A browser-based utility for pasting a URL or message, checking a limited set of suspicious signals, producing a heuristic risk label and exporting a PDF report. It explicitly does not claim to be a full anti-phishing engine, a threat-intelligence service or a guarantee of safety.

## Repository footprint and stack
- 16 tracked file blobs observed in the Git tree (21 total tree entries).
- React + TypeScript + Vite static client.
- jsPDF is dynamically imported for PDF export; lucide-react for icons.
- Vite React plugin; no backend or database.
- CI workflow installs dependencies and runs the production build only.
- Root MIT licence present.
- Vercel project is identified in the redeployment notes; repository has no explicit `vercel.json` security-header configuration.

## Product boundary
The inspected app performs heuristic checks in the browser and does not fetch/crawl the destination, query domain ownership, validate TLS, check live reputation feeds or send scan content to a backend. Recent scans are held in React component state and are not durable history.

## Audit limitations
All principal app, stylesheet, build/CI, deployment note, README and security-document paths were inspected. No build, test, lint, dependency audit, browser run, penetration test, domain reputation benchmark or user research was executed. Local files/branches are not visible via remote GitHub API.