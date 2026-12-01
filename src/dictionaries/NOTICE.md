# Bundled English spelling dictionaries

The en-US and en-GB `.dic` and `.aff` files are distributed unchanged from the English dictionary folder in [LibreOffice/dictionaries](https://github.com/LibreOffice/dictionaries/tree/master/en), retrieved 2026-11-06. SHA-256 checksums are recorded in `SHA256SUMS.txt`. Their upstream attribution files are included beside them as `README-en-US.txt` and `README-en-GB.txt`.

- **en-US word list:** SCOWL/VarCon. The upstream README contains Kevin Atkinson's permission and the incorporated source notices.
- **en-US affix rules:** derived from Geoff Kuenning's Ispell English affix file. Its BSD terms and the permitted removal of clause 4 are reproduced in the upstream en-US README.
- **en-GB word list and affix rules:** upstream README identifies the word list and affix file as LGPL. The LGPL 2.1 and 3.0 texts are included here for the release's applicable LGPL terms.

The Hunspell files themselves have not been modified. Avelith's browser parser interprets supported simple prefix/suffix rules; it does not implement all Hunspell directives, compounding, or morphology. The source attribution files and license texts remain available in this directory and are included in the offline app shell.

## French fr-FR Hunspell dictionary

The `fr.dic` and `fr.aff` files are distributed unchanged from LibreOffice / Grammalecte French dictionary v7.7. They are licensed under MPL 2.0. The upstream `README_dict_fr.txt` is included as `README-fr-FR.txt`; the MPL 2.0 license is included as `LICENSE-MPL-2.0.txt`. SHA-256 checksums are recorded in `SHA256SUMS.txt`.

The Avelith parser supports the dictionary’s simple prefix and suffix groups and REP replacement table. Other Hunspell behavior may not be applied. The French dictionary is used only for `fr-FR`; another locale variant requires its own dictionary.

## Spanish (Spain) es-ES Hunspell dictionary

The es_ES.dic and es_ES.aff files are distributed unchanged from the Spanish dictionary in the LibreOffice 26.8.1.1 installation. The upstream README and license terms are included as README-es-ES.txt and LICENSE-es-ES.md. The dictionary is available under GPL-3.0-or-later, LGPL-3.0-or-later, or MPL-1.1-or-later; Avelith selects LGPL-3.0-or-later and includes LICENSE-LGPL-3.0.txt. SHA-256 checksums are recorded in SHA256SUMS.txt. The Avelith parser supports the Spanish dictionary's basic affix rules and REP suggestions; other Hunspell directives may be ignored.## Spanish (Mexico) es-MX Hunspell dictionary

The es_MX.dic and es_MX.aff files are distributed unchanged from the Spanish dictionary in the LibreOffice 26.8.1.1 installation. Attribution and triple-license terms are documented in README-es-ES.txt and LICENSE-es-ES.md. Avelith selects LGPL 3.0-or-later and includes LICENSE-LGPL-3.0.txt. SHA-256 checksums are recorded in SHA256SUMS.txt. The parser supports the dictionary's basic affix rules and REP suggestions; other Hunspell directives may be ignored.
## English (Canada) and English (Australia) dictionaries

The `en_CA.dic` / `en_CA.aff` and `en_AU.dic` / `en_AU.aff` files are distributed unchanged from the official English Speller Database (ESDB / SCOWL) Hunspell release 2026.02.25. Their upstream README files include SCOWL word-list permissions and Ispell affix terms; the Australian README also includes Benjamin Titze's permission. SHA-256 checksums are recorded in `SHA256SUMS.txt`. Avelith loads these dictionaries only for `en-CA` and `en-AU`; it does not substitute another regional English dictionary when an exact locale pack is unavailable.

## Spanish (Argentina)

The `es_AR.dic` and `es_AR.aff` files are distributed from the official LibreOffice dictionaries Spanish pack. The upstream shared README is included as `README-es-AR.txt`; its locale and snapshot template markers were filled by Avelith (`es_AR`, snapshot 2026-11-09). The upstream pack offers GPL-3.0-or-later, LGPL-3.0-or-later, or MPL-1.1-or-later; Avelith selects LGPL-3.0-or-later, with the shared license text in `LICENSE-es-ES.md` and `LICENSE-LGPL-3.0.txt`. SHA-256 values are recorded in `SHA256SUMS.txt`. Avelith loads the pack only for exact locale `es-AR`.

## German (Germany) de-DE Hunspell dictionary

The unchanged Hunspell files are from `dictionary-de` 3.0.0, generated from `igerman98` (20161207). Upstream licensing is GPL-2.0 OR GPL-3.0; this distribution selects GPL-3.0-only. See `LICENSE-de-DE.txt`, `LICENSE-GPL-3.0.txt`, `README-de-DE.md`, `README-de-DE-upstream.md`, and `package-de-DE.json`. The pack loads only for `de-DE` and more specific `de-DE-` tags.