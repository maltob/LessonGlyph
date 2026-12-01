# LessonGlyph — Complete Product and UI Implementation Specification v1.3

**Working product name:** LessonGlyph (name clearance pending). **Date:** 2026-11-05.  
**Audience:** Codex/LLM coding agents, design systems engineers, TypeScript engineers, instructional designers, and accessibility QA.

> **Read this first:** Part I is the final authority for visual design, navigation, Paper, Studio, Review and concrete screen behavior. Part II (the previous v1.2 core architecture) governs document schemas, persistence, SCORM/xAPI/cmi5 semantics, imports, security and QA. Where older Part II UI suggestions differ, **Part I supersedes them**. All functionality must be built beyond the illustrative HTML reference.

## File manifest

- `LessonGlyph_UI_Reference_Single_File.html`: openable interactive UI reference (25 linked screens, simulated workflows).
- `src/`: split HTML/CSS/JS source for agents to inspect.
- `fixtures/`: design tokens, route registry, and sample course payload.
---

# Part I — Consolidated Paper + Studio UI design

# LessonGlyph — Unified Paper + Studio UI System Specification

**Version:** 1.3 (UI system and implementation handoff)  
**Status:** Implementation target, not production code  
**Product:** LessonGlyph, a local-first browser-based SCORM 1.2, SCORM 2004, xAPI, cmi5, and HTML5 learning-content authoring application  
**Companion:** `LessonGlyph_Full_Implementation_Spec_v1_3.md` combines this document with the standards, data-model, accessibility, import and export specification v1.2.

## 1. Product experience, signed decisions, and non-negotiables

### 1.1 What the application should feel like

LessonGlyph is not an LMS administration dashboard. It is a **creative tool for making learning experiences**. Faculty should recognize the editor as a document with lessons; instructional designers should recognize that advanced decisions, scoring, conditions, and learner states are available on demand. Both users operate on **one canonical project document**. No duplication, hidden conversions, or export-only content formats.

**Chosen composition:**

1. **Project home**: one calm place to start, resume, or import.
2. **Storyboard**: course structure overview; also keyboard-reorderable outline.
3. **Paper**: permanent default for lessons. Direct edit, real course rendering, one outline. **No permanent properties inspector.**
4. **Context editing**: selecting a block opens a small anchored toolbar or focused editor; avoid long settings forms within the document.
5. **Studio**: dedicated advanced activity workspace, reached explicitly from one selected scenario, simulation, interactive video, or rule-driven interaction. **Not a separate project type.**
6. **Question editor / Split view**: question form and live learner preview, limited to assessment editing where this genuinely helps.
7. **Review**: focused review queue combining spelling, accessibility, content/assessment and interoperability, not permanent alert clutter.
8. **Publish**: explicit format selection, scoring/completion semantics, transparent unresolved issues, and a validated export.

**Confirmed stakeholder choices:** English-first UI, locale-ready content and installable offline dictionaries; local-first with optional self-hosted collaboration; approved/audited plugins only; no AI at launch; Word/PPTX/PDF/media imports; multi-LMS compatibility rather than a Canvas-specific design; instructional designer can acknowledge WCAG warnings and continue publishing; neutral default appearance plus institution themes.

### 1.2 Avoid the generic AI-generated application look

Do not make an application that consists of a large greeting, purple gradient banners, meaningless dashboard metric cards, six rounded sidebars and icon-only navigation. The visual hierarchy should come from **typography, content, spatial consistency, and carefully chosen surfaces** rather than decoration.

- Favor open editorial space, understated navigation, slim border rules and purposeful accent color.
- A top bar and **at most one persistent sidebar** by default; never stack a global icon rail, course outline, and properties inspector on Paper.
- No permanently open property inspector in Paper or Studio. Use selected-block menus, popovers, dedicated edit screens and anchored sheets.
- Avoid a side-by-side form for *all* authoring. Split only when question/media preview needs it; stack at narrower widths.
- Never rely on a hover-only control to make essential commands discoverable. A keyboard focus exposes the same actions; basic controls have named text.
- Support both novice and expert authors with progressive disclosure, not two disconnected product experiences.
- Use the *same learner-rendering components* for editable Paper preview, Studio testing and exported HTML5 when possible.
- Interactions must work without icons, animations, or color to communicate meaning.

## 2. Reference files and implementation authority

| Reference | Purpose | Status |
|---|---|---|
| `src/index.html`, `src/styles.css`, `src/app.js` | Source of a dependency-free interactive UI reference. Readable and inspectable by a coding agent. | Reference, not production architecture |
| `LessonGlyph_UI_Reference_Single_File.html` | One-file version for browser opening or offline review. | Limited functional prototype |
| Baseline v1.2 specification | Standards, data model, algorithms, security, and phased coding tasks | Governing behavior requirements |

**Authority order:** accessibility/security/export correctness > signed functional requirements > this UI behavior spec > visual fidelity > placeholder copy. Never copy visual mockup shortcuts that violate semantic HTML, keyboard operability, or SCORM correctness.

**Reference implementation limitation:** the HTML file simulates routes and some in-browser state. It is **not** the actual WYSIWYG editor, parser, standards exporter, media transcoder, spellchecker, collaborative server, plugin sandbox, or compliance auditor. Do not retain fake status strings or “demo package” behavior in production.

## 3. Information architecture and complete screen contract

Every screen has one primary purpose, one dominant work area, and an obvious route back to where the author came from.

| Route / screen | Who uses it | Main content | Key primary action | Secondary functions |
|---|---|---|---|---|
| `/projects` (reference `home`) | All | Recent local and authorized shared projects | New course / Resume | Project import, backups, rename, move, delete, recovery |
| `/new` (`create`) | New authors | Choose blank, template, or import | Create and edit | Optional onboarding, localization default |
| `/project/:id/storyboard` (`board`) | All | Module/lesson cards with outline alternative | Open lesson | Add, duplicate, reorder, group, review completeness |
| `/project/:id/lesson/:id` (`paper`) | All | Editable learner-like lesson | Add content | Outline, direct text edit, inline selected-block actions |
| `paper?selection=text` (`text`) | Authors | Selected text with contextual formatting toolbar | Edit inline | Heading, list, emphasis, link, language, spelling |
| `paper?block=image` (`media`) | Authors | Selected media with edit controls | Edit alt/description | Replace, crop/fit, license, captions/transcript |
| `/blocks` (`blocks`) | Authors | Searchable block picker | Insert selected block | Browse by purpose, keyboard navigation |
| `/question/:id` (`quiz`) | Authors | Question fields + live learner preview | Save question | Answers, scoring, feedback, retries, accessibility |
| `/video/:id` (`video`) | Authors | Video player, checkpoints, captions | Insert checkpoint | Transcript, audio description, keyboard timeline |
| `/interaction/:id/stage` (`studio`) | Advanced authors | Scene list and central interaction stage | Edit scene / Test | Conditional behavior, labels, scene settings |
| `/interaction/:id/flow` (`flow`) | Advanced authors | Accessible node graph **and rule list** | Edit rule | Add branch, link, condition, validate cycles |
| `/interaction/:id/variables` (`variables`) | Advanced authors | Typed state variables | Add variable | Type/scope/default, dependencies, usage |
| `/preview` (`preview`) | All | Actual learner renderer | Test attempt | Device preview, reset, keyboard check, LMS simulator |
| `/review` (`review`) | All | Open findings with fixes and statuses | Review findings | Filter, change status, jump to content, report |
| `/review/writing` (`spelling`) | All | Orthographic and style findings | Apply or dismiss | Dictionaries, proper nouns, find-in-content |
| `/review/accessibility` (`accessibility`) | All | WCAG findings + manual checklist | Review issue | Criterion, impact, evidence, fixes, recheck |
| `/publish` (`publish`) | All | Format and completion settings; preflight | Generate package | Validate report, warn/acknowledge, package history |
| `/import` (`import`) | All | Source selection → preview → map → confirm | Import selected | Confidence flags, recover original, safe errors |
| `/assets` (`assets`) | All | Images, audio, video, captions, PDFs | Add media | Search, metadata, attribution, usage, alt text |
| `/question-bank` (`bank`) | Authors | Question groups and pools | Add question | Edit, reuse, randomization, objectives, score |
| `/themes` (`themes`) | All | Accessible theme presets and brand packs | Apply theme | Preview across viewports, validate contrast |
| `/plugins` (`plugins`) | Advanced/institution | Approved extension catalog | Inspect/install approved extension | Capability declarations, revocation, version support |
| `/settings` (`settings`) | All | Course language, storage, metadata | Save setting | Dictionary packs, backup, advanced identifiers |
| `/collaboration` (`collab`) | Institution teams | Comments, review roles, version history | Invite reviewer | Permissions, changes, conflicts, review signoff |
| `/design-system` (`elements`) | Developers/designers | UI controls and block examples | Inspect component contract | Test focus, error, loading, disabled, zoom and locale |

**Important correction to previous design:** Guided is an **optional first-run coach** under `/new`, not a third authoring surface. Studio is for complex *activities*, not for the entire course. The Paper document always exists as the canonical course organization entry point.

## 4. Global shell and shared navigation

### 4.1 Header

Desktop header, from left to right:

`LessonGlyph logo` · `Current course (dropdown)` · `Saved locally / Sync status` · flexible space · `Preview` · `Review` · `Publish`.

- Height baseline 64–68 px desktop; thin bottom border and no full-height gradient.
- Clicking the product logo opens the project home. Course title opens project context (Rename, Back up, History, Settings, Return to projects).
- Save status must convey *local save* and *remote sync* separately when optional collaboration is active. If collaboration sync fails, reassure that local changes remain saved while explicitly flagging remote sync failure.
- Preview and Review are constant named actions, not buried in a kebab menu; publish is an emphasized action.
- Help, command search and profile/menu can be included in a secondary menu, but are not permitted to crowd the default header.
- The `Reference screens` floating chip in the HTML file is **demo-only** and must not appear in the production UI.

### 4.2 Outline

- One collapsible course outline on the left in Paper. Default expanded on wide desktop, collapsed or horizontal sheet on narrow/mobile.
- Items: module headings (expand/collapse), lesson names, selected lesson, search when a course is long, and Add lesson.
- Move controls must be reachable via focus, context menu, and keyboard; pointer drag is optional. Announce “Moved Lesson 3 before Lesson 2” using a polite live region.
- Preserve selection, scroll, and focus when switching between Paper and Storyboard.
- 500+ lesson scalability: virtualization or chunked module rendering; navigation search and keyboard access remain reliable.

### 4.3 Context menus and sheets

- Minimal block toolbar appears upon selection/keyboard focus: **Edit**, **Duplicate**, **Move**, **Options**, with `Open in Studio` only for capable block types.
- Use an anchored popover for one-to-four simple fields. Use a dedicated editor/sheet for answers, large text, branching, asset metadata, captions and media timelines.
- No text-only icon buttons without accessible names; min target size meets WCAG 2.2 AA context-dependent targets (aim at least 32–44 CSS px where feasible).
- Menus implement escape-close, focus return, focus trap for dialogs only, click-away behavior as appropriate, roving/arrow-key menu navigation, and proper ARIA roles.

## 5. Visual language and CSS token contract

Use the following reference values as the **starting tokens**; colors are subject to measured contrast and a manual review before release. Do not treat the hex values as proof of WCAG conformance.

```css
:root {
  --canvas: #f5f4ef;         /* workspace background */
  --surface: #fffefa;        /* learner-like editorial paper */
  --ink: #252922;            /* text */
  --muted: #657069;          /* secondary copy */
  --line: #d9ddd5;           /* quiet boundaries */
  --accent: #ab4933;         /* intentional rust/terracotta highlight */
  --accent-deep: #853520;    /* darker contrast-safe action variation */
  --accent-soft: #f7e9e1;
  --positive: #255f49;       /* reviewed status */
  --warning: #8d471f;        /* warnings */
  --focus: #086da0;          /* visible keyboard focus */
  --font-ui: system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  --font-editorial: Georgia, "Iowan Old Style", serif;
  --radius-small: 6px; --radius-medium: 10px; --radius-large: 15px;
  --space-unit: 4px;         /* component spacing 4, 8, 12, 16, 24, 32... */
  --content-max: 878px;      /* Paper central reading width */
}
```

- Body: 14–16 px, line-height typically 1.5–1.75 depending on context.
- Editorial lesson title: 40–54 px desktop, 34–38 px on small screens, with readable fallback.
- UI headings: 18–28 px, left aligned, without exaggerated dashboard hero banners.
- Short buttons: neutral border and plain labels. Reserve fill for *one true primary action per local area*.
- Borders and shadows should separate real surfaces, not create an abundance of floating cards.
- Lesson content should use an almost white paper surface. Advanced Studio can use a pale desaturated canvas while sharing header, buttons, type and icon style.
- Maintain visual consistency for theme picker, importer, review and publish; no random new palettes.
- Responsive: 1512×950 primary desktop references, 1280×800 compact, 1024×768 laptop, 768×1024 tablet, 390×844 mobile. Never rely on full screen or fixed 1600 px canvas dimensions.
- Support 200% zoom/reflow, text resize, reduced motion, forced colors, RTL foundation and the language-of-parts attribute.

**Typography**: LessonGlyph's identity is distinctive through calm modern UI typography paired with a clear editorial serif for lesson titles. Fonts must be locally installed/system fallback; do not ship proprietary font assets.

## 6. Authoring surface behaviors

### 6.1 Paper / in-place writing

- Document content takes priority; only meaningful course content appears inside the white lesson surface.
- Click/focus text to edit its **structured source**. Use a schema-backed editor (Tiptap/ProseMirror recommended), not arbitrary `contenteditable` persistence in production.
- Keyboard commands: `Ctrl/Cmd+B` bold, `Ctrl/Cmd+I` italic, `Ctrl/Cmd+Z` undo, `Ctrl/Cmd+Shift+Z` redo, slash palette as optional, `Esc` exit contextual editing, visible Add content button for all users.
- Paste sanitation: map headings/lists/tables/links; reject script/style elements and unsafe URL schemes; preserve text and meaningful semantics.
- Text toolbar follows selection, no continuous toolbar at top. The selected text formatting state is announced programmatically.
- Spelling underlines are low-key. A suggestion popover offers Replace, Ignore once, Ignore project term, Add to project dictionary, and View writing review. Dismissed findings retain revision-bound disposition.
- Block operations: insert above/below, replace type (only lossless paths), duplicate, reorder (keyboard/accessible), convert to reusable template, remove with undo, inspect type-specific settings.
- `Open in Studio` is shown only if the selected block implements the advanced interaction contract and remains linked to the exact same block ID.

### 6.2 Block picker / empty states

- Visible Add content between or after blocks; select by category, keyword, or learning objective. Search includes synonyms (`question`, `quiz`, `check`).
- First categories: Text/media, Check understanding, Practice/interactive, Layout/structure, Downloads/embeds.
- A keyboard-operable list/grid has clear labels and descriptions; no icon-only gallery that leaves novice authors guessing.
- Clicking a block inserts its typed default schema and focuses the first meaningful editable field, then announces success and makes Undo available.
- Empty lessons: show one precise action `Add your first block`; optionally show a tiny example of typical flow. Avoid imposing a full multi-step wizard.
- Empty search: “No blocks found”; offer to clear the query, do not silently change search results.

### 6.3 Quiz editor and split preview

- Focused question editor has content on the left and a *real learner preview* on the right; at small width, one pane at a time with Edit/Preview tabs.
- Supported: multiple-choice, multiple-response, true/false, text entry, sequencing, matching, hotspots with equivalent list, and scenario scoring; phase gates define rollout.
- Show question, answer text, which choices are correct, distractors, feedback, maximum attempts and points. Advanced scoring collapses by default.
- Prevent logical errors: blank correct answer, duplicate answer IDs, passing threshold beyond score range, no accessible equivalent, missing feedback, ambiguous retry transitions.
- Editing the question immediately updates preview without losing form focus. Learner preview is sandboxed and **must not write authoring state** except via explicit Save/Apply.
- Answer management: add/duplicate/reorder by keyboard, delete with undo, stable IDs that survive option order changes, descriptive screen-reader labels.
- Check answer in preview gives immediate visible and announced feedback; resetting restores initial learner state.

### 6.4 Interactive video and media

- Video editor shows video, play/pause/caption controls, timestamped checkpoint markers, a single active checkpoint editor, and transcript panel on request.
- Tab focus to each checkpoint; provide an ordered list alternative to timestamp dragging.
- Checkpoints are playable outside the video context and do not rely on a time-sensitive pointer response.
- Captions: import/edit VTT, inspect timing, mark speaker and non-speech cues, provide transcript and source language; audio description where needed.
- Media metadata: preview, alt text or decorative status, descriptions, transcript/captions, file size, responsive sizing/cropping, license/source/attribution, duplicate usage detection.
- A semantic process diagram should contain a concise accessible explanation of relationships, with optional long description.

### 6.5 Studio stage

- Open via **Paper → selected activity → Design in Studio**. Return with **Back to Paper**; don't duplicate or flatten the activity.
- A single scene strip/list appears left of a wide stage; current scene is always clear. The stage uses the same responsive learner primitives as Paper.
- Select a scene to edit title, content, accessible control names, actions and feedback. Keep settings behind `Edit scene` rather than an always-open inspector.
- A prominent `Logic view` opens the scenario graph. `Test` launches the same learner renderer and records simulated state (not real LMS statements unless configured).
- Usable for decision scenarios, hot spots, interactive simulations, and later screen-recording walkthroughs. Do not turn every text lesson into a canvas with coordinate positioning.
- For advanced triggers, `When / If / Then` templates are the novice-friendly representation, with an expert rule editor able to model the full typed expression system.

### 6.6 Studio graph / variables

- Node types: Start, Scene, Decision, Condition, Action, Feedback, Assessment, Outcome, End, Subflow.
- Each node has ID, label, type, aria name, input/output contracts, optional score effect, variable reads/writes, validity state and navigation targets.
- Graph editor provides zoom/pan, mini-map only when graph is large, align/arrange actions, keyboard selection/move/connection, undo/redo, validation and reachable path analysis.
- **Always ship an equivalent semantic rule list**; the graph cannot be the only mechanism for creating or understanding logic.
- Constraints: no orphaned nodes unless intentionally parked; detect dead ends, unsupported cycles, missing fallback branch, ambiguous transitions, uninitialized variables, unreachable success state.
- Variable palette: boolean, number, string, selection, enum and array where justified. Scope defaults interaction-local; project-level state must be explicit.
- Support debugging breakpoints, event trace, variable inspector and deterministic replay in a later advanced milestone, outside the default authoring view.
- Publish compiles declarative graph to a validated runtime schema; no arbitrary JavaScript author execution.

### 6.7 Storyboard and project home

- Storyboard is an intentional lightweight planning alternative to text outline. Each card shows lesson title, type, and one summary line—not huge decorative thumbnails.
- First use: one clear choice among Blank, Template, Import; optional tiny onboarding. Returning authors land on recent projects with actionable backups.
- Storyboard supports reorder, module grouping, duplicate, add and delete with confirmation and undo, aligned to focus-order/reading-order semantics.
- Do not bury course-specific navigation within global preferences.

## 7. Review, spelling, accessibility and publishing interface

### 7.1 Quality review information model

```ts
type Finding = {
  id: string;
  source: "spell" | "grammar" | "accessibility" | "content" | "package" | "security";
  severity: "info" | "suggestion" | "warning" | "critical";
  target: { courseId: string; lessonId?: string; blockId?: string; field?: string };
  ruleId: string;
  wcagCriterion?: string;
  title: string;
  explanation: string;
  impact: string;
  suggestedFix?: FixAction[];
  confidence: "automated" | "heuristic" | "manual-review-required";
  status: "open" | "fixed" | "dismissed" | "needs-review";
  revisionId: string;
  disposition?: { by: string; at: string; reason?: string };
};
```

- Findings are tied to specific revisions; any materially affected edit re-evaluates them.
- Filters: All, Accessibility, Writing, Content/assessment, Package. Counts are helpful when reading the review queue, not permanent page decorations.
- An issue card shows what, where, criterion (where relevant), why, suggested fix, View in lesson, Mark reviewed/resolve and Learn more.
- Spellchecker uses English (US) by default; `en-GB` available. Packs for other BCP 47 locales can be installed/cached with license review. For a missing language dictionary, show `Not checked: dictionary unavailable`.
- Writing suggestions are deterministic/non-AI at launch. Keep per-project terminology and proper nouns.
- Automated WCAG checker runs axe-core plus custom authoring rules, never labels itself certified. Manual checklist needed for meaningful alt text, focus order, screen-reader context, captions accuracy, captions for all relevant content, understanding/reading order, motion and target context.
- WCAG 2.2 AA design coverage explicitly includes dragging alternatives (2.5.7), target size (2.5.8), consistent help (3.2.6 when applicable), redundant entry (3.3.7), and accessible authentication (3.3.8 when applicable) in addition to WCAG 2.1 criteria.

### 7.2 Publishing and confirmation behavior

- Formats: SCORM 1.2, SCORM 2004 4th Edition, standalone HTML5, standalone xAPI, and cmi5 (with its defined launch contract and xAPI compatibility). Show format capabilities, LMS caveats and package size.
- Configure: course ID, title/version, language, SCORM reporting semantics, passing score, launch/resume behavior, completion/success rules, LMS-friendly default SCO strategy, xAPI/cmi5 launch and endpoint requirements.
- **Technical package failures and security faults** can block generating invalid/unsafe artifacts. **Accessibility review findings do not**. Do not mislabel one as the other.
- If unresolved accessibility findings exist, show a prominent acknowledgment: “I understand this package may not meet WCAG 2.2 AA. Unresolved findings will be recorded.” Let an instructional designer continue with no additional admin permission.
- Audit record includes revision ID, author, timestamp, unaddressed finding IDs and criteria, format, package SHA-256, and acknowledgment. Do not silently mark findings passed.
- Publishing must produce downloadable package and machine-readable quality report; option to run LMS/SCORM conformance checks where environment configured.
- No LRS secret in ZIP. cmi5 authorization is based on compliant launch data; xAPI and cmi5 require distinct adapters.

## 8. Importer and libraries

### 8.1 Import stages

1. Source: choose DOCX/PPTX/PDF/media from local device, with privacy explanation.
2. Parse: Web Worker, bounded resource use, content validation, file-size and type checks; never execute embedded macros or scripts.
3. Preview: map headings, sections, slide notes, images, reading order and media; flag uncertainty, duplicate images and unsupported features.
4. Map: proposed native block structure, interactive check placement only by explicit author choice (no AI in initial release).
5. Confirm: transactionally insert blocks, assign IDs, asset references, language, provenance; create undo checkpoint.
6. Review: follow-up links for missing alt text, captions, transcript, and unclear reading order.

**No false promises:** PPTX and PDF import is structural, not pixel-perfect. Scanned PDFs and non-semantic slides require manual work. The UI must clearly distinguish original content from conversion assumptions.

### 8.2 Libraries

- Media library: filter by image/video/audio/file, search, metadata, select-use, replace-in-all where approved, attribution, captions and reuse.
- Question bank: one canonical question schema shared by course blocks and assessments; categories, objective tags, stable IDs, randomization and feedback templates.
- Themes: global design tokens + per-course brand packs, contrast validation, reading and mobile preview, restore neutral default; exported course appearance independent of authoring app shell.
- Plugins: only approved, versioned packages with capability manifests, hash verification, accessibility and export contracts, migration support, minimum supported app/runtime versions. Unknown plugins are inert placeholders.
- Settings: project language plus language-of-parts overrides, dictionaries, completion defaults, project back up/export, data retention, collaboration configuration, keyboard shortcuts.
- Collaboration: optional separate self-hosted service; local edits cannot depend on it. Permission roles `owner`, `instructional-designer`, `author`, `reviewer`, `viewer` and institutional administrator with limited project scope.

## 9. Interface component catalog and expected states

The agent must implement reusable primitives before building the whole surface. **Every primitive must have visual, keyboard, screen-reader, disabled, invalid, loading, empty and high-zoom states where applicable.**

| Component | Props / model | Primary interaction | Accessibility contract | Tests |
|---|---|---|---|---|
| `AppHeader` | project, save/sync, actions | Open context, Preview, Review, Publish | Landmarks, named controls, focus order | Header keyboard traversal |
| `CourseOutline` | module/lesson tree, selection | Navigate, collapse, add, reorder | Tree or nested list with managed focus, move controls | Reorder + announce + restore |
| `Storyboard` | lesson cards, module grouping | Select, rearrange, duplicate | List/card semantics; no drag-only dependency | 5→200 lesson scalability |
| `PaperPage` | course blocks, theme, selection | Edit live content | Semantic headings, block focus, text reflow | Undo/redo and mobile |
| `RichText` | schema-backed doc and locale | Edit, paste, format | Proper editor ARIA, keyboard shortcuts | Sanitization and Unicode |
| `BlockPicker` | categories, search, type registry | Insert one type | Search focus and announced insertion | Empty/search/filter tests |
| `BlockToolbar` | selected block capabilities | Edit, move, duplicate, options | Visible on keyboard focus, named actions | Escape and focus return |
| `BlockInspector` | block schema fields | Change relevant settings | Correct labels/errors, dialog or sheet | Dirty state and validation |
| `MediaPicker` | asset records | Upload/select/replace | File constraints, alt/captions prompts | Type/size and cancel |
| `QuestionForm` | question schema | Add/edit options, scoring | Group labels, inline validation | Shuffle retains correct IDs |
| `LearnerPreview` | compiled runtime state | Test attempt, restart, viewport | Real semantic runtime and live feedback | Keyboard/AT & scoring |
| `VideoTimeline` | media markers | Scrub, add checkpoint | List alternative and no time-only interaction | Keyboard checkpoint access |
| `SceneStrip` | scenes, active ID | Select/add/reorder | Named scene items and move controls | Stable focus after reorder |
| `StudioStage` | selected scene graph | Edit objects/content | Coordinate-free equivalent of each object | Zoom, selection, reduced motion |
| `GraphCanvas` | typed nodes and edges | Connect, edit, inspect graph | Complete rule-list equivalent | Reachability and keyboard edits |
| `RuleEditor` | AST/typed condition | Edit When/If/Then | No code required; invalid rule errors | Compile/evaluate deterministically |
| `VariableTable` | typed variable declarations | Add/edit/delete | Table semantics and error cues | Scope and dependent warnings |
| `QualityIssue` | Finding | Open, fix, dismiss, verify | Announced severity + criterion + context | Rule recheck and revision |
| `SpellSuggestion` | language, range, candidate list | Replace/ignore/add term | Keyboard-operable popover, no forced changes | Locale switching and undo |
| `PublishWizard` | format config, preflight | Export | Distinguish warnings from failures | Ack and package conformance |
| `ImportWizard` | parser output and confidence | Map/apply | File input, progress, uncertainty state | Recover/rollback/paste |
| `ThemePreview` | tokens, pack, viewport | Choose and preview | Contrast/focus zoom tests | Color and font fallbacks |
| `PluginPermissionSheet` | manifest and policy | Approve/deny | Human-readable permissions | Tamper/revocation tests |
| `Dialog` / `Popover` | focus return and modality | Open, cancel, confirm | Escape, trap modal focus, restore | Focus and ARIA |
| `Toast` / `Status` | event status | Announce/expire | Polite live region, non-color status | No duplicate announcements |
| `Dropdown`, `Tabs`, `Accordion` | options, selected state | Select/switch/expand | WAI-ARIA APG interactions | Arrow/Home/End semantics |
| `TextInput`, `TextArea`, `Select` | value, validation | Input and correct | Visible label, described error | Required/invalid |
| `UploadField` | file types/limits | Choose/import files | Drag **optional**, click/keyboard required | Cancel/type/memory |
| `DataTable` | rows, sort/filter/selection | Navigate and edit | Header associations, focus and sort | Long list + 200% zoom |

### 9.1 Failure, empty and offline states

- New install: show New course, Import, and a clean recent-projects empty state, not an error.
- Missing dictionary: show language-specific “Not checked,” never green verified.
- Unsupported media codec: preserve source, explain issue, offer safe fallback or conversion where available.
- Insufficient storage/quota: show a recoverable error and immediately offer portable backup; do not claim save succeeded.
- Offline LRS/LMS: local authoring continues. Publishing to file works; no false claim that a remote LRS received statements.
- Invalid package preflight: block export until fixed and link to exact failing setting.
- Unresolved accessibility: warning and acknowledgment; allow informed continuation without claiming conformance.
- Unknown plugin type: show type, version, missing permission, and raw safe placeholder; do not run unknown JavaScript.
- Collaboration conflict: surface both versions and a merge/reconcile action; never overwrite silently.
- Import parse error: keep source, show reversible transaction, no half-inserted broken objects.
- Long-running processing: progress + cancel + preserve previous project snapshot; never freeze the UI.

## 10. Document and UI state architecture

The canonical course document is *not* the UI component tree or generated HTML. Required type boundaries:

```ts
type ProjectId = string;
type LessonId = string;
type BlockId = string;
type InteractionId = string;
type AssetId = string;
type LocaleTag = string; // BCP 47

type StudioLocation =
  | { area: 'project-home' }
  | { area: 'storyboard'; projectId: ProjectId }
  | { area: 'paper'; projectId: ProjectId; lessonId: LessonId; blockId?: BlockId }
  | { area: 'question'; questionId: string }
  | { area: 'studio'; interactionId: InteractionId; view: 'stage'|'flow'|'variables'; sceneId?: string }
  | { area: 'assets'|'question-bank'|'themes'|'import'|'review'|'preview'|'publish'; projectId: ProjectId };

type UiState = {
  location: StudioLocation;
  drawer?: { kind: 'block-options'|'asset'|'comments'; subjectId: string };
  dialog?: { kind: string; subjectId?: string };
  selection?: { kind: 'text'|'block'|'scene'|'node'; id: string };
  preview: { device: 'desktop'|'tablet'|'mobile'; attemptId: string };
  review: { category: string; selectedFindingId?: string };
};

interface DocumentCommand {
  id: string;
  type: string;                // e.g. block.insert, block.move, rule.update
  projectRevision: string;
  payload: unknown;            // typed per command
  inverse?: DocumentCommand;   // for undo where safely reversible
}
```

- Use a command bus for document mutation, with schema validation, transaction boundaries, history and autosave; UI route changes **do not** mutate learning data.
- Every block/lesson/scenario has a stable ID and type-specific schema, not React component identity derived from array position.
- Paper and Studio use the same `interactionId`. Studio edits graph and scenes; Paper renders the compiled/projection block; preview tests a snapshot.
- UI interaction states (dialogs, hovered handles, selected node, sidebar width) remain ephemeral and never enter LMS exports.
- Learner state (attempts, choice, score, completion) remains separate from source authoring state and exports via adapters.
- Cancel a change with consistent undo behavior, proper focus restore and no lost local edits.
- Offline persist large media separately in OPFS; structured course/index in IndexedDB. Export/import `.lessonglyph` source archive, with versioned manifest and all non-remote assets.
- Collaboration uses optimistic versioning/CRDT only for supported text/graph semantics. All writes go through typed document commands to avoid split-brain between Paper and Studio.

## 11. Workflow acceptance scenarios (must work end-to-end)

**UAT-01 — New faculty course**: Open home, choose new blank course, add module/lesson, enter title, paragraph, diagram and question in Paper, preview, save/close/reopen offline, reopen identical content, export project backup.

**UAT-02 — Direct text editing**: Click a paragraph, format a range, add a meaningful link, undo and redo, preserve semantic heading order, paste unsafe HTML and verify sanitization, run spelling in `en-US` and `en-GB`.

**UAT-03 — Block insertion/reorder**: Insert an image below an existing block, set alt text, duplicate it, move with keyboard-only controls, see proper reading order, undo deletion, preview changes.

**UAT-04 — Question editing**: Insert knowledge check, choose correct answer, configure feedback, attempts and points, test right-side learner preview, reset attempt, verify xAPI/SCORM-independent event records.

**UAT-05 — Studio transition**: From a scenario in Paper, choose Design in Studio, edit scene content, add a condition and score action, switch to rule list and back, test graph, return to Paper. Verify same persistent activity identity and behavior.

**UAT-06 — Media checkpoint**: Upload a local captioned video, add timestamp checkpoint with accessible list alternative, tab and activate it, preview on mobile, no loss of keyboard operability.

**UAT-07 — Import**: Import a DOCX, PPTX and PDF with known headings, image, table and footnote. Inspect candidate mapping, flag missing alt text and uncertain order, select sections, transactionally apply or cancel and revert.

**UAT-08 — Accessibility review and warning**: Create missing-alt, contrast and caption findings. Navigate directly to each issue, repair some but leave one unresolved, generate report, acknowledge and continue to publish; export audit retains findings and does **not** indicate full WCAG conformance.

**UAT-09 — Spelling and locale**: With an English dictionary offline, find and correct “recieve”; add authorized domain term to project dictionary. Switch block language to `fr-FR` with dictionary absent; it reads “not checked”; install approved pack and recheck offline.

**UAT-10 — LMS publishing**: Generate representative SCORM 1.2, SCORM 2004, xAPI, cmi5 and standalone HTML outputs from one source. Validate proper manifest/launch data, resume, completion/success, score mapping, exit, attempts and no embedded LRS secrets. Test in at least two LMS implementations and a compatible LRS/cmi5 environment.

**UAT-11 — Theme and plugin**: Apply institutional brand pack; validate focus and contrast; restore neutral theme. Install approved plugin, block unapproved/tampered plugin, preserve unknown imported plugin content as inert placeholder.

**UAT-12 — Offline and recovery**: Work without network, autosave text and large asset, recover after reload, show accurate quota error, backup to `.lessonglyph`, import backup into clean browser profile, compare content hashes.

**UAT-13 — Screen reader/keyboard**: Complete all above critical interactions with keyboard only, at 200% browser zoom, reduced motion, high contrast; VoiceOver/NVDA tested in supported browser combinations. Studio graph list equivalent offers the same authoring power.

**UAT-14 — Collaboration (optional)**: In online self-hosted session, review comments, concurrent edits, conflict/merge, role-limited access. Disconnect and continue local editing, then reconcile without silent loss.

## 12. Coding-agent delivery sequence

**Do not implement pages as static mockups.** Follow this order and stop at explicit validation gates.

| UI workstream | Agent tickets | Deliverables | Gate |
|---|---|---|---|
| UI-00 Foundations | `LG-UI-001..005` | Tokens, semantic primitives, routes, fixture data, design requirements | WCAG controls, responsive at 5 sizes |
| UI-01 Navigation and project | `LG-UI-006..010` | Header, project home, new flow, outline, storyboard | First-run author task without instructions |
| UI-02 Paper | `LG-UI-011..018` | Schema-backed editor, block picker, media integration, toolbars, history, autosave | Save/reopen/undo/keyboard reorder |
| UI-03 Assessment | `LG-UI-019..023` | Question bank, quiz form, live preview, feedback, scoring | Stable answer IDs + accessible preview |
| UI-04 Studio | `LG-UI-024..032` | Stage, scenes, flow graph, rule-list, variable editor, test sandbox | Edit in Studio → return to Paper round-trip |
| UI-05 Media and import | `LG-UI-033..039` | Assets, video checkpoints, captions, import wizard, parse preview | No silent media loss or unsafe parse |
| UI-06 Quality | `LG-UI-040..045` | Spelling, WCAG inspection, review queue, fix link, manual checklist | Findings at right source revision |
| UI-07 Publishing | `LG-UI-046..050` | Publish config, warnings, acknowledgment, result, report | Real exported packages validate |
| UI-08 Settings | `LG-UI-051..055` | Themes, language packs, plugin catalog, backups, collaboration | Approved plugins only; offline core intact |
| UI-09 Verification | `LG-UI-056..060` | Usability, cross-browser, keyboard+AT, responsive, performance regression | Nontechnical and expert author acceptance |

Detailed ticket descriptions and dependencies:

- **LG-UI-001** Set up design token package and CSS variables; capture five viewport snapshots and visual regression baselines.
- **LG-UI-002** Build semantic Button, IconButton, TextInput, Select, Checkbox, Tabs, Accordion, Dialog, Popover, Toast, Status and Menu primitives; keyboard and ARIA tests.
- **LG-UI-003** Build consistent icon vocabulary and typography, focus indicator, forced-colors and reduced-motion mode.
- **LG-UI-004** Add route registry/navigation stack, state restoration, deep links and error/empty/offline shells.
- **LG-UI-005** Build component catalog/storybook with every state and no network dependency.
- **LG-UI-006** Build home with local projects, recent work, backups and privacy state.
- **LG-UI-007** Implement optional new-project coach; always allow skipping to Paper.
- **LG-UI-008** Build course outline with modules/lessons, accessible navigation and reorder.
- **LG-UI-009** Build storyboard cards with grouping, reorder and inline lesson status.
- **LG-UI-010** Implement responsive shared header, project context menu and save/sync indication.
- **LG-UI-011** Implement actual ProseMirror/Tiptap schema mapping to canonical document blocks.
- **LG-UI-012** Inline text editor, shortcut/selection toolbar, sanitized paste, language-of-parts.
- **LG-UI-013** Block picker with searchable categories and keyboard first-run discoverability.
- **LG-UI-014** Selection toolbar, type-specific controls, capability-based `Open in Studio`.
- **LG-UI-015** Block insertion/move/duplicate/delete and reversible transaction history.
- **LG-UI-016** Image, diagrams, alt descriptions and file provenance editor.
- **LG-UI-017** Structured autosave, OPFS asset link, recovery and `.lessonglyph` backup UX.
- **LG-UI-018** Paper content/preview parity and small/mobile layout checks.
- **LG-UI-019** Question editor + answer stable IDs + scoring/feedback.
- **LG-UI-020** Split edit/learner-preview with state isolation and reset.
- **LG-UI-021** Question bank pools, objectives, randomization and version impact.
- **LG-UI-022** Matching/ordering accessible equivalents and authoring UI.
- **LG-UI-023** Assessment validation, conditional feedback and retries.
- **LG-UI-024** Studio entry/return, shared activity IDs and history.
- **LG-UI-025** Scene strip, selection, templates, scene properties.
- **LG-UI-026** Studio stage UI and semantic object editing, keyboard paths.
- **LG-UI-027** Typed flow graph visualization and selection.
- **LG-UI-028** Equivalent readable rule-list editor with full parity.
- **LG-UI-029** When/If/Then rule builder, typed conditions/actions.
- **LG-UI-030** Variable table, validation, references and scope.
- **LG-UI-031** Graph static analysis: missing branches, cycles, unreachable states, dead ends.
- **LG-UI-032** Interaction test sandbox, deterministic simulation and event trace.
- **LG-UI-033** Asset library list/grid, metadata and multiple-use tracking.
- **LG-UI-034** Responsive media controls and caption/transcript metadata.
- **LG-UI-035** Interactive-video timeline, checkpoint list alternative and learner playback.
- **LG-UI-036** Format picker, file validation, import progress and cancellation.
- **LG-UI-037** DOCX/PPTX/PDF parsed outline and confidence mapping.
- **LG-UI-038** Import conversion preview, uncertainty prompts and editable mapping.
- **LG-UI-039** Transactional import, rollback and source recovery.
- **LG-UI-040** Spellcheck range decorations, correction popover, ignore/project dictionary.
- **LG-UI-041** BCP 47 language selectors and offline dictionary pack manager.
- **LG-UI-042** axe-core and custom semantic content checks, with revision-linked findings.
- **LG-UI-043** Manual WCAG review tasks, evidence/disposition and exportable report.
- **LG-UI-044** Consolidated Review queue, category filters, source navigation and status.
- **LG-UI-045** Rechecking findings after edits, accessible live alerts without warning clutter.
- **LG-UI-046** Target format picker, capability explanations and compatibility checks.
- **LG-UI-047** Completion/score semantics, manifest fields and launch identifiers UI.
- **LG-UI-048** Acknowledge unresolved WCAG findings and persist revision-bound audit.
- **LG-UI-049** Package generation progress, cancellation, download and validation report.
- **LG-UI-050** LMS simulation view and link to conformance failures.
- **LG-UI-051** Theme selector, design tokens, live preview and contrast testing.
- **LG-UI-052** Brand pack validation and resettable institutional presets.
- **LG-UI-053** Plugin approval/permissions and inert unsupported component UI.
- **LG-UI-054** Settings, dictionaries, advanced identifiers and local privacy controls.
- **LG-UI-055** Optional comment and reviewer UX with offline reconciliation.
- **LG-UI-056** Unmoderated faculty creation task tests and success metrics.
- **LG-UI-057** Instructional designer advanced interaction test and round-trip integrity.
- **LG-UI-058** Keyboard-only, NVDA/VoiceOver, WCAG 2.2 AA plus ATAG-guided author usability audit.
- **LG-UI-059** 390/768/1024/1280/1512 viewport visual regression and 200% zoom.
- **LG-UI-060** Release-level performance, memory, package and offline restore test harness.

**Each ticket must ship:** source, tests, accessibility evidence, visual and interaction verification evidence, fixture updates, change notes, and the explicit known limitations; tests run in CI. Never mark a visual-only dummy route “done.”

## 13. Implementation constraints, anti-pattern tests and sign-off

**No-go patterns:**

- Global right-side inspector that is always open while using Paper.
- Global left icon rail on top of a permanent course outline.
- Fields hidden behind a series of unnecessary modal dialogs.
- A Studio visual graph with no accessible rule-list equivalent.
- Primary controls only accessible on hover or drag.
- A course that looks different in editor versus exported learner runtime without explicit reason.
- A template that places content as an inaccessible bitmap.
- A “WCAG certified” badge, or an accessibility warning treated as a hard block despite the confirmed author override requirement.
- A production Publish button that only displays a toast or downloads an invalid ZIP.
- Decorative metrics, gradients, stacked chips, and generic template cards that compete with course content.
- An editor that requires a remote account or bundled AI model to work offline.

**Usability scorecard (baseline targets, verify experimentally):**

- New faculty author can create first lesson, add an image, and add a knowledge check without documentation, with at least 80% task completion in formative testing.
- At least 90% of testers correctly identify how to Preview, Review and Publish after brief exploration.
- Experienced authors can open a scenario in Studio and configure a valid conditional branch without editing code.
- Top five critical authoring tasks remain possible by keyboard alone.
- In formative testing, users can distinguish the authoring preview from the production LMS/export verification workflow.
- Quality findings are actionable with direct jump-to-content and do not create a persistent multi-panel warning dashboard.

**Privacy / responsibility:** No AI at launch. No automatic user content upload for authoring. Optional collaboration and remote publishing are separately configured and transparent. Implement export and import sanitization, CSP, media sandboxing and extension review per the base security spec.

## 14. Final agent instruction

Implement **one cohesive LessonGlyph design system** with Paper as the default, Studio as a deep context-specific interaction editor, Storyboard for planning, Split for quiz and media authoring when advantageous, and Review as its own focused workspace. Reuse the original platform specifications for course schema and standards. Follow the spacing, information hierarchy, and visual language defined in this specification; do not hard-code static templates. Every visible control in the product must perform an appropriate action or be omitted until implemented. Build content-first, make interactions work, test keyboard/assistive technology continuously, and validate actual LMS exports before claiming completion.


---

# Part II — Course authoring, data model, standards and runtime baseline (v1.2)

# LessonGlyph — Browser-First SCORM, xAPI & cmi5 Authoring Studio

**Implementation specification v1.2 — 2026-11-05**  
**Status:** Architecture and implementation baseline for a coding agent; **LessonGlyph** is the chosen working product name, pending trademark/domain clearance.  
**Audience:** Product designers, TypeScript engineers, accessibility specialists, instructional designers, QA engineers, and coding agents.

> **Executive directive:** Build an open-source, local-first, fully browser-operable eLearning authoring studio. Serve the authoring app as static files over HTTPS or localhost; it must remain usable without connectivity after installation/caching. The default authoring experience must be as approachable as a polished block editor, while advanced interaction design supports variables, branching, scoring, state, and simulation. The same portable source project must produce accessible HTML5, SCORM 1.2, SCORM 2004 4th Edition, standalone xAPI, and cmi5 packages without depending on any commercial service. Optional self-hosted collaboration is separate from the core. WCAG 2.2 AA checks, offline spelling, manual accessibility review, import from DOCX/PPTX/PDF/media, and LMS conformance testing are core requirements. No AI in the initial release; keep future AI integration structurally possible without bundling a model or service.

### Changes in v1.2

Renamed the product from its placeholder to **LessonGlyph**; updated workspace labels, repository/package identifiers, source archive extension (`.lessonglyph`), and implementation ticket prefixes (`LG-`). Domain and trademark availability are not yet cleared.

### Changes in v1.1

Confirmed: English-first UI with expandable offline dictionaries and multilingual course metadata; approved plugins only; instructional-designer-controlled publishing despite unresolved WCAG warnings, with prominent acknowledgment and transparent reporting; neutral accessible UI and optional institution brand packs. Clarified that accessibility warnings are distinct from unsafe or technically invalid package failures.

---

## 0. Confirmed product decisions and defaults

| Dimension | Decision |
|---|---|
| Intended authors | Faculty/nontechnical users **and** advanced instructional designers |
| Editing philosophy | **Simple by default, powerful when needed**; progressive disclosure and guided workflows |
| Operation | Static, installable Progressive Web App (PWA), usable offline after first successful load; no account/server required |
| Persistence | Local-first; optional portable project archives and optional self-hosted collaboration |
| Interaction categories | Balanced course blocks, quizzes, branching scenarios, and interactive multimedia/video |
| AI | **None at launch**; optionally add behind a separate, disabled-by-default extension in a later release |
| Imports | Word (.docx), PowerPoint (.pptx), PDF (.pdf), images, audio, video, captions, and common web-safe media |
| Publishing priorities | Multiple LMS vendors equally; no Canvas-only assumptions |
| Accessibility | Editor and exported learning content target WCAG **2.2 AA**; ATAG 2.0-informed authoring safeguards |
| Content quality | Live offline spelling, pluggable dictionaries, terminology management, non-AI readability hints |
| Internationalization | English-first UI, extensible UI translations, BCP 47 course languages, language-of-parts, and offline dictionary packs |
| Extension policy | Approved, versioned, auditable plugins only; no arbitrary project JavaScript |
| Publish/accessibility policy | Visible WCAG 2.2 AA findings and explicit instructional-designer acknowledgment; unresolved accessibility findings warn, **not** block publishing |
| Visual identity | Neutral contemporary default UI; configurable accessible course themes and institutional brand packs |
| Licensing | Prefer Apache-2.0 for original source; inspect dependency and asset licenses before integration |
| Supported authoring browsers | Current stable Chrome, Edge, Firefox, Safari; feature-detected enhancements allowed |
| Supported learner devices | Responsive desktop, tablet, and modern mobile browsers; test within actual LMS iframe/popup contexts |

### 0.1 Not in scope for launch

- Generative AI, external AI API calls, AI-generated narration, or AI-inferred accessibility compliance.
- Guaranteed pixel-perfect conversion of arbitrary Word, PowerPoint, or PDF documents.
- Complete editable round-trip import of externally created SCORM packages. An inspect/preview pathway can follow.
- Hosting a production Learning Record Store (LRS), or pretending browser-local storage is an LRS.
- A proprietary LMS-specific publishing workflow as the main path.
- Executing arbitrary author-supplied JavaScript in packages by default.
- Full Storyline-style software screen recording, live remote-desktop capture, and 3D simulation in MVP.
- Mandatory institution directory access, centralized hosting, or paid cloud services.

### 0.2 Product quality gates

A feature is **done** only when: (1) a keyboard-only author can use it, (2) a nontechnical user can discover it, (3) generated learner content has an accessible alternative when appropriate, (4) unit and end-to-end tests cover the main behavior, (5) its import/export behavior is described, (6) source data survives save/reopen/migration, and (7) unsupported browser/LMS combinations are clearly flagged.

---

## 1. Personas, outcomes, and usability principles

### 1.1 Personas

1. **Faculty author:** builds a short lesson from a PowerPoint, inserts two activities and a quiz, previews it, fixes accessibility warnings, downloads a SCORM ZIP. Must not need to understand XML, tracking terms, or variables.
2. **Instructional designer:** controls themes, responsive behavior, reusability, branching, conditions, questions, remediation, grading, and export semantics; can inspect state/events and validate packages.
3. **Reviewer / accessibility specialist:** performs issue-focused review, checks learner experience and WCAG 2.2 AA, records manual verdicts, and signs off a specific immutable export revision.
4. **Institutional administrator:** optionally installs a collaboration server, manages OIDC/local accounts, permissions, templates, dictionary terms, retention, and package test environments.
5. **Learner:** interacts with output content regardless of authoring environment or LMS, including keyboard, touch, assistive technology, and reduced-motion preferences.

### 1.2 Principles

- **Progressive disclosure:** present the few important decisions first; hide complexity behind Advanced settings, not scattered controls.
- **Direct manipulation plus structure:** edit text where it appears; maintain a typed, validated internal document model rather than arbitrary HTML.
- **Real-time, reliable feedback:** visible save state, unobtrusive error notices, immediate preview, and a Quality panel.
- **One concept, one place:** course outline on the left, canvas in the center, context inspector on the right, global actions in the top bar.
- **Undoable actions:** change history, undo/redo, trash/recovery, and non-destructive document import.
- **No dark patterns:** spell suggestions are suggestions; accessibility findings state confidence; no hidden uploads.
- **Accessible editing is equally important:** keyboard reorder, navigable inspector, visible focus, zoom/reflow, accessible dialogs and status messages.
- **Reliable over novel:** avoid canvas-only controls if semantic DOM can achieve the same authoring or learning experience.

### 1.3 Navigation architecture

- **Home:** recent projects, new from template, import content, local backups, optional shared projects.
- **Course Studio:** Outline | Page editor | Properties; switch between Write, Design, Interactions, and Review tabs.
- **Question Bank:** grouped question pools, outcomes, randomization, feedback, and assessments.
- **Assets:** local media, captions, transcripts, alt-text, license/attribution metadata.
- **Quality Center:** Spelling, Accessibility, Content & Assessment, Publishing compatibility.
- **Preview:** Desktop/tablet/mobile; keyboard-flow mode; sample learner attempt; SCORM simulator; xAPI statement inspector.
- **Publish:** choose target, confirm LMS preset, check issues, generate package, download, view validation report.
- **Settings:** language, dictionary, theme, backups, optional collaboration, privacy, user preferences.

### 1.4 Course Studio wireframe (structural, not visual design)

```text
┌────────────────────────────────────────────────────────────────────────────────┐
│ LessonGlyph  Project ▾  Saved locally ✓    Undo Redo  Preview  Quality  Publish│
├──────────────────┬───────────────────────────────────────┬─────────────────────┤
│ COURSE OUTLINE   │ Write | Design | Interactions | Review│ PROPERTIES          │
│ ▾ Module 1       │                                       │ Content block       │
│   Intro          │  [Course title]                        │ Type: Scenario      │
│   Scenario 1     │  [Interactive scenario content]        │ Feedback ▾          │
│   Quiz           │                                       │ Advanced ▸          │
│ + Add lesson     │  [+ Add block]                         │                     │
│                  │                                       │                     │
├──────────────────┴───────────────────────────────────────┴─────────────────────┤
│ 4 spelling suggestions | 2 accessibility issues | Autosaved 14:32             │
└────────────────────────────────────────────────────────────────────────────────┘
```

**Responsive behavior:** On small screens, outline and properties become separate accessible drawers/sheets; editing remains possible without relying on drag/drop. On wide screens, either or both sidebars can be hidden. Persist user layout preferences locally.

### 1.5 Functional UI workflows

**A. Create from scratch (faculty):** New project → choose blank or accessible template → name and outcome(s) → add lesson → choose content block → edit inline → insert knowledge check → preview → open Quality → fix issues or explicitly acknowledge unresolved accessibility findings → Publish → choose standard/LMS profile → download package and report.

**B. Import training materials:** Import → select DOCX/PPTX/PDF/media → inspect detected sections/slides/pages/media → choose conversion strategy → review preview and extraction uncertainties → insert as new lessons or blocks → run spelling/a11y checks → edit → publish. Imported source files remain attached unless author opts out.

**C. Advanced scenario:** Create scenario → add decision nodes → set choices, conditions, and variables in visual designer → define branch destinations and feedback → keyboard and error-path preview → inspect state transitions → bind completion/scoring to objective → run QA.

**D. Accessibility review:** Quality → filter by severity and criterion → select issue (jump to block) → explanation, suggested repair, and before/after preview → fix or mark as manual-reviewed with evidence → generate revision-bound review report. Manual review is never silently converted to automatic pass.

**E. Publishing:** Choose HTML5 / SCORM 1.2 / SCORM 2004 4th / xAPI / cmi5 → target profile → mapping preview → validation → export. Publisher explains unavailable LMS features without implying cross-standard equivalence.

**F. Optional collaboration:** Sign into institution server → open shared project → edit/presence/comment/review → sync status and conflict resolution → offline edits queue locally → reconnect with deterministic merge/conflict handling → publish signed-off revision.

### 1.6 First-time usability requirements

- Start with three plain-language actions: **Create**, **Import**, **Open**.
- The first-run guided tour is optional and replayable; must be keyboard-accessible.
- Contextual tips explain the *purpose* of fields, not just their technical names.
- Avoid terms such as SCO, AU, LRS, and suspend_data except in Advanced/Publish details.
- Provide templates with realistic content: responsive mini-lesson, equipment simulation, decision scenario, micro-assessment, interactive video.
- Support keyboard shortcuts with an accessible shortcut reference and command palette; customizable shortcuts must not trap keys.
- A question author should never need to visit the global variable editor to create a basic quiz.
- Show persistent **Saved locally / Pending sync / Sync issue** indicators; do not indicate saved until storage transaction completes.

---

## 2. Authoring content and interactions

### 2.1 Content inventory and MVP tiers

| Component | Minimum supported behavior | Launch phase |
|---|---|---|
| Rich text | Headings, paragraphs, lists, inline links, quotations, code, formatting | Core |
| Image/figure | Alt text, caption, decorative flag, image zoom, attribution | Core |
| Audio/video | Transcript, caption tracks, chapters, playback rate, no forced autoplay | Core |
| Callout | Semantic note/caution/tip with icon + text, not color only | Core |
| Accordion/tabs | Keyboard interaction, visible state, well-defined semantic relationships | Core |
| Flashcards | Flip/reveal + equivalent linear text view | Core |
| Steps/timeline | Ordered process, responsive layout, keyboard navigation | Core |
| Comparison/cards | Responsive cards and semantically ordered content | Core |
| Knowledge check MC/MA | Correct answer, rationale, retries, feedback | Core |
| True/false | Feedback and scored/unscored modes | Core |
| Text entry | Normalization, alternatives, feedback, optional partial match | Core |
| Matching | Accessible pair-by-pair non-drag equivalent | Core |
| Sequencing/sorting | Keyboard and button-based moving, announcement of order | Core |
| Image hotspots | Clickable visible markers + equivalent labeled list and descriptions | Core |
| Video checkpoints | Timed pauses for questions with captions/transcript unaffected | Interactive |
| Branching scenario | Nodes, choices, paths, outcomes, validation | Interactive |
| Simulated UI steps | Screenshot + semantic hotspots + step instructions + feedback | Interactive |
| Question bank | Pools, seeded randomization, objective tags, feedback | Interactive |
| Conditional reveal | Rule-based visibility with author preview and accessible announcements | Advanced |
| Reusable widget/plugin | Versioned verified plugins with manifest & a11y contract | Advanced |

**Baseline target:** ~15–20 production-ready components with tested accessibility. Do not count a component as available if it only has a visual mockup.

### 2.2 Interaction runtime

- Pure/reproducible state machine: event → guard/condition → action(s) → new state → resulting view.
- Actions: navigate, set variable, increment score, display feedback, reveal content, finish attempt, mark objective, send internal telemetry event.
- Variables: string, boolean, number, enum, list of bounded scalar values. Persist only whitelisted learner-related state.
- Author-friendly rule editor: **When [event] and [conditions] then [actions]**. Rules saved as AST, not executable JavaScript strings.
- Validate unreachable nodes, dead ends, missing feedback, cycles requiring exit, undefined variables, conflicting scoring paths, and inaccessible outcomes.
- Undo/redo within editor is separate from learner history; learner retries cannot accidentally reissue credit events.
- Offer a state/debug inspector for advanced authors only.
- For SCORM 1.2, avoid saving huge raw state; compact bookmarks, completion flags, and essential variable values; warn before exceeding 4096-character suspend-data budget.

### 2.3 Assessment behavior

- Question objects are reusable, versioned, tagged with objective IDs, scoring weights, feedback, and difficulty metadata.
- Assessment policies: formative/summative, pass score, number of attempts, retry routing, question randomization, partial credit, and answer review visibility.
- Do not expose correct answers inside rendered DOM before completion if avoidable; **client-only content cannot protect answer keys against motivated inspection**. Explain limitation for high-stakes assessment.
- Record independent concepts: `progress`, `completed`, `passed`, `rawScore`, `maxScore`, `attemptId`, `timeSpent`, `objectiveResults`.
- Document target-standard-specific mapping rather than assuming all LMSs record every interaction.

---

## 3. Writing Quality Assistant — no generative AI

### 3.1 Core feature requirements

- Run real-time spelling checks on title, body, quiz stem/options, feedback, captions/transcript text, accessible labels, alt text, and scenario nodes.
- Provide nonintrusive underline + right-click/context menu suggestions; include **Replace**, **Replace all in project**, **Ignore once**, **Ignore in project**, **Add to dictionary**.
- Use detected author language/declared locale, configurable language per content segment (BCP 47 tags). Avoid flagging technical jargon and proper nouns by default when placed in custom dictionary.
- Work **offline**: browser native spellchecking is a convenience fallback; bundle an offline dictionary-based engine (e.g. Hunspell-compatible dictionaries with a permissively licensed engine) for consistent diagnostics/reporting. Audit the license of every dictionary independently.
- Allow project dictionary, personal dictionary, institutional dictionary, and ignore list, merged with predictable priority; never silently upload author text to a provider.
- Provide project-level spelling report with source block ID, suggested replacements, locale, and status; text in warnings must be accessible to screen readers.
- Optional deterministic, explainable lint checks: repeated spaces, duplicate adjacent words, broken links, all-caps headings, excessively long sentences, ambiguous link text, undefined acronyms, inconsistent term capitalization, and text complexity warnings.
- Distinguish objective spelling errors from subjective style hints; do not block publishing for stylistic wording alone.
- Launch with an **English-first** editor and English dictionaries (at least `en-US`, `en-GB`); support downloadable/importable language packs with BCP 47 identifiers and independently reviewed licenses. Do not hardcode English strings into the editor or learner runtime.
- Give authors a language selector at project, lesson, block, and text-span levels; inherit locale hierarchically, and show **dictionary unavailable** (not `0 spelling issues`) when a dictionary is missing.
- Allow a user to install dictionaries without a central account, cache them for offline use, and export lists of additional project-specific terms. Supply locale-specific tokenization and morphology adapters as language packs mature.
- Design the translation system for pluralization, date/number formatting, directionality, and accessible language-of-parts markup; launch user-facing translation coverage only when vetted.
- Right-to-left and mixed-language text is supported at data model level; verify language-part markup.

### 3.2 Implementation approach

- `WritingQualityProvider` interface with `check(blockText, locale, dictionaries) → QualityIssue[]`.
- Adapter 1: browser `spellcheck` for immediate UX if supported.
- Adapter 2: offline project-owned dictionary engine in a Web Worker for reproducible cross-browser checks.
- Separate deterministic lint rules, not an LLM.
- Use debouncing and incremental paragraph checks to avoid UI latency; cache keyed by text revision + locale + dictionary version.
- User preferences permit disabling visible spelling underlines while retaining report scanning.

### 3.3 Acceptance cases

- Typo in a quiz option, alt-text field, and scenario feedback appears in Quality Center; author can navigate to each location and repair it without losing cursor position.
- An intentionally specialized term added to the project dictionary is not flagged after offline reopen.
- Mixed-language content is checked using the declared per-segment locale.
- Works with keyboard-only and screen reader in all supported browsers.
- A slow dictionary worker never blocks typing or causes lost edits.

---

## 4. Accessibility architecture — WCAG 2.2 AA plus ATAG guidance

### 4.1 Two independent targets

1. **Authoring tool UI:** All project management, editor panels, dialogs, visual interaction editors, templates, importers, previews, and quality reports target WCAG 2.2 AA, guided by ATAG 2.0 Part A.
2. **Generated learner output:** Every built-in block, assessment, navigation element, player, and generated package targets WCAG 2.2 AA, guided by ATAG 2.0 Part B (support authors in producing accessible content).

Meeting automated test rules is **not** equivalent to a conformance certification; manual verification is part of the release and publishing workflow.

### 4.2 Accessibility Inspector design

- **Live checks** on edited components and **full-course scan** on demand and before publish.
- Issue record: unique stable ID, criterion, severity (blocking/error/warning/manual-review), confidence (automatic/heuristic/manual), block path, description, example fix, current disposition, reviewer and revision timestamp where applicable.
- Selecting issue focuses and outlines the corresponding editor control without moving screen-reader focus unexpectedly.
- Single-action fixes where safe: heading hierarchy, missing `lang`, descriptive default button name, too-small control, nonsemantic decorative icon. Never invent alt text or caption meaning.
- Manual checks include: adequacy of alt text, transcript quality, logical reading order, understandable error feedback, context of links, meaningful sequence, video descriptions, cognitive load, and interaction equivalence.
- Export accessibility report in human-readable HTML or JSON, optionally linked to project revision. A package may have explicit unresolved manual checks; report status honestly.
- **No accessibility hard block on publishing.** Known critical findings (e.g., interaction with no keyboard equivalent, missing control name, autoplay without control, focus trap) receive a high-visibility warning and a **Continue publishing with unresolved issues** action for the instructional designer. This does not imply the issue is acceptable or compliant.
- Before proceeding with unresolved accessibility findings, show an issue count, affected WCAG criteria, learner impact, report export, and an acknowledgment that the resulting package may not meet WCAG 2.2 AA; preserve acknowledgment, unresolved findings, package hash, and project revision in an audit record.
- Avoid conflating accessibility warnings with **technical export failures and security defects**: invalid manifests, unsafe content or other conditions preventing safe/valid packaging may still stop export with a repairable error.
- In self-hosted collaboration, the user in the **Instructional Designer** role may acknowledge and continue without separate administrator approval; solo authors have the same capability. No misleading “WCAG certified” badge or silent suppression of issues.

### 4.3 WCAG 2.2 specifics to implement

| Focus | Example requirements and validation |
|---|---|
| 1.1.1 Non-text content | Required alt or declared decorative; complex graphics allow long description |
| 1.2.x Time-based media | Captions/transcripts; manual review for synchrony, accuracy, and audio description as applicable |
| 1.3.1/1.3.2 Info/sequence | Semantic headings, lists, tables, reading order; no image-only text controls |
| 1.4.3/1.4.11 Contrast | Text and nontext contrast across all author-selectable themes and states |
| 1.4.10 Reflow | Learner content at 320 CSS px equivalent; tool reflow where applicable |
| 1.4.12 Text spacing | No clipped text when spacing is adjusted |
| 2.1.1/2.1.2 Keyboard / no trap | Every task operable; focus can exit editor/interaction |
| 2.2.x Timing | Time limits adjustable/disabled except genuine exceptions; never hide crucial assessment feedback prematurely |
| 2.3.1 Flashing | Prevent risky flashes and respect reduced motion |
| 2.4.3/2.4.7 Focus | Logical focus order; visible indicator |
| **2.4.11 Focus Not Obscured (Minimum)** | Sticky bars/drawers cannot entirely hide focused control |
| **2.5.7 Dragging Movements** | Buttons/select-move controls as alternatives to drag in editor and learner activities |
| **2.5.8 Target Size (Minimum)** | Check 24x24 CSS px or applicable spacing/exception logic, including hotspots |
| 3.1.1/3.1.2 Language | Course/page language + language of parts |
| **3.2.6 Consistent Help** | Help stays in a predictable relative location |
| **3.3.7 Redundant Entry** | Avoid asking for same information unnecessarily in multi-step flows |
| **3.3.8 Accessible Authentication** | Optional server auth must not require cognitive function tests without an accessible method |
| 3.3.1–3.3.3 Input feedback | Specific error descriptions and known correction suggestions |
| 4.1.2/4.1.3 Roles/status | Correct accessible name/role/state; polite status announcements without stealing focus |

> WCAG 2.2 removed the obsolete 4.1.1 Parsing success criterion. Do not mislabel it as a WCAG 2.2 requirement, although valid markup and robust DOM remain essential engineering practices.

### 4.4 Built-in interaction accessibility contract

Every interaction implements:

```ts
interface InteractionAccessibilityContract {
  keyboardOperation: 'complete';
  pointerAlternativeToDrag?: true;
  semanticDescription: string;
  focusEntryStrategy: 'logical' | 'explicit';
  focusExitStrategy: 'logical' | 'explicit';
  screenReaderStatusAnnouncements: string[];
  respectsReducedMotion: true;
  supportsZoomAndReflow: true;
  authorChecksRequired: string[];
}
```

- Matching and sorting always provide a list/button or select-and-place alternative.
- Hotspot images include a semantic list of the same choices in logical order.
- Video activities provide accessible transcripts and do not prevent access to caption settings.
- Simulated interfaces do not rely on screenshot pixel positions alone; use semantic target definitions and equivalent action lists.
- Avoid requiring a timer, gesture, or audio-only cue to pass an assessment.

### 4.5 Required manual test matrix

Test with keyboard-only, high zoom (200% and 400%), text-spacing overrides, reduced motion, high contrast, switch-style operation where possible, NVDA + Firefox/Edge, JAWS + Chrome/Edge where available, VoiceOver + Safari (macOS/iOS), and touch without dragging. Test editor and exported learner package separately.

---

## 5. Repository and modular technical architecture

### 5.1 Preferred stack

- **TypeScript** (strict mode) across editor, renderer, converters, and testing utilities.
- **React + Vite** for PWA interface; use accessible headless UI patterns and design tokens.
- **Tiptap/ProseMirror** for rich text with custom schema nodes tied to the course model. Prohibit arbitrary HTML as the canonical source.
- **Zod/JSON Schema** for document serialization, migrations, and runtime contract validation.
- **IndexedDB** for metadata and operational caches; **Origin Private File System (OPFS)** when supported for large media/assets; adapters for alternate browser storage.
- **Service Worker + versioned precache** for offline editor loading; do not cache sensitive content in uncontrolled third-party CDNs.
- **Web Workers** for parsing, spelling, validation, thumbnails, and ZIP output.
- **zip.js or fflate** for archive IO; XML parser/writer with DTD/entity expansion disabled/avoided.
- **Playwright + Vitest + axe-core** and CI that builds and smoke-tests actual exports.
- **Optional collaboration service:** ASP.NET Core (Windows/Linux), WebSockets, SQLite initially, OIDC + local accounts, object storage on disk; no dependence on Docker or external database for first installation.
- **Optional CRDT editor sync:** Yjs for text/structured updates, carefully bridged to canonical JSON schema; design/version operations may need transaction-based coordination.

### 5.2 Monorepo layout

```text
lessonglyph/
  apps/
    studio-pwa/                # static authoring UI
    collab-server/             # optional ASP.NET Core service
    package-smoketest/         # independent LMS/LRS simulation harness
  packages/
    course-schema/             # JSON schemas, TS types, migrations
    editor-core/               # commands, history, selection, validation
    editor-ui/                 # panels, templates, import UI, quality views
    learner-runtime/           # framework-independent player
    interactions/              # vetted first-party components
    assessments/               # question engine and scoring
    assets/                    # hashing, blobs, media processing
    imports/                   # docx/pptx/pdf/media conversion
    storage-local/             # IndexedDB/OPFS + transactional snapshots
    collaboration-client/      # optional; never imported by offline core
    writing-quality/           # spelling & deterministic lint
    accessibility/             # authoring and learner checkers
    learning-events/           # normalized internal event model
    export-html5/
    export-scorm12/
    export-scorm2004/
    export-xapi/
    export-cmi5/
    standards-common/          # identifiers, launch/session adapters
    theme-system/              # neutral base plus accessible institutional brand packs
    plugin-sdk/                # signed/approved manifest, capability permissions, lifecycle
    localization/              # locale packs, dictionaries, translation infrastructure
    test-fixtures/
  docs/
    architecture/
    standards-mapping/
    accessibility/
    interoperability/
    contributor-guide/
```

### 5.3 Dependency boundaries

- `course-schema`, `learning-events`, and `learner-runtime` must **not** depend on React or collaboration.
- Exporters consume a **frozen validated course snapshot**, never live editor DOM.
- Converters yield the same canonical blocks consumed by direct authoring; never create a parallel “imported page” runtime.
- Collaboration is a replaceable persistence/sync layer, not a source-of-truth format.
- LMS-specific adaptations are versioned presets layered on top of standards-based exports.
- Learner runtime must function without any editor packages, storage access to author projects, or author authentication.

### 5.4 Performance budgets (initial targets, measure in CI)

- Typing/selection remains responsive with 250+ blocks and hundreds of embedded media references; editor work per keystroke should not synchronously parse the whole course.
- Quality scan and imports run off main thread when practical; provide progress and cancel.
- Large videos are referenced/streamed/chunked without reading all media into JavaScript heap at once.
- Player should prioritize small assets, progressive media loading, and limited runtime dependencies; record export size and initial asset counts in the report.
- Targets are engineering budgets, not claims: define measured reference hardware and revise after profiling.

---

## 6. Canonical course document and schema

### 6.1 Invariants

- Immutable IDs for course, modules, blocks, objectives, questions, interaction nodes, media, and statements.
- Explicit `schemaVersion`, stable import provenance, and course revision.
- Language code uses BCP 47; every asset tracks accessibility metadata and author permissions.
- No absolute OS paths or credentials inside project files.
- Content references assets by immutable content hash, not by blob URLs.
- Published package stores only learner-required content, not editor caches or sensitive reviewer notes.
- Progress/scoring rules are canonical across output adapters; a failed export must not mutate the project.
- Do not place script source, eval strings, or untrusted HTML in executable author content.

### 6.2 Example TypeScript types

```ts
type UUID = string;
type Locale = string; // BCP 47, validated

type BlockType =
  | 'richText' | 'image' | 'callout' | 'accordion' | 'tabs' | 'flashcards'
  | 'audio' | 'video' | 'timeline' | 'comparison' | 'quiz'
  | 'matching' | 'sorting' | 'hotspot' | 'branchingScenario'
  | 'videoCheckpoint' | 'uiSimulation';

interface CourseProject {
  schemaVersion: '1.0.0';
  id: UUID;
  revision: number;
  metadata: {
    title: string;
    description?: string;
    locale: Locale;
    authors: Array<{ name: string; role?: string }>;
    attribution?: string;
    license?: string;
    createdAt: string;
    updatedAt: string;
  };
  themeId: string;
  modules: Array<{
    id: UUID; title: string;
    lessons: Array<{
      id: UUID; title: string;
      blocks: ContentBlock[];
    }>;
  }>;
  objectives: LearningObjective[];
  questions: QuestionBank;
  assets: Record<string, AssetMetadata>; // keyed by SHA-256
  interactionGraphs: Record<UUID, InteractionGraph>;
  grading: GradingPolicy;
  completion: CompletionPolicy;
  tracking: TrackingPolicy;
  dictionaries: { projectTerms: string[]; ignoredTerms: string[] };
  sourceImports: ImportProvenance[];
  authorReview: Record<string, ReviewFinding>; // not published by default
}

interface ContentBlock {
  id: UUID;
  type: BlockType;
  version: number;
  locale?: Locale;
  content: unknown; // discriminated, versioned schema per block type
  accessibility?: { reviewStatus?: 'pending'|'reviewed'; notes?: string };
}

interface LearningObjective { id: UUID; label: string; tags?: string[]; }
interface AssetMetadata {
  sha256: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  altText?: string;
  decorative?: boolean;
  transcriptAsset?: string;
  captionAsset?: string;
  attribution?: string;
  license?: string;
  source?: string;
}
interface GradingPolicy { passingPercent: number; aggregateMode: 'weighted'|'points'; }
interface CompletionPolicy {
  mode: 'allRequiredLessons'|'requiredActivities'|'assessment'|'customRule';
  requiredActivityIds?: UUID[];
}
interface TrackingPolicy { recordQuestionResponses: boolean; collectOptionalDiagnostics: boolean; }
interface QuestionBank { questions: Record<UUID, Question>; pools: Record<UUID, QuestionPool>; }
interface ImportProvenance { sourceName: string; sourceSha256: string; importedAt: string; unresolvedWarnings: string[]; }
interface ReviewFinding { criterion: string; status: string; reviewer?: string; revision: number; }
// Also define Question, QuestionPool, InteractionGraph with discriminated, validated types.
```

### 6.3 Interaction graph model

```ts
interface InteractionGraph {
  id: UUID;
  version: number;
  entryNodeId: UUID;
  nodes: Array<{
    id: UUID;
    kind: 'prompt'|'decision'|'feedback'|'outcome';
    title: string;
    blocks: ContentBlock[];
  }>;
  edges: Array<{
    id: UUID;
    from: UUID;
    to: UUID;
    label?: string;
    guard?: ConditionExpression; // typed AST, never arbitrary JS
    actions?: ActionExpression[];
  }>;
  variables: Record<string, { type:'number'|'boolean'|'string'|'enum'; initial: unknown }>;
}
```

Provide deterministic interpreter functions `applyEvent(state, event, graph)` and validation `validateGraph(graph)` with cycle, unreachable node, uninitialized variable, dead-end, and scoring rules. Use JSON Schema fixtures as executable contract tests.

### 6.4 Portable `.lessonglyph` source archive

```text
project.lessonglyph   # ZIP container with custom extension
├── project.json       # canonical document, fixed schema
├── manifest.json      # format version, hashes, resources, licensing
├── assets/<sha256>.<ext>
├── source-documents/   # optional original imports
├── previews/           # optional non-authoritative thumbnails
└── review/             # optional author-only review metadata
```

Archive reader requirements: reject path traversal (`../`), absolute paths, symlink escapes, suspicious ZIP ratios, oversized entry counts, malformed XML, and malicious SVG/HTML. Verify hashes. Import into temporary state and atomically swap only after validation.

### 6.5 Migrations and compatibility

- Every released schema has a forward migration function and fixture snapshots.
- Never silently rewrite archived originals; prompt before migrating, create a recovery checkpoint.
- Unknown plugin block types stay as inert placeholders with metadata, never execute unrecognized code.
- Only **approved plugins** may be installed or enabled. Support a built-in allowlist for offline personal use, and an institution-managed approval catalog when a collaboration server is configured.
- A plugin declares its stable ID, version, supported studio/runtime/schema versions, requested capabilities, asset hashes, licensing, accessibility contract, export renderers, and migration rules. Validate before installation; deny missing, tampered, incompatible, revoked, or unapproved components.
- Plugins run with least-privilege APIs and isolation as appropriate. Do not permit plugins to bypass content sanitization, silently access all projects, exfiltrate text, or execute unrestricted code in exported learner content. Provide a non-plugin fallback for imported courses referencing unavailable components.
- Export format independent of source schema version.

---

## 7. Local-first storage, backups, and offline behavior

- Use IndexedDB for projects index, revision metadata, edits, thumbnails, and journal; OPFS for large binary assets when supported, with IndexedDB Blob fallback.
- Atomic snapshot flow: validate project → persist draft + assets → update durable pointer → report **Saved**; recover using latest committed snapshot if transaction crashes.
- Track storage quota and request persistent storage through `navigator.storage.persist()` where available; explain browser/browser-profile deletion risk.
- Make **Export editable backup** prominent; suggest periodic backups and before risky imports/updates.
- Support `showOpenFilePicker`/`showSaveFilePicker` only on supported browsers; always offer standard file input and Blob download fallback.
- Avoid relying on `file://` pages or third-party CDNs for offline authoring; run the static PWA from HTTPS or localhost, precache immutable assets, and verify offline reopening.
- Cached app upgrades must not destroy document data; handle schema migration transactionally with rollback.
- Optional scheduled local backup reminders are in-app while open, not promises of background cloud service.
- Keep imported assets private; no background upload or external analytics.
- Define limits for project asset counts, archive size, worker memory, and storage warnings; validate on low-storage devices.

---

## 8. Optional self-hosted collaboration service

### 8.1 Requirements

- **Not required for solo users or offline editing.** Install separately on Windows or Linux.
- Suggested baseline: ASP.NET Core Web API + WebSocket endpoints + SQLite + filesystem object storage; PostgreSQL optional later for scale.
- Identity: OIDC integration where configured; local accounts as fallback; roles owner/editor/commenter/reviewer/viewer/admin.
- Tenant/project permissions, audit log, version history, immutable publication snapshots, and resumable asset transfer.
- Server stores canonical document revisions + asset hashes, not renderer-derived HTML.
- Text-level collaboration may use Yjs with adapters; structural changes need explicit conflict/ownership rules and cannot silently discard simultaneous section edits.
- Offline edits produce a local operation queue with IDs, base revision, idempotent delivery, and conflict UI when automatic merge is unsafe.
- Support controlled institutional templates, theme packs, project dictionaries, approved plugin catalogs, and shared media libraries.
- Start with a **neutral, contemporary, accessible theme** for both studio and exported content. Allow optional course-theme presets and institution branding (logo, colors, fonts, spacing, headers, navigation treatment) via versioned design tokens; reject or warn on contrast/interaction violations before applying a theme.
- Theme editing supports live desktop/tablet/mobile and high-contrast/reduced-motion preview. Authors may restore accessible defaults without losing content; custom design packs do not require a server.
- Avoid central server dependence for previews and exports; those remain available locally unless publisher explicitly requires server-only secrets/services.

### 8.2 API outline (initial)

```text
GET    /api/v1/projects
POST   /api/v1/projects
GET    /api/v1/projects/{id}
POST   /api/v1/projects/{id}/revisions
GET    /api/v1/projects/{id}/revisions/{revision}
POST   /api/v1/assets/initialize
PUT    /api/v1/assets/{digest}/chunks/{index}
POST   /api/v1/assets/{digest}/complete
GET    /api/v1/templates
POST   /api/v1/projects/{id}/reviews
GET    /api/v1/projects/{id}/audit
WS     /api/v1/projects/{id}/presence
```

API security: role-specific authorization on each operation, CSRF protection where relevant, secure cookies, strict CORS, rate limiting, TLS, request size limits, audit redaction, and path canonicalization.

---

## 9. Browser-side import architecture

### 9.1 Import flow

1. Identify MIME/type and confirm size/complexity.
2. Parse document in a worker; retain source file and internal provenance.
3. Build a structured intermediate representation (IR) of headings, paragraphs, lists, images, slide/page order, tables, and media.
4. Map IR into native content blocks; never directly insert untrusted HTML.
5. Generate an **import review report** listing unsupported animation, missing media, poor reading order, layout ambiguity, inaccessible originals, and extraction confidence.
6. Author reviews converted sections and chooses to import all, selected pages, or a curated lesson outline.
7. Run spelling, WCAG, broken-link, and unsupported-component checks.
8. Commit as a reversible authoring transaction; original source retained optionally.

### 9.2 Format-specific requirements

| Input | Preferred strategy | Risks/limitations |
|---|---|---|
| DOCX | Parse OOXML (e.g., audited Mammoth/office parser) into semantic IR; extract images, headings, lists, tables | Complex layouts, text boxes, tracked changes; preserve provenance and warn |
| PPTX | Parse OOXML slide text, notes, media and relationships; propose slide→section mapping | Animations, SmartArt, themes, slide masters, group transforms may not survive; no pixel-perfect promise |
| PDF | PDF.js-style selectable text and embedded images; preserve page references and reading-order uncertainty | PDFs are presentation-oriented; complex positioning, scanned content, and tables require review |
| Audio/video | Browser-safe upload, chunking/hash, player integration, author-supplied captions/transcripts | Browser codec variation, large files, no automatic transcription at launch |
| Images/SVG | Extract size/type, sanitize active SVG, metadata for alt and attribution | SVG scripting and malicious references; animated images need reduced-motion consideration |
| Captions | Parse and validate WebVTT, support compatible subtitle conversion via vetted parser | Timecode mismatch and content accuracy need manual check |

**OCR:** Exclude from initial required path, or add a separate optional, user-initiated, offline WebAssembly module with explicit large-download and performance warning. Never claim scanned PDFs are converted faithfully without OCR review.

### 9.3 Import error UX

- Show a clear summary: “Imported 24 of 30 slides; 6 require review.”
- Provide side-by-side source preview and structured output, keyboard accessible.
- On parse failure, preserve the original file and author project state.
- Imported copyrighted material is not assumed redistributable; allow author attribution/license marking.

---

## 10. Learner runtime and canonical learning events

### 10.1 Runtime boundaries

- Static app with content JSON and deterministic rendering, no dependency on authoring backend.
- Supports bookmarking, resume, attempts, goals, navigation, accessible focus handling, language, and reduced-motion settings.
- Internal events are transport-agnostic. Adapter translates these into SCORM data model calls, xAPI statements, or local demo state.
- Never assume `localStorage` can serve as authoritative LMS persistence; only use local fallback for clearly labeled standalone non-LMS mode.
- Navigation state must not drift from grading/completion state.

### 10.2 Event contract

```ts
type LearningEvent =
  | { id:UUID; kind:'attempt.started'; occurredAt:string; attemptId:UUID }
  | { id:UUID; kind:'lesson.visited'; occurredAt:string; attemptId:UUID; lessonId:UUID }
  | { id:UUID; kind:'interaction.answered'; occurredAt:string; attemptId:UUID;
      interactionId:UUID; response:unknown; correct?:boolean; score?:number }
  | { id:UUID; kind:'objective.updated'; occurredAt:string; attemptId:UUID;
      objectiveId:UUID; achieved:boolean; score?:number }
  | { id:UUID; kind:'progress.changed'; occurredAt:string; attemptId:UUID; progress:number }
  | { id:UUID; kind:'attempt.completed'; occurredAt:string; attemptId:UUID;
      success:boolean; scoreScaled?:number; durationMs:number };
```

- Event IDs are stable across retries of outbound sending, and statement translation is deterministic.
- Define personal-data minimization by default: optional response details off where not required; no author telemetry by default.
- Use a single learner attempt state machine for all publishing targets. Exports encode the same semantics with differing affordances.
- Source snapshots and immutable activity IDs make longitudinal tracking possible across versions; treat a materially changed assessment as a new activity version.

---

## 11. Exporters: contracts, adapters, and package structure

### 11.1 General pipeline

```text
Canonical snapshot
  → schema validation
  → asset/license/security checks
  → writing-quality scan + accessibility report
  → course behavior validation
  → target profile compatibility analysis
  → deterministic render/bundle
  → standards-specific manifest + runtime adapter
  → archive integrity and standards lint
  → downloadable package and detailed validation report
```

Exports should be reproducible from the same frozen source, versioned toolchain, and configuration: canonical path sorting, timestamps normalization where feasible, content hashing, and manifest checks. External embeds are opt-in with offline behavior warnings.

### 11.2 HTML5 / standalone

```text
course-html5.zip
├── index.html
├── course.json
├── runtime/
├── assets/
└── manifest.json
```

No LMS APIs required. Show learner progress as local-only when offline, never assert an LMS grade exists. Can be hosted as static content under HTTPS. Prefer no service worker inside export unless explicitly requested and tested for LMS conflicts.

### 11.3 SCORM 1.2

```text
course-scorm12.zip
├── imsmanifest.xml
├── index.html
├── course.json
├── runtime/
└── assets/
```

- Default **single SCO** launch; internal navigation and completion logic owned by course runtime. More complex multi-SCO sequencing belongs to a later feature.
- Discover `window.API` in allowed parent/opener search bounded to avoid cross-origin access exceptions.
- Implement `LMSInitialize`, `LMSGetValue`, `LMSSetValue`, `LMSCommit`, `LMSFinish`, `LMSGetLastError`, `LMSGetErrorString`, `LMSGetDiagnostic` with stateful error handling and legal lifecycle.
- Mapping: course success/completion need an explicit policy for `cmi.core.lesson_status` (one status field), score to `cmi.core.score.raw/min/max`, duration to `cmi.core.session_time`, resume state to `cmi.suspend_data`, location to `cmi.core.lesson_location`; verify fields and modes in conformance tests.
- Assume SCORM 1.2 suspend budget **4096 characters**; serialize compact, compress only when size savings survive representation, reject/truncate never silently; warn if a scenario cannot reliably resume.
- Use `cmi.core.exit = suspend` when required for suspend behavior, respecting LMS lifecycle; commit before finish and on controlled checkpoints.
- Avoid relying on browser `beforeunload` as the only persistence mechanism.
- Do not claim SCORM 1.2 can report separate completion and pass/fail states.

### 11.4 SCORM 2004 (4th Edition initial target)

```text
course-scorm2004.zip
├── imsmanifest.xml  # version-specific schema and namespaces
├── index.html
├── course.json
├── runtime/
└── assets/
```

- Search for `window.API_1484_11` with same bounded, defensive discovery logic.
- Implement `Initialize`, `GetValue`, `SetValue`, `Commit`, `Terminate`, and error functions.
- Map completion to `cmi.completion_status`, success to `cmi.success_status`, score to `cmi.score.raw/min/max/scaled`, progress to `cmi.progress_measure` as supported, duration to `cmi.session_time`, bookmark to `cmi.location`, state to `cmi.suspend_data`.
- SCORM 2004 suspend budget **64000 characters** in standard data model; enforce edition-specific model semantics.
- Make explicit SCORM 2004 4th Edition manifest/profile validation; do not reuse 1.2 XML with a renamed namespace.
- Sequence via single SCO initially; report that multi-SCO sequencing is out of scope at launch.
- Show a **compatibility warning** for Moodle's native SCORM support: full SCORM 2004 is not supported natively; offer 1.2 as a practical alternative.

### 11.5 Standalone xAPI (separate from cmi5)

- Provide xAPI-enhanced **hosted HTML5** content with endpoint/profile configuration, not a mythical universal LMS-importable “xAPI ZIP.” A ZIP of hosted assets alone does not define a universal LMS launch protocol.
- Transport versions behind adapter boundary. Current IEEE/ISO/IEC 39274-1-1-2025 / IEEE 9274.1.1-2023 xAPI base standard informs modern xAPI 2.x support; optional 1.0.3 interoperability profile can support established LRS implementations.
- Event-to-statement mapper sets `id`, `actor`, `verb`, `object`, `result`, and appropriate `context`/registration. Use stable activity IDs and RFC-valid identifiers.
- LRS endpoint must meet CORS/TLS requirements. The runtime must not embed privileged permanent LRS credentials. Prefer a server-side launch broker or short-lived, narrowly scoped credentials issued by an approved host system.
- Durable outbound statement queue with stable statement IDs, exponential backoff, retry/error UI, and appropriately scoped data retention; handle duplicate responses idempotently.
- Test against a standards-conformant LRS and intentionally failing/replaying mock server. Never claim data was recorded until remote acknowledgement where needed.
- Provide diagnostics view for statement payloads with sensitive actor data masked by default.

### 11.6 cmi5

```text
course-cmi5.zip
├── cmi5.xml           # cmi5 course structure; validate exact schema
├── au/index.html      # default single Assignable Unit (AU)
├── au/course.json
├── au/runtime/
└── au/assets/
```

- Implement the **specific current cmi5 specification**, which explicitly references **xAPI 1.0.3**. Do **not** assume an xAPI 2.x-only transport produces conformant cmi5 packages; segregate and version the clients.
- Default single AU; separate AU packaging and ordering as a later enhancement.
- Parse launch parameters, use correct auth/launch data flow, activity/registration/actor identifiers, LMS State resources, moveOn rules, and return URL behavior.
- Respect `initialized`, `completed`, `passed`/`failed`, and `terminated` lifecycle/ordering semantics. Integrate mastery score and moveOn policies.
- Implement conformance tests for completed and passed combinations, interrupted sessions, state recovery, duplicate statements, invalid auth, stale launch, and LMS-directed navigation.
- A generic LRS endpoint is not itself a cmi5 LMS. Validate packaging and launch against a cmi5-capable test platform.

### 11.7 Common compatibility and reporting UX

- Publishing wizard uses **Target:** Generic / Canvas / Moodle / Blackboard / Brightspace / Other; presets are advisory and versioned, not secret conditional code paths.
- Warn when using target-standard capabilities that a selected LMS does not implement, or when claim is untested.
- Choose desired tracking: completion only / completion+score / mastery with objectives / detailed xAPI.
- Show a **mapping preview** before export: “Your LMS will receive: completion, score, session time, bookmark. It may not receive: per-click pathway.”
- Generate a package validation JSON, human-readable HTML, and asset license inventory.
- Maintain interoperability test fixtures for each standard independently, including actual import in representative LMSs.

---

## 12. Publishing data mappings and reference behaviors

| Internal state | SCORM 1.2 | SCORM 2004 | xAPI (example) | cmi5 |
|---|---|---|---|---|
| Started | initialized LMS session | initialized LMS session | initialized / attempted profile-defined statement | LMS launch + AU initialized lifecycle |
| Progress | `cmi.core.lesson_location` + suspend | `cmi.location` + `cmi.progress_measure` | progress event/profile extension | AU State or allowed statement as specified |
| Completed | `cmi.core.lesson_status=completed` where policy applies | `cmi.completion_status=completed` | completed | AU `completed` |
| Passed | `cmi.core.lesson_status=passed` where policy applies | `cmi.success_status=passed` | passed with score | AU `passed` per moveOn & mastery score |
| Failed | `failed` where policy applies | `cmi.success_status=failed` | failed | AU `failed` per cmi5 rules |
| Score | `cmi.core.score.*` | `cmi.score.*` | result.score | result.score consistent with policy |
| Bookmark | `cmi.suspend_data` + `lesson_location` | `cmi.suspend_data` + `location` | state resource or host service as configured | AU state with cmi5 constraints |
| Question response | interactions model where supported | interactions model where supported | statement/profile | cmi5 allowed statements or AU data according to rules |

**Rule:** Completion and success are independent in the canonical model. The target adapter applies an explicit precedence/mapping policy, records it in export metadata, and tests threshold edge cases (e.g., 79.99%, 80%, no attempt, interrupted attempt).

---

## 13. Quality Center and publish gate

### 13.1 Four inspection views

1. **Writing:** spelling, language mismatch, terminology, broken links, inconsistent terms, deterministic readability hints.
2. **Accessibility:** WCAG 2.2 AA automated rules, manual checklist, interaction equivalence, media tracks, contrast and keyboard behavior.
3. **Instructional:** ungraded required activity, unreachable branch, question missing feedback, unmet learning objective, ambiguous completion, unanswered assessment paths.
4. **Publishing:** unsupported LMS capability, absent license info where policy requires, invalid manifest metadata, oversized bookmark, external asset availability, xAPI/cmi5 credentials or launch gaps.

### 13.2 Severity levels and disposition

```ts
type QualitySeverity = 'blocker'|'error'|'warning'|'suggestion'|'manual-review';
type ReviewDisposition = 'open'|'fixed'|'not-applicable'|'reviewed-with-evidence'|'accepted-risk';
interface QualityIssue {
  id:string; checkId:string; severity:QualitySeverity;
  blockId?:string; targetProfile?:string;
  wcagCriterion?:string; message:string; suggestedFix?:string;
  confidence:'automatic'|'heuristic'|'manual';
  disposition:ReviewDisposition; revision:number;
}
```

- **Accessibility findings do not prevent publication.** If unresolved accessibility issues exist (including issues marked `blocker` by the checker), show a prominent warning, let the instructional designer inspect the report, and require one explicit acknowledgment before generating the export. Store the acknowledgment with the project revision and package identity. In solo mode, the current author can continue; in shared mode the `instructional-designer` role can continue without administrator intervention.
- Keep the internal severity label `blocker` to indicate high learner impact, **not** an unoverrideable publishing gate. Use a separate `export-failure` class for invalid packages, security concerns, or fundamental serialization failures; these may remain hard stops.
- Warnings cannot be dismissed invisibly and the inspector must never label unreviewed or unresolved findings as passed.
- Unreviewed manual checks stay labeled *unreviewed* rather than passed.
- Checks are revision-aware: editing a block invalidates prior manual signoff when relevant.
- Never allow a “fix all accessibility issues” operation that generates unsupported claims about subjective content.

### 13.3 Preflight checklist examples

- Course title, locale, completion and scoring policy present.
- Images correctly classified as informative/decorative; meaningful alt texts manually reviewed.
- Interactive components include keyboard and non-drag alternatives.
- All author-controlled themes meet prescribed text/control contrast requirements.
- Videos have caption/transcript plan and required review.
- Question feedback and branch outcomes are meaningful and reachable.
- Spelling findings are reviewed; project terminology is accounted for.
- SCORM manifest and data model pass tests; xAPI statements validate; cmi5 launch behavior confirmed when selected.
- Export archive has no sensitive author-only metadata or credentials.

---

## 14. Security, privacy, and open-source governance

### 14.1 Threat model

- **Untrusted imports:** OOXML/PDF/ZIPs with malicious XML, path traversal, decompression bombs, malformed files, embedded scripts/media URLs.
- **Untrusted author content:** HTML, Markdown, SVG, iframes, data URLs, and dynamic interactions creating XSS in editing and playback.
- **Untrusted plugins:** permission misuse, executable script injection, exfiltration via network or embed.
- **Optional server:** token leakage, privilege escalation, asset enumeration, SSRF for server-proxied URLs, unauthorized collaboration.
- **Exports:** accidentally leaking drafts, private notes, institutional config, LRS credentials, source imports, or personal learner data.

### 14.2 Controls

- Sanitize/allowlist rendered HTML; treat canonical rich text as an AST, never arbitrary HTML.
- Strong CSP; avoid `eval`, inline script injection, or `unsafe-eval`; test LMS constraints separately.
- Use iframe sandbox for third-party embeds and previews, with explicit permissions and postMessage origin checks.
- Do not permit arbitrary author JavaScript in first-party export; advanced logic uses typed declarative rules.
- Validate media MIME/signatures, archive ratios, paths, and content hashes.
- Generated output must escape all author content before HTML/JS/XML serialization.
- Optional server follows secure session, OIDC, rate limits, role-scoped access, audit redaction, and regular dependency patching.
- No student PII required for authoring or local testing. Learner identity is supplied securely by the LMS/host when tracking is enabled.
- Maintain SBOM, dependency license inventory, vulnerability scanning, signed releases where feasible, and reproducible builds.

### 14.3 Licensing decision

- Favor **Apache-2.0** for original code unless a dependency imposes stronger reciprocal obligations; publish an explicit contributor policy.
- Do not integrate incompatible copyleft code into the core and silently relicense it. Reusing eXeLearning code or distributing H5P assets/plugins requires individual GPL/AGPL/other-license analysis.
- Templates, illustrations, fonts, dictionaries, and demo content have their own audited licenses.
- No dependency on proprietary or usage-metered services to compile, edit, or export.

---

## 15. Test plan, environments, and acceptance gates

### 15.1 Automated tests

**Unit:** schema validators, migrations, rules engine, completion/score mapping, UUID stability, hashing, spelling suggestions, offline snapshots, parser normalization, quality rules, XML serialization.

**Property/fuzz:** malformed DOCX/PPTX/PDF/ZIP; archive traversal; enormous XML; weird Unicode; RTL text; long names; filename collision; duplicate IDs; very long resume state; malformed interactions; event retries.

**Component/accessibility:** keyboard navigation and axe-core on authored components and generated player; focus behavior, labels, contrast, reduced motion and alternatives to drag.

**Integration:** import → review → edit → backup → reopen → migrate → publish → validate → simulated learner completion → resume → grade → terminate.

**Export contract:** version-specific XML schemas, manifest path correctness, zip-root placement, SCORM 1.2/2004 API mocks, cmi5.xml, xAPI statement JSON and endpoint mocks.

**Performance:** typing while scans run; document imports with realistic large decks; 250+ block project; media storage; export memory/time; low-storage recovery.

**Offline:** install PWA, disconnect network, relaunch app, open saved project, edit, spelling-check, run accessibility scan, generate HTML/SCORM ZIP, close/reopen without data loss.

**Security:** static analysis, dependency scanning, malicious imports, untrusted SVG, CSP, exported-file secret scanner, permission tests on optional server.

### 15.2 Browser matrix

| Browser | Authoring | Offline | File export | Accessibility |
|---|---|---|---|---|
| Chrome / Edge current | Full supported core | Required | Native file picker if available, fallback download | NVDA / JAWS, keyboard |
| Firefox current | Full supported core | Required | Input/download fallback | NVDA, keyboard |
| Safari macOS current | Full supported core | Required | Input/download fallback | VoiceOver |
| Safari iPadOS current | Responsive core and playback | Test storage constraints | Share/download fallback | VoiceOver + touch |
| Android Chrome current | Learner playback; limited authoring supported as feasible | Test | Download fallback | TalkBack + touch |

Where specific browser features differ, use detection and meaningful fallback rather than browser sniffing. Do not assert every browser supports OS-file write APIs.

### 15.3 LMS and LRS compatibility matrix

- Representative LMS test targets: **Canvas, Moodle, Blackboard Learn, D2L Brightspace**, plus SCORM Cloud reference environment and a cmi5-capable test environment.
- Target-version qualification is required: record platform and release/version, product module/feature flags, date, import workflow, launch behavior, completion, score, suspend/resume, retries, and known issues.
- SCORM 1.2: test in all four where module is available.
- SCORM 2004: test only where supported, and explicitly report unsupported combinations; Moodle native is a known counterexample.
- Standalone xAPI: test against at least one xAPI 2.x-capable LRS and one selected 1.0.3 LRS compatibility profile; track version negotiated.
- cmi5: test actual AU launch and statement lifecycle in a cmi5-capable LMS, not merely against a generic LRS.
- Test iframe and popup launch modes, cross-origin boundaries, navigation, disconnects, failed commits, and learner exit behavior.
- Export report includes **tested**, **not tested**, or **known unsupported** status. No invented conformance labels.

### 15.4 Sample release acceptance scenarios

1. A faculty author imports a 25-slide PPTX, sees slide/notes extraction warnings, converts 80% into native blocks, and edits all converted content without source format knowledge.
2. A faculty author creates a responsive lesson, a matching question, and a video checkpoint; checks all spelling suggestions offline; publishes a SCORM 1.2 package.
3. A blind author can navigate new project → add question → set feedback → run quality check → export by keyboard/screen reader.
4. A learner with no pointer dragging can complete matching/sorting and receive equivalent score feedback.
5. A learner resumes a branching scenario in SCORM 1.2 without exceeding 4096 suspend characters; oversized state yields an actionable publish warning.
6. SCORM 2004 package records separate completion/success status in a supported test LMS; unsupported LMS profile displays warning.
7. cmi5 package initializes, reads launch data, sends required ordered statements, obeys moveOn, and terminates under failure and retry conditions.
8. Offline local project remains usable after network disconnection; project archive can restore content in another supported browser installation.
9. Optional collaboration conflict does not overwrite another author's edits silently; published snapshot is immutable.
10. No privileged LRS secret, unpublished author review, or original source document appears in the learner package unless explicitly authorized.

---

## 16. Phased agent implementation plan and tickets

Coding agents should work **one phase at a time**. After each phase: run automated tests, perform a basic visual/manual UX review, update ADRs, list unsupported features, and do not claim full standards conformance before real testing.

### Phase 0 — Standards and feasibility proof (P0)

- **LG-0001:** Create repo, license policy, engineering standards, CI, security checklist, ADR template. **Done:** clean builds, tests, lint, typecheck on Windows/Linux.
- **LG-0002:** Verify official SCORM 1.2, SCORM 2004 4th, xAPI current, and cmi5 reference requirements; write independently reviewed mapping table and fixture tests. **Done:** no version-blended runtime adapters.
- **LG-0003:** Evaluate DOCX/PPTX/PDF parsing libraries with 3 real-world files each and license/security review. **Done:** recorded fidelity limitations and selected parser adapters.
- **LG-0004:** Build minimal static PWA + local persistence + offline smoke test across target browsers. **Done:** reopen and edit without network.
- **LG-0005:** Build SCORM 1.2 and cmi5 **hello-world conformance spikes** before promising release scope. **Done:** verify actual launch and basic lifecycle against available test tools.

**Exit gate:** architecture decisions documented; working browser-only skeleton; feasibility risks visible.

### Phase 1 — Canonical schema, storage, and basic editor (P1)

- **LG-0101:** Schema v1, type validation, example fixtures, migration framework.
- **LG-0102:** IndexedDB/OPFS storage adapters, transaction journal, crash recovery, storage quota and backup UX.
- **LG-0103:** Portable `.lessonglyph` archive read/write, hash verification, path safety.
- **LG-0104:** Home screen, starter templates, course outline, responsive editor layout, context inspector.
- **LG-0105:** ProseMirror/Tiptap blocks, inline editing, non-drag keyboard reorder, undo/redo.
- **LG-0106:** Neutral accessible course theme tokens, live brand-pack preview, language metadata, core semantic player.
- **LG-0107:** Write mode/Design mode progressive disclosure; first-run usability tests.

**Exit gate:** author can create/reopen/export source project, edit text, and render a responsive standalone course offline; no data loss under reload.

### Phase 2 — Accessibility and spelling foundations (P2; cannot defer to last)

- **LG-0201:** Implement WCAG 2.2 AA component baseline, accessible dialogs, focus management, target sizes, reflow, keyboard navigation.
- **LG-0202:** Accessibility rule catalog; issue data model and project-level Quality Center.
- **LG-0203:** Image alt/decorative classification; headings/language/contrast/link checks.
- **LG-0204:** Offline spelling engine with `en-US`/`en-GB` defaults, optional installable language dictionaries, per-project terms, BCP 47 locale inheritance, and accessible correction UI.
- **LG-0205:** Non-AI deterministic writing hints; full-project report and issue navigation.
- **LG-0206:** Manual review checklist, revision-bound signoff, and explicit **warn-and-continue** accessibility publishing flow for instructional designers, including an auditable acknowledgment and accurate report.
- **LG-0207:** End-to-end NVDA/VoiceOver validation of editor and first learner components.

**Exit gate:** author can find/correct typo and accessibility blockers without AI or network; audit records distinguish automatic/manual.

### Phase 3 — Core content, assessments, and player state (P3)

- **LG-0301:** Content components: text, image, callout, accordion, tabs, flashcards, timelines, cards.
- **LG-0302:** Media player, transcript and caption attachment and validation.
- **LG-0303:** MC/MA, T/F, text entry, matching, sorting, image hotspot with non-drag alternatives.
- **LG-0304:** Question bank, feedback, scoring, retry policies and objective mapping.
- **LG-0305:** Deterministic attempt state machine and internal learning event stream.
- **LG-0306:** Player keyboard, mobile, focus, scoring and accessibility E2E test suite.

**Exit gate:** complete short interactive course with working score, resume, and accessible alternatives.

### Phase 4 — Standards-based exporters (P4)

- **LG-0401:** General deterministic archive, asset collector, report generator, integrity lint.
- **LG-0402:** HTML5 static export and standalone learner progress disclosure.
- **LG-0403:** SCORM 1.2 manifest/API adapter, suspend budget and state mapping.
- **LG-0404:** SCORM 2004 4th manifest/API adapter, independent completion/success.
- **LG-0405:** SCORM simulator with trace view and fault-injection mocks.
- **LG-0406:** SCORM Cloud + Canvas + Moodle + Blackboard + Brightspace test logs; only make verified claims.
- **LG-0407:** Publish wizard compatibility presets and clear preflight report.

**Exit gate:** full SCORM 1.2/2004 validation and at least one supported reference LMS integration per standard; other LMSs separately qualified, not generalized.

### Phase 5 — Branching, simulations, interactive video (P5)

- **LG-0501:** Typed rule AST, interpreter, unit tests and runtime assertions.
- **LG-0502:** Visual branching flow editor with accessible list/tree alternative to visual canvas.
- **LG-0503:** Variables, guards, feedback, score actions, author state debugger.
- **LG-0504:** Video checkpoint authoring and transcript/caption-respecting runtime.
- **LG-0505:** Screenshot-guided equipment/software UI simulator with equivalent textual action list.
- **LG-0506:** Reachability and dead-end scanner, scenario resume-size estimator.

**Exit gate:** complex troubleshooting scenario with valid paths, keyboard alternatives, scoring, replay and LMS bookmarks.

### Phase 6 — Document import pipeline (P6)

- **LG-0601:** Worker-based import framework, IR, provenance, safe temporary staging.
- **LG-0602:** DOCX to semantic blocks and media.
- **LG-0603:** PPTX slides/notes/media to reviewable lessons.
- **LG-0604:** PDF.js-based selectable-text import, page mapping and uncertainty report.
- **LG-0605:** Media, captions and license metadata import.
- **LG-0606:** Side-by-side accessible import review, reversible merge, source retention.

**Exit gate:** Word, PowerPoint, and PDF import with truthful warnings, no malicious active content, editable source output and QC pass.

### Phase 7 — xAPI and cmi5 (P7)

- **LG-0701:** Versioned xAPI 2.x standalone transport and optionally explicit 1.0.3 transport profile.
- **LG-0702:** Auth/launch broker interface, secure config model, retry queue and idempotent statement IDs.
- **LG-0703:** xAPI statement mapper, validation and LRS mock tests.
- **LG-0704:** cmi5 version-specific xAPI 1.0.3 transport and cmi5 course structure exporter.
- **LG-0705:** cmi5 LMS launch, AU lifecycle, State API, moveOn, mastery and termination implementation.
- **LG-0706:** Real LRS/cmi5-compatible LMS integration tests, report of vendor/versions.

**Exit gate:** verified cmi5 launch and completion in compatible platform, independently validated standalone xAPI records; no embedded long-lived institutional credentials.

### Phase 8 — Optional institutional collaboration (P8)

- **LG-0801:** ASP.NET Core service, SQLite, filesystem storage, auth, roles.
- **LG-0802:** Shared projects and templates; immutable revision snapshots.
- **LG-0803:** Realtime text collaboration and deterministic structural conflicts.
- **LG-0804:** Offline operation queue, reconnect, explicit conflict resolution.
- **LG-0805:** Review workflow, audit log, organization dictionary, deployment docs and backups.

**Exit gate:** Windows/Linux self-hosted server, multi-author workflow; solo authoring remains fully independent.

### Phase 9 — Hardening, usability, and 1.0 release (P9)

- **LG-0901:** WCAG 2.2 AA manual audit of editor and representative exports; remediate defects in first-party components and validate the author-controlled **warn-and-continue** flow for remaining course-specific findings.
- **LG-0902:** Native author usability studies with faculty and advanced designers; simplify confusing affordances.
- **LG-0903:** All target browser/LMS matrix smoke tests, per-version results and limitations.
- **LG-0904:** License/SBOM/security audit, malicious import/export QA, CSP validation.
- **LG-0905:** In-app tutorials, example course library, administrator docs, CI release bundles and migration guide.

**Product release gate:** No unresolved critical accessibility defects in the first-party editor or built-in learner components, nor critical security/data-loss defects; all claimed standards supported by concrete test evidence; product usable offline from cached PWA. **Course publication is separate:** author-specific accessibility findings must be visible and acknowledged, but do not block instructional-designer publishing.

### 16.0A Additional acceptance tests for confirmed decisions

- **LG-AC-01 (Locales):** Create a project in English, mark a French-language paragraph (`fr-FR`), install an approved French dictionary, restart offline, and verify language-specific suggestions and `lang` markup. When the dictionary is absent, the report says **not checked** rather than **passed**.
- **LG-AC-02 (Plugins):** An unapproved plugin fails closed without executing; a previously approved plugin with a mismatched SHA-256 fails validation; an approved plugin renders a keyboard-operable activity with standalone HTML and SCORM export. Revocation does not silently corrupt existing projects.
- **LG-AC-03 (Publishing choice):** Create a course with missing informative alt text and an inaccessible authored interaction. The accessibility inspector flags both; the Publish wizard shows a prominent warning and requires explicit acknowledgment. An instructional designer can proceed. The exported audit report lists open findings and the ZIP's integrity hash; it never claims WCAG conformance.
- **LG-AC-04 (Branding):** Start with the neutral accessible theme, apply a permitted institutional logo/color pack, verify focus contrast and responsive preview, and revert to defaults without losing any lesson content.
- **LG-AC-05 (Failure separation):** Accessibility warnings permit continuation; a malicious embedded script, invalid manifest, or unresolvable packaging failure still prevents generating an unsafe or invalid package.

---

### 16.1 Coding-agent execution rules

For every ticket, the agent must deliver:

1. Exact files changed and one-paragraph user-facing behavior summary.
2. New/updated unit/integration/E2E tests and successful command output.
3. Accessibility impact statement and keyboard interactions tested.
4. Data-schema and archive compatibility impact; new migration if needed.
5. Security/licensing considerations for added dependencies.
6. Visual and interaction verification notes or Playwright recordings for user-visible changes when possible.
7. Known limitations, follow-up tickets, and no claim of tested standards that were not actually tested.

**Priority order:** architecture and offline storage → editor usability → a11y/spelling foundations → learning player/assessments → SCORM → advanced interactions → imports → xAPI/cmi5 → optional collaboration → hardening. Parallelize only on stable contract boundaries.

---

## 17. Deferred AI extension architecture (not a launch feature)

Define a disabled extension boundary for future optional local-browser, self-hosted, or configured-provider assistance. Candidate future tasks: document-to-course outline, suggested interactive blocks, quiz draft generation, alternate-text suggestions, language rewrites, localization and scenario graph drafts. Any suggestion must produce the **same canonical, validated editable nodes** used by manual authoring. Requires explicit per-project opt-in, clear data-handling notice, human review, and never automatically labels content accessible. No AI model/runtime/provider code is part of MVP dependencies or export packages.

---

## 18. Decisions confirmed and remaining deployment defaults

1. **First LMS certification targets?** Default: Canvas, Moodle, Blackboard Learn, Brightspace, and SCORM Cloud; record versions, test availability, and module licensing. This does *not* imply each supports every standard.
2. **User-code/plugin policy — confirmed:** approved/audited plugins only; no arbitrary author JavaScript. Introduce a versioned SDK with capability restrictions and a managed approval mechanism.
3. **Media policy?** Default: embed local images/audio and reasonable media where practical; allow external video/large media only after explicit author choice and offline warning.
4. **Accessibility publication policy — confirmed:** prominently warn and give instructional designers the final decision to continue, with revision-bound acknowledgment and report; no separate administrator approval and no accessibility certification claims.
5. **Languages — confirmed:** English-first UI and English dictionaries at launch, with installable offline dictionaries, multilingual authored content, and translation-ready UI architecture.
6. **Collaboration identity?** Default: OIDC and local accounts; no required cloud tenancy, deploy on Windows and Linux.
7. **Project license?** Default: Apache-2.0 original code, audited compatible dependencies and separate content-license metadata.
8. **Legacy PowerPoint/PDF complexity?** Default: fidelity to *meaning and structure*, not slide reproduction; scanned PDFs need opt-in OCR later.
9. **Branding/editor look — confirmed:** neutral contemporary default workspace and accessible player, with interchangeable accessible course themes and optional institutional brand packs.

The four decisions above are final for the initial architecture. Remaining deployment questions include access to target LMS test instances, which additional language packs to distribute first, media hosting policy, and optional collaboration identity configuration. Development may proceed with the stated defaults.

---

## 19. Standards and implementation references (verified November 2026)

- W3C, **WCAG 2.2:** https://www.w3.org/TR/WCAG22/
- W3C, **What's New in WCAG 2.2:** https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C, **ATAG 2.0:** https://www.w3.org/TR/ATAG20/
- IEEE/ISO/IEC **39274-1-1-2025** (xAPI base standard): https://standards.ieee.org/ieee/39274-1-1/12268/
- ADL, **xAPI 1.0.3 reference:** https://github.com/adlnet/xAPI-Spec
- AICC, **cmi5 specification (references xAPI 1.0.3):** https://github.com/AICC/cmi-5_Spec_Current/blob/quartz/cmi5_spec.md
- ADL, **cmi5 Best Practices Guide:** https://www.adlnet.gov/assets/uploads/cmi5%20Best%20Practices%20Guide%20-%20From%20Conception%20to%20Conformance.pdf
- Rustici, **SCORM 1.2 vs. SCORM 2004:** https://scorm.com/scorm-explained/business-of-scorm/comparing-scorm-1-2-and-scorm-2004/
- Moodle, **SCORM FAQ and supported versions:** https://docs.moodle.org/en/SCORM_FAQ
- MDN, **Browser storage persistence/eviction:** https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
- Google, **File System Access API and cross-browser fallback considerations:** https://developer.chrome.com/docs/capabilities/web-apis/file-system-access
- Open source converter candidate, **officeparser:** https://github.com/harshankur/officeParser

### Final caution

This document is an implementable product specification, **not** proof that the proposed software already meets SCORM, xAPI, cmi5, or WCAG requirements. Claims of conformance must follow actual implementation, automated and manual verification, and interoperability testing against published standards and real deployment targets.
