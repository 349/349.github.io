/* Latina Viva, web edition: Latin speech recognition in the browser.
   A Latin Whisper model (Ken-Z/latin_whisper-large-v3-turbo, fine-tuned on classical Latin readings; 4-bit browser build in
   asr/models/, see its README) runs on this device through transformers.js and ONNX Runtime Web, in a worker, with WebGPU where
   the browser has it and WebAssembly otherwise. Nothing is sent to a server. The model (about 575 MB) is downloaded once, when the
   learner turns this on, and the browser keeps it, so it then works offline. The app snaps the heard words to Latin forms. */
(function(){
const KEY='lv-asr',MODEL='lat-turbo',DTYPE='q4';
const base=document.currentScript?new URL('./',document.currentScript.src).href:new URL('asr/',location.href).href;
let w=null,ready=null,dev='wasm',seq=0;const wait={};let onProg=null;
function worker(){if(w)return w;w=new Worker(base+'asrw.js',{type:'module'});
 w.onmessage=e=>{const m=e.data;if(m.type==='progress'){onProg&&onProg(m);return}const r=wait[m.id];if(!r)return;delete wait[m.id];if(m.type==='error')r[1](new Error(m.error));else r[0](m)};
 w.onerror=e=>{for(const k in wait){wait[k][1](new Error(e.message||'worker failed'));delete wait[k]}};return w}
const call=msg=>new Promise((res,rej)=>{const id=++seq;wait[id]=[res,rej];worker().postMessage({...msg,id},msg.audio?[msg.audio.buffer]:[])});
async function load(onProgress){if(onProgress)onProg=onProgress;if(ready)return ready;
 ready=call({type:'load',base,models:new URL('models/',base).href,model:MODEL,dtype:DTYPE}).then(m=>{dev=m.device;pipe=true;return true});
 try{return await ready}catch(e){ready=null;throw e}}
let pipe=null;
/* record with MediaRecorder, decode at 16 kHz mono */
function recorder(){let st=null,mr=null,chunks=[];
 return{async start(){st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true}});chunks=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};mr.start()},
  stop(){return new Promise(res=>{if(!mr){res(null);return}mr.onstop=async()=>{st.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});mr=null;
   try{const buf=await blob.arrayBuffer();const AC=window.AudioContext||window.webkitAudioContext;const ac=new AC({sampleRate:16000});const ab=await ac.decodeAudioData(buf);ac.close&&ac.close();
    let x=ab.getChannelData(0);if(ab.sampleRate!==16000){const r=ab.sampleRate/16000,n=Math.floor(x.length/r),y=new Float32Array(n);for(let i=0;i<n;i++)y[i]=x[Math.floor(i*r)];x=y}res(x)}catch(e){res(null)}};mr.stop()})}}}
async function transcribe(audio){await load();if(!audio||audio.length<1600)return'';
 const m=await call({type:'run',audio:new Float32Array(audio)});return m.text||''}
window.LV_ASR={
 supported:()=>!!(navigator.mediaDevices&&window.MediaRecorder&&(window.AudioContext||window.webkitAudioContext)&&/^https?:$/.test(location.protocol)),
 on:()=>{try{return localStorage.getItem(KEY)==='1'}catch(e){return false}},
 ready:()=>!!pipe,device:()=>dev,
 enable:async onProgress=>{await load(onProgress);try{localStorage.setItem(KEY,'1')}catch(e){}return true},
 disable:()=>{try{localStorage.removeItem(KEY)}catch(e){}},
 warm:()=>load().catch(()=>{}),
 /* the app's dictation shape: start(), stop(); text arrives through hooks.final(text), state through hooks.state(listening) */
 dict(hooks){const rec=recorder();let on=false;
  return{async start(){if(on)return;await rec.start();on=true;hooks.state&&hooks.state('listening')},
   async stop(){if(!on)return;on=false;hooks.state&&hooks.state('working');const a=await rec.stop();let t='';try{t=await transcribe(a)}catch(e){t=''}hooks.state&&hooks.state('idle');if(t)hooks.final&&hooks.final(t)}}},
 _transcribe:transcribe};
})();
