import {localChat} from './ai.mjs';
import {validateFiles} from './workspace.mjs';
export async function buildProject({prompt,model,files},chat=localChat){validateFiles(files);const answer=await chat({model,prompt:'Return only a JSON object mapping relative filenames to complete text contents. Generate a complete project for this request. No markdown fences. Request: '+prompt,source:JSON.stringify(files)});const generated=JSON.parse(answer);validateFiles(generated);if(!Object.keys(generated).length)throw Error('Empty project');return generated}
