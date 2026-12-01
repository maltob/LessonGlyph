'use strict';
const packs = new Map();
const normalizeWord = (value, locale = '') => {
  let result = String(value ?? '').normalize('NFKC').replace(/[‘’]/g, "'");
  if (/^fa(?:-|$)/i.test(locale)) result = result.replace(/\u064A/g, '\u06CC').replace(/\u0643/g, '\u06A9');
  return result.toLowerCase();
};
const deleteKeys = word => {
  const seen = new Set([word]);
  let frontier = [word];
  for (let depth = 0; depth < 1; depth++) {
    const next = [];
    for (const value of frontier) for (let i = 0; i < value.length; i++) {
      const deleted = value.slice(0, i) + value.slice(i + 1);
      if (!seen.has(deleted)) { seen.add(deleted); next.push(deleted); }
    }
    frontier = next;
  }
  return seen;
};
function parseCompoundRule(pattern, mode) {
  if (String(pattern).length > 256) throw new Error('A compound rule exceeds the 256-character limit.');
  const source = String(pattern), chars = [...source];
  let cursor = 0, syntax;
  const quantifiers = ['?', '*', '+'];
  let flagCount = 0, syntaxNodeCount = 0;
  function node(type, properties) {
    if (++syntaxNodeCount > 256) throw new Error('A compound rule exceeds the 256-node syntax limit.');
    return { type, ...properties };
  }
  function flagNode(flag) {
    if (!flag || ++flagCount > 128) throw new Error('Each compound rule must contain 1 to 128 flag terms.');
    return node('flag', { flag });
  }
  function parseAtom(depth) {
    if (chars[cursor] !== '(') {
      if (mode !== 'char') throw new Error('Numeric and long compound flags must be parenthesized.');
      if (quantifiers.includes(chars[cursor]) || chars[cursor] === ')' || chars[cursor] === '|') throw new Error('A compound-rule quantifier or separator must follow a flag or group.');
      return flagNode(chars[cursor++]);
    }
    // Numeric and long flags are parenthesized tokens. Parentheses around
    // expressions are distinguished from tokens by their contents.
    if (mode !== 'char') {
      const close = chars.indexOf(')', cursor + 1), body = close < 0 ? '' : chars.slice(cursor + 1, close).join('');
      const isToken = mode === 'num' ? /^\d+$/.test(body) : /^[\p{L}\p{N}]{2,}$/u.test(body) && [...body].length % 2 === 0;
      if (isToken) {
        cursor = close + 1;
        if (mode === 'num') return flagNode(body);
        const flags = [];
        for (let i = 0; i < body.length; i += 2) flags.push(flagNode(body.slice(i, i + 2)));
        return flags.length === 1 ? flags[0] : node('seq', { nodes: flags });
      }
    }
    if (++depth > 16) throw new Error('Compound-rule groups may be nested no more than 16 levels.');
    cursor++;
    const atom = parseAlternation(depth);
    if (chars[cursor] !== ')') throw new Error('A grouped compound-rule expression is not closed.');
    cursor++;
    return atom;
  }
  function parseSequence(depth) {
    const nodes = [];
    while (cursor < chars.length && chars[cursor] !== ')' && chars[cursor] !== '|') {
      if (/\s/u.test(chars[cursor])) { cursor++; continue; }
      if (quantifiers.includes(chars[cursor])) throw new Error('A compound-rule quantifier must follow one flag or group.');
      let atom = parseAtom(depth);
      while (cursor < chars.length && /\s/u.test(chars[cursor])) cursor++;
      if (quantifiers.includes(chars[cursor])) atom = node('repeat', { node: atom, quantifier: chars[cursor++] });
      nodes.push(atom);
    }
    if (!nodes.length) throw new Error('A compound-rule sequence or alternative cannot be empty.');
    return nodes.length === 1 ? nodes[0] : node('seq', { nodes });
  }
  function parseAlternation(depth) {
    const alternatives = [parseSequence(depth)];
    while (chars[cursor] === '|') { cursor++; alternatives.push(parseSequence(depth)); }
    return alternatives.length === 1 ? alternatives[0] : node('alt', { nodes: alternatives });
  }
  syntax = parseAlternation(0);
  if (cursor !== chars.length) throw new Error('A compound rule contains an unmatched closing parenthesis.');
  if (!flagCount) throw new Error('A compound rule must contain 1 to 128 flag terms.');
  const states = [], flags = new Set(), makeState = () => { if (states.length >= 512) throw new Error('A compound rule expands to more than 512 matching states.'); states.push({ epsilon: [], transitions: [] }); return states.length - 1; };
  function build(node) {
    if (node.type === 'repeat') {
      const inner = build(node.node), start = makeState(), end = makeState();
      if (node.quantifier === '?' || node.quantifier === '*') states[start].epsilon.push(end);
      states[start].epsilon.push(inner.start); states[inner.end].epsilon.push(end);
      if (node.quantifier === '*' || node.quantifier === '+') states[inner.end].epsilon.push(inner.start);
      return { start, end };
    }
    if (node.type === 'flag') {
      const start = makeState(), end = makeState(); states[start].transitions.push({ flag: node.flag, to: end }); flags.add(node.flag); return { start, end };
    }
    if (node.type === 'seq') {
      const start = makeState(); let end = start;
      for (const child of node.nodes) { const next = build(child); states[end].epsilon.push(next.start); end = next.end; }
      const accept = makeState(); states[end].epsilon.push(accept); return { start, end: accept };
    }
    if (node.type === 'alt') {
      const start = makeState(), end = makeState();
      for (const child of node.nodes) { const branch = build(child); states[start].epsilon.push(branch.start); states[branch.end].epsilon.push(end); }
      return { start, end };
    }
    throw new Error('The compound rule contains an unsupported expression.');
  }
  const machine = build(syntax);
  return { states, start: machine.start, accept: machine.end, flags: [...flags] };
}
function parseAffixes(text) {
  const source = String(text || '').replace(/^\uFEFF/, '');
  if (!source.trim()) return { rules: new Map(), mode: 'char', compound: { min: 3, max: Number.POSITIVE_INFINITY, flags: {} }, specialFlags: {}, circumfixFlag: null, unsupportedOptions: [] };
  if (source.length > 2 * 1024 * 1024) throw new Error('The affix file exceeds the 2 MB limit.');
  const lines = source.split(/\r?\n/), rules = new Map();
  let mode = 'char';
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    if (parts[0] === 'FLAG') {
      if (!['UTF-8', 'long', 'num'].includes(parts[1])) throw new Error('This Hunspell FLAG mode is not supported. Use UTF-8, long, or num flags.');
      mode = parts[1] === 'UTF-8' ? 'char' : parts[1];
    }
    if (!['PFX', 'SFX'].includes(parts[0]) || parts.length !== 4 || !/^[YN]$/.test(parts[2]) || !/^\d+$/.test(parts[3])) continue;
    const [, flag, cross, count] = parts;
    if (Number(count) > 10000) throw new Error('An affix group exceeds the 10,000-rule limit.');
    rules.set(`${parts[0]}:${flag}`, { type: parts[0], flag, cross: cross === 'Y', entries: [] });
  }
  let flagAliases = null;
  for (let index = 0; index < lines.length; index++) {
    const parts = lines[index].trim().split(/\s+/);
    if (parts[0] !== 'AF') continue;
    if (flagAliases || parts.length !== 2 || !/^\d+$/.test(parts[1])) throw new Error('The Hunspell AF alias table is malformed or repeated.');
    const count = Number(parts[1]);
    if (count < 1) throw new Error('The Hunspell AF table must declare at least one alias.');
    if (count > 10000) throw new Error('The Hunspell AF table exceeds the 10,000-alias limit.');
    flagAliases = [];
    while (flagAliases.length < count && ++index < lines.length) {
      const row = lines[index].trim();
      if (!row || row.startsWith('#')) continue;
      const alias = row.split(/\s+/);
      if (alias[0] !== 'AF' || alias.length !== 2) throw new Error('The Hunspell AF alias table ended before all declared vectors were read.');
      flagAliases.push(flagsFor(alias[1], mode));
    }
    if (flagAliases.length !== count) throw new Error('The Hunspell AF alias table is incomplete.');
  }
  // Parse each rule body without assuming adjacent groups use the same number of rows.
  let current = null, remaining = 0;
  for (const raw of lines) {
    const line = raw.trim(); if (!line || line.startsWith('#')) continue;
    const p = line.split(/\s+/);
    if (['PFX', 'SFX'].includes(p[0]) && p.length === 4 && /^[YN]$/.test(p[2]) && /^\d+$/.test(p[3])) {
      if (remaining > 0) throw new Error(`The ${current.type} ${current.flag} affix group ended before all declared rules were read.`);
      current = rules.get(`${p[0]}:${p[1]}`); remaining = Number(p[3]); continue;
    }
    if (current && remaining > 0 && p[0] === current.type && p[1] === current.flag && p.length >= 5) {
      // Hunspell morphology metadata follows the condition as separate fields.
      // It is not part of the condition expression and is intentionally ignored.
      const condition = p[4];
      if (condition.length > 100 || /[()*+?{}|\\$]/.test(condition)) throw new Error('Only simple Hunspell affix conditions are supported (letters, dots, and character classes).');
      const [rawAdd, continuation = ''] = p[3].split('/', 2);
      try { current.entries.push({ strip: p[2] === '0' ? '' : p[2], add: rawAdd === '0' ? '' : rawAdd, continuation: flagsFor(continuation, mode, flagAliases), condition: new RegExp(current.type === 'PFX' ? `^(?:${condition})` : `(?:${condition})$`, 'u') }); }
      catch { throw new Error(`The ${current.type} ${current.flag} affix condition is invalid.`); }
      remaining--; continue;
    }
    if (!['PFX', 'SFX'].includes(p[0])) {
      if (remaining > 0) throw new Error(`The ${current.type} ${current.flag} affix group contains an invalid rule row.`);
      current = null;
    }
  }
  if (remaining > 0) throw new Error(`The ${current.type} ${current.flag} affix group is incomplete.`);
  for (const group of rules.values()) if (!group.entries.length) rules.delete(`${group.type}:${group.flag}`);
  const compound = { min: 3, max: Number.POSITIVE_INFINITY, flags: {} }, specialFlags = {}, unsupportedOptions = new Set();
  let language = '', syllableNum = false;
  let circumfixFlag = null;
  for (const raw of lines) {
    const parts = raw.trim().split(/\s+/);
    if (['BREAK', 'KEY', 'MAP', 'MAXCPDSUGS', 'MAXDIFF', 'PHONE', 'TRY', 'WARN', 'WORDCHARS'].includes(parts[0])) unsupportedOptions.add(parts[0]);
    if (parts[0] === 'CIRCUMFIX') {
      if (parts.length !== 2 || circumfixFlag !== null) throw new Error('The Hunspell CIRCUMFIX setting needs one flag and may appear only once.');
      const circumfixFlags = flagsFor(parts[1], mode);
      if (circumfixFlags.length !== 1) throw new Error('The Hunspell CIRCUMFIX setting needs exactly one flag.');
      circumfixFlag = circumfixFlags[0];
    }
    if (parts[0] === 'LANG' && parts[1]) language = parts[1].toLowerCase().replace(/_/g, '-');
    if (parts[0] === 'SYLLABLENUM') {
      if (parts.length !== 2 || !parts[1] || syllableNum) throw new Error('The Hunspell SYLLABLENUM setting needs one flag field and may appear only once.');
      syllableNum = true;
    }
    if (parts[0] === 'COMPLEXPREFIXES') unsupportedOptions.add(parts[0]);
    if (parts[0] === 'CHECKSHARPS') compound.checkSharps = true;
    if (parts[0] === 'COMPOUNDMORESUFFIXES') compound.moreSuffixes = true;
    if (parts[0] === 'COMPOUNDROOT' && parts[1]) compound.rootFlags = flagsFor(parts[1], mode);
    if (parts[0] === 'CHECKCOMPOUNDDUP') compound.checkDuplicate = true;
    if (parts[0] === 'CHECKCOMPOUNDTRIPLE') compound.checkTriple = true;
    if (parts[0] === 'SIMPLIFIEDTRIPLE') compound.simplifiedTriple = true;
    if (parts[0] === 'CHECKCOMPOUNDCASE') compound.checkCase = true;
    if (parts[0] === 'CHECKCOMPOUNDREP') compound.checkReplacement = true;
    if (parts[0] === 'COMPOUNDMIN' && /^\d+$/.test(parts[1] || '')) compound.min = Math.max(1, Math.min(256, Number(parts[1])));
    if (parts[0] === 'COMPOUNDWORDMAX' && /^\d+$/.test(parts[1] || '')) compound.max = Math.max(2, Math.min(256, Number(parts[1])));
    if (parts[0] === 'COMPOUNDSYLLABLE') {
      if (parts.length !== 3 || !/^\d+$/.test(parts[1]) || !parts[2] || [...parts[2]].length > 64) throw new Error('The Hunspell COMPOUNDSYLLABLE setting needs a maximum and a vowel-character list.');
      compound.maxSyllables = Math.max(0, Math.min(256, Number(parts[1])));
      compound.vowels = new Set([...normalizeWord(parts[2])]);
    }
    if (['COMPOUNDFLAG', 'COMPOUNDBEGIN', 'COMPOUNDMIDDLE', 'COMPOUNDEND'].includes(parts[0]) && parts[1]) compound.flags[parts[0]] = flagsFor(parts[1], mode);
    if (['FORBIDDENWORD', 'NEEDAFFIX', 'ONLYINCOMPOUND', 'ONLYUPCASE', 'KEEPCASE', 'FORCEUCASE', 'NOSUGGEST', 'SUBSTANDARD', 'COMPOUNDPERMITFLAG', 'COMPOUNDFORBIDFLAG'].includes(parts[0]) && parts[1]) specialFlags[parts[0]] = new Set(flagsFor(parts[1], mode));
  }
  const compoundPatterns = parseCompoundPatterns(lines, unsupportedOptions, mode, flagAliases);
  compound.patterns = compoundPatterns;
  const replacements = [];
  let hasReplacementTable = false;
  for (let i = 0; i < lines.length; i++) {
    const parts = lines[i].trim().split(/\s+/);
    if (parts[0] !== 'REP') continue;
    if (parts.length !== 2 || !/^\d+$/.test(parts[1])) throw new Error('The Hunspell REP table needs a valid replacement count.');
    const count = Number(parts[1]);
    if (count > 1000) throw new Error('The affix replacement table exceeds the 1,000-rule limit.');
    if (hasReplacementTable) throw new Error('Only one Hunspell REP table is supported per affix file.');
    hasReplacementTable = true;
    for (let row = 0; row < count; row++) {
      let entry = '';
      while (++i < lines.length) {
        entry = lines[i].trim();
        if (entry && !entry.startsWith('#')) break;
      }
      const replacement = entry.match(/^REP\s+(\S+)\s+(\S+)\s*$/);
      if (!replacement || replacement[1].length > 100 || replacement[2].length > 100) {
        throw new Error('The Hunspell REP table ended early or contains an invalid replacement row.');
      }
      const from = replacement[1], anchoredStart = from.startsWith('^'), anchoredEnd = from.endsWith('$');
      const pattern = from.slice(anchoredStart ? 1 : 0, from.length - (anchoredEnd ? 1 : 0));
      if (!pattern || pattern.length > 100) throw new Error('A Hunspell REP pattern must contain 1 to 100 characters.');
      replacements.push({ from: pattern, to: replacement[2].replace(/_/g, ' '), anchoredStart, anchoredEnd });
    }
  }
  const compoundRules = [];
  for (let i = 0; i < lines.length; i++) {
    const header = lines[i].trim().split(/\s+/);
    if (header[0] !== 'COMPOUNDRULE' || header.length !== 2 || !/^\d+$/.test(header[1])) continue;
    const count = Number(header[1]);
    if (count > 500) throw new Error('A compound-rules table exceeds the 500-rule limit.');
    const patterns = [];
    while (patterns.length < count && ++i < lines.length) {
      const line = lines[i].trim();
      if (!line || line.startsWith('#')) continue;
      const match = line.match(/^COMPOUNDRULE\s+(.+)$/);
      if (!match) throw new Error('The Hunspell compound-rules table ended before all declared patterns were read.');
      patterns.push(match[1].trim());
    }
    if (patterns.length !== count) throw new Error('The Hunspell compound-rules table is incomplete.');
    for (const pattern of patterns) compoundRules.push(parseCompoundRule(pattern, mode));
  }
  compound.language = language;
  compound.hungarian = mode === 'char' && /^hu(?:-|$)/i.test(language);
  compound.syllableNum = syllableNum && mode === 'char' && /^hu(?:-|$)/i.test(language);
  if (syllableNum && !compound.syllableNum) unsupportedOptions.add('SYLLABLENUM');
  if (/^hu(?:-|$)/i.test(language) && mode !== 'char') unsupportedOptions.add('LANG hu');
  return { rules, mode, flagAliases, replacements, compound, specialFlags, circumfixFlag, compoundRules, fullStrip: lines.some(raw => raw.trim() === 'FULLSTRIP'), unsupportedOptions: [...unsupportedOptions], noSplitSuggestions: lines.some(raw => raw.trim() === 'NOSPLITSUGS') };
}
function parseCompoundPatterns(lines, unsupportedOptions, mode, flagAliases) {
  let foundTable = false;
  const patterns = [];
  for (let index = 0; index < lines.length; index++) {
      const line = lines[index].split('#', 1)[0].trim();
    if (!line || line.startsWith('#')) continue;
    const header = line.split(/\s+/);
    if (header[0] !== 'CHECKCOMPOUNDPATTERN') continue;
    if (foundTable || header.length !== 2 || !/^\d+$/.test(header[1])) throw new Error('The Hunspell CHECKCOMPOUNDPATTERN table header is malformed or repeated.');
    foundTable = true;
    const count = Number(header[1]);
    if (count < 1 || count > 1000) throw new Error('The Hunspell CHECKCOMPOUNDPATTERN table must contain 1 to 1,000 rows.');
    for (let rowIndex = 0; rowIndex < count; rowIndex++) {
      let row = '';
      while (++index < lines.length) {
        row = lines[index].trim();
        if (row && !row.startsWith('#')) break;
      }
      const parts = row.split('#', 1)[0].trim().split(/\s+/);
      if (parts[0] !== 'CHECKCOMPOUNDPATTERN' || parts.length < 3) throw new Error('The Hunspell CHECKCOMPOUNDPATTERN table ended before all declared rows were read.');
      const [end, endFlagText=''] = parts[1].split('/'), [begin, beginFlagText=''] = parts[2].split('/');
      if (parts.length <= 3 && end != null && begin != null && end.length <= 100 && begin.length <= 100 && (end !== '0' || !begin)) {
        const endFlags = flagsFor(endFlagText, mode, flagAliases), beginFlags = flagsFor(beginFlagText, mode, flagAliases);
        patterns.push({ end: end === '0' ? '' : end, begin, endFlags, beginFlags, stemOnly: end === '0' });
      } else {
        unsupportedOptions.add('CHECKCOMPOUNDPATTERN');
      }
    }
  }
  return patterns;
}
function flagsFor(value, mode, aliases = null) {
  if (!value) return [];
  if (aliases && /^\d+$/.test(value)) {
    const alias = Number(value) - 1;
    if (alias >= 0 && alias < aliases.length) return [...aliases[alias]];
    throw new Error('A Hunspell flag alias references an entry outside the declared AF table.');
  }
  if (mode === 'num') return value.split(',').filter(Boolean);
  if (mode === 'long') return value.match(/.{2}/gu) || [];
  return [...value];
}
function parseConversionTable(lines, directive) {
  const tables = [];
  for (let i = 0; i < lines.length; i++) {
    const header = lines[i].trim().split(/\s+/);
    if (header[0] !== directive) continue;
    if (header.length !== 2 || !/^\d+$/.test(header[1])) throw new Error(`The Hunspell ${directive} table needs a valid conversion count.`);
    const count = Number(header[1]);
    if (count > 1000) throw new Error(`The Hunspell ${directive} table exceeds the 1,000-rule limit.`);
    const rules = [];
    let rowCount = 0;
    while (rowCount < count && ++i < lines.length) {
      const line = lines[i].trim();
      if (!line || line.startsWith('#')) continue;
      const row = line.match(new RegExp(`^${directive}\\s+(\\S+)\\s+(\\S+)\\s*$`));
      if (!row || row[1].length > 100 || row[2].length > 100) throw new Error(`The Hunspell ${directive} table ended early or contains an invalid conversion.`);
      rowCount++;
      // Context-sensitive underscore patterns need Hunspell's full conversion semantics.
      if (!row[1].includes('_') && !row[2].includes('_')) rules.push([row[1], row[2]]);
    }
    if (rowCount !== count) throw new Error(`The Hunspell ${directive} table is incomplete.`);
    tables.push(...rules);
  }
  return tables;
}
function applyConversions(value, rules) {
  let result = String(value ?? '');
  for (const [from, to] of rules || []) result = result.split(from).join(to);
  return result;
}
function parseDictionary(text, affixes, locale) {
  const words = new Set(), roots = new Set(), flagged = [], keepCaseWords = new Map(), onlyUpcaseWords = new Set(), forceUCaseWords = new Set(), compoundFlags = affixes.compound.flags, compoundParts = new Map(), compoundPartFlagSets = affixes.compound.patterns?.some(pattern => pattern.stemOnly || pattern.endFlags?.length || pattern.beginFlags?.length) ? new Map() : null, compoundRuleParts = new Map(), compoundRootWords = new Set(), compoundPartAdjustments = new Map(), compoundPartWeights = new Map(), special = affixes.specialFlags || {};
  const circumfixFlag = affixes.circumfixFlag;
  const markCircumfix = (state, group, rule) => {
    if (circumfixFlag == null || !rule.continuation.includes(circumfixFlag)) return state;
    return group.type === 'PFX' ? { prefix: true, suffix: state.suffix } : { prefix: state.prefix, suffix: true };
  };
  const addKeepCase = (normalized, form) => {
    let forms = keepCaseWords.get(normalized);
    if (!forms) keepCaseWords.set(normalized, forms = new Set());
    forms.add(String(form).normalize('NFKC').replace(/[‘’]/g, "'"));
  };
  const flagSets = Object.fromEntries(Object.entries(compoundFlags).map(([name, flags]) => [name, new Set(flags)]));
  const roleBits = { COMPOUNDBEGIN: 1, COMPOUNDMIDDLE: 2, COMPOUNDEND: 4 };
  const rolesForFlags = (flags, inherited = 0) => {
    let roles = inherited;
    if (flags.some(flag => special.ONLYINCOMPOUND?.has(flag))) roles |= 7;
    else if (flagSets.COMPOUNDFLAG?.size && flags.some(flag => flagSets.COMPOUNDFLAG.has(flag))) roles |= 7;
    else for (const name of Object.keys(roleBits)) if (flagSets[name]?.size && flags.some(flag => flagSets[name].has(flag))) roles |= roleBits[name];
    if (flags.some(flag => special.COMPOUNDPERMITFLAG?.has(flag))) roles |= roleBits.COMPOUNDMIDDLE;
    if (flags.some(flag => special.COMPOUNDFORBIDFLAG?.has(flag))) roles &= roleBits.COMPOUNDEND;
    return roles;
  };
  const addCompoundPart = (value, roles, flags = [], suffixFlag = '', prefixSyllables = 0, suffixSyllableAdjustment = 0, unmodified = false) => {
    if (!roles && !flags.some(flag => compoundRuleFlags.has(flag))) return;
    const word = normalizeWord(value, locale), firstChar = word[0], length = word.length;
    let byLength = compoundParts.get(firstChar);
    if (!byLength) compoundParts.set(firstChar, byLength = new Map());
    let byWord = byLength.get(length);
    if (!byWord) byLength.set(length, byWord = new Map());
    byWord.set(word, (byWord.get(word) || 0) | roles);
    if (compoundPartFlagSets) {
      let flagSets = compoundPartFlagSets.get(word);
      if (!flagSets) compoundPartFlagSets.set(word, flagSets = []);
      const distinctFlags = [...new Set(flags)].sort(), flagKey = `${distinctFlags.join('\u0000')}\u0001${unmodified ? 1 : 0}`, existing = flagSets.find(entry => `${entry.flags.join('\u0000')}\u0001${entry.unmodified ? 1 : 0}` === flagKey);
      if (existing) existing.roles |= roles;
      else {
        if (flagSets.length >= 64) throw new Error('A dictionary word has too many distinct affix flag combinations for compound checks.');
        flagSets.push({ flags: distinctFlags, roles, unmodified });
      }
    }
    const hu = !!affixes.compound.hungarian;
    let adjustment = (hu && flags.includes('I') && !flags.includes('J') ? -1 : 0) - suffixSyllableAdjustment;
    if (hu && affixes.compound.syllableNum) adjustment += suffixFlag === 'c' ? 2 : ['J', 'I'].includes(suffixFlag) && (suffixFlag !== 'I' || flags.includes('J')) ? 1 : 0;
    let adjustments = compoundPartAdjustments.get(word);
    if (!adjustments) compoundPartAdjustments.set(word, adjustments = new Set());
    adjustments.add(adjustment);
    const weight = (flags.some(flag => affixes.compound.rootFlags?.includes(flag)) ? 2 : 1) + (hu && prefixSyllables > 1 ? 1 : 0);
    compoundPartWeights.set(word, Math.max(compoundPartWeights.get(word) || 1, weight));
  };
  const compoundRuleFlags = new Set((affixes.compoundRules || []).flatMap(rule => rule.flags));
  for (const raw of String(text).replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || /^\d+$/.test(line)) continue;
    const first = line.split(/\s+/, 1)[0], slash = first.indexOf('/'), rawWord = slash < 0 ? first : first.slice(0, slash), word = normalizeWord(rawWord, locale);
    if (/^[\p{L}][\p{L}\p{M}'’\-\u200C]*$/u.test(word)) {
      const flags = slash >= 0 ? flagsFor(first.slice(slash + 1), affixes.mode, affixes.flagAliases) : [];
      const forbidden = flags.some(flag => special.FORBIDDENWORD?.has(flag));
      const needsAffix = flags.some(flag => special.NEEDAFFIX?.has(flag));
      const onlyInCompound = flags.some(flag => special.ONLYINCOMPOUND?.has(flag));
      const onlyUpcase = flags.some(flag => special.ONLYUPCASE?.has(flag));
      const keepCase = flags.some(flag => special.KEEPCASE?.has(flag));
      const forceUCase = flags.some(flag => special.FORCEUCASE?.has(flag));
      const noSuggest = flags.some(flag => special.NOSUGGEST?.has(flag) || special.SUBSTANDARD?.has(flag));
      if (!forbidden && !needsAffix && !onlyInCompound) {
        words.add(word);
        if (!noSuggest && !onlyUpcase) roots.add(word);
      }
      if (!forbidden && onlyUpcase) onlyUpcaseWords.add(word);
      if (!forbidden && keepCase) addKeepCase(word, rawWord);
      if (!forbidden && forceUCase) forceUCaseWords.add(word);
      if (!forbidden && flags.length) flagged.push([word, flags, keepCase, forceUCase, rawWord, onlyUpcase]);
      if (forbidden) continue;
      const roles = rolesForFlags(flags);
      addCompoundPart(word, roles, flags, '', 0, 0, true);
      if (flags.some(flag => affixes.compound.rootFlags?.includes(flag))) compoundRootWords.add(word);
      const ruleFlags = flags.filter(flag => compoundRuleFlags.has(flag));
      if (ruleFlags.length) {
        const firstChar = word[0], length = word.length;
        let byLength = compoundRuleParts.get(firstChar);
        if (!byLength) compoundRuleParts.set(firstChar, byLength = new Map());
        let byWord = byLength.get(length);
        if (!byWord) byLength.set(length, byWord = new Map());
        byWord.set(word, new Set(ruleFlags));
      }
      if (words.size > 300000) throw new Error('The word list exceeds the 300,000 unique word limit.');
    }
  }
  if (!words.size) throw new Error('The dictionary file contained no usable words.');
  const apply = (word, rule) => {
    const normalized = normalizeWord(word, locale);
    if (!rule.condition.test(normalized)) return '';
    const strip = normalizeWord(rule.strip, locale);
    if (strip && !affixes.fullStrip && [...strip].length >= [...normalized].length) return '';
    if (strip && (rule.type === 'PFX' ? !normalized.startsWith(strip) : !normalized.endsWith(strip))) return '';
    return rule.type === 'PFX' ? rule.add + word.slice(strip.length) : word.slice(0, word.length - strip.length) + rule.add;
  };
  let generatedCount = 0;
  for (const [word, flags, keepCase, forceUCase, rawWord, onlyUpcase] of flagged) {
    const sourceWord = keepCase ? rawWord : word;
    const groups = flags.flatMap(flag => [affixes.rules.get(`PFX:${flag}`), affixes.rules.get(`SFX:${flag}`)].filter(Boolean));
    const rootCompoundRoles = rolesForFlags(flags);
    const forms = new Map(), queue = [], queuedStates = new Set(), maxCompoundSuffixes = affixes.compound.moreSuffixes ? 2 : 1;
    const enqueue = (form, continuation, depth, suffixCount, circumfixState = { prefix: false, suffix: false }, suffixFlag = '', prefixSyllables = 0, suffixSyllableAdjustment = 0) => {
      const normalized = normalizeWord(form, locale);
      if (!/^[\p{L}][\p{L}\p{M}'’\-\u200C]*$/u.test(normalized)) return;
      if (normalized !== word && circumfixState.prefix === circumfixState.suffix) {
        forms.set(normalized, form);
        if (onlyUpcase) onlyUpcaseWords.add(normalized);
        if (keepCase) addKeepCase(normalized, form);
        if (forceUCase) forceUCaseWords.add(normalized);
        if (flags.some(flag => affixes.compound.rootFlags?.includes(flag))) compoundRootWords.add(normalized);
        const derivedRoles = continuation.some(flag => special.COMPOUNDFORBIDFLAG?.has(flag)) ? 0 : rolesForFlags([...flags, ...continuation], rootCompoundRoles);
        if (suffixCount <= maxCompoundSuffixes) addCompoundPart(normalized, derivedRoles, [...flags, ...continuation], suffixFlag, prefixSyllables, suffixSyllableAdjustment, false);
      }
      if (continuation.length && depth < 4) {
        const nextDepth = depth + 1, stateKey = `${normalized}\u0000${continuation.join(',')}\u0000${nextDepth}\u0000${suffixCount}\u0000${circumfixState.prefix ? 1 : 0}${circumfixState.suffix ? 1 : 0}\u0000${prefixSyllables}\u0000${suffixSyllableAdjustment}`;
        if (!queuedStates.has(stateKey)) { queuedStates.add(stateKey); queue.push({ form, flags: continuation, depth: nextDepth, suffixCount, circumfixState, suffixFlag, prefixSyllables, suffixSyllableAdjustment }); }
      }
    };
    const firstForms = [];
    for (const group of groups) for (const rule of group.entries) {
      const form = apply(sourceWord, rule);
      if (form) { const circumfixState = markCircumfix({ prefix: false, suffix: false }, group, rule); firstForms.push({ form, group, rule, circumfixState }); enqueue(form, rule.continuation, 0, group.type === 'SFX' ? 1 : 0, circumfixState, group.type === 'SFX' ? group.flag : '', group.type === 'PFX' ? countConfiguredVowels(rule.add, affixes.compound) : 0); }
    }
    // Crossable prefix and suffix rules are evaluated against the original root,
    // then their continuation flags can extend the combined form as usual.
    for (const prefix of firstForms) if (prefix.group.type === 'PFX' && prefix.group.cross) {
      for (const suffix of firstForms) if (suffix.group.type === 'SFX' && suffix.group.cross && sourceWord.length >= prefix.rule.strip.length + suffix.rule.strip.length) {
        const combined = prefix.rule.add + sourceWord.slice(prefix.rule.strip.length, sourceWord.length - suffix.rule.strip.length) + suffix.rule.add;
        const circumfixState = markCircumfix(prefix.circumfixState, suffix.group, suffix.rule);
        enqueue(combined, [...prefix.rule.continuation, ...suffix.rule.continuation], 0, 1, circumfixState, suffix.group.flag, countConfiguredVowels(prefix.rule.add, affixes.compound));
      }
    }
    // Continuation classes may chain, but a form is processed once and chains
    // stop after four rounds to contain malformed cycles and pathological rules.
    const processed = new Map();
    for (let queueIndex = 0; queueIndex < queue.length; queueIndex++) {
      const current = queue[queueIndex];
      const nextGroups = [];
      for (const flag of current.flags) {
        const key = `${current.form}\u0000${flag}\u0000${current.suffixCount}\u0000${current.circumfixState.prefix ? 1 : 0}${current.circumfixState.suffix ? 1 : 0}`;
        if (processed.has(key) && processed.get(key) <= current.depth) continue;
        processed.set(key, current.depth);
        nextGroups.push(affixes.rules.get(`PFX:${flag}`), affixes.rules.get(`SFX:${flag}`));
      }
      const nextForms = [];
      for (const group of nextGroups.filter(Boolean)) for (const rule of group.entries) {
        const form = apply(current.form, rule);
        if (form) { const circumfixState = markCircumfix(current.circumfixState, group, rule), suffixCount = current.suffixCount + (group.type === 'SFX' ? 1 : 0), suffixSyllableAdjustment = group.type === 'SFX' ? suffixCount > 1 ? countConfiguredVowels(rule.add, affixes.compound) : 0 : current.suffixSyllableAdjustment; nextForms.push({ form, group, rule, circumfixState }); enqueue(form, rule.continuation, current.depth, suffixCount, circumfixState, group.type === 'SFX' ? group.flag : current.suffixFlag, current.prefixSyllables + (group.type === 'PFX' ? countConfiguredVowels(rule.add, affixes.compound) : 0), suffixSyllableAdjustment); }
      }
      for (const prefix of nextForms) if (prefix.group.type === 'PFX' && prefix.group.cross) {
        for (const suffix of nextForms) if (suffix.group.type === 'SFX' && suffix.group.cross && current.form.length >= prefix.rule.strip.length + suffix.rule.strip.length) {
          const combined = prefix.rule.add + current.form.slice(prefix.rule.strip.length, current.form.length - suffix.rule.strip.length) + suffix.rule.add;
          const circumfixState = markCircumfix(prefix.circumfixState, suffix.group, suffix.rule);
          const suffixCount = current.suffixCount + 1, suffixSyllableAdjustment = suffixCount > 1 ? countConfiguredVowels(suffix.rule.add, affixes.compound) : 0;
          enqueue(combined, [...prefix.rule.continuation, ...suffix.rule.continuation], current.depth, suffixCount, circumfixState, suffix.group.flag, current.prefixSyllables + countConfiguredVowels(prefix.rule.add, affixes.compound), suffixSyllableAdjustment);
        }
      }
      if (forms.size > 768) throw new Error('A dictionary entry expands to more than 768 affix forms.');
    }
    generatedCount += forms.size;
    if (generatedCount > 5000000) throw new Error('The affix rules generate more than 5,000,000 word forms.');
    for (const normalized of forms.keys()) words.add(normalized);
    if (words.size > 1000000) throw new Error('The dictionary and its generated forms exceed the 1,000,000 word limit.');
  }
  return { words, roots, keepCaseWords, onlyUpcaseWords, forceUCaseWords, compoundParts, compoundPartFlagSets, compoundRuleParts, compoundRootWords, compoundPartAdjustments, compoundPartWeights, compoundRules: affixes.compoundRules || [], compound: affixes.compound };
}
function knownCompound(word, parts, settings, forceUCaseWords, capitalized, originalWord = '', locale = '', compoundPartAdjustments = null, compoundPartWeights = null, compoundRootWords = null, compoundPartFlagSets = null) {
  if (!parts?.size || word.length > 256) return false;
  const memo = new Map(), maxPartLength = Math.min(64, word.length);
  function visit(position, count, syllables, previousPart = '', previousFlags = [], previousUnmodified = false) {
    if (position >= word.length || count >= settings.max && (!settings.maxSyllables || syllables > settings.maxSyllables)) return false;
    const key = `${position}:${count}:${syllables}:${settings.checkDuplicate || settings.patterns?.length || settings.simplifiedTriple ? previousPart : ''}:${settings.patterns?.some(pattern => pattern.endFlags?.length || pattern.beginFlags?.length) ? previousFlags.join(',') : ''}:${settings.patterns?.some(pattern => pattern.stemOnly) ? Number(previousUnmodified) : ''}`;
    if (memo.has(key)) return memo.get(key);
    memo.set(key, false);
    for (const candidate of compoundPartCandidates(word, position, parts, settings, previousPart, maxPartLength, compoundPartAdjustments, compoundPartWeights, compoundRootWords, compoundPartFlagSets)) {
      const { part, consumed, value: roles } = candidate;
      if (!roles) continue;
      if (previousPart && hasCompoundPatternBoundary(settings.patterns, previousPart, part, locale, previousFlags, candidate.affixFlags, previousUnmodified, candidate.unmodified)) continue;
      const partWeight = candidate.weight;
      const partSyllables = countCompoundSyllables(part, settings) + (count ? candidate.syllableAdjustment : 0), nextSyllables = syllables + partSyllables;
      if (count + partWeight > settings.max && (!settings.maxSyllables || nextSyllables > settings.maxSyllables)) continue;
      if (settings.checkDuplicate && part === previousPart) continue;
      if (settings.checkTriple && hasTripleAtCompoundBoundary(word, position)) continue;
      if (settings.checkCase && hasUppercaseAtCompoundBoundary(originalWord, position, locale)) continue;
      const atEnd = position + consumed === word.length;
      const neededRole = atEnd ? 4 : count === 0 ? 1 : 2;
      if (candidate.variantRoles != null && !(candidate.variantRoles & neededRole)) continue;
      if (!(roles & neededRole)) continue;
      if (atEnd && forceUCaseWords?.has(part) && !capitalized) continue;
      if (atEnd && count + partWeight >= 2 || !atEnd && visit(position + consumed, count + partWeight, nextSyllables, part, candidate.affixFlags, candidate.unmodified)) {
        memo.set(key, true);
        return true;
      }
    }
    return false;
  }
  return visit(0, 0, 0);
}
function knownCompoundRule(word, parts, rules, settings, forceUCaseWords, capitalized, originalWord = '', locale = '', compoundPartAdjustments = null, compoundPartWeights = null, compoundRootWords = null, compoundPartFlagSets = null) {
  if (!parts?.size || !rules?.length || word.length > 256) return false;
  const maxPartLength = Math.min(64, word.length);
  let remainingStates = 100000;
  for (const rule of rules) {
    const memo = new Map();
    const closures = new Map();
    function epsilonClosure(input) {
      const key = [...input].sort((a, b) => a - b).join(',');
      if (closures.has(key)) return closures.get(key);
      const seen = new Set(input), stack = [...input];
      while (stack.length) for (const target of rule.states[stack.pop()].epsilon) if (!seen.has(target)) { seen.add(target); stack.push(target); }
      const result = [...seen].sort((a, b) => a - b); closures.set(key, result); return result;
    }
    function match(position, active, count, syllables, previousPart = '', previousFlags = [], previousUnmodified = false) {
      if (remainingStates <= 0) return false;
      if (position === word.length) return count >= 2 && active.includes(rule.accept);
      if (position > word.length || count >= settings.max && (!settings.maxSyllables || syllables > settings.maxSyllables) || !active.length) return false;
      const key = `${position}:${count}:${syllables}:${active.join(',')}:${settings.checkDuplicate || settings.patterns?.length || settings.simplifiedTriple ? previousPart : ''}:${settings.patterns?.some(pattern => pattern.endFlags?.length || pattern.beginFlags?.length) ? previousFlags.join(',') : ''}:${settings.patterns?.some(pattern => pattern.stemOnly) ? Number(previousUnmodified) : ''}`;
      if (memo.has(key)) return memo.get(key);
      if (--remainingStates < 0) return false;
      memo.set(key, false);
      for (const candidate of compoundPartCandidates(word, position, parts, settings, previousPart, maxPartLength, compoundPartAdjustments, compoundPartWeights, compoundRootWords, compoundPartFlagSets)) {
        const { part, consumed, value: flags } = candidate;
        if (!flags) continue;
        if (previousPart && hasCompoundPatternBoundary(settings.patterns, previousPart, part, locale, previousFlags, candidate.affixFlags, previousUnmodified, candidate.unmodified)) continue;
        const partWeight = candidate.weight;
        const nextSyllables = syllables + countCompoundSyllables(part, settings) + (count ? candidate.syllableAdjustment : 0);
        if (count + partWeight > settings.max && (!settings.maxSyllables || nextSyllables > settings.maxSyllables)) continue;
        if (settings.checkDuplicate && part === previousPart) continue;
        if (settings.checkTriple && hasTripleAtCompoundBoundary(word, position)) continue;
        if (settings.checkCase && hasUppercaseAtCompoundBoundary(originalWord, position, locale)) continue;
        const targets = new Set();
        for (const state of active) for (const transition of rule.states[state].transitions) if (flags.has(transition.flag)) targets.add(transition.to);
        const finalPart = position + consumed === word.length ? part : '';
        if (finalPart && forceUCaseWords?.has(finalPart) && !capitalized) continue;
        if (targets.size && match(position + consumed, epsilonClosure(targets), count + partWeight, nextSyllables, part, candidate.affixFlags, candidate.unmodified)) { memo.set(key, true); return true; }
      }
      return false;
    }
    if (match(0, epsilonClosure([rule.start]), 0, 0)) return true;
  }
  return false;
}
function countCompoundSyllables(part, settings) {
  if (!settings.maxSyllables || !settings.vowels?.size) return 0;
  return countConfiguredVowels(part, settings);
}
function countConfiguredVowels(part, settings) {
  if (!settings.vowels?.size) return 0;
  let count = 0;
  for (const character of part) if (settings.vowels.has(character)) count++;
  return count;
}
function compoundPartCandidates(word, position, parts, settings, previousPart, maxPartLength, partAdjustments = null, partWeights = null, compoundRootWords = null, compoundPartFlagSets = null) {
  const candidates = [], remaining = word.length - position;
  const previousCharacter = position > 0 ? word[position - 1] : '';
  const simplifiedEligible = !!settings.simplifiedTriple && position > 1 && previousCharacter === word[position - 2] && previousPart.endsWith(previousCharacter.repeat(2));
  const maximumLength = Math.min(maxPartLength, remaining + (simplifiedEligible ? 1 : 0));
  for (let length = settings.min; length <= maximumLength; length++) {
    const standardPart = word.slice(position, position + length), standardFlags = parts.get(word[position])?.get(length)?.get(standardPart);
    if (standardFlags) appendCompoundPartCandidates(candidates, standardPart, length, standardFlags, partAdjustments, partWeights, compoundRootWords, compoundPartFlagSets?.get(standardPart));
    if (simplifiedEligible && length > 1) {
      const simplifiedPart = previousCharacter + word.slice(position, position + length - 1), simplifiedFlags = parts.get(previousCharacter)?.get(length)?.get(simplifiedPart);
      if (simplifiedFlags && simplifiedPart !== standardPart) appendCompoundPartCandidates(candidates, simplifiedPart, length - 1, simplifiedFlags, partAdjustments, partWeights, compoundRootWords, compoundPartFlagSets?.get(simplifiedPart));
    }
  }
  return candidates;
}
function appendCompoundPartCandidates(candidates, part, consumed, value, adjustments, weights, compoundRootWords, flagSets) {
  const alternatives = adjustments?.get(part);
  const defaultWeight = compoundRootWords?.has(part) ? 2 : 1;
  const variants = flagSets?.length ? flagSets : [{ flags: [], roles: null, unmodified: false }];
  for (const syllableAdjustment of alternatives?.size ? alternatives : [0]) for (const variant of variants) candidates.push({ part, consumed, value, syllableAdjustment, weight: weights?.get(part) || defaultWeight, affixFlags: variant.flags, variantRoles: variant.roles, unmodified: variant.unmodified });
}
function hasCompoundPatternBoundary(patterns, previousPart, part, locale, previousFlags = [], partFlags = [], previousUnmodified = false, partUnmodified = false) {
  return (patterns || []).some(pattern => (!pattern.endFlags?.length || pattern.endFlags.some(flag => previousFlags.includes(flag))) && (!pattern.beginFlags?.length || pattern.beginFlags.some(flag => partFlags.includes(flag))) && (!pattern.stemOnly || previousUnmodified && partUnmodified) && previousPart.endsWith(normalizeWord(pattern.end, locale)) && part.startsWith(normalizeWord(pattern.begin, locale)));
}
function hasTripleAtCompoundBoundary(word, boundary) {
  const start = Math.max(0, boundary - 2), end = Math.min(word.length, boundary + 2);
  for (let index = start; index + 2 < end && index < boundary; index++) {
    if (index + 3 > boundary && word[index] === word[index + 1] && word[index + 1] === word[index + 2]) return true;
  }
  return false;
}
function hasUppercaseAtCompoundBoundary(originalWord, boundary, locale) {
  if (!originalWord || boundary <= 0) return false;
  const segments = typeof Intl.Segmenter === 'function'
    ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(originalWord)].map(item => item.segment)
    : [...originalWord];
  let offset = 0, previous = '', next = '';
  for (const segment of segments) {
    if (offset === boundary) { next = segment; break; }
    const normalizedLength = normalizeWord(segment, locale).length;
    if (offset < boundary && offset + normalizedLength > boundary) return true;
    if (offset + normalizedLength === boundary) previous = segment;
    offset += normalizedLength;
    if (offset > boundary) { next = segment; break; }
  }
  const isUppercase = character => {
    const upper = character.toLocaleUpperCase(locale || undefined), lower = character.toLocaleLowerCase(locale || undefined);
    return upper !== lower && character === upper;
  };
  const previousCharacter = [...previous].at(-1) || '', nextCharacter = [...next][0] || '';
  return isUppercase(previousCharacter) || isUppercase(nextCharacter);
}
function hasRepDictionaryCorrection(pack, word) {
  for (const rule of pack.replacements || []) {
    const from = normalizeWord(rule.from, pack.locale), to = normalizeWord(rule.to, pack.locale);
    if (!from || !to || /\s/.test(to)) continue;
    for (let start = 0, at; (at = word.indexOf(from, start)) !== -1; start = at + 1) {
      if (rule.anchoredStart && at !== 0 || rule.anchoredEnd && at + from.length !== word.length) continue;
      const corrected = word.slice(0, at) + to + word.slice(at + from.length);
      if (pack.words.has(corrected)) return true;
    }
  }
  return false;
}
function makePack(locale, text, affixText) {
  const affixes = parseAffixes(affixText), parsed = parseDictionary(text, affixes, locale), words = parsed.words, index = new Map();
  // Keep the suggestion index proportional to dictionary roots; generated inflections
  // still live in the exact-word set but would otherwise multiply index memory.
  for (const word of parsed.roots) for (const key of deleteKeys(word)) {
    let bucket = index.get(key);
    if (!bucket) index.set(key, bucket = []);
    if (bucket.length < 80) bucket.push(word);
  }
  return { locale, words, index, replacements: affixes.replacements, noSplitSuggestions: affixes.noSplitSuggestions, unsupportedOptions: affixes.unsupportedOptions, inputConversions: parseConversionTable(String(affixText || '').replace(/^\uFEFF/, '').split(/\r?\n/), 'ICONV'), outputConversions: parseConversionTable(String(affixText || '').replace(/^\uFEFF/, '').split(/\r?\n/), 'OCONV'), keepCaseWords: parsed.keepCaseWords, onlyUpcaseWords: parsed.onlyUpcaseWords, forceUCaseWords: parsed.forceUCaseWords, compoundParts: parsed.compoundParts, compoundRuleParts: parsed.compoundRuleParts, compoundRootWords: parsed.compoundRootWords, compoundPartAdjustments: parsed.compoundPartAdjustments, compoundPartWeights: parsed.compoundPartWeights, compoundRules: parsed.compoundRules, compound: parsed.compound };
}
function localeLookupChain(locale) {
  const parts = String(locale || '').toLowerCase().split('-').filter(Boolean), chain = [];
  while (parts.length) {
    chain.push(parts.join('-'));
    parts.pop();
    if (parts.length && parts.at(-1).length === 1) parts.pop();
  }
  return chain;
}
function known(pack, word, sharpVariant = false) {
  const original = applyConversions(String(word ?? '').normalize('NFKC').replace(/[‘’]/g, "'"), pack.inputConversions), lower = normalizeWord(original, pack.locale);
  const preservedForms = pack.keepCaseWords?.get(lower);
  const allUppercase = original && original === original.toLocaleUpperCase(pack.locale);
  if (pack.onlyUpcaseWords?.has(lower) && !allUppercase) return false;
  const hasSharpKeepCase = preservedForms && [...preservedForms].some(form => normalizeWord(form, pack.locale).includes('ß'));
  const sharpKeepCase = sharpVariant && hasSharpKeepCase || pack.compound?.checkSharps && allUppercase && (original.includes('SS') || lower.includes('ß')) && hasSharpKeepCase;
  if (preservedForms && !preservedForms.has(original) && !sharpKeepCase) return false;
  if (pack.words.has(lower)) return true;
  const capitalized = !!original && original[0] === original[0].toLocaleUpperCase(pack.locale);
  const compoundMatched = knownCompound(lower, pack.compoundParts, pack.compound || { min: 3, max: Number.POSITIVE_INFINITY }, pack.forceUCaseWords, capitalized, original, pack.locale, pack.compoundPartAdjustments, pack.compoundPartWeights, pack.compoundRootWords, pack.compoundPartFlagSets)
    || knownCompoundRule(lower, pack.compoundRuleParts, pack.compoundRules, pack.compound || { min: 3, max: Number.POSITIVE_INFINITY }, pack.forceUCaseWords, capitalized, original, pack.locale, pack.compoundPartAdjustments, pack.compoundPartWeights, pack.compoundRootWords, pack.compoundPartFlagSets);
  if (compoundMatched) return !(pack.compound?.checkReplacement && hasRepDictionaryCorrection(pack, lower));
  const forms = [];
  if (lower.endsWith('ies') && lower.length > 4) forms.push(lower.slice(0, -3) + 'y');
  if (lower.endsWith('es') && lower.length > 4) forms.push(lower.slice(0, -2), lower.slice(0, -1));
  if (lower.endsWith('s') && lower.length > 3) forms.push(lower.slice(0, -1));
  if (lower.endsWith('ed') && lower.length > 4) { const base = lower.slice(0, -2); forms.push(base, base + 'e', base + base.slice(-1)); }
  if (lower.endsWith('ing') && lower.length > 5) { const base = lower.slice(0, -3); forms.push(base, base + 'e', base + base.slice(-1)); }
  if (lower.endsWith('ly') && lower.length > 4) forms.push(lower.slice(0, -2), lower.slice(0, -2) + 'y');
  if (forms.some(form => pack.words.has(form))) return true;
  if (pack.compound?.checkSharps && allUppercase && (original.includes('SS') || lower.includes('ß'))) {
    if (lower.includes('ß') && known(pack, lower, true)) return true;
    if (sharpVariants(lower).some(candidate => known(pack, candidate, true))) return true;
  }
  return false;
}
function sharpVariants(word) {
  const variants = [];
  function visit(position, replacements, candidate, changed) {
    const next = word.indexOf('ss', position);
    if (next < 0 || replacements >= 5) { if (changed) variants.push(candidate); return; }
    visit(next + 2, replacements + 1, candidate.slice(0, next) + 'ß' + candidate.slice(next + 2), true);
    visit(next + 2, replacements, candidate, changed);
  }
  visit(0, 0, word, false);
  return variants;
}
function distance(a, b, limit = 2) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i), beforePrevious = null;
  for (let i = 1; i <= a.length; i++) {
    const row = [i]; let minimum = i;
    for (let j = 1; j <= b.length; j++) {
      let value = Math.min(previous[j] + 1, row[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (beforePrevious && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) value = Math.min(value, beforePrevious[j - 2] + 1);
      row[j] = value; minimum = Math.min(minimum, value);
    }
    if (minimum > limit) return limit + 1;
    beforePrevious = previous; previous = row;
  }
  return previous[b.length];
}
function suggest(pack, word) {
  const lower = normalizeWord(applyConversions(word, pack.inputConversions), pack.locale), candidates = new Set();
  const sharpForms = pack.compound?.checkSharps ? sharpVariants(lower) : [];
  for (const form of [lower, ...sharpForms]) for (const key of deleteKeys(form)) for (const candidate of pack.index.get(key) || []) candidates.add(candidate);
  const replacements = new Set();
  for (const rule of pack.replacements || []) {
    const from = normalizeWord(rule.from), to = normalizeWord(rule.to);
    if (!from || !to) continue;
    for (let start = 0, at; (at = lower.indexOf(from, start)) !== -1; start = at + 1) {
      if (rule.anchoredStart && at !== 0 || rule.anchoredEnd && at + from.length !== lower.length) continue;
      const replacement = lower.slice(0, at) + to + lower.slice(at + from.length);
      if (pack.noSplitSuggestions && /\s/.test(replacement)) continue;
      const replacementWords = replacement.split(/\s+/);
      if (replacementWords.every(part => pack.words.has(part))) { candidates.add(replacement); replacements.add(replacement); }
    }
  }
  return [...candidates].map(candidate => {
    const preserved = pack.keepCaseWords?.get(candidate);
    return [applyConversions(preserved?.values().next().value || candidate, pack.outputConversions), Math.min(distance(lower, candidate), ...sharpForms.map(form => distance(form, candidate))), replacements.has(candidate)];
  })
    .filter(item => item[1] <= 2 || item[2])
    .sort((a, b) => Number(b[2]) - Number(a[2]) || a[1] - b[1] || a[0].length - b[0].length || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0)).slice(0, 4).map(item => item[0]);
}
const checkJobs = new Map();
let dictionaryGeneration=0,spellingCheckCache=new Map(),spellingCheckCacheBytes=0;const SPELLING_CHECK_CACHE_LIMIT=8*1024*1024;
function clearSpellingCheckCache(){spellingCheckCache.clear();spellingCheckCacheBytes=0}
function cacheSpellResult(key,records){const size=key.length*2+JSON.stringify(records).length*2;if(size>65536)return;const old=spellingCheckCache.get(key);if(old){spellingCheckCacheBytes-=old.size;spellingCheckCache.delete(key)}while(spellingCheckCache.size>=2048||spellingCheckCacheBytes+size>SPELLING_CHECK_CACHE_LIMIT){const first=spellingCheckCache.keys().next().value;if(first===undefined)break;const removed=spellingCheckCache.get(first);spellingCheckCacheBytes-=removed.size;spellingCheckCache.delete(first)}spellingCheckCache.set(key,{records,size});spellingCheckCacheBytes+=size}
function makeCheckJob(message){const baseTerms=new Set((message.terms||[]).map(term=>normalizeWord(term))),institutionalTermsByLocale=message.institutionalTermsByLocale||{},commonMisspellings=message.commonMisspellings||{};return{id:message.id,availableLocales:new Set(packs.keys()),packByLocale:new Map([...packs].map(([locale,pack])=>[locale.toLowerCase(),pack])),baseTerms,institutionalTermsByLocale,commonByLocale:new Map(Object.entries(commonMisspellings).map(([locale,rules])=>[locale.toLowerCase(),rules])),commonCache:new Map(),findings:[],expression:/\p{L}[\p{L}\p{M}]*(?:[\u200C’'-]\p{L}[\p{L}\p{M}]*)*/gu,baseTermSignature:JSON.stringify([...baseTerms].sort()),institutionalSignature:JSON.stringify(institutionalTermsByLocale),commonSignature:JSON.stringify(commonMisspellings)}}
function spellingResultsForTarget(job,target,requestedLocale,pack,terms,common,limit){const cacheKey=JSON.stringify([target.text||'',requestedLocale,pack.locale,dictionaryGeneration,job.baseTermSignature,job.institutionalSignature,job.commonSignature]),cached=spellingCheckCache.get(cacheKey);if(cached){spellingCheckCache.delete(cacheKey);spellingCheckCache.set(cacheKey,cached);return{records:cached.records,truncated:false}}job.expression.lastIndex=0;const records=[];let match,truncated=false;while((match=job.expression.exec(target.text||''))){const word=match[0],lower=normalizeWord(word),englishText=/^en(?:-|$)/i.test(requestedLocale);if(lower.length<(englishText?3:2)||terms.has(lower)||englishText&&common[lower]||known(pack,word))continue;records.push({word,suggestions:suggest(pack,word),offset:match.index});if(records.length>=limit){truncated=true;break}}if(!truncated)cacheSpellResult(cacheKey,records);return{records,truncated}}
function appendSpellFinding(job,target,requestedLocale,record,index){const word=record.word,suggestions=record.suggestions,partStart=(target.partStart||0)+record.offset;job.findings.push({id:'dictionary-'+(target.blockId||'lesson-'+target.lessonIndex)+'-'+(target.path||[]).slice(2).join('-')+'-'+partStart+'-'+normalizeWord(word)+'-'+index,kind:'Writing',title:'Check spelling: “'+word+'”',location:(target.lessonTitle||'Course')+' · '+(target.blockTitle||target.field),help:suggestions.length?'The installed '+target.locale+' dictionary suggests '+suggestions.join(', ')+'.':'Check whether “'+word+'” is spelled correctly.',confidence:'automated',severity:'suggestion',ruleId:'spelling.dictionary',word,replacement:suggestions[0]||null,suggestions,locale:requestedLocale,lessonIndex:target.lessonIndex,blockId:target.blockId,targetPath:target.path,field:target.field,partStart,partEnd:partStart+word.length,signature:JSON.stringify([target.text,requestedLocale,word,suggestions]),source:'offline-dictionary'})}
function scanCheckTargets(job,targets){for(const target of targets||[]){const requestedLocale=String(target.locale||''),localeChain=localeLookupChain(requestedLocale),localInstitutionalTerms=Object.entries(job.institutionalTermsByLocale).filter(([locale])=>localeChain.includes(locale.toLowerCase())).flatMap(([,terms])=>terms),terms=localInstitutionalTerms.length?new Set([...job.baseTerms,...localInstitutionalTerms.map(term=>normalizeWord(term))]):job.baseTerms,pack=localeChain.map(locale=>job.packByLocale.get(locale)).find(Boolean);let common=job.commonCache.get(requestedLocale.toLowerCase());if(!common){common={};for(const locale of localeChain.slice().reverse())Object.assign(common,job.commonByLocale.get(locale)||{});job.commonCache.set(requestedLocale.toLowerCase(),common)}if(!pack)continue;const remaining=1500-job.findings.length;if(remaining<=0)break;const result=spellingResultsForTarget(job,target,requestedLocale,pack,terms,common,remaining);for(let index=0;index<result.records.length&&job.findings.length<1500;index++)appendSpellFinding(job,target,requestedLocale,result.records[index],index);if(job.findings.length>=1500)break}}
function completeCheckJob(id){const job=checkJobs.get(id);if(!job)return;checkJobs.delete(id);self.postMessage({type:'checked',id,locales:[...packs.keys()],findings:job.findings,available:packs.size>0})}
self.onmessage = event => {
  const message = event.data || {};
  try {
    if (message.type === 'install') { const pack=makePack(message.locale,message.dictionary,message.affixes);packs.set(message.locale,pack);dictionaryGeneration++;clearSpellingCheckCache();self.postMessage({type:'installed',id:message.id,locale:message.locale,wordCount:pack.words.size,unsupportedOptions:pack.unsupportedOptions});return; }
    if (message.type === 'remove') { packs.delete(message.locale);dictionaryGeneration++;clearSpellingCheckCache();self.postMessage({type:'removed',id:message.id,locale:message.locale});return; }
    if (message.type === 'suggest') { const packByLocale=new Map([...packs].map(([locale,value])=>[locale.toLowerCase(),value])),requestedLocale=String(message.locale||''),localeChain=localeLookupChain(requestedLocale),pack=localeChain.map(locale=>packByLocale.get(locale)).find(Boolean),word=String(message.word||''),knownTerms=new Set((message.terms||[]).map(normalizeWord)),wordKnown=!!pack&&(known(pack,word)||knownTerms.has(normalizeWord(word))),suggestions=pack&&!wordKnown&&/^[\p{L}][\p{L}\p{M}]*(?:[\u200C’'-][\p{L}][\p{L}\p{M}]*)*$/u.test(word)?suggest(pack,word):[];self.postMessage({type:'suggested',id:message.id,locale:requestedLocale,word,suggestions,dictionaryAvailable:!!pack,wordKnown});return; }
    if(message.type==='check-start'){for(const id of checkJobs.keys())if(id!==message.id)checkJobs.delete(id);checkJobs.set(message.id,makeCheckJob(message));return}
    if(message.type==='check-chunk'){const job=checkJobs.get(message.id);if(job)scanCheckTargets(job,message.targets);return}
    if(message.type==='check-end'){completeCheckJob(message.id);return}
    if(message.type==='cancel-check'){checkJobs.delete(message.id);return}
    if(message.type==='check'){const job=makeCheckJob(message);scanCheckTargets(job,message.targets);self.postMessage({type:'checked',id:message.id,locales:[...packs.keys()],findings:job.findings,available:packs.size>0});return}
  } catch(error) { if(message.id!=null){checkJobs.delete(message.id);self.postMessage({type:'error',id:message.id,message:error?.message||'Dictionary processing failed.'})} }
};
