const rank={BLOCKER:0,CRITICAL:1,MAJOR:2,MINOR:3,INFO:4};
export function plan(issues,doneIds=new Set()){return issues.filter(i=>!doneIds.has(i.id)).sort((a,b)=>(rank[a.severity]??5)-(rank[b.severity]??5)).map(i=>({...i,risk:i.source==='docs-drift'?'low':(i.severity==='BLOCKER'?'high':'medium'),action:i.source==='docs-drift'?'auto-fix-docs':'tirion-fix'}));}
