import test from 'node:test';import assert from 'node:assert/strict';import {runProject} from './runtime.mjs';
const enabled=process.env.ORAHIDE_ENABLE_DOCKER==='1';
test('Docker JavaScript execution',{skip:!enabled},async()=>{const r=await runProject({files:{'main.js':'console.log(42)'},language:'javascript',entry:'main.js'});assert.equal(r.exitCode,0,r.stderr);assert.equal(r.stdout.trim(),'42')});
test('Docker Python execution',{skip:!enabled},async()=>{const r=await runProject({files:{'main.py':'print(42)'},language:'python',entry:'main.py'});assert.equal(r.exitCode,0,r.stderr);assert.equal(r.stdout.trim(),'42')});
test('Docker non-root and read-only project',{skip:!enabled},async()=>{const r=await runProject({files:{'a.txt':'a'},language:'shell',command:'test "$(id -u)" != 0 && ! touch /project/blocked && echo isolated'});assert.equal(r.exitCode,0,r.stderr);assert.match(r.stdout,/isolated/)});
