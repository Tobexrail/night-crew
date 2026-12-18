import test from 'node:test';import assert from 'node:assert';import {plan} from '../src/planner.js';import {State} from '../src/state.js';import fs from 'node:fs';
test('planner ranks blocker first, skips done',()=>{const q=plan([{id:'a',severity:'MINOR',source:'x'},{id:'b',severity:'BLOCKER',source:'x'}],new Set(['a']));assert.equal(q[0].id,'b');});
test('state checkpoints atomically',()=>{const s=new State('/tmp/nc-state-test.json');s.data.cycle=3;s.save();assert.equal(JSON.parse(fs.readFileSync('/tmp/nc-state-test.json')).cycle,3);});

import {scout} from '../src/scout.js';
import {fix} from '../src/fixer.js';
import {report} from '../src/reporter.js';
import os from 'node:os'; import path from 'node:path';
test('scout finds docs drift and fixer repairs it', async () => {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'nc-'));
  fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify({scripts:{once:'x',report:'y'}}));
  fs.writeFileSync(path.join(dir,'README.md'),'# x\nnpm run once\n');
  const issues=await scout(dir);
  assert.equal(issues.length,1); assert.equal(issues[0].id,'docs-report');
  const res=await fix({id:'docs-report',action:'auto-fix-docs'},dir);
  assert.equal(res.ok,true);
  assert.match(fs.readFileSync(path.join(dir,'README.md'),'utf8'),/npm run report/);
  assert.equal((await scout(dir)).length,0);
});
test('reporter writes honest morning report', () => {
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'nc-'));
  const out=path.join(dir,'MORNING-REPORT.md');
  const md=report({data:{startedAt:'2026-12-18',cycle:1,done:[{id:'a',message:'fixed',via:'tirion',gate:'sonarqube:OK'}],reverted:[],needsHuman:[]}},out);
  assert.match(md,/Done \(1\)/); assert.match(fs.readFileSync(out,'utf8'),/gate sonarqube:OK/);
});
