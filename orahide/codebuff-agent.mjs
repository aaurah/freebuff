// Explicit local CLI invocation only; never exposed as a browser shell.
import {CodebuffClient} from '@codebuff/sdk';
import {realpath} from 'node:fs/promises';
const [directory,...words]=process.argv.slice(2);
if(!directory||!words.length||!process.env.CODEBUFF_API_KEY)throw new Error('Usage: CODEBUFF_API_KEY=... node codebuff-agent.mjs /path/to/disposable-project prompt');
const cwd=await realpath(directory);
const client=new CodebuffClient({apiKey:process.env.CODEBUFF_API_KEY,cwd});
const result=await client.run({agent:'base',prompt:words.join(' '),agentDirs:[],maxAgentSteps:10});
console.log(JSON.stringify(result.output,null,2));
if(result.output.type==='error')process.exitCode=1;
