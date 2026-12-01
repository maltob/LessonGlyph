# Design QA — LessonGlyph learning studio

**Implementation target:** Local app at `http://localhost:8765/?screen=paper`.


## Home visual review — 2026-11-07

- Compared the live Home screen at 1512 × 1346 against the specified layout. The content column, headline, action cards, Recent work section, project row, and vertical spacing closely match the reference.
- Kept the current local-storage footer copy, which explains how to move a project to another device. The reference uses demo-only wording that does not describe the working application.

## Create screen visual review — 2026-11-07

- Compared the live Create screen at 1512 × 1346 against the specified layout. The heading and card grid already aligned; the tile descriptions rendered smaller, leaving the grid and getting-started panel about 20 px too high.
- Raised Create tile description text from 12 px to 13 px. The first and third descriptions now wrap like the reference, bringing the card row and lower panel into alignment while preserving the real new-course, template, and import actions.
- Static asset query versions and the service-worker shell cache are v374. `node --check src/app.js` passed; the rendered screen was visually reviewed.

## Storyboard visual review — 2026-11-07

- Compared the live Storyboard against the specified layout at 1512 × 950. The original cards rendered full lesson introductions and expanded beyond the reference card height; module headings also pushed the grid and selected-lesson panel down the page.
- Storyboard cards now use a normalized, 78-character introduction summary, two-line visual clamp, and a fixed 136 px artwork row. Module headings keep their editable names and actions in a compact row, and Storyboard-specific spacing brings the cards and selected-lesson panel into the reference viewport. Full lesson introductions remain available in the lesson editor.
- Static asset queries and the service-worker shell cache are v377. `node --check src/app.js` passed, and the rendered Storyboard was visually reviewed after the changes.

## Quiz editor visual review — 2026-11-07

- Compared the live Quiz editor with the specified layout at 1512 × 1050. Its prompt editor and learner preview already used the reference's two-column layout, but always-visible answer management buttons made answer rows too tall and pushed feedback and scoring out of view.
- Kept each answer editable inline and moved Move, Duplicate, and Delete into a keyboard-operable Options disclosure. The refreshed capture shows the answer list, both feedback fields, advanced settings, and learner preview in the same viewport, closer to the supplied reference.
- Static asset queries and service-worker cache are v378. `node --check src/app.js` passed; the rendered state was visually reviewed.
- Compared the specified layout against a live 390 × 1652 device-emulated capture. The mobile editor and learner preview stack like the reference; the prompt/feedback fields and answer controls remain within the 370 px content card. Runtime width checks reported a 390 px document width with no horizontal overflow. The mobile answer row keeps the editable field, Correct status, and Options disclosure together.

## Learner preview visual review — 2026-11-07

- Compared `?screen=preview` with the specified layout at 1512 × 1050. The preview toolbar, learner page width, lesson heading, introduction, diagram, and question block align closely with the reference.
- The working course also presents an accessible diagram explanation, visible points and attempts, a Tip callout, and lesson navigation. Those course and learner-runtime details extend the page below the reference capture, so they remain available with normal scrolling.
- The authoring app and learner preview loaded from the local static server; no separate application backend was required for this comparison. No code or cache version change was needed for this milestone.

## Review workspace visual review — 2026-11-07

- Compared the live Review route against the specified layout at 1512 × 1106. The review heading, progress summary, category tabs, and prepublication panel retain the same two-column hierarchy and reference placement.
- This clean local starter course reports zero findings, while the reference shows four findings from a different review state. Kept the computed results tied to actual course content instead of adding artificial warnings to the starter. The no-findings state, quality-report download, content/assessment filter, and export-format summary remain visible.

## Publish and static export milestone — 2026-11-07

- Compared the Publish route with the specified layout at 1512 × 950. Package format, completion rule, passing score, quality review, and publication summary remain visible; selected-platform mapping and compatibility guidance are additional fields required by the implementation spec.
- Changed the target data mapping from an always-expanded panel to a keyboard-operable disclosure. Its summary stays visible and the detailed preset mapping remains available on demand. The refreshed capture brings the quality-review result and Generate button into the initial viewport.
- Source review confirms the standalone HTML path builds a Blob and passes it through `downloadAuditedPackage`, which hashes the package and saves its audit record before initiating the download. Actual package download and target-LMS conformance were not exercised in this milestone.
- Static asset queries and service-worker cache are v379. `node --check src/app.js` passed; the rendered Publish route was visually reviewed.

## Import screen visual review — 2026-11-07

- Compared the live Import route with the specified layout at 1512 × 950. Consolidated Images, Audio, and Video into one Media source card while retaining Word, PowerPoint, PDF, Markdown, and plain-text options. Local parsing still selects the media conversion from the file extension and MIME type.
- The source chooser now uses two rows, closer to the reference's 2 × 3 grid. The Media hint stays compact; explicit 2 MB image and 12 MB audio/video limits appear beside file selection. The information panel summarizes local conversion and manual review, with detailed format caveats available in Import guidance.
- Static asset queries and service-worker shell cache are v383. `node --check src/app.js` passed and the rendered screen was visually reviewed. A source file was not selected in this visual milestone.

## Settings and local recovery milestone — 2026-11-07

- Compared Settings with the specified layout at 1512 × 950. Course title, primary locale, offline spelling status, source backup, restore, collaboration, and version history remain immediately visible.
- Moved backup reminders, retained-import-file details, browser-storage diagnostics, and their explanations under a collapsed Advanced backup and storage settings disclosure. Course identifier metadata remains in its own collapsed disclosure. This follows the page's stated rule that advanced options stay closed until needed and removes unnecessary first-view scrolling.
- Static asset queries and service-worker shell cache are v384. `node --check src/app.js` passed; the closed Advanced state was visually reviewed.

**Viewport and state:** Video capture: 1112 × 1191 px on `?screen=video`, one checkpoint, no attached media. Paper capture: 1264 × 713 px on `?screen=paper`, “Follow the signal” with the quiz selected. References use 1512 px width, so neither is a matched-viewport audit.

## Scenario Logic desktop comparison — 2026-11-07

- Compared the live Logic screen with the specified layout at 1512 × 950. The heading, canvas, node treatment, connectors, selected-node panel, and Variables/Test actions preserve the reference hierarchy. The active starter scenario contains four nodes while the reference shows a three-node example, so the graph positions differ; the rule list and Connections overview continue below the viewport to provide keyboard-accessible editing and a readable connection summary.
- Device-emulated browser metrics reported a 1512 px layout viewport and 1497 px document width, with the 15 px difference attributable to the vertical scrollbar. No horizontal canvas overflow was observed at this desktop size. No visual styling change was needed for this comparison.
- This initial comparison is superseded by v556–v559 below, which aligns the starter graph to the supplied two-outcome topology and adjusts desktop and mobile card placement.
## Paper matched-viewport comparison — 2026-11-07

- Compared the live Paper route with the specified layout at 1512 × 1346. The lesson sheet begins at x=433 (reference x=440) and is 878 px wide; the lesson heading, introduction, signal-path figure, selected quiz card, Add content divider, and Tip callout closely match the reference positions and spacing.
- The current outline shows the active module heading and Add module action, which the supplied Paper reference omits but the module-based course structure uses. The selected quiz also retains Duplicate, Move, and Options actions from the block toolbar. No changes were warranted in this comparison.
- Browser metrics confirmed a 1512 px CSS viewport with no horizontal document overflow. The capture used the starter course and did not alter course content.
## Studio stage and scene editing — 2026-11-07

- Compared the Studio stage with the specified layout. The stage now opens on a scene preview with a contextual decision and learner choices; scene fields and screenshot controls sit behind the native Edit scene disclosure. Scenario navigation names the first scene from the scenario title, as in the reference.
- Added the optional built-in signal-path visual to the default blank-screen scenario, exposed a Scene visual selector in Edit scene, and included the visual in learner scenario rendering. In a 390 × 1652 device-emulated session, the selected stage measured 370 px wide and document width remained 390 px with both the editor expanded and the visual enabled or disabled. The disclosure exposed the scene fields and screenshot picker as expected.
- Static asset query strings and service-worker cache are v401. `node --check src/app.js` and `src/project-model.js` passed; the mobile stage was visually reviewed.
## Mobile Quiz and static shell freshness — 2026-11-07

- Emulated a 390 × 1652 CSS viewport through the browser protocol, then compared the live Quiz editor with the specified layout. Prompt, feedback, answer controls, and learner preview fit the viewport; `document.documentElement.scrollWidth` measured 390 px. The answer field, Correct badge, and keyboard-operable Options disclosure share a compact row.
- Aligned the service-worker shell asset query strings with the current index references at v398. Manually checked all 32 shell paths against `src`; every path exists. The worker cache name is v398.
## Comparison evidence

- Opened the specified layout, then captured the running app in the in-app browser.
- Confirmed the singular “Video checkpoint” title, two-column preview/editor arrangement, ordered timeline, single active checkpoint form, and collapsed media settings in the rendered state. Added a checkpoint through the UI and confirmed the new form becomes active and receives focus; removed it afterward.
- The live comparison exposed an oversized upload control inside the empty preview. It was moved into the media settings; the preview now shows a centered video icon, title, and no-media message.
- Paper capture confirmed the breadcrumb, selected-quiz “Open Studio” action, and corrected “Lesson 02 · Core concepts” eyebrow order. Toggling the question-options panel preserved the saved status after rerender. Typography, spacing, colors, responsive behavior at the specified viewport matrix, attached-media playback, and screen-reader behavior remain unverified.

## Findings

- The primary viewport-to-source mismatch found in the empty video state was corrected and recaptured at the same viewport. A Paper eyebrow ordering mismatch was corrected and checked in the rendered page.
- A matched 1512 × 950 capture and broader route-by-route comparison remain outstanding.

## Comparison history

- Video editor: captured before and after the empty-preview change. The latest capture confirms the upload field no longer obscures the placeholder.

## Implementation checklist

- [ ] Capture Paper and key reference states at matched viewports.
- [ ] Compare full views and focused regions, then fix P0–P2 differences and recapture.
- [ ] Check fonts, spacing, colors, image fidelity, copy, responsive behavior, and interaction states.

**Current result:** Partial rendered comparison; not a complete visual QA pass.

## Source-based alignment pass — 2026-11-07

- Reviewed the Paper and Publish source reference images. The Paper breadcrumb in `src/app.js` now shows the active module and lesson; the Paper top row keeps History and conditionally shows Open Studio for the selected scenario/quiz. Help is available through the command palette so the global header follows the reference actions. The quiz card now exposes its Options control.
- No implementation UI review was captured, so these changes have not been compared against rendered output. The in-app browser again timed out at `http://localhost:8765/?screen=paper`; desktop Edge appeared in the app inventory but could not be activated by the capture helper.
- `final result` remains blocked pending a rendered capture and matched-visual review.

## Locale inheritance alignment — 2026-11-07

- The learner export now emits a validated project language on <html>, a validated lesson override or inherited project language on each lesson <section>, and a validated non-code block override on its content wrapper. Code block language labels remain language names for source code and are not emitted as BCP 47 values.
- The service-worker shell cache was bumped to v301 so deployed clients fetch the updated exporter.
- This is source-level confirmation only; rendered comparison remains blocked as recorded above.

## Static-host shell inventory — 2026-11-07

- Checked the current service-worker shell list and PDF.js asset manifest against the src tree: all 32 shell paths and all 200 PDF.js paths exist.
- A local Python HTTP server process is live, but an HTTP request to 127.0.0.1:8765 timed out in the workspace. This still prevents a rendered app capture; no visual conclusions were drawn.

## BCP 47 locale validation — 2026-11-07

- Replaced the simplified locale pattern with `Intl.getCanonicalLocales` validation, with explicit handling for private-use-only and grandfathered language tags. The accepted tag length now follows the 255-character BCP 47 limit, and rich-text language-span parsing accepts the broader tag syntax before validation.
- Locale fields for course, lesson, blocks, media, dictionary, and import metadata now accept up to 255 characters. The service-worker shell cache is v302.
- Source-level alignment only; no rendered capture or test run was performed.

## Writing locale propagation — 2026-11-07

- Dictionary installation now uses the shared BCP 47 validator and stores the canonicalized tag. Spelling review derives block locales through that validator, skips source-code bodies, and still checks code example titles in the inherited course/lesson language.
- Service-worker cache is v303 to refresh the updated shell.
- Source-level review only; no tests or rendered comparison were run.

## Locale-specific dictionary lookup — 2026-11-07

- Offline spelling now resolves dictionaries and institutional vocabulary through a BCP 47 lookup chain (exact tag, then valid parent tags). A region-specific pack is not used for another region, such as fr-CA resolving to fr-FR; a generic fr pack can serve both.
- English typo rules and automatic bundled dictionary loading use the requested region; other English regions remain unchecked until a corresponding or generic pack is installed.
- Updated app.js, spelling-worker.js, and the shell cache to v304. Source-level review only; no tests or rendered comparison were run.

## Audio, captions, and checkpoint runtime — 2026-11-07

- Reviewed the specified layout and the specified layout and traced the corresponding authoring, preview, import, and learner-export call sites. Added the referenced media renderers, caption parser/track builder, transcript view, imported-video duration measurement, and accessible checkpoint markup consumed by the existing player runtime.
- Audio/video language controls now validate and normalize BCP 47 before saving draft metadata.
- Service-worker shell cache was v305 before the editor hierarchy update. Source-level review only; the local preview still cannot be captured, so visual alignment and runtime behavior remain unverified.

- Reordered the video editor's right pane to surface checkpoint editing first, matching the supplied selected-checkpoint hierarchy; video title, description, caption source, language, attribution, and transcript remain available in a collapsed details section. Updated the shell cache version to v306 for static deployments. This is source-level alignment only; rendered comparison is still unverified.
- The video editor now renders one active checkpoint form at a time. Activating an ordered timeline button selects and focuses that checkpoint, seeking and pausing the preview when video is attached; without video, it still selects and focuses the editor. Adding a checkpoint selects it, and deleting the active checkpoint moves selection to the first remaining item. Source syntax check passed; browser interaction and rendered comparison remain unverified.
- The active timeline marker now exposes `aria-current="step"` and uses the selected theme accent, so its state is visible and announced alongside the single-checkpoint editor. Service-worker shell cache is v307.
- Added an optional text visual-description field with length validation and an expandable learner view, separate from the transcript. It supplements key visual information; authors can add a separate audio block for narrated description. The static shell cache is v309; source syntax checks passed, with browser playback and accessibility review still unverified.
- Added video visual descriptions to the shared spelling and writing target list, so authors can find/correct text there and navigate back to its block field. Static cache is v310.

- Live comparison against the specified layout showed the no-upload media picker obscured the preview. Moved the video file picker into the collapsed media settings and restored a centered, title-bearing placeholder in the preview. Shell cache is v311.

- Paper comparison against the specified layout revealed the eyebrow order differed from the reference. It now reads “Lesson 02 · Core concepts” (displayed uppercase via the label style), matching the reference hierarchy. Static cache is v312.

- Paper comparison exposed the header resetting to “Opening local project…” after ordinary rerenders. Save status now derives from saved, saving, and failure state; edits mark the project unsaved before the delayed write. Cache is v313.

- The route registry maps `media` to a selected-image detail state, but the router called an undefined `mediaView()`. Added the route adapter to the existing media-selected Paper renderer so the reference screen can render. Shell cache is v314; live route verification is


## Media selection panel alignment — 2026-11-07

- Reworked the selected-image route to show the reference-style “Image selected” panel with concise guidance. Image replacement and alt text, detailed description, decorative rationale, caption, and attribution remain available in separate disclosures.
- The media route selects the current lesson’s image; its selected state matches the reference outline and compact inline controls. Confirmed at the local media route: the selected image has the rust outline, the compact panel shows inline “Change image” and “Alt text” controls, and Alt text expands to the expected fields. Open Studio remains available as in the reference.
- Added the missing `mediaView()` route implementation after the router referenced it without a function. Bumped the shell cache to v320.
- Removed the redundant “Edit image and alt text” action in the selected state; the selection panel now owns the replacement and alt-text controls. Confirmed the media route at `http://localhost:8768/?screen=media&fresh=320`; the selected panel, inline controls, replacement disclosure, and expanded alt-text fields render. `node --check src/app.js` passed. No tests were run. visual review at a matched viewport and the rest of the visual checklist remain outstanding.


## Static shell freshness — 2026-11-07

- Compared the specified layout with the local Publish screen. The first capture showed stale interface copy and controls; after a page reload it showed the current Publish implementation with the platform mapping, report download, browser-local tracking note, and no acknowledgment checkbox when there are no open accessibility findings. The image comparison remains viewport-mismatched.
- Updated the service-worker install step to fetch shell and PDF.js assets with HTTP cache reload before storing them under the versioned shell cache, preventing stale browser HTTP cache entries from seeding a newly versioned offline shell.
- Bumped the cache to v321. `node --check src/sw.js` passed. The app rendered the current Publish route after reload; first-install/update behavior and offline reopening still need a controlled browser check.


## Scenario Logic connector rendering — 2026-11-07

- Compared the live Logic workspace with the specified layout and the spec requirement for a visual flow plus an equivalent accessible rule list. The SVG and nodes were present, but connectors were only drawn on window resize, so a normal route load showed disconnected cards.
- `render()` now schedules connector drawing after the flow route's DOM is committed. Reloading the Logic screen rendered six SVG paths for the five-node starter scenario. Selecting the projector outcome updated the selected-node panel and disabled destination-add controls for the terminal node. Expanding the rule-list alternative exposed editable choice text, destinations, feedback, points, guards, actions, and unconditional connections in the accessibility tree.
- Shell cache is v322. `node --check src/app.js` passed. Layout remains viewport-mismatched; branch editing and keyboard-only round-trip still need broader manual review.


## Home, Create, and project-list route — 2026-11-07

- Compared the live Home and Create screens with the specified layout. The Create choices and first-time guide align closely with the reference; Home had the referenced “View all projects” action missing.
- Home now shows the three most recent projects and links to a new All projects route, which lists every local project. Added the route to the machine-readable registry.
- The first Home load also showed old copy until reloading. Versioned the HTML stylesheet/script URLs and matched service-worker shell entries at v324 so the initial uncontrolled page bypasses stale HTTP cache entries. First-load Home now shows the current copy and transitions from “Saving…” to “Saved on this device.”
- The All projects route now supports rename and recoverable archive/restore. Archiving reads, validates, and moves the project in one IndexedDB transaction; the active project cannot be archived. Added the v4 storage upgrade, recovery UI, and static-hosting documentation. The project actions remain behind a compact Options disclosure to keep the reference card layout uncluttered. Shell cache/query version is v326.
- Browser QA on a fresh localhost origin verified renaming and restoring the original title, creating a second temporary course, archiving the non-active course, and restoring it. The starter course was restored and retained; the temporary test course is isolated to that localhost port's browser origin. `node --check src/app.js`, `src/local-store.js`, and `src/sw.js` passed. Matched-viewport comparison and broader project-management behavior remain outstanding.

## Home reference alignment — 2026-11-07

- Captured the running Home screen at the reference size (1512 × 950) and compared it directly with the specified layout. Headline, action tiles, spacing, and recent-project row aligned closely; the row had an extra Options disclosure that pushed its arrow inward compared with the reference.
- Hid project-management options on Home while retaining them on All projects. A follow-up capture shows the recent-project arrow in the reference position and restores the clean reference card hierarchy. The reference's “Demo” save label and disclaimer were not copied because this is the functional local authoring app.
- Bumped the static shell/query version to v327. `node --check src/app.js`, `src/local-store.js`, and `src/sw.js` passed. No tests were run.
- A Paper capture at the same 1512 px width also matched the visible top section of the specified layout: outline width, breadcrumb, lesson eyebrow/title, intro, diagram, and selected quiz placement align. The reference extends below the current viewport; deeper-page and responsive comparisons remain open.

## Project backup workflow — 2026-11-07

- Filled the `/projects` backup gap from the route specification: All projects has an `.lessonglyph` import action, and each project’s Options disclosure includes its own editable backup download. Imports validate the archive and add it to IndexedDB without replacing the open course; ID collisions with local or archived projects receive a fresh ID. The project index now lists every local project instead of stopping at 50, and it is rebuilt from IndexedDB rather than copied into localStorage.
- Confirmed the All projects route and control names in the browser. Imported a valid generated `.lessonglyph` archive: it appeared as a second project with a new ID because its original ID collided with the active sample course, and the active course stayed open. The per-project backup action completed and showed its success status. The browser automation did not expose a download path, so re-importing the exact downloaded browser file remains unverified. Shell cache/query version is v328; `node --check src/app.js`, `src/local-store.js`, and `src/sw.js` passed. No automated tests were run.

## Project schema migration — 2026-11-07

- Added a forward-chaining migration registry with an explicit v1-to-v2 project migration and made new projects use v2. Existing saved projects are normalized and rewritten when opened; archived records and saved versions migrate when restored; source archives migrate during import. Unknown schema tags are still rejected by validation. The archive container remains version 1 and its integrity hash is checked before project migration.
- Updated the existing schema assertion and versioned static shell references to v329. A direct Node migration probe upgraded a legacy v1-shaped starter project to v2, validated all five lessons, and confirmed an unknown v99 schema is rejected. `node --check` passed for `src/project-model.js`, `src/local-store.js`, `src/app.js`, and `src/sw.js`. No automated test suite was run.


## Save-on-background recovery — 2026-11-07

- Pending project writes now flush on `visibilitychange` to hidden and `pagehide`, with one shared in-flight guard so both lifecycle signals do not start duplicate flushes. This narrows the unsaved debounce window when an author leaves the page; an asynchronous browser write cannot guarantee recovery after forced process termination or storage failure.
- Bumped HTML and service-worker cache references to v330. `node --check src/app.js` passed. No automated tests were run.

- Browser verification at localhost: edited the Course title and navigated away immediately, before the 180 ms autosave debounce; on return, the changed title was present and the save status reported success. Restored the sample title and confirmed it saved. At 1512 × 950, the Review layout’s two-column hierarchy and review summary matched the specified layout; the starter course correctly shows zero findings instead of the reference’s illustrative findings. The temporary viewport was reset.


## Mobile Review navigation — 2026-11-07

- The 390 px reference shows Review sections in a horizontal, scrollable row. The current route stacked them because the `side()` renderer wraps navigation items in a plain div, while mobile CSS only made the lesson-outline wrapper transparent. The mobile rule now makes that navigation wrapper participate in the flex row and hides its scrollbar; browser inspection at 390 px confirmed the horizontal row and hidden scrollbar.
- A live Review check exposed two starter-scenario findings: intermediate nodes were typed as terminal outcomes despite continuing to the final scene. The starter graph now uses ordinary scenes for those nodes, preserving the learner path while matching the quality rule. HTML and service-worker shell references are v336; `node --check` passed for `src/project-model.js`, `src/app.js`, and `src/sw.js`.
- At this point the current browser origin still held a v2 starter course and the two findings; the following v3 migration entry records the eventual correction and browser confirmation.

## Mobile Paper outline alignment — 2026-11-07

- Compared the 390 px Paper view with the specified layout. The mobile media rule hid module headings, but a later base `.side-group` rule restored `display:flex`, leaving the module toggle visible and reducing space for lesson tabs. Added a final narrow-screen override so the lesson strip matches the reference; lesson buttons retain their module context for assistive technology.
- Bumped HTML and service-worker cache references to v337. Browser capture at the responsive viewport now shows the Welcome, active Follow the signal, and Knowledge check tabs without the module label. The rest of the visible Paper hierarchy remains close to reference. `node --check src/sw.js` passed; no automated tests were run.

## Starter scenario migration — 2026-11-07

- The starter scenario correction previously applied only to newly created projects. Local storage normalizes and rewrites saved projects on load, so added the explicit v2-to-v3 migration to correct outcome nodes that still have outgoing paths in the app-owned `local-default-course`. User-created project IDs are untouched; unknown future schema versions still fail closed. New projects use v3.
- Updated the schema assertion, README, and ADR. Static shell references are v338; `node --check src/project-model.js` and `src/sw.js` passed. Browser reload on the existing localhost origin migrated the saved starter course and Review now reports 0 open findings (down from the two terminal-node findings).

## Bounded Office decompression — 2026-11-07

- The DOCX/PPTX worker checked uncompressed part size only after `Response.arrayBuffer()` had inflated the entire stream. Replaced that with incremental decompression capped at the archive's declared expanded size; mismatched or oversized output aborts before full allocation. Existing compressed-file, total-expansion, per-part, path, and CRC limits remain in place.
- Updated importer documentation and static cache references to v339. `node --check src/import-worker.js` and `src/sw.js` passed. The parser continues to run in its dedicated worker; malformed-archive behavior has not been exercised with adversarial fixtures.

## Mobile question editor alignment — 2026-11-07

- Compared the specified layout with the live Question editor at 390 px. A broad form-field rule expanded each correct-answer radio to nearly the full row width, leaving the answer text input about 25 px wide. The radio and text field were also nested in the same label, so text editing could toggle correctness.
- Separated the controls semantically and gave answer rows dedicated radio, text, status, and action columns. The new mobile capture shows readable full-width answer fields and the correct badge aligned beside the selected answer, with the reference's stacked editor/preview flow intact. Shell/query cache is v340; `node --check src/app.js` and `src/sw.js` passed.

## Mobile branching graph alignment — 2026-11-07

- The first 390 px capture of Logic showed a 190 px minimum grid width for every node, so only the start node and a fragment of the next node were visible. The reference uses compact cards and leaves horizontal scroll for the larger graph.
- Moved the grid column count into a CSS custom property and reduced mobile card columns to 112 px with 18 px gaps; desktop dimensions remain unchanged. The refreshed capture shows the start and decision nodes together, with a horizontal scrollbar indicating additional branches. The full accessible connection list remains below the graph. Shell/query cache is v341; `node --check src/app.js` and `src/sw.js` passed.

## Publish format-specific controls — 2026-11-07

- The mobile Publish visual review showed a SCORM simulator action above the package-format selector even while Standalone HTML5 was selected. That diagnostic applies to SCORM output, so it now appears only for SCORM 1.2 and SCORM 2004 selections. Updated the introduction to match the supplied reference wording.
- Browser inspection at 390 px confirmed the default static-hosting flow begins with Package format and no SCORM-only action. Selecting SCORM 1.2 reveals the simulator action and SCORM-specific mapping; restoring Standalone HTML5 removes it. Shell/query cache is v342; `node --check src/app.js` and `src/sw.js` passed.


## Unknown deep-link route — 2026-11-07

- The router previously displayed Paper for an unrecognized ?screen= value, while leaving the unknown destination in the URL. Added an accessible Page not found view that identifies the missing destination and offers direct Home and Paper actions; it does not create or modify course content.
- Updated the stylesheet/script query versions and service-worker cache to v343. `node --check src/app.js` and `src/sw.js` passed. Browser inspection at `?screen=missing-route` showed the accessible error heading and both recovery buttons. Open Paper returned to the course editor; Open project home returned to Home. No course content was changed.



## Browser Back and Forward navigation — 2026-11-07

- The router used history.replaceState, so workspace changes replaced the current browser entry and did not provide an in-app Back/Forward route stack. Added route transitions that push distinct workspace entries and restore screens on popstate, while preserving other query parameters and the route-specific cleanup for imports, previews, and scenario testing.
- Updated static asset query versions and service-worker cache to v344. `node --check src/app.js` and `src/sw.js` passed. Browser inspection from Home to Review showed `?screen=review` while preserving `&build=344`; Back restored Home, and Forward restored Review. Route state and course content were checked separately; no course content was edited. No automated tests were run.



## Learner Preview media and question fidelity — 2026-11-07

- The live Preview capture showed the signal-path caption flowing beside and over the diagram because .media-frame used a horizontal flex layout. Media figures now stack the illustration, long description, and caption, and use authored alternative text as the diagram’s accessible name. The question legend now shares the large serif treatment used by the Quiz reference.
- Shell/query cache is v346. Browser inspection at the 1512 × 950 reference viewport confirmed the caption sits below the diagram and no longer overlaps the projector; the quiz prompt now uses the serif heading size shown in the specified layout. The accessibility tree exposes the saved alternative text as the diagram name. `node --check src/app.js` and `src/sw.js` passed. The viewport was reset and the QA origin returned to Home; no course content was changed. No automated tests were run.



## Workspace route focus — 2026-11-07

- Route changes previously rendered a new workspace and updated the live announcement but left keyboard focus on the removed navigation button. After each app route change or browser Back/Forward transition, focus now moves to the destination’s primary heading. The heading receives `tabindex=-1` only when needed; user-facing controls are not inserted into the tab order. Removed the redundant route live announcement so the focused heading provides the page context.
- Static cache/query versions are v347. `node --check src/app.js` and `src/sw.js` passed. Browser interaction from Home to Review focused the “Ready for a final look?” heading; Back returned focus to the Home heading, and Forward returned focus to the Review heading. The QA origin was returned to Home and the temporary tab closed. No automated tests were run.



## Paper and Storyboard continuity — 2026-11-07

- Paper and Storyboard keep the selected lesson and maintain separate workspace scroll positions. Switching between them restores focus to the matching lesson card, title, introduction, or block editor when available; the selected lesson remains the fallback target. Other route changes continue to focus their destination heading.
- Static asset query versions and service-worker cache are v348. `node --check src/app.js` and `node --check src/sw.js` passed. Browser inspection confirmed the selected Troubleshooting scenario lesson remained selected and focus returned to its card on Storyboard and its title editor in Paper. The manual scroll-retention check could not establish a nonzero scroller offset in the current course viewport; no course content was edited. No automated tests were run.

## Lesson reordering feedback — 2026-11-07

- Storyboard move controls now restore focus after rerender and announce the moved lesson relative to its neighbor (for example, “Moved Troubleshooting scenario before Knowledge check”) through the polite status region. This describes the learner-visible order change rather than only giving a numeric position.
- Static asset query versions and service-worker cache are v349. `node --check src/app.js` and `node --check src/sw.js` passed. No automated tests were run.

- Follow-up in v350: the generic toast previously overwrote the specific polite announcement because both use the same status region. The lesson-specific announcement now runs after the toast. Browser verification on a clean v350 origin confirmed the moved ordering, exact announcement, and focus on the active move control; moving the lesson back restored the original order.

## Lesson context menu — 2026-11-07

- Storyboard cards and Paper outline lesson rows expose a context menu from right-click, the Context Menu key, or Shift+F10. The menu provides Open, Move earlier/later, Duplicate, and Delete actions; it supports arrow navigation, Home/End, Escape return to the source lesson, click-away dismissal, and the existing delete confirmation.
- Static asset query versions and service-worker cache are v353. `node --check src/app.js` and `node --check src/sw.js` passed. No automated tests were run.
- Browser inspection on a clean v351 origin (menu placement received a viewport-bound clamp in v352) confirmed right-click opens the menu on Storyboard and Paper, Shift+F10 opens it from the focused lesson card, ArrowDown changes the focused menu item, Escape closes the menu and restores focus to the invoking lesson, Open lesson routes to the selected lesson, and Delete opens the existing confirmation dialog. The dialog was canceled; no source content changed.
- In v353, moving from Paper’s outline restores focus to the moved lesson row; Storyboard continues to return focus to its move controls. Both paths share the neighbor-specific polite announcement.

## Header project context menu — 2026-11-07

- The current course title now opens the project context menu specified for the shared header. It provides Rename, Back up, Version history, Project settings, and Return to projects, wired to existing local routes and actions. The menu opens with keyboard/pointer interaction, focuses its first item, supports arrow/Home/End navigation, closes on Escape or outside click, and returns focus to the title on Escape.
- Static asset query versions and service-worker cache are v354. `node --check src/app.js` and `node --check src/sw.js` passed. Browser verification on a clean origin confirmed open/focus, ArrowDown navigation, Escape return, click-away close, and Version history navigation; the QA origin was returned Home and closed. No project data was modified; no automated tests were run.

## Icon-only control names — 2026-11-07

- The outline’s plus button and modal close buttons previously exposed no accessible name. Added explicit names (“Add lesson”, “Start a new course”, and “Close dialog”) through the shared button helper while preserving the icon-only visual treatment.
- Static asset query versions and service-worker cache are v355. `node --check src/app.js` and `node --check src/sw.js` passed. Browser inspection on a clean origin confirmed the outline button is announced as Add lesson and the Add a lesson dialog exposes a Close dialog button. The dialog was canceled without modifying course content; no automated tests were run.

## Lesson context menu state — 2026-11-07

- Lesson context-menu triggers now expose `aria-expanded` accurately while open and return to collapsed on Escape or click-away dismissal. The menu container has the matching stable ID for assistive-technology context.
- Static asset query versions and service-worker cache are v357. `node --check src/app.js` and `src/sw.js` passed. Browser inspection on an isolated origin confirmed Paper outline and Storyboard card triggers report false → true → false across open/close, including Paper click-away. The course content was not changed; no automated tests were run.
- Scroll-retention follow-up: with Paper scrolled to `window.scrollY ≈ 751 px`, switching to Storyboard opened at `0 px` and returned to Paper at the saved `≈ 751 px`; focus landed on the selected Storyboard lesson and then the Paper title editor. This directly verifies the route-pair scroll/selection/focus requirement. The isolated course was not edited.

## Paper block toolbar — 2026-11-07

- The selected/focused Paper block toolbar now presents Edit where direct editing applies, Duplicate, Move (up/down), and Options (delete and language). Specialized quiz and media blocks keep their direct editor controls; their existing Studio links remain on supported content types.
- Media routing now selects image, audio, or hotspot blocks. Move and Options use native disclosures with Escape return to the summary and click-away dismissal. Static assets are v358; node --check passed for src/app.js and src/sw.js. Browser verification was completed on isolated port 8891.

- Browser inspection on isolated port 8891 showed the toolbar on the selected quiz and focused callout, while the image retained its dedicated edit control. Options exposed Delete and Language; Escape returned focus to its summary and clicking the outline dismissed it. On isolated port 8892, Move up and Move down both reordered the callout; the callout was moved back to its original position. Edit image and alt text opened the selected-image editor, showing the image replacement and alt-text disclosures. No course content changes remained after restoring the original callout order.

- The visible Paper hierarchy remains close to the specified layout. Audio and hotspot editor routes were not exercised.

## Responsive image fit — 2026-11-07

- Added an image Display setting in the selected-media editor: Contain, Cover, or Natural. The selection persists on the image block, updates the author preview immediately, and the learner renderer uses the same value. Contain is the default for existing courses; Cover may crop meaningful edge details, so the UI says so.
- Added project validation for supported fit values, static assets are v360, and node --check passed for src/app.js and src/project-model.js. Browser verification confirmed the selector values and restoration to the default. Raster-image crop fidelity remains unverified.

- Isolated browser preview at port 8893 exposed the Display selector with Contain selected, changed it to Cover, and restored Contain. The starter block is a generated diagram rather than an attached raster image, so the state change was verified but photo cropping was not visually checked; no non-default fit remains saved.

## Image source and license metadata — 2026-11-07

- The selected image editor now stores separate Attribution, Source, and License values. Project validation bounds the two added fields, and saved metadata is presented with the learner-facing image caption as escaped text. Service worker cache is v360; node --check passed for src/app.js and src/project-model.js. Browser verification confirmed the new fields and local save.

- Isolated browser preview at port 8894 exposed the new Source and License inputs. Entered a citation and CC BY 4.0; both appeared in the controls and the app returned to its saved status. This starter uses an inline diagram with no attached raster asset, so learner-facing attribution rendering was not exercised. The test was confined to that temporary browser origin.

## Media library type filters — 2026-11-07

- Added an accessible media-type filter for images, video, audio, and files next to the existing filename/lesson search. Type and text filters combine; the result count updates in a polite status region. Cards show an explicit shared-use count when an asset is referenced by more than one block.
- Static asset query versions and the service worker cache are v361; node --check src/app.js passed. Browser interaction with populated media remains unverified because the isolated starter project has no attached media assets.


## Reuse an existing media asset — 2026-11-07

- The selected image editor and hotspot editor link to the Media library. While either block remains selected, image cards offer a one-block Use action; its note clarifies other shared uses are unchanged. Replacing a reference is undoable and releases the old asset only when it has no remaining uses.
- The inline signal-path diagram yields to an attached asset, and returns when the attachment is removed. Static asset query versions and service-worker cache are v363; node --check src/app.js passed. Browser verification with a populated library remains

- On isolated port 8895, Browse media library navigated from the selected image block to the Media library while retaining the current selection. That clean origin contains no attached assets, so the image-card Use action could not be exercised there; no working course content was changed.

## Audio and video media credits — 2026-11-07

- Added separate Source and License fields to the audio and video editors. The existing field handlers persist them; project validation allows these fields only for image, audio, and video blocks with explicit length limits. Audio/video learner output displays escaped attribution, source, and license text.
- The exported image renderer now uses the selected fit, displays an attached asset even when the block has the built-in signal-path fallback, and includes source/license credits. Static queries and service worker cache are v364; node --check passed for app.js and project-model.js. Browser verification for audio/video fields and raster export remains

## Add media from the library — 2026-11-07

- Added an Add media picker to the Media library for the supported image, audio, video, PDF, text, CSV, RTF, and ZIP formats. It applies the project per-file, image-total, and overall-media limits and validates the candidate project before saving an unattached asset.
- Library cards can now assign matching asset types to selected image/hotspot, audio, video, and download blocks. Replacing a reference remains block-scoped and undoable; a released asset is removed only after its last use. Static asset query strings and service-worker cache are v366; node --check passed for src/app.js. Browser UI showed Add media in the empty library; file selection and upload could not be exercised through the in-app browser.

## Opt-in external video embeds — 2026-11-07

- Implemented the Embed block for HTTPS YouTube and Vimeo URLs. Authors explicitly opt in before a provider iframe appears in learner output; unknown hosts and malformed IDs never become iframe sources. The authoring editor warns that playback needs internet, supports an optional transcript, and accessibility review prompts verification of captions and transcript. Automated axe scans substitute a local note instead of loading third-party frames.
- Static asset queries and the service-worker shell cache are v367. JavaScript syntax checks passed for app.js and project-model.js. Browser review and provider playback were not exercised in this milestone.
- The authoring app Content Security Policy allows frame connections only to the privacy-enhanced YouTube and Vimeo player origins used by the opt-in external video block. Static cache and script/style query versions are v368.
- Vimeo URL normalization now also accepts unlisted share URLs whose private hash is part of the path and converts the hash to the player query parameter. Provider host, numeric video ID, HTTPS, and hash-character validation remain enforced. Static cache and query versions are v369.

## External embed authoring defaults — 2026-11-07

- New Embed blocks now start with an explicit empty URL, disabled external playback, and an empty transcript. Their title is “External video.” This keeps new authoring state aligned with the opt-in policy and avoids relying on implicit missing fields.
- Static assets and service worker cache are v370; app.js and project-model.js syntax checks passed. This was a code-path review; provider playback has not been verified.

## Paper insertion point alignment — 2026-11-07

- Paper now shows one Add content divider after the selected block, or after the final block when selection is absent. Empty lessons retain Add your first block. This removes the extra trailing divider visible in the prior visual review and keeps insertion attached to the current editing context.
- Compared the Paper route against the specified layout at 1512×1346. Static asset and service-worker cache versions are v371; app.js syntax check passed.
- In the reference matched Paper capture, the last callout now uses reduced Paper-only block spacing. Its learner presentation keeps the existing callout spacing. Static assets and service-worker cache are v372; app.js syntax check passed.
- The compact callout spacing applies only when a callout is the final Paper block; earlier callouts keep standard content-block spacing. Static asset and service-worker versions are v373.

## Video editor desktop reference follow-up — 2026-11-07

- The 1512×950 capture showed an empty Caption cues section taking vertical space when no captions are imported. The editor now hides that empty section while preserving caption cues and validation errors when present. Widened the player/timeline column modestly to better match the reference balance.
- Static asset query strings and service worker cache are v402. JavaScript syntax checks passed. A browser preview at 1112 px confirmed the empty section is hidden; exact comparison at the 1512 px reference viewport remains outstanding.

- Follow-up browser preview at 1112 px confirmed the empty caption section is omitted and the player/timeline remains beside a usable checkpoint editor. This verifies responsive behavior at that viewport; the supplied 1512 px desktop image still needs an exact-size comparison.


## Portable backup input limits — 2026-11-07

- Added a File-based .lessonglyph reader that checks the 60 MB archive limit before calling arrayBuffer, and routed the project import, native restore, and fallback restore flows through it. The archive parser independently enforces the same buffer limit, a 50 MB `project.json` limit, and a 4 KB `manifest.json` limit.
- Static asset queries and service-worker cache are v403. `node --check` passed for src/archive.js and src/app.js. The 32 service-worker shell paths all exist; index query versions and the cache name match v403. Round-trip and malformed archive behavior were not exercised.


## Portable backup restore fallback correction — 2026-11-07

- Corrected the hidden file-input restore handler to pass the File object to the bounded reader. The previous wiring passed an ArrayBuffer, which cannot satisfy the reader's pre-read size check and would prevent fallback restores from working.
- Static asset query strings and service-worker cache are v404. Syntax checks passed for the changed JavaScript files; runtime restore was not exercised.


## Static deployment path-prefix review — 2026-11-07

- Source inspection confirms the service worker registration (./sw.js), manifest id/start_url/scope and icon paths are relative. App route history updates the existing URL, preserving its deployment path. The app-authored sources contain no root-relative /src, /assets, worker, stylesheet, or script URLs. This supports the documented subpath deployment; a live deployment beneath a path prefix was not exercised.


## Video checkpoint editor reference alignment — 2026-11-07

- Reworked the selected checkpoint form around the reference's timestamp, question, pause, and accessibility sections. Secondary activity type and feedback settings remain available in a collapsed disclosure. The Manage captions button opens the media details and focuses caption-file selection. Timestamp editing accepts mm:ss, hh:mm:ss, and optional milliseconds while storing seconds in the existing project model.
- Increased the placeholder player to 300 px and added a visible checkpoint action below it. Static asset query strings and service-worker cache are v406. The checkpoint settings disclosure now lives in the header; caption details open from Manage captions and remain hidden otherwise. Syntax checks passed; matched viewport browser review is in progress.


- Matched the 1512×950 CSS viewport. The video player and timeline measure 654×300 and 654×98 px; the editor columns are 701 and 426 px at x=306 and x=1026. Compacting checkpoint spacing brings the target card bottom close to y=741. Cache and query versions are v408.


- The 1512×950 capture now places the card bottom at y=745 (reference y=741), with player/timeline geometry and columns closely aligned. Manage captions opens the video metadata and focuses caption selection. Timestamp edits now synchronize the visible timeline chip and placeholder readout. Cache and asset query versions are v410.


- Browser interaction confirmed mm:ss.f input updates the project-backed timestamp, checkpoint chip, and placeholder readout together; restoring 00:42 restored the reference content. Manage captions expands the hidden media details and moves focus to the caption file control.


## Office import ZIP structure hardening — 2026-11-07

- The DOCX/PPTX worker now requires a single-disk ZIP with a directory that ends at EOCD; bounds every central/local record; rejects duplicate, traversal, absolute, drive, symlink, special-file, encrypted, unsupported-flag, and unsupported-version entries; matches local headers and filenames to central records; validates data descriptors; rejects overlapping entry ranges; and enforces a 1 MB / 2000:1 suspicious-compression check before extraction. All entries contribute to the existing 40 MB expansion budget, even when they are not extracted.
- Cache name is v411; the import worker is precached with the updated shell. `node --check src/import-worker.js` passed. No import fixtures were executed in this review.



## ZIP data-descriptor signature edge case — 2026-11-07

- The Office ZIP parser now recognizes an optional descriptor signature only when the following CRC, compressed size, and expanded size all match. This preserves valid unsigned descriptors whose CRC equals the signature magic value. Cache name and indexed asset queries are v412. `node --check src/import-worker.js` and `src/app.js` passed; no document fixtures were run.


## PDF vector page visual references — 2026-11-07

- The PDF worker detects vector path operators on text-bearing pages and adds a bounded JPEG page visual reference when rendering succeeds and the remaining 15 MB project media budget permits it. The import warning identifies pages, explains that text is repeated, and asks authors to review placement and add alternative text or mark the image decorative. Existing OCR and Office-media limits remain. Cache and indexed asset queries are v413. `node --check src/pdf-import-worker.js` passed; no PDF fixtures were run.


## Hunspell continuation flags — 2026-11-07

- The local spelling worker now retains and applies affix continuation flags through a maximum of four derivation rounds, tracks distinct continuation paths and minimum derivation depth to break cycles without discarding valid alternate paths, and caps each root at 512 generated forms. Crossable prefix/suffix pairs remain supported. Compound rules and other advanced Hunspell features remain unsupported. Cache and indexed asset queries are v414. `node --check src/spelling-worker.js` passed; no dictionary fixtures or test suites were run.


## Dictionary continuation queue performance — 2026-11-07

- Replaced front-removal from the Hunspell continuation queue with a cursor-based traversal, avoiding repeated array shifts for large installed dictionaries. Cache and indexed asset queries are v415. `node --check src/spelling-worker.js` passed; no fixtures or test suites were run.


## Crossable continuation affixes — 2026-11-07

- Continuation-flag derivations now also combine matching crossable prefix and suffix rules when both are supplied by a chain. The combination remains subject to the existing four-round and per-root form limits. Cache and indexed asset queries are v416. `node --check src/spelling-worker.js` passed; no dictionary fixtures or test suites were run.


## Offline save lifecycle deduplication — 2026-11-07

- Consolidated hidden-tab and pagehide handling so learner activity clocks are paused and pending course edits are flushed through one guarded save path. The prior duplicate listeners could start two concurrent full-project IndexedDB writes for the same leave event. Cache and indexed asset queries are v417. `node --check src/app.js` passed; no test suites were run.


## PWA install icon sizes — 2026-11-07

- Added square 192×192 and 512×512 raster app icons alongside the scalable SVG in the web app manifest and service worker shell. This meets Chromium's documented minimum manifest icon sizes for install promotion. Cache and indexed asset queries are v418. Source: [Chrome PWA install criteria](https://web.dev/articles/install-criteria).


## Installed launch route — 2026-11-07

- Changed the web app manifest start URL to Project home to match the supplied first-run flow; preserved the existing manifest ID to keep app identity stable. Cache and indexed asset queries are v419.


## Word heading hierarchy preservation — 2026-11-07

- DOCX Heading 1 remains a lesson boundary; Heading 2–6 are now retained as matching semantic heading elements in the authoring paper, learner preview, and exported lesson. Text blocks expose an editable Heading 2–6 selector, and project validation constrains the stored level. Cache and indexed asset queries are v421. `node --check src/app.js` and `src/project-model.js` passed; no Office fixtures or test suites were run.


## DOCX inline semantics — 2026-11-07

- Replaced flat text extraction with an ordered Word run walker that preserves tabs, line breaks, and footnote/endnote reference positions. Bold/italic runs become inline formatting; only absolute HTTP(S)/mailto external hyperlink targets become links, and unsupported destinations keep visible text with a conversion warning. Table cell text uses the same inline conversion. Cache and indexed asset queries are v422. `node --check src/app.js` passed; no Office fixtures or test suites were run.


## Combined inline emphasis formatting — 2026-11-07

- The rich-text formatter now handles combined bold-and-italic Markdown markers before its separate strong/emphasis rules, matching DOCX runs with both properties. Imported hyperlink destinations percent-encode Markdown delimiter characters so they cannot be reinterpreted as formatting in generated links. Cache and indexed asset queries are v423. `node --check src/app.js` passed; no Office fixtures or test suites were run.


## PowerPoint inline text semantics — 2026-11-07

- PPTX slide paragraph conversion now preserves bold/italic runs, safe absolute HTTP(S)/mailto hyperlinks, and existing bullet/number markers in source order. Unsupported hyperlink relationships retain their label and produce a conversion warning. Cache and indexed asset queries are v424. `node --check src/app.js` passed; no Office fixtures or test suites were run.


## Import source chooser reference alignment — 2026-11-07

- Compared the rendered Import route with the specified layout. Restored the reference's six Word, PowerPoint, PDF, Images, Audio, and Video cards in the 3 × 2 grid. Markdown and plain-text imports remain supported and are detected by extension through the local-file picker.
- The current browser capture used a 1112 × 1191 viewport; the supplied reference is 1512 × 950, so panel proportion and hierarchy were checked but this is not a matched-viewport capture.
- Static asset queries and the service-worker shell cache are v425. `node --check src/app.js` and `src/sw.js` passed. No file was selected and no course content was changed.


## Office embedded media loss reporting — 2026-11-07

- The Office ZIP worker previously extracted PNG/JPEG/GIF/WebP files but skipped other files under `word/media`, `ppt/media`, and embedded-object folders without returning a record. It now returns bounded metadata for these parts, distinguishing unsupported formats from items over the import size limits.
- DOCX and PPTX conversion previews now warn authors when embedded media or objects were not imported, and keep image-specific warnings separate. Original files remain available for manual review. No Office media types beyond the existing supported raster images are extracted in this change.
- Static asset queries and the service-worker shell cache are v426. `node --check src/import-worker.js`, `src/app.js`, and `src/sw.js` passed. Office fixtures were not run.


## PPTX source slide provenance — 2026-11-07

- PPTX review sections now display their one-based source slide number, and imported lesson provenance stores that locator. The number comes from the actual `slideN.xml` part path, so gaps in slide part numbering do not shift the source reference. PDF section previews likewise show the existing page locator.
- Static asset queries and the service-worker shell cache are v427. `node --check src/app.js` and `src/sw.js` passed. Office fixture and saved-project round-trip checks were not run.


## Externally linked Office media warnings — 2026-11-07

- DOCX main-document relationships and PPTX slide relationships are checked for external image, audio, video, media, OLE-object, and package targets. These relationships are counted for the author preview; their destinations are never fetched or executed. Conversion warnings identify the omitted references, and Import guidance now describes the supported PPTX subset accurately.
- Static asset queries and the service-worker shell cache are v428. `node --check src/app.js` and `src/sw.js` passed. Office relationship fixtures were not run.


## Office chart and diagram omission reporting — 2026-11-07

- The bounded Office ZIP inventory now records Word and PowerPoint chart/diagram XML parts without parsing or executing them. Import previews warn when those parts were not converted and ask authors to reconstruct the information as editable content.
- Updated Import guidance to describe chart and diagram limits. Static asset queries and the service-worker shell cache are v429. `node --check src/app.js`, `src/import-worker.js`, and `src/sw.js` passed. Office chart/diagram fixtures were not run.


## Safe SVG image import — 2026-11-07

- Added a local SVG sanitizer that accepts a bounded allowlist of vector shapes, text, and gradients; removes scripts, style blocks, foreign objects, external references, event attributes, and unsupported elements; and rasterizes sanitized output to PNG within the existing image size limits.
- Standalone image import, image replacement, the Media library, and scenario screenshots now accept SVG and store only the sanitized PNG. The original SVG is retained only as an opaque source file and is not rendered in the source preview. Authors still add meaningful alternative text after import.
- `image/svg+xml` was added to the retained-source MIME allowlist. Static asset queries and the service-worker shell cache are v430. `node --check` passed for `svg-import.js`, `project-model.js`, `app.js`, `import-worker.js`, and `sw.js`. Malicious and real-world SVG fixtures were not exercised.


## Office image dimension validation repair — 2026-11-07

- Source tracing found that the DOCX/PPTX import path awaited `validateOfficeImageDimensions`, but no implementation existed; this raised a reference error after parsing and prevented Office previews. Added bounded PNG/JPEG/GIF/WebP header dimension parsing, rejects dimensions above the existing 8000 px / 40 MP caps before browser decoding, validates decodability, and reports invalid images through the existing image-omission warnings.
- Cancellation is checked during per-image validation. Static asset queries and the service-worker shell cache are v431. `node --check src/app.js` and `src/sw.js` passed. Office fixture imports were not run.


## Embedded Office SVG sanitization — 2026-11-07

- DOCX/PPTX extraction now recognizes embedded SVG media parts. The main thread passes each through the existing SVG sanitizer and converts it to a bounded PNG before relationship mapping; unsafe, invalid, over-budget, or oversized SVGs are omitted and included in the normal image review warnings.
- Successful and failed SVG conversions are called out in the Office import review summary. README documents this behavior and retains unsupported/oversized Office media among the limitations. Static asset queries and the service-worker shell cache are v432.
- `node --check src/app.js`, `src/import-worker.js`, and `src/sw.js` passed. Office SVG fixtures and browser rendering were not exercised.


## Import extraction review summary — 2026-11-07

- Compared the import flow with the specification's accessible side-by-side review and uncertainty report requirements. Source preview and per-section selection/title editing already existed; added a visible review summary with counts for source locators, images missing alt text, and media needing transcript/caption review.
- The summary explicitly calls its confidence structural and states that visual fidelity, reading order, and accessibility of the original are not measured automatically, avoiding a misleading numeric score.
- Static asset queries and service-worker cache are v433. `node --check src/app.js` passed. Browser layout and screen-reader behavior were not inspected.


## Import provenance completion — 2026-11-07

- Imported lesson provenance now records the original file's SHA-256 digest, source name/type, import timestamp, unresolved warnings, structural confidence, and source page/slide. If the optional original-file retention is enabled, provenance also points to its retained source record ID.
- The digest reuses the retained-source calculation when possible. If local fingerprinting fails, the import stays uncommitted and reports the error instead of recording incomplete provenance.
- Static asset queries and service-worker cache are v434. `node --check src/app.js` passed; full import-to-undo behavior was not exercised in a browser.


## Office import progress — 2026-11-07

- The Office ZIP worker now reports central-directory entry progress and the Import live status announces the current percentage and entry count for Word/PowerPoint extraction. PDF import already reported page-based progress; cancellation continues to terminate its parser worker.
- Static asset queries and service-worker cache are v435. `node --check src/app.js`, `src/import-worker.js`, and `src/sw.js` passed. Progress and cancellation were not exercised in a browser.


## Video caption sidecar import — 2026-11-07

- The Video source flow now accepts an optional local `.vtt` or `.srt` sidecar alongside the selected video. It enforces the 1 MB caption limit, normalizes SubRip timing to WebVTT, parses cues before preview, and places them in the existing editable caption field.
- The review warning distinguishes imported captions and still calls for accuracy, synchronization, language, and transcript review. Re-selecting the main source clears any previously chosen sidecar so captions cannot be attached accidentally to a different video.
- Static asset queries and service-worker cache are v436. `node --check src/app.js` passed. Sidecar import was not exercised in a browser.


## Imported lesson copyright metadata — 2026-11-07

- The specification says imported material must not be assumed redistributable and authors need a place to record credit and license. Import review now offers optional per-lesson attribution, source/citation, and license/reuse terms, and adds a copyright-rights warning to the extraction report.
- Imported source metadata remains editable in Paper and populated credit fields render in the shared learner HTML used by preview and static/LMS exports. Project validation caps attribution/source at 2,000 characters and license at 1,000.
- Static asset queries and service-worker cache are v437. `node --check src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Browser rendering/export and archive round-trip were not exercised.


## Publish asset license inventory — 2026-11-07

- The publication audit record now snapshots an `LessonGlyph.asset-license-inventory.v1` report containing imported lesson source metadata, embedded asset names/types/sizes, every lesson/block use, author-provided attribution/source/license, and counts where licenses were not recorded.
- Publish provides a standalone JSON download and reports missing license records without treating them as proof of absent ownership or rights. The inventory includes no embedded asset contents.
- Static asset queries and service-worker cache are v438. `node --check src/app.js` and `src/sw.js` passed. Inventory content and UI rendering were not exercised in a browser.

## Imported media source and license fields — 2026-11-07

- Import review now collects attribution, source citation, and license or reuse terms separately for imported images, audio, and video. The values are stored on media blocks, editable in Paper, displayed in learner media credits, and included in the package license inventory.
- Static asset queries and service-worker cache are v439. `node --check src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Browser rendering and an end-to-end import were not exercised.

## Import license completeness summary — 2026-11-07

- Extraction review now counts imported image, audio, and video items without a recorded license or reuse term. It explicitly describes this as a documentation gap, not a determination about ownership or permission.
- Static asset queries and service-worker cache are v440. `node --check src/app.js` passed. Browser rendering and import review were not exercised.

## Static-hosting offline status guidance — 2026-11-07

- Service-worker registration failures were silently discarded. The registration script now records checking, installed, ready/controlling, updating, failed-update, unsupported, file-URL, and error states; Help updates its static-hosting note with the current status and next step without adding a persistent banner to the authoring workspace.
- Static asset queries and service-worker cache are v441. `node --check src/app.js`, `src/register-sw.js`, and `src/sw.js` passed. Browser install lifecycle was not exercised.

## Publish desktop and mobile visual review — 2026-11-07

- Compared the specified layout with the current Publish template and responsive CSS. The desktop configuration/summary columns, stacked narrow layout, primary export action, review acknowledgment, platform-validation status, and horizontal mobile workspace navigation are present.
- The app uses real format and platform settings, compatibility guidance, quality reports, and export audits instead of demo data. No layout change was warranted from this comparison. Current browser rendering remains unverified because a fresh localhost preview could not be reached.

## Offline status registration-state correction — 2026-11-07

- Status now derives `installed` from an active or waiting worker, `updating` from an installing worker, and an error when registration resolves without any worker and no controller. This avoids presenting a failed first install as a reloadable app shell.
- Static asset queries and service-worker cache are v442. `node --check src/register-sw.js`, `src/app.js`, and `src/sw.js` passed. Runtime failure states were not browser-exercised.

## Rich-text pasted link destination preservation — 2026-11-07

- Sanitized rich-text paste already persists through the structured Markdown serializer. Link destinations from pasted anchors now percent-encode spaces and parentheses so the Markdown renderer can recover valid HTTP(S)/mailto links through learner preview and exports.
- Static asset queries and service-worker cache are v443. `node --check src/app.js` passed. Browser editing and export behavior were not exercised.

## Rich-text pasted link label round-trip — 2026-11-07

- Rich-text serialization now escapes closing square brackets and backslashes in pasted anchor labels, and the Markdown renderer decodes those escapes while parsing links. Combined with the prior destination normalization, safe pasted links with punctuation in their labels or URLs retain their target and visible text.
- Static asset queries and service-worker cache are v444. `node --check src/app.js` passed. Browser paste and learner rendering were not exercised.

## Office hyperlink label escaping — 2026-11-07

- Word and PowerPoint adapters now escape closing brackets and backslashes in imported hyperlink labels using the same helper as rich-text edits. Imported destinations retain their existing safe-scheme and Markdown-delimiter handling.
- Static asset queries and service-worker cache are v445. `node --check src/app.js` passed. Office fixture imports and learner rendering were not exercised.

## Word list hyperlink preservation — 2026-11-07

- Grouped Word list items now append their parsed Markdown instead of plain extracted text, preserving safe hyperlink labels and destinations across each list item.
- Static asset queries and service-worker cache are v446. `node --check src/app.js` passed. Office fixture imports were not exercised.

## Offline shell asset version alignment — 2026-11-07

- The v446 page referenced newer versioned scripts and styles than the service worker's shell precache list, so an offline install could remain on stale app assets. The v447 shell now requests the same versions as `index.html`, and the service-worker cache name advances with the correction.
- Version alignment was checked in the page and precache list. `node --check src/sw.js` passed; browser offline installation was not exercised.

## Rich-text table pipe round-trip — 2026-11-07

- The table parser now splits only unescaped Markdown pipes and restores escaped literal pipes within cell text, matching the rich-text serializer used for pasted tables.
- Static asset queries and service-worker cache are v448. `node --check src/app.js` passed. Browser paste and export rendering were not exercised.

## Mobile lesson navigation focus — 2026-11-07

- Selecting a course outline lesson now restores focus to the newly active lesson button. On narrow screens, the horizontal lesson strip also scrolls that button into view, keeping keyboard navigation and offscreen lesson jumps oriented.
- Static asset queries and service-worker cache are v449. `node --check src/app.js` passed. Mobile browser behavior was not exercised.

## Responsive authoring and learner accessibility scans — 2026-11-07

- Authoring routes and generated learner lessons are scanned at 1280×900 and 390×844. Findings record their viewport context; incomplete checks retain route/lesson context. Publishing refreshes prior desktop-only course scans.
- The learner scan now relies on load completion and synchronous layout updates after toggling lesson visibility, avoiding animation-frame waits in its offscreen iframe.
- Static asset queries and service-worker cache are v452. `node --check src/app.js` and `src/sw.js` passed. Browser scans and export flow were not exercised.

## Embedded Office audio and video extraction — 2026-11-07

- The bounded Office worker now extracts referenced embedded MP3, M4A, AAC, Ogg, WAV, MP4, and WebM parts within the existing 15 MB course media cap (2.5 MB image budget plus 12.5 MB audio/video budget). DOCX and PPTX references become reviewable player blocks; duplicate relationship IDs targeting the same package path create one block. Import warns that media is appended after surrounding text and requires transcript/caption and placement review. Unsupported types, oversized media, and external links remain reported rather than fetched.
- Static asset queries and service-worker cache are v454. `node --check src/app.js`, `src/import-worker.js`, and `src/sw.js` passed. Office files with embedded media were not browser-exercised.

## Studio mobile reference action row — 2026-11-07

- Added the reference-style always-visible Edit scene, Edit decision logic, and Test scene actions below the Studio stage. Edit scene toggles the details editor and focuses the title field when opened; Edit decision logic opens the related decision node. The duplicated in-editor Test scenario action was removed.
- Scene actions wrap on narrow screens to follow the supplied mobile reference. Static asset queries and service-worker cache are v456. `node --check src/app.js` and `src/sw.js` passed. Browser layout and interactions were not exercised.

## Flow mobile reference navigation — 2026-11-07

- Flow navigation now matches the supplied mobile reference: Paper returns to the editor, while Stage view returns to the selected Studio scene; Variables and Test remain available in the header.
- Static asset queries and service-worker cache are v457. `node --check src/app.js` and `src/sw.js` passed. Browser navigation and responsive layout were not exercised.

## Flow rule-list markup and shortcut — 2026-11-07

- Fixed the rule-list disclosure to close its editor body and `<details>` correctly. Added a selected-node shortcut that opens the list, brings it into view, and focuses its summary; the control exposes its expanded state.
- Static asset queries and service-worker cache are v458. `node --check src/app.js` and `src/sw.js` passed. Browser navigation and list disclosure behavior were not exercised.

## Flow node keyboard selection — 2026-11-07

- Flow diagram node buttons now expose their selected state with `aria-pressed`. Selecting a node re-renders the current scene and restores focus to that node, including when the selection starts from the connection overview.
- Static asset queries and service-worker cache are v459. `node --check src/app.js` and `src/sw.js` passed. Keyboard interaction was not browser-exercised.
## Flow graph directional keyboard navigation — 2026-11-07

- Added spatial arrow-key navigation between flow nodes, plus Home/End jumps, while preserving Enter/Space activation and Tab access. The Flow instructions now describe the controls. Each node references the keyboard instructions with `aria-describedby`. Static query strings and service-worker cache are v461. `node --check src/app.js` and `src/sw.js` passed; browser keyboard interaction was not exercised.

## Mobile video checkpoint settings placement — 2026-11-07

- At phone widths, the expanded checkpoint settings panel now anchors below the checkpoint header, fits within the viewport, and no longer inherits the desktop leftward offset. Desktop placement is unchanged. Static asset queries and the service-worker cache are v462; CSS and worker syntax/version references were checked. A matched mobile browser capture and interaction check remain outstanding.

## Logic keyboard interaction and refreshed build — 2026-11-07

- The existing offline browser tab initially displayed an older cached build while localhost was unavailable. Restarted the workspace static server and reloaded the same Logic route; the refreshed accessibility tree exposed the updated keyboard help and node state. Pressing Right moved focus from Start to the adjacent Decision node; Enter selected it and restored focus after render. The desktop capture showed the selected-node focus ring, graph connectors, and refreshed Paper / Scenario logic navigation. Course content was not edited.

## Flow node selection semantics — 2026-11-07

- The refreshed accessibility tree exposed Flow nodes as checkboxes when the selected state used `aria-pressed`. Replaced that state with `aria-current` so nodes retain their button role while identifying the current scene. On the current v463 build, the accessibility tree reports each node as a button; selecting Start restored focus to its button and updated the selected-scene summary. The temporary selection changed only UI state; course content was not edited.

## RTL language-direction foundation — 2026-11-07

- Added language-to-direction resolution with script subtags taking precedence over default language direction. Paper blocks and editable text inherit project/lesson/block direction; learner preview, transcript and visual-description content, inline language spans, and generated learner documents carry `lang`/`dir`. Code blocks remain LTR; language-code metadata fields remain LTR and code inputs do not use prose spellchecking. Rich-text lists, quotations, tables, and callout accents now use logical start-side styles. Newly applied language-of-parts spans receive their direction immediately in the editor. Explicit script subtags override the fallback; common RTL languages and regional Punjabi (PK), Azerbaijani (IR), Uzbek (AF), and Sindhi (IN) defaults are covered. Language control help explains direction inheritance and explicit script overrides. Studio scene editing, Flow rules, and Variables inherit the scenario content locale; variable identifiers remain LTR. The quiz editor now inherits its question language, then lesson and project language, with the same direction applied to prompt, response, and feedback fields. Video checkpoint editing now resolves block, lesson, then project language and applies it to checkpoint prompts, transcript, captions display, and metadata prose. WebVTT source, BCP 47 language tags, and timestamps remain LTR. Static assets and service-worker cache are v471. `node --check src/app.js` and `src/sw.js` passed; RTL browser rendering and assistive-technology review remain outstanding.


## RTL learner layout follow-up — 2026-11-07

- Converted learner timeline rails, ordered-list indentation, scenario choices, and feedback accents to logical start-side CSS in both author preview styles and the standalone runtime styles. This keeps these components aligned with inherited block direction. Scenario rule and editor lists now use logical indentation as well. Static assets and service-worker cache are v473. `node --check src/app.js` and `src/sw.js` passed; visual RTL browser review remains outstanding. Standalone learner exports now explicitly keep code blocks LTR when their lesson is RTL. A source scan of the generated learner document found no physical left/right layout declarations in learner styles; the remaining literal left offset belongs to an off-screen audit iframe. The current `src/` build loaded over a local static server and its DOM confirmed the v473 stylesheet and script URLs; the cache is now v474. The available browser surface was narrower than the 1512 px emulated viewport, so it could not provide a matched-width comparison; the original browser tab was restored and no course content was edited.


## Static subdirectory hosting source audit — 2026-11-07

- The manifest `start_url` and `scope`, app asset references, and service-worker registration are relative to the app directory. A source inventory found no root-absolute asset URLs in the entry page and confirmed all 34 service-worker shell files exist. Clarified the deployment notes to preserve the app subdirectory and avoid a domain-root `<base>` override. This is a source check; deployment under a real path prefix and offline install/reload have not been browser-verified.


## Manual media-review workflow inventory — 2026-11-07

- The source already creates revision-bound Accessibility findings for missing video captions, caption accuracy and synchronization, video transcript accuracy/completeness, missing audio transcripts, and audio transcript accuracy/completeness. `issueReviewed()` requires evidence for Accessibility findings and matches the saved disposition to the current issue signature; Review reopens changed findings. Corrected the README limitation so it distinguishes this manual evidence workflow from the human media comparison it cannot automate. No runtime media was changed.

## Question bank reference alignment — 2026-11-07

- Compared the specified layout with the current static build in a clean browser origin. The bank retained the complete assessment-policy controls, but their always-open form pushed the Data integrity summary below the reference composition. Moved the controls into an accessible native disclosure and tightened the collection heading while preserving the question count, selected lesson, answer summaries, and add/edit actions. The default view now presents the two concise lower summary cards shown in the reference; expanding Assessment settings exposes the original controls. Verified the default and expanded states in the browser. Static asset and service-worker cache version is v477; `node --check src/app.js` and `src/sw.js` passed. The available browser viewport was narrower and shorter than the 1512×950 reference image, so this is a layout comparison, not pixel-perfect viewport QA.

## Course appearance reference alignment — 2026-11-07

- Compared `themesView()` with the specified layout. The preset and preference layout already follows the reference; the live preview had two extra visible diagnostic disclosure rows beneath its explanatory text. Grouped device sizing, high-contrast/reduced-motion preview, and contrast-pair results under one collapsed “Preview options and contrast checks” disclosure. This retains the tools while reducing extra chrome in the reference card. `node --check src/app.js` and `src/sw.js` passed; static asset and service-worker references are v479. The preview font selector now changes the sample heading family while keeping its explanatory body copy in the interface sans-serif, matching the reference hierarchy. `node --check src/app.js` and `src/sw.js` passed. A fresh browser capture could not be obtained from the current source because the temporary local server origin timed out; the visual result remains unverified in-browser.


## Optional guided tour milestone — 2026-11-07

- Added a six-step guided tour on the offline Help page. The optional tour shows the actual Home, Storyboard, Paper, Studio, Review, and Publish routes behind an accessible modal, provides Back/Next/Close controls, restores the Help route and opener focus when closed, and never changes the course document. It is replayable from Help. This closes the UI-01 first-run tour capability in the implementation source; real first-run usability and assistive-technology review remain open. `node --check src/app.js` and `src/sw.js` passed; shell and asset query version is v480.

## OPFS media storage milestone — 2026-11-07

- Added a same-origin OPFS adapter for media and retained import sources larger than 256 KB. IndexedDB project and trash records now keep a hashed media reference instead of the base64 payload when the file write succeeds; reads hydrate records before schema normalization and editing. Unsupported or failed OPFS writes remain inline in IndexedDB. Source backups still serialize hydrated files, and saved-version media uses the same adapter. Version fingerprints are SHA-256 digests rather than a second persisted copy of the media-heavy project JSON. Storage settings disclose the active capability; a missing/corrupt private file shows a restore-backup status. The adapter is included in the v483 service-worker shell. An IndexedDB v5 migration adds a projectId index to version snapshots, and removed media references are pruned only after checking active, archived, and saved-version records. `node --check` passed for `asset-store.js`, `local-store.js`, `app.js`, and `sw.js`. Browser write/reopen, quota, backup round-trip, and OPFS fallback behavior remain unverified.

## Storyboard tablet card sizing — 2026-11-07

- The current Storyboard was inspected at the available 660 px browser width. Its fixed two-column breakpoint left each card narrower than the embedded signal-path diagram, cutting off part of the preview. Storyboard cards now use an auto-fitting 255 px minimum, yielding one full-width card when the workspace rail leaves too little room and expanding naturally to multiple columns on wider screens. The static shell and script/style URLs are v484; `node --check src/sw.js` passed and all 36 precache paths exist. A fresh visual confirmation was blocked because the local server did not accept HTTP requests from the verification shell/browser after reload; the visible page was served from its existing offline cache.

## Proactive storage quota warning — 2026-11-07

- Settings now adds a recovery recommendation when the browser reports at least 80% origin storage use: download an editable `.lessonglyph` backup and free space before adding large files. The existing failed-save alert still offers backup and retry actions. Static asset and service-worker references advance to v485. `node --check src/app.js` and `src/sw.js` pass; browser quota conditions were not simulated.

## IndexedDB Blob fallback for large media — 2026-11-07

- Large media and retained sources now use a Blob stored with the IndexedDB project/version record when OPFS is unavailable, inaccessible, or fails a file write. Blob and project references commit in the same IndexedDB transaction; reads validate size and content identity before rebuilding the editor data URL. Existing large inline records migrate on first read when either storage adapter can externalize them, while already-offloaded media no longer triggers a redundant write on every read. Startup recovery messaging covers missing media in either store. The storage notes now describe the Blob fallback; shell and asset URLs are v486. `node --check` passed for `asset-store.js`, `local-store.js`, `app.js`, and `sw.js`; browser fallback/reopen and quota behavior remain unverified.
- Follow-up audit found that JSON cloning erased IndexedDB Blob values before hydration. The adapter now uses `structuredClone` when available and preserves media Blob fields in its compatibility fallback. Static shell version is v487. `node --check src/asset-store.js` passed; Blob save/reopen remains browser-unverified.
- A final read-path audit found that the presence of the OPFS API caused an IndexedDB Blob fallback to be retried on every open when OPFS writes were failing. First-read migration now targets only inline large media; existing OPFS and Blob references remain stable until a content save. Shell version advances to v488; browser behavior remains unverified.

## Standalone learner storage denial recovery — 2026-11-07

- The generated learner runtime now catches an exception when checking for prior progress in `localStorage`. In restricted storage or `file://` contexts, that check no longer stops lesson navigation and activity setup; the existing save/restore status explains that progress is session-only or could not be read. The SCORM, xAPI, and cmi5 paths retain their separate persistence behavior. App and shell URLs are v489. `node --check src/app.js` and `src/sw.js` passed; restricted-storage learner playback was not browser-exercised.

## Learner progress event and export mappings — 2026-11-07

- New unique lesson visits emit the common `progress.changed` event with a 0–1 fraction in the standalone runtime and hosted xAPI runtime. Hosted xAPI statements map that event to the cmi5 progress result extension as an integer percentage, following the cmi5 extension’s 0–100 value space.
- SCORM 2004 now writes `cmi.progress_measure` from the fraction of unique lessons visited alongside location and suspend data. The in-memory SCORM simulator starts this field at zero. Shell and app URLs are v490.
- `node --check src/app.js` and `src/sw.js` passed. LMS/browser playback and LRS interoperability remain unverified.
- The generated standalone event objects now expose the spec contract fields (`id`, `kind`, `attemptId`, and `occurredAt`) while retaining the prior `eventId` and `type` aliases for existing listeners. Syntax check passed after the compatibility change.

## Canonical standalone learner events — 2026-11-07

- The standalone learner event stream now uses `lesson.visited` and carries the lesson ID. Assessment answer events expose canonical `interactionId`, `score`, and `correct` fields while keeping compatibility aliases. Objective updates now include `achieved`, `score`, and `maxScore`. Completion is recorded once all lessons are visited and required active assessment forms are finished; summative success uses the configured threshold, and duration is measured from the persisted attempt start event. Existing saved events remain readable through their legacy `type`/`eventId` aliases.
- Static shell references advance to v491. `node --check src/app.js` and `src/sw.js` passed. Learner runtime behavior and LMS event interoperability remain unverified in a real browser/LMS.
- Completion events include a boolean success value as required by the canonical event contract; non-summative completion is treated as successful, while scored summative completion is evaluated against the configured threshold. Runtime cache version is v492.

## Hosted xAPI attempt identity and response minimization — 2026-11-07

- Hosted xAPI events now use the restored learner attempt UUID from browser/LRS progress (with the active event stream as fallback), keeping `attemptId` distinct from the LMS registration. Canonical interaction events carry `response: null` unless a future explicit policy supplies response details, preserving the event shape without retaining answer content by default.
- Static shell references advance to v493. `node --check src/app.js` and `src/sw.js` passed. Attempt identity across real LRS restore/retry remains unverified against a live LRS.
- Reference check: an isolated localhost static build loaded the seeded Paper route and its lesson title, outline order, signal-path image, knowledge check, and callout matched the specified layout. This was an accessibility-tree/content comparison; pixel-level viewport comparison remains outstanding.

## Serialized local project writes — 2026-11-07

- IndexedDB project writes in the current app page now snapshot their input immediately and serialize the full media-externalization plus database-commit sequence per project ID. A slower earlier OPFS/Blob save can no longer commit after a later save and restore stale course content. Failed writes do not block the next queued save. Static-hosting storage notes document the ordering guarantee.
- Shell and asset URLs advance to v494. `node --check` passed for `src/local-store.js`, `src/app.js`, and `src/sw.js`; cross-tab write ordering, overlapping media writes, and browser crash/reopen behavior remain unverified.

## Cross-tab project conflict protection — 2026-11-07

- The local store now fingerprints the last project snapshot read by each app page. In the same IndexedDB read/write transaction that commits a save, it compares that baseline with the current stored project and rejects a stale write instead of silently replacing a different tab’s work. Per-project writes also request a same-origin exclusive Web Lock when available; an in-memory queue remains the fallback. A conflict keeps local edits open and offers a downloadable `.lessonglyph` backup plus an explicit reload action for the saved course.
- This change adds no project-schema migration. Static shell references advance to v495. `node --check` passed for `src/local-store.js`, `src/app.js`, and `src/sw.js`; a two-tab conflict/recovery walkthrough and browser storage failure recovery remain unverified.

## Backup-before-reload conflict recovery — 2026-11-07

- The cross-tab save-conflict dialog now disables Reload saved course until Download .lessonglyph backup completes. Cancelling the file picker or a backup error leaves the action disabled; after a successful download, the dialog stays open and enables the explicit reload. This helps preserve edits from the stale tab before switching to the newer saved copy.
- App shell advances to v496. `node --check src/app.js` and `src/sw.js` passed; the browser file-picker and conflict dialog interaction remain unexercised.

## Learner attempt duration excludes background gaps — 2026-11-07

- Standalone attempt duration now accumulates visible-session time and persists it with resume data. The clock pauses on page hide/hidden visibility and resumes on return; legacy records fall back to recorded activity time. Canonical completion events and hosted xAPI completion statements read the same accumulated duration rather than subtracting the original attempt timestamp, which previously counted hours or days between visits.
- Static shell advances to v497. `node --check src/app.js` and `src/sw.js` passed. Background/resume timing and LMS duration behavior remain unverified in a browser.

## Idempotent learner activity timer resume — 2026-11-07

- Repeated pageshow or visibility resume notifications no longer overwrite a running question timer's start time. After an answer, eligible retries restart their timer immediately; duplicate lifecycle signals leave that running timer intact. This preserves accumulated time across retries and browser lifecycle transitions.
- Static shell advances to v498. `node --check src/app.js` and `src/sw.js` passed. Browser background/resume timing remains unverified.


## SCORM session time pauses in background — 2026-11-07

- The shared SCORM runtime now accumulates visible-session time. Hidden tabs pause the clock before saving; visible return and BFCache pageshow resume it. SCORM 1.2 keeps its hours/minutes/seconds format, and the SCORM 2004 adapter still emits ISO 8601 duration.
- Static shell advances to v499. `node --check src/app.js` and `src/sw.js` passed. Real LMS timing behavior remains unverified.


## SCORM back/forward-cache session preservation — 2026-11-07

- Pagehide still saves learner state, but it terminates the SCORM API session only when the browser is discarding the document. A page entering the back/forward cache keeps its LMS session available for pageshow restoration and resumes the active-time clock.
- Static shell advances to v500. `node --check src/app.js` and `src/sw.js` passed. Browser back/forward-cache and real LMS lifecycle behavior remain unverified.


## cmi5 back/forward-cache session preservation — 2026-11-07

- A page entering the browser back/forward cache now saves its cmi5 resume snapshot without sending a terminated statement. A true document exit retains the existing termination flow; its terminated statement uses the shared visible-session duration, excluding time spent in the background.
- Static shell advances to v501. `node --check src/app.js` and `src/sw.js` passed. Browser cache restoration and cmi5 LMS lifecycle behavior remain unverified.


## xAPI resume sync survives blocked browser storage — 2026-11-07

- Learner progress-save events now emit even when writing the local browser snapshot fails. Hosted xAPI can still synchronize resume snapshots to the LRS while the learner receives the existing session-only storage notice.
- Static shell advances to v502. `node --check src/app.js` and `src/sw.js` passed. Blocked-storage xAPI launch and LRS resume remain unverified in a browser.


## Hosted xAPI uses canonical learner events — 2026-11-07

- Hosted xAPI now queues the learner runtime's canonical event IDs as they occur. Removed the parallel lesson, answer, objective, completion, and attempt-start event path that assigned new IDs to the same learner actions and could duplicate statements. Canonical completion events include raw/max score fields for xAPI mapping.
- Static shell advances to v503. `node --check src/app.js` and `src/sw.js` passed. Statement delivery and LRS idempotence still require platform verification.


## Hosted xAPI flushes resume state on exit — 2026-11-07

- The LRS resume snapshot now flushes immediately on pagehide using Fetch keepalive for payloads whose UTF-8 body is within the browser's 60 KB limit. Larger snapshots use the normal State API request; normal progress saves retain the 800 ms debounce. The latest in-memory snapshot is used when browser storage is unavailable.
- Static shell advances to v504. `node --check src/app.js` and `src/sw.js` passed. Actual unload timing and LRS behavior need browser/platform verification.


## Hosted xAPI resume state retries — 2026-11-07

- Failed LRS State API writes now retain the newest progress snapshot and retry with exponential backoff up to five minutes. Reconnection triggers an immediate retry; pagehide clears pending timers and sends the latest snapshot with the keepalive path where its UTF-8 size permits.
- Static shell advances to v505. `node --check src/app.js` and `src/sw.js` passed. LRS outage recovery remains unverified against a live endpoint.


## cmi5 resume writes honor launch mode — 2026-11-07

- The cmi5 snapshot writer now uses the same launch-mode-specific State API key as resume reads. Browse and Review saves no longer overwrite Normal-mode progress.
- Static shell advances to v506. `node --check src/app.js` and `src/sw.js` passed. Mode separation remains to be verified against a cmi5 LMS.


## Hosted xAPI flushes resume state when hidden — 2026-11-07

- The latest LRS resume snapshot now flushes when the learner hides the course page, as well as at pagehide. Returning to the course resumes statement delivery; failed state writes stay on the existing retry path.
- Static shell advances to v507. `node --check src/app.js` and `src/sw.js` passed. Background-tab and LRS behavior remain unverified in a browser/platform.


## xAPI resume payload limits use encoded bytes — 2026-11-07

- State API snapshots now enforce both the 1 MB payload ceiling and 60 KB Fetch keepalive bound using UTF-8 byte length. Multibyte learner responses can no longer pass a character-count check while exceeding the request limit.
- Static shell advances to v508. `node --check src/app.js` and `src/sw.js` passed. LRS endpoint size limits may be lower and still need platform validation.


## Learner event memory remains bounded — 2026-11-07

- The canonical persisted event history and the global live event list are both capped at 500 records. Hosted xAPI still receives new canonical events immediately, while long-running learner pages no longer retain an unbounded in-memory duplicate history.
- Static shell advances to v509. `node --check src/app.js` and `src/sw.js` passed. Long-session browser memory behavior remains unmeasured.


## Learner preview callout matches the reference — 2026-11-07

- The generated learner preview now renders callouts as a warm, bordered strip with the label inline with its first paragraph, matching the supplied Paper and learner visual direction. Longer callout content continues in normal block flow.
- Static shell advances to v510. Browser inspection confirmed the latest stylesheet (styles.css?v=510) and a post-change visual review at the reference desktop viewport shows the inline label and warm strip in context. The separate 8770 tab served stale v463 assets and was not used for verification.



## Learner lesson navigation returns to the lesson start — 2026-11-07

- Previous/Next lesson navigation now focuses the destination lesson heading and scrolls it into view, so learners begin the new lesson at its title and can continue from the keyboard. Initial load and LMS resume still show the stored lesson without moving focus.
- The first generated export showed the learner-progress wrapper discarded the focus argument; the SCORM wrapper had the same forwarding issue. Both now pass the argument through. Static shell advances to v512. `node --check src/app.js` and `src/sw.js` passed. A generated v511 export was inspected and exposed the wrapper bug; a browser page load of the downloaded file was blocked by the browser URL policy, so runtime focus behavior remains unverified.


## Scenario transitions focus the destination scene — 2026-11-08

- Generated learner scenario choices and Restart now focus the newly displayed scene heading and scroll it into view. Author preview scenario transitions also focus the rendered scene heading. Initial entry and restored state remain unfocused.
- Static shell advances to v513. `node --check src/app.js` and `src/sw.js` passed. In the v513 author preview, selecting Continue changed the scene and the accessibility tree showed the new scene heading as focused. Generated-download runtime behavior remains unverified because the browser blocks opening file URLs.


## Scenario Restart returns focus to the scene — 2026-11-08

- Author-preview Restart now restores the starting scenario and returns focus/scroll to its scene heading, matching the choice transitions and generated learner export.
- Static shell advances to v514. `node --check src/app.js` and `src/sw.js` passed. In author preview, selecting Restart from Scenario complete returned to A blank screen and the accessibility tree showed that heading as focused.


## Paper desktop geometry matches the reference — 2026-11-08

- Loaded the editable sample course at 1512×1346 and compared the Paper surface against the specified layout. The title page measured 878 px wide at x=440, y=144; the outline/main split begins at x=246; the header is 67 px tall. These align with the supplied reference image, so the desktop Paper geometry did not need a CSS adjustment.
- The current source stylesheet was styles.css?v=514. The UI was inspected after opening the sample from Home; its heading focus outline reflected the authoring route focus state, not a page-layout discrepancy.


## Studio stage keeps the reference width — 2026-11-08

- The Studio stage now has a 790 px desktop maximum width and fills its grid cell up to that size. This centers it at the reference x-position and keeps a consistent frame when scene content is narrower. The existing mobile max-width rule still allows it to fill the available space.
- Static shell advances to v515. After reload, computed geometry measured x=466, width=790, y=155, matching the supplied desktop stage. At 390 px viewport width, the stage fills the available 355 px content area without horizontal overflow. The browser profile used for comparison contained an older five-scene saved sample without the reference visual. The current model seed now creates a three-scene reference layout with the signal-path visual, preserving choice-specific feedback and scoring. Existing saved projects are left untouched, so the older browser copy still needs an author-approved refresh path if it should receive the new sample content.


## Starter scenario matches the Studio reference — 2026-11-08

- New sample projects now use three scenes: A blank screen with the signal-path visual, Check the signal with three scored/feedback choices, and a shared Outcome. Other scenario templates keep their branching default. Existing saved courses are unchanged to preserve edits and resume data.
- Static shell advances to v516. 
ode --check src/project-model.js, src/app.js, and src/sw.js passed. Fresh generated starter rendering is source-verified; the current browser profile retains its older sample and was not rewritten.


## Reference course is available as a separate template — 2026-11-08

- The template chooser now offers a copy of the Classroom Technology Basics reference course. It is generated from the current model seed with a new project ID, allowing a learner/course author to get the three-scene scenario without overwriting the existing local-default-course.
- Static shell advances to v517. `node --check src/app.js` and `src/sw.js` passed. The template chooser displayed the new reference course and its three-scene description; no project was created during this UI check. Fresh ID and data validation are confirmed from the handler source, but the create action itself was not exercised.

## Flow intro follows the reference copy — 2026-11-08

- The visible Flow description now uses the reference instruction and ordered-list wording, reducing the intro height at narrow widths. Keyboard navigation guidance remains attached to each node through a visually hidden description.
- Static shell advances to v518. Current saved sample still has five nodes; its diagram remains editable and scrollable. The reference starter course uses the updated three-scene structure and is offered separately to protect existing saved work.
## Preview diagram no longer repeats its label — 2026-11-08

- The built-in signal-path diagram keeps its accessible image label but no longer repeats the same description in a visible caption. This applies to author Preview and the standalone learner HTML; attached-image captions remain unchanged.
- Static shell advances to v519. Verification uses the reference Preview screen and the Classroom Technology Basics sample. Existing local course data is unchanged.

## Quiz answer editor follows the reference — 2026-11-08

- The quiz editor now uses the reference's shorter subtitle and larger correct-answer selectors. Answer text fields look like editable labels at rest and gain a visible field treatment on focus; answer reorder/duplicate/delete controls remain available.
- Static shell advanced to v520, then to v521 after correcting the selector specificity for the larger radio controls. The available 655 px browser capture confirms the answer rows render without input borders; the 390 px control sizing is covered by the narrow-screen override. The service worker precache URLs now also use v521 so the current shell assets are available offline. A 1512 px runtime capture was not available in this browser surface.

## Publish summary includes output size — 2026-11-08

- Publication summary now displays the generated format's byte size. Standalone and hosted xAPI HTML sizes use the actual generated document; SCORM and cmi5 estimates account for the learner HTML, manifest, and exact store-only ZIP headers used by the exporter.
- Static shell advances to v522. The estimate is cached per saved course revision and format. Browser UI verification shows 51,489 bytes for the current standalone HTML sample; ZIP sizing follows the store-only writer's entry and central-directory byte counts. The 1512 px reference-sized runtime was not available.

## Static hosting works under a path prefix and offline — 2026-11-08

- Served the repository root locally and opened the app beneath `/src/`. Home loaded, the Publish route retained the `/src/` prefix, and Help reported that the service worker was installed and controlled that page.
- Stopped the server after the first online load and reloaded Help. The cached shell rendered and the course reopened from browser storage while offline. The service-worker shell manifest lists 36 files; all 36 exist, and `index.html` plus `sw.js` use matching v522 query versions.

## Home screen aligns with the reference layout — 2026-11-08

- Compared the specified layout with the live Home route. The 1000 px centered content, greeting, three start/import/continue cards, recent-work row, and local-storage footer match the reference structure. Dynamic save status and last-edited date replace the static “Demo” labels without changing the layout.
- No Home CSS or content changes were needed; the current route already presents the implemented course-start flow.

## Review caption finding matches the reference — 2026-11-08

- Missing-caption video findings now use the reference title and direct remediation (“Video captions are not supplied” / “Upload synchronized captions or remove speech from the video”), while retaining the manual-review qualifier and criterion.
- Static shell advances to v523. `node --check src/app.js` and `src/sw.js` passed. This copy change does not seed artificial findings into new courses.

## Image descriptions receive a manual meaning check — 2026-11-08

- Review now creates an evidence-backed WCAG 1.1.1 manual finding for non-empty image and hotspot alternatives. The built-in signal-path diagram uses the reference title and prompts authors to describe the path’s meaning rather than list devices. Empty alternatives continue to use the existing missing-description finding; decorative images are excluded.
- Static shell advances to v524. `node --check src/app.js` and `src/sw.js` passed. The check asks for human judgment and does not claim to determine description quality automatically.

## Manual accessibility checklist matches the specification — 2026-11-08

- Expanded the visual-presentation check to cover 400% reflow, text-spacing overrides, touch targets, and alternatives to dragging, alongside contrast and reduced motion.
- Changed this checklist item's ID so evidence recorded against the narrower previous criterion is not carried forward as reviewed. Static shell advances to v525.

## Forced-colors interface support — 2026-11-08

- Added a forced-colors stylesheet layer using system colors for workspace surfaces, text controls, selection, focus, status chips, and progress bars. Disabled controls remain clearly disabled without opacity reduction.
- Static shell advances to v526. Syntax checks passed for the app and service worker. Forced-colors rendering still needs a real browser/system theme review.



## Custom callout colors and contrast review — 2026-11-08

- Added editable text/background colors to Paper callouts, with a one-click return to course-theme defaults. Strict six-digit hex validation keeps saved and exported inline CSS bounded to color values.
- Paper, learner preview, and generated learner packages use the same callout colors. Review checks custom foreground/background contrast at 4.5:1 and points authors back to the lesson.
- Static shell advances to v528. Syntax checks passed for app, project model, and service worker. Local browser verification saved white text on a #222 background, confirmed the same colors after a full Preview route load, confirmed the WCAG 1.4.3 finding in Review, restored theme defaults, and confirmed the color finding cleared.

## Theme presets use radio semantics — 2026-11-08

- Replaced the three pressed-state buttons with native radio inputs in a labeled radio group. Exactly one preset is selected; standard arrow-key selection is retained, and a visible focus outline follows the selected card.
- Static shell advances to v530. The live accessibility tree exposes one selected radio, and ArrowRight selects the next preset while focus remains on the newly selected radio. The Editorial theme was restored after the check.

## Header Preview navigation — 2026-11-08

- Fixed a route-transition reference to a render-local variable. Entering Learner preview from Paper could throw before changing routes; the transition now checks the persistent scenario-test ID.
- Static shell advances to v531. Mouse and Enter activation from Paper both opened Learner preview at the active lesson. `node --check src/app.js` and `src/sw.js` passed.


- Static shell advances to v533. Added an optional Review practice sample template with four reference findings: diagram alternative, custom callout contrast in Welcome, missing video captions in Introduction, and the `recieve` spelling example in Wrap-up. The default Classroom Technology Basics starter remains unchanged.

- Static shell advances to v534. Consolidated spelling findings now use their block heading in the location (for example, “Wrap-up · Equipment checklist”) instead of the internal field name “content”.

- Static shell advances to v535. Offline dictionary findings now use the content block title as their location, matching built-in spelling suggestions and making Review results easier to trace to their source.

- Static shell advances to v536. Isolated UI verification exposed and fixed an ID-factory error in Review sample creation before final Review verification.

- Static shell advances to v537. Added the domain term “callout” to the Review sample dictionary so its built-in vocabulary does not create an unrelated fifth spelling finding.

- Static shell advances to v538. Review evidence remains required, but its textarea is behind a collapsed disclosure until needed; existing evidence opens automatically, and attempting to mark a finding reviewed without evidence opens and focuses the field.

- Static shell advances to v539. The evidence disclosure now sits in the finding action row, reducing card height while preserving visible instructions, required evidence, and automatic open/focus when authors try to review without a note.
- Isolated localhost browser verification after v539 created the sample through the template chooser. Review showed exactly 0 of 4 findings reviewed: Welcome · Custom callout, Follow the signal · Signal path diagram, Introduction · Video, and Wrap-up · Equipment checklist. The “callout” project term removed an unrelated dictionary false positive. The compact evidence disclosure stayed closed by default; clicking Mark reviewed without evidence opened and focused the required textarea. The static shell precache manifest contains 36 existing files.

- Static shell advances to v540. Moved Download quality report from a full-width row above the findings into the Before publishing panel. This restores the reference queue vertical position while keeping the required Review export action available.

- Static shell advances to v541. Review queue priority now matches the reference sequence: image meaning, custom contrast, media captions, then spelling. Unrelated findings retain their original relative order.

- Static shell advances to v542. Review keeps the suggested spelling correction and source action visible; Replace all, Ignore once, Ignore in project, and Add to project terms are grouped in a compact More actions disclosure.
- Reference-size Review verification at 1512×1106 shows all four findings in the target order and within the first viewport. Moving the report download into the Before publishing panel removed its extra row above the queue. Grouping secondary spelling actions keeps the fourth card compact; expanding More actions reveals Replace all, Ignore once, Ignore in project, and Add to project terms.

- Static shell advances to v543. Tightened quiz answer-row rhythm to match the reference and removed the points/attempts line from the visible learner card while retaining it as screen-reader metadata; the Check answer control remains aligned below the choices.
- At 1512×1106, the quiz editor now matches the reference panel alignment and answer spacing; its settings and preview panels end at nearly the same vertical position as the visual review. Points and remaining attempts are screen-reader metadata so they do not add a visual row to the learner card.

- Static shell advances to v544. On mobile, closed evidence disclosures no longer add a separate row to each Review finding; the Mark reviewed guard still opens and focuses the required field. Shortened the caption remediation to the reference copy so it wraps to the intended two lines.
- At 390×844, mobile Review now matches the reference first-card height and spacing. The caption remediation wraps to two lines. Activating Mark reviewed with no evidence still opens and focuses the evidence field on mobile.

- Static shell advances to v545. The selected-block toolbar now appears after pointer or keyboard interaction, hover, or focus instead of covering the selected block at initial render. The selection outline remains visible; pointerdown and focusin activate the toolbar for touch and keyboard workflows.
- Mobile Paper verification at 390px shows the default selected quiz retains its outline but has no floating action toolbar on first render, so the question heading remains unobstructed. Selecting the block with a pointer reveals Duplicate, Move, and Options; keyboard focus also activates the toolbar through the same interaction state.


- Static shell advances to v546. Studio scene cards now use the reference image artwork for the starting scene, the flow icon for decisions, and the check mark for outcomes. 
- Desktop Studio verification at the local browser shows the starting scene image icon matches the reference; decision and outcome icons remain unchanged. 



## Question Bank reference alignment — 2026-11-08

- Compared the live Question Bank at 1512 × 950 with the specified layout. Extra answer summaries and a separate current-lesson header made each saved question row substantially taller than the reference. The list now shows the title, question type/objective, score, and reuse/edit actions in compact rows; the destination lesson selector sits beside New question.
- Newly created reference courses now give the starter multiple-choice question 10 points, matching the reference badge. Existing local projects retain their saved scores; the browser profile used for this comparison still had its previously saved 1-point value.
- Static shell advances to v552. Paper, Import, and Review were also opened from the current source during this route audit; their main desktop geometry and content hierarchy remain close to their supplied references. At 390 px, the Question Bank destination selector and row actions stack cleanly, and the document has no horizontal overflow.


## Studio stage preview follows the reference prompt — 2026-11-08

- The stage preview now shows the selected decision's learner prompt (`content`) as its heading while the scene list keeps the concise internal node label. The reference starter decision now offers the three visible device choices from the specified layout, with source-first feedback and scoring.
- Moved Scene, Decision, and Outcome insertion under one keyboard-operable Add scene disclosure to match the reference scene list. On narrow screens the expanded choices remain in the horizontally scrollable scene strip.
- Static shell advances to v553. The change applies to newly created starter/reference courses; saved author projects retain their existing scenario wording and choices.


### v554 · Logic graph sizing

- Compared the fresh starter Logic screen with the specified layout. The canvas was expanding three graph columns to ~346px each, making the starter nodes oversized. Set desktop tracks to 190px and mobile tracks to 130px, centered within the canvas; larger graphs retain horizontal scrolling. The initial canvas comparison also showed the reference graph has distinct correct and incorrect outcomes, so the starter graph will follow that topology while preserving its three Studio choices.
- Static shell advances to v554.

- Desktop preview at 1512×950 confirmed the three 190px nodes fit; a fractional overflow still exposed a horizontal scrollbar. v555 removes the unnecessary max-content minimum while allowing actual wider grids to overflow into the scroll wrapper.

### v556 · Starter flow branches to two outcomes

- Updated newly created starter scenarios to match the reference graph topology: one start node, one decision, and distinct correct/incorrect terminal cards. The three device choices remain visible in Studio; the two incorrect choices share the feedback outcome and the source choice routes to success.
- Added outcome labels in Logic cards to match the reference’s Correct answer / Incorrect answer headers. Choice feedback and scoring are still applied by the existing declarative scenario runtime.
- Static shell advances to v556.

- v557 centers single-node columns between stacked outcomes, draws each shared source/destination pair once, and only shows a horizontal scrollbar when the graph exceeds its wrapper. Fresh desktop preview confirms four cards and the two correct/incorrect routes.

- v558 spans single nodes across the stack’s grid rows so the start and decision cards sit midway between the two outcomes, as in the specified layout. Reduced row spacing to the reference rhythm.

- Mobile the specified layout comparison exposed left-clipped starter nodes caused by centering wider tracks inside the horizontal scroller. v559 left-aligns overflowing mobile graphs and uses the reference’s narrow start/decision tracks with a wider outcome track.

- Fresh mobile reload at 390×844 shows the start and decision cards fully within the visible graph region, with the outcomes reachable by horizontal swipe. Document width remains 375px with no page-level horizontal overflow.

- Static shell advances to v559. `node --check` passes for the app, project model, and service worker. A fresh starter project validates with four nodes and two distinct decision destinations; the authored score remains 1 for the source choice and 0 for the other two.


### v560 · Starter Variables reference state

- The Variables reference shows three typed learner-state rows. Seeded the same interaction-local variables (`attemptCount`, `hasCheckedSource`, and `score`) in newly created starter/reference-course scenarios, with number/boolean defaults matching the visual review. Existing saved projects remain untouched.
- Static shell advances to v560.
- At 1512×950, the live Variables route shows the three seeded rows in the same single-card list as the specified layout; the extra interaction-scope and rule-reference details remain readable, and the document has no horizontal overflow.

### v561 · Starter variables participate in scenario rules

- Connected starter decision choices to the seeded state: the two incorrect choices each increment `attemptCount`; the correct source choice sets `hasCheckedSource` to true. Choice score deltas continue to drive the built-in scenario score. The declarative conditions/actions remain visible in Logic’s connection overview and are applied by the existing learner and test runtimes.
- Static shell advances to v561.

### v562 · Multiple declarative actions per scenario choice

- Scenario choices now accept an ordered `actions` list while retaining legacy singular `action` data. The rule editor can add, edit, and remove several changes; validation checks every action against its variable type. Author preview and generated HTML5 apply the actions sequentially and retain project-scope synchronization.
- The starter wrong choices increment `attemptCount`; the source-first choice sets `hasCheckedSource` and increments `score` in one transition. The Studio test trace describes all actions.
- Static shell advances to v562.


### v563 · Project variable identity is consistent in learner exports

- Generated learner HTML now normalizes project-scoped variable names with Unicode NFKC before matching names and types across scenario blocks. This matches the author preview and resume estimator, so visually equivalent Unicode spellings resolve to the same shared learner value.
- Static shell advances to v563. `node --check` passes for app.js and sw.js. Studio Test was manually exercised: the source choice set `hasCheckedSource` to true and `score` to 1 in order; the projector choice incremented `attemptCount` to 1. The trace displayed every action.


## v563 static-host path-prefix check

- Served the repository root and opened the app beneath `/src/`. The Help route rendered, and all script and stylesheet URLs retained the `/src/` prefix with query version v563. HTTP requests for the prefixed entry page, app script, and service worker returned 200.
- Compared the service-worker shell list and PDF.js asset manifest against `src/`: all 36 shell files and all 200 additional PDF.js files exist. The app status reported that the v563 service worker controlled the `/src/` path-prefixed tab. After stopping the server, reloading the same tab reopened Help and its saved local project from cache. This verifies the current shell’s offline reopen at this local path prefix.


### v564 · Hunspell replacement suggestions

- The offline dictionary worker now reads one bounded REP table (up to 1,000 rows). When a replacement produces an exact word in the installed dictionary, that word is ranked ahead of edit-distance suggestions. Invalid or oversized tables fail dictionary installation with a clear error. Compound rules and other advanced morphology remain unsupported.
- Versioned the spelling worker request and service-worker cache entry so static clients fetch the updated parser after a shell upgrade. The quality report and static-hosting notes describe REP support and its limits. `node --check` passes for spelling-worker.js, app.js, and sw.js; no automated suite was run.


### v565 · Dictionary installer guidance matches worker support

- Updated the local dictionary installer explanation to include bounded REP replacement suggestions and to name compound/advanced Hunspell rules as unsupported. The README, static-hosting notes, and downloadable quality report now describe the same REP limits.
- The spelling worker request, service-worker precache entry, asset query versions, and shell cache agree on v565. Browser inspection of Writing review showed the updated installer copy and the bundled en-US dictionary loaded. `node --check` passed for app.js, spelling-worker.js, and sw.js; no automated suite was run.


### v566 · Reject malformed Hunspell REP headers

- REP parsing now rejects a `REP` directive unless its count is a valid integer and the following declared rows are valid. This prevents malformed tables from silently installing without their intended replacement suggestions. The 1,000-row limit and single-table rule remain in place.
- Versioned the worker request and shell cache to v566. `node --check` passed for spelling-worker.js, app.js, and sw.js; no automated suite was run.


### v567 · REP limits in Writing review status

- The Writing coverage summary now explains that matching `.aff` files can expand flagged words and supply up to 1,000 exact REP replacement suggestions. It also names compound and other advanced morphology as unsupported.
- Static shell and spelling worker URLs advance to v567. `node --check` passed for app.js, spelling-worker.js, and sw.js; no automated suite was run.

### v568 · Match Hunspell REP boundary and phrase syntax

- REP matching now honors `^` and `$` boundary anchors. Underscores in replacement values become spaces, and multiword replacements are offered only when every resulting word exists in the installed dictionary. Replacement rows remain bounded to one table of at most 1,000 entries and 100 characters per side.
- Static shell and spelling worker URLs advance to v568. `node --check` passed for spelling-worker.js, app.js, and sw.js; no automated suite was run.

### v569 · Clarify supported REP syntax in Writing coverage

- Updated the Writing review spelling coverage summary to tell authors that REP entries can use `^`/`$` boundary matches and underscore-separated phrase suggestions, alongside the existing advanced-feature limits.
- Static shell and spelling worker URLs advance to v569. `node --check` passed for spelling-worker.js, app.js, and sw.js; no automated suite was run.

### v570 · Keep Storyboard lesson actions in the first screen

- The supplied Storyboard reference keeps lesson movement and opening actions visible beneath the lesson cards. Lesson module assignment and locale override now live in a collapsed, keyboard-accessible Lesson settings disclosure; move, duplicate, delete, and open actions stay directly in the selected-lesson panel. The subtitle follows the reference wording while retaining module controls.
- Static shell and asset query versions advance to v570. `node --check` passes for app.js and sw.js; no automated suite was run. The live Paper composition was visually compared with the specified layout; its main layout is close. The existing Storyboard capture predates this change because the local headless browser did not refresh its visual review after the new shell version.

- Follow-up inspection in the live browser accessibility tree confirms “Lesson settings” starts collapsed and Move earlier, Move later, Duplicate lesson, Delete lesson, and Open lesson remain direct controls. A fresh pixel capture was still unavailable from the Edge window, so this confirms control exposure but not post-change pixel spacing.

### v571 · Label selected-lesson controls as a region

- Changed the Storyboard selected-lesson control panel into a named region labelled by its heading. Landmark navigation can now reach the move, duplicate, delete, open, and lesson-settings controls directly.
- Static shell and asset query versions advance to v571. `node --check` passes for app.js and sw.js; no automated suite was run.

### v572 · Match the Media library reference controls

- Moved Add media into the Media library page header and replaced the media-type select with accessible pressed-state filter buttons for all media, images, video/audio, and documents. Search stays alongside the filters; the live result count still updates as either filter changes. Filter layout stacks and scrolls horizontally on narrow screens.
- Static shell and asset query versions advance to v572. `node --check` passes for app.js and sw.js; no automated suite was run.

### v573 · Match the Media library reference heading

- Replaced the Media library’s count-only subtitle with the reference purpose statement about keeping diagrams, media, captions, and attribution together. The live asset count remains available in the populated-list result status; Add media stays in the header.
- Static shell and asset query versions advance to v573. `node --check` passes for app.js and sw.js; no automated suite was run.

### v574 · Align Media library filters with reference tabs

- Inactive Media library filters now read as quiet text tabs; the selected category keeps the outlined white treatment with a rust indicator. Existing button focus styling remains available for keyboard navigation.
- Static shell and asset query versions advance to v574. `node --check` passes for app.js and sw.js; no automated suite was run.

### v575 · Match the Studio scene strip to the reference

- Studio now groups terminal outcome/end nodes into one `Outcome` scene entry, while Logic retains each terminal branch as its own selectable and editable node. This aligns the Studio strip with the specified layout and preserves the separate success/retry cards in the specified layout.
- Existing course documents are unchanged; the grouping is derived in the Studio view. The live Studio accessibility tree showed the three scene entries for the currently open course. `node --check` passed for `app.js` and `sw.js`, and the HTML/service-worker shell references agree on v575. The current saved course does not contain two terminal branches, so the four-node default state has not yet been visually verified in the browser.
- Follow-up: opening the app on a second local port in the in-app browser still hydrated the same saved course, so that browser session is not an isolated fresh-project check. The source `createStarterScenario()` still defines four nodes, but live four-node Studio/Logic parity remains to be confirmed with a genuinely separate browser profile.

### v576 · Keep Media library controls available in the empty state

- The Media library now retains search and the All media, Images, Video & audio, and Documents filters when a course has no embedded files. The empty state keeps the Add media action available below the controls.
- The live Media library accessibility tree shows the search field, all four type filters, zero-result status, empty-state guidance, and both Add media entry points. `node --check` passed for `app.js` and `sw.js`; the HTML and service-worker shell references agree on v576. The empty state now preserves the reference toolbar hierarchy without inventing demo assets.

### v577 · Match Import source-card vertical rhythm

- Removed the redundant multi-line note below the local file picker. Image size guidance now sits with the Images source card; Markdown/plain-text detection and the complete import size limits remain in Import guidance. Scanned PDF review guidance remains visible in the content panel.
- At the 1512×950 reference viewport, the Import source card measures 620×496 px at (306, 241), with Preview conversion at y=676. The reference card is 620×497 px and its action starts at about y=677. The refreshed UI aligns the card grid, file picker, action, and right guidance panel closely with the specified layout.
- Static shell advances to v577. `node --check` passes for `app.js` and `sw.js`; shell references agree on v577. No automated suite was run.

### Review responsive recheck

- Compared the Review route at the supplied 1512 px desktop width and a 390 px mobile viewport. Desktop DOM geometry matches the reference's main column and prepublication panel positions; mobile stacks the review list and summary in one column and reports no horizontal overflow.
- The live course currently has one accessibility finding, while the reference contains four demonstration findings. The live queue remains derived from course content, so its card count and total page height differ from the seeded reference state.

### v578 · Match Settings density while retaining local recovery

- Shortened the primary-language helper and consolidated offline dictionary guidance. Restore `.lessonglyph` backup now sits inside the existing Advanced backup and storage disclosure; Download backup, Collaboration, and Version history remain directly available.
- At the 1512×950 reference viewport, both Settings cards measure 564×421 px from y=195, close to the reference's 564×412 px cards. Expanded the disclosure to confirm Restore is available, then returned it to the default collapsed state. Existing course data was not changed.
- Static shell advances to v578. `node --check` passes for `app.js` and `sw.js`; shell references agree on v578. No automated suite was run.

### v579 · Correct cmi5 xAPI version header generation

- The cmi5 runtime template referenced `specVersion`, which is local to the standalone xAPI runtime and unavailable when cmi5 packages are generated. The generated cmi5 runtime now emits the required xAPI 1.0.3 header value directly.
- Source inspection confirmed the cmi5 header fragment now serializes `1.0.3` without the out-of-scope identifier. `node --check src/app.js` and `node --check src/sw.js` pass; the app script URL and service-worker cache are aligned at v579. This is source-level validation only; package execution and LMS conformance remain unverified.

### v580 · Keep the local save indicator accurate

- Successful project saves now update the shared saved-state path and persist that state for the next load. A project loaded successfully from IndexedDB also sets the in-memory saved flag before rendering. This prevents a later background project-list render from turning a saved course back into “Saving…”.
- At the supplied 1512×950 viewport, the current Home layout matches the reference’s heading, three action cards, recent-work row, and whitespace hierarchy; the production view correctly omits the demo-only floating reference chip. A fresh isolated `localhost` origin showed “Saved on this device” after reload. The 127.0.0.1 profile showed “Saving…” before the fix, which exposed the stale status path.
- Static script and service-worker cache references advance together to v580. `node --check src/app.js` and `node --check src/sw.js` pass. No automated suite was run.

### Themes and Media library reference recheck — 2026-11-08

- At 1512×950, the Themes route aligns with the specified layout: matching two-column card widths, preset-card row, form control spacing, and preview panel height. The additional Restore default appearance action is retained because the theme specification requires a way to restore accessible defaults.
- The Media library reference visual review shows three populated example assets. The current course has no attached media, so its empty state is expected; the live screen retains search, all type filters, the result count, and both Add media actions. The state is data-dependent and was not seeded with placeholder files.
- Reopened the existing 127.0.0.1 course read-only after v580; the header remained “Saved on this device” after background project-list rendering.

### v581 · Put course accessibility findings first

- The Accessibility route now keeps learner axe scans, the authoring UI scan, and the six-item evidence-based manual checklist in a collapsed “Automated and manual accessibility checks” disclosure. The course finding count, category filters, and actionable findings appear before those tools, following the reference hierarchy while preserving every check.
- At 1512×950, the course review summary, filters, finding card, and prepublication panel appear in the first view. Expanding the disclosure exposes the learner scan, authoring scan, and full manual checklist with its current 0/6 status. No course finding or manual-review data was changed.
- Static shell and asset query versions advance together to v581. `node --check src/app.js` and `node --check src/sw.js` pass. No automated suite was run.

### Mobile Accessibility route recheck — 2026-11-08

- Reopened the Accessibility route at a 375 px CSS viewport after v581. The collapsed automated/manual checks disclosure, category filters, finding card, and prepublication summary stack in one column. `documentElement.scrollWidth`, `body.scrollWidth`, and the viewport width all measured 375 px, so this route has no horizontal overflow at the checked size.
- The collapsed disclosure remains keyboard-operable through native `<details>` semantics; its content was confirmed on desktop. No authoring data was changed.

### cmi5 lifecycle source review — 2026-11-08

- Rechecked the cmi5 runtime against the current Quartz 1st Edition launch, Statement API, State API, and launch-mode requirements. Source inspection confirms POST-only token retrieval, URL-decoded Basic authorization, `1.0.3` request headers, LMS `contextTemplate` reuse, Normal-mode-only completion/outcome statements, and a serialized final `terminated` statement. Browse and Review still emit initialization and termination without judged-learning statements.
- This is a source review, not package execution or platform validation. The cmi5 export remains an initial unvalidated integration; no standards-conformance claim is made.

### v582 · Make the component catalog read-only

- The component catalog no longer reuses the block picker’s insert buttons. It renders the available authoring block types as a labeled, three-column informational list, so inspecting the catalog cannot add content to the current lesson. The real block picker continues to use its existing interactive `blockTypeCards()` renderer.
- At 1512×950, the single card grid follows the specified layout more closely than the prior category-separated grids. The live accessibility tree exposes the cards under “Authoring block types” without action buttons.
- Script and stylesheet query versions, and the service-worker shell cache, advance together to v582. `node --check src/app.js` and `node --check src/sw.js` pass. No automated suite was run.

### v583 · Clarify blocked package policy actions

- The blocked script example now offers “Read policy,” which opens its existing details view with the block reason and safe-handling explanation. Approved and revoked entries retain their detail action. The warning below the catalog now states the user-facing trust boundary: plugins cannot bypass sanitization, expose course data, or silently change exported learner behavior; unknown blocks render as safe placeholders and review does not run code.
- Compared with the specified layout, the status-specific action and policy callout now match the reference intent more directly while preserving the expanded declarative-only design in the static-hosting spec.
- Script and stylesheet query versions, and service-worker shell cache, advance together to v583. No automated suite was run.

### v584 · Match blocked plugin reference copy

- Blocked catalog entries display their policy reason directly, without presenting the fixture value `unknown` as if it were a meaningful package version. The Plugins subtitle now matches the reference’s “only through verified” trust boundary. The blocked entry’s “Read policy” action remains connected to its details.
- Script and stylesheet query versions, and service-worker shell cache, advance together to v584. No automated suite was run.
- Live localhost refresh confirmed both approved entries and the blocked policy example render with the revised copy; the blocked row no longer exposes the fixture string `unknown`.

### Accessibility review reflow check — 2026-11-08

- Reviewed the Accessibility route at a 756 × 475 CSS viewport, approximately the reference 1512 × 950 desktop view at 200% zoom. The compact sidebar remains visible and the course progress, findings, evidence control, and publish summary reflow in one content column without truncation or horizontal scrolling in the visual review. The explicit viewport override was reset afterward.
- This is a visual reflow check only; it does not replace keyboard, screen-reader, or browser zoom checks.

### v585 · Give Import progress an accessible current step

- Replaced the Import route’s styled text spans with a labeled navigation landmark containing an ordered three-step list. The current step is identified by `aria-current="step"`; decorative arrows are hidden from assistive technology. Existing step labels, active/done colors, wrapping, and visible arrow sequence are preserved.
- Compared the Import route with the specified layout; the source selection, two-column explanation, and three-step hierarchy remain close to the reference while retaining the richer local-processing, safety, and review details required by the full specification.
- Live desktop AX snapshot previously exposed each step only as generic text. This milestone adds explicit navigation/list/current-step semantics. Script and stylesheet query versions, and service-worker shell cache, advance together to v585. No automated suite was run.
- Refreshed live AX snapshot exposes `navigation “Import progress”` and an ordered list; a DOM attribute check confirmed exactly one `aria-current="step"` on “1. Choose source” and both arrows have `aria-hidden="true"`.

### v586 · Expose Import source type selection

- The Word, PowerPoint, PDF, image, audio, and video source cards remain buttons but now expose their selected state with `aria-pressed`; the card collection is labeled as the “Import source type” group. This makes the current choice perceivable without relying on the accent border alone. The cards retain their existing labels, click actions, and visual treatment.
- Script and stylesheet query versions, and service-worker shell cache, advance together to v586. No automated suite was run.
- Refreshed live accessibility-tree snapshot exposes the labeled source type group and marks the selected PowerPoint card as pressed; nonselected source cards have no pressed state.

### v587 · Restore focus as Import stages change

- Conversion success, Continue to confirmation, and Back between later steps now move keyboard focus to the current Import stage heading after rendering. The focusable heading receives programmatic focus without entering the regular Tab sequence; this gives keyboard and assistive-technology users a stable orientation point after each stage replacement.
- Refreshed live Import route still exposes the selected source card and current progress step. No local file was selected or course data changed. Script and stylesheet query versions, and service-worker shell cache, advance together to v587. No automated suite was run.

### v588 · Preserve zero-score learner progress on resume

- Fixed standalone learner progress restoration: a saved numeric earned score of `0` no longer falls through a truthy-value fallback to the question’s full point value. Explicit saved scores are clamped to the question’s point range; older scored records with a missing or invalid earned field retain the compatibility fallback.
- This corrects score continuity for zero-credit answers across standalone HTML reloads. The change is source-reviewed; no learner attempt was generated or persisted in a browser profile. Script and stylesheet query versions, and service-worker shell cache, advance together to v588. No automated suite was run.
- After the source change, the updated app loaded the Publish route successfully; this confirms the shared learner-export generator parses, but does not exercise a persisted learner resume.

### v589 · Import audio-only WebM as audio

- The standalone media importer now maps `.webm` to `audio/webm` when Audio is selected or the browser-provided MIME type is `audio/webm`; Video selection still chooses `video/webm`, while a declared audio MIME in the default source selection remains audio. MIME mismatch validation rejects audio WebM selected as video. The Audio source card now names audio WebM explicitly.
- Updated the README inventories to describe the supported distinction. The change is source-reviewed; no media file was imported. Script and stylesheet query versions, and service-worker shell cache, advance together to v589. No automated suite was run.

### v590 · Enforce the selected audio or video import type

- The standalone media importer now rejects an audio file when Video is selected and rejects a video file when Audio is selected, with a message naming the matching source card. This prevents silent type changes when extensions/MIME types differ. The change is source-reviewed; no media file was imported. Script and stylesheet query versions, and service-worker shell cache, advance together to v590. No automated suite was run.
- The live Import route loaded after v590 and shows the updated Audio hint alongside the existing selected state and accessible progress list; the actual media parser path remains source-reviewed.

### v592 · Prefer LRS state over cached browser progress

- Hosted xAPI resume now applies a valid LRS State API snapshot even when the browser has an older cached snapshot. The cache is replaced with the restored remote state; when the LRS state is missing or unavailable, the existing browser cache remains the fallback. Question forms, scenario state, project-scoped variables, resume events, and attempt clocks are reset before remote state is applied. The event list used for local resume and the xAPI event stream remain separate to avoid duplicate event insertion.
- Updated the implementation inventories to state that valid LRS resume data takes precedence. This is source-reviewed; no LRS was configured and no learner record was changed. Script and stylesheet query versions, and service-worker shell cache, advance together to v592. No automated suite was run.
- After the v592 source changes, the current localhost app loaded on Publish. This confirms the authoring app loads but does not exercise hosted xAPI resume, which requires an LRS launch.

### v593 · Preserve interleaved question positions on LRS restore

- The remote-state reset restores question forms to their original DOM positions in reverse document order before applying the saved random seed and question-pool selection. Text and non-question blocks therefore keep their authored position when cached questions had previously been randomized.
- Script and stylesheet query versions, and service-worker shell cache, advance together to v593. No automated suite was run.
- The v593 app loaded on the Publish route. No LRS was configured, so the updated remote-state replacement path remains source-reviewed and unverified against an LRS.

### Import mobile-width review — 2026-11-08

- Reopened the Import route at a 375 × 812 CSS viewport. The six source choices reflow into a single column and remain grouped under “Import source type”; the accessible progress navigation remains present. The document reported a 360 px content width during the viewport override, with no horizontal overflow.
- The visual inspection was not reliable enough to judge fine visual spacing, so this is recorded as a responsive structure/width check only. No course file was selected and no project data was changed. The viewport override was reset after inspection.

### v594 · Report current spelling scan status in Review

- Replaced the Review sidebar’s fixed “Not checked” label with a state tied to the current course revision. It distinguishes an in-progress or failed worker scan, scan findings, locales covered only by curated rules, locales with no spelling checks, and full offline dictionary coverage. A changed course invalidates the prior result until a fresh scan completes.
- Moved scan generation IDs to the scheduling point so an older worker response cannot overwrite a newer pending scan during the debounce window. The Review sidebar refreshes when the current scan finishes or the worker fails.
- App and stylesheet query URLs and the service-worker shell cache advance together to v594; stylesheet content is unchanged. Live localhost Review route initially showed “Checking…” and updated to “0 findings · offline dictionaries” when the worker finished. The existing one open accessibility finding remained visible. No course content was edited and no automated tests were run.

### v595 · Align cmi5 AU package path with the course structure

- The cmi5 ZIP now keeps `cmi5.xml` at the package root and stores the standalone learner page at `au/index.html`; the AU’s `<url>` uses that relative path. The package-size estimate uses the same entry, and manifest validation now checks that the referenced AU path exists in the generated package file set.
- Source-reviewed the AU path rules against the cmi5 course-package requirement that packaged entry points use relative URLs and against the repository spec’s `au/index.html` layout. The updated static app loaded on the Publish route at v595. No package was downloaded and no LMS launch was available, so schema and platform conformance remain unverified. App/style URLs and service-worker cache advance together to v595; no automated tests were run.

### v596 · Restore the Accessibility review's reference guidance

- Matched the Accessibility review subtitle to the specified layout: it now explains that the screen combines automated checks with explicit manual-review tasks and that no tool can certify WCAG compliance by itself. The current generic subtitle hid both the manual-review purpose and the non-certification boundary.
- Compared the live route at 1512 × 950 with the supplied reference. The header, sidebar, course-review panel, category tabs, two-column finding/sidebar layout, and button hierarchy align closely; current saved-course findings differ from the sample fixture, as expected. At 375 × 812, the sidebar becomes horizontally scrollable, page content stacks, the finding card fits the 340 px content column, and document width remained 360 px with no horizontal overflow. The narrow visual review shows category labels wrapping within the tab row but no clipping. Temporary viewport override was reset. App/style URLs and service-worker shell cache advance together to v596. No course content was changed and no automated tests were run.

### v597 · Add keyboard skip navigation to the workspace

- Added a first-focus skip link to bypass the repeated app header and sidebar and jump to the current workspace. The shared layout, Studio’s direct main element, and the Preview main element now expose the same focusable `#main` target. The link becomes visible on keyboard focus and uses a high-contrast focus outline.
- Found during a manual Tab-order pass: before this change, focus went from the project link through the full header and sidebar before reaching workspace controls. After the change, the first Tab focuses the visible skip link; Enter focuses `main#main` and sets the fragment. The closed accessibility-check disclosure skips its contents, Enter opens it, and Tab then reaches the scan buttons, reviewer field, checklist controls, and evidence fields in order. App/style URLs and service-worker shell cache advance together to v597. Manual keyboard review only; no automated tests were run.

### Static-host subpath compatibility review — 2026-11-08

- Source review confirms the app entry references `manifest.webmanifest`, CSS, JavaScript, and icons relatively; the manifest uses `./` for `id`, `start_url`, and `scope`; service-worker registration uses `./sw.js`; and shell/optional asset URLs resolve against the registration scope. A scan of app entry and worker source found no root-absolute asset URLs.
- Runtime review at `http://127.0.0.1:8795/tools/lessonglyph/` loaded the Review screen and current app script (`app.js?v=601`). The stylesheet, application modules, workers, dictionaries, optional catalogs, and service-worker shell requests all resolved beneath `/tools/lessonglyph/`; after the spelling worker completed, Review showed “0 spelling findings · offline dictionaries.” The browser also requested `/sw.js` and received a 404, while the current relative registration and shell requests used `/tools/lessonglyph/`.

### v598 · Keep backward Tab navigation inside modal dialogs

- The modal focus test showed that opening a dialog placed focus on its `tabindex=-1` container, but Shift+Tab moved focus back to the page behind the still-open dialog. The shared Tab handler now includes the initial dialog container and any active element outside the dialog: forward Tab moves to the first stop, backward Tab to the last, and edge stops wrap. The stop list includes links, summaries, editable content, and media controls while excluding hidden, disabled, inert, and `aria-hidden` controls.
- Manual keyboard check on Import guidance confirmed focus enters the dialog; Shift+Tab from the dialog container reaches the final Close control; Tab from there wraps to the first Close dialog control; Shift+Tab wraps back to the last control; Escape closes the dialog and restores focus to the Import guidance trigger. App/style URLs and service-worker shell cache advance together to v598. No automated tests were run.

### Publish mobile visual review — 2026-11-08

- Compared `?screen=publish` at a 390 × 1622 CSS viewport with the specified layout. The title, subtitle, return-to-review action, form-card start position (y=293), stacked controls, and publication-summary card treatment follow the reference. Layout metrics reported a 375 px document width and 355 px content cards inside the 390 px viewport, with no horizontal overflow; the vertical scrollbar accounts for the narrower layout area. The temporary viewport override was reset.
- The live first card extends below the reference because the implemented publishing flow includes a target-platform selector and mapping, format-specific tracking caveats, and expanded accessibility findings; the reference explicitly labels its package-generation UI as a non-exporting demo. The additional controls remain available for the actual static-hosting exporters. No course settings or content were changed; no automated tests were run.

### v599 · Put target mapping under a compact disclosure

- Consolidated the target-platform selector, custom platform name, compatibility advice, and learner data mapping into one native disclosure. Its closed summary keeps the currently selected target visible; opening it exposes the complete settings and mapping details. The target still affects the publication summary and informational platform advice, and it does not imply validation.
- This removes optional configuration height ahead of completion and quality review, bringing Publish closer to the supplied desktop/mobile references while retaining the production-specific settings omitted from the demo screens. At 390 px, the collapsed compatibility section reduced the first panel end from the prior 1461 px summary start to 1337 px, with the publication summary starting at 1355 px; document width remained 375 px. Opening the disclosure exposed the target selector and its compatibility advice/data mapping. Manual keyboard review confirmed the collapsed disclosure is skipped by Tab, Enter opens it, and the next Tab reaches the labeled Target platform select. Desktop layout metrics also confirmed the disclosure is collapsed and the selected target remains in the summary; the desktop visual review capture was clipped, so fine spacing there remains unverified. App/style URLs and service-worker shell cache advance together to v599. No course settings or content were changed; no automated tests were run.

### v600 · Count curated and dictionary spelling findings

- Corrected the Review sidebar count: it now counts the curated common-misspelling and dictionary-word findings from the same current finding list rendered on the page. Style hints remain outside the spelling total. Previously the summary counted only worker dictionary findings, so curated typo findings could appear in Review while the summary reported zero.
- Reused the already computed finding list for the summary to avoid running a second full review during render. The live Review route loaded `app.js?v=600`; after the worker completed, the existing course displayed “0 spelling findings · offline dictionaries” and retained its one open accessibility finding. A positive curated-typo fixture was not introduced into the user course, so that specific displayed-count case is source-reviewed rather than exercised. App/style URLs and service-worker shell cache advance together to v600. No automated tests were run.

### v601 · Report mixed spelling coverage for every locale

- Updated the Review spelling summary to report dictionary-covered locales, curated-rules-only locales, and locales not checked as separate counts when a course mixes coverage levels. Previously an unchecked locale suppressed the curated-only count, which could understate available checks for other languages. All-dictionary courses retain the compact “offline dictionaries” label.
- The live Review route loaded `app.js?v=601`; after the worker completed, the existing course displayed “0 spelling findings · offline dictionaries” and retained its one open accessibility finding. Mixed-locale coverage labels were source-reviewed; no mixed-locale fixture was added to the user course. App/style URLs and service-worker shell cache advance together to v601. No course language or content was changed and no automated tests were run.


### v602 · Group Storyboard lessons once per render

- Storyboard still limits its rendered cards to the first 80 lessons, includes the selected lesson, and loads the next 80 on request. It now builds one module-to-lessons index per render and reuses each module's grouped list for its count, visible cards, and empty/loading state. Previously every module rebuilt and filtered the full course lesson array multiple times, multiplying work as module and lesson counts grew.
- The change keeps the current card markup, order, module controls, and accessible load-more action. The live Storyboard route loaded after v602 and retained the five existing lesson cards, module count, selected-lesson controls, and action order. This course is too small to measure large-course performance, so the 500+ lesson case is source-reviewed rather than benchmarked. App/style URLs and service-worker shell cache advance together to v602. No project data was changed and no automated tests were run.


### v603 · Check theme contrast pairs across all palettes

- Expanded the Theme screen’s collapsed contrast matrix from only the currently selected palette to every built-in palette and, when active, the current imported custom palette. Each palette keeps its own pass/review counts and the existing text, action, link, status, focus, and selection pair results.
- Moved the built-in palette tokens to one shared constant so course rendering and the contrast matrix use the same values. The matrix remains behind the existing disclosures, preserving the compact reference layout. Token checks do not replace component-state review or establish WCAG conformance. App/style URLs and service-worker shell cache advance together to v603. The live Theme route loaded after v603. Opening the two existing disclosures exposed “66 checks pass across 3 themes,” with 22 passing pairs for Editorial, Neutral, and Heritage; the selected Editorial theme was labeled current. No project appearance settings were changed and no automated tests were run.


### v604 · Clarify when custom-theme checks are included

- Clarified the contrast-matrix note so it states that the current custom palette is included only when a custom theme is active. The built-in themes are always checked. Updated both implementation inventories to match. App/style URLs and service-worker shell cache advance together to v604; no course appearance settings were changed.


### v605 · Add element examples to manual axe checks

- The authoring-interface axe scan now saves the affected node count and up to five example selectors per screen and viewport for each incomplete rule, alongside the existing screen/viewport list. The Accessibility screen presents these examples under its existing manual-review disclosure with a rule-guidance link. Earlier scan records remain readable and are labeled as lacking node-level examples.
- This makes axe checks that require human judgment more actionable without treating them as violations or compliance results. App/style URLs and service-worker shell cache advance together to v605. The live Accessibility route loaded at v605 and its existing scan controls and manual checklist remained intact. It reports “Not run yet,” so no scan results were generated. Source course metadata was not changed; the scan was not rerun because it persists its findings into the active course. No automated tests were run.


### v606 · Version authoring scan result details

- Bumped the saved authoring axe scan schema to `responsive-v2` for its new node counts and selector examples. The Accessibility screen still recognizes `responsive-v1` records as current and tells authors to rerun those scans to capture node-level examples; records remain readable. If axe returns an incomplete check without element nodes, the report identifies that condition directly.
- The live Accessibility route loaded at v606; the existing scan controls and manual checklist remained intact, and the authoring scan still reports “Not run yet.” No scan was run and no course metadata was changed. App/style URLs and service-worker shell cache advance together to v606.

### Static-host subpath offline reload — 2026-11-08

- On a fresh localhost origin, the app opened at `/tools/lessonglyph/?screen=projects`; the server log showed the v606 app, stylesheet, shell modules, workers, English dictionaries, PDF.js assets, and manifest all served under the prefix. After stopping the server, reloading the same tab still rendered the All projects screen from the prefix-scoped service-worker cache. A root `/sw.js` request also returned 404 during initial loading, but did not prevent the prefixed worker shell from serving the offline reload.
- This confirms the installed-shell offline path for a localhost deployment beneath a URL prefix. It does not substitute for checking a production HTTPS host or other browsers. The test used a fresh origin and did not open or edit the existing saved course. The temporary server was stopped and its script removed.


### v607 · Validate cmi5 course and AU identifiers

- cmi5 package preflight now requires the course ID and AU ID to be valid absolute IRIs and distinct from one another, alongside the existing unique-ID, launch-method, move-on, mastery-score, and packaged relative-path checks. Generated `urn:uuid:` identifiers satisfy this structural requirement.
- Updated both implementation inventories. This is a source-reviewed preflight check; no cmi5 package was generated and no LMS/conformance suite is available here. App/style URLs and service-worker shell cache advance together to v607. No course data changed and no automated tests were run.


### v608 · Require localized cmi5 descriptions in preflight

- cmi5 preflight now requires each course and AU to contain a nonempty title and description with at least one valid BCP 47 `langstring`; every provided language string must have a valid tag and nonempty text. The generated course structure already supplies all four fields using the course locale. This follows the cmi5 Course Structure requirements that course and AU titles and descriptions are required localized strings.
- Updated both implementation inventories. Structural source review only: no package was generated and no LMS/schema conformance validation was run. App/style URLs and service-worker shell cache advance together to v608. The app loaded at the Publish route after the change; the current course was left untouched. No cmi5 package was generated and no automated tests were run.


### v609 · Validate direct cmi5 course-structure hierarchy

- cmi5 preflight now accepts the course and AU only as direct children of courseStructure, validates title and description fields directly within their parents, and requires the AU launch URL to be direct. Nested course or AU elements cannot satisfy the required structure.
- Updated both implementation inventories. This is source-reviewed structural validation; no cmi5 package was generated and no LMS/schema conformance validation was run. App/style URLs and service-worker shell cache advance together to v609. The Publish route loaded after the change; the current course was left untouched. No cmi5 package was generated, no LMS/schema validation was run, and no automated tests were run.


### v610 · Flag possible multi-column PDF pages

- The PDF worker now checks positioned text for repeated wide gaps near the page center. When at least three text rows share a likely gutter, import review identifies the page numbers and warns that extracted text may interleave columns or side-by-side content. The heuristic does not reorder text and is described as a possible layout, so the author still compares the extracted content with the source.
- Updated the app/style query versions and service-worker shell cache to v610. The Import route loaded at 1265 × 712 with the six source choices, two-column layout, and reference-like source-picker/guidance hierarchy intact. Source inspection only: no representative PDF fixture is available, so detection accuracy and false-positive rate remain unmeasured. No course data changed and no automated tests were run.


### v611 · Add course-specific component accessibility tasks

- The manual accessibility checklist now adds revision-bound tasks for the interaction types present in the course, including quiz response modes, matching, sorting, hotspots, progressive content, scenarios, media, and images. Each task names the count and up to four course locations, then gives component-state checks such as keyboard operation, selection/expanded state, feedback, alternatives, and media transcripts/captions. Evidence remains required before marking any task reviewed; existing broad checks remain.
- Updated both implementation inventories and advanced the app/style URLs and service-worker cache to v611. The live Accessibility route showed six general checks plus five tasks generated for the active course (images, single-choice, ordering, matching, and scenario), with a 0 of 11 count. The task list stayed behind the existing collapsed disclosure; expanding it preserved the reference layout hierarchy. No scan or checklist record was created in the current course; no automated tests were run.


### v612 · Include embedded media and downloadable-resource reviews

- Expanded the component-specific manual accessibility catalog to include external video embeds and downloadable resources. External embeds get keyboard, provider-caption, and transcript review; download resources get link-name, format, and openability review. Embed blocks map to the dedicated video task, while ordinary video blocks retain checkpoint checks.
- Updated the app/style URLs, service-worker shell cache, and implementation inventory to v612. The live Accessibility route loaded with its existing finding and the checks disclosure collapsed; the user course was left untouched. New embed/download branches were source-reviewed because the active course has neither type. No scan or checklist record was created and no automated tests were run.


### v613 · Enforce cmi5 course-structure element order

- cmi5 preflight now requires the generated one-course, one-assignable-unit package shape in the official CourseStructure schema sequence: course first, then AU; course title and description; AU title, description, and launch URL. This closes the gap where required elements were present but out of sequence. The check is scoped to the package shape LessonGlyph currently emits.
- Updated both implementation inventories and advanced app/style URLs and service-worker shell cache to v613. The official XSD was reviewed and the live Publish route loaded with the package format selector intact. The course was left untouched; no cmi5 package was generated and no automated tests were run.


### v614 · Make manual accessibility review reports self-describing

- The downloadable quality report now includes the current revision, reviewer, update time, task count, reviewed count, and each general/component-specific task's readable label, open/reviewed status, and evidence notes. Previously it exported task IDs and notes without their labels, making the component-specific audit difficult to interpret outside the app. This report remains explicit that it does not establish WCAG conformance.
- Updated both implementation inventories and advanced app/style URLs and service-worker shell cache to v614. The live Accessibility route loaded after v614 with the existing finding and no manual review record. The report structure was source-inspected; no report was downloaded and no manual review data was written. No automated tests were run.


### v616 · Add first-class learning objectives

- Added objective records (stable ID, editable label, and assessment-tag mappings) to the project model and Question bank. Existing projects without definitions infer readable labels from their current objective tags; blank courses remain empty. Objective data is included in the course revision hash.
- The live Question bank loaded after app v616 / project model v576. The objective manager rendered the two starter outcomes and tag inputs. No course data was edited in the UI and no automated tests were run. cmi5 declarations and runtime objective reporting remain outstanding.


### v617 · Export and report cmi5 learning objectives

- The cmi5 course structure now declares objective metadata after the course and lists matching objective references under the single AU before its launch URL. Only objectives mapped by assessment tags used in learner-exported questions are included. The preflight validates objective identifiers, localized title/description, ordering, and one-to-one AU references.
- Normal cmi5 launches report `progressed` with completion, success, and score after all tagged assessment activities are terminal; reported objective IDs are stored in LMS resume state. Browse/Review sessions do not report judged outcomes. Package generation was not invoked, and no LMS integration or automated tests were run. Browser UI verification was unavailable after the computer-use bridge returned `browser.user is unavailable`; verification is source-level against the official cmi5 XSD sequence.


### v618 · Add cmi5 objective descriptions and inspect package setup

- Learning objectives now have editable descriptions. Starter objectives include descriptions; cmi5 emits that text as objective metadata and falls back to the label for older records. Legacy tag-derived objective identifiers are upgraded to UUIDs during normalization.
- The live Question bank route rendered the objective description controls without console errors. The Publish route selected cmi5 and computed a 79 KB package estimate (80,449 bytes). This exercises the package sizing path, not the download-time preflight or a cmi5 launch. The browser control bridge recovered; no package was downloaded, no course content was changed, and no automated tests were run.


### v619 · Improve the starter signal-path alternative text

- The reference desktop home geometry matches closely: 1,000 px centered content at x=256, action tiles begin at y=217, and the recent-project card begins at y=456 (reference y=455). I left the small New course button width difference unchanged.
- Updated the starter signal-path diagram alternative text to explain the source-to-display relationship and troubleshooting order. Existing local default-course data is updated only when its saved alt text exactly matches the prior starter wording. The live Accessibility finding remains manual-review-required; changing copy alone does not mark a human review complete. The live Paper view showed the revised description. No project text was edited in the UI and no tests were run.

### v620 · Add screenshot-guided scenario actions

- Decision choices can now be placed at percentage coordinates over a scene screenshot. Learners can activate the numbered image targets, while the complete labeled action list remains available as regular keyboard and screen-reader controls. Authors can enter or clear each coordinate in the Studio editor; partially positioned choices stay in the action list but do not appear as image targets.
- Scenario validation bounds coordinates to integer percentages from 0 to 100. App/style/service-worker cache versions advanced to v620 and project model to v580. No automated tests were run.

### v621 · Add scenario path checks

- Scenario logic now identifies active nodes that cannot be reached from the start and reachable nonterminal nodes without an outgoing route. Each finding links to its scene; intentionally parked scenes are excluded. The existing SCORM 1.2 resume-size estimate remains alongside the scanner and reports its whole-course baseline and conservative limit.
- The starter Classroom Technology Basics graph opens in Studio; its path checks report all active nodes reachable with outgoing routes, and the resume estimate reads 524 / 4,096 characters. The browser console reported no errors. Findings on a purposely broken graph were not visually exercised. App and shell cache advanced to v621; no automated tests were run.

### v622 · Complete scenario static path checks

- Expanded the Flow diagnostics to flag decisions with fewer than two active choices, reachable paths with no next scene, and active nodes that cannot reach an outcome (including closed loops). Unreachable scenes link to their editor, and parked scenes and their connections are excluded from the analysis.
- Updated the starter flow labels and documented the expanded checks. App and shell cache advanced to v622. No automated tests were run.

### v624 · Use a schema-backed rich-text editor

- Replaced browser-only rich-text editing and paste persistence with the ProseMirror state/view/transaction pipeline. The schema supports the content structures already represented in course Markdown (paragraphs, three heading levels, lists, quotations, safe links, language marks, and tables); history shortcuts and table cell navigation work through ProseMirror commands. Each transaction serializes schema-controlled DOM back to the existing Markdown field, so existing course data needs no migration and arbitrary editor HTML is not saved.
- Bundled the MIT-licensed runtime locally (about 235 KB) with third-party notices for offline static hosting. Existing Paper content loaded with two mounted rich editors and no browser console errors. Rich-text interaction/paste and keyboard behavior have not been manually exercised. App and shell cache advanced to v624; no automated tests were run.

### v625 · Preserve nested rich-text lists

- The Markdown round-trip now retains nested ordered/unordered list structure, mixed nested list types, and ordered-list starting numbers. Imported or authored indented list Markdown is parsed recursively into the rich-text document; ProseMirror lists serialize back with nesting preserved.
- App and shell cache advanced to v625. Existing Paper route rendered without console errors after v624; nested-list round-trip was source-inspected and no course data was modified. No automated tests were run.

### v626 · Optional offline scanned-PDF OCR

- Added user-initiated English OCR to the PDF import preview. Tesseract.js and its WebAssembly core/model are local static assets; the service worker caches only the bounded OCR files after the author first requests OCR, keeping the initial install light. Recognized text remains editable and unverified, original page images stay in the draft, and processing can be canceled. Output is capped at 100,000 characters per page and 2 MB per document.
- Added third-party notices and static-hosting instructions. The Import route loaded `app.js?v=626` without browser console errors, and the core JavaScript, WebAssembly, and English model assets returned HTTP 200 from the local static server. The screen geometry remains close to the specified layout. OCR recognition itself was not exercised because no scanned PDF sample was provided; no automated tests were run. App and shell cache advanced to v626; no automated tests were run.

### v627 · Bundle offline French spelling coverage

- Bundled the official LibreOffice / Grammalecte French (France) v7.7 Hunspell .dic and .aff files and their MPL 2.0 license/source notes. Writing review now loads the built-in dictionary automatically for fr-FR; region-specific fallback remains explicit and does not use it for other French variants. The app shell caches the files for offline use after installation.
- Static inspection found 177 affix groups and 5,381 rules in the source file, with conditions within the current parser’s simple prefix/suffix grammar. Full dictionary install and French text review were not exercised in the browser. SHA-256 entries were added. App and shell cache advanced to v627; no automated tests were run.

### v628 · Expand Component catalog state references

- Added reference samples for pressed/selected choices, current navigation, invalid input with an associated live error, disabled input, saving status/progress, empty state, and collapsed/expanded disclosures. Samples are inert and do not change course data.
- The authoring axe scan still checks default route renders at desktop and mobile widths; it does not audit every interactive state. Updated both implementation inventories to preserve that limitation. App query and offline shell cache advanced to v628. `node --check src/app.js` passed; no automated tests were run.

### v630 · Content-addressed portable project archives

- Source backups now write version 2 ZIP archives with a manifest and separate content-addressed asset/original-source entries. Each resource records SHA-256, MIME type, and byte size. Identical bytes are stored once. Version 1 project archives remain readable.
- The reader enforces path allowlists, no symlinks or overlapping entries, STORE-only compression, a 512-entry cap, a 60 MB total cap, central/local ZIP consistency, CRC checks, resource hashes, and project validation before returning a restore candidate. App and archive URLs plus shell cache advanced to v630. `node --check` passed for archive, app, and service worker scripts. A temporary Node fixture verified version 2 asset/source entry creation, content deduplication, full project round-trip, and importing a generated version 1 archive; the fixture was removed. `node --test tests/core.test.cjs` passed 4/4.

### v631 · Include licensing in portable archive manifests

- Advanced the portable `.lessonglyph` manifest to v3 and included author-supplied lesson-source and per-media-use attribution, source, and license records, plus explicit missing-license counts. The reader checks this inventory against project records and continues to read v1 and v2 backups.
- A temporary Node fixture verified v3 license metadata, unlicensed-asset accounting, duplicate-content storage, and v1/v2/v3 restores; the fixture was removed. The existing core suite passed 4/4. Archive script URL and shell cache advanced to v631; no app behavior outside backup manifests changed.

### v632 · Confirm project-schema migrations from backups

- Added a backup inspection path that identifies the source and target project schema before persisting a migrated project. Import and restore now ask before migrating; replacement restore saves a version checkpoint when the incoming project ID matches the active project. The source archive file remains unchanged. Version 1/2/3 archive-container support remains in place.
- A Node fixture verified that a v2 project schema reports a v2→v3 migration candidate without mutating the raw schema and that the normal unpack API still returns the normalized project. It exposed and fixed a normalizer side effect that changed the raw schema while merely inspecting it. The migration-inspection regression case and full core suite passed 5/5; JavaScript syntax checks passed. Browser prompt-flow review was attempted but the computer-use snapshot service timed out before returning a visual review. App/archive URLs and shell cache advanced to v632.

### v633 · Expand component state references

- Added required and read-only inputs, a radio group, switch, actionable alert, completion status, and busy action to the Component catalog, complementing existing selected/current, invalid, unavailable, progress, empty, and disclosure examples. Samples remain inert and do not change course content. Updated the README inventory and app/service-worker cache to v633. JavaScript syntax checks passed; browser visual review was not run.


### v634 · Identify omitted Office media parts

- DOCX/PPTX import warnings now identify up to six unsupported or oversized embedded media package paths and state when more were omitted. Extraction and size limits are unchanged; source recovery is now specific to the file parts authors need to inspect. JavaScript syntax checks passed. Updated shell cache and app script to v634. Browser import fixture review remains outstanding.


### v636 · Bundle Spanish (Spain) spelling pack

- Added LibreOffice 26.8.1.1 es_ES Hunspell files to the offline app shell and auto-load them for the exact es-ES course locale. Preserved upstream attribution and license choices; LessonGlyph selects LGPL 3.0-or-later. SHA-256 checksums are recorded. Settings and implementation inventories now list Spanish support. Dictionary vocabulary and simple affix handling were not exercised in a browser; the parser may ignore other Hunspell directives. App and service-worker cache advanced to v636; JS syntax checks passed.


### v637 · Bundle Mexican Spanish spelling pack

- Added exact-locale es-MX Hunspell files to the offline app shell, locale picker, and default dictionary loader. Uses the same LibreOffice source and LGPL 3-or-later terms as the es-ES pack, with checksums recorded. The Spanish affix condition scan found no rows outside the current parser's basic rule pattern. App and service-worker cache advanced to v637; JavaScript syntax checks passed. Browser dictionary loading and word-check behavior remain to be confirmed.


### v638 · Accept Spanish affix expansion bound

- The Spanish regional dictionary regression case found both bundled packs were rejected when the valid root word entender expanded to 534 forms under the worker's 512-form per-root ceiling. Raised that per-root ceiling to 768 while retaining the five-million total generated-form and one-million total word ceilings. The regression case covers both locale packs, common inflected words, and no es-AR cross-region fallback. App and service-worker references advanced to v638. JavaScript syntax checks passed, and the core test suite passed 6/6.
### v639 · Guard the static offline shell

- Added a core regression check that every service-worker shell entry resolves to a deployed file and every recorded dictionary SHA-256 matches its bundled file. This covers the offline deployment requirements, including both Spanish packs, without adding network dependencies. Core test suite passed 7/7. Runtime browser offline reload remains unverified.


### v640 · Keep static catalog examples quiet for screen readers

- Changed the invalid-field and action-needed catalog samples so static page content is not exposed as a newly inserted alert live region on each catalog visit. The error text remains associated with its invalid field, and the action sample remains a labeled warning group. App/service-worker cache advanced to v640. JavaScript syntax checks passed; core suite passed 7/7. Full screen-reader/browser verification remains open.


### v642 · Recover bounded Office objects as downloadable attachments

- Unknown embedded Office media and object package parts are now preserved as optional download blocks when they are within 2 MB per part, 2.5 MB aggregate, and 15 MB across all embedded media. Authors can download them from import preview or the imported lesson. Larger parts remain in the retained source and trigger explicit warnings with package paths. The download model accepts application/octet-stream for these inert attachments. Added a worker fixture for extraction bounds and project validation. App/model/service-worker references advanced to v642; syntax checks and core suite passed.


### v643 · Bound recovered Office attachment count

- Limited recovered unknown embedded parts to 100 per document in addition to the existing 2 MB per-part, 2.5 MB aggregate unknown-part, and 15 MB combined embedded-media limits. Parts beyond the cap stay in the retained source and are identified by the import warning. Expanded the worker fixture to verify that excess parts are marked omitted. Core suite passed 8/8; JavaScript syntax checks passed. App and shell cache advanced to v643.


### v644 · Binary attachment library follow-through

- Added .bin / pplication/octet-stream to the local Media library intake and clarified file-picker feedback, so recovered Office attachments remain reusable after import as well as downloadable blocks.
- Updated the app-shell version to v644. README now describes bounded Office recovery and reports that parts outside the limits remain in the retained source for review.
- Validation: 
ode --check on app, worker, model, and service worker; 
ode --test tests/core.test.cjs passed 8/8. Browser preview was not rechecked in this milestone.


### v645 · Download block preview parity

- Paper's learner preview now renders downloadable assets as a learner-facing download card with an accessible filename link, matching standalone and SCORM learner output. Missing attachments use the same explanatory fallback as the export.
- Reused the existing .download-resource and .download-link styles to preserve the established visual language. App-shell cache advanced to v645.
- Source review confirms the preview branch uses the block's sanitized rich-text renderer and the same data URL / download attribute pattern as generated learner pages. No browser-level interaction test was run in this milestone.


### v646 · Code and embed preview parity

- Paper learner preview now renders code blocks with the same escaped, focusable code frame as generated learner pages. Approved YouTube/Vimeo embeds use the existing host allowlist, sandbox, lazy frame, and transcript treatment; disabled embeds retain their explicit offline fallback.
- Download blocks, code examples, and enabled embeds now match their learner export presentation in preview. Reused existing styles; no new visual system was introduced. App-shell cache advanced to v646.
- Source review confirms parity branches and that external video URLs still pass through LessonGlyphProject.externalEmbedSource. No browser-level playback test was run.


### v647 · Restore scheduled spelling checks

- The live Paper route logged scheduleDictionaryCheck is not defined during startup and on every save, interrupting autosave and click handling. Restored the debounced worker check pipeline for project text, local terms, institutional vocabulary, and curated typo rules; monotonically increasing request IDs discard stale scan results.
- App-shell cache advanced to v647. Live browser verification is in progress.


- Follow-up live verification caught a mismatched payload key for the site's institutional vocabulary map. Corrected the worker payload to send institutionalSpellingTermsByLocale as institutionalTermsByLocale; app-shell cache advanced to v648.


## v649 — Spelling review runtime recovery
- Restored the debounced offline spelling scan scheduler and aligned its institutional vocabulary payload.
- Removed nested template delimiters from spelling panel copy and added the review summary helper.
- Live check: spelling route rendered with bundled en-US dictionary (121,600 words), institutional terms and completed worker scan; no current-build console errors or warnings.

## v650 — Writing scan empty state
- Completed scans with no writing findings now say so explicitly instead of reporting spelling unavailable.
- Live check: the spelling route showed “No writing findings” and “0 writing findings - offline scan complete”; no v650 console errors or warnings.

## v651 — Keep the Studio route visible for interactive lessons
- Paper resolves Studio capability from the selected interactive block or the first scenario/question in the current lesson, preserving the contextual action when no block selection has been recorded.
- Live check: the Paper header showed Open Studio for Follow the signal, and it opened the Studio route for the course's Troubleshooting scenario; no v651 console errors or warnings.
### Publish warning and acknowledgment preflight
- Live inspection of the current static app showed one unresolved accessibility finding (WCAG 1.1.1), a revision-bound acknowledgment checkbox, a required-warning explanation, the package audit summary, and the Generate cmi5 action. The interface states that exports do not establish conformance and that platform validation is not run.
- No export was generated and no course content or review disposition was changed during this inspection.
- This verifies the visible warning flow only; acknowledgment persistence and emitted ZIP audit contents still need an end-to-end export check, and LMS validation remains outside this local run.

### v652 · Default first-run route to Project home
- A new browser profile that opens the static entry page without a screen query now starts at Project home, matching the PWA manifest and first-run flow. Returning profiles retain their saved route; explicit route URLs such as ?screen=paper remain authoritative.
- App and service-worker cache references advanced to v652. Source review confirmed the route precedence in initial state and manifest; a fresh-profile browser check remains

### Link-purpose heuristic inventory
- Source review confirmed `authoredTextAccessibilityIssues` reports common vague Markdown link labels, including “click here” and “read more,” as WCAG 2.4.4 heuristic findings; writing review separately checks invalid destinations. Updated both implementation inventories to describe the split and its heuristic limitation.

## v653 · Navigate spelling findings to exact quiz fields
- Quiz common-misspelling findings now open the Quiz editor at the exact prompt, answer option, accepted-answer, or feedback control identified by the finding path. The misspelled word is selected when it is present in the field, and fixed true/false labels continue to use the activity-level destination.
- App URL and service-worker shell cache advanced to v653. The target path and field mapping were source-reviewed; the current user course had no typo fixture, so no live typo navigation was exercised and no course content was changed. No automated tests were run.

## v654 · Restore the Create template chooser
- The Create screen advertised “Start from a template,” but its modal state was not handled by the modal renderer, so authors received no chooser. Added an accessible dialog with seven existing starter courses and brief descriptions, preserving the supplied card visual language and mobile single-column layout. The chooser explains that the current project is saved and the selected template becomes a separate course.
- App and stylesheet query versions and the service-worker shell advanced to v654 / CSS v622. `node --check` passed for app.js and sw.js. The Create route rendered in an isolated browser origin; the chooser interaction and template creation were source-reviewed, not exercised, and the user’s saved course was untouched. No automated test suite was run.

### Publish warning audit follow-up
- Source review traced `publishView`, `currentPublishAcknowledgment`, `downloadAuditedPackage`, and `downloadLatestPublicationAudit`. The revision-bound acknowledgment and unresolved findings are copied into a separate machine-readable `*-audit.json` after export; its record includes the package SHA-256, open findings, reviewed accessibility findings, manual-review record, and a statement that it does not establish conformance. The general quality report also includes publication history.
- This confirms the UAT-08 data path in source. The generated package / JSON contents and actual ZIP hash have not been exercised end to end; the earlier runtime limitation remains open.

## v655 · Document project migration and backup recovery
- Added a migration guide for transferring editable source projects between browser profiles, restoring versus importing, schema/archive version support, integrity/size limits, and static deployment upgrades. Linked it from the project inventory and static-hosting guide.
- Guidance was checked against the current project migration registry, IndexedDB project read/write path, saved-version restore path, and ZIP archive reader. No files were migrated and no course data was changed. This documentation milestone does not replace end-to-end migration fixtures or cross-browser recovery validation; no automated tests were run.

## v656 · Package a static deployment release
- Added an optional PowerShell release command that packages `src/` with `index.html` at the ZIP root, checks app/style URL alignment with the service-worker shell and verifies every shell entry exists, then includes per-file sizes and SHA-256 values in `release-manifest.json` and writes a ZIP checksum sidecar. Documented the command for static deployers and coding agents.
- Built `dist/lessonglyph-static.zip` and verified all 266 source entries against the embedded SHA-256 manifest, the root entry page, and the checksum sidecar. ZIP SHA-256: `c44555ed9e0f5dff89976a2fe470a2e0d45136c230cdc3d3b2d3dd893323c181`. This is a local bundle, not a CI workflow or browser/LMS conformance result. No automated test suite was run.

## v657 · Preserve the current course before backup restore
- Restore could replace the open course without a confirmation or outgoing version checkpoint for current-schema archives; a different incoming project ID could also become the active ID and later overwrite a separate local project with that ID. Restore now confirms replacement, flushes pending edits, saves the outgoing course to version history, validates and writes the incoming content before switching, and retains the active local project ID. Both the native file picker and file-input fallback use the same path; import-as-new remains separate.
- Updated migration and static-hosting guidance. `node --check` passed for app.js and sw.js. Rebuilt the static release bundle and verified all 266 file hashes and the ZIP checksum at app v655. No restore was performed on user course data and no automated test suite was run; the UI restore flow remains unexercised.

## v658 · Prevent archived-project ID collisions
- The archived-project restore path previously used `put`, which could silently replace an active course if the ID appeared in both the project and archive stores. It now validates that the stored course ID matches its recovery key, checks the active store inside the same IndexedDB read/write transaction, and uses `add` so an existing project cannot be overwritten. On a collision the transaction aborts and leaves the archived copy available for recovery.
- Bumped the local-store asset URL to v575 and the app-shell cache to v656. `node --check` passed for local-store.js. Rebuilt the static bundle and verified the 266-entry manifest and ZIP checksum (`950e84b82da0e1df8b054cf6aebd9b031501728566af401bd0d0151f7b0df3da`). The collision flow was source-reviewed, not exercised; no automated suite was run.

## Large-course editing path — 2026-11-08

- Text-entry handlers, including ProseMirror rich-text updates, now defer whole-project undo-history serialization until 900 ms after typing settles. Saves remain debounced as before, while each update writes the active editor model and compact project-list metadata.
- This removes the known synchronous full-course clone/JSON serialization from the text-entry hot path. The specification's 250+ block and hundreds-of-media responsiveness target still needs measurement in a representative browser profile; no performance claim is made from syntax or packaging checks alone.

## Block library reference route — 2026-11-08

- the specified layout maps to the registered `blocks` route, but the renderer referenced an undefined `blocksView()`. The same content picker also had no dedicated dialog renderer despite Add content actions opening it. Added both renderers, sharing the existing searchable block catalog and insert actions.
- The route uses the course-outline sidebar, reference heading/subtitle, 400 px search field, and ungrouped three-column card grid. The insertion dialog reuses the same card grid and remains searchable. This restores route and modal source paths; rendered pixel comparison and keyboard insertion remain unverified.
- App/style query versions and the service-worker shell advanced to app v658 / CSS v623 / cache v659. JavaScript syntax checks passed. The static bundle was rebuilt; no automated test suite was run.

## Add lesson modal recovery — 2026-11-08

- The outline plus button and Storyboard Add lesson controls both opened an `addLesson` state that had no explicit modal renderer. Added the missing dialog for title, module assignment, and blank/practice/assessment/scenario starter structure, matching the options consumed by the existing creation action.
- Modal-action source audit now shows explicit renderers for all literal `modal:*` actions. App query advanced to v659 and service-worker shell to v660. `node --check` passed for app.js and sw.js; static release ZIP was rebuilt. Rendered modal and lesson-creation interaction remain unverified; no automated suite was run.

## Modal renderer recovery — 2026-11-08

- Audited literal modal actions against `modalHTML()` and found Add module, Import guidance, and Getting started also had no render branch; those actions fell through to an undefined `sampleModals` lookup. Added explicit accessible dialogs using the existing module-creation fields/actions and concise offline import/getting-started guidance.
- The modal-action audit now resolves every literal action to a renderer. App query advanced to v660; service-worker cache to v661. JavaScript syntax checks passed and the static bundle was rebuilt. Dialog interaction and focus behavior remain unverified in a browser; no automated test suite was run.

## Modal dispatch follow-up — 2026-11-08

- Removed the unreachable generic modal fallback that referenced an undefined `sampleModals` variable; unknown modal states now render empty safely. The Getting started dialog’s Help action now closes the dialog before changing routes.
- Source audit confirms every literal `modal:*` action has an explicit renderer. App query is v662, service-worker cache v663; syntax checks passed and the static release ZIP was rebuilt. Rendered modal keyboard/focus behavior remains unverified; no automated tests were run.

## Undo boundary for deferred typing history — 2026-11-08

- Flushed the pending text snapshot before Undo/Redo checks and explicit history checkpoints. This preserves immediate Undo after typing while retaining deferred whole-course serialization during text entry.
- App query advanced to v663 and the service-worker shell to v664. Syntax checks passed; static bundle rebuilt. The undo interaction has not been exercised in a browser or test suite.

## Static release SBOM — 2026-11-08

- Added a maintained declaration inventory for the bundled accessibility/PDF/rich-text/OCR libraries, their named notices, and five offline dictionary packs. The static release packager validates each referenced file and license notice, then emits a CycloneDX 1.7 BOM as `bom.json` in the deployment ZIP and as a sibling `.cdx.json` file. Per-file SHA-256 values remain in the separate release manifest.
- Packaging confirmed 34 unique component references, valid JSON, identical embedded and sidecar BOMs, release-manifest presence, and ZIP checksum consistency. This is a declaration-based inventory; no vulnerability scan, CycloneDX schema validator, or full transitive license audit was run.

## Add lesson module context — 2026-11-08

- General Add lesson now defaults to the active lesson's module. Canceling a module-scoped Add lesson, including dismissal by Escape or route change, clears the temporary module choice so it cannot leak into the next general action.
- App query advanced to v664 and service-worker cache to v665. JavaScript syntax checks passed and the release bundle/SBOM were rebuilt. This source-level behavior has not been exercised in a browser.

## Block library visual alignment — 2026-11-08

- Compared the `?screen=blocks` route at 1512 × 1126 with the specified layout. The heading, subtitle, search control, three-column ordering of the 16 reference block types, and single-module course outline align with the reference. Callout and Information cards remain available in a collapsed “More block types” section so they do not shift the reference cards.
- The Matching card descriptor now reads “Keyboard-friendly matching.” A fresh headless Edge capture is saved as `an earlier visual check`; its initial save indicator reads “Saving…”, so the capture documents visual layout only and does not establish save completion or interaction behavior.
- App v668 / CSS v624 / service-worker cache v669 passed JavaScript syntax checks. Rebuilt the static release archive; its embedded manifest reports 266 source files, the root `index.html` and `bom.json` are present, and the BOM contains 34 components. ZIP SHA-256: `f14e7c92fc4c3545927c9a1fd1643d9f25e139011030a38b09141e98bca8a63d`. Search, insertion, and matched interaction behavior remain unverified.

## Route comparison pass — 2026-11-08

- Captured Home, Paper, Review, and Publish from the local static source at a 1512 px viewport and compared them with their specified layout. Home and Paper preserve the same main content hierarchy and approximate placement; Paper's lesson canvas is about 7 px left of the reference in the capture. Review and Publish retain their primary two-column hierarchy, while production review state and expanded static-hosting/export details differ from the illustrative reference content.
- Captures: `an earlier visual check`, `an earlier visual check`, `an earlier visual check`, and `an earlier visual check`. Fresh-profile captures may show transient local-save or spelling-scan status; those states were not treated as stable interaction evidence. No course content was edited.
- This comparison is limited to four desktop routes and the seeded course. Other route visual review, mobile viewport matrix, keyboard/screen-reader behavior, and runtime acceptance remain open.

## Paper mobile layout correction — 2026-11-08

- A normalized 390 × 844 CSS-pixel capture exposed a real overflow in Paper: the signal-path artwork retained desktop intrinsic widths, widening the lesson canvas and clipping content. The mobile diagram now uses three flexible device columns with compact arrows and artwork boxes sized to the scaled illustrations. The Paper canvas and introduction are constrained to the available mobile width, and the compact header allocates the available space to Preview, Review, and Publish.
- The normalized Edge capture (`an earlier visual check`) was taken using the Chrome DevTools device metrics override at 390 × 844, device scale factor 1. It shows the entire signal path and all three header actions. Earlier 390 px command-line captures were misleading: Edge had used a 492–504 CSS-pixel layout viewport; those captures were removed.
- Stylesheet is v626 and service-worker cache v671. Static package rebuilt at app v668 / CSS v626. This is a visual layout check at one viewport; keyboard operation and the remaining mobile route matrix still need review.

## Quiz mobile reference pass — 2026-11-08

- Captured the Quiz editor at 390 × 1652 CSS pixels with device scale factor 1. The editor and learner preview fit within the viewport; `document.documentElement.scrollWidth` is 390 px. Lesson navigation intentionally remains horizontally scrollable. The authoring card and live preview preserve the reference's stacked mobile hierarchy.
- Increased mobile header action labels from 9 px to 11 px while keeping Preview, Review, and Publish visible. Captures: `an earlier visual check` and refreshed `an earlier visual check`.
- App v668 / CSS v627 / service-worker cache v672 passed syntax checks and the release bundle was rebuilt. This is visual evidence at the supplied 390 px width, not keyboard or screen-reader validation.

## Studio and Flow mobile reference pass — 2026-11-08

- Normalized 390 px captures showed both routes remain within the viewport. Flow's SVG extends beyond the visible card but remains contained in the graph surface; the page's scroll width is 390 px, and the connections overview remains available below the graph.
- Studio's mobile reference has 128 px scene cards and a 225 px signal-path panel. The authoring route was shorter than the reference in both regions; mobile sizing now matches those landmarks while preserving the existing scene editing controls. Updated capture: `an earlier visual check`; Flow capture: `an earlier visual check`.
- App v668 / CSS v628 / service-worker cache v673 passed JavaScript syntax checks. Rebuilt and verified the static archive and checksum. Visual validation covers these two mobile routes; graph keyboard movement and screen-reader operation remain unverified.

## Review and Publish mobile reference pass — 2026-11-08

- Captured both routes at their reference dimensions using device scale factor 1: Review 390 × 1709 and Publish 390 × 1622. Both render with a 390 px document scroll width and no page-level horizontal overflow; the review navigation remains intentionally horizontally scrollable. The stacked main panel and publication summary follow the mobile hierarchy in the references, so this pass required no CSS changes.
- The reference Review image uses a four-finding practice sample; a fresh default project shows one open image-description finding. Publish reference uses SCORM 1.2 and a demo-only warning, while the current default selects standalone HTML5 and renders the production interoperability and unresolved-finding details. These are content/configuration differences rather than viewport layout failures.
- Captures: `an earlier visual check`, `an earlier visual check`. Current release remains app v668 / CSS v628 / service-worker cache v673. This visual pass does not validate export generation or LMS behavior.

## Interactive Video desktop route pass — 2026-11-08

- Captured `?screen=video` at 1512 × 950. The active default course contains no video block, so the route presents its explicit “No video block selected” empty state and a block-picker action. The reference image shows a selected placeholder video and a checkpoint, which is a different course state; the route does not inject a sample block while opening.
- Capture: `an earlier visual check`. This confirms the empty route render only; video selection, caption editing, and checkpoint interaction were not exercised. No CSS change was warranted from this state comparison.
- Static release remains app v668 / CSS v628 / cache v673. The archive manifest and checksum were rechecked after this visual pass.

## New course desktop route pass — 2026-11-08

- Captured `?screen=create` at 1512 × 950 and compared it with the specified layout. The heading, subtitle, three equal start options, and paired getting-started/next-steps panel match the reference structure and placement closely. No CSS change was warranted.
- Capture: `an earlier visual check`. This compares the route before opening the template chooser; template creation and import interaction were not exercised.

## Component catalog desktop reference pass — 2026-11-08

- Reordered the catalog so Authoring blocks follow the top Actions and controls / Feedback and disclosure pair, matching the supplied reference. The initial grid now shows the 16 reference block types; the two additional block types remain available in a collapsed More block types section after Keyboard and pointer equivalence. Kept an expanded disclosure sample among the lower state examples.
- Capture: an earlier visual check at 1512 × 1667. The authoring grid order and 16-card layout match the reference structure; the beginning of State examples appears at the bottom of the full-page capture. The route is a showcase and its sample controls were not interaction-tested.
- App v670 / CSS v628 / service-worker cache v675. JavaScript syntax checks passed and the static release archive was rebuilt with its checksum sidecar.

## Offline spelling compound support — 2026-11-08

- The Hunspell worker now reads COMPOUNDFLAG or COMPOUNDBEGIN/MIDDLE/END declarations and accepts dictionary compounds whose root entries carry the matching flags. COMPOUNDMIN and COMPOUNDWORDMAX are bounded to safe ranges; the worker caps candidate token length at 256 characters. Flag-based composition is deterministic and does not evaluate arbitrary rule expressions.
- COMPOUNDRULE expressions and other advanced Hunspell features remain unsupported. Updated spelling coverage wording and quality-report metadata to describe the supported subset.
- Worker/app URLs and service-worker shell cache advanced to worker v639, app v671, cache v676. `node --check` passed for the worker, app, and service worker. The static release bundle built successfully at 266 files (app v671 / CSS v628); ZIP SHA-256: `c57b786862e8701cb8da48d9b15aece1012723ea18d1dac56a35011a639103a3`. No automated test suite was run in this pass.

- Follow-up spelling coverage: dictionary roots now honor the Hunspell FORBIDDENWORD, NEEDAFFIX, and ONLYINCOMPOUND flags. Forbidden roots and their derived forms are excluded; NEEDAFFIX roots are only accepted after an enabled affix rule; ONLYINCOMPOUND roots are restricted to a multi-part compound match. Report wording and metadata describe the supported special flags, with COMPOUNDRULE patterns still called out as unsupported. App v672 / worker v639 / cache v677. `node --check` passed for app.js, spelling-worker.js, and sw.js; the static release bundle rebuilt successfully (266 files, CSS v628). ZIP SHA-256: `197910fdd008944b8250bcab8a9682f160002b88f95e73cc29b0ab652c2f0ba1`.

## Simple Hunspell compound-rule support — 2026-11-08

- The worker now parses flat COMPOUNDRULE flag sequences in UTF-8, long-flag, and numeric-flag modes. It supports required terms and ?, *, and + quantifiers, bounded to 500 rules, 128 terms and 256 characters per rule, the configured compound-word maximum, 256-character input tokens, and 100,000 matching states per checked token. Candidate components are limited to flagged dictionary roots; arbitrary regex evaluation is not used.
- Grouping, alternatives, generated affixed compound components, and other advanced Hunspell behavior remain unsupported and are reported as such. This covers the flat patterns present in the bundled English dictionaries while keeping the limitation visible for other dictionaries. `node --check` passed for the worker, app, and service worker; the static release bundle rebuilt successfully (266 files; app v673 / CSS v628 / cache v678). ZIP SHA-256: `057248824e8f6c4e7978ace204f5228d9404e2d0f3fe0a026e541eeb2fbdc1fc`.
- Versioned worker/app URLs and service-worker cache are worker v640, app v673, and cache v678.


## Question bank hierarchy against desktop reference — 2026-11-08

- Moved Learning objectives editing into the collapsed Assessment settings disclosure. The initial page now goes from saved question rows directly to the paired Assessment settings / Data integrity cards shown in the specified layout; objectives remain editable after opening Assessment settings. Updated the disclosure summary to advertise objective editing.
- Added spacing for the expanded objective editor. A live browser capture at 1264 × 713 shows the default question list followed directly by the paired Assessment settings / Data integrity cards, and the accessibility tree exposes Assessment settings as a collapsed disclosure. The target desktop visual review is 1512 × 950, so exact full-width spacing remains for a matched-viewport capture. App v674 / CSS v629 / service-worker cache v679; `node --check` passed for app.js and sw.js. Static release bundle rebuilt successfully (266 files); ZIP SHA-256: `e0b13bc4d2dbf5fb08bb739ed33cf2affaafabe43feb5d4cc8fd2c7e56b463c0`.

## cmi5 assessment outcome and completion ordering — 2026-11-08

- The cmi5 learner runtime now evaluates assessment completion across every question form in the AU rather than only forms visible on the current lesson page. It records passed/failed as soon as the full assessment set is resolved, then records completed when the selected completion policy's required material has been visited. A failed scored assessment can no longer suppress its required failed statement; CompletedAndPassed remains unsatisfied at the LMS because no passed statement is emitted.
- This follows the AICC cmi5 AU statement obligations for completed and passed / failed; target LMS interoperability still requires platform validation. App v675 / CSS v629 / service-worker cache v680. `node --check` passed for app.js and sw.js; the static release bundle rebuilt successfully (266 files). ZIP SHA-256: `dd59653e9de51e87a965c5f13f4664b637e70048966145a09b6ffee54f98c419`.


## UAT-03 structural history checkpoints — 2026-11-08

- Block move, duplicate, and delete actions now establish an explicit history checkpoint before changing lesson order. Rapid structural actions no longer depend on the autosave history timer to create a separate undo state; deleted content remains in the prior snapshot for Undo.
- App v676 / CSS v629 / service-worker cache v681. `node --check` passed for app.js and sw.js. The static release archive rebuilt successfully with 266 files; ZIP SHA-256: 4c215754a390a3ba34683b2ffbf981703e44fbfd41d356665cb90d4f6642272e. The browser interaction and Undo restoration were not exercised in this pass, and no test suite was run.

## Question editor preview isolation — 2026-11-08

- The inline learner preview on the Question editor now keeps choices, attempts, scoring, completion, and feedback in temporary state separate from the learner runtime. Submitting a preview answer no longer persists learner progress or records learning events, and editing question fields clears only the editor preview. Opening or resetting a different course clears the temporary preview state.
- Compared the change with the specified layout and the UI specification’s split-preview behavior. The visible two-column reference layout was left unchanged. App v677 / CSS v629 / service-worker cache v682. `node --check` passed for app.js and sw.js; the static release bundle rebuilt successfully with 266 files; ZIP SHA-256: 03cbc4c67c91348fa701a9da3fd38ac81714e10c272b43221ceaa12ee8628842. UI interaction and browser-storage isolation were source-reviewed, not exercised in a browser; no test suite was run.

## Studio test sandbox isolation — 2026-11-08

- Starting a Studio test now enters Preview through the route transition without invoking course persistence. The Studio test does not add learner lesson-visit events, and the test view hides the learner score and learner event inspector so the isolated test trace stays separate. Exiting through Return to Studio uses normal route handling and clears temporary test state.
- App v680 / CSS v629 / service-worker cache v685. `node --check` passed for app.js and sw.js. The static release archive rebuilt successfully with 266 files; ZIP SHA-256: 145ce6144b29cf22b129a0c6519d0cc3054512cb3b3430ffa02a074c757c0989. This was source-reviewed; Studio test interaction and saved-project immutability were not exercised in a browser, and no test suite was run.

## DOCX footnote section mapping — 2026-11-08

- Imported Word footnotes and endnotes are grouped with the course section containing their numbered references instead of being appended to the final section. Reference keys are matched against bracketed numeric note labels; references in a section heading are assigned to the newly opened section. Unreferenced notes remain available in a labeled block at the end, and import warnings identify them for author review. Notes render as labeled blocks rather than inline footnotes.
- App v683 / CSS v629 / service-worker cache v688. `node --check` passed for app.js and sw.js. The static release archive rebuilt successfully with 266 files; ZIP SHA-256: 2ee69a72d5ad7f760894285ea68cf5447cc353e95fce6cfea5a34324c7c8dab4. Source-reviewed only: no DOCX fixture was imported and no test suite was run.
## Local review notes — 2026-11-08

- Replaced the Collaboration route's unavailable-service-only state with private local comments attached to a selected lesson. Notes support open/resolved state, reopen, delete, and return-to-lesson actions. Comment input is limited to 2,000 characters and rendered as escaped plain text; a 500-note project cap bounds local storage growth. The list covers course notes and identifies each lesson. The privacy panel says notes are project metadata included in `.lessonglyph` backups, are not synced, and that invitations and shared comments still require a collaboration service.
- Compared the route structure with the specified layout; retained its comments/access-and-privacy two-column layout and added working local note controls. App v686 / CSS v630 / service-worker cache v691. `node --check` passed for app.js and sw.js. Static archive rebuilt with 266 files; ZIP SHA-256: `b916a72ec0053c8dd6299fb5c90a6d6282cb7849a0f9a16cd211a63a75aa9021`. Browser interaction, persistence across reload, and screen-reader behavior remain unverified because browser automation could not bind to the existing local tab.
## Collaboration responsive layout — 2026-11-08

- The live `?screen=collab` preview at 668 CSS px showed that its comments and privacy cards stayed side by side and became too narrow. Added a route-scoped responsive rule to stack these cards below 840 px. A refreshed live capture confirms the notes form now spans the available content width and remains readable; the privacy card follows below it. The reference desktop two-column layout remains in place above the breakpoint.
- App v687 / CSS v631 / service-worker cache v692. JavaScript syntax checks passed and the static archive rebuilt with 266 files. ZIP SHA-256: `75694462672b9dd9096c8b312ccb3108e4f98a2cba6eb9f21f993ab5bfd57fc4`. This was a visual layout check; comment actions and narrow-phone width were not exercised.

## Asset Library responsive route check — 2026-11-08

- Opened `?screen=assets` in the live local app at the available 683 × 714 viewport. The default local project has zero embedded media, so the empty state, filter controls, search, and both Add media entry points are visible instead of the seeded three-card reference content. At this width the title and description wrap cleanly, search and filters occupy the available content width, and no card grid overflows. This confirms the empty-state composition only; populated asset-card layout and upload behavior were not exercised.
- The empty state explains that assets attach through block/scenario editors and are stored in project backups/standalone exports. No CSS change was warranted for this empty state. The supplied visual review uses populated project content, so an exact content-state comparison remains open.

## Settings responsive layout — 2026-11-08

- At 668 CSS px, the Course details and Local project management cards were both squeezed into the narrow content column; the backup button clipped and the page gained horizontal overflow. Added a Settings-specific stacking rule at 840 px. The refreshed live page now shows a single full-width Course details card with readable language/spelling controls and no horizontal scrollbar; Local project management follows below it. The desktop two-column composition is retained.
- App v688 / CSS v632 / service-worker cache v693. `node --check` passed for app.js and sw.js; the static release rebuilt with 266 files. ZIP SHA-256: `c4f7c56d830c0b1c975db6df08105200fa7bc4ce276fd4888844440eb1ef4373`. Visual check only; settings changes, dictionary management, backup, and restore interactions remain unverified.

## Action dispatcher initialization regression — 2026-11-09

- Live preview device controls initially failed with `ReferenceError: Cannot access 'type' before initialization`. The three local review-note action branches had been inserted before `act()` declared `type` and `arg`, which broke all routed `data-action` clicks. Moved those branches after the dispatcher declaration. Reloaded the app and confirmed Mobile applies the `mobile` class and constrains the learner frame to 430 px at a 683 px viewport; Tablet applies its class; Desktop restores the default frame. No new console errors appeared after reloading app v689; the four captured errors were from v688 only.
- App v689 / CSS v632 / service-worker cache v694. `node --check` passed for app.js and sw.js, and the static archive rebuilt with 266 files. ZIP SHA-256: `e4986ed1494bdefab4001500fe1d7fec19d559bc556a89d473a2b3e4c5663bf8`. Local review-note create/resolve/delete persistence was subsequently verified in an isolated browser origin; see the runtime verification milestone below.

## Review and Publish tablet-width check — 2026-11-09

- Inspected `?screen=review` and `?screen=publish` in the live local app at 683 × 714. Review shows its category filters, finding card, and publication summary in a readable single-column flow. Publish keeps package format, compatibility, quality acknowledgment, and summary in the main column without horizontal overflow; the selected cmi5 target's launch/CSP/CORS requirements remain explicit. The Publish route reported no console errors. The sample project has one accessibility finding and cmi5 selected, which differs from the illustrative reference state.
- No layout changes were needed at this viewport. This pass does not validate export creation, LMS interoperability, keyboard paths, or screen-reader behavior. Release remains app v689 / CSS v632 / cache v694, 266 static files; ZIP SHA-256: `e4986ed1494bdefab4001500fe1d7fec19d559bc556a89d473a2b3e4c5663bf8`.

## Local review note runtime verification — 2026-11-09

- Used a separate `127.0.0.1` origin to keep the existing `localhost` course untouched. Added a temporary note to the isolated seeded course, confirmed it rendered as Open, reloaded and confirmed it remained, resolved it and confirmed the status changed to Resolved, then deleted it and confirmed the empty state returned. The temporary note was removed; no test suite was run.
- This exercises local create, IndexedDB-backed persistence across reload, resolve, and delete through the live UI. The Open lesson action also succeeded in a follow-up isolated-origin interaction, selecting Troubleshooting scenario in Paper; the temporary note was deleted afterward. `.lessonglyph` backup round trip for notes remains unverified. Static source is still app v689 / CSS v632 / cache v694 with the existing release archive (SHA-256 `e4986ed1494bdefab4001500fe1d7fec19d559bc556a89d473a2b3e4c5663bf8`).

## Local review note archive coverage — 2026-11-09

- Source inspection confirms src/archive.js deep-copies the full project before packaging and serializes that copy to project.json; the restore parser reads that JSON as the project object. Since metadata.localReviewComments is part of the project object, the archive path preserves it in source. This is code-path evidence only, not a verified downloaded .lessonglyph export and restore.
- The isolated browser check confirmed the note persisted locally. The browser save picker stalled the automated download attempt, so archive round-trip remains unverified. The static release ZIP checksum remains 4986ed1494bdefab4001500fe1d7fec19d559bc556a89d473a2b3e4c5663bf8 (matching its sidecar).

## Collaboration lesson filter alignment — 2026-11-09

- The reference shows comments scoped to the current lesson. The local note list previously displayed comments from all lessons while the lesson selector only controlled the destination for new notes. It now filters by the selected lesson, and changing the selector updates the current lesson and rerenders the list; the heading and empty state match the reference's lesson-scoped framing while explicitly retaining the private/local disclosure.
- On the isolated 127.0.0.1 origin, a note attached to Troubleshooting scenario disappeared when Welcome was selected and reappeared when Troubleshooting scenario was selected. The temporary note was deleted afterward. The existing localhost course was not edited.
- App v690 / CSS v632 / service-worker cache v695. The static release bundle rebuilt with 266 files; SHA-256 is 8f54631e0ce6a1ed76fc76d6d15fce838f7fc03dd19c2c70db5e32acedfd3bd8, matching the sidecar. This does not add shared invitations or remote collaboration.

## Review desktop visual review — 2026-11-09

- Compared the live Review route with the specified layout using a 1512 × 950 CSS viewport. The live grid measures 1,145 px with a 771 px findings column and a 356 px publishing summary, matching the reference's two-column composition and alignment; document width equals viewport width. No horizontal overflow or console errors were present.
- The live course currently has one accessibility finding and no writing findings, while the reference uses a demo course with four findings. This is course-state content, not a layout mismatch; no application changes were needed.
## Hunspell compound grammar compatibility — 2026-11-09

- Review of the bundled `en_US.aff` / `en_GB.aff` patterns and upstream Hunspell syntax showed that parentheses delimit long or numeric flag tokens; they are not regex groups, and `|` is not an alternation operator. Replaced the earlier custom regex interpretation to avoid treating valid flags as syntax.
- The worker now parses UTF-8 flag sequences and parenthesized long/numeric flags, with standard Hunspell `?` / `*` postfix behavior. `+` remains a flag character. Parsing is bounded to 128 flag terms, 256 source characters, and 512 generated states; matching remains bounded to 100,000 states per word and the configured compound part limits. Regex groups and alternation remain unsupported.
- The final app points to worker v642 with service-worker cache v697. `node --check` passed for the worker and app. A fresh isolated Review route completed its built-in offline spelling scan with no console errors. This verifies worker startup, not grouped behavior against a dedicated fixture.
- Static release rebuilt with 266 files. ZIP SHA-256 `3409541fef9751a543a2671d61f90b0810b9f4dd9989d1d35daa7e7b7aa689f6` matches its sidecar.
## Paper outline title update — 2026-11-09

- The Paper title field blur handler was updating the first sidebar span, which is the lesson icon; selecting a lesson after focusing its title replaced the icon with a duplicate title. The handler now updates the non-icon label span only.
- In a fresh isolated 127.0.0.1 app tab, selected Follow the signal, reloaded app v691, then selected Knowledge check to trigger title-field blur. The active outline row retained its SVG icon and one visible title; no console errors appeared. No lesson title or course content was changed.
- App v691 / CSS v632 / service-worker cache v698. ZIP SHA-256 29a3f4144bbc9dc33312d1af30aabcf4ed60c536d9c6854da78330e3b4c9baf8 matches the release sidecar.

## Studio scene action buttons — 2026-11-09

- Comparing the Studio route with the specified layout showed that its three scene action controls rendered as unoutlined ghost buttons, while the reference shows outlined controls. Added a scoped rule in `src/styles.css` to give only `.studio-scene-actions` buttons the outlined treatment.
- Reloaded the isolated `127.0.0.1:8794/?screen=studio` route. All three controls now compute to a solid 1px outline, and the visual review matches the reference treatment. No lesson or scenario content changed.
- Static release rebuilt: 266 files, app v691 / CSS v633 / service-worker cache v699. ZIP SHA-256 `e15c9ad69a05497b324c749f9e1aede5e015220751e248611c5b3f08b1e049b2`; the `.sha256` sidecar contains the same checksum.

## Reference screen comparison sweep — 2026-11-09

- Compared the current isolated build with the specified Home, Create, Paper, Studio, Review, and Preview layouts. At the target viewport sizes, the shared header, editorial type, neutral canvas, action hierarchy, course cards, outline strip, stage, and learner paper composition remain aligned with the references.
- Review displays live course state (one open diagram description finding and Standalone HTML5) while the reference shows seeded sample findings and SCORM 1.2. The additional Content / assessment filter, tablet preview control, and course progress inspector are implemented capability additions; none indicated a structural layout regression in the comparison.
- The Studio scene action buttons now render with the outlined treatment visible in the supplied desktop and mobile references (see the Studio scene action buttons milestone above). No lesson content was changed during this comparison.

## Canadian English offline dictionary — 2026-11-09

- Added the official ESDB/SCOWL en-CA Hunspell pack (release 2026.02.25) without modifying its `.dic`, `.aff`, or upstream attribution README. Its file SHA-256 values match the hashes from the official release asset: ZIP `29fe0050408c35614f22bea84338b4256962c89f5ef25dac5038325bcb86f424`, dictionary `0f0c1251da839f68a894fc26e5cb20e689932e19c27ae7067f35d21362c910a6`, affixes `aea72d514c3cddf174c4a5370472ea71ad996ff85e275e98bc70b6e173e2f8ec`.
- Locale loading now maps exact `en-CA` text to the Canadian pack. The app does not map other English regions to Canadian English; generic `en` still uses en-US. Added the pack and attribution to the offline service-worker shell, dictionary inventory/checksums, SBOM source inventory, and static-hosting documentation. App v692 / CSS v633 / service-worker cache v700.
- Static package verified after this milestone: 269 files, 21,041,355 source bytes, app v692 / CSS v633 / cache v700, 35 SBOM components. ZIP SHA-256 `aed5e66234f4ccffbc1ce34b66f24be35126cec42d28cdd56a6def7955958e34` matches its sidecar. The source-checksum entries match the added dictionary, affix, and README files.

## Australian English offline dictionary — 2026-11-09

- Added the official ESDB/SCOWL en-AU Hunspell pack from release 2026.02.25, including the unchanged `.dic`, `.aff`, and upstream README with SCOWL, Ispell, and Benjamin Titze notices. Exact `en-AU` text loads this dictionary; other regional English tags are not remapped to it. Updated the offline shell, source checksums, SBOM inventory, and locale coverage documentation.
- `node --check src/app.js` passed. The static release builder validated the shell and inventory: 272 files, 21,563,660 source bytes, app v693 / CSS v633 / cache v701, 36 SBOM components. ZIP SHA-256 `be81de701184c97f7c610bbab702a81d49389e16db0296c229589df64fc306d6` matches the sidecar. Source checksum entries match both new locale packs and attribution files.

## Spanish (Argentina) Hunspell locale

- Added LibreOffice `es_AR.dic` / `.aff` as an exact `es-AR` offline dictionary, with upstream attribution, selected LGPL-3.0-or-later license evidence, SHA-256 entries, SBOM component, settings picker option, and static shell caching. `README-es-AR.txt` retains the shared upstream attribution with its locale/snapshot placeholders filled by LessonGlyph.
- Static release generated: `dist/lessonglyph-static.zip`, SHA-256 `0fee3770186623d0fe12f586da1a6781dcf7f688eb9539a3462309c9634c49a2`; app v694 / CSS v633 / service-worker cache v702; 275 files, 22,446,841 source bytes, 37 SBOM components. Archive SHA sidecar matches.
- JavaScript syntax and static release packaging passed. All bundled dictionary hashes match `src/dictionaries/SHA256SUMS.txt`; es-AR appears in the packaged SBOM.

## Writing quality route reference review — 2026-11-09

- Compared the current `?screen=spelling` route with the specified layout. The page keeps the same Review sidebar, writing heading, main content column, and prepublication summary hierarchy. The current product adds offline spelling coverage, installed dictionaries, and project/personal term controls above the findings queue, so the reference's sample misspelling card is lower on the page rather than visible in the initial viewport.
- The live starter course currently has no writing findings and one accessibility finding, while the sample review fixture uses four seeded findings and SCORM 1.2. The bundled en-US dictionary loaded after its background initialization and the scan completed locally. No course data was changed during this read-only comparison; no layout change was warranted.

## Regional language picker coverage — 2026-11-09

- Project settings now suggest English (Canada) `en-CA` and English (Australia) `en-AU`, alongside the existing `es-AR`, `es-ES`, and `es-MX` locales. The offline dictionary coverage summary lists both English regional packs.
- App v695 / CSS v633 / service-worker cache v703. `node --check` passed for `src/app.js` and `src/sw.js`. Static release rebuilt with 275 files and 37 SBOM components; ZIP SHA-256 `d3be01fb801a65fb8e50eff4e3e629a4547012591dfcc3bec816fb835e393048` matches its sidecar. Packaged index/app/service-worker references and locale labels verified.

## Form and button boundary contrast — 2026-11-09

- Added five WCAG 1.4.11 checks per theme for control boundaries on surface, canvas, selected, positive-status, and warning-status backgrounds. The shared control boundary is now `#77857b` (at least 3.38:1 across the checked light backgrounds); card dividers keep their original lighter token to preserve the reference's surface hierarchy.
- The live Theme route reports 81 passing checks across the three built-in themes (27 each). The reference preset/preview layout remains intact; the darker border is limited to controls. App v696 / CSS v634 / service-worker cache v704. JavaScript syntax checks and static release packaging passed; 275 files, 37 SBOM components, ZIP SHA-256 `3793919837c7ff0463f7f95523537f7adb1ca3e49c76ad49400b369972b53f60`.
- This improves control-boundary coverage. Manual review across every component state and rendered learner theme remains outstanding; the audit does not certify WCAG conformance.

## Accessibility scans for disclosure states — 2026-11-09

- Generated-lesson and authoring-route axe scans now include a collapsed and an expanded native-disclosure pass at desktop and mobile widths. Reports label viewport/state combinations; incomplete checks keep their affected lesson/screen, state, node count, and target examples. Learner scan schema advanced to `responsive-v2`; authoring scan schema advanced to `responsive-v3`. Older scans remain identifiable and are prompted for a rerun before current publication.
- App v697 / CSS v634 / service-worker cache v705. JavaScript syntax checks passed. Static release rebuilt with 275 files and 37 SBOM components; ZIP SHA-256 `c199b424d108f256028829ee7031e461d8cb65d638f54c0167d852f85b1f13a5`.
- This adds native disclosure states to automated coverage. Focus/hover, interactive widget transitions, browser/assistive-technology behavior, and complete manual state review remain outstanding; the scan does not certify conformance.


## Transactional import apply — 2026-11-09

- Import now drains pending autosaves, stores the recovery snapshot, then writes the validated candidate course to local storage before replacing the active in-memory course. If that write fails, the original course and selected import review stay open; a dedicated alert explains that the before-import version snapshot was saved and offers return-to-import and backup actions. Failure to save the recovery snapshot remains a separate pre-apply state.
- App v699 / CSS v634 / service-worker cache v707. `node --check` passed for app.js and sw.js. Source review only; no test suite or browser storage-failure simulation was run.


## Asset metadata review — 2026-11-09

- Media cards now expand to show each block that uses the asset, missing or present alt text/decorative status, captions, transcript, attribution, source, and license fields, and a direct edit action for each use. This brings the metadata review into the reference Media library while keeping the cards and metadata details collapsed by default.
- App v700 / CSS v635 / service-worker cache v708. `node --check` passed for app.js and sw.js. Source review only; no browser interaction or assistive-technology validation was run.


## Asset intrinsic media details — 2026-11-09

- Asset cards now show intrinsic image pixel dimensions after the preview loads and measured video duration when the browser has reported it. These details reuse the media already loaded by the library and do not alter course content.
- App v701 / CSS v635 / service-worker cache v709. `node --check` passed for app.js and sw.js. Source review only; no browser media fixture or visual regression was run.


## Video checkpoint list ordering — 2026-11-09

- Editing a timestamp now reorders the keyboard-operable checkpoint list immediately by the saved timestamp while preserving focus in the active field. Marker labels and the empty-player time readout continue to update from the same project value.
- App v702 / CSS v635 / service-worker cache v710. `node --check` passed for app.js and sw.js. Source review only; no video fixture interaction or browser accessibility check was run.


## Audio duration metadata — 2026-11-09

- Audio assets now receive a local metadata-only duration probe when attached, imported, added to the library, or viewed in the asset library. Measured duration is stored on the asset and displayed beside audio/video file size; unsupported or unreadable durations are labeled unavailable. No playback is started.
- App v703 / CSS v635 / service-worker cache v711. `node --check` passed for app.js and sw.js. Source review only; no real audio fixture/browser playback validation was run.


## Persisted media duration validation — 2026-11-09

- Audio/video `durationSeconds` now survives the existing asset clone, IndexedDB, OPFS, and archive flows and is validated as a finite positive number on audio or video assets. Non-media assets cannot carry duration metadata. Project model query advanced to v643; service-worker cache is v712. JavaScript syntax checks passed; no archive fixture suite was run.


## Video editor lesson context — 2026-11-09

- When the Video route resolves a selected or first available video block, the course outline's active lesson now follows the lesson that owns that block. This keeps navigation context aligned with the editor and reference visual review; the explicit no-video empty state remains unchanged.
- App v704 / CSS v635 / project model v643 / service-worker cache v713. `node --check` passed for app.js and sw.js. Source review only; no multi-lesson video browser interaction was run.


## Media duration probe ownership — 2026-11-09

- Audio/video metadata callbacks now update a library card only while the exact project and asset object they probed remain current. A delayed callback from a closed course cannot overwrite a same-ID asset label in the newly opened course.
- App v705 / CSS v635 / project model v643 / service-worker cache v714. `node --check` passed for app.js and sw.js. Source review only; no course-switch browser timing scenario was run.


## Persistent image dimensions — 2026-11-09

- The asset library now stores intrinsic image width and height after the embedded preview loads, and shows saved dimensions immediately on later visits. Project validation accepts dimensions only on images and enforces positive integers up to 8,000 pixels per side and 40 megapixels total. Existing clone/archive paths preserve these fields.
- App v706 / CSS v635 / project model v644 / service-worker cache v715. `node --check` passed for app.js, project-model.js, and sw.js. Source review only; no image fixture save/restore round trip was run.


## Publish progress, cancellation, and cmi5 launch path — 2026-11-09

- Publishing now opens a labeled progress dialog, reports ZIP-entry/checksum phases, and allows cancellation while chunked ZIP encoding and checksum work yield to the browser. The publication audit save is a non-cancelable final phase so a canceled export does not leave an audit record for a missing download.
- Corrected standards ZIP validation to require `au/index.html` for cmi5 packages and `index.html` for SCORM packages. Previously the generic root-path gate rejected the spec-compliant cmi5 AU archive before its schema validator could run.
- App v707 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v716. `node --check` passed for app.js, zip.js, and sw.js. Source review only; no generated SCORM/cmi5 package or cancel interaction was exercised. Learner-document assembly remains synchronous before chunked ZIP processing starts.

## Cooperative learner-document export — 2026-11-09

- Package generation now renders lesson markup one lesson at a time and yields between lessons, updating progress and allowing cancellation before the final document template is composed. Preview, accessibility inspection, and package-size estimation retain the synchronous builder path.
- App v708 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v717. Syntax checks and static archive rebuild are recorded in the current milestone status. No browser export/cancel interaction was exercised; final document template composition remains one synchronous operation.


## Cooperative learner-document export — 2026-11-09 (continued)

- Export builders now render each lesson cooperatively with a browser yield and cancellation check between lessons. The document template is composed after lesson rendering; Preview, accessibility inspection, and size estimation retain the synchronous builder path.
- App v708 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v717; the service worker now points at app.js?v=708. Syntax checks passed for app.js, zip.js, and sw.js. Source review only; no browser export or cancellation interaction was exercised.


## Cooperative learner block rendering — 2026-11-09

- Package generation now yields every eight rendered blocks in addition to lesson boundaries, reports block progress, and checks cancellation for each block. This allows the browser to process a cancel action during unusually block-dense lessons. Preview, accessibility scans, and package-size estimates still use the synchronous renderer.
- App v709 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v718. Syntax and release packaging results recorded below. No browser export/cancellation interaction was exercised; one exceptionally expensive block renderer and final document template composition remain synchronous.


- Verification: `node --check` passed for app.js, zip.js, and sw.js. `scripts/build-static-release.ps1 -Force` created a 275-file archive with 37 SBOM components; SHA-256 `a32d6dacf2c61eb5eb086e7a4fc00ddfa41fb763cd405a8ec6f77786479d8b52`. No browser export/cancel test was run.

## Time-sliced learner export rendering — 2026-11-09

- Replaced the fixed eight-block export batches with time-sliced rendering: the publisher yields after a render slice reaches roughly 8 ms, with a yield at each lesson boundary and cancellation checks before each block. Progress stays tied to completed blocks. This adapts to block cost and gives the cancel action regular opportunities to run on dense lessons.
- App v710 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v719. JavaScript syntax checks and static release rebuild are recorded below. No browser interaction was run; a single expensive block and final document composition remain synchronous.
- Verification: `node --check` passed for app.js, zip.js, and sw.js. `scripts/build-static-release.ps1 -Force` created a 275-file archive with 37 SBOM components; SHA-256 `3d2cb1fcfa1a8bfb9c4c998820bc8174a9848e4c2551de5039855030a929de42`. No browser export/cancel interaction was run.

## Browser-local keyboard shortcut customization — 2026-11-09

- Project settings now allow capturing and resetting the command palette, undo, and redo shortcuts. Choices persist in browser-local settings, conflicts are rejected, and only modifier plus a letter/number is accepted. These commands do not run while a text field or rich text editor has focus; the Help reference reflects the current bindings. Plain typing and browser shortcuts are left available.
- App v714 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v723. Syntax and release package results follow. No keyboard interaction was browser-tested.
- Capture now leaves reserved browser chords unhandled so the browser can perform its normal action; the app rejects them without saving a binding. The safe-binding list includes common navigation, tab, history, print, and developer-tool chords.
- Final release verification: `node --check` passed for app.js and sw.js. The 275-file static archive contains 37 SBOM components; SHA-256 `a95d08da47fac5497b6a7200b92d196d9557b67d1b16e18c29eddf082a1fdcd9`. No browser shortcut interaction was run.

## Localized primary-language selector — 2026-11-09

- Matched the Settings reference’s localized language dropdown for the built-in locales, while preserving custom BCP 47 tags through an explicit “Other language…” option and text field. Selecting a preset saves the course language immediately; choosing custom reveals and focuses the tag input, clearing a prior preset so it cannot be retained accidentally.
- App v716 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v725. `node --check` passed for app.js and sw.js. Static release rebuild created 275 files and 37 SBOM components; SHA-256 `ad9d69c97c9b1d1bbf81aa52a9d0cdf5c4234cb4a60a8471a42f6baa3635646f`. No browser interaction was exercised.
- Live route review: opened `?screen=settings` from the current `src/` server. The accessibility tree exposes the localized primary-language selector and all built-in/custom options. The reference has a separate spelling-dictionary dropdown; this build selects dictionaries automatically by locale and exposes language-pack management, so no independent dictionary picker was added. Selecting preset/custom options was not exercised.

## Reference sweep: Home and Publish — 2026-11-09

- Compared the specified layout with the stored Home capture: the editorial heading, three action cards, recent-work row, content width, and generous spacing align closely. The copy differs to reflect the working local-first product rather than the reference’s demo disclaimer.
- Compared the specified layout with the stored Publish capture: sidebar, two-column form/summary composition, field hierarchy, warning treatment, and action placement follow the reference. The current build exposes additional target compatibility, package size, license inventory, reporting, and WCAG acknowledgment details required by the implementation spec; these expand the page vertically and use current course state, so the sample SCORM selection and counts differ from the reference. No layout change was indicated by this comparison.

## Custom language save refresh — 2026-11-09

- Saving a custom BCP 47 tag now rerenders Settings so locale-dependent spelling status and selector state refresh immediately. Focus returns to the custom input or the matching preset control when the entered tag is one of the built-in locales.
- App v717 / ZIP writer v575 / CSS v635 / project model v644 / service-worker cache v726. `node --check` passed for app.js and sw.js. Static release rebuild created 275 files and 37 SBOM components; SHA-256 `01eb42f18fbcc4de94d2408c80ddd58422524da29757dc5be4981ec5d95ddb47`. No browser interaction was run.
- Follow-up source review: the `video` course template includes a local-video placeholder and a checkpoint, while the default reference starter contains no video block. The editor’s empty state is therefore intentional for that course state; opening the route should not silently insert sample instructional content. No code change was needed.

## Paper editor visual review — 2026-11-09

- Compared the specified layout with the stored desktop capture. The course outline, breadcrumb/action row, centered paper, editorial heading, lead text, diagram, selected question card, and add-content affordance retain the reference hierarchy and neutral styling. The capture includes the newer module grouping and contextual block controls; these are consistent with the expanded course model. No actionable spacing or hierarchy defect was evident in these stored images.

## Static release CI — 2026-11-09

- Added `.github/workflows/static-release.yml` for manual dispatch and published GitHub releases. It runs the existing static release packager on Windows, stores the ZIP/checksum/SBOM as a 30-day CI artifact, and attaches those same assets to a published release.
- The workflow uses pinned action commit SHAs, read-only contents permissions by default, and release upload permissions only at the job level. It does not create releases or run vulnerability, browser, accessibility, or LMS conformance scans.
- Reviewed the workflow and `docs/STATIC_HOSTING.md` source. No GitHub-hosted execution was available in this workspace; the packaging script itself was not rerun because this milestone changes only CI and documentation.

## Current static release package — 2026-11-09

- Rebuilt `dist/lessonglyph-static.zip` from the current `src/` tree with the release script: 275 source files, app v717 / CSS v635, 37 CycloneDX components. SHA-256: `cd7f645b1d354423fa4aeab77c7f33f9115190064c574495cf96bf90e552ff37`.
- Inspected the resulting archive: 277 total entries including the embedded release manifest and BOM; `index.html` and `sw.js` are at the root, and no nested `src/` directory is present. The `.sha256` sidecar matches the ZIP hash. This checks the static package layout; no hosted CI run or browser offline-deployment interaction was performed.

## Cross-platform package build CI — 2026-11-09

- Expanded `.github/workflows/static-release.yml` to build and validate the static package on Windows and Ubuntu for pushes, pull requests, published releases, and manual dispatch. Release/manual runs retain the existing Windows bundle artifact behavior; only published releases receive uploaded assets.
- Updated `docs/STATIC_HOSTING.md` to match the event and artifact behavior and state the current CI boundary. The build script checks versions, service-worker shell files, and declared SBOM inventory; this workflow does not run the existing Node test file or lint/typecheck commands.
- Source-reviewed the workflow and cross-platform PowerShell path/output usage. No GitHub Actions run was available from the workspace, so Ubuntu execution remains unverified.

## Hunspell compound repetition — 2026-11-09

- Enabled the standard `+` one-or-more quantifier in the Hunspell `COMPOUNDRULE` parser. The finite-state matcher already handles the repeat semantics, but the parser previously admitted only `?` and `*`; the README now documents all three.
- Bumped the spelling worker asset to v643 and service-worker cache to v727. Static release packaging completed with 275 source files, 37 declared SBOM components, app v717 / CSS v635. SHA-256: `35aaad2aed65e85cd90ae99c5235033ec36f5d5716f9e913a84d58529ea74df6`.
- Source-reviewed quantifier parsing and cache references; no tests or runtime dictionary interaction were run.

## JavaScript syntax gate in cross-platform CI — 2026-11-09

- Added a Windows/Ubuntu CI step that runs `node --check` on first-party JavaScript under `src/`, excluding vendored code, before building the static package. Updated the hosting guide and README to reflect this gate.
- No test suite was added or run. The workflow itself has not yet executed on GitHub Actions; Node availability and PowerShell execution will be confirmed by its first hosted run.

## Grouped Hunspell compound rules — 2026-11-09

- Extended character/UTF-8 `COMPOUNDRULE` parsing to bounded sequence, nested-group, and alternative ASTs with `?`, `*`, and `+` repetition. Parsing caps source length at 256 characters, groups at 16 levels, flags at 128, AST nodes at 256, and generated matcher states at 512. Numeric and long flag parsing remains parenthesized and unchanged.
- Updated the remaining-morphology notes in README and static-hosting guidance. Bumped the worker asset to v644 and shell cache to v728. Static package build created 275 source files and 37 declared SBOM components; SHA-256: `d3b18a15006f2e60a80832908a7e1683da5c3be1a85fd1bb278c6c280af876e1`.
- Reviewed parser bounds and worker/cache references; no dictionary runtime interaction or tests were run.

## Repository governance guidance — 2026-11-09

- Added engineering standards, a security checklist for static/local-first changes, a reusable ADR template, and a third-party license policy. The policy records that LessonGlyph's own source license is not yet assigned instead of selecting one without project-owner direction.
- Linked the guidance from `README.md` and `README_for_Coding_Agent.md`. No static source files changed, so the release bundle did not need rebuilding.

## Video reference state comparison — 2026-11-09

- Compared the specified layout. Both show the `Follow the signal` lesson, but Paper contains the signal diagram, quiz, and tip without a video block, while Video shows a later editing state with a video placeholder and checkpoints.
- The references therefore represent different editing states of the course. A fresh starter should keep the Video workspace empty until an author adds a video block; the interactive-video template supplies an editable placeholder/checkpoint example. No starter-data change was made.

## Interactive-video template fidelity — 2026-11-09

- Updated only the Interactive video lesson template with the reference's `Classroom signal basics` placeholder content and three chronological markers: Intro at 00:00, the signal-routing question at 00:42, and a recap at 01:26. The video editor now selects the first question checkpoint by default when no checkpoint from the current block is selected, matching the reference's 00:42 editing state.
- The clean Classroom Technology Basics starter remains unchanged. App v718 / CSS v635 / service-worker cache v729; static packaging created 275 source files and 37 declared SBOM components. SHA-256: `d466c8a4cd045a01aab23b613b0d481451e16de1e2dbee3eb7134785eb235277`.
- Source review and packaging only; template creation and checkpoint selection were not exercised in the browser.

## Package-progress dialog focus target — 2026-11-09

- Added `tabindex="-1"` to the package-generation progress dialog container so the shared render focus and modal Tab trap can target it. Source review found it was the only modal dialog container without a programmatic focus target.
- App v719 / CSS v635 / service-worker cache v730. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `05ec89c92c11e0293edd5ff1ba4759ceea5041576d3da5e8048919961d76cbf6`.
- Source review and packaging only; keyboard behavior during generation was not exercised.

## Package-generation return focus — 2026-11-09

- The progress dialog now records the invoking action and restores focus to its matching control after the dialog closes, including completion, cancellation, and generation errors. If the action is no longer present, focus moves to the current route heading.
- App v720 / CSS v635 / service-worker cache v731. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `1d0b69d2478029183cf2ae350cc84b5c416f60ff6b12860e0b633f7d3a02a75a`.
- Source review and packaging only; focus behavior was not exercised with a keyboard or assistive technology.

## Dialog return-focus paths — 2026-11-09

- Added invoking-control capture to project rename and lesson/module deletion dialogs, so Cancel or Escape can restore focus through the shared close path. The guided tour continues to use its dedicated return target.
- App v721 / CSS v635 / service-worker cache v732. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `75f3077f7988408774099e84739ad91b65e018fb19db18f48dc7356ee9be2011`.
- Source review and packaging only; focus behavior was not exercised with a keyboard or assistive technology.

## Paper callout editing controls — 2026-11-09

- Compared the live `Follow the signal` Paper lesson with the specified layout at the reference viewport. The callout had a permanent “Customize callout colors” row not present in the reference. Moved those controls into the callout's existing Options menu, preserving custom colors and theme reset while removing the extra default surface.
- Reloaded the live authoring page and confirmed the default lesson rendering no longer shows the extra disclosure row; read-only DOM inspection confirmed the color inputs remain nested in the Options popover. This was a visual/source check, not a keyboard or screen-reader audit.
- App v722 / CSS v636 / service-worker cache v733. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `5b9944d75fe03bf3f3948270d1eb9c592f2de75d425db15a9a1a9c152af0f9b6`.

## Studio scene-stage fidelity — 2026-11-09

- Compared the live “A blank screen” Studio stage with the specified layout. The scene editor summary was styled visibly despite its `hidden` attribute, creating an extra “Scene editing fields” row; the signal-path panel also lacked the reference's 225 px minimum height. Hidden the summary as intended and applied the reference-height stage treatment.
- Reloaded the live screen: the redundant row is gone, scene stage spacing matches the reference more closely, and the existing Edit scene control still opens the complete scene editor. Closed the editor after confirming.
- App v722 / CSS v637 / service-worker cache v734. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `ca873a765327e8209e09cccde404340e922463b0c04ce5d1a82af3f564ad2b17`.
- This was a visual/manual interaction review, not a keyboard or screen-reader audit.

## Question answer-row actions — 2026-11-09

- Compared the live “Follow the signal” question editor with the specified layout. Per-answer Options menus were visible at rest, adding repeated controls to the reference's focused answer list. The menus now appear on row hover or keyboard focus; touch devices retain them visibly.
- Reloaded the editor and confirmed the default view hides the menus. Keyboard focus/Enter exposed and opened the first answer's Options menu and its four actions; closed the menu afterward. This was a focused interaction check, not a full keyboard or screen-reader audit.
- App v722 / CSS v638 / service-worker cache v735. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `4910e7c8644d76256bf128b22f5241ce1dcef36bc696609be8f8e40c9f9c174c`.

## Storyboard selected-lesson actions — 2026-11-09

- Compared the live board with the specified layout. The selected-lesson panel exposed duplicate, delete, and metadata settings beside the reference's primary reorder/open actions. Moved those secondary controls into an Options popover; Move earlier, Move later, and Open lesson remain directly available.
- Reloaded the board, confirmed the default panel is compact, opened Options to confirm duplicate/delete and lesson settings remain available, inspected the action labels in the rendered DOM, and closed the menu. The course document was not changed.
- App v724 / CSS v639 / service-worker cache v737. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `b380c077c4b65ee10abacbe480459ffe1e7273582de993d98a1313157e5555b7`.
- This was a visual and focused interaction review, not a full keyboard or screen-reader audit.

## Question editor responsive panes — 2026-11-09

- The implementation spec requires one question-editor pane at a time on small screens with Edit/Preview tabs. The supplied mobile visual review showed both panes stacked, but the functional specification takes precedence for this interaction. Added an Edit/Preview toggle group at widths up to 600 px; desktop keeps the split view.
- At a 390 px viewport, confirmed Edit shows only question settings, Preview shows only the live learner preview, and both toggles update their pressed state and focus. Restored Edit and the normal viewport; confirmed both panels remain visible on desktop.
- App v725 / CSS v640 / service-worker cache v738. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `285e80b4a0a57220210464df9998e894c39cc7a30f1b60620b388a28c8e3dbdc`.
- This was focused responsive interaction review, not a full device/browser or assistive-technology audit.

## Question editor tab semantics — 2026-11-09

- Tightened the mobile Edit/Preview control from a pressed-button group to an ARIA tablist with linked tabpanels, selected-state and roving tab stops. Left/right arrows and Home/End now move the selected pane and focus; desktop continues to show both panels with the tablist hidden.
- At a 390 px viewport, confirmed the accessibility tree exposes a tab group, ArrowRight selects Preview, and ArrowLeft returns to Edit. Restored the original 1280 px viewport and confirmed both desktop panels display with mobile tabs hidden.
- App v728 / CSS v641 / service-worker cache v741. Static packaging created 275 source files and 37 declared SBOM components; SHA-256: `29e88e44b830884a98bc80f23b6dee2c1d767f597c4739d1b0a931e75cc0b3a8`.
- This was a focused keyboard/accessibility check, not a full screen-reader or device audit.

## Import source selection — 2026-11-09

- Compared the live import source-selection screen with the specified layout. Kept the six source cards and three-step flow; removed the extra “Back to Paper” action from the page heading to match the reference, while the sidebar remains the navigation path.
- Reloaded the static app and visually confirmed the updated source-selection screen. Original files remain local; import review still presents source context and manual-review guidance.
- App v729 / CSS v641 / service-worker cache v742. Static package contains 275 files and 37 SBOM components; SHA-256: `6431325674f40170a7420a347b6fdf60376b0bf6b356067d15cb9cb456bcf0ad`.
- This was a focused visual review of source selection, not a file-format import validation pass.

## Media library empty state — 2026-11-10

- Compared the current library with the specified layout. That reference shows sample assets which are not actually in the starter project's asset store, so I kept the inventory accurate and improved its empty state instead: a bordered panel, clear explanation, and one contextual Add media action. Populated libraries retain the header Add media button.
- Reloaded the app and visually confirmed the empty state and action at desktop width. No project data was changed.
- App v730 / CSS v642 / service-worker cache v743. Static package contains 275 files and 37 SBOM components; SHA-256: `1708dc4efd36f55c4678febdd9740e4904ad5cb1cb769353d6299996a43d80a2`.

## Theme reset action — 2026-11-10

- Compared the specified layout with the live course appearance screen. “Restore default appearance” was visible even though the course already had the Editorial preset, editorial font, comfortable density, reduced-motion preference, and no brand pack. It now appears only when at least one appearance setting or brand pack differs from the defaults; the default screen now matches the reference action row more closely.
- Reloaded the live screen and confirmed the unnecessary reset action is hidden while Import brand pack remains available. The reset path remains present for changed appearance settings.
- App v731 / CSS v642 / service-worker cache v744. Static package contains 275 files and 37 SBOM components; SHA-256: `eb77a8721e52774b0e2b97c99ae64d1826cd9a64e2ab88c9ecc3b0cea5e6cdd6`.

## Question bank header density — 2026-11-10

- Compared the live question bank with the specified layout. The visible “Add to lesson” label and wide lesson selector compressed the page heading, causing the subtitle to wrap at the review viewport. Kept the lesson destination control, moved its label to screen-reader-only text (the select retains its accessible name), and reduced the selector's minimum width.
- Reloaded the screen and confirmed the heading subtitle now stays on one line at 1280 px; the lesson selector, New question action, and per-question actions remain available.
- App v732 / CSS v643 / service-worker cache v745. Static package contains 275 files and 37 SBOM components; SHA-256: `a391bba92867802aa989b61f7f18510bb334ae9a977d0f1503963136a8ad3c44`.

## Static release and learner flow review — 2026-11-10

- Rechecked the release pathway and deployment notes against the static-hosting milestone. The package builder verifies service-worker shell paths and cache/query version alignment, and includes per-file hashes, checksum, and CycloneDX SBOM. Deployment docs cover HTTPS, same-origin/prefix hosting, CSP/CORS for optional hosted reporting, offline first-load behavior, and backup boundaries.
- Compared Settings, Review overview, and Learner preview with their supplied references. Settings retains the core language and backup actions with advanced restore/storage controls collapsed; Review keeps evidence-bound accessibility disposition and warns without blocking publish; Learner preview uses the standalone course renderer and remains visually close to the reference with additional tablet and keyboard-flow controls.
- No new code changes were needed for these screens in this pass. This was a focused visual/spec review, not a deployment, LMS, or accessibility conformance validation.

## Paper spelling suggestions — 2026-11-10

- Added a selected-word action to Paper’s contextual text toolbar, matching the reference’s “Spelling suggestions” control. The action uses the editor’s existing locale-tagged offline dictionary, preserves the rich-text selection while the suggestion panel is open, applies a chosen replacement to that range, and saves through the existing local course persistence path. Known common English corrections use the existing curated spelling map; dictionary-recognized words are reported as recognized instead of being offered edit-distance replacements.
- Manually selected a word in the text editor and confirmed the accessible suggestion panel and replacement action appear. Confirmed invalid multiword selections receive a clear prompt. No course text was changed during this review. This was a focused interaction review, not a spelling-quality audit.
- Static release rebuilt: app v733 / CSS v643 / service-worker cache v746; 275 files, 37 SBOM components. SHA-256: `a565ac66b5323ee5759508a700bb939ff54268dec9b305cfe3bb43a555e7ace6`.

## Current release quiz mobile check — 2026-11-10

- Reopened the current static app at the quiz route and compared desktop layout against the specified layout; the two-column authoring and live preview remain close to the supplied reference.
- At 390 × 844, confirmed only the active question pane is shown, the Edit/Preview controls expose tab semantics, and the Preview pane retains learner answer choices and Check answer without page-level horizontal overflow. Returned the browser to its default viewport. No course data or implementation files were changed in this check.
- The release's quiz-responsiveness and keyboard evidence remains in the earlier entries above; this was a current-build spot check, not a full device or assistive-technology audit.

## Contextual spelling actions — 2026-11-10

- Extended the selected-word spelling panel with Ignore once, Add to project dictionary, and View writing review. Ignore once suppresses the matching review finding for the current app session; project terms use the existing saved course dictionary. Actions remain local and offline.
- Rebuilt the static package and inspected its bundled `app.js` for all three action handlers. Build output: app v734 / CSS v643 / service-worker cache v747; 275 files, 37 SBOM components. SHA-256: `6d4816471f47ab5b021cc5de16975b087bc8a26582b90c117e184644f91d42c4`.
- The in-app browser served older cached snapshots (v691/v733) and did not allow the temporary review server port, so the new panel controls have not yet had a current-build visual interaction check.

## Spelling suggestion vocabulary alignment — 2026-11-10

- The contextual suggestion request now includes the same project terms, ignored project words, personal terms, and locale-matched institutional terms used by Writing review. The worker treats those as recognized words and skips fuzzy replacement suggestions. Recognized words keep only the Writing review action; Ignore once and Add to project dictionary appear for unrecognized selections.
- On the current app (v737), selected “display” from the starter introduction. Before the fix, the panel incorrectly offered “misplay”; afterward, it reports the word is recognized and hides ignore/add-term actions. Confirmed View writing review navigates to the Writing quality screen. No lesson text or dictionary data was changed during the check.
- Static release rebuilt: app v737 / worker v647 / CSS v643 / service-worker cache v750; 275 files and 37 SBOM components. SHA-256: `5e4a3abd91d42581ab8ee74684b9dd3a31b18e727b24419c68fe8a241c11ca2b`.

## Accessibility review filtering — 2026-11-10

- Compared the Accessibility review route with the `LG-UI-043` Quality Center requirements. Added filters for severity and WCAG criterion, plus an explicit “No criterion” option and a filtered-results count. Empty filtered results explain how to change or clear the filters. The filters only affect the accessibility list and do not alter issue disposition, course revision, or publication acknowledgment.
- In the live current build, confirmed severity and criterion selectors appear with relevant choices, change their selected state, and retain the matching finding. Also attempted “Mark reviewed” without evidence; the required evidence disclosure opened, focus moved to the evidence field, and the finding remained open. No review disposition or course content was changed.
- Updated `README.md` and rebuilt the static package: app v739 / CSS v643 / service-worker cache v752; 275 files, 37 SBOM components. SHA-256: `ecc933fdc510cf7b7a1f143fa9703e5335ce1c8ce594f40a5bb2f5cb573aadfc`.

## Paper project spelling ignore action — 2026-11-10

- Compared the selected-word spelling popover with the Paper interaction contract. The project already supported persistent ignored words from Writing review, but the contextual popover exposed only Ignore once and Add to project dictionary. Added an “Ignore project term” action that uses the same normalized project ignore list, removes matching offline dictionary findings, and saves through the normal project path.
- The action is hidden for dictionary-recognized words and remains bounded by the 5,000-word project ignore-list limit. It adds the selected single word directly, even when the current review scan has not generated a finding yet. Source review confirms project ignores feed both curated spelling rules and the offline dictionary scan.
- A live check attempt found the available browser tab was loading app v410, not the current source. The temporary sample word was removed and the saved lesson introduction was confirmed back at its original text. The in-app browser then rejected the current localhost port, so the new control has not received current-build UI verification.
- App v740 / CSS v643 / service-worker cache v753. Static bundle rebuilt after source and documentation updates; 275 files, 37 SBOM components; SHA-256: `f09c3f4c10692be9a1a6574866dd2b8bd17f63b1001b964144038b0472f31d36`.

## Export performance inventory — 2026-11-10

- Compared the publication report with the Part II performance requirement to record export size and initial asset counts. Successful exports now store the generated package byte size and a MIME-grouped count/byte summary of course-referenced assets, separate from unattached media-library assets. The downloadable package audit inherits the fields, and the quality report surfaces them for the latest publication.
- Counts are derived from project assets referenced by learner content; they do not measure browser startup, network transfer behavior, or LMS delivery performance. No current-build browser export was performed in this pass.
- App v741 / CSS v643 / service-worker cache v754. Static package rebuilt: 275 files, 37 SBOM components; SHA-256: `b7334494b4063ff4f050f2978151b58da899df27f7df75bf2b9e2e3f84d18e6b`.

## PDF.js offline release inventory — 2026-11-10

- The static release builder already checked all shell cache entries but did not validate the separate PDF.js offline asset manifest. Added JSON-array, safe relative path, duplicate-path, and file-existence checks so incomplete or unsafe PDF import cache inventories fail packaging.
- Rebuilt the release successfully: 275 files, 37 SBOM components, app v741 / CSS v643. SHA-256: `9c6833d914e101945236259850dd127aeeb2b4ca46504f2a3d2136da8393f80f`.
- This verifies packaging inventory only; offline PDF import still needs browser testing after deployment.

## PDF.js offline cache path validation — 2026-11-10

- The service worker now validates the parsed PDF.js asset manifest before issuing cache requests. Only unique, non-empty relative paths under `vendor/pdfjs/` using safe filename characters are accepted; malformed manifests fail installation rather than triggering arbitrary same-origin cache requests. The build also checks that all 200 manifest files exist.
- Static release rebuilt successfully: 275 files, 37 SBOM components, app v741 / CSS v643 / service-worker cache v755. SHA-256: `024f14d0d284c74631799a9ccc9ac3590042fbf709c8f3062f738b2524152371`.
- This confirms manifest and package integrity, not offline PDF rendering in a browser.

## Duplicate image import review — 2026-11-10

- The import contract calls for duplicate-image warnings. Import confirmation already reuses identical asset data as one media-library asset, but the preview did not disclose repeated occurrences. Added a warning that reports the number of identical image occurrences and asks authors to review their placements before confirming.
- Updated the import capability summary in `README.md`; static release rebuilt: 275 files, 37 SBOM components, app v742 / CSS v643 / service-worker cache v756. SHA-256: `5230e0a0d56492f8d884d91131b12d1c44ab094e674637b909538bbb424f1ee4`.
- Packaging and version alignment are verified; the new warning has not had a current-build browser interaction check.

## Storyboard lesson list semantics — 2026-11-10

- Added a named list for each module’s visible storyboard lessons and list-item wrappers around each existing lesson button. The card retains its button action, context-menu state, and responsive grid placement. Existing 80-item chunking remains unchanged.
- The visual review in the in-app tab looked close to the specified layout, but a hard reload confirmed it serves app v410. Treat that visual comparison as a stale reference only; no current-build visual review comparison was verified.
- The in-app browser serves app v410 for `127.0.0.1:8918` even after hard reload; current source/package is v743, so current-build ARIA tree interaction verification is still Static package build succeeded: 275 files, 37 SBOM components; SHA-256: `a44a2ad0d029f39d2c99d26a24a96c6d7fd4f8d09b55ffc931c4d217650c1b7d`.

## Chunked storyboard set position — 2026-11-10

- Storyboard list items now expose their 1-based position within the module and the module’s full lesson count via `aria-posinset` and `aria-setsize`. The position metadata remains correct when later chunks load or the selected lesson is kept visible out of order.
- Static package rebuilt successfully: 275 files, 37 SBOM components, app v744 / CSS v644 / service-worker cache v758. SHA-256: `e5597bac56545129e8ff154f2087b539b5547b24bebd536930ffceb192649110`.
- The browser still serves the stale v410 snapshot; current assistive-technology behavior has not been verified there.

## Storyboard reorder boundaries — 2026-11-10

- Disabled “Move earlier” for the first lesson and “Move later” for the last lesson. This removes enabled controls that previously resulted in a silent no-op; the existing selection-based keyboard reorder and announcements remain in place for valid moves.
- Updated `README.md` and rebuilt the static package successfully: 275 files, 37 SBOM components, app v745 / CSS v644 / service-worker cache v759. SHA-256: `93488900a570085388866f99bcbea275920baecab927dadeee2a23c339f60d89`.
- Browser interaction verification is still pending because the in-app browser continues to serve v410.

## Dutch Hunspell case rules — 2026-11-10

- Expanded the offline worker's special-flag support for the bundled OpenTaal Dutch dictionary. `KEEPCASE` entries retain their written form through supported affix generation and reject capitalized/uppercase variants; `FORCEUCASE` on the final component requires a capitalized compound for both role-based and `COMPOUNDRULE` matching. Standalone forms remain checked as ordinary dictionary entries.
- Updated the dictionary support notes and static-hosting description. The official Hunspell manual describes `KEEPCASE` as forbidding uppercased/capitalized forms and `FORCEUCASE` as requiring capitalization when the flagged part ends a compound.
- Static release rebuilt successfully: 281 files, 38 SBOM components, app v749 / worker v649 / CSS v644 / service-worker cache v764. SHA-256: `04f4aa5c909cf645df4aa79e23c6177f4c3aa0332d2f8e7f54e326fd8b342249`.
- Package construction and inventory passed. The worker behavior has not had a current-build browser interaction or independent Hunspell parity check; unsupported advanced directives remain documented.

## Dutch input/output conversions — 2026-11-10

- Added bounded parsing for Hunspell `ICONV` and `OCONV` tables and applies the supported literal replacements to author input and spelling suggestions. Context-sensitive underscore patterns are counted but not executed; the upstream Dutch table currently uses literal apostrophe and `ij`/`ĳ` mappings.
- Source inspection confirmed the OpenTaal dictionary stores common Dutch terms with `ĳ` while declaring input conversions from `ij` and `IJ`; output conversions return the ligature to standard letter pairs in suggestions.
- Updated the spelling capability and static-hosting notes. Static release rebuilt successfully: 281 files, 38 SBOM components, app v750 / worker v650 / CSS v644 / service-worker cache v765. SHA-256: `a408175d7abb7b4fe45ad52350795d9cb4f771af3681c9f9c85bb511e1687f37`.
- Package construction and inventory passed. Current mobile visual comparison remains unavailable because the browser tab wrapper does not expose viewport resizing; no conversion behavior test or Hunspell parity check was run.

## Hunspell suggestion restrictions — 2026-11-10

- Added `NOSUGGEST` and `SUBSTANDARD` handling for dictionary roots: entries remain valid for spelling checks but are excluded from fuzzy suggestion indexing. Added `NOSPLITSUGS` handling so REP-based phrase suggestions are suppressed when a pack declares that directive. These rules are used by the bundled OpenTaal Dutch data.
- The [Hunspell manual](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5) defines these flags as suggestion restrictions while retaining correctly typed `NOSUGGEST` words as accepted; phrase suggestions are disabled by `NOSPLITSUGS`.
- Updated README and static-hosting capability notes. Static release rebuilt successfully: 281 files, 38 SBOM components, app v751 / worker v651 / CSS v644 / service-worker cache v766. SHA-256: `61334b1a0761e169e6232f4c65fc5d8bfb0e79a0329173ecf32e75aeef04fdd7`.
- Packaging and declared component inventory passed. No worker behavior test or Hunspell parity check was run.

## Persian offline dictionary — 2026-11-10

- Added the Apache-2.0 `dictionary-fa` 2.0.0 Persian Hunspell data from a pinned wooorm/dictionaries snapshot, with upstream license, README, package metadata, attribution notes, and SHA-256 entries. Persian (`fa`) is now a course-language preset; `fa` and `fa-*` use the bundled pack, and RTL direction was already supported.
- Expanded spelling tokenization to keep combining marks and zero-width non-joiners together, and normalize Arabic Yeh/Kaf variants for Persian lookup. Updated replacement boundaries so the same orthographic characters remain part of a word.
- The parser supports the source's long flags and bounded affix rules. `COMPOUNDPERMITFLAG` and `COMPOUNDFORBIDFLAG` remain unsupported, so compound behavior may differ from full Hunspell. No automated or browser tests were run; the static release build is the next validation step.
- App v752 / spelling worker v652 / shell cache v767. Source: https://github.com/wooorm/dictionaries/tree/8cfea406b505e4d7df52d5a19bce525df98c54ab/dictionaries/fa.

## Persian package build confirmation — 2026-11-10

- The static release build following the Persian dictionary integration succeeded: 287 files, 39 SBOM components, app v752 / worker v652 / CSS v644 / service-worker cache v767. 
- This supersedes the previous entry's statement that packaging was still Current-build visual comparison and Persian runtime spelling behavior remain unverified; the prior Paper inspection is dated 2026-11-08 and is not evidence for v752.

## Portuguese (Portugal) offline dictionary — 2026-11-10

- Added `dictionary-pt-pt` 2.0.0 from a pinned wooorm/dictionaries snapshot. The bundled data has 44,275 declared entries, a 1.47 MB `.dic`, a 95 KB `.aff`, and 25 REP rules; its affix groups remain within current parsing bounds. Distribution selects LGPL-2.1-only from the upstream GPL-2.0 / LGPL-2.1 / MPL-1.1 alternatives and includes the full LGPL-2.1 text and source attribution.
- Added `pt-PT` as an exact locale preset; it does not match generic Portuguese or Brazilian Portuguese. The Hunspell parser now reads the condition field separately and ignores trailing morphology metadata, which the previous parser incorrectly concatenated into the condition regex.
- App v753 / worker v653 / shell cache v768. Static release packaging succeeded with 293 files and 40 SBOM components. No automated, runtime spelling, or current-build visual checks were run; morphology beyond supported affix rules remains a known limit.

## Modal focus return targets — 2026-11-10

- Added stable focus-target capture for dialogs that open after asynchronous save/import failures and for the command palette. Modal close now resolves the target in the newly rendered screen, so focus returns to the edited field or invoking control even after the app replaces its DOM.
- Reused the target capture for action-opened dialogs while preserving action-based fallbacks. The existing Tab trap and Escape handling remain in place.
- App v754 / worker v653 / CSS v644 / service-worker cache v769. Static packaging succeeded with 293 files and 40 SBOM components. No automated or browser keyboard checks were run; the focus path is source-reviewed only.


## Compact disclosure target size — 2026-11-10

- The block-language and block-action disclosure summaries had only 4 px vertical padding, which could leave them below the 24 × 24 CSS-pixel WCAG 2.5.8 minimum target when rendered with compact text. Both now use an explicit 24 px minimum height with centered content; their width remains determined by the label.
- Source audit found other compact visible controls at 29–31 px minimum height and hotspot markers at 34–42 px. Main buttons have a 37 px minimum height. This was a source/CSS audit; no browser or assistive-technology check was run.
- Stylesheet query advanced to v645 and service-worker cache to v770.


## Per-interaction visual-state review tasks — 2026-11-10

- Added one separate manual accessibility review task for each interaction type present in the course. Tasks call out relevant hover, keyboard focus, current/selected or expanded, unavailable, busy, and error/success states, plus visibility of focus across themes and reflowed layouts. Evidence remains required and review records remain tied to the course revision.
- Existing keyboard and learner-behavior tasks remain separate; this adds visual-state coverage prompts and does not assert that states were inspected or that WCAG conformance is achieved.
- App v755 / CSS v645 / service-worker cache v771. Static release built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `d2c2d78170c473631b7e178b0b72445efd26999d2850ddf92c3d978cd2ac416d`. No browser/manual state review was run in this milestone.



## Hunspell compound-rule capability guidance — 2026-11-10

- Source review of src/spelling-worker.js confirmed character-flag COMPOUNDRULE parsing supports bounded nested groups, alternatives, and ?, *, and + quantifiers. Numeric and long flag modes parse parenthesized flags and simple quantifiers but reject grouped alternatives.
- Updated spelling coverage and dictionary-install guidance to describe these mode-specific limits instead of saying all grouped/alternating rules are unsupported. This aligns author-facing capability text with the parser; it does not add LMS-style morphology parity or runtime dictionary validation.
- App v756 / worker v653 / CSS v645 / service-worker cache v772. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `97250b8367017460422a4eb5c5bfa04bd852d2daae26d211457a09edc7bfa202`.


## Preserve focus during dialog updates — 2026-11-10

- The render cycle focused the modal container unconditionally, so an action that re-rendered an open dialog could move focus away from the active field or button. It now snapshots the active descendant in the current dialog and restores the matching ID/action/name target after replacement, with a DOM-path fallback. A newly opened dialog still receives initial focus; existing close/return logic remains in place.
- This change is source-reviewed; keyboard interaction across each dialog type remains to be manually verified.
- App v757 / worker v653 / CSS v645 / service-worker cache v773. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `d03b18cf6077f0d66d79246c0c47175dc43c90d3fddb5c84fb550429f577b7f2`.


## Component catalog sample controls — 2026-11-10

- Made the selected/available view sample toggle its pressed state and selected styling. The sample remains local to the catalog and does not edit the course. Replaced its fragment link with an app route to the Components screen.
- App v758 / worker v653 / CSS v645 / service-worker cache v774. Static package built successfully with 293 files and 40 SBOM components; ZIP SHA-256: `b2c9a02558f399732f0b7134be0ffb6c8481b361aeb7232bc3f76f7b92b0433a`. No browser interaction was run.


## Busy export sample semantics — 2026-11-10

- Disabled the Component catalog’s illustrative “Preparing export…” button while it exposes `aria-busy="true"`. It now communicates the unavailable busy state and cannot be activated as a fake export action.
- App v759 / worker v653 / CSS v645 / service-worker cache v775. Static package built successfully with 293 files and 40 SBOM components; ZIP SHA-256: `4d21a843f723141524101a07c496842088bf954bb216e388ec78fd81e799c84f`. Browser inspection was not run.

## Hunspell compound word count bounds — 2026-11-10

- Corrected the worker’s default compound-part limit: omitted `COMPOUNDWORDMAX` now means no count limit, matching Hunspell. Explicit values are accepted through 256 parts; matching retains the existing 256-character word bound and 100,000-state bound for compound-rule matching.
- The Hunspell manual states `COMPOUNDWORDMAX` defaults to unlimited: https://github.com/hunspell/hunspell/blob/master/man/hunspell.5. User-facing spelling help and static-hosting notes now explain the effective parser bounds.
- Worker v654 / app v760 / CSS v645 / service-worker cache v777. Static package built successfully with 293 files and 40 SBOM components; ZIP SHA-256: `d98d5c2c6731fe728a6ad6b4f13f6aede14210fd661e6a211c8c011608ff3387`. No dictionary runtime test was run.

## Warn on unsupported Hunspell compound directives — 2026-11-10

- The worker now detects `COMPOUNDPERMITFLAG` and `COMPOUNDFORBIDFLAG` declarations and includes them in install/load responses. The Spelling page shows the affected directive names and warns that compound results may differ. Custom dictionary warning metadata is saved with the installed pack; bundled and already-installed dictionaries are also checked when loaded.
- The Hunspell manual describes these options as controlling whether affixes are permitted or forbidden in compounds: https://github.com/hunspell/hunspell/blob/master/man/hunspell.5. Their compound semantics are still unsupported by LessonGlyph; this change reports the limitation instead of silently implying full support.
- Worker v655 / app v761 / CSS v645 / service-worker cache v778. Static package built successfully with 293 files and 40 SBOM components; ZIP SHA-256: `2135753fbd389e3737ab831a41c16d6220a9a760bcf169861da982bc7c51b038`. No dictionary runtime interaction was run.

## Separate authoring-interface manual review — 2026-11-10

- Added an evidence-required checklist alongside accessibility scans. It separately covers keyboard/focus, forced-colors/high contrast, 200%/400% zoom and text spacing, screen-reader names/errors/status/dialogs, and touch/reduced-motion behavior. The checklist is stored in browser local storage, not course metadata, backups, or publish reports.
- Checked items require notes. The tool labels the checklist as a manual aid and does not treat completion as WCAG certification. This complements the existing revision-bound learner-content checklist rather than replacing it.
- App v762 / worker v655 / CSS v645 / service-worker cache v779. Static package built successfully with 293 files and 40 SBOM components; ZIP SHA-256: `40b0a8ccf7494e2592394380a11d025858601fa96b514b2431eb4c34adbd5f35`. No authoring UI interaction was run.

## Refresh authoring manual review after interface changes — 2026-11-10

- Authoring checklist records now store app and stylesheet asset versions. When either changes, saved checks become visibly stale, progress resets to zero, and prior evidence stays available as reference until the reviewer checks items again.
- Versionless authoring-review records from the previous release are treated as stale too, so existing browser checklists are re-reviewed once after this migration.
- App v764 / worker v655 / CSS v645 / service-worker cache v781. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `e76414ea43ed1e3bad01024e553971af6b2f87872ea9c79a2cc674379a6e5121`.

## Style authoring-review freshness warning — 2026-11-10

- The stale-review message now uses the established warning component styles, so it is visibly distinct when earlier authoring checks need to be repeated.
- App v765 / worker v655 / CSS v645 / service-worker cache v782. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `5612689320d1fefcaa2299c1e6e748033b511c3edb4af99f351776258c0ebaaf`.

## Representative authoring component-state review prompts — 2026-11-10

- Extended the separate authoring-interface manual checklist with evidence-required prompts for selected/current, invalid/unavailable, busy/saving, and empty/disclosure states. This helps reviewers use the Component catalog but does not claim the exhaustive component-state audit is complete.
- App v766 / worker v655 / CSS v645 / service-worker cache v783. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `658af2b49162fb60a16826a944fd0853fc33eefa6c8f37f2dbd5432142602a95`.

## Clear stale-review notice after resave — 2026-11-10

- Saving a refreshed authoring checklist now removes the stale-review warning immediately after the browser-local record is updated, avoiding a misleading warning until the next route render.
- App v767 / worker v655 / CSS v645 / service-worker cache v784. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `f6ff3ca6c575a38df5aad74c446b9949219e753227dbe7d5df25af6467b7adcc`.

## Export final-assembly progress stage — 2026-11-10

- Chunked learner block rendering now reports an explicit “Assembling the learner page” stage and yields once before synchronous document-template composition. A cancel action can be processed before that final stage begins; a single costly renderer and template composition are still synchronous limitations.
- App v768 / worker v655 / CSS v645 / service-worker cache v785. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `1e838b7b9c3656875a8f8c501266073876898d6d7ea75df98532c44a81cc3561`.

## Manual review of generated learner outputs — 2026-11-10

- Added a revision-bound, evidence-required learner review task to open each intended output format outside the authoring preview and record the format plus browser/LMS checked. This distinguishes generated-output review from authoring-interface review and content-only checks.
- App v769 / worker v655 / CSS v645 / service-worker cache v786. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `792c85f8f4f6f83b46ab3c4be22e0078b1cc1fb4cb321fe71373a19c47f83c69`.

## Cooperative Publish package-size estimate — 2026-11-10

- The Publish screen now displays “Calculating…” while it estimates package size in short learner-block slices after the screen renders. Course edits or package generation invalidate/cancel a pending estimate; the finished result updates only when it still matches the current course and format. Final learner-document composition remains synchronous.
- App v770 / worker v655 / CSS v645 / service-worker cache v787. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `f0de7336f9e6d2b90f6d469484fd68a3f3193a19bcee7b4dae8715cd75470bf9`.

## Publish estimate cancellation and revision binding — 2026-11-10

- Package-size estimates now key against the live course revision as well as the saved update timestamp and selected format, so an edit cannot reuse an estimate produced for older course data. Starting a package generation invalidates a still-pending estimate; after generation exits, rendering can schedule a fresh estimate instead of leaving “Calculating…” stuck.
- `node --check src/app.js` passed. Static package built successfully with 293 files and 40 SBOM components. App v771 / worker v655 / CSS v645 / service-worker cache v788. ZIP SHA-256: `fd0808f6bb8596377dcb4768087b6bf61254419700bb36b8deb7237e824f5c0a`.

## Hunspell compound permit and forbid flags — 2026-11-10

- The offline spelling worker now applies `COMPOUNDPERMITFLAG` to allow eligible affix-derived forms as compound middle parts. `COMPOUNDFORBIDFLAG` removes flagged dictionary words from begin/middle roles and blocks derived forms carrying the flag. Spelling no longer reports those declarations as unsupported. The behavior follows the upstream Hunspell manual; the rest of the documented morphology limits remain.
- App v772 / spelling worker v656 / CSS v645 / service-worker cache v789. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `f2b751963b775f96d27720f2063afa41786049b33fc3e6a8fa34579ae2cd50fc`.

## Hunspell duplicate compound parts — 2026-11-10

- `CHECKCOMPOUNDDUP` now rejects adjacent repeated parts in both role-based compound matching and `COMPOUNDRULE` matching. It is disabled by default when the dictionary does not declare the option.
- App v772 / spelling worker v657 / CSS v645 / service-worker cache v790. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `c628e7c75347dbecd0631e3215029da5015fb93b19a706a9f1236ba8916ea614`.

## Hunspell compound triple boundaries — 2026-11-10

- `CHECKCOMPOUNDTRIPLE` now rejects a three-character repeated run when it crosses a compound boundary. The boundary check examines the normalized candidate across both adjacent parts, including compounds made of short parts, for both compound matching modes.
- App v772 / spelling worker v658 / CSS v645 / service-worker cache v791. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `28c1fee339a7318e973d3e70b4683ad207d7093554414a0ef5e9848be4b2701d`.

## Hunspell compound case boundaries — 2026-11-10

- `CHECKCOMPOUNDCASE` now rejects compound candidates with uppercase letters at an internal part boundary in both role-based and `COMPOUNDRULE` matching. Boundary offsets are mapped from the original learner text through normalized grapheme segments, with a code-point fallback when `Intl.Segmenter` is unavailable.
- App v772 / spelling worker v659 / CSS v645 / service-worker cache v792. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `f469545db3cb90911ac5ff500be79a000b16e793fcd5a4bcdd93896af8506aa2`.

## Hunspell multiple suffixes in compounds — 2026-11-10

- Compound-part indexing now limits suffix-derived forms to one suffix by default, and to two when `COMPOUNDMORESUFFIXES` is declared. Standalone spelling still recognizes the bounded generated suffix chains.
- App v772 / spelling worker v660 / CSS v645 / service-worker cache v793. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `06eede3e5fbc726d7878da4684b5eaf540a84cc8c661f2c5919034ad8b445686`.

## Static release cache-busting alignment — 2026-11-10

- The spelling worker asset reference changed inside `app.js`; the app query version now advances with that source change, and the shell cache is advanced so static hosts and installed PWAs request the matching worker and app pair.
- App v773 / spelling worker v660 / CSS v645 / service-worker cache v794. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `08390d8619eb4b86e6b7fef86a6e008ba3155cb48000de6b22929ab9b3b1616e`.

## Hunspell compound-root part weighting — 2026-11-10

- Dictionary entries carrying `COMPOUNDROOT` and their generated forms now count as two parts toward an explicit `COMPOUNDWORDMAX` in both role-based and `COMPOUNDRULE` matching. The flag does not grant compound eligibility by itself.
- App v774 / spelling worker v661 / CSS v645 / service-worker cache v795. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `d3d1d8fc1b1a08a484cc34ec43d03a756d7f9510001d47a3e8adfba18310c11d`.

## Hunspell REP correction compound check — 2026-11-10

- `CHECKCOMPOUNDREP` now rejects a role-based or `COMPOUNDRULE` compound when applying an existing anchored or unanchored `REP` row yields an exact dictionary word. Multiword REP suggestions are not treated as single-word corrections for this check.
- App v775 / spelling worker v662 / CSS v645 / service-worker cache v796. Static package built successfully with 293 files and 40 SBOM components. ZIP SHA-256: `61642805fafd262de36d6d5208a279833a5e480abbcc54b0ae8eaf5a49de1d2f`.

## Hunspell duplicate compound semantics review — 2026-11-10

- Checked Hunspell's `compound_check()` implementation. Its recursive compound matching compares each candidate part with the first part in that recursive segment, which rejects adjacent repeated parts at each boundary. This supports the documented `CHECKCOMPOUNDDUP` behavior; no code change was needed.
- Source: [Hunspell `affixmgr.cxx`](https://third-party-mirror.googlesource.com/hunspell/%2B/a70b733700bb0d2124f086a4d6c76c95d51e191e/src/hunspell/affixmgr.cxx), particularly the checks at lines 1861 and 1981.

## Hunspell unsupported compound directive reporting — 2026-11-10

- The parser's `unsupportedOptions` result was always empty. It now reports recognized but unsupported `CHECKCOMPOUNDPATTERN`, `SIMPLIFIEDTRIPLE`, `COMPOUNDSYLLABLE`, and `SYLLABLENUM` declarations through the existing spelling settings warning, making the documented compound limits visible when such a dictionary is installed.
- App v776 / spelling worker v663 / CSS v645 / service-worker cache v797. Static release packaging succeeded with 293 files and 40 SBOM components; app v776 / worker v663 / CSS v645 / service-worker cache v797. ZIP SHA-256: `1762feca6d0b0f2f4c6781abcecd569e69fc2fd1245d5de0586f2900688521b5`.

## Hunspell unsupported option coverage — 2026-11-10

- Extended dictionary diagnostics to identify `AF`, `CHECKSHARPS`, `CIRCUMFIX`, and `COMPLEXPREFIXES` as unsupported alongside the four compound directives. The existing author warning now describes potential spelling-result differences generally, since these options affect more than compound matching.
- App v777 / spelling worker v664 / CSS v645 / service-worker cache v798. Static release packaging succeeded with 293 files and 40 SBOM components; app v777 / worker v664 / CSS v645 / service-worker cache v798. ZIP SHA-256: `af83ff67ac3854ef2338444a342d10f996cd8eeb778308bec93773c4d451209b`.

## Hunspell flag-vector aliases — 2026-11-10

- Added bounded parsing for `AF` flag-vector aliases and expansion for dictionary flag fields and affix continuation flags. Alias count is capped at 10,000; incomplete or repeated tables and out-of-range alias references fail dictionary installation with a specific error.
- The official [Hunspell manual](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5) documents alias ordinals in affix files and dictionary entries; `AF` is now removed from the unsupported-options warning.
- Expansion applies to dictionary vectors and affix continuation vectors; global compound/special flag declarations continue to use literal flags.
- App v780 / spelling worker v667 / CSS v645 / service-worker cache v801. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `da1b1ec44843f307185821da989f2c8bb9eb6a83d4c867d82d87c4dc71f0c75b`.

## Hunspell morphology alias warning scope — 2026-11-10

- Removed `AM` from spelling-result warnings. The Hunspell manual defines `AM` as aliases for morphological fields; this engine does not expose morphology, so ignoring those annotations does not change word acceptance. Advanced morphology remains documented as unsupported.
- App v781 / spelling worker v668 / CSS v645 / service-worker cache v802. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `a40c0a3a885beaf691882c9e73ea5ed7a0f307b3072cf31ae4f2d10a7a4b8990`.

## cmi5 return URL validation — 2026-11-10

- cmi5 `returnURL` values are now resolved against the AU page and restricted to HTTP(S) before use. Invalid or active-content schemes fail the launch with an explicit status instead of being assigned to `location.href` on exit; relative LMS paths remain supported.
- cmi5 `moveOn` remains validated against the specification vocabulary. The current AU behavior does not need to consume LMS overrides because cmi5 permits, but does not require, the AU to use `moveOn` to change its behavior.
- App v782 / CSS v645 / service-worker cache v803. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `886e737d1426d615ca01591e878312bbb2b249b9830e4cf1f979b53abd61687f`.

## Hunspell AF table lower bound — 2026-11-10

- Aligned alias-table validation with Hunspell: AF 0 is rejected because a declared table must contain at least one alias. The upstream parse_aliasf() explicitly treats counts below one as invalid.
- App v783 / spelling worker v669 / CSS v645 / service-worker cache v804. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `0f2e468bff39ac462b61f80cd51352a0b531422dffa453121e0045541722d7fd`.

## Hunspell literal compound boundary patterns — 2026-11-10

- Added bounded parsing and matching for unflagged, no-replacement `CHECKCOMPOUNDPATTERN` rows in both role-based and `COMPOUNDRULE` matching. Flag-conditioned, zero-pattern, and replacement forms remain surfaced as unsupported because they depend on exact dictionary/affix entry identity and changed boundary spelling.
- Follows upstream's literal left-suffix/right-prefix boundary check; see [Hunspell `cpdpat_check()`](https://raw.githubusercontent.com/hunspell/hunspell/master/src/hunspell/affixmgr.cxx).
- App v784 / spelling worker v670 / CSS v645 / service-worker cache v805. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `8354bd3dfd604676181b2f840696824dcfae53c5eed0c6b94cc56e712d1d87df`.

## Hunspell SIMPLIFIEDTRIPLE compound boundaries — 2026-11-10

- Implemented the alternate split allowed by Hunspell when a compound boundary follows a doubled letter and the next part begins with that repeated character. Both role-based and `COMPOUNDRULE` matching account for the one-character spelling change. Source behavior is documented in [Hunspell `compound_check()`](https://raw.githubusercontent.com/hunspell/hunspell/master/src/hunspell/affixmgr.cxx).
- App v785 / spelling worker v671 / CSS v645 / service-worker cache v806. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `b40803d59a1d5d2404ef0afe7bbd3ae643faee4009411e64fe55642f74239935`.

## Hunspell COMPOUNDSYLLABLE compound limits — 2026-11-10

- Parsed the maximum and vowel-character list, then applied Hunspell's syllable-count exception to COMPOUNDWORDMAX in both role-based and COMPOUNDRULE matching. SYLLABLENUM remains reported as unsupported because its Hungarian suffix-flag adjustment is not implemented. This follows the [Hunspell format documentation](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5) and [compound-check source](https://raw.githubusercontent.com/hunspell/hunspell/master/src/hunspell/affixmgr.cxx).
- App v786 / spelling worker v672 / CSS v645 / service-worker cache v807. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `994fd2b872c29a03022c759ce4ae41d6f651345069caf8e0f770bf970c5fee9d`.

## Hunspell CHECKSHARPS casing — 2026-11-10

- Added up to five SS→ß spelling variants for all-uppercase dictionary lookup, preserving KEEPCASE behavior for entries containing sharp S, and included those variants when ranking suggestions. This follows Hunspell's [format documentation](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5) and [spellsharps() implementation](https://github.com/hunspell/hunspell/blob/master/src/hunspell/hunspell.cxx).
- App v787 / spelling worker v673 / CSS v645 / service-worker cache v808. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `0deb143a825a18cc93a9a7cc8124331411d857dee4b2198b86abbfbbc8f046b8`.

## Hunspell FULLSTRIP semantics — 2026-11-10

- Corrected affix expansion to reject rules that strip the entire stem by default; dictionaries can opt into that behavior with FULLSTRIP. This follows [Hunspell's affix-format documentation](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5).
- App v788 / spelling worker v674 / CSS v645 / service-worker cache v809. Static release packaging succeeded with 293 files and 40 SBOM components. ZIP SHA-256: `a6fb598a6510633d267681539bbd8055b31c933e7d42e86aad821e0b39cb35c5`.

## Large-course typing responsiveness — 2026-11-10

- Project-wide spelling target collection now waits for 700 ms after the latest edit. The worker still performs dictionary checks asynchronously, while target collection no longer repeatedly walks the course during ordinary typing pauses shorter than the debounce interval.
- App v799 / spelling worker v676 / CSS v645 / service-worker cache v823. Static release packaging succeeded after the change.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `bfee4be0858f69432fe88fb426b693999255e7e9de0797670d5ec7e7b572f37e`.

## UI snapshot write size — 2026-11-10

- Browser-local UI state no longer serializes the `inserted` block-copy list or `quality` review dispositions on each project edit. Both are derived from the canonical IndexedDB project, reducing redundant synchronous localStorage serialization during typing.
- App v800 / spelling worker v676 / CSS v645 / service-worker cache v824. Static release packaging follows this change.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `0ab8161dc51971d4fb522229840a37a8599bd647cdfed851dc181fd1183c06db`.

## Logic node-creation hierarchy — 2026-11-10

- Matched the reference's single prominent Add decision action. Add scene and Add outcome remain available in an accessible native disclosure, preserving authoring capability while reducing the three-button toolbar clutter at mobile widths.
- App v801 / CSS v646 / service-worker cache v825. Syntax checks passed; static release built with 300 files and 41 SBOM components. ZIP SHA-256: `a38eb61db3d4dc86878b2337fddb1b21664a12662b3eb9c379a74d0b90385775`.

## Office attachment budget documentation — 2026-11-10

- Corrected the README's unknown Office-part recovery limits to match `src/import-worker.js`: 12 MB per part and 12 MB aggregate, with a 100-part ceiling and the shared 15 MB course-media limit. `README_for_Coding_Agent.md` already documented the implemented cap.
- Compared the current Paper QA capture with the specified layout; the main reading column and selected-question hierarchy remain close to the reference. The module heading in the outline follows the consolidated spec's module-navigation requirement.

## Long-lesson Paper rendering — 2026-11-10

- Paper now renders the first 80 blocks and exposes keyboard-operable pagination for longer lessons. Selecting a block deeper in a lesson expands the rendered range enough to include it, and the live status reports visible and total block counts. Lessons within the first 80 blocks retain the existing continuous Paper layout.
- App v802 / CSS v647 / service-worker cache v826. `node --check` passed for `src/app.js` and `src/sw.js`; static release packaging succeeded.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `214cca06e4ee7d25789dff11c2bcf040ad8bf4c6d8b3395f6825095556598819`.

## Paper block move boundaries — 2026-11-10

- Disabled Move up for the first block and Move down for the last block. These controls now expose unavailable moves directly instead of presenting an enabled action that only produces an edge warning.
- App v803 / CSS v647 / service-worker cache v827. `node --check` passed for `src/app.js` and `src/sw.js`; static release packaging succeeded.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `46167f797b7faef334335ac827ea02f38614a7b58f03086b141dba8823a755a0`.

## Learner image zoom — 2026-11-10

- Added an in-page enlarged view for attached learner images, including a close link. The image element is reused rather than embedding a second copy of its data URL; learner images use lazy loading and asynchronous decoding.
- App v804 / CSS v648 / service-worker cache v828. `node --check` passed for `src/app.js` and `src/sw.js`; static release packaging succeeded.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `179c75ebafc15b3bb1fd0a78ac19dd8bf877bb8e020113f546f6f09f651b9e74`.

## Audio chapters and playback speed — 2026-11-10

- Audio blocks now store up to 100 timestamped chapters with stable IDs. Authors can add, rename, timestamp, and remove chapters in Media; learner preview and standalone exports expose chapter seeking and a keyboard-operable 0.5×–2× playback-speed selector.
- App v805 / project model v645 / CSS v649 / service-worker cache v829. `node --check` passed for `src/app.js`, `src/project-model.js`, and `src/sw.js`; static release packaging succeeded.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `9aba6088ab3f893928217542532947cf0d5c1392ecba4a189a92c516500da4d7`.

## Video chapters and playback speed — 2026-11-10

- Added video chapter authoring to the video workspace as a separate navigation list from interactive checkpoints. Learner preview and standalone exports now expose video chapter seeking and the shared playback-speed selector; checkpoint prompts and pause behavior remain distinct.
- App v806 / project model v646 / CSS v650 / service-worker cache v830. `node --check` passed for `src/app.js`, `src/project-model.js`, and `src/sw.js`; static release packaging succeeded.
- Package build: 300 files, 41 SBOM components; ZIP SHA-256: `9a0ff431627e034098b78c2d377e2eba69267edf6a0859edfc292bacd43ec269`.


### v807 · Conditional reveal

- Added a Conditional reveal block with a same-lesson knowledge check selector and answered/correct conditions. Learner preview reveals the content after submission and announces the change; exported static pages restore and apply the same rule using the course progress state.
- Added project validation for the trigger and condition.
- App v807 / project model v647 / CSS v651 / service-worker cache v831. Static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `d92ff982c2c55a176c4ec363ab1d206f98af61e2a145f00fcde4bce119e2357b`.


### v808 · Conditional reveal preview restoration

- Rebuild learner-preview reveal visibility from the saved attempt when restoring local preview progress. Resetting learner progress now clears revealed blocks along with answers and attempts.
- App v808 / project model v647 / CSS v651 / service-worker cache v832. Static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `5d3eb801b2b60af9eab37d38cf7ca5a4a77ca9eb82fb7f3d339617a771c38994`.


### v809 · Conditional reveal rule re-evaluation

- Reveal visibility now uses one rule evaluator based on the selected same-lesson question, saved attempt count, and passed state. Changing the trigger or answered/correct condition immediately updates the author preview and hides content when the edited rule no longer matches.
- App v809 / project model v647 / CSS v651 / service-worker cache v833. Static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `8060980159d74798b9f183a32d76b8cc6f581f4a6074db9fe568b34bee2cca59`.


### v810 · Numeric and long Hunspell compound-rule groups

- Extended the bounded COMPOUNDRULE parser to support grouped expressions and alternatives with UTF-8, long, and numeric flags. Long flag tokens remain pairs; numeric flags remain parenthesized decimal values. The parser retains term, nesting, syntax-node, automaton-state, and runtime matching limits.
- Updated spelling coverage descriptions and quality-report metadata to reflect the newly supported grouped alternatives. `SYLLABLENUM` remains unsupported.
- App v810 / spelling worker v677 / CSS v651 / service-worker cache v835. Static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `7f6a2cff23b864dc804ac6dc1772e0cae1330e9b4d06e7551c8cdcb4dd8c8d6a`.


### Static release asset-version gate

- Expanded `scripts/build-static-release.ps1` to compare every versioned local JavaScript and CSS URL referenced by `index.html` or `app.js` against the exact service-worker shell entry. This includes dynamically created workers such as the offline spelling worker and prevents a package with a stale worker query from passing the release build.
- Updated the static-hosting guide to describe the wider check. `pwsh -File scripts/build-static-release.ps1 -Force` succeeded: 300 files, 41 SBOM components; app v810 / CSS v651 / worker v677 / cache v835. ZIP SHA-256: `b7ed3f1023b153a834cd342e11ca9f4a5e193466347a7c4f651064ef359d2c92`.


### Static release gate coverage follow-up

- Expanded the versioned-reference scan from `index.html` and `app.js` to every first-party JavaScript file outside `vendor/`, so future first-party modules and workers are covered automatically. Vendor bundles remain governed by the declared inventory and shell-file checks.
- Static release build succeeded: 300 files, 41 SBOM components; app v810 / CSS v651 / worker v677 / cache v835. ZIP SHA-256: `bff8ac54e6e55cd55491ae8537edcf12b8125fdc73013169bb00fee546a0a0dc`.


### v811 · Scenario transition xAPI statements

- Hosted xAPI learner exports now map existing scenario transition events to `experienced` statements whose activity IDs identify the scenario and destination scene. The author-preview statement inspector also includes scenario transitions and persists a stable statement ID on each local event.
- App v811 / project model v647 / CSS v651 / service-worker cache v836. Static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `9bc0659ca1b1381d7aa231f3a149de3b1ad910c1ea6bd1df4f48cfd46b30b638`.
- The xAPI mappings were source-checked and syntax-checked; no live LRS validation was performed.

### v812 · Scenario completion events

- Generated learner exports and author preview now emit one `scenario-completed` event when a run enters an end node. Restart permits a new completion event on the next run. Hosted xAPI reports `completed` against the scenario activity, and the local xAPI statement inspector assigns and persists a statement ID.
- cmi5 retains its existing AU/course completion lifecycle; scenario-specific completion is not emitted as an additional cmi5 statement.
- App v812 / project model v647 / CSS v651 / service-worker cache v837. Static release packaging succeeded; no live LRS/LMS validation was performed.


### v814 · Human-readable quality report follow-up

- Added standalone HTML quality-report download next to the existing JSON report in Review and Publish. Both formats now use a shared report snapshot; HTML summarizes coverage and limitations, findings and locations, review evidence, acknowledgment, publication history, and the explicit non-conformance statement.
- App v814 / project model v647 / CSS v651 / spelling worker v677 / service-worker cache v839. The HTML report now also summarizes open/reviewed counts and latest package details.

- `node --check src/app.js` and `node --check src/sw.js` passed. `pwsh -File scripts/build-static-release.ps1 -Force` succeeded: 300 files, 41 SBOM components, app v814 / CSS v651 / service-worker cache v839. ZIP SHA-256: `fa2424dd4fd79813aecb75509f3901857055eb643ece73f3b0d4ffe12a6142c2`. Browser download/render review of the new HTML report remains outstanding.


### v815 · Persistent Paper outline visibility

- Paper now lets authors hide and restore the course outline. The setting is saved with local UI preferences and applies to both desktop sidebar and narrow horizontal outline layouts. The toggle remains available when hidden, restores focus after rerender, and announces its new state.
- App v815 / CSS v652 / project model v647 / spelling worker v677 / service-worker cache v840. `node --check` passed for `app.js` and `sw.js`; static release packaging succeeded: 300 files, 41 SBOM components. ZIP SHA-256: `61aa23c8ca19eff36cddfe0b62e052780a31f91409f6b85d417503b5592e691d`. Browser interaction and persistence were not manually exercised.

### v816 · Hungarian compound syllable adjustments

- The local Hunspell worker now recognizes `LANG hu` with character flags and applies Hungarian root `I` without `J` syllable correction, the `SYLLABLENUM` suffix-class adjustments (`c`, `J`, `I`), second-suffix syllable subtraction, and the extra compound word weight for prefixes with more than one configured vowel. Root metadata is retained for both role-based compounds and `COMPOUNDRULE` parts. `SYLLABLENUM` with non-Hungarian or long/numeric flags remains reported as unsupported; other advanced Hungarian morphology remains unsupported.
- Compared the implemented adjustments with Hunspell `affixmgr.cxx` and its `hunspell(5)` option descriptions. `node --check` passed for `spelling-worker.js`, `app.js`, and `sw.js`. `pwsh -File scripts/build-static-release.ps1 -Force` succeeded: 300 files, 41 SBOM components; app v816 / CSS v652 / worker v678 / service-worker cache v842. ZIP SHA-256: `0dd8d26fa3fbedae6c32f2a780ba1ad860c03f0487674165d43e34f87f2ee29b`. No behavioral test or Hunspell conformance run was performed. The local browser automation surface could not load the localhost preview.

### v817 · Component catalog keyboard patterns

- Added interactive ARIA tab samples with Arrow, Home, and End navigation, plus a native modal sample that dismisses with Escape and restores focus to its opener. The examples do not write course state. Added responsive tab and dialog styling using the existing focus and theme tokens.
- `node --check` passed for `app.js`, `sw.js`, and `spelling-worker.js`. `pwsh -File scripts/build-static-release.ps1 -Force` succeeded: 300 files, 41 SBOM components; app v817 / CSS v653 / spelling worker v678 / service-worker cache v843. ZIP SHA-256: `06888203f982a54a3fc7658453a97e0d5739e81e764bdec316536d2fa46c5cee`. No tests were added or run. Browser interaction was not verified because the local preview remains unreachable to available browser surfaces; systematic review of every rendered component state remains outstanding.

### v818 · Authoring accessibility scan states

- Expanded the offline authoring axe scan to check every route at desktop and mobile widths with disclosures collapsed and expanded, each authoring tab selected in turn, and each authoring dialog open. Findings and incomplete checks retain their viewport/state context; prior authoring scans are marked stale and can be rerun.
- `node --check` passed for `app.js` and `sw.js`; static release packaging succeeded. App v818 / CSS v653 / service-worker cache v844. No tests were added or run. Browser interaction was not verified because the local preview remains unreachable to available browser surfaces. The axe scan remains automated issue discovery, not a conformance audit; all rendered states still need systematic human review.

### v819 · Native dialog scan coverage correction

- Corrected authoring-state discovery and reset to include native `<dialog>` elements alongside explicitly role-tagged dialogs. The component catalog sample is now included in the open-dialog scan pass.
- `node --check` passed for `app.js` and `sw.js`; the static release build is recorded below. Browser execution of the axe scan remains unverified in this environment.
- Release: app v819 / CSS v653 / service-worker cache v845; 300 files, 41 SBOM components. ZIP SHA-256: `68384377015d5adcbc84f278d1f95b3f7e15459e598cd5a4e75478758786ddba`. No tests were added or run.

### v820 · Isolate authoring tab scan state

- The authoring axe state preparer now changes selection and panel visibility only within the selected tab's own `tablist`, preserving other tab widgets' initial states during each pass.
- `node --check` passed for `app.js` and `sw.js`. Static package built: 300 files, 41 SBOM components; app v820 / CSS v653 / cache v846. ZIP SHA-256: `c493fd46a13ce0d43e9ae813096dab41af96349a869e578a93952b57d695afe0`. No tests were added or run; browser scan execution remains unverified.

## Static release source-path containment — 2026-11-10

- The static release builder now rejects filesystem reparse points anywhere under `src/`, preventing release inputs from being linked outside the declared static source tree. No reparse points were present in the current source tree.
- `pwsh -File scripts/build-static-release.ps1 -Force` succeeded: 300 files, 41 SBOM components, app v820 / CSS v653 / cache v846. ZIP SHA-256: `c493fd46a13ce0d43e9ae813096dab41af96349a869e578a93952b57d695afe0`. This run validates the present package; the rejection path was reviewed, not exercised with a synthetic link. No test was added or run.

### v821 · Question Bank reference alignment

- Compared `bankView()` with the specified layout. Removed the redundant lesson selector and duplicate “Add to lesson” row action; each row now presents one “Edit” action and the heading presents “New question,” matching the supplied reference hierarchy. Editing still creates the bank item as a new lesson question in the currently selected lesson.
- `node --check src/app.js` passed. Static release build succeeded with 300 files, 41 SBOM components; app v821 / CSS v653 / service-worker cache v847. No tests were added or run; live browser comparison remains unavailable in this environment.

### v822 · Edit reusable bank questions directly

- Question Bank quiz items now open the bank record in the question editor instead of creating a lesson copy. “Back to question bank” returns to the list; “Update bank question” records the version update. The same editor preview remains interactive, while “Test as learner” is omitted for a bank-only item that is not part of a lesson. Matching and sequence bank items continue to use their existing lesson-copy editing path.
- `node --check src/app.js` passed. Static release build succeeded with 300 files, 41 SBOM components; app v822 / CSS v653 / service-worker cache v848. No tests were added or run; browser interaction remains unverified.

### v823 · Bank preview context copy

- The quiz editor now explains that a reusable bank question is not yet part of the learner export until it is added to a lesson. This avoids showing lesson-export copy while editing an unattached bank record.
- `node --check` passed for `app.js` and `sw.js`. Static release built: 300 files, 41 SBOM components; app v823 / CSS v653 / cache v849. ZIP SHA-256 is recorded in `dist/lessonglyph-static.zip.sha256`. No tests were added or run; browser interaction remains unverified.

### v824 · Course publication identity and version

- Added a validated, project-persisted course version in the Publish screen and exposed the stable project/course ID. Version changes alter the revision identity and package-size cache, appear in learner HTML metadata and the publication audit, and populate SCORM manifest versions and cmi5 course description metadata. SCORM 1.2 now uses a project-specific manifest identifier. cmi5 course, AU, and objective UUIDs are deterministic from the project ID rather than changing on every export.
- `node --check` passed for `app.js`, `project-model.js`, and `sw.js`. Static packaging is recorded below. No tests were added or run; browser and LMS/cmi5 runtime verification remain outstanding.
- Release: 300 files, 41 SBOM components; app v824 / project model v648 / CSS v653 / cache v850. ZIP SHA-256: `6906c3f8e5f39e39c3493435d4bc67be61bb5afc73535eef81bc6861b75a09c9`.

### v825 · Publish version change feedback

- Changing the course version now updates its visible summary, recalculates package size, invalidates an old accessibility acknowledgment, and prevents export while the version field is invalid.
- `node --check` passed for `app.js`, `project-model.js`, and `sw.js`. Static release built below. No tests were added or run; browser/export runtime verification remains outstanding.
- Release: 300 files, 41 SBOM components; app v825 / project model v648 / CSS v653 / cache v851. ZIP SHA-256: `3a570d61e45a0d799b2f872dadcd6030496fd650d0771960ad27523dedbaf3fc`.


### v826 · Configurable course identifier

- Added a validated absolute course identifier setting (HTTPS, HTTP, or URN), defaulting to a URN derived from the stable project ID. The identifier participates in revision identity and publication acknowledgment invalidation, and is included in learner HTML metadata, SCORM manifest identifiers, xAPI/cmi5 identity, and audit records.
- Updated README guidance and advanced app/project-model/service-worker versions. `node --check` passed for `src/app.js`, `src/project-model.js`, and `src/sw.js`. Static release built with 300 files and 41 SBOM components; ZIP SHA-256: `7c77e23fe755e948c9aebd7c2dd76480364451dddf2243274a41ca5300e13915`.


### v827 · Course identifier validation

- Tightened course identifier validation in both project schema and Publish UI. HTTP(S) values must parse as absolute URLs with a host and no embedded credentials; URN namespace identifiers must follow the alphanumeric/hyphen syntax.
- Release: 300 files, 41 SBOM components; app v827 / project model v650 / CSS v653 / cache v853. ZIP SHA-256: `f618baf4c2b8d56b5d819eab34785aa26ceee6f2c446a50eb713cf3e3212fffc`.


### v828 · Starter templates keep independent identities

- The Review practice and reference course templates now receive fresh project IDs and matching default course URNs. Blank and built-in project constructors initialize course identity directly, so a newly created project never temporarily relies on a Publish-only fallback.
- Release: 300 files, 41 SBOM components; app v828 / project model v651 / CSS v653 / cache v854. ZIP SHA-256: `da26af509395e72c04770b4bcecf026077075db74f87c574b015c714c9ca8155`.


### v829 · Course setup with learning outcomes

- Blank and template creation now share a setup dialog for course name and one-or-more learning outcomes. Existing template objectives are prefilled and retained when unchanged; new outcomes become course objectives with stable IDs and usable activity tags. The initial New course screen remains visually unchanged until an author selects a creation path.
- Release: 300 files, 41 SBOM components; app v829 / project model v651 / CSS v653 / cache v855. ZIP SHA-256: `ebba5575a9a9cd38fd243e079901b606c271d4b3cc0681c2f2c4a1d301a3d31d`.


### v830 · Course setup save recovery

- If saving the currently open course fails while creating a new course, the prepared name and outcomes stay available. The save dialog can return to setup or retry the current local save and then resume setup.

### v831 · Keep save recovery reachable

- Closing the save-failure dialog returns to the prepared course setup when that candidate is still pending, so the author can cancel or retry without losing their entered course name and outcomes.
- Release: 300 files, 41 SBOM components; app v831 / project model v651 / CSS v653 / cache v857. ZIP SHA-256: `13a4f14ccce129fa2b1acce693f309d760e5e497acb80dd94348d144fdeb5c69`.


### v832 · Preserve objectives when adding outcomes

- Course setup now assigns existing outcome labels before reusing any remaining template objective by row position. Adding an outcome ahead of existing ones creates a new objective without stealing an existing objective ID or its activity mappings.
- Release: 300 files, 41 SBOM components; app v832 / project model v651 / CSS v653 / cache v858. ZIP SHA-256: `d9a03145e5ee13cc849a4fe2c32b7720af4a88ad13f4e0c691bf7b70736ae9ce`.


### v833 · Hosted xAPI diagnostics

- Added a collapsed, local-only delivery diagnostics disclosure to hosted xAPI learner pages. It shows the current queue and recent acknowledged statement payloads, masks actor identifiers, registration IDs, and free-text responses by default, and omits endpoint paths, query strings, and authorization data. An on-screen toggle can reveal the sensitive statement fields for support.


### v834 · Preserve escapes in generated xAPI runtimes

- Corrected template-string escaping in the hosted xAPI and cmi5 generated scripts. Added syntax-only validation of the emitted learner scripts for xAPI 1.0.3, xAPI 2.0, and cmi5; no LRS or LMS behavior was exercised.


### v835 · Validate emitted xAPI and cmi5 scripts

- Corrected the cmi5 resume snapshot restore block boundary, which had left learner progress restoration outside its function. The generated xAPI 1.0.3, xAPI 2.0, and cmi5 scripts now receive parse-only syntax checks.
- Release: 300 files, 41 SBOM components; app v835 / project model v651 / CSS v653 / cache v861. ZIP SHA-256: `0f67ab78c1740813483fcf5f3184a06f2baeb501c95b79a38e1d1c3d3243df87`.
- Follow-up parse-only checks also passed for the generated SCORM 1.2 and SCORM 2004 runtimes; no LMS launch or interoperability behavior was exercised.


### v836 · Extend approved package output contracts

- Bumped the approved hotspot and timeline declarative package manifests and refreshed their catalog SHA-256 values. Their output declarations now include hosted xAPI 1.0.3, xAPI 2.0, and cmi5 alongside HTML5 and both SCORM versions, matching the existing built-in learner renderers.
- Updated manifest validation to accept only the six implemented output identifiers. Package review remains declarative: it verifies exact catalog bytes and does not run third-party JavaScript.
- `node --check src/plugin-manager.js` passed. A direct catalog integrity check confirmed both approved manifest hashes, versions, and all six output declarations. Static release build succeeded: 300 files, 41 SBOM components; app v836 / project model v651 / CSS v653 / cache v862. ZIP SHA-256: `357461d240437fe21bc4109eeee35bea3b565760c61e3cda2164adde55a025ea`.
- This verifies package metadata and packaging only. It does not certify hosted xAPI/cmi5 behavior or constitute third-party renderer SDK support.


### v837 · Add an interactive knowledge-check state sample

- Expanded the Component catalog with an isolated, keyboard-operable knowledge-check walkthrough. It demonstrates selection, retry, correct and incorrect feedback, attempt exhaustion, score feedback, and reset. Status changes use a polite live region, and the sample does not write course or learner progress.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release build succeeded: 300 files, 41 SBOM components; app v837 / project model v651 / CSS v653 / cache v863. ZIP SHA-256: `f86cdb0af309df654f0c81a377c8aa57dd5c0b4d3c9426425e8c4bbad9713303`.
- This adds one representative state walkthrough; systematic manual accessibility review across every component, screen reader, zoom, and rendered theme state remains outstanding.


### v838 · Clarify Studio scene actions on mobile

- Compared the specified layout with the latest saved mobile capture and traced the scene action markup. The ghost-button specificity allowed mobile scene actions to lose their visible borders. Increased the targeted selector so Edit scene, Edit decision logic, and Test scene keep their outlined, touch-visible button treatment.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release build succeeded: 300 files, 41 SBOM components; app v837 / CSS v654 / cache v864. ZIP SHA-256: `ca3a7daa9975ba333d60145556f65a900eb6c5404cda56106407416eb290fe2d`.
- This is a source-level style and build verification; the current browser rendering was not re-captured.


### v839 · Add keyboard scene ordering to Studio

- Implemented the SceneStrip move controls required by the UI specification. Named Up/Down buttons reorder non-start scenes in the saved graph, keep terminal outcomes in their existing positions, disable moves at the boundaries, announce the new position, and restore focus to the moved scene. The selected scene is now marked with `aria-current="step"`.
- Updated README implementation notes. `node --check src/app.js` and `node --check src/sw.js` passed. Static release build succeeded: 300 files, 41 SBOM components; app v838 / CSS v655 / cache v865. ZIP SHA-256: `4fef3ca6b722741f29b09c897b44e811571fb08472c7005436ae343f8bdf118c`.
- Browser and screen-reader interaction were not exercised in this environment.


### v840 · Support Dutch compound pattern flags

- Extended the offline Hunspell worker’s `CHECKCOMPOUNDPATTERN` parser to support character-boundary strings, optional long/numeric/aliased flag requirements, and inline comments. It retains distinct affix-flag variants per compound form so a flag on a homonym does not leak to another form. The bundled OpenTaal Dutch dictionary uses these rules; stem-only `0` patterns and replacement-form rules remain reported as unsupported.
- Updated Dutch dictionary notes and their pinned SHA-256 entries. `node --check` passed for the spelling worker, app, and service worker. Static release build succeeded: 300 files, 41 SBOM components; app v839 / CSS v655 / cache v866. ZIP SHA-256: `7f9712269ed02bfe538a2b6fe0a04d6c670f689718b2c4802eb1970fd487e621`.
- No Hunspell conformance test suite was run; this is a bounded implementation of the documented pattern subset, not full Hunspell parity.

### v841 · Group large course outlines in one pass
- The multi-module Paper outline now indexes lessons by module in one pass per render. Previously each module rebuilt and filtered the complete lesson array, repeating work as module and lesson counts grew. The outline still renders up to 80 lessons per module, includes the active lesson, and preserves search, module collapse, ordering, and keyboard-accessible load-more behavior.
- The existing 500+ lesson scalability requirement is only partially addressed: rendering is chunked and grouping is linear, but no large-course browser benchmark or full virtualization has been completed. App and service-worker shell versions advance to v840 / v867; CSS remains v655. No course data was changed and no automated tests were run.

### v842 · Match the single-module Paper outline reference
- Compared the specified layout with the current Paper capture. Content width, title position, and lesson spacing closely match; the current capture added a redundant `CORE CONCEPTS` group row and an `Add module` footer action that are absent in the supplied single-module reference.
- The Paper outline now omits module group controls and the Add module footer action when a course contains only one module. Multi-module courses retain collapsible module headings and the Add module action; lesson ordering, search, pagination, and module assignment are unchanged. Updated README behavior notes. This is a source/layout comparison; no refreshed browser capture was available. App and shell advance to v841 / v868; CSS remains v655. No automated tests were run.

### v843 · Enforce stem-only Hunspell compound patterns
- `CHECKCOMPOUNDPATTERN 0[/flag] [/flag]` rows are now parsed and checked only when both compound components are unmodified dictionary stems. Root and affix-derived forms retain separate compound metadata, so a stem-only restriction cannot incorrectly reject an otherwise allowed affixed form. Optional flag conditions continue to apply to their corresponding components. Replacement-form rows remain explicitly unsupported.
- Updated the Hunspell support notes and Dutch dictionary documentation. Hunspell documents `0` as limiting the rule to unmodified stems ([manual](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5)). Source-level change; no conformance suite was run. Spelling worker advances to v680, app remains v841, and shell cache advances to v869. No course data was changed and no automated tests were run.

### v844 · Keep Studio scene cards compact at rest
- The supplied desktop and mobile Studio references show clean scene cards without persistent reorder rows. Move-earlier and move-later controls now overlay the card corner only while its card is hovered or focused; they remain in keyboard tab order and appear when focus enters the card. Reduced-motion preference disables their fade transition.
- This keeps the reference card strip compact while preserving the explicit accessible reordering actions. CSS advances to v656 and shell cache to v870; app remains v841. Source/layout review only; no updated browser capture or automated tests were run.

### v845 · Localize the Publish language summary
- The Publication summary now displays the course language by name with its region (for example, `English (US)`) instead of exposing the raw `en-US` tag. The canonical BCP 47 tag remains unchanged in course data and exports; custom language tags use the browser's language-name data with a region code when present.
- This brings the mobile and desktop summary closer to the specified layout while making the language easier to scan. App and shell advance to v842 / v871; CSS remains v656. `node --check` and static release packaging follow; no course data was changed.

### v846 · Report ignored Hunspell suggestion directives
- The parser now reports `PHONE`, `MAP`, `TRY`, `BREAK`, `KEY`, `WARN`, `MAXCPDSUGS`, `MAXDIFF`, and `WORDCHARS` when they appear in an installed dictionary. The worker still ignores those directives, but the language-pack warning now names them so authors can see that phonetic ranking, related-character suggestions, token-boundary handling, or related suggestion settings differ from full Hunspell behavior.
- The directive inventory covered every bundled `.aff` file and found these ignored options in the English, Dutch, Spanish, French, German, and Persian packs. Updated the support notes. Spelling worker advances to v681 and the service-worker cache to v872; app v842 / CSS v656 remain. `node --check` and static package construction follow; no dictionary data or course content changed.

### v847 · Honor large Hunspell COMPOUNDMIN values
- Hunspell defines `COMPOUNDMIN` as the minimum length for every compound part, with a default of three ([manual](https://github.com/hunspell/hunspell/blob/master/man/hunspell.5)). The parser had silently capped larger values at 32; it now honors values through the worker's 256-character compound bound, avoiding false acceptance of short components for custom dictionaries.
- Updated the static-hosting support notes. Spelling worker advances to v682 and the service-worker cache to v873; app v842 / CSS v656 remain. `node --check` and static package construction follow; no dictionary or course data changed.

### v848 · Explain unsupported Hunspell options to authors
- The spelling settings warning now groups unsupported Hunspell options by directive, lists affected dictionary locales, and explains the feature area each option controls (for example, phonetic suggestions or word-boundary handling). This replaces the opaque option-and-locale list while retaining the notice that results may differ from full Hunspell.
- Corrected the static-hosting notes: the worker supports Hungarian `LANG hu` `SYLLABLENUM` adjustments and reports that directive unsupported for other languages. App advances to v843 and service-worker cache to v874; CSS v656 and spelling worker v682 remain. `node --check` and static package construction follow; no course or dictionary data changed.

### v849 · Clarify the learner package and audit boundary
- The latest export audit panel now identifies the audit as a separate file and explains that publication review evidence is saved with the authoring course but is not included in the learner package. The learner HTML builder already assembles its document from learner-facing lesson markup; this makes the separate audit boundary visible before authors download or share the report.
- `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v844 / CSS v656 / shell cache v875. ZIP SHA-256: `000d5f8ac60d9c41eb15bbb6f65e8908b8bbd41a2c79d1a927cfded76831411c`. No browser interaction was run and no automated tests were run.

### v850 · Announce the scene that moved
- Studio now captures the selected non-terminal scene before swapping its position. The live announcement names that scene and its new displayed position; previously it named the displaced scene, which could mislead keyboard and screen-reader users.
- `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v845 / CSS v656 / shell cache v876. ZIP SHA-256: `ec08e8f74a588ba7f4689d0b24f48f44a47b2de4b9fd7636a2bffb8a8c648858`. The behavior was source-reviewed but not exercised with a screen reader; no automated tests were run.

### v851 · Announce the module that moved
- Fixed module reordering to retain the selected module reference before swapping. The live announcement now names the module that moved and its new position, matching the existing lesson reorder behavior and the corrected Studio scene reorder behavior.
- `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v846 / CSS v656 / shell cache v877. ZIP SHA-256: `2cf0eacb7d30bf80dd74d603564d08d560fc9a4ddce37a3f70e02cfd0c3d3193`. The interaction was source-reviewed but not exercised with a screen reader; no automated tests were run.

### v852 · Open and select image spelling findings
- Writing findings for image `alt` and `longDescription` fields now route to the image editor, open the containing details disclosures, focus the exact field, and select the flagged word. Previously those findings used the general Paper block focus path, which could focus a hidden decorative-reason control and leave the author away from the typo.
- Updated the README. `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v847 / CSS v656 / shell cache v878. ZIP SHA-256: `c7e83c123e32a0d7775b3b1e759d42ac6628493e42434d156aba88e747a7a562`. Source and accessibility routing were reviewed; the route was not exercised in a browser or screen reader, and no automated tests were run.

### v853 · Open and select scenario feedback findings
- Spelling findings in scenario-choice feedback now locate the owning decision and choice, select that scene in Studio, open the scene editor, focus the matching feedback field, and select the misspelled word. This completes the spec's exact-field navigation path for the quiz-option, image-alt, and scenario-feedback acceptance examples.
- Updated the README. `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v848 / CSS v656 / shell cache v879. ZIP SHA-256: `733cd21510c1ccca63ae00632da8f1f4608b3ee53a2a8d63ec50c321c8c2a8e3`. The route was source-reviewed but not exercised in a browser or screen reader; no automated tests were run.

### v854 · Yield while collecting spelling targets
- The offline spelling scan now walks targets through short UI-thread slices and yields to input between slices. A later edit invalidates the unfinished collection before it can post stale text to the worker; the worker remains responsible for dictionary matching and suggestions.
- Updated the README. `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v849 / CSS v656 / shell cache v880. ZIP SHA-256: `b92d652c5d84bce408731212f76b3e8500d186d0f003003968bffd8b959d2ba1`. Source-level behavior only; no slow-worker or large-course browser trial and no automated tests were run.

### v855 · Stream spelling checks in bounded batches
- The UI now sends collected text targets to the spelling worker in batches bounded by target count and text size, yielding between batches. The worker accumulates findings for the scan and reports once at the end; a newer edit cancels its prior job. This avoids cloning the entire course's text into one worker message and limits stale work after edits.
- Updated the README. `node --check src/app.js`, `src/spelling-worker.js`, and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v850 / worker v683 / CSS v656 / shell cache v881. ZIP SHA-256: `b88060ecf894ed9615a0ae00bded2ca3383775845aa52ac5c00cca50273776f2`. Source and build checks only; no browser latency test or automated tests were run.

### v856 · Cache spelling results and preserve word offsets
- The worker now caches relative spelling results by exact target text, requested locale, dictionary generation, project/personal terms, institutional terms, and common-rule set. The LRU cache is capped at 8 MB / 2,048 entries and clears when a dictionary installs or is removed. Reused results are mapped back to the current lesson/field path. Corrected findings to add each word's offset within the target to its segment base, so clicking a cached or fresh finding selects the right occurrence.
- Updated the README. `node --check src/app.js`, `src/spelling-worker.js`, and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; app v850 / worker v683 / CSS v656 / shell cache v881. ZIP SHA-256: `2f69a0ce42e576f691f3842771a38989f1e5ed32660f8eab5efe44ebb6826e08`. Source and build checks only; cache reuse and word selection were not exercised in a browser, and no automated tests were run.

### v857 · Make live spelling marks optional
- Added a browser-local Project settings preference for native browser spelling marks in authoring text fields. The preference does not affect the independent offline Writing review scan. Metadata and code fields keep their existing spelling behavior. The change handler resolves each field back to its owning block before toggling, so code editors remain excluded.
- App advances to v851 and service-worker shell cache to v882. `node --check src/app.js` and `src/sw.js` passed. Static release packaging succeeded: 300 files, 41 SBOM components; ZIP SHA-256 `4988a4a360581ff9b9c115f9fe920a3038d9547c4af46d7f190ce89d605cd606`. No course content changed. Browser interaction and automated tests were not run.


### v858 · Place spelling preference with language settings
- Moved the live spelling-mark option beside the offline language-pack controls in Course details so it is grouped with writing settings. The persisted preference and offline scan behavior are unchanged.
- App v852 / CSS v656 / service-worker shell v883. Syntax checks passed and the static release package rebuilt: 300 files, 41 SBOM components; ZIP SHA-256 `1498a6ceeb62e5e09f8dd956a19ae4475e102fb1902e6ef05e4d916a3564f789`. Source confirms the setting is in the visible Course details markup; current browser preview could not reload the updated localhost app, so the rendered position and interaction remain unverified. No automated tests were run.


### v859 · Yield during learner document assembly
- The learner document builder is now asynchronous and yields before base-page markup, between the base page and learner runtime scripts, and before the final assembly. Export and Accessibility scans await it; the SCORM simulator also awaits the shared builder. Cancellation checks run after each yield.
- README now describes the responsiveness boundary: rendering one exceptionally large block and final string replacements remain synchronous. App v853 / CSS v656 / service-worker shell v884. Syntax checks passed and the static release package rebuilt: 300 files, 41 SBOM components; ZIP SHA-256 `eeb8bb91ae49498f929e370265679dca36fbf6dbf75d2b2d240721c931730cf8`. Generated HTML equivalence, browser responsiveness, and cancel timing were not exercised; no automated tests were run.


### v860 · Keep learner exports on one course revision
- Async learner composition now carries the starting course revision through lesson rendering, page assembly, and size estimates. If an author edits the course while a build is paused at a yield, it stops with a course-changed message instead of combining old lesson markup with new page/runtime data. Existing user cancellation still uses the package-cancel path.
- App v854 / CSS v656 / service-worker shell v885. `node --check src/app.js` and `src/sw.js` passed; static package construction succeeded with 300 files and 41 SBOM components. ZIP SHA-256: `4b1cee5fa903e80e82dc28764a83da1b7dc6d5a6454d8490f8916073e8f7b7ba`. Output consistency under concurrent edits was source-reviewed but not exercised in a browser; no automated tests were run.


### v861 · Guard the complete ZIP export revision
- Extended the export revision guard through ZIP chunking and package audit/checksum work. Package jobs record the source course revision, and the shared active-job check now stops if that revision changes during any yielded package stage. The error explains that no package was created and the author should restart with the latest edits.
- App v855 / CSS v656 / service-worker shell v886. `node --check src/app.js` and `src/sw.js` passed; the static release bundle rebuilt with 300 files and 41 SBOM components. ZIP SHA-256: `e889861d2b965e58064aec941dda55216b68a06212a0865751feb9a08791f4c5`. Mid-pack edit detection and final audit consistency remain source-reviewed and were not browser-tested; no automated tests were run.


### v862 · Match Writing review reference copy
- Changed the Writing quality subtitle to the author-centered wording in the specified layout: “Improve spelling, clarity, and terminology without replacing your writing.” The offline scan and findings are unchanged.
- App v856 / CSS v656 / service-worker shell v887. Syntax checks passed; static release packaging succeeded with 300 files and 41 SBOM components. ZIP SHA-256: `2dae6d99c67673440ba0cc8da2d86bfb53a908b815fc5cddab16c82e84144286`. Text was compared against the reference; updated browser rendering was not captured and no automated tests were run.


### v863 · Keep mobile Review filters on one line
- The Review category filter row now scrolls horizontally at narrow widths and keeps each label unwrapped. This preserves the additional Content / assessment filter without making the other tabs wrap into uneven rows, following the single-line filter strip in the specified layout.
- App v856 / CSS v657 / service-worker shell v888. Syntax checks passed; static release packaging succeeded with 300 files and 41 SBOM components. ZIP SHA-256: `c79462c6d4ca973ca833ac5088f4ef5582099af768819fe298c4a75535f622a7`. Source and reference were compared; updated mobile rendering and keyboard scrolling were not browser-verified. No automated tests were run.

### v864 · Guard path-prefixed static hosting
- The static release builder now rejects common domain-root first-party resource references in fetch/worker/service-worker URLs, HTML asset attributes, JavaScript asset assignments, and CSS `url()` references. This enforces the documented relative-path deployment contract for builds; it does not verify a deployed URL prefix in a browser.
- Updated static-hosting and README CI descriptions. App v856 / CSS v657 / service-worker shell v888 are unchanged. Static packaging succeeded: 300 files, 41 SBOM components; ZIP SHA-256 `7e49971fc789e8b58e8bc1a38d3b663baf77ac81d90ef81e1bbac9bf9782a970`. No browser or automated tests were run.

### v865 · Use active session time in cmi5 outcomes
- cmi5 completion, pass/fail, and terminated statements now use the learner runtime's visibility-aware active-time clock, starting at the initialized statement. Hidden-tab time is excluded consistently; termination no longer starts its duration at the initial HTML load.
- README documents the timing behavior. App v857 / CSS v657 / service-worker shell v889. cmi5 durations and clock boundaries were source-reviewed; no LMS/LRS runtime verification or automated tests were run.

### v866 · Explain omitted Office package parts
- DOCX/PPTX import worker results now retain expanded part sizes and distinct omission causes for per-part, project media, image, audio/video, aggregate attachment, and attachment-count limits. Import review lists the package path, size, and reason for the first six media parts omitted by import limits; recovered unknown attachments also show expanded sizes. This improves recovery decisions without raising the existing safety or project media caps.
- Versioned the import worker URL and aligned the service-worker shell. App v858 / import worker v1 / CSS v657 / shell cache v890. `node --check` passed for app.js, import-worker.js, and sw.js; static package build succeeded with 300 files and 41 SBOM components. ZIP SHA-256 `4d7a74d77021aa1656e2afb803aa55de1e250e639827fb0dc3e67425856dab40`. No Office fixture or browser review was run.

### v867 · Locate unsupported Office chart data
- Word and PowerPoint import warnings for chart and diagram XML now include up to six package paths, expanded sizes, and the reason each part was not converted. This lets authors open the corresponding source data while reviewing the extracted lesson.
- App v859 / import worker v1 / CSS v657 / service-worker shell v891. `node --check` passed for app.js, import-worker.js, and sw.js; the static release package succeeded with 300 files and 41 SBOM components. ZIP SHA-256 `6f7a95005b5dbf9d0811225cbc5107eeb9bad907694b3c51c7121a8ed77d37c5`. No Office fixture or browser review was run.

### v868 · Prefill Office source credits
- DOCX/PPTX import now reads standard core `creator`, `source`, and `rights` values plus explicitly named custom attribution, source/citation, and license/reuse properties. Those values prefill editable lesson provenance fields; unknown property names are ignored, malformed optional metadata is reported without discarding readable lesson content, and the existing rights-review warning remains.
- Versioned the import worker URL and aligned the service-worker shell. App v860 / import worker v2 / CSS v657 / shell cache v892. `node --check` passed for app.js, import-worker.js, and sw.js; static package build succeeded with 300 files and 41 SBOM components. ZIP SHA-256 `2e19ac4ceafc4d094e6344900e9a964aab3168cc006521c8169de7da2f58a646`. No Office fixture or browser review was run.

### P6 Office credit-metadata bounds (v869)
- DOCX/PPTX `docProps/core.xml` and `docProps/custom.xml` are optional extraction parts capped at 256 KB before decompression into XML text. Oversized metadata is omitted while lesson content continues; import review names the omitted metadata class and size and directs authors to the retained original. README describes the cap and non-blocking behavior.
- Validation: `node --check` passed for `src/app.js`, `src/import-worker.js`, and `src/sw.js`; `scripts/build-static-release.ps1 -Force` produced the 300-file static ZIP with 41 SBOM components. App v861 / worker v3 / CSS v657 / shell cache v893. ZIP SHA-256: `13ec9de9293677cbf617221bf423856059a068024089a81bb891c3de64e7568b`.
- No Office fixture or browser review was run; oversized metadata warning behavior still needs a fixture-level check.

### P6 Package-level credits across DOCX sections (v870)
- Heading 1 splits now carry the DOCX package's parsed creator, source/citation, and rights/license values into each resulting lesson's editable provenance fields. This fixes later sections silently losing the same document-level credit metadata; PPTX already applies package credits to every slide section.
- Validation: `node --check` passed for `src/app.js`, `src/import-worker.js`, and `src/sw.js`; static release build produced 300 files and 41 SBOM components. App v862 / worker v3 / CSS v657 / shell cache v894. ZIP SHA-256 `d8abf1d01ed485eb18e1015dd7312c76c2df6d849f48d3c55f6328f7963fbbaf`. No DOCX fixture or browser import was run.

### P7 cmi5 State API save recovery (v871)
- Resume-state PUT requests now retry up to four times with bounded 600 ms / 1.8 s / 4 s backoff. During pagehide or explicit exit, snapshots up to 60 KB use Fetch keepalive in a single attempt; larger snapshots use the normal retry path because they exceed the conservative keepalive payload bound. The same state ID and payload are reused across PUT retries.
- Validation: `node --check src/app.js` passed; static release build is recorded below. Static bundle: 300 files, 41 SBOM components, app v863 / worker v3 / CSS v657 / shell v895; ZIP SHA-256 `ecdb19fbc7f72b2e9a277201977b3147c78316daa946f8f28ee58a89a15d58bf`. cmi5/LRS behavior remains unverified in a compatible platform.

### P7 Reject credentials in cmi5 URLs (v872)
- cmi5 launch validation now rejects endpoint, one-time token-fetch, and return URLs that contain URL username/password fields. This prevents credentials from being accepted in request URLs or carried into an LMS redirect.
- Validation: app and service-worker syntax checks passed; static build produced 300 files and 41 SBOM components. App v864 / worker v3 / CSS v657 / shell v896. ZIP SHA-256 `72a156a344b740640be5f61b00c894bd326fb00b284903b2e43744bf70cd013f`. This is source-level hardening; LMS launch behavior remains unverified.
### P9 Paper to Studio toolbar fidelity (v874)
- The Paper lesson toolbar now offers “Open Studio” for regular lessons consistently, including lessons where the selection is on a text or media block. This matches the reference workflow and lets authors enter Studio to add or edit an activity without first selecting an existing quiz/scenario block. The media library view keeps the action conditional on an activity being present.
- App v865 / service-worker shell v897. Validation: JavaScript syntax checks passed and static release packaging produced 300 files with 41 SBOM components (SHA-256 `9cb2729b55f66195a0fa4af1387776ed1218a8a0ad5d1374cd2d2926944282ac`). A clean-origin static preview then exposed “Open Studio” in the Paper toolbar and accessibility tree, matching the reference screen. The earlier same-origin preview was stale behind its old service-worker cache.

### P9 Name the outline action in content (v875)
- The course-outline icon action includes visually hidden text alongside its explicit accessible name; the icon-only visual reference is preserved.
- App v866 / service-worker shell v898. `node --check src/app.js` and `node --check src/sw.js` passed; static release packaging produced 300 files and 41 SBOM components (SHA-256 `7fc8ed2e6f2e8185d5e98d5dde65f331a9e4010bf6baf473491c4a7c44d1c277`). The accessibility tree still omitted the action name, so the accessible-name wiring was made explicit in the next revision.

### P9 Explicitly label the outline action (v876)
- The course-outline action now uses `aria-labelledby` to point directly at its visually hidden “Add lesson” text. This makes the accessible name source explicit while preserving the plus-only control shown in the reference.
- App v867 / service-worker shell v899. `node --check src/app.js` and `node --check src/sw.js` passed; static release packaging produced 300 files and 41 SBOM components (SHA-256 `a16b67c76d04f521ed7f6386a39b90093fd40058ce9b0389fb39c5a0dec9b46f`). In the clean-origin Paper preview, the accessibility tree still shows the outline action as an unnamed button despite the explicit `aria-labelledby` and hidden text; this remains an unresolved P9 accessibility finding.

### P9 Add a tooltip fallback for the outline action (v877)
- Added a native `title` matching the hidden label and accessible-name reference. This preserves the icon-only appearance while providing a browser tooltip and another naming fallback.
- App v868 / service-worker shell v900. `node --check src/app.js` and `node --check src/sw.js` passed; static release packaging produced 300 files and 41 SBOM components (SHA-256 `0a5c2beeb36bee6a2f429862630a2339dc2701cf20d45c55b594116867939048`). A clean-origin preview still reported this control as unnamed after the title fallback; the source includes both `aria-labelledby` and `title`, but the accessibility issue is not considered resolved.

### P9 Add a direct ARIA label to the outline action (v878)
- The add-action button now has a direct `aria-label` in addition to its hidden text, `aria-labelledby`, and title. This keeps the plus-only visual treatment and gives assistive technology a direct accessible name.
- App v869 / service-worker shell v901. `node --check src/app.js` and `node --check src/sw.js` passed; static release packaging produced 300 files and 41 SBOM components (SHA-256 `1f0ec733ecbc132fd7d9abcd8f29ea5d9c143b184d1874a3e24202049ccf0b3b`). The fresh Paper accessibility tree now reports “Add lesson.” It did not report the source-defined outline visibility toggle or Open Studio action, so their rendered presence remains unresolved.
- Release ZIP inspection confirmed root `index.html`, `app.js?v=869`, shell cache `lessonglyph-shell-v901`, and both toolbar action strings in the packaged `app.js` (302 ZIP entries including release metadata).

### P7 Reject xAPI authorization broker URL credentials (v879)
- The one-time xAPI authorization fetch URL now rejects embedded username or password credentials before making its POST request, matching the existing credential rejection for the LRS endpoint. This prevents credentials from being silently carried in a broker URL.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `ac6548ac91669da8c31165e2fb88e362fd324ee2fa8aa82aa266dfff08bc5b1d`), app v870 / service-worker shell v902.

### P9 Expose course-outline visibility as a toggle (v880)
- The Paper toolbar’s course-outline control now keeps the accessible name “Toggle course outline” and exposes its current hidden/shown state through `aria-pressed`, while its visible label continues to say “Hide course outline” or “Show course outline” as in the reference workflow.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `ebc62ef689ab5163412790c348a3786dc416a8f3a7a61e8fd5ecf49dd3778a54`), app v871 / service-worker shell v903. A browser accessibility-tree confirmation remains outstanding.

### P9 Match the flat Paper outline for one populated module (v881)
- Paper now displays collapsible module headings only when at least two modules contain lessons. A single populated module stays as a flat lesson list like the specified layout; module context remains available in each lesson's accessible name, and the Storyboard remains the place to manage empty modules.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `b4b43fd9d3dcc6e47e60c7f9351db89ebd3ba2923d81aa616309d0f509e68edb`), app v872 / service-worker shell v904. Rendered comparison remains pending because no LessonGlyph preview was available.

### P9 Keep the Review reference findings in a practice course
- Source review confirmed the specified layout is represented by the optional “Review practice sample” template: it adds the signal-path image/callout, a video with no captions, and a spelling example to produce accessibility and writing findings. The ordinary reference course remains clean for authors. The older `an earlier visual check` shows the ordinary course and therefore is not a like-for-like capture of the Review reference.
- This resolves the apparent seeded-finding mismatch at the data/template level. No browser rendering was performed, so visual matching of the practice template remains to be checked in a live preview.

### P9 Restrict Paper Studio entry to the selected activity (v882)
- “Open Studio” now appears only when the currently selected block is a quiz or scenario, and remains tied to that block's ID. This restores the UI specification's capability-based entry contract while retaining the reference Paper flow when its knowledge-check block is selected. This supersedes the unconditional toolbar behavior described in v874.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `188406e5e6ee2400afafa63905fb9da82b3d49d08e0d1b2c4fec4aa9ad8acdf7`), app v873 / service-worker shell v905. Browser interaction and same-block return behavior remain unverified in the unavailable preview.

### P9 Keep Studio bound to scenario blocks (v884)
- Removed the generic Studio entry from the Workspace sidebar and removed the question-block “Design in Studio” action. The Paper toolbar now offers Studio only for a selected scenario; quiz editing stays in the question editor. This intentionally differs from the specified layout, which show “Design in Studio” beside a quiz: the current UI specification's capability rule takes precedence, and Studio opens only for scenarios. The guided-tour action says “Open a scenario in Studio” and the existing scenario resolver binds it to a scenario block. This supersedes the quiz allowance recorded in v882 and the generic toolbar/sidebar behavior from v874.
- Updated README and agent handoff notes to match the UI spec. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `4b45a82d5fd69689ef9399c407ef9f23ff3dbb3472938d566b05108cfaf341c6`), app v876 / service-worker shell v908. Browser route and identity checks remain unverified.

### P9 Clear stale collapse state in a flat Paper outline (v885)
- When only one module contains lessons, Paper hides module headings to match the flat outline reference. Lesson visibility now also ignores any previously saved collapsed state for those headings, so deleting or emptying other modules cannot leave the remaining lessons hidden without a way to reopen them.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `c5cfc6f5b55e6a5a2cad0d25ee0ee2e29741338f1ec3c6fe954ba8414989fb88`), app v877 / service-worker shell v909. No browser interaction check was possible; the local preview remained unreachable from the browser surface.

### P9 Preserve the selected scenario when entering Studio (v886)
- Studio context now treats a non-legacy selected block ID as authoritative. If that ID is not a scenario in the active lesson, the resolver returns no context instead of opening a different scenario elsewhere in the course. The guided-tour shortcut explicitly finds the first scenario and sets its lesson and block IDs before navigation; legacy empty/`quiz` state can still use the existing fallback.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `704e4e00573398386370fda7af691c20f4a8409e4e8e722a1ef12beb9f10e3db`), app v878 / service-worker shell v910. Browser route/identity verification remains outstanding.

### P9 Bind question editing to the clicked quiz (v887)
- Paper's Edit question action now carries the quiz block ID. The question editor locates that block, sets both selected question and selected block state, and opens its lesson before rendering. This prevents multiple quiz blocks or a previous editor selection from silently opening a different question. The guided-tour shortcut now targets an actual quiz block; matching and sorting blocks no longer send authors to the quiz-only editor.
- Updated block-focus selectors for the ID-bearing action. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `b8e8458d1fd4a8475ee20c776a52136335b789a78d246774574bc5bbc0026611`), app v879 / service-worker shell v911. Pointer/keyboard interaction remains unverified in a live browser.

### P9 Scope quiz options to one selected block (v888)
- The Paper question renderer now highlights the quiz whose ID is selected. Its Options disclosure is bound to that quiz ID, so only one question panel can be open; every quiz has a unique panel ID, and the Options button exposes `aria-expanded` and `aria-controls`. Removed the unused legacy renderer that still contained the former global panel state.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `d8cd5e53fa88c6351ebdf1aedeb7bae93da4f568a76787ae7bd904cd1f502a0f`), app v881 / service-worker shell v913. Browser behavior and screen-reader announcement checks remain unverified.

### P9 Migrate the legacy Paper quiz selection to its block ID (v889)
- After project validation, startup clamps the saved lesson index and converts the legacy `selectedBlock: "quiz"` sentinel to the actual quiz block ID in that lesson (or clears it when no quiz exists). The ID-based selected styling and question editor now agree with first-run and older saved UI state.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `b0e091bf076615c9e88256cc152fffe381bfcd2268387371cb6b66aeccf5799a`), app v882 / service-worker shell v914. Browser rendering remains

### P9 Close quiz options when selection leaves its block (v890)
- The per-quiz Options disclosure now closes when pointer or keyboard focus moves to another block or outside block content. It hides the current panel immediately and resets the trigger's `aria-expanded`, preventing stale options from remaining open beside a newly selected block.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `3f65b261a7eeed6962f4c1279b12a06e362dda15fe56685becf47bcb08ecfde8`), app v883 / service-worker shell v915. Browser interaction remains unverified.

### P9 Keep the question editor and preview stacked on mobile (v891)
- Removed the mobile Edit/Preview tabs that hid one side of the question workspace. The authoring form and learner preview now both remain in the single-column layout at narrow widths, matching the specified layout and the spec's instruction to stack question editing at small sizes. Removed tab-only keyboard behavior and changed pane semantics to named sections whose labels match visible headings.
- `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `bbccf5186505407d4f9cae7eb11f488489d898da3d2e579d802a417d742c8ffe`), app v884 / CSS v658 / service-worker shell v916. Browser visual review and screen-reader review remain unverified.

### P9 Match the reference answer-list density on touch (v892)
- Answer-row Options disclosures now stay visually quiet on touch layouts until the row receives focus. Tapping the answer field reveals its reorder, duplicate, and delete actions; keyboard focus and screen-reader navigation reveal them as well. This preserves answer management while matching the uncluttered choice lists in the specified layout.
- `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `424a0b59d2e6638b9eaa6d5c245c6f50bf8a2fee594a99e55190434e4ae7c1f1`), app v884 / CSS v659 / service-worker shell v917. A loopback-only preview required elevated socket permission; the in-app browser then loaded the current Paper route and reported the selected scenario’s Open Studio and Design in Studio controls, with current CSS and app assets returning HTTP 200. A current visual review and touch interaction review remain outstanding.
- Follow-up v893 positions the answer Options disclosure outside the answer-row grid so its hidden state no longer reserves width on desktop or mobile. It appears on hover/focus, while the correct-answer badge retains its own grid space. `node --check src/sw.js` passed; static packaging produced 300 files and 41 SBOM components (SHA-256 `25dd1021dffe9832faacd319cab207141f3bfa96244290209d56d071851aefa2`), app v884 / CSS v660 / service-worker shell v918. A current Quiz visual review and touch interaction review remain outstanding.
- Publish route runtime review: `?screen=publish` loaded in the in-app browser; the accessibility tree exposed the format selector, identity/version and target mapping disclosures, revision-bound accessibility acknowledgment, JSON/HTML report downloads, the Standalone HTML5 generation action, license inventory download, and an interoperability status of “Not run.” The package size estimate settled at 59 KB. No package was generated; keyboard, visual layout, and LMS launch behavior were not assessed.
- Quiz answer actions now enter a second grid column only while a row is hovered or focused, keeping the idle answer input wide and preventing the revealed Options disclosure from covering the correct-answer badge. `node --check src/sw.js` passed; static packaging produced 300 files and 41 SBOM components (SHA-256 `56d44602c1de98e8bb208e8c558ecb08815a9a126ddf8b315a3247e907a0d8eb`), app v884 / CSS v661 / service-worker shell v919. Interaction and touch rendering remain to be checked in a current visual session.
- P9 Flow mobile scrollbar styling: overflow remains horizontally scrollable, but its scrollbar is hidden at narrow widths to match the specified layout; arrow-key navigation and the accessible ordered connection list remain available. `node --check src/sw.js` passed; static packaging produced 300 files and 41 SBOM components (SHA-256 `b16037140ff5de58dba3d72d72af80bcaf432b6c457aec8d3b5c1b39ef4dda10`), app v884 / CSS v662 / service-worker shell v920. Current mobile rendering is not available to verify.
- P10 Match the Home reference’s local-first notice (v885): the Recent work footer was aligned to the reference's local-first, portable backup, and demo notice. The demo disclaimer is superseded by v889 because the full specification says not to retain the reference implementation’s demo limitations in the working app. The older `an earlier visual check` is dated Nov 8 and does not represent the current source; today’s source layout already follows the reference spacing and action cards. Static packaging and runtime evidence are listed in the versioned entries below.
- P10 Home runtime follow-up: the current `?screen=home` route loaded from the static source; its accessibility tree exposed the expected header, creation/import/resume actions, recent project, and aligned footer copy. The server log confirms the stylesheet and versioned app script returned HTTP 200. The browser surface did not provide a visual review, so this does not verify pixel alignment.
- P10 Restore active component examples from the supplied catalog reference (v886): primary, secondary, quiet, and overflow actions are enabled as shown in the specified layout; action examples announce a local-only result, and the overflow control opens the Advanced settings disclosure with synchronized `aria-expanded`. Disabled and busy behavior remains represented in the dedicated state gallery. Updated the README summary to describe the current authoring/review/publishing scope. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `49c4b7c59e67ac4eb918926f36f8f654af05d2772020e9bc37b8f7df15f8133a`), app v886 / CSS v662 / service-worker shell v922. Current visual and keyboard interaction review remains outstanding.
- P10 Flow mobile capture freshness: `an earlier visual check` is dated Nov 8 and predates the current `flowView()` hierarchy. It shows Add scene and Add outcome as peer actions; current source makes Add decision primary and groups those less frequent actions under “Other step types,” consistent with the authoring guidance in `README.md`. Treat the old capture as historical, not as a current-build visual comparison.
- P10 Add a keyboard focus-ring sample to the Component catalog (v887): the state gallery now includes a visible instruction and focusable control so reviewers can inspect the global `:focus-visible` indicator by tabbing. This makes the existing authoring manual-review focus guidance actionable in the catalog without auto-focusing or changing course data. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `c4e4c367159e03536fa220d78ab90c3ae63c5d0656e1222f30ac84ac2c6c8d44`), app v887 / CSS v662 / service-worker shell v923. Keyboard and visual review of the new sample remains outstanding.
- P10 Bind focus guidance to its sample control (v888): the focus-ring sample now references its visible keyboard instructions through `aria-describedby`, and the README inventory includes the new focus and enabled-action examples. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `53e5d7ff44476eaeb93c235e15e620f0fd846c4a181fa4ab1e6efce4ac212d44`), app v888 / CSS v662 / service-worker shell v924. Keyboard and visual review remain outstanding.
- P10 Component catalog runtime follow-up: `?screen=elements` loaded from the current static source. The accessibility tree exposes enabled primary/secondary/quiet/overflow controls, the collapsed Advanced settings disclosure, the focus-ring sample and its instruction, and the distinct disabled/busy example. The versioned app script returned HTTP 200. This confirms rendered structure only; pixel alignment and actual keyboard focus behavior remain unverified.
- P10 Settings reference pass: source review of `settingsView()` confirms the the specified layout hierarchy—Course details and Local project management remain paired in the desktop grid, with Advanced course metadata collapsed. Locale, dictionary, browser spelling, backup/restore, storage, reminder, collaboration, and version-history controls extend the reference to meet the static-hosting requirements. No structural change was indicated; current-build pixel alignment was not captured.
- P10 Accessibility reference pass: the source retains the reference’s findings-and-publishing-summary hierarchy while adding evidence-required disposition on accessibility findings, revision-bound manual learner tasks, separate authoring-interface review notes, and local axe scans. These additions implement the full specification beyond the reference’s illustrative three-card sample. Automated checks and manual records remain explicitly non-certifying; current-build visual alignment was not captured.
- P10 Studio mobile reference pass: `studioView()` and the responsive rules retain the horizontal scene strip, learner-like stage, decision choices, and scene actions in the specified layout; keyboard scene reordering and grouped terminal outcomes remain available. `an earlier visual check` is dated Nov 8 and predates current source changes, so it is not current visual evidence. No structural change was indicated by source review; pixel alignment and touch/keyboard interaction remain open.
- P10 Replace the outdated Home demo disclaimer (v889): kept the reference's local-first and portable-backup messaging, and replaced “This interface is a demonstration, not a production file editor” with a truthful statement that courses can be edited and learner packages generated locally. This follows the specification’s instruction not to retain the reference implementation’s demo limitations. `node --check src/app.js` and `node --check src/sw.js` passed. Static release packaging produced 300 files and 41 SBOM components (SHA-256 `1d67e1723fd431d32bd9d70dc3326785c0083bf7e3150cf8999b9e12be9c3ca2`), app v889 / CSS v662 / service-worker shell v925. Current Home visual review remains outstanding.
- P11 Phase 5 graph layout controls (v890): Logic now has a collapsed Arrange node disclosure with bounded keyboard-operable directional controls. Moving to an occupied cell swaps the nodes; layout positions persist in the scenario data and participate in Undo. Layout metadata is bounded and unique during project validation, and the default auto-layout remains in use for untouched nodes. `node --check src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 300 files / 41 SBOM components (SHA-256 `3c2637d0b1fa7a7622cebafb5b6e8f10efccc87c4a328450fc41208ddd948b8a`), app v890 / CSS v663 / shell v926. Browser keyboard operation and current visual alignment have not been manually observed.
- P11 Phase 5 layout recovery follow-up (v891): the Arrange node disclosure now includes an undoable Reset to automatic layout action, so authors can recover the generated graph arrangement after manual changes. `node --check src/app.js` and `src/sw.js` passed. Static packaging produced 300 files / 41 SBOM components (SHA-256 `6432c5017f0a494c4f904b9dc336855f88dff75d3e3c6b91772ac6ac217b49d7`), app v891 / CSS v663 / shell v927; browser visual and keyboard review remains open.
- P11 Phase 5 direct graph keyboard movement (v892): Shift+Arrow now moves the focused node while plain arrow keys continue to move focus spatially; occupied cells swap, and the hidden help text documents both commands. Layout recovery and Undo remain available from Arrange node. `node --check` passed for app, project model, and service worker; static packaging produced 300 files / 41 SBOM components (SHA-256 `c37c15d9338d2c78bb890c55316738b40dd2ad7e25a0a6e1e76e14678e45fef4`), app v892 / CSS v663 / shell v928. Current visual and keyboard interaction still need browser review.
- P11 Phase 5 conditional scenario mini-map (v893): Logic now adds a collapsed SVG overview only for scenarios with more than 12 nodes; smaller graphs retain the exact reference layout. The map shows current node placement and saved connections, with the active node highlighted. `node --check src/app.js` and `src/sw.js` passed. Static release packaging produced 300 files / 41 SBOM components (SHA-256 `3c958e23a33df8bcb5a1557295468cff9c52b6be7b058d416e8bd170dc5401c9`), app v893 / CSS v664 / shell v929; browser visual and zoom review remains open.
- P11 Phase 5 graph zoom and pan (v894): Logic now has bounded 60–150% zoom controls, a reset to 100%, and a two-axis scrollable graph viewport. Zoom defaults to 100%, keeping the supplied Flow reference composition, and SVG connections scale alongside nodes. Keyboard instructions name the controls and scrollable region. `node --check src/app.js` and `src/sw.js` passed. Static package: 300 files / 41 SBOM components (SHA-256 `8e30bc2be7a9e3dd39809c3564729e70c2050b09434359d20aab27a5635ba95f`), app v894 / CSS v665 / shell v930. Current browser visuals, zoom scaling, and pan interaction remain unverified.
- P11 Phase 5 deterministic Studio Test replay (v895): the isolated sandbox can replay recorded variable edits and scenario choices from its latest start/reset boundary. It checks each step’s source/destination, guard availability, score, feedback, and resulting variables against the trace; on divergence it reports the first mismatch and restores the prior sandbox state. `node --check src/app.js` and `src/sw.js` passed. Static packaging produced 300 files / 41 SBOM components (SHA-256 `46d09c3630f4ae094146188e6ec958a86e4435e04b29bd4cc9fc30a6c63fc683`), app v895 / CSS v665 / shell v931. Browser interaction and visual alignment remain unverified.
- P11 Phase 5 Studio Test breakpoints (v896): authors can toggle a breakpoint on the selected Logic node; graph cards identify marked nodes. In the isolated test runtime, arriving at a marked scene suppresses its outgoing choices until the author selects Resume test path. Breakpoint metadata is type-checked by project validation and only affects Studio Test. `node --check src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 300 files / 41 SBOM components (SHA-256 `59a4b646f4f6f23cd1d6ad4eca3edad4d1ea9d138fa6e8d53de3c2cc6105a1c3`), app v896 / CSS v667 / shell v932. Browser interaction and current reference alignment remain unverified.
- P11 Phase 5 breakpoint trace follow-up (v897): reaching and resuming from a node breakpoint now add readable entries to Studio Test’s event trace; deterministic replay ignores debugger-only markers and continues validating learner transitions. `node --check src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 300 files / 41 SBOM components (SHA-256 `fea11010deababf2bc0c4b563577b451f377595d1c48541215854a0958ee1ef2`), app v897 / CSS v667 / shell v933. Browser interaction and current reference alignment remain unverified.
- P11 Phase 5 typed scenario condition groups (v898): decision guards now support authorable all/any groups of typed comparisons, while the declarative interpreter and validator accept bounded nested all/any/not expressions. Existing single-comparison conditions remain compatible. Author preview, screenshot targets, deterministic replay, and generated learner HTML follow the same group-aware expression semantics; deleting or changing a referenced variable updates group leaves. `node --check src/scenario-rules.js`, `src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 301 files / 41 SBOM components (SHA-256 `92b0eefbcd300f237084b4f903158a5b0894eb6ba4d633b03cd91d5077595ded`), app v898 / model v653 / CSS v667 / shell v934. Browser interaction and exported package runtime behavior remain unverified.
- P11 Phase 5 grouped-guard accessibility and migration follow-up (v899): condition controls now have explicit accessible names; deleting a variable prunes only affected leaves and preserves other nested conditions. Validation requires the editor’s root all/any group and continues to accept nested all/any/not expressions. Project-model and rule-helper cache URLs and the shell cache were bumped. `node --check src/scenario-rules.js`, `src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 301 files / 41 SBOM components (SHA-256 `0825287fd3e81fb8e834e981185857ba48017070a0a968af962816e1dc94af5e`), app v899 / model v654 / rules v3 / CSS v668 / shell v936. Browser interaction and exported package runtime behavior remain unverified; the user stopped the Windows browser-control session before it opened the preview.
- P11 Phase 5 negated comparison authoring (v900): condition rows now expose a named Negate checkbox that wraps the comparison in a typed `not` expression. Editing the leaf preserves negation; removing its variable prunes the expression through the variable migration helper. Author runtime, replay, validation, and export already use the recursive not evaluator. `node --check src/scenario-rules.js`, `src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 301 files / 41 SBOM components (SHA-256 `84618c1b75c536b1d98d17e725e10b13f925bda7d6673df6082ae503c71a1d56`), app v900 / model v654 / rules v4 / CSS v668 / shell v937. Browser UI and learner export runtime remain unverified because the Windows automation state capture timed out.
- P11 Phase 5 nested condition editor (v903): authors can add nested all/any groups, set each group’s matching mode, negate a comparison or subgroup, and remove nested expressions. Depth and node-count controls match project validation bounds; removing the last nested clause prunes empty groups. Accessible labels use one-based condition paths. `node --check src/scenario-rules.js`, `src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 301 files / 41 SBOM components (SHA-256 `172292c75ef797ce0b7b98ef2252719947ed8d34a885157d909fa85904efb6c4`), app v903 / model v654 / rules v7 / CSS v669 / shell v940. Browser visual and end-to-end author/export behavior remain unverified.
- P11 Phase 5 nested guard editor polish (v904): mixed all/any subgroup summaries now show parentheses, and the editor disables nested group creation when no course variables exist. `node --check src/scenario-rules.js`, `src/app.js`, `src/project-model.js`, and `src/sw.js` passed. Static packaging produced 301 files / 41 SBOM components (SHA-256 `ca38754198369b1f69ba3dfd4c7f9308608b4613ff72b2d36f3f209acf865944`), app v903 / model v654 / rules v8 / CSS v669 / shell v941. Browser interaction and visual review remain unverified.
- P11 Phase 8 local review note targeting (v906): the Collaboration workspace now attaches a new private note to the currently selected lesson and names that lesson above its note list, matching the supplied comments view and eliminating the extra selector that could save a note outside the visible list. No server or synchronization behavior is implied. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `bddc54367b23d6d375da6723833a4eb7abd4dac9a80cce78897c5e178091b040`), app v905 / model v654 / rules v8 / CSS v669 / shell v942. Browser interaction and visual review remain unverified.
- P11 Phase 8 local comment keyboard focus (v907): resolving or reopening a private lesson note now keeps focus on its updated control after the list rerenders; deleting a note moves focus to the comment field. This preserves keyboard position without changing note data or synchronization scope. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `0f2ba8542ac85d2bf436718b0a19554f496e2847e65d28a4b3212ada742ff04f`), app v907 / model v654 / rules v8 / CSS v669 / shell v943. Browser keyboard interaction and visual review remain unverified.
- P11 Phase 5 no-canvas scenario content editing (v909): the ordered Logic rule list now edits each node’s title and step description as well as its choices, guards, actions, and connections, using the same saved scenario records and autosave path as Studio. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `6df17bb55c07a5989727ae57d9719a4111b8e41bcb374e94736c9f0a6871119f`), app v909 / model v654 / rules v8 / CSS v669 / shell v945. Browser keyboard and visual review remain unverified.
- P11 Phase 5 no-canvas step management (v910): the ordered Logic rule list now reorders and deletes eligible scenario steps in addition to editing node content, with expanded-state persistence and focus restoration after list mutations. The start and terminal nodes remain fixed; the existing three-node graph minimum is enforced. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `d2772fe0b9ca1be6551d6ad6089d3833ba6d52e11f9bfe8798e30884e977559d`), app v910 / model v654 / rules v8 / CSS v669 / shell v946. Browser keyboard interaction and visual review remain unverified.
- P11 Phase 5 named step controls (v911): Move earlier/later and Delete step buttons in the ordered Logic list now expose accessible names that include the affected step title. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `e97b325f29110647131cb8f1a2cbbb458487e6d9274b3ee2a01d20f2cdb82540`), app v911 / model v654 / rules v8 / CSS v669 / shell v947. Browser screen-reader and visual review remain unverified.
- P11 Phase 5 screenshot target editing in the semantic list (v912): choice entries now expose the existing 0–100% horizontal/vertical hotspot controls when their scene has a screenshot. The shared update handler validates coordinates and keeps the learner’s text action list available. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `fff20b31db53435946380cabbd0239b6ec2cea6a7862cc770daab17b93e73e5a`), app v912 / model v654 / rules v8 / CSS v669 / shell v948. Browser interaction and visual review remain unverified.
- P11 Phase 7 SCORM simulator workflow access (v913): Publish exposes Run local SCORM simulation for SCORM 1.2/2004 selections and carries the selected version into the simulator. The simulator’s Back to publish action returns directly to package compatibility notes and checks. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `cf1420493e988cdde147f61bae3289f39356eb36004f84e557e4b0aeb4f4b9b0`), app v913 / model v654 / rules v8 / CSS v669 / shell v949. Browser interaction remains unverified; this local mock does not validate an LMS.
- P11 Phase 7 simulator navigation label (v914): the Publish action now says “Open SCORM simulator,” matching the setup screen it opens before authors choose options and start a run. `node --check src/app.js` and `src/sw.js` passed; the static release produced 301 files / 41 SBOM components (SHA-256 `226fbf68949d4bcbd2034ebba4bb01a2a4da87d899abb14f6b1f106599bfe50d`), app v914 / model v654 / rules v8 / CSS v669 / shell v950. Browser visual review remains unverified.
- P11 Phase 7 SCORM simulation recovery (v915): an unsuccessful simulated Initialize, SetValue, or Commit now reveals an inline recovery panel with a direct link to Publish checks and explicit local-mock limits. The panel resets before each run. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 files / 41 SBOM components (SHA-256 `0409001343ab051f38e0cb71e85f15a54226e77f592ebe6636c50dcb64b3827b`), app v915 / model v654 / rules v8 / CSS v669 / shell v951. Browser interaction and visual review remain unverified.
- P11 Review reference wording follow-up (v916): accessibility issue cards now label the image navigation action “Edit image,” matching the supplied Review reference while retaining the focused image-edit behavior. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 files / 41 SBOM components (SHA-256 `404a617d4e3c2cbdd3425fd711fade84cb5f0752bf720ba790c84c2a4a7a46f9`), app v916 / model v654 / rules v8 / CSS v669 / shell v952. Browser visual review remains unverified.
- P11 capability documentation audit (2026-11-14): reconciled README limitations with the current spelling worker and `docs/STATIC_HOSTING.md`; the README now identifies further Hunspell morphology as outstanding while preserving the implemented-feature boundary documented for compounds, affixes, conversion, and locale handling. No runtime files changed; the existing v916 static package remains current.
- P11 path-prefix release validation (2026-11-14): the static release builder now parses the web manifest, rejects absolute or escaping id/start_url/scope/icon URLs, requires a directory scope, and verifies each declared icon exists under src/. The static hosting guide and CI scope now describe this check. Static release build succeeded: 301 source files, 41 SBOM components, ZIP archive with root-level index.html and manifest.webmanifest and no src/ prefix (303 total ZIP entries); SHA-256 `93211156b91d7ea5a2d268fba666adca4bd1fbc486ceeafc81afa36bbd2d2b9b`, app v916 / CSS v669 / shell v952. Browser path-prefix launch remains unverified in this environment.
- P11 collaboration comment anchors (v917): private local notes can optionally target a block in the selected lesson. Cards identify the linked content and provide direct Jump to activity, Open asset, or Open video actions; existing lesson-only notes retain their Open lesson action. Notes continue to stay local and travel with .lessonglyph backups. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 source files / 41 SBOM components (SHA-256 `e7baf80e6a4ebb784b85903e5d49f219d65776f2ce6d28b9b83b39abb55d2ec0`), app v917 / model v654 / rules v8 / CSS v669 / shell v953. Browser visual and keyboard interaction remain unverified.
- P11 reference-linked collaboration sample (v918): the optional Review practice course now includes two local example comments tied to its knowledge check and signal-path diagram, matching the Collaboration reference actions. The template chooser and README identify the sample; the normal starter course receives no seeded comments. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 source files / 41 SBOM components (SHA-256 `5a8dcbaac75407807d87632198d957530d6a217e65f16b357b75bf3d8d084aba`), app v918 / model v654 / rules v8 / CSS v669 / shell v954. Browser visual and interaction review remain unverified.
- P11 collaboration note recovery (v920): the Collaboration screen can switch from the selected lesson to all course notes, keeping notes tied to removed lessons reachable for resolve or delete. The scope toggle restores focus, and empty-state copy follows the selected scope. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 source files / 41 SBOM components (SHA-256 `73bc82c9db94deb6947eff1b6e1277879680ac45b99d543bff6b2c649da094f3`), app v920 / model v654 / rules v8 / CSS v669 / shell v956. Browser keyboard and visual interaction remain unverified.
- P11 sample-comment discovery (v921): opening or restoring the optional Review practice sample now selects the lesson containing its linked example notes, making the Collaboration reference content discoverable immediately. Other project-opening defaults remain unchanged. `node --check src/app.js` and `src/sw.js` passed; static packaging produced 301 source files / 41 SBOM components (SHA-256 `f5a3414084ec3ab4946d4e5ca654ffa6be4325af87d77c05f8443d5e371720ad`), app v921 / model v654 / rules v8 / CSS v669 / shell v957. Browser visual and interaction review remain unverified.
- P11 static manifest relationship guard (2026-11-14): the release builder now resolves the manifest start URL and scope against an app-directory URL and rejects starts outside scope; it also requires `manifest.webmanifest` in the service-worker shell. The hosting guide and CI description include these checks. Release build succeeded with 301 source files / 41 SBOM components (SHA-256 `cac089373fcdd1381092be2d25eec9ad7a1be2723aab68ffbba8005dc7a0793b`), app v921 / CSS v669 / shell v957. The app source/package contents did not change in this follow-up.
- P11 live Quiz reference check (2026-11-14, app v921): opened the running static app over localhost with the reference course’s Follow the signal lesson selected. At the browser default viewport, the edit/preview two-pane hierarchy, answer key control, feedback fields, and Test as learner action matched the supplied Quiz composition. At a 390×844 viewport, the editor and learner preview stack vertically; the measured document width was 375 px (no horizontal overflow). No content edits were made. Browser keyboard exercise and other viewport sizes remain unverified.
- P11 live Publish reference check (2026-11-14, app v921): opened the static app at the supplied Publish route and compared the desktop layout at 1512×950. The preflight/configuration and summary columns align with the reference; measured left/right surfaces were about 639/472 px and all Preview, Review, and Publish actions fit inside the header with no document horizontal overflow. No package was generated and no course data was changed. Simulator behavior, keyboard review, and LMS interoperability remain unverified.
- P11 live SCORM simulator handoff check (2026-11-14, app v921): from Publish, selected SCORM 1.2 and opened the simulator. Its runtime selector retained SCORM 1.2; Run simulator loaded the learner course and recorded initialization, location/suspend-data reads, progress/status writes, and commit against the in-memory LMS. The screen clearly labels the temporary browser-session scope. This confirms local routing and startup only; failure recovery and target LMS conformance were not exercised.
- P11 live Review reference check (2026-11-14, app v921): the current Review route at 1280×720 preserves the reference hierarchy: persistent review navigation, focused “Ready for a final look?” heading, finding count/progress, filter tabs, actionable finding card, and publication summary/actions. The document width was 1265 px with no horizontal overflow. Current local course content has one accessibility finding, while the static reference illustration shows four sample findings; this is expected data variation. Keyboard operation and 1512 px comparison remain unverified.
- P11 Studio reference alignment (2026-11-14, app v922): the scenario canvas action now reads “Test scenario,” matching the specified layout. Compared the current starter Troubleshooting scenario at a 1512×1025 viewport; the scene rail, canvas, diagram, choice card, and action row closely match the reference. Reloaded the live app and confirmed it serves `app.js?v=922` with the updated label. The static release bundle was built with 301 source files, 41 SBOM components, and SHA-256 `4f7dd26a2db6af6b627a4284538f0ff10a0a01193076a90c165b5360cc7a8de0` (app v922 / CSS v669 / shell v958).
- P11 cmi5 statement retry handling (v923): the AU retries a failed statement POST up to four times for network errors, HTTP 429, and server errors, with bounded backoff. The same statement object and ID are reused for each attempt, and 4xx client errors fail without retry; page-exit keepalive requests stay single-attempt. `node --check` passed for `src/app.js` and `src/sw.js`; static release built with 301 source files / 41 SBOM components (SHA-256 `810c6c9394d4a6f2a9aed9578e2869cb020cfd9a97e5758d0094e0a4797460f5`), app v923 / CSS v669 / shell v959. This does not verify behavior against an LRS or cmi5 LMS.
- P11 Italian offline dictionary (v924): bundled LibreOffice Italian Writing Aids 5.1.1 (`it-IT`) from pinned snapshot `c0865a85eb67dc377f2cf8e8fe2c4fa9e53f0dcb`, preserving upstream README and GPL-3.0 license text. Settings now list Italian (Italy), Writing review installs the matching pack automatically, and the service worker precaches its `.dic`, `.aff`, and attribution file. `MAP` and `TRY` remain explicitly reported as unsupported. The release builder completed with 304 source files / 42 SBOM components (SHA-256 `cf11486aca233a1f46d153ff6b330705e1457cb4fdb91a6399814f6d1c6eaa72`), app v924 / CSS v669 / shell v960; `node --check` passed for app and service worker. Spell-check accuracy and automatic dictionary installation were not runtime-tested.
- P11 package-bound accessibility acknowledgment (v925): publish approval now binds to the course revision, unresolved finding IDs, course ID/version, selected output format, and compatibility target. Changing format or target clears the approval; package audit records retain the identity acknowledged. `node --check` passed for app and service worker; static release validator passed with 304 source files / 42 SBOM components. UI interaction and audit round-trip were not runtime-tested.
- P11 duplicate-import course identity (v926): when a `.lessonglyph` archive collides with an existing project ID and is imported as a copy, its new project ID now receives a matching fresh `urn:uuid:` course identifier and starts with an empty publication history and a fresh `updatedAt`, keeping prior audits associated with the original and placing the new copy in recent project lists. Non-collision imports retain their source course identifier, audit history, and timestamp. `node --check src/app.js` passed; static release validation passed with 304 source files / 42 SBOM components (SHA-256 `3259ef78420d4d40dd8a89128a4568a32b09bde0bd24ecbee5a033da3e86764b`). Import collision behavior was not runtime-tested.
- P11 storage snapshot path (v929): autosave and forced flush now pass the current course to `LessonGlyphStore.put`, whose synchronous snapshot logic uses `structuredClone` when available and preserves Blob media in its fallback. This removes a redundant JSON serialize/parse clone. `node --check src/app.js` passed; static release validation passed with 304 source files / 42 SBOM components (SHA-256 `6286569c9d713b7aea36b7a2d890c9e183fe7948e9b2b509e0f79b904e8371d2`). Save latency and Blob-backed recovery were not runtime-tested.
- P11 interrupted-save journal (v930): IndexedDB now stages an externalized per-project snapshot with its base fingerprint before the main write and removes it atomically when that write succeeds. On load, a matching journal is recovered and persisted; a journal based on another tab version is never applied. The recovery notice reports whether the recovered copy was saved; failed persistence uses the existing save-failure/backup UI. `node --check` passed for app, storage adapter, and service worker; static release validation passed with 304 source files / 42 SBOM components (SHA-256 `1a79d72c1e0ade9772fe3526c8c1443c9d736345581d79808ff91fff7b441b96`). Crash recovery and cross-tab behavior were not runtime-tested.
- P11 recovery notice coverage (v931): background project reads now consume and report interrupted-save recovery for rename, restore, backup download, publication audit, and rename-dialog paths, including a clear backup instruction when the recovered copy could not be persisted. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release validation passed with 304 source files / 42 SBOM components (SHA-256 `144a843a09fcc6ebdd6fc4884cc791f9a37faf336368b6bc312f8bf7e7a076e5`), app v931 / CSS v669 / shell v967. Crash recovery, concurrent tabs, and browser quota behavior remain unverified.
- P11 recovery notice visibility (v932): background recovery notices are queued after the operation-specific toast, so rename, restore, backup, and publication success messages no longer immediately replace the recovery status. `node --check` passed for app and service worker; static release validation passed with 304 source files / 42 SBOM components (SHA-256 `da3e84cbf66055195e1b661d9fa20b674428046bcec558ff5cdf41e0c8c16660`), app v932 / CSS v669 / shell v968. Runtime toast timing remains unverified.
- P11 Home visual review (v933): the live local Home at 1112×1112 matches the supplied 1512×950 reference hierarchy and centered 1000 px content column; the greeting, three start cards, recent-work row, and local-storage note retain the same order and close vertical spacing. The saved-state label now uses the reference wording “Saved in this browser.” During this capture the app continued to show “Saving…” after the local project list loaded, so successful-load status remains under investigation. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `85700065418273d0dc1ab7161c0582ecf4bb3bbec39f1bb823340a62376a59ec`), app v933 / CSS v669 / shell v969.
- P11 startup save-state reconciliation (v934): when a UI snapshot is already visible while IndexedDB loads, the saved state now clears only if the active project ID and full canonical content match the stored course. A differing draft remains unsaved; if no UI snapshot exists, the loaded project is rendered instead of leaving the loading placeholder. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `292292599531a05ec960d9ac6e2234833868f6cafad2ca2018e9443e0b39f408`), app v934 / CSS v669 / shell v970. The original live “Saving…” case has not yet been rechecked after this fix.
- P11 startup project fallback (v935): a live v934 Home reload continued to show “Saving…” after five seconds while its local project list contained one saved course; no console errors were present. When the remembered project ID is absent or no longer resolves, and no draft is being edited, startup now selects the most recently updated IndexedDB course instead of saving a new default project. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `be28c1611e9a08392509262fc017489a6fbcab349449aba66fe0dafb774f1d25`), app v935 / CSS v669 / shell v971. The original condition and fix remain to be verified in a browser profile with no remembered active project ID.
- P11 multi-module outline window (v936): Paper now limits multi-module outline rendering to one shared 80-lesson window (plus the selected lesson when needed), instead of up to 80 rows per module. Search, module collapse, selected lesson visibility, load-more focus, and announcements remain supported. The single-module outline and small-course reference layout are unchanged. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `b85a52c2f21362e791f580c83c21535a39b7552194be9f96f91c4fefffdb123c`), app v936 / CSS v669 / shell v972. A 500+ lesson browser benchmark and full virtualization remain open.
- P11 Storyboard summary line (v937): lesson cards now clamp their introductory summary to one line with an ellipsis at narrow card widths, matching the reference card density while leaving the underlying lesson introduction unchanged. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `0769381700851506ccf138ef609e48548dc5d4a556b5546afcc2ce7924727372`), app v936 / CSS v670 / shell v973. The updated card height has not been browser-captured.
- P11 startup project selection (v939): startup reads the project list first, opens the remembered project when available, otherwise resumes the most recently updated course, and creates a default only when no stored project exists. The prior CUA Home snapshots were served from an old offline cached app: its document contained only unversioned `project-model.js`, `local-store.js`, `archive.js`, `zip.js`, `plugin-manager.js`, `app.js`, and `register-sw.js`, unlike the current app shell. The “Saving…” observation therefore does not verify v937 behavior. `node --check` passed for app and service worker; static release built with 304 files / 42 SBOM components (SHA-256 `52109abe736a3cbfa5afaba39ac2e2a294459fd88de761c3311ef09fc0f73cbc`), app v939 / CSS v670 / shell v976. A current-source browser profile recheck remains open.
- P11 pending-save leave warning (v940): every edit now registers the beforeunload warning while the project is unsaved; a confirmed IndexedDB save removes it, while a save failure keeps it active. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `cdf2f9ce9e82409a4a50e0072e0c6bad4f7c195d33b422dc3ede68c352c37196`), app v940 / CSS v670 / shell v977. Browser unload prompt behavior was not runtime-verified.
- P9 component catalog loading and recovery states (v941): added explicit local-work progress, offline-continuity, and recoverable-save examples to the Component catalog, below the reference screen primary content. Updated the coding guide to match the current shared 80-lesson multi-module Paper outline. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `0c1cc413aae886155ecb8602a76bf423ab4be30f9447c393b0b991b48cfe9ccd`), app v941 / CSS v670 / shell v978. The current local preview endpoint returned `ERR_FAILED`, so current-source visual and interactive review remains open.
- P11 save-warning deployment guidance sync (2026-11-14): `docs/STATIC_HOSTING.md` now says the browser leave warning covers pending edits and unresolved save failures, and clears after a confirmed IndexedDB save. Current `older visual checks` captures are dated November 8 and precede v936–v941, so they are not evidence for the current UI; the preview listener inventory is empty and the browser policy rejected opening the local `file:` URL. No app assets changed; the current static release remains v941 / CSS v670 / shell v978 (SHA-256 `0c1cc413aae886155ecb8602a76bf423ab4be30f9447c393b0b991b48cfe9ccd`).
- P9 authoring contrast scan palette coverage (v942): the route scan now exercises each authoring route and detected disclosure/tab/dialog state at desktop and mobile widths across Editorial, Neutral, and Heritage; it also includes validated inline color tokens for the active custom theme. Stored violations and incomplete checks include theme context, and the scan schema invalidates older records. The scan does not change the saved project theme and remains automated issue discovery, not WCAG certification. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `48a4251d68a7fadbc48d5dc922dc5922360b36e7acfa9a71b7e8a976dbfabd83`), app v942 / CSS v670 / shell v979. The new browser scan flow was not runtime-exercised.
- P9 authoring palette scan scope wording (v943): tightened the UI and coding-guide copy to name the states actually enumerated by the scan (detected disclosures, tabs, and dialogs), rather than implying every possible interactive state is automatically exercised. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `594fe04c6b151bbcb1fb5c029c132defee02606ad06fab629ffe8a1f36ff47a8`), app v943 / CSS v670 / shell v980. The scan still requires a current browser run; no automated scan result or conformance claim is recorded.
- P7 cmi5 zero-threshold consistency (v944): cmi5.xml now serializes an explicit 0% passing threshold as `masteryScore="0.0000"`; the runtime and manifest agree instead of the manifest silently defaulting to 70%. Missing values still use the existing 70% default. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `deec6a60de80e298dd38579a789c0ab30217222f5e3362f41771ab2501810087`), app v944 / CSS v670 / shell v981. No LMS runtime validation was performed.

- P7 SCORM completion rule consistency (v945): SCORM 1.2 and 2004 runtimes now honor the configured completed versus completed-and-passed policy, matching cmi5. SCORM 2004 retains independent completion and success statuses; under completed, success remains unknown until the assessment is resolved. 
ode --check passed for src/app.js, src/local-store.js, and src/sw.js; static release built with 304 files / 42 SBOM components (SHA-256 `42ad37f85108032b2f384e415b56a70dc37ffe03ad6700243e06e7baf12d6300`), app v945 / CSS v670 / shell v982. No LMS runtime validation was performed.

- P7 SCORM edition-specific resume limits (v946): SCORM 1.2 retains the 4,096-character suspend-data bound. The SCORM 2004 adapter now permits up to 64,000 characters and gives an edition-specific status if its serialized state exceeds that limit. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `b83462ae0fa5701af65d0cf1e7a3fec762a7e3a4429f8e69b954149c6ad72dc3`), app v946 / CSS v670 / shell v983. No LMS runtime validation was performed.

- P7 SCORM 2004 mapping preview limit (v947): Publish now names the 64,000-character limit for SCORM 2004 `suspend_data`, matching the adapter cap and its over-limit status message. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `72f04b5581888aab4f032b0eb6358dec2f4404c3d1885242d6fe7e7e7b7c2055`), app v947 / CSS v670 / shell v984. LMS runtime validation was not performed.

- P7 SCORM resume limits as explicit runtime configuration (v948): the shared runtime now receives its suspend-data character limit as an argument (4,096 for 1.2; 64,000 for 2004), and uses that bound for both size rejection and an edition-neutral status message. This removes adapter string-rewrite dependence. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `7be3fcf1c8305fef587c93bd1c655192575d482cfbf9bffa6634176f957e224b`), app v948 / CSS v670 / shell v985. LMS runtime validation was not performed.

- P7 visible Moodle/SCORM 2004 compatibility choice (v949): when Moodle and SCORM 2004 are selected, Publish shows the native-support warning outside the collapsed compatibility details and offers a one-click switch to SCORM 1.2. This is an advisory and keeps target validation marked as not run. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `f605484ca64c999b5551b1d5c9da8c53d36b8f41a0e83766dc7c85999a751321`), app v949 / CSS v670 / shell v986. Browser/LMS behavior was not runtime-verified.

- P7 visible xAPI and cmi5 launch guidance (v950): selecting cmi5 or a hosted xAPI profile now shows launch and LRS requirements directly in Publish before export; Moodle/SCORM 2004 keeps its dedicated compatibility warning and SCORM 1.2 fallback. Target LMS validation remains explicitly unclaimed. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `bbd49193e4d1a90c2c3e37ab7d40ed8345eb130cdb9be969f1e3a78688467710`), app v950 / CSS v670 / shell v987. Hosted profile and LMS behavior were not runtime-verified.

- P7 Moodle SCORM compatibility wording (v951): the Publish warning now says Moodle core does not support SCORM 2004, while qualifying that partial API support can make some packages appear to work; it recommends SCORM 1.2 for native Moodle use and retains the real-package validation advice. Wording checked against [Moodle SCORM FAQ](https://docs.moodle.org/502/en/SCORM_FAQ). `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `4ec302eb599306609e3c5342e9cb1bef34c340ee00a4874a86549e5e336594bd`), app v951 / CSS v670 / shell v988. No Moodle LMS runtime validation was performed.

- P7 SCORM 1.2 resume estimate in Publish preflight (v952): the Publish quality review now shows the serialized empty-response baseline across course assessments and scenario start state. It warns when the baseline exceeds 4,096 characters or leaves less than 1,024 characters, and explains that learner answers and changed variables can increase the saved state. The estimate remains advisory and does not claim to bound arbitrary learner text or mutated variables. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `e7a6752f7f96c7ad7c98c0145d12b256af619b1d3b1312df5110f445e4e7f256`), app v952 / CSS v670 / shell v989. Browser/LMS behavior was not runtime-verified.

- P7 hosted xAPI response-reporting preference (v953): Publish now stores the course-level choice to include individual question-response statements. The exported xAPI 1.0.3 and 2.0 runtimes omit only `interaction.answered` statements when disabled; completion, objective updates, scenario-path events, and local resume remain intact. Default stays enabled to preserve prior behavior. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `8a4e2aaff42a68c6b02a102be277d8a6bce947182e08473ab370910a629efdc5`), app v953 / CSS v670 / shell v990. No LRS runtime validation was performed.

- P7 xAPI diagnostics inclusion preference (v954): Publish can omit or include the local learner-page delivery-diagnostics panel for hosted xAPI 1.0.3/2.0 exports. The panel remains local, masks identifiers and free-text responses by default, and sends no diagnostics to the LRS. Default inclusion remains enabled to preserve current packages. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `6e584611f992300372e62d3793b0749bd87ccae508416f53c0a543440895ab23`), app v954 / CSS v670 / shell v991. No LRS runtime validation was performed.

- P7 question-response reporting preference across cmi5 (v955): the Publish response-reporting choice is now visible for cmi5 as well as hosted xAPI. cmi5 omits only its per-question `answered` statements when disabled; completion, required assessment outcomes, objective reporting, lifecycle statements, and resume state remain enabled. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `3c5aa46e9efc1d49e60a327fb422b495cdbb7b8008e1511efd5117cc4dbe97a9`), app v955 / CSS v670 / shell v992. No cmi5/LRS runtime validation was performed.

- P7 explicit export mapping limitations (v956): target details in Publish now separate mapped data from what each format may not report, including SCORM pathway limits, xAPI LRS acknowledgment requirements, cmi5 launch requirements, and standalone browser-local reporting. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `6a948ad806030fc5474372cba203dd63ca99963eac9e6d548f27d8bcd9bdbe0d`), app v956 / CSS v670 / shell v993. LMS/LRS behavior was not runtime-verified.

- P7 compact control sizing (release v957): the small-button minimum height is 32 px, matching the UI sizing guidance and compact reference treatment. CSS v671 / shell v994. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `23bc95301bd1cf006d8585fe1bf9ffdb4ba059c8a454164a0ae6ae1d6106c282`). Browser viewport rendering was not verified.

- P7 compact target sizing (2026-11-14, release v958): aligned question/block action buttons and compact disclosure summaries to the 32 px minimum target called for where feasible by the UI spec. CSS v672 / shell v995. Source review confirms the question answer option rows remain larger clickable targets and inner radio controls remain native sized. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 304 files / 42 SBOM components (SHA-256 `c6ab3fe196318777e65e98350b2c1fb67db9360ff306e4f7157cc58b77c40a60`). Browser viewport rendering was not verified.

- Studio flow path-check parity (2026-11-14, release v959): inline graph diagnostics now flag decision nodes with at least one valid conditional choice but no unconditional fallback, matching Review and linking directly to the scene. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; the static release built with 304 files / 42 SBOM components (SHA-256 `fb848064d49d8202b5f11e1516a3a915411b2e96aa5517dbddf6e53204d48f2e`). App v957 / CSS v672 / shell v996. Browser interaction was not verified.

- Studio Path check clear-state summary (2026-11-14, release v960): the no-findings message now confirms the same fallback rule enforced for conditional decisions. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; the static package built with 304 files / 42 SBOM components (SHA-256 `638cdb872dde77383b9ac03e1a4285a2aec0660edc914b5b94285cfe5837ba47`). App v958 / CSS v672 / shell v997. Browser interaction was not verified.

- Static-host response headers (2026-11-14, release v961): added `src/_headers` for MIME-sniffing protection, referrer policy, unused device permissions, and revalidation of the entry page and service worker. Documented equivalent host setup and path-prefix handling. Static release built with 305 files / 42 SBOM components (SHA-256 `03b9433329ef98f51add90f2d279b6945bd749c9d20f6f7d568831b670996728`); app v958 / CSS v672 / shell v997 unchanged. Browser header delivery depends on host support and was not verified.

- Paper mobile breadcrumb alignment (2026-11-14, release v962): matched the reference two-row composition by separating course/module path and lesson title; History aligns with the path and Open Studio with the title. The narrow-screen outline toggle remains visible on its own row. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `a820b203a2cdcff5f41cb15796d21610803d09c362dafc89cb8b6159d0d8bb3c`). App v959 / CSS v673 / shell v998. Browser rendering was not verified; comparison used the supplied 390 px reference and saved Nov 8 QA capture.

- Blank course direct entry (2026-11-14, release v963): Blank course flushes the previous project, then opens a new clean lesson in Paper without requiring outcomes. Template creation retains setup, and the 3-step introduction stays optional. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `a6edd15a3444319bbe21a8518031f62336f49f4995008272d9ad162632ab2880`). App v960 / CSS v673 / shell v999. Browser interaction was not verified.

- Quiz answer-row control density (2026-11-14, release v964): per-answer Options disclosures appear on row hover or keyboard focus, or stay visible while open, matching the compact reference answer list while keeping the focusable, labeled control in the accessibility tree. Static release built with 305 files / 42 SBOM components (SHA-256 `6bec5d8c63f9f1035bf060036b772361ef42105c7e373db0ac3b0adc6ebf4cf0`). App v960 / CSS v674 / shell v1000. Browser focus and touch behavior were not verified.

- Course-restore history boundary (2026-11-14, release v965): project restore clears pending history commits and resets Undo/Redo to the restored course snapshot, preventing previous-course edits from crossing project IDs. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static package built with 305 files / 42 SBOM components (SHA-256 `374ad59cec520c388650936ad913e8059708b37b126c3cc467103168e8e03f06`). App v961 / CSS v674 / shell v1001. Browser Undo behavior was not interaction-verified.

- Storyboard single-module reference alignment (2026-11-14, release v966): when a course has one module, the Storyboard hides its module heading/actions row so the tabs lead directly into the lesson cards as in the specified layout. Multi-module courses retain their headings and controls. `node --check` passed for `src/app.js`, `src/local-store.js`, and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `89bc6397fe9e717ec2a1655d98ff7afb399c31f0f88eadea472a2ac14063ad1f`). App v962 / CSS v675 / shell v1002. Browser rendering and interaction were not verified.
- SCORM simulator edition-specific diagnostics (2026-11-14, release v967): injected initialization, write, and commit failures now use the edition’s generic error code (SCORM 1.2: 101; SCORM 2004: 102, 351, and 391), and trace entries display the returned error code/message. The simulator remains an in-memory mock and explicitly does not establish conformance. Codes were checked against the [SCORM 1.2 Conformance Requirements](https://lms.technology/for/scorm/1.2/standards/SCORM_1.2_ConformanceReq.pdf) and [ADL SCORM 2004 4th Edition Testing Requirements](https://adlnet.gov/assets/uploads/SCORM_2004_4ED_v1_1_TR_20090814.pdf). `node --check` passed for `src/app.js` and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `4c951575923ab2a4a8baab036e734db0d7354d265836bbd01cfb136fca2e0b29`). App v963 / CSS v675 / shell v1003. Browser simulator interaction and target LMS validation were not performed.
- SCORM simulator frame isolation (2026-11-14, release v968): removed `allow-same-origin` from the outer in-memory simulator host frame. It still runs its local API mock and reports trace events with `postMessage`; the nested learner frame retains the same-origin API bridge only within that sandboxed host. This limits the authoring page’s same-origin exposure if learner-rendered content is compromised. The boundary follows the HTML iframe sandbox guidance in [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe). `node --check` passed for `src/app.js` and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `5ef71586c2a1a3909ed889aa7cbd64cf680188808889a9431b5f15ad471e5b3b`). App v964 / CSS v675 / shell v1004. Browser verification of the nested SCORM API bridge and trace messaging remains outstanding.
- Studio screenshot format guidance (2026-11-14, release v969): the scene screenshot input now lists sanitized SVG alongside the accepted raster formats, matching the picker and attachment behavior. `node --check` passed for `src/app.js` and `src/sw.js`; static release built with 305 files / 42 SBOM components (SHA-256 `a7cde3438ff665a30308d785821ab32234fd2bbe5c0b77f85b8d7f26e49d6cd2`). App v965 / CSS v675 / shell v1005. Browser file-picker interaction was not verified.
- Canonical static bundle refresh (2026-11-14): rebuilt the documented default `dist/lessonglyph-static.zip` from current source after finding it still contained v964 while the named v969 package contained v965. The embedded release manifest now reports app v965 / CSS v675 / shell v1005 with 305 source entries, and its SHA-256 sidecar matches the archive (`72e5cb61b69269c3ff7d47e6569e1d70883341e7936cd7f549544fcce81d5d13`). The versioned v969 bundle also reports the same source versions. Browser deployment validation remains outstanding.
- Preview toolbar reference alignment (2026-11-14, release v970): the primary toolbar now matches the specified layout with Desktop, Mobile, and Restart; Tablet and Keyboard flow remain available in an accessible More disclosure. `node --check` passed for `src/app.js` and `src/sw.js`; static release built with 305 files / 42 SBOM components (versioned ZIP SHA-256 `094a15402f126c2141e61175f0994bb21ffc863b1116a0d1fd87ca9669385db5`). The canonical `dist/lessonglyph-static.zip` was rebuilt and its checksum sidecar verified (`e2e9ddfe2c5177715459e73645a36442494772f5adfe13e06f5d9d20ecaaddab`); its embedded manifest reports app v966 / CSS v676 / shell v1006. Browser visual and disclosure interaction checks remain outstanding.
- Home “Continue editing” behavior (2026-11-14, release v971): the tile now opens the first course in the date-sorted Recent work list, using the existing project switch flow that saves pending edits before opening another course. This fulfills the Home reference copy “Open your most recent course.” `node --check` passed for `src/app.js` and `src/sw.js`; versioned and canonical static bundles built with 305 files / 42 SBOM components. Canonical SHA-256 `53ff0113a1328ca7702d70f1ec5e184c8c2011f52672ff7aa30e1c7abfd93cae` matches its sidecar; embedded manifest: app v967 / CSS v676 / shell v1007. Browser project-switch interaction was not verified.
- Settings title/schema alignment (2026-11-14, release v972): the Course title input now enforces the canonical project schema’s 500-character limit, preventing a valid Settings edit from making IndexedDB saves fail validation. `node --check` passed for `src/app.js` and `src/sw.js`; versioned and canonical static bundles built with 305 files / 42 SBOM components. Canonical SHA-256 `a6c657b188d14b0827044fe5a48b530dbdc1939159e251ada90b12ed99a5c212` matches its sidecar; embedded manifest: app v968 / CSS v676 / shell v1008. Browser input behavior was not verified.
- Settings publication-identifier display (2026-11-14, release v973): Advanced course metadata now displays `metadata.courseIdentifier` (falling back to the stable `urn:uuid:<project-id>` form) instead of the internal project ID, matching the identifier carried into learner and LMS packages. Updated both implementation inventories. `node --check` passed for `src/app.js` and `src/sw.js`; versioned and canonical static bundles built with 305 files / 42 SBOM components. Canonical SHA-256 `67ec2685608540eff5af02958be0fe1cac91ea1cb01e6476932e69743b428127` matches its sidecar; embedded manifest: app v969 / CSS v676 / shell v1009. Browser display was not verified.
- Settings language-to-dictionary guidance (2026-11-14, release v974): the Primary language help now states that spelling checks follow the course/content language and automatically use a matching installed dictionary, clarifying why dictionary choice is not a separate override. `node --check` passed for `src/app.js` and `src/sw.js`; versioned and canonical static bundles built with 305 files / 42 SBOM components. Canonical SHA-256 `655d1d247a5d00e597660c75ba4ab0b406f603bc1ca10502174fee6abb1e79bc` matches its sidecar; embedded manifest: app v970 / CSS v676 / shell v1010. Browser Settings display was not verified.
- Quiz Test as learner route (2026-11-14, release v975): opening learner preview from a question editor now selects the author-selected lesson even after earlier lesson previews, and the preview back action returns to the question editor. App v971 / CSS v676 / service-worker shell v1011. `node --check src/app.js` and `src/sw.js` passed; static bundle contains 305 files / 42 SBOM components, SHA-256 `90c772e3f41f356c3b18016eb087c147e2ecb6eff49af93cc31d6778e9234392`. Route behavior was reviewed from source; browser interaction remains unverified.
- Quiz bank edit context through Preview (2026-11-14, release v976): route changes preserve `bankEditingId` specifically when leaving Quiz for Preview, so returning with “Back to question” retains the action to update the bank record; other destinations still clear the edit context. App v972 / CSS v676 / service-worker shell v1012. `node --check src/app.js` and `src/sw.js` passed; canonical bundle contains 305 files / 42 SBOM components, SHA-256 `2df849a01524000a395c1f33435f251fcf3a4fa900020ad0fc5ffdab8cc6d32d`. Browser round-trip interaction remains unverified.
- Responsive Quiz editor panes (2026-11-14, release v977): at 1100 px and below, the Quiz editor presents labeled Edit and Preview controls and displays one pane at a time; desktop retains the two-pane layout. Entering Quiz resets the mobile view to Edit. Updated both implementation inventories. `node --check src/app.js` and `src/sw.js` passed; static bundle contains 305 files / 42 SBOM components, SHA-256 `1d487532f3f22ddc194586ef9c8e447dc9599e87ebe1bdb928c99d95a8395b92`. Responsive layout and keyboard switching were source-reviewed but not browser-verified.
- Quiz mobile pane accessibility association (2026-11-14, release v978): the narrow-screen Edit and Preview controls now expose `aria-controls` links to their respective panels, while pressed state identifies the active pane. App v974 / CSS v677 / service-worker shell v1014. `node --check src/app.js` and `src/sw.js` passed; canonical static bundle contains 305 files / 42 SBOM components, SHA-256 `ad142a00879999dac583e12d3cd52855dad9d09378e9a4d033f4fb056bd62e28`. The Windows UI helper timed out while enumerating apps, so responsive appearance and assistive-technology behavior remain unverified.
- Static release approved-plugin integrity guard (2026-11-14, release v979): the release builder now rejects malformed/oversized plugin catalogs, duplicate IDs, missing or oversized approved manifests, SHA-256 mismatches, and manifests that violate the built-in renderer/output/accessibility contract before packaging. `docs/STATIC_HOSTING.md` describes the guard. Build succeeded with 305 source files / 42 SBOM components; app v974 / CSS v677 / shell v1014. Canonical SHA-256 `8915d5839fd039973efc8efad38d728318a95ef3e11ce6479a28328cb14944ca` matches its sidecar.
- Static plugin guard/runtime contract parity (2026-11-14, release v980): release validation now applies case-sensitive catalog and manifest comparisons, rejects unknown package fields, and requires the same string, integer, capability, renderer, output, and accessibility-array shapes as `LessonGlyphPluginManager.validPackage`. The v980 build and canonical build both passed with 305 source files / 42 SBOM components; app v974 / CSS v677 / shell v1014. Canonical SHA-256 `b5044c9897574b5f77121063e1bd4964bb6ef3c32a79a9b807cc96e3a173bcc1` matches its sidecar.
- Standalone learner image zoom keyboard close (2026-11-15, release v981): Escape now closes the fragment-based full-window image view, preserves any launch query parameters, and returns focus to the image opener. The visible Close image link also returns focus after closing. The existing single-image overlay remains unchanged, avoiding duplicate embedded media. `node --check` passed for `src/app.js` and `src/sw.js`; the v981 and canonical builds each contain 305 source files / 42 SBOM components; app v975 / CSS v677 / shell v1015. Versioned ZIP SHA-256 `bf8a3cf10b593f8a17eda96c93ad242ef5fddfdc3f02592b24904e73129d1145`; canonical ZIP SHA-256 `75fc985767e4bb6ac414a03a91033743fb042cc9d18468fe91dbc576697dd0b3` matches its sidecar and embedded manifest. Browser interaction remains unverified because the local browser helper timed out and the isolated browser session could not reach localhost.
- Standalone image zoom close preserves lesson position (2026-11-15, release v982): the Close image link now prevents its default `#` navigation, clears only the zoom fragment, and restores focus without scrolling, preserving both the learner’s scroll position and launch query parameters. `node --check` passed for `src/app.js` and `src/sw.js`; v982 and canonical builds passed with 305 source files / 42 SBOM components; app v976 / CSS v677 / shell v1016. Versioned ZIP SHA-256 `d562c88e8ec8da98848a261a45a613f88e34200d021594633f4bff177908220c`; canonical ZIP SHA-256 `54698835972fe8dcb71bc9508c96ab47f829659bf87070a27212c1f743f8ef66` matches its sidecar and embedded manifest. Browser interaction remains unverified by the local browser policy/helper limitation recorded above.
- Long-course outline module-name search (2026-11-15, release v983): outline search now matches lesson titles and module titles; matching a module includes its lessons. Match counts, chunked results, and load-more announcements use the same matching rule across single- and multi-module outlines. README inventories now reflect this behavior and remove the stale contrast-scan limitation while preserving the documented component-state audit limitation. `node --check` passed for `src/app.js` and `src/sw.js`; v983 and canonical builds passed with 305 source files / 42 SBOM components; app v977 / CSS v677 / shell v1017. Versioned ZIP SHA-256 `189ea11b1b835be4df347549fdb1d79af10440a36694b91bdaec3dc6690ab44a`; canonical ZIP SHA-256 `0dd64e5fbf444e22231524ae23000f3072b87c84baaa9f020741fa7a093f75ea` matches its sidecar and embedded manifest.
- Long-course outline search index reuse (2026-11-15, release v984): module titles are indexed once per outline render and the same matcher powers the list, count, and chunk-loading action; the shared sidebar receives the existing matcher rather than rebuilding it. This avoids a linear module lookup for every lesson while searching modular courses. `node --check` passed for `src/app.js` and `src/sw.js`; v984 and canonical builds passed with 305 source files / 42 SBOM components; app v978 / CSS v677 / shell v1018. Versioned ZIP SHA-256 `1c5b477d7b05a6dab19ce29394c4db1a371e3b0314713fd764e29f5466bf31d9`; canonical ZIP SHA-256 `c76ff47fac68c1c88fdbee84204d47c34b9d922bc5340818842f65f9cd30cef4` matches its sidecar and embedded manifest.

- Outline search Unicode normalization (2026-11-15, release v985): lesson titles, module titles, and the search query now use the same NFC normalization and locale-aware lowercase key, so composed and decomposed forms of accented text match without stripping diacritics. `node --check` passed for `src/app.js` and `src/sw.js`; v985 and canonical builds passed with 305 source files / 42 SBOM components; app v979 / CSS v677 / shell v1019. Versioned ZIP SHA-256 `8ca10a770934ff1badb9ca052df755e3ac308b95eb2db32ca6f8606ff235bbae`; canonical ZIP SHA-256 `ad41973959080e735427b6dc890891b5a0d82c3cb6b83db357fad9944d9c3941` matches its sidecar and embedded manifest.

- Outline search locale-aware case folding (2026-11-15, release v986): query keys are prepared for the course language and each lesson’s language override; module names use the course language. This preserves the NFC normalization while handling locale-specific case mappings such as Turkish dotted/dotless I. `node --check` passed for `src/app.js` and `src/sw.js`; v986 and canonical builds passed with 305 source files / 42 SBOM components; app v980 / CSS v677 / shell v1020. Versioned ZIP SHA-256 `b4ad8a8fc7ef242cb5051afa320d111c2f1febdfa36981db3f8cf8257dbd375f`; canonical ZIP SHA-256 `6f0f6b0adc6a3e917ba88eab03ba298880aa475f50ac23333f7ccc8ed89c1f4a` matches its sidecar and embedded manifest.

- Outline search index lazy construction (2026-11-15, release v987): empty search now returns a lightweight matcher before building per-lesson locale and module indexes, so ordinary Paper renders avoid that lookup work. Active searches still share one locale-aware index across results and counts. `node --check` passed for `src/app.js` and `src/sw.js`; v987 and canonical builds passed with 305 source files / 42 SBOM components; app v981 / CSS v677 / shell v1021. Versioned ZIP SHA-256 `2be47e3b56bd59d58359667b4bc664763cbbaeb3bfb45435665984e65b5b73a9`; canonical ZIP SHA-256 `5b1134c0b0d78589a7444d4e2a2581eee1dbbbe7b83bcb469c1fe9921f921826` matches its sidecar and embedded manifest.
