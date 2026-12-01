/* IndexedDB persistence for the static, local-first authoring app. */
(function (root) {
  'use strict';
  const DB_NAME = 'avelith-local', DB_VERSION = 6, STORE = 'projects', DICTIONARIES = 'dictionaries', VERSIONS = 'versions', TRASH = 'trash', RECOVERIES = 'recoveries';
  const mediaStore = root.LessonGlyphAssetStore || { externalize: async project => project, hydrate: async project => project, comparable: project => project };
  const pendingProjectWrites = new Map();
  const observedProjectKeys = new Map();
  const recoveryNotices = new Map();
  function projectSnapshotKey(project) {
    const value = JSON.stringify(mediaStore.comparable(project));
    let left = 2166136261, right = 2654435761;
    for (let index = 0; index < value.length; index += 1) {
      const code = value.charCodeAt(index);
      left = Math.imul(left ^ code, 16777619);
      right = Math.imul(right ^ (code + index), 2246822519);
    }
    return `${value.length}:${(left >>> 0).toString(36)}:${(right >>> 0).toString(36)}`;
  }
  function snapshotProject(project) {
    if (typeof root.structuredClone === 'function') return root.structuredClone(project);
    const snapshot = JSON.parse(JSON.stringify(project));
    for (const [id, asset] of Object.entries(project?.assets || {})) {
      if (root.Blob && asset?.mediaBlob instanceof root.Blob && snapshot.assets?.[id]) snapshot.assets[id].mediaBlob = asset.mediaBlob;
    }
    for (const [index, source] of (project?.metadata?.importSources || []).entries()) {
      if (root.Blob && source?.mediaBlob instanceof root.Blob && snapshot.metadata?.importSources?.[index]) snapshot.metadata.importSources[index].mediaBlob = source.mediaBlob;
    }
    return snapshot;
  }
  async function collectProjectMedia(projectId, candidates) {
    if (!candidates?.size || !mediaStore.references || !mediaStore.remove) return;
    try {
      const db = await open();
      const records = await new Promise((resolve, reject) => {
        const tx = db.transaction([STORE, TRASH, VERSIONS, RECOVERIES], 'readonly');
        const requests = {
          project: tx.objectStore(STORE).get(projectId),
          trash: tx.objectStore(TRASH).get(projectId),
          versions: tx.objectStore(VERSIONS).index('projectId').getAll(projectId),
          recovery: tx.objectStore(RECOVERIES).get(projectId)
        };
        const result = {};
        for (const [name, request] of Object.entries(requests)) request.onsuccess = () => { result[name] = request.result || []; };
        tx.oncomplete = () => { db.close(); resolve(result); };
        tx.onerror = () => { db.close(); reject(tx.error); };
        tx.onabort = () => { db.close(); reject(tx.error || new Error('Media references could not be checked.')); };
      });
      const referenced = new Set();
      if (records.project) for (const key of mediaStore.references(records.project)) referenced.add(key);
      if (records.trash) for (const key of mediaStore.references(records.trash.project)) referenced.add(key);
      for (const version of records.versions) for (const key of mediaStore.references(version.project)) referenced.add(key);
      if (records.recovery?.project) for (const key of mediaStore.references(records.recovery.project)) referenced.add(key);
      await mediaStore.remove([...candidates].filter(key => !referenced.has(key)));
    } catch {}
  }
  function open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => { const db = request.result,tx=request.transaction; if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' }); if (!db.objectStoreNames.contains(DICTIONARIES)) db.createObjectStore(DICTIONARIES, { keyPath: 'id' }); const versions=db.objectStoreNames.contains(VERSIONS)?tx.objectStore(VERSIONS):db.createObjectStore(VERSIONS,{keyPath:'id'});if(!versions.indexNames.contains('projectId'))versions.createIndex('projectId','projectId',{unique:false}); if (!db.objectStoreNames.contains(TRASH)) db.createObjectStore(TRASH, { keyPath: 'id' }); if (!db.objectStoreNames.contains(RECOVERIES)) db.createObjectStore(RECOVERIES, { keyPath: 'id' }); };
      let blocked = false;
      request.onblocked = () => { blocked = true; reject(new Error('LessonGlyph storage upgrade is waiting for another open tab. Close or reload other LessonGlyph tabs, then try again.')) };
      request.onsuccess = () => { const db=request.result; if(blocked){db.close();return} db.onversionchange=()=>db.close(); resolve(db) };
      request.onerror = () => reject(request.error);
    });
  }
  async function get(id, acceptLatest = false) {
    const pending = pendingProjectWrites.get(id);
    if (pending) await pending.catch(() => {});
    const db = await open();
    const records = await new Promise((resolve, reject) => {
      const tx = db.transaction([STORE, RECOVERIES], 'readonly'), projectRequest = tx.objectStore(STORE).get(id), recoveryRequest = tx.objectStore(RECOVERIES).get(id), result = {};
      projectRequest.onsuccess = () => { result.saved = projectRequest.result || null; };
      recoveryRequest.onsuccess = () => { result.recovery = recoveryRequest.result || null; };
      projectRequest.onerror = () => { db.close(); reject(projectRequest.error); };
      recoveryRequest.onerror = () => { db.close(); reject(recoveryRequest.error); };
      tx.oncomplete = () => { db.close(); resolve(result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); reject(tx.error || new Error('Local recovery data could not be read.')); };
    });
    const saved = records.saved, savedFingerprint = saved ? projectSnapshotKey(saved) : null;
    if (acceptLatest || !observedProjectKeys.has(id) || observedProjectKeys.get(id) === savedFingerprint) observedProjectKeys.set(id, savedFingerprint);
    const recovered = !!records.recovery && records.recovery.baseFingerprint === savedFingerprint;
    const selected = recovered ? records.recovery.project : saved;
    if (!selected) return null;
    const hydrated = await mediaStore.hydrate(selected);
    const project = LessonGlyphProject.normalize(hydrated);
    let committed = true, recoveryError = null;
    if (recovered || JSON.stringify(mediaStore.comparable(project)) !== JSON.stringify(selected) || mediaStore.needsExternalization?.(project)) {
      try { await put(project); } catch (error) { if (!recovered) throw error; committed = false; recoveryError = error; }
    }
    if (recovered) recoveryNotices.set(id, { committed, error: recoveryError });
    return project;
  }
  function takeRecoveryNotice(id) { const notice = recoveryNotices.get(id) || null; recoveryNotices.delete(id); return notice; }
  function put(project) {
    let snapshot;
    try { snapshot = snapshotProject(project); } catch (error) { return Promise.reject(error); }
    const previous = pendingProjectWrites.get(snapshot.id) || Promise.resolve();
    const write = previous.catch(() => {}).then(() => {
      const locks = root.navigator?.locks;
      return locks?.request
        ? locks.request(`avelith-project-write:${snapshot.id}`, { mode: 'exclusive' }, () => putNow(snapshot))
        : putNow(snapshot);
    });
    pendingProjectWrites.set(snapshot.id, write);
    return write.finally(() => { if (pendingProjectWrites.get(snapshot.id) === write) pendingProjectWrites.delete(snapshot.id); });
  }
  async function stageRecovery(project, storedProject) {
    const db = await open();
    let writeConflict = null;
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction([STORE, RECOVERIES], 'readwrite'), projects = tx.objectStore(STORE), recoveries = tx.objectStore(RECOVERIES), request = projects.get(project.id);
        request.onsuccess = () => {
          const existing = request.result || null, expectedFingerprint = observedProjectKeys.get(project.id), currentFingerprint = existing ? projectSnapshotKey(existing) : null;
          if ((existing && (!observedProjectKeys.has(project.id) || currentFingerprint !== expectedFingerprint)) || (!existing && observedProjectKeys.has(project.id) && expectedFingerprint !== null)) {
            writeConflict = new Error('A newer copy of this course was saved in another tab. Download a backup of these edits, then reload the saved course.');
            writeConflict.name = 'LessonGlyphWriteConflictError'; tx.abort(); return;
          }
          recoveries.put({ id: project.id, baseFingerprint: currentFingerprint, project: storedProject, stagedAt: new Date().toISOString() });
        };
        request.onerror = () => reject(request.error);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(writeConflict || tx.error);
        tx.onabort = () => reject(writeConflict || tx.error || new Error('The recovery snapshot could not be staged.'));
      });
      return true;
    } catch (error) {
      if (error?.name === 'LessonGlyphWriteConflictError') throw error;
      return false;
    } finally { db.close(); }
  }
  async function putNow(project) {
    const result = LessonGlyphProject.validate(project);
    if (!result.valid) throw new Error(result.errors.join(' '));
    const storedProject = await mediaStore.externalize(project);
    await stageRecovery(project, storedProject);
    const db = await open();
    let oldReferences = new Set(), writeConflict = null;
    try {
      await new Promise((resolve, reject) => {
        const tx = db.transaction([STORE, RECOVERIES], 'readwrite'), store = tx.objectStore(STORE), recoveries = tx.objectStore(RECOVERIES), request = store.get(project.id);
        request.onsuccess = () => {
          const existing = request.result || null, expectedFingerprint = observedProjectKeys.get(project.id), currentFingerprint = existing ? projectSnapshotKey(existing) : null;
          if ((existing && (!observedProjectKeys.has(project.id) || currentFingerprint !== expectedFingerprint)) || (!existing && observedProjectKeys.has(project.id) && expectedFingerprint !== null)) {
            writeConflict = new Error('A newer copy of this course was saved in another tab. Download a backup of these edits, then reload the saved course.');
            writeConflict.name = 'LessonGlyphWriteConflictError';
            tx.abort();
            return;
          }
          oldReferences = mediaStore.references?.(existing) || new Set();
          store.put(storedProject);
          recoveries.delete(project.id);
        };
        request.onerror = () => { db.close(); reject(request.error); };
        tx.oncomplete = () => { observedProjectKeys.set(project.id, projectSnapshotKey(storedProject)); db.close(); resolve(); };
        tx.onerror = () => { db.close(); reject(writeConflict || tx.error); };
        tx.onabort = () => { db.close(); reject(writeConflict || tx.error); };
      });
    } catch (error) {
      await collectProjectMedia(project.id,mediaStore.references?.(storedProject));
      throw error;
    }
    if (oldReferences.size) {
      const currentReferences = mediaStore.references?.(storedProject) || new Set();
      const removed = new Set([...oldReferences].filter(key => !currentReferences.has(key)));
      if (removed.size) await collectProjectMedia(project.id, removed);
    }
  }
  async function list() {
    const db = await open();
    return new Promise((resolve, reject) => { const tx = db.transaction(STORE, 'readonly'); const r = tx.objectStore(STORE).getAll(); r.onsuccess = () => resolve(r.result || []); r.onerror = () => reject(r.error); tx.oncomplete = () => db.close(); });
  }
  async function trashProject(id) {
    const validated = await get(id);
    if (!validated) throw new Error('Project not found or could not be archived.');
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE, TRASH], 'readwrite');
      const projects = tx.objectStore(STORE), trash = tx.objectStore(TRASH), request = projects.get(id);
      request.onsuccess = () => {
        if (!request.result) { tx.abort(); return; }
        trash.put({ id, project: request.result, deletedAt: new Date().toISOString() });
        projects.delete(id);
      };
      request.onerror = () => { db.close(); reject(request.error); };
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); if (tx.error) reject(tx.error); else reject(new Error('Project not found or could not be archived.')); };
    });
  }
  async function listTrash() {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(TRASH, 'readonly'), request = tx.objectStore(TRASH).getAll();
      request.onsuccess = () => resolve((request.result || []).map(({id, project, deletedAt}) => ({id, title: project?.title || 'Untitled project', lessonCount: project?.lessons?.length || 0, deletedAt})).sort((a,b) => (b.deletedAt || '').localeCompare(a.deletedAt || '')));
      request.onerror = () => reject(request.error);
      tx.oncomplete = () => db.close();
      tx.onerror = () => { db.close(); reject(tx.error); };
    });
  }
  async function restoreTrashedProject(id) {
    const readDb = await open();
    const archived = await new Promise((resolve, reject) => {
      const tx = readDb.transaction(TRASH, 'readonly'), request = tx.objectStore(TRASH).get(id);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
      tx.oncomplete = () => readDb.close();
      tx.onerror = () => { readDb.close(); reject(tx.error); };
    });
    if (!archived?.project) throw new Error('Archived project not found.');
    const project = LessonGlyphProject.normalize(await mediaStore.hydrate(archived.project));
    if (project.id !== id) throw new Error('Archived project ID does not match its recovery record. The archived copy was kept.');
    const result = LessonGlyphProject.validate(project);
    if (!result.valid) throw new Error(result.errors.join(' '));
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction([STORE, TRASH], 'readwrite'), projectStore = tx.objectStore(STORE), trashStore = tx.objectStore(TRASH);
      let failure = '';
      const activeRequest = projectStore.get(id);
      activeRequest.onsuccess = () => {
        if (activeRequest.result) { failure = 'A project with this ID is already active. The archived copy was kept.'; tx.abort(); return; }
        const archivedRequest = trashStore.get(id);
        archivedRequest.onsuccess = () => {
          if (!archivedRequest.result?.project) { failure = 'Archived project not found.'; tx.abort(); return; }
          if (archivedRequest.result.project.id !== id) { failure = 'Archived project ID does not match its recovery record. The archived copy was kept.'; tx.abort(); return; }
          try {
            projectStore.add(archivedRequest.result.project);
            trashStore.delete(id);
          } catch (error) { failure = error.message || 'The archived project could not be restored.'; tx.abort(); }
        };
      };
      activeRequest.onerror = () => { failure = activeRequest.error?.message || 'Could not check the active project list.'; };
      tx.onerror = () => { failure ||= tx.error?.message || 'Could not restore the archived project.'; };
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onabort = () => { db.close(); reject(new Error(failure || tx.error?.message || 'Archived project could not be restored.')); };
    });
  }
  async function listDictionaries() {
    const db = await open();
    return new Promise((resolve, reject) => { const tx = db.transaction(DICTIONARIES, 'readonly'); const r = tx.objectStore(DICTIONARIES).getAll(); r.onsuccess = () => resolve(r.result || []); r.onerror = () => reject(r.error); tx.oncomplete = () => db.close(); tx.onerror = () => { db.close(); reject(tx.error); }; });
  }
  async function putDictionary(pack) {
    if (!pack || typeof pack.id !== 'string' || !/^[a-z]{2,3}(?:-[A-Za-z0-9]{2,8})*$/.test(pack.id) || typeof pack.source !== 'string' || typeof pack.license !== 'string' || typeof pack.dictionary !== 'string' || pack.dictionary.length > 10 * 1024 * 1024) throw new Error('Dictionary pack metadata or file is invalid.');
    const db = await open();
    return new Promise((resolve, reject) => { const tx = db.transaction(DICTIONARIES, 'readwrite'); tx.objectStore(DICTIONARIES).put(pack); tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => { db.close(); reject(tx.error); }; tx.onabort = () => { db.close(); reject(tx.error); }; });
  }
  async function deleteDictionary(id) {
    const db = await open();
    return new Promise((resolve, reject) => { const tx = db.transaction(DICTIONARIES, 'readwrite'); tx.objectStore(DICTIONARIES).delete(id); tx.oncomplete = () => { db.close(); resolve(); }; tx.onerror = () => { db.close(); reject(tx.error); }; });
  }
  async function listVersions(projectId) {
    const db = await open();
    return new Promise((resolve, reject) => { const tx = db.transaction(VERSIONS, 'readonly'); const r = tx.objectStore(VERSIONS).index('projectId').getAll(projectId); r.onsuccess = () => resolve((r.result || []).sort((a,b) => b.createdAt.localeCompare(a.createdAt)).map(({id,title,label,createdAt,byteSize}) => ({id,title,label,createdAt,byteSize}))); r.onerror = () => reject(r.error); tx.oncomplete = () => db.close(); tx.onerror = () => { db.close(); reject(tx.error); }; });
  }
  async function saveVersion(project, label = '') {
    const result = LessonGlyphProject.validate(project);
    if (!result.valid) throw new Error(result.errors.join(' '));
    const snapshot = JSON.parse(JSON.stringify(project));
    const fingerprintCopy = JSON.parse(JSON.stringify(snapshot));
    if (fingerprintCopy.metadata) fingerprintCopy.metadata.updatedAt = '';
    const fingerprintBytes = new TextEncoder().encode(JSON.stringify(fingerprintCopy));
    const fingerprintDigest = new Uint8Array(await crypto.subtle.digest('SHA-256', fingerprintBytes));
    const fingerprint = [...fingerprintDigest].map(byte => byte.toString(16).padStart(2, '0')).join('');
    const storedSnapshot = await mediaStore.externalize(snapshot);
    const version = {id: crypto.randomUUID(), projectId: project.id, title: project.title, label: String(label).trim().slice(0,80), createdAt: new Date().toISOString(), byteSize: new TextEncoder().encode(JSON.stringify(snapshot)).length, fingerprint, project: storedSnapshot};
    const db = await open();
    const removedReferences = new Set();
    const saveResult = await new Promise((resolve, reject) => {
      const tx = db.transaction(VERSIONS, 'readwrite'), store = tx.objectStore(VERSIONS), request = store.index('projectId').getAll(project.id);
      request.onsuccess = () => {
        const existing = (request.result || []).sort((a,b) => a.createdAt.localeCompare(b.createdAt));
        if (existing.some(item => item.fingerprint === fingerprint)) { tx.abort(); resolve({saved:false,duplicate:true}); return; }
        while (existing.length >= 5) {
          const removed = existing.shift();
          store.delete(removed.id);
          for (const key of mediaStore.references?.(removed.project) || []) removedReferences.add(key);
        }
        store.put(version);
      };
      request.onerror = () => { db.close(); reject(request.error); };
      tx.oncomplete = () => { db.close(); resolve({saved:true,version:{id:version.id,title:version.title,label:version.label,createdAt:version.createdAt,byteSize:version.byteSize}}); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); if (tx.error) reject(tx.error); };
    });
    if (saveResult.duplicate) await collectProjectMedia(project.id, mediaStore.references?.(storedSnapshot));
    if (removedReferences.size) await collectProjectMedia(project.id, removedReferences);
    return saveResult;
  }
  async function getVersion(id) {
    const db = await open();
    const version = await new Promise((resolve,reject) => { const tx=db.transaction(VERSIONS,'readonly'),request=tx.objectStore(VERSIONS).get(id);request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);tx.oncomplete=()=>db.close();tx.onerror=()=>{db.close();reject(tx.error)}; });
    if (version?.project) version.project = await mediaStore.hydrate(version.project);
    return version;
  }
  async function deleteVersion(id) {
    const db = await open();
    const removed = await new Promise((resolve,reject) => { const tx=db.transaction(VERSIONS,'readwrite'),store=tx.objectStore(VERSIONS),request=store.get(id);let record=null;request.onsuccess=()=>{record=request.result||null;store.delete(id)};request.onerror=()=>{db.close();reject(request.error)};tx.oncomplete=()=>{db.close();resolve(record)};tx.onerror=()=>{db.close();reject(tx.error)};tx.onabort=()=>{db.close();reject(tx.error)}; });
    if (removed?.project) await collectProjectMedia(removed.projectId,mediaStore.references?.(removed.project));
  }
  root.LessonGlyphStore = { get, put, takeRecoveryNotice, list, trashProject, listTrash, restoreTrashedProject, listDictionaries, putDictionary, deleteDictionary, listVersions, saveVersion, getVersion, deleteVersion };
})(globalThis);

globalThis.AvelithStore=globalThis.LessonGlyphStore;
