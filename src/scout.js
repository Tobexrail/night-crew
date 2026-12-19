// Scout: deterministic first. SonarQube Cloud API if SONAR_TOKEN set, else local checks.
import fs from 'node:fs';
export async function scout(root='.'){
 const issues=[];
 if(process.env.SONAR_TOKEN&&process.env.SONAR_PROJECT){
  const u=`https://sonarcloud.io/api/issues/search?componentKeys=${encodeURIComponent(process.env.SONAR_PROJECT)}&resolved=false&ps=100`;
  const r=await fetch(u,{headers:{Authorization:'Basic '+Buffer.from(process.env.SONAR_TOKEN+':').toString('base64')}});
  if(r.ok){const j=await r.json();for(const i of j.issues||[])issues.push({id:i.key,source:'sonarqube',severity:i.severity,rule:i.rule,message:i.message,file:(i.component||'').split(':').pop(),line:i.line});}
 }
 // Local drift checks (real, useful, no LLM)
 try{const pkg=JSON.parse(fs.readFileSync(root+'/package.json','utf8'));const readme=fs.readFileSync(root+'/README.md','utf8');
  for(const s of Object.keys(pkg.scripts||{})) if(!readme.includes('npm run '+s)&&s!=='test') issues.push({id:'docs-'+s,source:'docs-drift',severity:'MINOR',message:`README missing npm run ${s}`,file:'README.md'});
  const lines=readme.split('\n').map(x=>x.trim()).filter(x=>x.startsWith('- `npm run'));
  if(new Set(lines).size!==lines.length) issues.push({id:'hygiene-readme-duplicate',source:'repo-hygiene',severity:'MINOR',message:'README has duplicate npm run lines',file:'README.md'});
 }catch{/* package/README unreadable: no drift issues */}
 try{const sp=fs.readFileSync(root+'/sonar-project.properties','utf8');
  if(sp.includes('sonar.projectKey=tobexrail_night-crew')) issues.push({id:'hygiene-sonar-key',source:'repo-hygiene',severity:'MAJOR',message:'sonar.projectKey case must be Tobexrail_night-crew',file:'sonar-project.properties'});
 }catch{}
 try{if(fs.existsSync(root+'/.gitignore')&&!fs.existsSync(root+'/runs/.gitkeep')) issues.push({id:'hygiene-runs-gitkeep',source:'repo-hygiene',severity:'INFO',message:'runs/.gitkeep missing (log dir not preserved)',file:'runs/.gitkeep'});
 }catch{}
 return issues;}
