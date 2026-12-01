/* Converts a small safe SVG subset into bounded PNG assets for local import. */
(function (root) {
  'use strict';
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ELEMENTS = new Set(['svg','g','defs','path','rect','circle','ellipse','line','polyline','polygon','text','tspan','title','desc','linearGradient','radialGradient','stop']);
  const ATTRIBUTES = new Set(['id','x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','width','height','viewBox','preserveAspectRatio','d','points','transform','fill','fill-opacity','fill-rule','stroke','stroke-width','stroke-opacity','stroke-linecap','stroke-linejoin','stroke-dasharray','stroke-dashoffset','opacity','font-family','font-size','font-style','font-weight','text-anchor','dominant-baseline','dx','dy','offset','stop-color','stop-opacity','gradientUnits','gradientTransform']);
  const ID = /^[A-Za-z_][A-Za-z0-9_.:-]{0,63}$/;
  const NUMBER = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
  const NUMBERS = /^[\s,+\-.0-9eE]+$/;
  const PATH = /^[\s,+\-.0-9eEMmZzLlHhVvCcSsQqTtAa]+$/;
  const TRANSFORM = /^(?:(?:matrix|translate|scale|rotate|skewX|skewY)\s*\([\s,+\-.0-9eE]+\)\s*)+$/;
  function numeric(value, min = -1e6, max = 1e6) {
    const trimmed = String(value).trim();
    if (!NUMBER.test(trimmed)) return false;
    const number = Number(trimmed);
    return Number.isFinite(number) && number >= min && number <= max;
  }
  function length(value) {
    const match = String(value).trim().match(/^([+]?(?:\d+(?:\.\d*)?|\.\d+))(?:px)?$/i);
    if (!match) return null;
    const number = Number(match[1]);
    return Number.isFinite(number) && number > 0 && number <= 100000 ? number : null;
  }
  function color(value) {
    const text = String(value).trim();
    return /^(?:none|currentColor|transparent|#[0-9a-f]{3,8}|[a-z]{1,24}|(?:rgb|rgba|hsl|hsla)\([\d.%\s,+\-]+\)|url\(#[A-Za-z_][A-Za-z0-9_.:-]{0,63}\))$/i.test(text);
  }
  function safeAttribute(name, value) {
    const v = String(value).trim();
    if (!ATTRIBUTES.has(name)) return false;
    if (name === 'id') return ID.test(v);
    if (['fill','stroke','stop-color'].includes(name)) return color(v);
    if (name === 'transform' || name === 'gradientTransform') return v.length <= 500 && TRANSFORM.test(v) && [...v.matchAll(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g)].every(m => numeric(m[0]));
    if (name === 'd') return v.length <= 100000 && PATH.test(v) && [...v.matchAll(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g)].every(m => numeric(m[0]));
    if (name === 'points' || name === 'stroke-dasharray') return v.length <= 100000 && NUMBERS.test(v) && [...v.matchAll(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/g)].every(m => numeric(m[0]));
    if (['x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','width','height','dx','dy','stroke-width','stroke-dashoffset'].includes(name)) return numeric(v.replace(/%$/, ''), -1e6, 1e6) && (!v.endsWith('%') || Number(v.slice(0,-1)) >= 0 && Number(v.slice(0,-1)) <= 100);
    if (name === 'font-family') return v.length <= 100 && /^[A-Za-z0-9 _,-]+$/.test(v);
    if (name === 'preserveAspectRatio') return /^(?:none|x(?:Min|Mid|Max)Y(?:Min|Mid|Max)(?: meet| slice)?)$/i.test(v);
    if (name === 'viewBox') return false;
    if (['fill-opacity','stroke-opacity','stop-opacity','opacity'].includes(name)) return numeric(v, 0, 1);
    if (name === 'fill-rule') return /^(?:nonzero|evenodd)$/i.test(v);
    if (name === 'stroke-linecap') return /^(?:butt|round|square)$/i.test(v);
    if (name === 'stroke-linejoin') return /^(?:miter|round|bevel)$/i.test(v);
    if (name === 'font-style') return /^(?:normal|italic|oblique)$/i.test(v);
    if (name === 'font-weight') return /^(?:normal|bold|[1-9]00)$/i.test(v);
    if (name === 'text-anchor') return /^(?:start|middle|end)$/i.test(v);
    if (name === 'dominant-baseline') return /^(?:auto|middle|central|hanging|text-after-edge|text-before-edge)$/i.test(v);
    if (name === 'gradientUnits') return /^(?:userSpaceOnUse|objectBoundingBox)$/i.test(v);
    if (name === 'offset') return numeric(v.replace(/%$/, ''), 0, 100) || numeric(v, 0, 1);
    return numeric(v);
  }
  function sanitize(markup) {
    if (typeof DOMParser !== 'function' || typeof XMLSerializer !== 'function') throw Error('This browser cannot safely process SVG images. Choose a PNG, JPEG, GIF, or WebP image.');
    if (markup.length > 2 * 1024 * 1024 || /<!\s*(?:DOCTYPE|ENTITY)|<\?xml-stylesheet/i.test(markup)) throw Error('This SVG contains unsupported declarations or exceeds the 2 MB limit.');
    const parsed = new DOMParser().parseFromString(markup, 'image/svg+xml');
    if (parsed.querySelector('parsererror') || parsed.doctype) throw Error('This SVG is not valid XML.');
    const original = parsed.documentElement;
    if (!original || original.localName !== 'svg' || original.namespaceURI !== SVG_NS) throw Error('Choose a valid SVG image.');
    const view = (original.getAttribute('viewBox') || '').trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (view.length && (view.length !== 4 || view.some(n => !Number.isFinite(n) || Math.abs(n) > 1e7) || view[2] <= 0 || view[3] <= 0)) throw Error('This SVG has an invalid viewBox.');
    let width = length(original.getAttribute('width') || '') || (view.length ? view[2] : 512);
    let height = length(original.getAttribute('height') || '') || (view.length ? view[3] : 512);
    if (!length(original.getAttribute('height') || '') && length(original.getAttribute('width') || '') && view.length) height = width * view[3] / view[2];
    if (!length(original.getAttribute('width') || '') && length(original.getAttribute('height') || '') && view.length) width = height * view[2] / view[3];
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) throw Error('This SVG has invalid image dimensions.');
    const scale = Math.min(1, 1600 / width, 1600 / height);
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));
    const clean = parsed.createElementNS(SVG_NS, 'svg');
    clean.setAttribute('xmlns', SVG_NS);
    clean.setAttribute('width', String(width));
    clean.setAttribute('height', String(height));
    clean.setAttribute('viewBox', view.length ? view.join(' ') : `0 0 ${width} ${height}`);
    const ids = new Set();
    let nodeCount = 0, textSize = 0;
    function copyChildren(source, target, depth) {
      if (depth > 48) throw Error('This SVG is nested too deeply to import.');
      for (const child of [...source.childNodes]) {
        if (child.nodeType === 3 || child.nodeType === 4) {
          const text = child.nodeValue || '';
          if (['text','tspan','title','desc'].includes(target.localName)) {
            textSize += text.length;
            if (textSize > 200000) throw Error('This SVG contains too much text to import.');
            target.appendChild(parsed.createTextNode(text));
          }
          continue;
        }
        if (child.nodeType !== 1 || child.namespaceURI !== SVG_NS || !ELEMENTS.has(child.localName)) continue;
        if (++nodeCount > 5000) throw Error('This SVG contains too many shapes to import.');
        const element = parsed.createElementNS(SVG_NS, child.localName);
        for (const attribute of [...child.attributes]) {
          const name = attribute.localName, value = attribute.value;
          if (name === 'href') { if (/^#[A-Za-z_][A-Za-z0-9_.:-]{0,63}$/.test(value) && ['linearGradient','radialGradient'].includes(child.localName)) element.setAttribute('href', value); continue; }
          if (name === 'viewBox' && child.localName === 'svg') continue;
          if (!safeAttribute(name, value)) continue;
          if (name === 'id') { if (ids.has(value)) continue; ids.add(value); }
          if (['fill','stroke','stop-color'].includes(name) && value.startsWith('url(') && !/^url\(#[A-Za-z_][A-Za-z0-9_.:-]{0,63}\)$/.test(value)) continue;
          element.setAttribute(name, value);
        }
        copyChildren(child, element, depth + 1);
        target.appendChild(element);
      }
    }
    copyChildren(original, clean, 0);
    return { markup: new XMLSerializer().serializeToString(clean), width, height };
  }
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(Error('The sanitized SVG image could not be encoded.'));
      reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(Error('The sanitized SVG image could not be encoded.'));
      reader.readAsDataURL(blob);
    });
  }
  async function decodeSvgBlob(blob) {
    if (typeof createImageBitmap === 'function') {
      try { return await createImageBitmap(blob); } catch {}
    }
    const url = URL.createObjectURL(blob), image = new Image();
    try {
      await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = () => reject(Error('This SVG could not be rendered safely. Try exporting it as a PNG.')); image.src = url; });
      return { width: image.naturalWidth, height: image.naturalHeight, image, close() { image.src = ''; } };
    } finally { URL.revokeObjectURL(url); }
  }
  async function rasterize(file) {
    const safe = sanitize(await file.text()), blob = new Blob([safe.markup], { type: 'image/svg+xml' });
    let bitmap;
    try { bitmap = await decodeSvgBlob(blob); }
    catch { throw Error('This SVG could not be rendered safely. Try exporting it as a PNG.'); }
    try {
      const baseWidth = Math.min(1600, bitmap.width), baseHeight = Math.min(1600, bitmap.height);
      let width = baseWidth, height = baseHeight;
      if (!width || !height || width * height > 2_560_000) throw Error('This SVG exceeds the safe rendering limit.');
      const canvas = document.createElement('canvas'), context = canvas.getContext('2d', { alpha: true });
      if (!context) throw Error('This browser cannot render SVG images locally.');
      for (let attempt = 0; attempt < 6; attempt++) {
        canvas.width = width; canvas.height = height;
        context.clearRect(0, 0, width, height); context.drawImage(bitmap.image||bitmap, 0, 0, width, height);
        const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        if (!png) throw Error('This SVG could not be converted to a PNG image.');
        if (png.size <= 2 * 1024 * 1024) return { dataUrl: await blobToDataUrl(png), width, height };
        const scale = Math.pow(0.75, attempt + 1);
        width = Math.max(1, Math.floor(baseWidth * scale)); height = Math.max(1, Math.floor(baseHeight * scale));
      }
      throw Error('The converted SVG image is larger than the 2 MB image limit. Simplify it or export it as a smaller PNG.');
    } finally { bitmap.close(); }
  }
  root.LessonGlyphSvgImport = Object.freeze({ rasterize });
})(globalThis);

globalThis.AvelithSvgImport=globalThis.LessonGlyphSvgImport;
