ProseMirror static bundle
========================

`../prosemirror-editor.js` is the offline runtime bundle used by `src/index.html`. Its source entry is `src/prosemirror-entry.js`. The bundle contains no runtime network imports. Update the bundle and `src/vendor/prosemirror/THIRD_PARTY_NOTICES.txt` together when changing dependencies.

Build dependencies used for v1:

- esbuild 0.28.2
- prosemirror-model 1.25.13
- prosemirror-state 1.4.4
- prosemirror-view 1.42.9
- prosemirror-transform 1.12.5
- prosemirror-commands 1.7.2
- prosemirror-keymap 1.2.3
- prosemirror-history 1.5.1
- prosemirror-schema-basic 1.2.5
- prosemirror-schema-list 1.6.0
- prosemirror-tables 1.8.5
- orderedmap 2.1.1
- rope-sequence 1.3.4
- w3c-keyname 2.2.8

From the workspace root in PowerShell, install the exact direct package versions into a temporary build directory, set `NODE_PATH` to its `node_modules`, and invoke esbuild with `src/prosemirror-entry.js --bundle --format=iife --target=es2020 --minify --legal-comments=inline --outfile=src/vendor/prosemirror-editor.js`. The app itself loads only the bundled file.
