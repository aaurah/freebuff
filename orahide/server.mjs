import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname} from 'node:path';
import {saveProject,loadProject} from './storage.mjs';
import {buildTestRepair} from './repair.mjs';
import {runProject} from './runtime.mjs';
import {buildProject} from './builder.mjs';
import {localChat} from './ai.mjs';
const root=fileURLToPath(new URL('./node_modules/monaco-editor/min/vs/',import.meta.url));
const types={'.js':'text/javascript','.css':'text/css','.ttf':'font/ttf','.json':'application/json'};
export async function createServer(){
const page=await readFile(new URL('./index.html',import.meta.url));
return http.createServer(async(req,res)=>{
res.setHeader('X-Content-Type-Options','nosniff');
res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; font-src 'self'; worker-src 'self' blob:; connect-src 'self'; frame-src 'self' blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
const json=(code,data)=>{res.writeHead(code,{'Content-Type':'application/json'});res.end(JSON.stringify(data))};
if(!/^127\.0\.0\.1:\d+$/.test(req.headers.host||''))return json(403,{error:'Invalid host'});
if(['/api/chat','/api/run','/api/build','/api/repair','/api/save','/api/load'].includes(req.url)&&req.method==='POST'){
if(req.headers.origin!=='http://'+req.headers.host||req.headers['content-type']!=='application/json')return json(403,{error:'Invalid origin'});
try{let body='';for await(const chunk of req){body+=chunk;if(body.length>1000000)return json(413,{error:'Too large'})}const input=JSON.parse(body);if(req.url==='/api/save'){await saveProject(input.files);return json(200,{ok:true})}if(req.url==='/api/load')return json(200,{files:await loadProject()});if(req.url==='/api/repair')return json(200,await buildTestRepair(input));return json(200,req.url==='/api/run'?await runProject(input):req.url==='/api/build'?{files:await buildProject(input)}:{answer:await localChat(input)})}catch{return json(502,{error:'Request failed. Check input, local model or Docker configuration.'})}}
if(req.method!=='GET'){res.writeHead(405);return res.end()}
if(req.url==='/health')return json(200,{ok:true,service:'orahide'});
if(req.url?.startsWith('/vs/')){try{const path=resolve(root,decodeURIComponent(req.url.slice(4)));if(!path.startsWith(root)||!types[extname(path)])return json(404,{});const data=await readFile(path);res.writeHead(200,{'Content-Type':types[extname(path)]});return res.end(data)}catch{return json(404,{})}}
if(req.url!=='/'){res.writeHead(404);return res.end()}
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page);
})}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){const server=await createServer();server.listen(Number(process.env.PORT||4173),'127.0.0.1',()=>console.log('OrahIDE listening locally'))}
