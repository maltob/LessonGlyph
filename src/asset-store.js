/* Large project media storage for the static, local-first authoring app. */
(function (root) {
  'use strict';

  const DIRECTORY = 'avelith-media-v1';
  const THRESHOLD = 256 * 1024;
  const objectUrlSizes=new Map(),objectUrlBlobs=new Map();
  function objectUrl(blob){const url=URL.createObjectURL(blob);objectUrlSizes.set(url,blob.size);objectUrlBlobs.set(url,blob);return url}
  function sizeOf(value){return objectUrlSizes.get(value)||0}
  function blobFor(value){return objectUrlBlobs.get(value)||null}

  function supportsOPFS() {
    return !!(root.navigator?.storage?.getDirectory && root.crypto?.subtle);
  }

  function cloneProject(project) {
    if (typeof root.structuredClone === 'function') return root.structuredClone(project);
    const copy = JSON.parse(JSON.stringify(project));
    for (const [assetId, asset] of Object.entries(project?.assets || {})) {
      if (asset?.mediaBlob instanceof Blob && copy.assets?.[assetId]) copy.assets[assetId].mediaBlob = asset.mediaBlob;
    }
    const sources = project?.metadata?.importSources || [];
    for (const [index, source] of sources.entries()) {
      if (source?.mediaBlob instanceof Blob && copy.metadata?.importSources?.[index]) copy.metadata.importSources[index].mediaBlob = source.mediaBlob;
    }
    return copy;
  }

  function needsExternalization(project) {
    const large = record => {
      if (record?.mediaBlob instanceof Blob) return record.mediaBlob.size >= THRESHOLD && !['opfs-blob-v2','idb-blob-v2'].includes(record.mediaRef?.store);
      const data = typeof record?.data === 'string' ? record.data : '';
      const comma = data.indexOf(',');
      if (comma < 0) return false;
      const encoded = data.slice(comma + 1);
      const size = Math.floor(encoded.length * 3 / 4) - (encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0);
      if (size < THRESHOLD) return false;
      if (record.mediaRef?.store === 'opfs-v1' || record.mediaRef?.store === 'idb-blob-v1') return false;
      return supportsOPFS() || (!!root.Blob && !!root.crypto?.subtle);
    };
    return Object.values(project?.assets || {}).some(large) || (project?.metadata?.importSources || []).some(large);
  }

  function dataUrlBytes(value) {
    const match = /^data:([^;,]+);base64,([A-Za-z0-9+/]*={0,2})$/.exec(String(value || ''));
    if (!match) throw new Error('A stored media file has an invalid data URL.');
    const binary = atob(match[2]);
    const bytes = new Uint8Array(binary.length);
    for (let offset = 0; offset < binary.length; offset += 1) bytes[offset] = binary.charCodeAt(offset);
    return { mimeType: match[1], bytes };
  }

  function toBase64(bytes) {
    let binary = '';
    const chunkSize = 0x8000;
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
    }
    return btoa(binary);
  }

  async function storageKey(projectId, assetId, bytes) {
    const identity = new TextEncoder().encode(`${projectId}\0${assetId}\0`);
    const input = new Uint8Array(identity.length + bytes.length);
    input.set(identity);
    input.set(bytes, identity.length);
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', input));
    return [...digest].map(byte => byte.toString(16).padStart(2, '0')).join('') + '.bin';
  }

  async function writeRecord(directory, projectId, recordId, record) {
    if (!record) return;
    if(!(record.mediaBlob instanceof Blob)&&typeof record.data==='string'&&record.data.startsWith('blob:'))record.mediaBlob=objectUrlBlobs.get(record.data)||null;
    if (['opfs-blob-v2','idb-blob-v2'].includes(record.mediaRef?.store) && !(record.mediaBlob instanceof Blob)) return;
    if (record.mediaBlob instanceof Blob) {
      if (record.mediaBlob.size < THRESHOLD) return;
      if (['opfs-blob-v2','idb-blob-v2'].includes(record.mediaRef?.store)) return;
      try {
        const blob=record.mediaBlob,key=`${crypto.randomUUID()}.bin`,sha256=await LessonGlyphZip.sha256File(blob);
        if(directory){try{const handle=await directory.getFileHandle(key,{create:true}),writable=await handle.createWritable();try{await writable.write(blob);await writable.close()}catch(error){await writable.abort().catch(()=>{});throw error}record.mediaRef={store:'opfs-blob-v2',key,bytes:blob.size,sha256};delete record.mediaBlob;delete record.data;return}catch{}}
        record.mediaRef={store:'idb-blob-v2',key,bytes:blob.size,sha256};delete record.data;return;
      } catch { throw new Error('Large media could not be saved to browser storage. Check available storage and try again.'); }
    }
    if (typeof record.data !== 'string') return;
    try {
      const { bytes } = dataUrlBytes(record.data);
      if (bytes.byteLength < THRESHOLD) { delete record.mediaRef; delete record.mediaBlob; return; }
      const key = await storageKey(projectId, recordId, bytes);
      if (directory) {
        try {
          const handle = await directory.getFileHandle(key, { create: true });
          const writable = await handle.createWritable();
          try {
            await writable.write(new Blob([bytes], { type: record.mimeType || 'application/octet-stream' }));
            await writable.close();
          } catch (error) {
            await writable.abort().catch(() => {});
            throw error;
          }
          record.mediaRef = { store: 'opfs-v1', key, bytes: bytes.byteLength };
          delete record.mediaBlob;
          delete record.data;
          return;
        } catch {}
      }
      // A Blob stored with the project record remains in the same IndexedDB transaction.
      record.mediaRef = { store: 'idb-blob-v1', key, bytes: bytes.byteLength };
      record.mediaBlob = new Blob([bytes], { type: record.mimeType || 'application/octet-stream' });
      delete record.data;
    } catch {
      // Keep inline data when neither storage adapter can safely persist the file.
      delete record.mediaRef;
      delete record.mediaBlob;
    }
  }

  async function storeBlobFallback(project) {
    for (const [assetId, asset] of Object.entries(project.assets || {})) await writeRecord(null, project.id, `asset:${assetId}`, asset);
    for (const source of project.metadata?.importSources || []) await writeRecord(null, project.id, `source:${source.id}`, source);
  }

  async function hydrateRecord(directory, projectId, recordId, record) {
    if (!['opfs-v1','idb-blob-v1','opfs-blob-v2','idb-blob-v2'].includes(record?.mediaRef?.store)) return;
    try {
      const reference = record.mediaRef;
      let file;
      if (reference.store === 'opfs-v1'||reference.store==='opfs-blob-v2') {
        const handle = await directory.getFileHandle(reference.key);
        file = await handle.getFile();
      } else {
        file = record.mediaBlob;
        if (!(file instanceof Blob)) throw new Error('IndexedDB media Blob is missing.');
      }
      if (file.size !== reference.bytes) throw new Error('Media size mismatch.');
      if(reference.store.endsWith('-blob-v2')){if(await LessonGlyphZip.sha256File(file)!==reference.sha256)throw new Error('Media integrity check failed.');record.mediaBlob=file;record.data=objectUrl(file);return}
      const bytes = new Uint8Array(await file.arrayBuffer());
      if (await storageKey(projectId, recordId, bytes) !== reference.key) throw new Error('Media integrity check failed.');
      record.data = `data:${record.mimeType || file.type || 'application/octet-stream'};base64,${toBase64(bytes)}`;
      delete record.mediaBlob;
    } catch {
      const label = record.name || record.title || 'unnamed file';
      const location = record.mediaRef?.store === 'opfs-v1' ? 'private file area' : 'browser database';
      throw new Error(`Course media “${label}” is missing or damaged in this browser’s ${location}. Restore an .lessonglyph backup before editing this course.`);
    }
  }

  async function externalize(project) {
    const stored = cloneProject(project);
    if (!supportsOPFS()) { await storeBlobFallback(stored); return stored; }

    let directory;
    try {
      const rootDirectory = await navigator.storage.getDirectory();
      directory = await rootDirectory.getDirectoryHandle(DIRECTORY, { create: true });
    } catch {
      await storeBlobFallback(stored);
      return stored;
    }

    for (const [assetId, asset] of Object.entries(stored.assets || {})) await writeRecord(directory, stored.id, `asset:${assetId}`, asset);
    for (const source of stored.metadata?.importSources || []) await writeRecord(directory, stored.id, `source:${source.id}`, source);
    return stored;
  }

  async function hydrate(project) {
    const hydrated = cloneProject(project);
    const assets = Object.entries(hydrated.assets || {}).filter(([, asset]) => ['opfs-v1','idb-blob-v1','opfs-blob-v2','idb-blob-v2'].includes(asset?.mediaRef?.store));
    const sources = (hydrated.metadata?.importSources || []).filter(source => ['opfs-v1','idb-blob-v1','opfs-blob-v2','idb-blob-v2'].includes(source?.mediaRef?.store));
    const references = [...assets.map(([id, record]) => [`asset:${id}`, record]), ...sources.map(record => [`source:${record.id}`, record])];
    for(const record of [...Object.values(hydrated.assets||{}),...(hydrated.metadata?.importSources||[])])if(record?.mediaBlob instanceof Blob&&typeof record.data==='string'&&record.data.startsWith('blob:'))record.data=objectUrl(record.mediaBlob);
    if (!references.length) return hydrated;

    let directory;
    if (references.some(([,record]) => record.mediaRef.store === 'opfs-v1')) try {
      const rootDirectory = await navigator.storage.getDirectory();
      directory = await rootDirectory.getDirectoryHandle(DIRECTORY);
    } catch {
      throw new Error('Course media stored in this browser’s private file area is unavailable. Reopen the course on the original browser profile or restore an .lessonglyph backup.');
    }

    for (const [recordId, record] of references) await hydrateRecord(directory, hydrated.id, recordId, record);
    return hydrated;
  }

  function comparable(project) {
    const copy = JSON.parse(JSON.stringify(project));
    for (const asset of Object.values(copy.assets || {})) {
      if (['opfs-v1','idb-blob-v1','opfs-blob-v2','idb-blob-v2'].includes(asset?.mediaRef?.store)) { delete asset.data; delete asset.mediaBlob; }
    }
    for (const source of copy.metadata?.importSources || []) {
      if (['opfs-v1','idb-blob-v1','opfs-blob-v2','idb-blob-v2'].includes(source?.mediaRef?.store)) { delete source.data; delete source.mediaBlob; }
    }
    return copy;
  }

  function references(project) {
    const keys = new Set();
    for (const record of Object.values(project?.assets || {})) {
      if (['opfs-v1','opfs-blob-v2'].includes(record?.mediaRef?.store)) keys.add(record.mediaRef.key);
    }
    for (const record of project?.metadata?.importSources || []) {
      if (record?.mediaRef?.store === 'opfs-v1') keys.add(record.mediaRef.key);
    }
    return keys;
  }

  async function remove(keys) {
    if (!keys?.length || !supportsOPFS()) return;
    try {
      const rootDirectory = await navigator.storage.getDirectory();
      const directory = await rootDirectory.getDirectoryHandle(DIRECTORY);
      for (const key of keys) {
        if (!/^(?:[a-f0-9]{64}|[a-f0-9-]{36})\.bin$/.test(key)) continue;
        await directory.removeEntry(key).catch(() => {});
      }
    } catch {}
  }

  root.LessonGlyphAssetStore = { clone:cloneProject, objectUrl, sizeOf, blobFor, externalize, hydrate, comparable, references, remove, needsExternalization, supportsOPFS };
})(globalThis);

globalThis.AvelithAssetStore=globalThis.LessonGlyphAssetStore;
