export async function localChat({prompt,source,model},fetcher=fetch){
 if(typeof prompt!=='string'||!prompt.trim()||prompt.length>8000||typeof source!=='string'||source.length>64000||typeof model!=='string'||!/^[\w.:-]{1,100}$/.test(model)) throw new Error('Invalid AI request');
 const response=await fetcher('http://127.0.0.1:11434/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model,stream:false,messages:[{role:'system',content:'You are a coding assistant. Suggest changes as text; do not claim to execute them.'},{role:'user',content:JSON.stringify({prompt,source})}]}),signal:AbortSignal.timeout(120000)});
 if(!response.ok)throw new Error('Local model request failed');
 const data=await response.json();if(typeof data.message?.content!=='string')throw new Error('Invalid model response');return data.message.content;
}
