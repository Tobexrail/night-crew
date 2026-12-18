import fs from 'node:fs';
import path from 'node:path';
export class State{constructor(file='state.json'){this.file=file;this.data=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{queue:[],done:[],reverted:[],needsHuman:[],cycle:0,startedAt:new Date().toISOString()};}
save(){const tmp=this.file+'.tmp';fs.mkdirSync(path.dirname(path.resolve(this.file)),{recursive:true});fs.writeFileSync(tmp,JSON.stringify(this.data,null,2));fs.renameSync(tmp,this.file);}}
