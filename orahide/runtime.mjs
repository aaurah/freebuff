import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {randomUUID} from 'node:crypto';
import {withWorkspace,validPath} from './workspace.mjs';
const exec=promisify(execFile);
const images={javascript:'node:22-alpine',python:'python:3.12-alpine',shell:'alpine:3.21'};
export function commandArgs(language,entry,command){if(!Object.hasOwn(images,language))throw Error('Unsupported runtime');if(language==='shell'){if(typeof command!=='string'||!command.trim()||command.length>4000)throw Error('Invalid command');return ['sh','-c',command]}if(!validPath(entry))throw Error('Invalid entry');return [language==='python'?'python':'node','/project/'+entry]}
let busy=false;
export async function runProject({files,language,entry,command}){if(process.env.ORAHIDE_ENABLE_DOCKER!=='1')throw Error('Docker execution disabled');const args=commandArgs(language,entry,command);if(busy)throw Error('Runner busy');busy=true;try{return await withWorkspace(files,async root=>{const name='orahide-'+randomUUID();try{const result=await exec('docker',['run','--rm','--name',name,'--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--pids-limit=64','--memory=256m','--memory-swap=256m','--cpus=0.5','--user=65534:65534','--tmpfs','/tmp:rw,noexec,nosuid,size=32m','--mount','type=bind,source='+root+',target=/project,readonly','-w','/project',images[language],...args],{timeout:15000,maxBuffer:65536});return {exitCode:0,stdout:result.stdout,stderr:result.stderr}}catch(e){return {exitCode:typeof e.code==='number'?e.code:null,stdout:e.stdout||'',stderr:e.stderr||'Execution failed or timed out'}}finally{await exec('docker',['rm','-f',name],{timeout:5000}).catch(()=>{})}})}finally{busy=false}}
