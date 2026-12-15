// Builds a meta-prompt from the learner's answers.
// Pure function, no I/O, so the same code runs in the browser wizard and in the test renderer.

const bullets = (items, indent = '  ') => items.map((s) => `${indent}- ${s}`).join('\n');

function methodShortlist(methods, parts) {
  return methods
    .map((m, i) => {
      const steps = m.stages.map((s, n) => `      ${n + 1}. ${s}`).join('\n');
      const deeper = m.digDeeper?.length ? `\n     ${parts.digDeeper}: ${m.digDeeper.join('; ')}.` : '';
      return `  ${i + 1}. **${m.name}**. ${parts.fitsWhen}: ${m.fitsWhen}.\n     ${parts.steps}:\n${steps}\n     ${parts.result}: ${m.artefact}.${deeper}`;
    })
    .join('\n');
}

// Tap answers about the project (e.g. digital/physical, idea/selling), as facts for the AI.
function profileSection(path, profile, parts) {
  const lines = (path.profile || []).map((q) => {
    const opt = q.options.find((o) => o.value === profile?.[q.id]);
    return opt ? `- ${q.short}: ${opt.label} (${opt.text})` : null;
  }).filter(Boolean);
  return lines.length ? `\n# ${parts.profileHeading}\n${lines.join('\n')}\n` : '';
}

// Customer and user testing (and segmentation) for this path, sharpened by the tap answers.
function testingSection(path, profile, parts) {
  const lines = [...(path.testing || [])];
  for (const q of path.profile || []) {
    const opt = q.options.find((o) => o.value === profile?.[q.id]);
    if (opt?.testing) lines.push(opt.testing);
  }
  return lines.length ? `## ${parts.testingHeading}\n${lines.map((x) => `- ${x}`).join('\n')}\n` : '';
}

// Strict rules for sensitive information, added by tap answers that carry them (problem path).
function guardSection(path, profile, parts) {
  const lines = [];
  for (const q of path.profile || []) {
    const opt = q.options.find((o) => o.value === profile?.[q.id]);
    if (opt?.guard) lines.push(...opt.guard);
  }
  return lines.length ? `# ${parts.guardHeading}\n${lines.map((x) => `- ${x}`).join('\n')}\n\n` : '';
}

/** The method Metodo suggests for these tap answers (first matching rule), or null. */
export function suggestMethod(path, profile) {
  for (const rule of path?.suggest || []) {
    const ok = Object.entries(rule.when).every(([k, vals]) => vals.includes(profile?.[k]));
    if (ok) return path.methods.find((m) => m.id === rule.method) || null;
  }
  return null;
}

function toolCategories(tools, parts) {
  return tools.categories
    .map((c) => `- **${c.name}**: ${c.bestFor} (${parts.examples}: ${c.examples.join(', ')})`)
    .join('\n');
}

/**
 * @param {object} content  { template, paths, tools, parts } for one language
 * @param {object} answers  { path, goal, have, wanted, method, profile }  (method: '' = let the AI choose)
 */
export function renderPrompt(content, answers) {
  const { template, paths, tools, parts } = content;
  const path = paths[answers.path];
  if (!path) throw new Error(`Unknown path: ${answers.path}`);

  const values = {
    role: path.role,
    language: parts.language,
    goal: (answers.goal || '').trim() || parts.notSure,
    profile: profileSection(path, answers.profile, parts),
    testing: testingSection(path, answers.profile, parts),
    guard: guardSection(path, answers.profile, parts),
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

/**
 * Reads the "METODO" update block an AI writes at the end of the chat (Stage 6) and returns
 * { goal, have, wanted, method }, or null if the text has no usable block.
 * Tolerant of code fences, bold markers, bullets and extra text around the block.
 */
export function parseUpdate(text) {
  if (typeof text !== 'string') return null;
  const start = text.search(/^\W*METODO\W*$/m);
  if (start < 0) return null;
  const out = {};
  for (const line of text.slice(start).split('\n').slice(1)) {
    const m = line.replace(/^[\s>*\-`]+/, '').match(/^\**(goal|have|wanted|method)\**\s*:\s*(.*)$/i);
    if (m) {
      const key = m[1].toLowerCase();
      if (!(key in out)) out[key] = m[2].replace(/^[*\s]+|[*`]+$/g, '').trim();
    } else if (Object.keys(out).length && /^\s*```/.test(line)) break;
  }
  if (!out.goal) return null;
  if (/^(none|n\/a|-|…|\.\.\.)$/i.test(out.method || '')) out.method = '';
  return { goal: out.goal, have: out.have || '', wanted: out.wanted || '', method: out.method || '' };
}
