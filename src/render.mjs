// Builds a meta-prompt from the learner's answers.
// Pure function, no I/O, so the same code runs in the browser wizard and in the test renderer.

const bullets = (items, indent = '  ') => items.map((s) => `${indent}- ${s}`).join('\n');

function methodShortlist(methods, parts) {
  return methods
    .map((m, i) => {
      const steps = m.stages.map((s, n) => `      ${n + 1}. ${s}`).join('\n');
      return `  ${i + 1}. **${m.name}**. ${parts.fitsWhen}: ${m.fitsWhen}.\n     ${parts.steps}:\n${steps}\n     ${parts.result}: ${m.artefact}.`;
    })
    .join('\n');
}

function toolCategories(tools, parts) {
  return tools.categories
    .map((c) => `- **${c.name}**: ${c.bestFor} (${parts.examples}: ${c.examples.join(', ')})`)
    .join('\n');
}

/**
 * @param {object} content  { template, paths, tools, parts } for one language
 * @param {object} answers  { path, goal, have, wanted, method }  (method: '' = let the AI choose)
 */
export function renderPrompt(content, answers) {
  const { template, paths, tools, parts } = content;
  const path = paths[answers.path];
  if (!path) throw new Error(`Unknown path: ${answers.path}`);

  const values = {
    role: path.role,
    language: parts.language,
    goal: (answers.goal || '').trim() || parts.notSure,
    have: (answers.have || '').trim() || parts.notSure,
    wanted: (answers.wanted || '').trim() || parts.notSure,
    methodPreference: answers.method?.trim() || parts.noMethod,
    diagnosticQuestions: bullets(path.diagnosticQuestions),
    methodShortlist: methodShortlist(path.methods, parts),
    outputs: bullets(path.outputs, ''),
    repeatable: parts.repeatable[path.repeatable],
    signsToMove: bullets(tools.signsToMove, ''),
    toolCategories: toolCategories(tools, parts),
    toolsChecked: tools.checked,
  };

  const out = template.replace(/\{\{(\w+)\}\}/g, (whole, key) => {
    if (!(key in values)) throw new Error(`Template placeholder has no value: ${key}`);
    return values[key];
  });
  return out;
}
