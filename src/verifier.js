import {execFile} from 'node:child_process';import {promisify} from 'node:util';const run=promisify(execFile);
export async function verify(root='.'){
 try{await run('npm',['test'],{cwd:root,timeout:300000});}catch(e){return{ok:false,gate:'tests',detail:String(e.stdout||e.message).slice(-500)};}
 if(process.env.SONAR_TOKEN&&process.env.SONAR_PROJECT){const u=`https://sonarcloud.io/api/qualitygates/project_status?projectKey=${encodeURIComponent(process.env.SONAR_PROJECT)}`;const r=await fetch(u,{headers:{Authorization:'Basic '+Buffer.from(process.env.SONAR_TOKEN+':').toString('base64')}});if(r.ok){const j=await r.json();const s=j.projectStatus?.status;return{ok:s==='OK',gate:'sonarqube:'+s};}}
 return{ok:true,gate:'tests (SonarQube not configured)'};}
