import {mkdtemp,mkdir,writeFile,rm,chmod} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,dirname} from 'node:path';
export function validPath(p){return typeof p==='string'&&p.length<=240&&p.split('/').every(x=>/^[a-zA-Z0-9_.-]+$/.test(x)&&x!=='.'&&x!=='..'&&!x.startsWith('.'))}
export function validateFiles(files){if(!files||typeof files!=='object'||Array.isArray(files))throw Error('Invalid files');const entries=Object.entries(files);if(entries.length>100||entries.some(([p,v])=>!validPath(p)||typeof v!=='string')||entries.reduce((n,[p,v])=>n+Buffer.byteLength(v),0)>500000)throw Error('Invalid project or size limit');return entries}
export async function withWorkspace(files,fn){const entries=validateFiles(files);const root=await mkdtemp(join(tmpdir(),'orahide-'));try{await chmod(root,0o755);for(const [p,v] of entries){const dest=join(root,p);await mkdir(dirname(dest),{recursive:true});await writeFile(dest,v,{flag:'wx'})}return await fn(root)}finally{await rm(root,{recursive:true,force:true})}}
