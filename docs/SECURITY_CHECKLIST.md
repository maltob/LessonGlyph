# Security checklist

Use this checklist when changing imports, storage, rendering, workers, service-worker behavior, package generation, or hosted learning-record integrations. Record not applicable items with a reason. Passing this checklist is not a security certification.

## Static application and offline cache

- [ ] Keep application code, workers, dictionaries, and approved manifests same-origin; do not add third-party runtime CDN dependencies.
- [ ] Preserve the restrictive CSP in `src/index.html`; review any new script, connection, worker, media, or frame requirement before changing it.
- [ ] Keep service-worker cache names and versioned shell URLs aligned with `index.html`; do not cache arbitrary same-origin API responses or sensitive launch data.
- [ ] Verify the service worker installs only files in the declared shell and bounded, validated optional resources.
- [ ] Serve production over HTTPS and keep `index.html` and `sw.js` revalidatable.

## Imports, archives, and rendering

- [ ] Treat imported files, archives, SVG, XML, JSON, media metadata, and plugin manifests as untrusted input.
- [ ] Enforce entry counts, byte budgets, decompression limits, path normalization, and content-type checks before extraction or persistence.
- [ ] Reject path traversal, absolute paths, malformed archives, unsupported schema versions, and integrity mismatches before committing imported state.
- [ ] Parse complex documents in workers with explicit size/time bounds; preserve the original source when conversion is partial.
- [ ] Sanitize markup and links at every preview/export boundary. Never evaluate project content or unrecognized plugin code.
- [ ] Keep user-provided answers and other sensitive content out of diagnostics, telemetry, URLs, and build logs.

## Local data and remote services

- [ ] Keep projects, personal dictionaries, and media browser-local unless the author explicitly downloads or configures an export/integration.
- [ ] Explain origin/profile storage scope and backup/recovery behavior; do not imply that local data is backed up remotely.
- [ ] For xAPI/cmi5, keep endpoint and token settings out of downloaded packages when they can be supplied at launch; limit requests to configured origins and redact credentials from errors and logs.
- [ ] Document required host CSP and LRS CORS settings without widening the authoring app policy to accommodate exported learner traffic.
- [ ] Treat SCORM, xAPI, and cmi5 integrations as unvalidated until tested against named compatible platforms and versions.

## Release package

- [ ] Build the static archive from `src/` and confirm the app entry is at the archive root.
- [ ] Review the generated manifest, SHA-256 sidecar, declared CycloneDX inventory, and third-party notice files.
- [ ] Distinguish package construction and syntax checks from vulnerability scanning, malicious-input review, browser security review, and LMS conformance validation.
- [ ] Record unresolved findings, affected versions, and follow-up owners before publishing.
