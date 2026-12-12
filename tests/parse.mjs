#!/usr/bin/env node
// Unit checks for parseUpdate: the bridge from an AI's Stage 6 block back into Método.
import { parseUpdate } from '../src/render.mjs';
let fails = 0;
const eq = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) { fails++; console.log('FAIL', name, JSON.stringify(got)); } };
const want = { goal: 'Sell sourdough to 20 neighbours a week', have: 'Oven, 200, two mornings', wanted: 'A first-month plan', method: 'Lean Canvas with Lean Startup' };
eq('plain', parseUpdate('METODO\ngoal: Sell sourdough to 20 neighbours a week\nhave: Oven, 200, two mornings\nwanted: A first-month plan\nmethod: Lean Canvas with Lean Startup'), want);
eq('fenced with chat around it', parseUpdate('Here you go:\n\n```\nMETODO\ngoal: Sell sourdough to 20 neighbours a week\nhave: Oven, 200, two mornings\nwanted: A first-month plan\nmethod: Lean Canvas with Lean Startup\n```\nPaste it into Método.\ngoal: ignored'), want);
eq('bold labels and bullets', parseUpdate('**METODO**\n- **goal:** Sell sourdough to 20 neighbours a week\n- **have:** Oven, 200, two mornings\n- **wanted:** A first-month plan\n- **method:** Lean Canvas with Lean Startup'), want);
eq('Spanish values, method none', parseUpdate('METODO\ngoal: Vender pan\nhave: Un horno\nwanted: Un plan\nmethod: none'), { goal: 'Vender pan', have: 'Un horno', wanted: 'Un plan', method: '' });
eq('no block', parseUpdate('goal: something'), null);
eq('no goal', parseUpdate('METODO\nhave: x'), null);
eq('not text', parseUpdate(undefined), null);
console.log(fails ? `${fails} parse check(s) failed` : 'Parse checks passed');
process.exit(fails ? 1 : 0);
