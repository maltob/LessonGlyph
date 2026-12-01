# License policy

## Project license status

Unless otherwise noted, the original LessonGlyph software in this repository is licensed under Apache-2.0; see the root `LICENSE` and `src/LICENSE`. The copyright notice in `README.md` identifies the first-party work covered. This grant does not extend to third-party components, user-created course content, imported materials, or product names and marks.

## Third-party material

- Keep each bundled component, offline dictionary, model, and other third-party data in `scripts/third-party-components.json` with its name, version, source, license identifier or expression, bundled paths, and license evidence paths.
- Retain upstream copyright, license, attribution, and notice files in the static bundle. Do not remove or rewrite upstream notices as part of minification or packaging.
- Before adding or updating bundled material, review the upstream license and distribution terms, record the exact source and version, update the inventory, and include the required notice in `src/`.
- Do not infer that a valid CycloneDX document is a legal review. The generated SBOM reflects the declared inventory and does not prove completeness, compatibility, or compliance.
- Do not copy assets from reference screenshots into the product unless their ownership and reuse rights are known.
- Do not apply the project's Apache-2.0 license to bundled third-party files. Preserve each component's declared license, attribution, and required source/notices; the Apache license covers first-party LessonGlyph software only.

## Release review

Before publishing a release, confirm the first-party license copies match, the third-party inventory matches bundled paths, required notices are present, and the static archive includes the license and updated SBOM. Escalate license ambiguity to the project owner; do not silently substitute a different license.
