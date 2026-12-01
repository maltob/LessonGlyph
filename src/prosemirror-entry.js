import {DOMParser as ModelParser, Schema} from 'prosemirror-model';
import {EditorState} from 'prosemirror-state';
import {EditorView} from 'prosemirror-view';
import {baseKeymap, toggleMark, setBlockType, wrapIn} from 'prosemirror-commands';
import {keymap} from 'prosemirror-keymap';
import {history, undo, redo} from 'prosemirror-history';
import {schema as basicSchema} from 'prosemirror-schema-basic';
import {addListNodes, wrapInList} from 'prosemirror-schema-list';
import {tableNodes, tableEditing, goToNextCell} from 'prosemirror-tables';

function validLocale(value) {
  try { return Intl.getCanonicalLocales(String(value || ''))[0] || null; }
  catch { return null; }
}

function safeHref(value) {
  const href = String(value || '').trim();
  if (!href || href.length > 2000 || /[\u0000-\u001f]/.test(href)) return null;
  try { return ['http:', 'https:', 'mailto:'].includes(new URL(href, location.href).protocol) ? href : null; }
  catch { return null; }
}

const nodeSpecs = addListNodes(basicSchema.spec.nodes, 'paragraph block*', 'block')
  .remove('image').remove('horizontal_rule').remove('code_block')
  .update('heading', {
    attrs: {level: {default: 2}}, content: 'inline*', group: 'block', defining: true,
    parseDOM: [1, 2, 3].map(level => ({tag: `h${level}`, attrs: {level}})),
    toDOM(node) { return [`h${node.attrs.level}`, 0]; }
  })
  .append(tableNodes({tableGroup: 'block', cellContent: 'block+'}));
const markSpecs = basicSchema.spec.marks
  .update('link', {
    attrs: {href: {}, title: {default: null}}, inclusive: false,
    parseDOM: [{tag: 'a[href]', getAttrs(dom) {
      const href = safeHref(dom.getAttribute('href'));
      return href ? {href, title: dom.getAttribute('title')} : false;
    }}],
    toDOM(mark) { return ['a', {href: mark.attrs.href, title: mark.attrs.title, rel: 'noopener noreferrer'}, 0]; }
  })
  .addToEnd('language', {
    attrs: {lang: {}}, inclusive: true,
    parseDOM: [{tag: 'span[lang]', getAttrs(dom) {
      const lang = validLocale(dom.getAttribute('lang'));
      return lang ? {lang} : false;
    }}],
    toDOM(mark) { return ['span', {lang: mark.attrs.lang}, 0]; }
  });
const schema = new Schema({nodes: nodeSpecs, marks: markSpecs});
const liveViews = new WeakMap();

function mount(field, onChange) {
  const parsed = ModelParser.fromSchema(schema).parse(field);
  const state = EditorState.create({
    doc: parsed,
    schema,
    plugins: [
      history(),
      keymap({'Mod-z': undo, 'Shift-Mod-z': redo, 'Mod-y': redo, 'Tab': goToNextCell(1), 'Shift-Tab': goToNextCell(-1)}),
      keymap(baseKeymap),
      tableEditing()
    ]
  });
  let view;
  view = new EditorView({mount: field}, {
    state,
    attributes: {class: `${field.className} ProseMirror`, spellcheck: 'true'},
    dispatchTransaction(transaction) {
      view.updateState(view.state.apply(transaction));
      if (transaction.docChanged) onChange(field);
    }
  });
  liveViews.set(field, view);
  field.dataset.pmMounted = 'true';
  return view;
}

function command(name, field, value) {
  const view = field && liveViews.get(field);
  if (!view) return false;
  const commands = {
    bold: toggleMark(schema.marks.strong), italic: toggleMark(schema.marks.em),
    heading: setBlockType(schema.nodes.heading, {level: 2}),
    quote: wrapIn(schema.nodes.blockquote),
    insertUnorderedList: wrapInList(schema.nodes.bullet_list),
    insertOrderedList: wrapInList(schema.nodes.ordered_list),
    language: toggleMark(schema.marks.language, {lang: value}),
    link: toggleMark(schema.marks.link, {href: value, title: null})
  };
  const run = commands[name];
  view.focus();
  return run ? run(view.state, view.dispatch, view) : false;
}

window.LessonGlyphRichEditor = {
  mount,
  getView(field) { return liveViews.get(field) || null; },
  destroy(field) {
    const view = liveViews.get(field);
    if (view) { view.destroy(); liveViews.delete(field); }
    if (field?.dataset) delete field.dataset.pmMounted;
  },
  command
};

window.AvelithRichEditor=window.LessonGlyphRichEditor;
