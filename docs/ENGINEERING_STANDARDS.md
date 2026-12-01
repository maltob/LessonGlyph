# Engineering standards

These standards apply to the static LessonGlyph authoring app and its generated learner packages.

## Product and architecture

- Preserve the canonical project document as the source for Paper, Studio, preview, review, and exports. Avoid screen-specific copies that can drift.
- Keep solo authoring, backups, and file-based publishing usable without an account, backend, or network after the app shell is cached.
- Treat services such as LRS reporting and collaboration as explicit optional integrations. Do not imply that static hosting supplies those services.
- Keep application code and required assets same-origin and offline-capable; record version, source, license, and notices for bundled third-party material.

## Implementation

- Prefer small, dependency-light browser code that runs without a build server. Keep complex import parsing in workers and apply documented input and memory limits.
- Preserve existing project data with explicit schema migrations. Reject unknown incompatible data rather than silently rewriting it.
- Escape text by default, sanitize rich content at render/export boundaries, and keep imported or catalog-provided content declarative.
- Keep interactions keyboard-operable, labeled, focus-visible, and usable at narrow widths. Use the neutral theme tokens and the supplied screenshots as visual references.
- For changes to `src/`, increment the relevant query version and service-worker cache name together. Keep the shell entries and page URLs aligned.

## Documentation and evidence

- Update `README.md` when user-visible capabilities or limitations change; update `docs/STATIC_HOSTING.md` when deployment behavior changes.
- Add a dated entry to `design-qa.md` for meaningful implementation milestones, including the changed behavior, affected asset versions, available evidence, and limits.
- Separate what source review establishes from what requires browser interaction, assistive technology, real LMS/LRS platforms, or legal review.
- Never describe a package as standards-certified or WCAG-conformant without evidence from the named scope and platform.

## CI and release

- The current GitHub workflow checks first-party JavaScript syntax and constructs the static release package on Windows and Linux. The package script checks shell/version alignment and the declared third-party inventory.
- The workflow does not currently run the repository's Node test file, a linter, a typechecker, a vulnerability scan, browser checks, accessibility validation, or LMS/LRS conformance testing. Keep these gaps visible rather than implying broader CI coverage.
- Published release assets are the static ZIP, SHA-256 checksum, and CycloneDX sidecar. Release creation is manual; the workflow attaches assets to a release after publication.
