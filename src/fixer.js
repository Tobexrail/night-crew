import {execFile} from 'node:child_process';import {promisify} from 'node:util';import fs from 'node:fs';
const run=promisify(execFile);
// Fixer hands every code fix to Tirion headless. Docs drift is deterministic.
export async function fix(item,root='.'){
 if(item.action==='auto-fix-docs'){const p=root+'/README.md';let t=fs.readFileSync(p,'utf8');const cmd=item.id.replace('docs-','');if(!t.includes('npm run '+cmd))fs.appendFileSync(p,`\n- \`npm run ${cmd}\`\n`);return{ok:true,via:'deterministic',detail:'README updated'};}
 const prompt=`Fix this SonarQube issue only, minimal change, run tests: ${item.rule||''} ${item.message} in ${item.file}:${item.line||''}`;
 try{const {stdout}=await run(process.env.TIRION_BIN||'tirion',['--prompt',prompt],{cwd:root,timeout:900000,maxBuffer:1e7});return{ok:true,via:'tirion',detail:stdout.slice(-500)};}
 catch(e){return{ok:false,via:'tirion',detail:String(e.message||e).slice(0,500)};}}
