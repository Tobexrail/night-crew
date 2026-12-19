#!/usr/bin/env node
import fs from 'node:fs';import {State} from './state.js';import {scout} from './scout.js';import {plan} from './planner.js';import {fix} from './fixer.js';import {verify} from './verifier.js';import {report} from './reporter.js';
const log=m=>{const line=`${new Date().toISOString()} ${m}`;console.log(line);fs.mkdirSync('runs',{recursive:true});fs.appendFileSync(process.env.LOG_FILE||'runs/night-crew.log',line+'\n');};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
export async function cycle(state){
 state.data.cycle++;log(`cycle ${state.data.cycle} Scout scanning`);
 const issues=await scout('.');const queue=plan(issues,new Set(state.data.done.map(x=>x.id))).slice(0,Number(process.env.MAX_PER_CYCLE||1));
 log(`Planner queued ${queue.length} item(s)`);
 for(const item of queue){log(`Fixer ${item.id} via ${item.action}`);const before=fs.existsSync('README.md')?fs.readFileSync('README.md','utf8'):'';
  const res=await fix(item,'.');const ver=res.ok?await verify('.'):{ok:false,gate:'fix-failed',detail:res.detail};
  if(res.ok&&ver.ok){state.data.done.push({...item,...res,gate:ver.gate,at:new Date().toISOString()});log(`Verifier PASS ${item.id} gate=${ver.gate}`);}
  else{if(item.action==='auto-fix-docs')fs.writeFileSync('README.md',before);state.data.reverted.push({...item,detail:ver.detail||res.detail,at:new Date().toISOString()});log(`Verifier REVERT ${item.id}`);}
  state.save(); // checkpoint after every item = pull-the-plug resume
 }
 report(state,process.env.REPORT_FILE||'MORNING-REPORT.md');state.save();return queue.length;}
const cmd=process.argv[2]||'once';const state=new State(process.env.STATE_FILE||'state.json');
if(cmd==='once'){await cycle(state);}
else if(cmd==='report'){console.log(report(state));}
else if(cmd==='pull-plug'){log('pull-the-plug: state checkpointed, resume with npm start');state.save();}
else if(cmd==='run'){const hours=Number(process.env.HOURS||6),every=Number(process.env.CYCLE_MINUTES||25)*60000,end=Date.now()+hours*3600000;log(`Night Crew unattended run ${hours}h, cycle every ${every/60000}m pid=${process.pid}`);
 fs.mkdirSync('runs',{recursive:true});fs.writeFileSync('runs/run-manifest.json',JSON.stringify({pid:process.pid,startedAt:new Date().toISOString(),endsAt:new Date(end).toISOString(),hours,cycleMinutes:every/60000,log:'runs/night-crew.log',checkpoint:'state.json'},null,2));while(Date.now()<end){await cycle(state);log('heartbeat checkpoint saved');await sleep(Math.min(every,Math.max(0,end-Date.now())));}log('run complete');report(state);}
