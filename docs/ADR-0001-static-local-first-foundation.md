# ADR 0001: Static local-first foundation

**Status:** Accepted; implementation reviewed 2026-11-06  
**Decision date:** 2026-11-05

## Context

The supplied package contains a dependency-free Paper/Studio UI reference and requires static hosting, offline use after installation, and no account or required server. The product specification calls for canonical structured documents, local persistence, portable source archives, and learner exports. Static hosting remains the target for solo authoring and file-based publishing; optional hosted learning-record and collaboration services are separate integrations.

## Decision

- Keep the authoring application dependency-light and deployable as same-origin static files. Use HTTPS in production and a service worker to cache the application shell and bounded optional manifests for offline use.
- Keep the versioned JSON project document as the canonical course source. Persist project records in IndexedDB and large media in OPFS when available, with browser database fallback; keep interface preferences, personal vocabulary, and locally activated extension records in browser storage.
- Keep authored content declarative. Project archives are `.lessonglyph` ZIP files with project and asset integrity checks; imported source documents may be retained in the project within configured size limits.
- Provide optional site-managed institutional vocabulary and extension catalogs as same-origin JSON files. The extension catalog approves only versioned declarative manifests that map to allowlisted built-in renderers. The browser checks package hashes and records local activation. Unknown activity types remain inert, and project content never executes package JavaScript.
- Generate standalone HTML and LMS packages from the structured course document. Remote LRS and collaboration behavior is opt-in and is not required for local authoring, local backups, preview, or file-based exports.

## Consequences

- The app can be hosted from a static HTTPS file host and installed without an application backend. Solo authoring and downloadable course exports remain available offline after the shell has been cached.
- Browser-local project data, personal terms, extension activation, and caches are scoped to the origin and browser profile. Moving a project between devices requires a `.lessonglyph` backup; browser-local preferences and installations do not travel with it.
- Institutional terms and the extension catalog are controlled by the static site operator. Their files use bounded size limits and same-origin cache refresh. The catalog itself is the approval authority; static hosting does not provide a separate signing service.
- The current declarative extension packages use built-in hotspot and timeline renderers. A general plugin SDK, third-party renderers, advanced sandboxing, and migrations remain unimplemented.
- HTML5, SCORM 1.2, SCORM 2004, xAPI, and cmi5 output have differing runtime contracts. The SCORM packages and xAPI/cmi5 integrations remain initial implementations and have not been certified or validated against target LMS/LRS platforms.
- Accessibility checks, theme contrast matrices, and manual-review prompts inform authors but do not establish WCAG conformance. Full assistive-technology and component-state audits remain outstanding.
- Project data uses a versioned schema. The `avelith.project.v1` to `avelith.project.v2` migration runs the existing compatibility normalization; the `avelith.project.v2` to the legacy `avelith.project.v3` data schema migration corrects terminal types in the built-in starter scenario and leaves user-created projects unchanged. Any incompatible future change must add a forward migration before existing projects can be rewritten.

## Implementation evidence

- Static entry and install metadata: `src/index.html`, `src/manifest.webmanifest`, and `src/register-sw.js`.
- Cache policy and bounded optional manifests: `src/sw.js`.
- Canonical project schema, normalization, and validation: `src/project-model.js`.
- Browser-local persistence and source archive: `src/local-store.js` and `src/archive.js`.
- Site-managed vocabulary and extension manifests: `src/institutional-terms.json`, `src/plugin-catalog.json`, and `src/plugins/`.
- Deployment requirements and remaining limits: `docs/STATIC_HOSTING.md` and `README.md`.
