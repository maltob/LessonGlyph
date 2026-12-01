import * as pdfjsLib from './vendor/pdfjs/pdf.js';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.js', self.location.href).href;
const MAX_PAGES = 500;
const MAX_ITEMS_PER_PAGE = 20000;
const MAX_TOTAL_ITEMS = 200000;
const MAX_TEXT_CHARS = 2_000_000;
const MAX_RASTER_BYTES = 12 * 1024 * 1024;
const MAX_RASTER_EDGE = 1280;

async function renderPageImage(page) {
  if (typeof OffscreenCanvas !== 'function') return null;
  const baseViewport = page.getViewport({ scale: 1 });
  const scale = Math.min(1, MAX_RASTER_EDGE / Math.max(baseViewport.width, baseViewport.height));
  const viewport = page.getViewport({ scale });
  const canvas = new OffscreenCanvas(Math.max(1, Math.ceil(viewport.width)), Math.max(1, Math.ceil(viewport.height)));
  const context = canvas.getContext('2d', { alpha: false });
  if (!context || typeof canvas.convertToBlob !== 'function') return null;
  await page.render({ canvasContext: context, viewport, background: '#fff' }).promise;
  const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.78 });
  if (blob.size < 1 || blob.size > 1.5 * 1024 * 1024) return null;
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return { data: `data:image/jpeg;base64,${btoa(binary)}`, bytes: blob.size };
}


const MAX_EMBEDDED_IMAGES_PER_PAGE = 10;
const MAX_EMBEDDED_IMAGES_PER_DOCUMENT = 100;
const MAX_EMBEDDED_IMAGE_PIXELS = 8_000_000;
const PDF_OBJECT_WAIT_MS = 500;

function pdfObject(objects, name) {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('PDF image object timed out.')), PDF_OBJECT_WAIT_MS);
    try { objects.get(name, value => { clearTimeout(timeout); resolve(value); }); }
    catch (error) { clearTimeout(timeout); reject(error); }
  });
}

async function imageObjectToJpeg(image) {
  if (!image || typeof OffscreenCanvas !== 'function') return null;
  const width = Number(image.width), height = Number(image.height), pixels = width * height;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || pixels > MAX_EMBEDDED_IMAGE_PIXELS) return null;
  const canvas = new OffscreenCanvas(width, height), context = canvas.getContext('2d', { alpha: false });
  if (!context || typeof canvas.convertToBlob !== 'function') return null;
  if (image.bitmap) context.drawImage(image.bitmap, 0, 0, width, height);
  else {
    const source = image.data;
    if (!(source instanceof Uint8Array || source instanceof Uint8ClampedArray)) return null;
    const rgba = context.createImageData(width, height), target = rgba.data;
    if (image.kind === pdfjsLib.ImageKind.RGBA_32BPP && source.length === pixels * 4) target.set(source);
    else if (image.kind === pdfjsLib.ImageKind.RGB_24BPP && source.length === pixels * 3) {
      for (let from = 0, to = 0; from < source.length; from += 3, to += 4) { target[to] = source[from]; target[to + 1] = source[from + 1]; target[to + 2] = source[from + 2]; target[to + 3] = 255; }
    } else if (image.kind === pdfjsLib.ImageKind.GRAYSCALE_1BPP && source.length >= Math.ceil(width / 8) * height) {
      const rowBytes = Math.ceil(width / 8);
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) { const bit = source[y * rowBytes + (x >> 3)] >> (7 - (x & 7)) & 1, value = bit ? 255 : 0, at = (y * width + x) * 4; target[at] = target[at + 1] = target[at + 2] = value; target[at + 3] = 255; }
    } else return null;
    context.putImageData(rgba, 0, 0);
  }
  const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.8 });
  if (blob.size < 1 || blob.size > 1.5 * 1024 * 1024) return null;
  const bytes = new Uint8Array(await blob.arrayBuffer()); let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  return { data: `data:image/jpeg;base64,${btoa(binary)}`, bytes: blob.size };
}

async function extractPageImages(page, pageNumber, availableBytes, maxImages) {
  const operators = await page.getOperatorList(), candidates = new Map(), inlineSeen = new WeakSet(), { OPS } = pdfjsLib;
  const hasVectorArtwork = operators.fnArray.includes(OPS.constructPath);
  const candidateLimit = Math.max(0, Math.min(MAX_EMBEDDED_IMAGES_PER_PAGE, maxImages)); let omitted = 0;
  for (let index = 0; index < operators.fnArray.length; index++) {
    const operation = operators.fnArray[index], args = operators.argsArray[index] || [];
    if (operation === OPS.paintImageXObject || operation === OPS.paintImageXObjectRepeat) {
      const name = args[0];
      if (typeof name === 'string' && !candidates.has(name)) {
        if (candidates.size < candidateLimit) candidates.set(name, { name }); else omitted++;
      }
    } else if (operation === OPS.paintInlineImageXObject || operation === OPS.paintInlineImageXObjectGroup) {
      const image = args[0];
      if (image && typeof image === 'object' && !inlineSeen.has(image)) {
        inlineSeen.add(image);
        if (candidates.size < candidateLimit) candidates.set(`inline-${index}`, { image }); else omitted++;
      }
    }
  }
  const blocks = []; let bytesUsed = 0;
  for (const [name, candidate] of candidates) {
    if (bytesUsed >= availableBytes) { omitted++; continue; }
    try {
      let image = candidate.image;
      if (!image) {
        try { image = await pdfObject(page.objs, name); }
        catch { image = await pdfObject(page.commonObjs, name); }
      }
      const jpeg = await imageObjectToJpeg(image);
      if (!jpeg || bytesUsed + jpeg.bytes > availableBytes) { omitted++; continue; }
      bytesUsed += jpeg.bytes;
      blocks.push({ type: 'image', title: `PDF image ${pageNumber}.${blocks.length + 1}`, content: '', alt: '', assetData: jpeg.data, assetName: `page-${String(pageNumber).padStart(3, '0')}-image-${String(blocks.length + 1).padStart(2, '0')}.jpg`, mimeType: 'image/jpeg' });
    } catch { omitted++; }
  }
  return { blocks, bytes: bytesUsed, omitted, hasVectorArtwork };
}
function pageText(items) {
  const positioned = items.filter(item => typeof item.str === 'string' && item.str.trim()).map(item => ({
    text: item.str,
    x: Number(item.transform?.[4]) || 0,
    y: Number(item.transform?.[5]) || 0,
    width: Number(item.width) || 0,
    end: item.hasEOL === true
  }));
  positioned.sort((a, b) => b.y - a.y || a.x - b.x);
  let minX = Infinity, maxX = -Infinity;
  for (const item of positioned) { minX = Math.min(minX, item.x); maxX = Math.max(maxX, item.x + item.width); }
  if (!Number.isFinite(minX)) minX = 0;
  if (!Number.isFinite(maxX)) maxX = 0;
  const pageWidth = maxX - minX, gutterLines = new Map();
  if (pageWidth >= 200) {
    const rows = [];
    for (const item of positioned) {
      let row = rows.at(-1);
      if (!row || Math.abs(row.y - item.y) > 2.5) { row = { y: item.y, items: [] }; rows.push(row); }
      row.items.push(item);
    }
    for (const row of rows) {
      row.items.sort((a, b) => a.x - b.x);
      for (let index = 1; index < row.items.length; index++) {
        const left = row.items[index - 1], right = row.items[index], gap = right.x - (left.x + left.width);
        const gutter = ((left.x + left.width + right.x) / 2 - minX) / pageWidth;
        if (gap >= Math.max(45, pageWidth * 0.09) && gutter >= 0.3 && gutter <= 0.7) {
          const bucket = Math.round(gutter * 10);
          if (!gutterLines.has(bucket)) gutterLines.set(bucket, new Set());
          gutterLines.get(bucket).add(Math.round(row.y / 2.5));
        }
      }
    }
  }
  const possibleColumns = [...gutterLines.values()].some(lines => lines.size >= 3);
  const lines = [];
  for (const item of positioned) {
    let line = lines.at(-1);
    if (!line || Math.abs(line.y - item.y) > 2.5) {
      line = { y: item.y, endX: item.x, parts: [] };
      lines.push(line);
    }
    const gap = item.x - line.endX;
    const previous = line.parts.at(-1) || '';
    if (gap > 1.2 && previous && !/\s$/.test(previous) && !/^\s/.test(item.text)) line.parts.push(' ');
    line.parts.push(item.text);
    line.endX = Math.max(item.x + item.width, line.endX);
    if (item.end) { line.parts.push('\n'); line.endX = item.x + item.width; }
  }
  return { text: lines.map(line => line.parts.join('').trim()).filter(Boolean).join('\n').replace(/\n{3,}/g, '\n\n').trim(), possibleColumns };
}

self.onmessage = async event => {
  const { id, buffer } = event.data || {};
  const rasterBudget = Math.min(MAX_RASTER_BYTES, Math.max(0, Number(event.data?.maxRasterBytes) || 0));
  let document;
  try {
    if (!(buffer instanceof ArrayBuffer) || buffer.byteLength < 8 || buffer.byteLength > 25 * 1024 * 1024) throw Error('PDF files must be between 8 bytes and 25 MB.');
    const base = new URL('./vendor/pdfjs/', self.location.href).href;
    const task = pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
      cMapUrl: `${base}cmaps/`, cMapPacked: true,
      iccUrl: `${base}iccs/`, standardFontDataUrl: `${base}standard_fonts/`, wasmUrl: `${base}wasm/`,
      useWorkerFetch: true, isEvalSupported: false, enableXfa: false, stopAtErrors: true, verbosity: 0
    });
    document = await task.promise;
    if (!Number.isInteger(document.numPages) || document.numPages < 1) throw Error('The PDF has no readable pages.');
    if (document.numPages > MAX_PAGES) throw Error(`This PDF has ${document.numPages} pages; the import limit is ${MAX_PAGES}. Split the document and import smaller parts.`);
    const sections = [], warnings = [], scannedPages = [], rasterizedPages = [], skippedRasterPages = [], vectorArtworkPages = [], skippedArtworkPages = [], possibleColumnPages = [];
    let totalItems = 0, totalChars = 0, totalRasterBytes = 0, embeddedImagesExtracted = 0, embeddedImagesSkipped = 0;
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent({ includeMarkedContent: false, disableNormalization: false });
      totalItems += content.items.length;
      if (content.items.length > MAX_ITEMS_PER_PAGE || totalItems > MAX_TOTAL_ITEMS) throw Error('This PDF contains too many text fragments to convert safely. Split it into smaller files.');
      const pageLayout = pageText(content.items), text = pageLayout.text;
      if (pageLayout.possibleColumns) possibleColumnPages.push(pageNumber);
      totalChars += text.length;
      if (text.length > 100000) throw Error(`Page ${pageNumber} exceeds the 100,000-character lesson block limit.`);
      if (totalChars > MAX_TEXT_CHARS) throw Error('Extracted PDF text exceeds the 2 MB review limit.');
      let image = null;
      if (!text) {
        scannedPages.push(pageNumber);
        if (totalRasterBytes < rasterBudget) {
          try { image = await renderPageImage(page); } catch { image = null; }
          if (image && totalRasterBytes + image.bytes <= rasterBudget) {
            totalRasterBytes += image.bytes;
            rasterizedPages.push(pageNumber);
          } else {
            image = null;
            skippedRasterPages.push(pageNumber);
          }
        } else skippedRasterPages.push(pageNumber);
      }
      const blocks = text
        ? [{ type: 'text', title: `PDF page ${pageNumber}`, content: text }]
        : image
          ? [{ type: 'image', title: `PDF page image ${pageNumber}`, content: '', alt: '', assetData: image.data, assetName: `page-${String(pageNumber).padStart(3, '0')}.jpg`, mimeType: 'image/jpeg' }]
          : [];
      if (text) {
        try {
          const remainingImages = Math.max(0, MAX_EMBEDDED_IMAGES_PER_DOCUMENT - embeddedImagesExtracted);
          const embedded = await extractPageImages(page, pageNumber, Math.max(0, rasterBudget - totalRasterBytes), remainingImages);
          blocks.push(...embedded.blocks);
          totalRasterBytes += embedded.bytes;
          embeddedImagesExtracted += embedded.blocks.length;
          embeddedImagesSkipped += embedded.omitted;
          if (embedded.hasVectorArtwork) {
            if (totalRasterBytes < rasterBudget) {
              const artwork = await renderPageImage(page).catch(() => null);
              if (artwork && totalRasterBytes + artwork.bytes <= rasterBudget) {
                blocks.push({ type: 'image', title: `PDF page visual reference ${pageNumber}`, content: '', alt: '', assetData: artwork.data, assetName: `page-${String(pageNumber).padStart(3, '0')}-visual.jpg`, mimeType: 'image/jpeg' });
                totalRasterBytes += artwork.bytes;
                vectorArtworkPages.push(pageNumber);
              } else skippedArtworkPages.push(pageNumber);
            } else skippedArtworkPages.push(pageNumber);
          }
        } catch { embeddedImagesSkipped++; }
      }
      sections.push({ title: `Page ${pageNumber}${text ? ` · ${text.split('\n')[0].slice(0, 90)}` : image ? ' · page image (no text layer)' : ' · no selectable text'}`, selected: blocks.length > 0, pageNumber, blocks });
      page.cleanup();
      self.postMessage({ id, progress: { page: pageNumber, pageCount: document.numPages } });
    }
    if (!sections.some(section => section.blocks.length)) throw Error('No selectable text or page images could be extracted. The source has not been changed.');
    if (scannedPages.length) warnings.push(`No selectable text was found on ${scannedPages.length} page${scannedPages.length === 1 ? '' : 's'} (${scannedPages.join(', ')}). OCR is not performed. ${rasterizedPages.length} page${rasterizedPages.length === 1 ? '' : 's'} were preserved as images for manual transcription; these pages may contain scans or vector artwork. Add meaningful alternative text before publishing.`);
    if (skippedRasterPages.length) warnings.push(`Page images were not embedded for pages ${skippedRasterPages.join(', ')} because the browser could not render them or the available project media limit was reached.`);
    if (vectorArtworkPages.length) warnings.push(`A page visual reference was preserved for pages ${vectorArtworkPages.join(', ')} because vector drawings may not appear in extracted text. These images repeat page text; review placement and add alternative text or mark them decorative.`);
    if (skippedArtworkPages.length) warnings.push(`Vector page visual references were omitted for pages ${skippedArtworkPages.join(', ')} because the available project media limit was reached or the browser could not render them.`);
    if (embeddedImagesExtracted) warnings.push(`${embeddedImagesExtracted} embedded image${embeddedImagesExtracted===1?' was':'s were'} extracted from text-bearing PDF pages as separate image blocks. Review their placement and add alternative text before publishing.`);
    if (embeddedImagesSkipped) warnings.push(`${embeddedImagesSkipped} embedded PDF image${embeddedImagesSkipped===1?' was':'s were'} skipped because the image format was unsupported, the page could not be inspected, or the remaining media budget was reached.`);
    if (embeddedImagesExtracted >= MAX_EMBEDDED_IMAGES_PER_DOCUMENT) warnings.push(`Embedded PDF image extraction is capped at ${MAX_EMBEDDED_IMAGES_PER_DOCUMENT} images per file and ${MAX_EMBEDDED_IMAGES_PER_PAGE} per page.`);
    if (possibleColumnPages.length) warnings.push(`Pages ${possibleColumnPages.join(', ')} contain repeated wide text gaps that may indicate columns or side-by-side content. Text extraction may interleave those areas; compare these pages with the original before importing.`);
    warnings.push('PDF.js extracted selectable text in page order. Complex columns, tables, footnotes, reading order, and page styling may be uncertain; compare each page with the source.');
    const metadata = await document.getMetadata().catch(() => null);
    self.postMessage({ id, sections, warnings, metadata: { title: metadata?.info?.Title || '' }, pageCount: document.numPages });
  } catch (error) {
    self.postMessage({ id, error: String(error?.message || 'The PDF could not be parsed.').slice(0, 1000) });
  } finally {
    await document?.destroy().catch(() => {});
  }
};
