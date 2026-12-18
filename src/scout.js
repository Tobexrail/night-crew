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
 }catch{/* package/README unreadable: no drift issues */}
 return issues;}
