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
