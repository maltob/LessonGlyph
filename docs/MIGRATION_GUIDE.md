# LessonGlyph project migration guide

This guide covers the editable LessonGlyph source project (`.lessonglyph`) and its document schema. It does not describe learner packages such as HTML5, SCORM, xAPI, or cmi5; those are publication outputs, not editable source backups.

## Keep a portable copy

Projects and version history are stored in IndexedDB for the current browser profile and site origin. A different browser profile, device, or hosted origin has a separate project store. To move a course:

1. Open **Projects** or the course's **Settings** and download an editable `.lessonglyph` backup.
2. Copy the downloaded file to the destination device or profile using your normal file-transfer method.
3. Open LessonGlyph at the destination and import the backup. Import creates a separate local project; if its project ID already exists there, LessonGlyph assigns a new ID rather than replacing that project.
4. Open the imported course and review its lessons and media before continuing work.

Use **Restore** in Project settings only when you intend to replace the course currently open. A confirmation appears before replacing it, and LessonGlyph saves the outgoing course to local version history first. Restore keeps the open project's local ID, so an archive whose ID belongs to another local project cannot overwrite that other project. Keep a separate backup before replacing work you may need again. A backup is not synchronized automatically when the source course changes.

Clearing the browser's site data removes the local project store and its version history. A downloaded `.lessonglyph` file is independent of that browser storage and is the portable recovery copy.

Archived projects retain their IDs when restored. If an active project already uses that ID, LessonGlyph leaves the archived copy in the recovery list and reports the collision instead of replacing the active project.

## Supported source versions

| Item | Current write format | Supported older formats |
|---|---|---|
| Project document schema | `avelith.project.v3` (retained for saved-data compatibility) | `avelith.project.v1`, `avelith.project.v2` |
| `.lessonglyph` ZIP archive | LessonGlyph format, version 4 | Legacy `.avelith` format, versions 1–3 |

Version 4 stores media and retained originals as separate content-addressed files, with SHA-256 checks and a license inventory. Earlier `.avelith` archives remain importable: version 3 includes the license inventory, version 2 stores media separately with an integrity-checked resource manifest, and version 1 contains only the project and manifest.

Supported project schemas migrate in sequence to `avelith.project.v3`, which remains in use to preserve compatibility with existing saved projects. When an imported archive needs a schema migration, LessonGlyph asks before continuing. It validates the migrated project before saving it, leaves the original backup file unchanged, and validates the replacement before changing the open course. Unknown or invalid schemas are rejected rather than partially imported.

Existing local projects are normalized when read; when normalization changes a project, the updated record is written to the current browser store. A saved version is normalized and validated when an author chooses to restore it. Keep a portable backup before upgrading a deployment if you need a copy that can be restored independently of this app version.

## Size and integrity limits

- `.lessonglyph` imports are limited to 60 MB total and 512 ZIP entries.
- Project structure is limited to 50 MB before archive packaging.
- Retained original import files are limited to 16 MB total per project.
- Archive resource paths, sizes, checksums, references, and project schema are validated before the project is returned to the app.

If an import is rejected, keep the original file. The failure does not convert that file into a backup of a different project. For a reproducible report, record the LessonGlyph version, archive version if known, and the full error shown by the app; do not edit the ZIP contents manually.

## Updating a static deployment

Publish the full contents of `src/` together and follow [STATIC_HOSTING.md](STATIC_HOSTING.md), including the service-worker cache-version steps. A deployment update does not transfer browser-local courses between origins and should not replace the `.lessonglyph` migration path. Test the updated deployment with a copy of a backup before using it as the only way to access important course material.
