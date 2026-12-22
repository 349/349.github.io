/* Latina Viva, web edition: the speech model runs here, in a worker, so the page stays responsive while it listens. */
let pipe=null,dev='wasm';
self.onmessage=async e=>{const m=e.data;
 try{
  if(m.type==='load'){
   if(!pipe){const T=await import(m.base+'transformers.min.js');
    T.env.allowLocalModels=false;T.env.allowRemoteModels=true;T.env.useBrowserCache=true;
    T.env.remoteHost=m.models;T.env.remotePathTemplate='{model}/';
    T.env.backends.onnx.wasm.wasmPaths=m.base;
    T.env.backends.onnx.wasm.numThreads=self.crossOriginIsolated?Math.max(1,Math.min(4,(navigator.hardwareConcurrency||2)-1)):1;
    let gpu=false;try{gpu=!!(navigator.gpu&&await navigator.gpu.requestAdapter())}catch(_){}
    dev=gpu?'webgpu':'wasm';const files={};
    const cb=p=>{if(!p)return;if(p.file&&p.total)files[p.file]=[p.loaded||0,p.total];const v=Object.values(files);self.postMessage({type:'progress',status:p.status,loaded:v.reduce((a,b)=>a+b[0],0),total:v.reduce((a,b)=>a+b[1],0)})};
    const make=d=>T.pipeline('automatic-speech-recognition',m.model,{device:d,dtype:m.dtype,progress_callback:cb});
    try{pipe=await make(dev)}catch(err){if(dev!=='webgpu')throw err;dev='wasm';pipe=await make('wasm')}}
   self.postMessage({type:'ready',id:m.id,device:dev,threads:self.crossOriginIsolated})}
  else if(m.type==='run'){const out=await pipe(m.audio,{language:'latin',task:'transcribe',chunk_length_s:30});self.postMessage({type:'text',id:m.id,text:String(out&&out.text||'').trim()})}
 }catch(err){self.postMessage({type:'error',id:m.id,error:String(err&&err.message||err)})}};
