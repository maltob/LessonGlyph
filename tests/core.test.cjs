const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createHash } = require('node:crypto');

require(path.join(__dirname, '..', 'src', 'project-model.js'));
require(path.join(__dirname, '..', 'src', 'archive.js'));
require(path.join(__dirname, '..', 'src', 'zip.js'));

test('starter project uses the versioned contract and stable block identities', () => {
  const project = globalThis.LessonGlyphProject.createProject();
  assert.equal(project.schema, 'avelith.project.v3');
  assert.equal(globalThis.LessonGlyphProject.validate(project).valid, true);
  const ids = project.lessons.flatMap(lesson => lesson.blocks.map(block => block.id));
  assert.equal(new Set(ids).size, ids.length);
});

test('bundled Spanish dictionaries load for exact locales without cross-region fallback', () => {
  const messages = [];
  const self = { postMessage: message => messages.push(message) };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'spelling-worker.js'), 'utf8'), { self });
  for (const [locale, stem] of [['es-ES', 'es_ES'], ['es-MX', 'es_MX']]) {
    self.onmessage({ data: {
      type: 'install', id: locale, locale,
      dictionary: fs.readFileSync(path.join(__dirname, '..', 'src', 'dictionaries', `${stem}.dic`), 'utf8'),
      affixes: fs.readFileSync(path.join(__dirname, '..', 'src', 'dictionaries', `${stem}.aff`), 'utf8')
    } });
    const installed = messages.at(-1);
    assert.equal(installed.type, 'installed');
    assert.ok(installed.wordCount > 50000);
  }

  self.onmessage({ data: { type: 'check', id: 'spanish-check', targets: [
    { locale: 'es-MX', field: 'content', text: 'Las computadoras funcionan en México.' },
    { locale: 'es-ES', field: 'content', text: 'Las lecciones comienzan con música en España.' },
    { locale: 'es-AR', field: 'content', text: 'qwertxyz' }
  ] } });
  const checked = messages.at(-1);
  assert.equal(checked.type, 'checked');
  assert.deepEqual(Array.from(checked.locales).sort(), ['es-ES', 'es-MX']);
  assert.equal(checked.findings.length, 0);
});

test('static app shell assets and bundled dictionary checksums are complete', () => {
  const sourceDir = path.join(__dirname, '..', 'src');
  const serviceWorker = fs.readFileSync(path.join(sourceDir, 'sw.js'), 'utf8');
  const shell = serviceWorker.match(/const SHELL = \[([\s\S]*?)\];/);
  assert.ok(shell, 'service worker should declare a static shell');
  const assets = [...shell[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
  assert.ok(assets.length > 20, 'shell should include the app and its local dependencies');
  for (const asset of assets) {
    const file = asset.split('?')[0].replace(/^\.\//, '');
    assert.ok(fs.existsSync(path.join(sourceDir, file)), `missing static shell asset: ${asset}`);
  }

  const sums = fs.readFileSync(path.join(sourceDir, 'dictionaries', 'SHA256SUMS.txt'), 'utf8');
  for (const line of sums.trim().split(/\r?\n/)) {
    const match = line.match(/^([a-f\d]{64})\s+(.+)$/i);
    assert.ok(match, `invalid dictionary checksum line: ${line}`);
    const [expected, name] = [match[1].toLowerCase(), match[2]];
    const actual = createHash('sha256').update(fs.readFileSync(path.join(sourceDir, 'dictionaries', name))).digest('hex');
    assert.equal(actual, expected, `checksum mismatch: ${name}`);
  }
});

test('Office import recovers bounded unknown embedded files and flags oversized parts', async () => {
  const recoveredBytes = Buffer.from([0, 1, 2, 127, 255]);
  const oversizedBytes = new Uint8Array(2 * 1024 * 1024 + 1);
  const archive = await globalThis.LessonGlyphZip.pack([
    { name: 'word/document.xml', data: '<w:document/>' },
    { name: 'word/embeddings/oleObject1.bin', data: recoveredBytes },
    { name: 'word/media/diagram.emf', data: oversizedBytes },
    ...Array.from({ length: 101 }, (_, index) => ({ name: `word/embeddings/object${index + 2}.bin`, data: Uint8Array.of(index) }))
  ]);
  const buffer = await archive.arrayBuffer();
  const resultPromise = new Promise(resolve => {
    const self = { postMessage: message => { if (message.id === 'office-media-fixture' && message.entries) resolve(message); } };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', 'import-worker.js'), 'utf8'), {
      self, btoa, Blob, TextDecoder, Uint8Array, DataView, ArrayBuffer
    });
    self.onmessage({ data: { id: 'office-media-fixture', kind: 'docx', buffer } });
  });
  const result = await resultPromise;
  const attachment = result.entries.find(item => item.name === 'word/embeddings/oleObject1.bin');
  assert.equal(attachment.mimeType, 'application/octet-stream');
  assert.equal(Buffer.from(attachment.data.split(',')[1], 'base64').compare(recoveredBytes), 0);
  const project = globalThis.LessonGlyphProject.createBlankProject('Recovered Office part');
  const assetId = globalThis.LessonGlyphProject.uid();
  project.assets[assetId] = { id: assetId, name: 'oleObject1.bin', mimeType: attachment.mimeType, data: attachment.data };
  project.lessons[0].blocks.push({ id: globalThis.LessonGlyphProject.uid(), type: 'download', title: 'Recovered Office attachment', content: 'Review this embedded object.', assetId });
  assert.equal(globalThis.LessonGlyphProject.validate(project).valid, true);
  const oversized = result.entries.find(item => item.name === 'word/media/diagram.emf');
  assert.equal(oversized.omitted, true);
  assert.equal(oversized.reason, 'oversized');
  const overCount = result.entries.find(item => item.name === 'word/embeddings/object102.bin');
  assert.equal(overCount.omitted, true);
  assert.equal(overCount.reason, 'part-count-limit');
});

test('blank project can round trip through the source archive', async () => {
  const project = globalThis.LessonGlyphProject.createBlankProject('Field notes');
  project.lessons[0].blocks.push({ id: globalThis.LessonGlyphProject.uid(), type: 'text', title: 'Key idea', content: 'Trace the signal from source to display.' });
  const archive = await globalThis.LessonGlyphArchive.pack(project);
  const restored = await globalThis.LessonGlyphArchive.unpack(await archive.arrayBuffer());
  assert.deepEqual(restored, project);
});

test('archive migration inspection preserves the source schema until confirmation', async () => {
  const source = globalThis.LessonGlyphProject.createBlankProject('Older schema');
  source.schema = 'avelith.project.v2';
  const projectBytes = Buffer.from(JSON.stringify(source, null, 2));
  const manifest = JSON.stringify({
    format: 'avelith-source',
    version: 1,
    projectSha256: createHash('sha256').update(projectBytes).digest('hex')
  }, null, 2);
  const archive = await globalThis.LessonGlyphZip.pack([
    { name: 'project.json', data: projectBytes },
    { name: 'manifest.json', data: manifest }
  ]);

  const inspected = await globalThis.LessonGlyphArchive.unpack(await archive.arrayBuffer(), { reportMigration: true });
  assert.deepEqual(inspected.migration, { from: 'avelith.project.v2', to: 'avelith.project.v3' });
  assert.equal(inspected.project.schema, 'avelith.project.v2');
  assert.equal(source.schema, 'avelith.project.v2');

  const normalized = await globalThis.LessonGlyphArchive.unpack(await archive.arrayBuffer());
  assert.equal(normalized.schema, 'avelith.project.v3');
  assert.equal(globalThis.LessonGlyphProject.validate(normalized).valid, true);
});

test('archive integrity rejects modified project bytes', async () => {
  const project = globalThis.LessonGlyphProject.createProject();
  const archive = await globalThis.LessonGlyphArchive.pack(project);
  const bytes = new Uint8Array(await archive.arrayBuffer());
  const needle = Buffer.from('Classroom Technology Basics');
  const at = Buffer.from(bytes).indexOf(needle);
  assert.notEqual(at, -1, 'project title should be present in stored ZIP entry');
  bytes[at] ^= 1;
  await assert.rejects(globalThis.LessonGlyphArchive.unpack(bytes.buffer), /integrity check|failed its integrity check/);
});

test('project validation rejects malformed and oversized documents', () => {
  const project = globalThis.LessonGlyphProject.createProject();
  project.lessons[0].blocks[0].content = 12;
  assert.equal(globalThis.LessonGlyphProject.validate(project).valid, false);
  const oversized = globalThis.LessonGlyphProject.createProject();
  oversized.lessons = Array.from({ length: 501 }, (_, index) => ({ id: String(index), title: 'Lesson', blocks: [] }));
  assert.equal(globalThis.LessonGlyphProject.validate(oversized).valid, false);
});
