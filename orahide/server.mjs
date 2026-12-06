import http from 'node:http';
import {readFile} from 'node:fs/promises';
const page = await readFile(new URL('./index.html', import.meta.url));
const server = http.createServer((req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src 'self' blob:; base-uri 'none'; form-action 'none'");
  if(req.method !== 'GET'){res.writeHead(405);return res.end();}
  if(req.url === '/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({ok:true,service:'orahide'}));}
  if(req.url !== '/'){res.writeHead(404);return res.end();}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page);
});
server.listen(Number(process.env.PORT || 4173),'127.0.0.1',()=>console.log('OrahIDE listening locally'));
