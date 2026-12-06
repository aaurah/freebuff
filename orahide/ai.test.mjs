import test from 'node:test';import assert from 'node:assert/strict';import {localChat} from './ai.mjs';
test('local model request uses fixed loopback endpoint',async()=>{const result=await localChat({prompt:'Explain',source:'let x=1',model:'qwen2.5-coder:3b'},async(url,options)=>{assert.equal(url,'http://127.0.0.1:11434/api/chat');assert.equal(JSON.parse(options.body).stream,false);return {ok:true,json:async()=>({message:{content:'answer'}})}});assert.equal(result,'answer')});
test('invalid input rejected',async()=>{await assert.rejects(localChat({prompt:'',source:'',model:'x'}),/Invalid/)});
test('provider failure surfaced',async()=>{await assert.rejects(localChat({prompt:'x',source:'',model:'x'},async()=>({ok:false})),/failed/)});
