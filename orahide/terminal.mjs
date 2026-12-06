import {spawn,execFile} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {WebSocketServer} from 'ws';
export function attachTerminal(server){
const wss=new WebSocketServer({noServer:true,maxPayload:8192});let busy=false;
server.on('upgrade',(req,socket,head)=>{if(req.url!=='/terminal'||!/^127\\.0\\.0\\.1:\\d+$/.test(req.headers.host||'')||req.headers.origin!=='http://'+req.headers.host||process.env.ORAHIDE_ENABLE_DOCKER!=='1'||busy){socket.destroy();return}busy=true;wss.handleUpgrade(req,socket,head,ws=>wss.emit('connection',ws))});
wss.on('connection',ws=>{const name='orahide-terminal-'+randomUUID();const child=spawn('docker',['run','--rm','-i','-t','--name',name,'--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--pids-limit=64','--memory=128m','--memory-swap=128m','--cpus=0.5','--user=65534:65534','--tmpfs','/tmp:rw,noexec,nosuid,size=16m','alpine:3.21','sh'],{stdio:['pipe','pipe','pipe']});let ended=false;const finish=()=>{if(ended)return;ended=true;clearTimeout(timer);child.kill();execFile('docker',['rm','-f',name],{timeout:5000},()=>{busy=false});ws.close()};const timer=setTimeout(finish,120000);const send=data=>{if(ws.readyState===1&&ws.bufferedAmount<65536)ws.send(data.toString());else finish()};child.stdout.on('data',send);child.stderr.on('data',send);child.on('error',finish);child.on('close',finish);child.stdin.on('error',finish);ws.on('message',data=>{if(!child.stdin.write(data))finish()});ws.on('close',finish);ws.on('error',finish)});
}
