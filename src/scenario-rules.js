/* Backwards-compatible typed guard expressions for decision choices. */
window.LessonGlyphScenarioRules = (() => {
  const compare = condition => condition?.type === 'compare' ? condition : condition;
  const groupFor = choice => choice?.conditionGroup || (choice?.condition?.variableId ? {type:'all',conditions:[{type:'compare',...choice.condition}]} : null);
  const variableFor = (condition, graph) => (graph.variables || []).find(item => item.id === condition?.variableId);
  function evaluate(expression, graph, runtime, depth = 0) {
    if (expression == null) return true;
    if (typeof expression !== 'object' || depth > 8) return false;
    if (expression.type === 'all' || expression.type === 'any') {
      if (!Array.isArray(expression.conditions) || !expression.conditions.length || expression.conditions.length > 100) return false;
      const checks = expression.conditions.map(item => evaluate(item, graph, runtime, depth + 1));
      return expression.type === 'all' ? checks.every(Boolean) : checks.some(Boolean);
    }
    if (expression.type === 'not') return evaluate(expression.condition, graph, runtime, depth + 1) === false;
    if (!['compare', undefined].includes(expression.type)) return false;
    const condition = compare(expression), variable = variableFor(condition, graph);
    if (!variable) return false;
    const current = runtime.variables?.[variable.id] ?? variable.initialValue;
    const expected = variable.type === 'number' ? Number(condition.value) : variable.type === 'boolean' ? condition.value === true || condition.value === 'true' : variable.type === 'array' ? condition.value : String(condition.value ?? '');
    const equal = variable.type === 'array' ? Array.isArray(expected) && JSON.stringify(current) === JSON.stringify(expected) : current === expected;
    switch (condition.operator || 'equals') {
      case 'notEquals': return !equal;
      case 'greaterThan': return typeof current === 'number' && current > expected;
      case 'lessThan': return typeof current === 'number' && current < expected;
      case 'truthy': return current === true || typeof current === 'number' && current !== 0 || typeof current === 'string' && current.length > 0 || Array.isArray(current) && current.length > 0;
      default: return equal;
    }
  }
  function conditions(choice) { return groupFor(choice)?.conditions || []; }
  function visit(expression, callback) {
    if (!expression || typeof expression !== 'object') return;
    if (expression.type === 'all' || expression.type === 'any') (expression.conditions || []).forEach(item => visit(item, callback));
    else if (expression.type === 'not') visit(expression.condition, callback);
    else callback(expression);
  }
  function references(choice, variableId) {
    let found = false;
    visit(choice?.conditionGroup || choice?.condition, condition => { if (condition.variableId === variableId) found = true; });
    return found;
  }
  function removeVariable(choice, variableId) {
    const filter = expression => {
      if (!expression || typeof expression !== 'object') return expression;
      if (expression.type === 'all' || expression.type === 'any') { const conditions = (expression.conditions || []).map(filter).filter(Boolean); return conditions.length ? {...expression,conditions} : null; }
      if (expression.type === 'not') { const condition = filter(expression.condition); return condition ? {...expression,condition} : null; }
      return expression.variableId === variableId ? null : expression;
    };
    if (choice.conditionGroup) {
      const cleaned = filter(choice.conditionGroup);
      if (!cleaned || (['all','any'].includes(cleaned.type) && !cleaned.conditions?.length)) delete choice.conditionGroup; else choice.conditionGroup = cleaned;
    }
    if (choice.condition?.variableId === variableId) delete choice.condition;
  }
  function fields(choice, graph) {
    const variables = graph.variables || [], nodeId = graph.nodes.find(node => node.choices?.some(item => item.id === choice.id))?.id || '', root = groupFor(choice) || {type:'all',conditions:[]}, choiceId = esc(choice.id);
    const groupEditor = (group, path, depth = 0, negated = false) => {
      const pathText = path.join('.'), displayPath = path.map(index=>index+1).join('.') || 'root', children = group.conditions || [];
      return `<fieldset class="scenario-condition-group"><legend><label><span class="form-label">${path.length ? `Nested group ${displayPath}` : 'Condition match'}</span><select aria-label="Condition group logic ${displayPath}" data-scenario-condition-group data-condition-path="${pathText}" data-choice-id="${choiceId}"><option value="all" ${group.type === 'all' ? 'selected' : ''}>All conditions match</option><option value="any" ${group.type === 'any' ? 'selected' : ''}>Any condition matches</option></select>${path.length?`<span><input type="checkbox" aria-label="Negate group ${displayPath}" data-scenario-condition-not data-condition-path="${pathText}" data-choice-id="${choiceId}" ${negated?'checked':''}> Negate group</span>`:''}</label></legend>${children.map((child,index) => expressionEditor(child,[...path,index],depth+1)).join('')}${!children.length ? '<p class="muted-desc">Always available</p>' : ''}<div class="inline wrap">${btn('Add comparison',`addScenarioCondition:${nodeId}:${choice.id}:${pathText}`,'ghost smallbtn',!variables.length||countExpressions(root)>=100)}${btn('Add nested group',`addScenarioGroup:${nodeId}:${choice.id}:${pathText}`,'ghost smallbtn',!variables.length||depth>=7||countExpressions(root)>=99)}${path.length ? btn(`Remove group ${displayPath}`,`removeScenarioGroup:${nodeId}:${choice.id}:${pathText}`,'ghost smallbtn') : ''}</div></fieldset>`;
    };
    const expressionEditor = (expression,path,depth) => {
      if (expression?.type === 'all' || expression?.type === 'any') return groupEditor(expression,path,depth);
      if (expression?.type === 'not' && ['all','any'].includes(expression.condition?.type)) return groupEditor(expression.condition,path,depth,true);
      const negated = expression?.type === 'not', leaf = negated ? expression.condition : expression, variable = variableFor(leaf,graph), operators = variable?.type === 'number' ? ['equals','notEquals','greaterThan','lessThan'] : ['equals','notEquals','truthy'], pathText = path.join('.'), displayPath = path.map(index=>index+1).join('.');
      const valueControl = !variable ? '' : variable.type === 'boolean' ? `<select data-scenario-condition-value data-condition-path="${pathText}" data-choice-id="${choiceId}"><option value="true" ${String(leaf.value ?? 'true') === 'true' ? 'selected' : ''}>True</option><option value="false" ${String(leaf.value ?? 'true') === 'false' ? 'selected' : ''}>False</option></select>` : ['enum','selection'].includes(variable.type) ? `<select data-scenario-condition-value data-condition-path="${pathText}" data-choice-id="${choiceId}">${variable.options.map(value => `<option value="${esc(value)}" ${String(leaf.value ?? variable.initialValue) === value ? 'selected' : ''}>${esc(value)}</option>`).join('')}</select>` : variable.type === 'array' ? `<textarea data-scenario-condition-value data-condition-path="${pathText}" data-choice-id="${choiceId}" aria-label="Condition list as JSON" rows="2">${esc(JSON.stringify(leaf.value ?? variable.initialValue ?? []))}</textarea>` : `<input data-scenario-condition-value data-condition-path="${pathText}" data-choice-id="${choiceId}" aria-label="Condition value" value="${esc(String(leaf.value ?? variable.initialValue ?? ''))}" ${variable.type === 'number' ? 'type="number" step="any"' : ''}>`;
      return `<div class="scenario-condition-row"><span class="labelcaps">Condition ${displayPath}</span><select aria-label="Variable for condition ${displayPath}" data-scenario-condition-variable data-condition-path="${pathText}" data-node-id="${esc(nodeId)}" data-choice-id="${choiceId}"><option value="">Choose a variable</option>${variables.map(item => `<option value="${esc(item.id)}" ${leaf?.variableId === item.id ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}</select>${variable ? `<select aria-label="Comparison for condition ${displayPath}" data-scenario-condition-operator data-condition-path="${pathText}" data-choice-id="${choiceId}">${operators.map(op => `<option value="${op}" ${(leaf.operator || 'equals') === op ? 'selected' : ''}>${({equals:'is',notEquals:'is not',greaterThan:'is greater than',lessThan:'is less than',truthy:'is true'})[op]}</option>`).join('')}</select>${valueControl}` : ''}<label class="scenario-condition-negate"><input type="checkbox" data-scenario-condition-not data-condition-path="${pathText}" data-choice-id="${choiceId}" ${negated ? 'checked' : ''}> Negate</label>${btn(`Remove condition ${displayPath}`,`removeScenarioCondition:${nodeId}:${choice.id}:${pathText}`,'ghost smallbtn')}</div>`;
    };
    return `<fieldset class="scenario-rule-fields"><legend>Show this choice when</legend>${groupEditor(root,[],0)}</fieldset>`;
  }
    function countExpressions(expression) {
    if (!expression || typeof expression !== 'object') return 0;
    if (expression.type === 'all' || expression.type === 'any') return 1+(expression.conditions||[]).reduce((total,item)=>total+countExpressions(item),0);
    if (expression.type === 'not') return 1+countExpressions(expression.condition);
    return 1;
  }
  function ensureGroup(choice) {
    if (!choice.conditionGroup) {
      const conditions = choice.condition?.variableId ? [{type:'compare', ...choice.condition}] : [];
      choice.conditionGroup = {type:'all', conditions};
      delete choice.condition;
    }
    return choice.conditionGroup;
  }
  function pathParts(path) { return path === '' || path == null ? [] : String(path).split('.').map(Number); }
  function expressionAt(root,path) { let expression=root; for (const index of path) { if (!['all','any'].includes(expression?.type)) return null; expression=expression.conditions?.[index]; } return expression; }
  function add(choice, graph, path = '', nested = false) {
    const root=ensureGroup(choice),parts=pathParts(path),target=expressionAt(root,parts),variable=(graph.variables||[])[0];
    if (!target || !['all','any'].includes(target.type) || countExpressions(root)+(nested?2:1)>100 || !variable || nested&&parts.length>=7) return false;
    const leaf={type:'compare',variableId:variable.id,operator:'equals',value:variable.initialValue};
    target.conditions ||= [];
    target.conditions.push(nested?{type:'all',conditions:[leaf]}:leaf);
    return true;
  }
  function remove(choice, path = '') {
    const root=ensureGroup(choice),parts=pathParts(path);
    if (!parts.length) { delete choice.conditionGroup; delete choice.condition; return; }
    const index=parts.pop(),parent=expressionAt(root,parts);
    if (!['all','any'].includes(parent?.type)||!Number.isInteger(index)||index<0||index>=parent.conditions.length)return;
    parent.conditions.splice(index,1);
    while(parts.length){const group=expressionAt(root,parts);if(group?.conditions?.length)break;const emptyIndex=parts.pop(),ancestor=expressionAt(root,parts);if(!['all','any'].includes(ancestor?.type))break;ancestor.conditions.splice(emptyIndex,1)}
    if (!root.conditions.length) delete choice.conditionGroup;
  }
  function update(choice, graph, path, field, value) {
    const group = ensureGroup(choice), parts=pathParts(path), expression=expressionAt(group,parts), negated = expression?.type === 'not';
    let condition = negated ? expression.condition : expression;
    if (!condition) return false;
    if (field === 'variable') {
      const variable = variableFor({variableId:value}, graph);
      if (!variable) { remove(choice, path); return true; }
      condition = {type:'compare',variableId:variable.id,operator:'equals',value:variable.initialValue};
      const parent=parts.length?expressionAt(group,parts.slice(0,-1)):null;
      if(parent)parent.conditions[parts.at(-1)]=negated?{type:'not',condition}:condition;
      return true;
    }
    if (field === 'operator') { condition.operator = value; return true; }
    const variable = variableFor(condition, graph);
    if (!variable) return false;
    if (field === 'value' && variable.type === 'array') {
      try { const parsed = JSON.parse(value); if (!Array.isArray(parsed) || parsed.length > 100 || !parsed.every(item => typeof item === 'string' && item.length <= 10000 || typeof item === 'boolean' || typeof item === 'number' && Number.isFinite(item))) throw Error(); condition.value = parsed; }
      catch { return false; }
    } else condition.value = variable.type === 'number' ? Number(value) : variable.type === 'boolean' ? value === 'true' : value;
    return true;
  }
  function setNegated(choice, path, value) {
    const group=ensureGroup(choice),parts=pathParts(path),expression=expressionAt(group,parts),parent=parts.length?expressionAt(group,parts.slice(0,-1)):null,index=parts.at(-1);
    if (!expression) return;
    if (!parent||!Number.isInteger(index))return;
    if (value && expression.type !== 'not') parent.conditions[index] = {type:'not',condition:expression};
    else if (!value && expression.type === 'not') parent.conditions[index] = expression.condition;
  }
  function setGroupType(choice,path,value) {
    const root=ensureGroup(choice),group=expressionAt(root,pathParts(path));
    if (['all','any'].includes(group?.type)&&['all','any'].includes(value)) group.type=value;
  }
  function summary(expression, graph, nested = false) {
    if (!expression) return '';
    if (expression.type === 'all' || expression.type === 'any') {
      const text = (expression.type === 'all' ? 'All of: ' : 'Any of: ') + (expression.conditions || []).map(item => summary(item, graph, true)).join(expression.type === 'all' ? ' and ' : ' or ');
      return nested ? `(${text})` : text;
    }
    if (expression.type === 'not') return `Not (${summary(expression.condition, graph)})`;
    const variable = variableFor(expression, graph), operator = ({equals:'is',notEquals:'is not',greaterThan:'is greater than',lessThan:'is less than',truthy:'is true'})[expression.operator || 'equals'];
    return variable ? `${variable.name} ${operator}${expression.operator === 'truthy' ? '' : ` ${Array.isArray(expression.value) ? JSON.stringify(expression.value) : String(expression.value)}`}` : '';
  }
  return {evaluate, conditions, fields, ensureGroup, add, remove, update, setNegated, setGroupType, summary, groupFor, visit, references, removeVariable};
})();

globalThis.AvelithScenarioRules=globalThis.LessonGlyphScenarioRules;
