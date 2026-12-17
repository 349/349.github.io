/* Latina Viva: pronunciation check (vowel length, syllables, stress) from a recording, with no speech model.
   It finds syllable peaks (vowel nuclei) in the sound, measures how long each vowel is held, and compares that with the
   long and short vowels the macrons call for. window.LV_PRON = {analyze, nuclei, score, record}. Runs in the browser and in node. */
(function(root){
'use strict';
const HOP=0.010,WIN=0.025;
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
 for(let len=2;len<=n;len<<=1){const a=-2*Math.PI/len,wr=Math.cos(a),wi=Math.sin(a);for(let i=0;i<n;i+=len){let cr=1,ci=0;for(let k=0;k<len/2;k++){const p=i+k,q=p+len/2,tr=re[q]*cr-im[q]*ci,ti=re[q]*ci+im[q]*cr;re[q]=re[p]-tr;im[q]=im[p]-ti;re[p]+=tr;im[p]+=ti;const nr=cr*wr-ci*wi;ci=cr*wi+ci*wr;cr=nr}}}}
// Frame features: band energy (vowel formant region), total energy, voicing strength and pitch.
function analyze(x,sr,o){o=o||{};const H=o.hop||HOP;const hop=Math.round(H*sr),win=Math.round(WIN*sr);let N=1;while(N<win)N<<=1;const hann=new Float32Array(win);for(let i=0;i<win;i++)hann[i]=.5-.5*Math.cos(2*Math.PI*i/(win-1));
 const b0=Math.floor((o.lo||300)*N/sr),b1=Math.ceil(2500*N/sr),l1=Math.floor(350*N/sr),h0=Math.floor(3500*N/sr),h1=Math.min(N/2-1,Math.floor(7500*N/sr)),lagMin=Math.floor(sr/400),lagMax=Math.ceil(sr/70);const F=[];const re=new Float64Array(N),im=new Float64Array(N);
 // remove DC
 let m=0;for(let i=0;i<x.length;i++)m+=x[i];m/=x.length||1;
 for(let s=0;s+win<=x.length;s+=hop){re.fill(0);im.fill(0);let tot=0;for(let i=0;i<win;i++){const v=(x[s+i]-m);re[i]=v*hann[i];tot+=v*v}
  fft(re,im);let band=0,low=0;for(let k=b0;k<=b1;k++)band+=re[k]*re[k]+im[k]*im[k];for(let k=1;k<=l1;k++)low+=re[k]*re[k]+im[k]*im[k];let hi=0;for(let k=h0;k<=h1;k++)hi+=re[k]*re[k]+im[k]*im[k];
  // normalised autocorrelation for voicing
  let best=0,bl=0;const e0=tot||1e-12;for(let L=lagMin;L<=lagMax&&L<win;L++){let c=0,e1=0,e2=0;for(let i=0;i+L<win;i++){const a=x[s+i]-m,b=x[s+i+L]-m;c+=a*b;e1+=a*a;e2+=b*b}const r=c/Math.sqrt(e1*e2||1e-12);if(r>best){best=r;bl=L}}
  F.push({t:s/sr,h:H,db:10*Math.log10(band/N+1e-12),lr:10*Math.log10((band+1e-12)/(low+1e-12)),hf:10*Math.log10((hi+1e-12)/(band+1e-12)),tdb:10*Math.log10(e0/win+1e-12),v:best,f0:bl?sr/bl:0})}
 return F}
// Syllable nuclei: peaks of the band energy in voiced frames, split where the energy dips by at least DIP dB.
function nuclei(F,o){o=o||{};const DIP=o.dip??2,REL=o.rel??25,EXT=o.ext??6,VOI=o.voice??.45;if(!F.length)return[];
 const H=F[0].h||HOP,RAD=o.rad??Math.max(1,Math.round(.02/H)),LR=o.lr??99;const sm=F.map((f,i)=>{let s=0,n=0;for(let k=Math.max(0,i-RAD);k<=Math.min(F.length-1,i+RAD);k++){s+=F[k].db;n++}return s/n});
 const top=Math.max(...sm),floor=top-REL;const voiced=i=>F[i].v>=VOI&&sm[i]>floor;
 const lrs=F.filter((f,i)=>voiced(i)).map(f=>f.lr).sort((p,q)=>p-q),lrTop=lrs.length?lrs[Math.floor(lrs.length*.9)]:0,PLR=o.plr??99;
 const pk=[];for(let i=1;i<F.length-1;i++)if(voiced(i)&&sm[i]>=sm[i-1]&&sm[i]>sm[i+1]&&F[i].lr>=lrTop-PLR)pk.push(i);
 // keep peaks separated by a dip of DIP dB from the previous kept peak
 const keep=[];for(const p of pk){if(!keep.length){keep.push(p);continue}const q=keep[keep.length-1];let lo=Infinity,gap=false;for(let k=q;k<=p;k++){lo=Math.min(lo,sm[k]);if(!voiced(k))gap=true}
  if(gap||Math.min(sm[q],sm[p])-lo>=DIP)keep.push(p);else if(sm[p]>sm[q])keep[keep.length-1]=p}
 const out=[];keep.forEach((p,j)=>{const lim=sm[p]-EXT,lrl=F[p].lr-LR;const vw=k=>F[k].lr>=lrl;const prev=j?keep[j-1]:-1,next=j<keep.length-1?keep[j+1]:F.length;
  let a=p,b=p;while(a-1>prev&&voiced(a-1)&&vw(a-1)&&sm[a-1]>=lim&&!(j&&a-1<=valley(prev,p)))a--;while(b+1<next&&voiced(b+1)&&vw(b+1)&&sm[b+1]>=lim&&!(j<keep.length-1&&b+1>=valley(p,next)))b++;
  let f0=0,n=0;for(let k=a;k<=b;k++)if(F[k].f0){f0+=F[k].f0;n++}
  out.push({a:F[a].t,b:F[b].t+H,dur:(b-a+1)*H,db:sm[p],f0:n?f0/n:0,i:p})});
 function valley(p,q){let lo=Infinity,at=p;for(let k=p;k<=q;k++)if(sm[k]<lo){lo=sm[k];at=k}return at}
 return out}

// Text-guided alignment: the expected sounds come from the macronised text, so instead of guessing where syllables are,
// the frames are split into exactly those sounds (a left-to-right Viterbi path with hand-set scores per sound class).
// Classes: V vowel, N nasal, L liquid, G glide (consonantal i/u/v), S stop, F fricative, H h, P optional pause between words.
const VOW='aeiouyāēīōūȳ',LONGV='āēīōūȳ';
function phones(text,nucs){const out=[];const ws=String(text).normalize('NFC').toLowerCase().replace(/[^a-zāēīōūȳ ]/g,' ').split(/\s+/).filter(Boolean);
 ws.forEach((w0,wi)=>{const w=w0.replace(/j/g,'i');if(wi)out.push({c:'P',w:wi});const nu=nucs(w);let i=0,syl=0;
  const cons=seg=>{for(let k=0;k<seg.length;k++){const ch=seg[k],nx=seg[k+1];if(ch==='h'){out.push({c:'H',w:wi});continue}
   if((ch==='p'||ch==='t'||ch==='c')&&nx==='h'){out.push({c:'S',w:wi});k++;continue}
   if(ch===nx&&'ptcdgbk'.includes(ch)){out.push({c:'S',w:wi,gem:1});k++;continue}
   if('ptcdgbkq'.includes(ch)){out.push({c:'S',w:wi});continue}
   if(ch==='x'){out.push({c:'S',w:wi},{c:'F',w:wi});continue}if(ch==='z'){out.push({c:'S',w:wi},{c:'F',w:wi});continue}
   if('sf'.includes(ch)){out.push({c:'F',w:wi,gem:ch===nx?1:0});if(ch===nx)k++;continue}
   if('mn'.includes(ch)){out.push({c:'N',w:wi,gem:ch===nx?1:0});if(ch===nx)k++;continue}
   if('lr'.includes(ch)){out.push({c:'L',w:wi,gem:ch===nx?1:0});if(ch===nx)k++;continue}
   if('iuvy'.includes(ch)){out.push({c:'G',w:wi});continue}}};
  nu.forEach(([ni,nl,lg])=>{cons(w.slice(i,ni));out.push({c:'V',w:wi,syl:syl++,long:!!lg,diph:nl===2});i=ni+nl});cons(w.slice(i))});
 return out}
// Per-frame feature vector, normalised per recording so that loudness and voice do not matter:
// [band energy, total energy, band/low ratio, high/band ratio, voicing, energy change, silence]
function feats(F){const T=F.length;const td=F.map(f=>f.tdb),top=Math.max(...td),fl=top-45;const sp=F.map(f=>f.tdb>fl);
 const zs=k=>{const a=F.filter((f,i)=>sp[i]).map(f=>f[k]);const m=a.reduce((p,q)=>p+q,0)/(a.length||1),sd=Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/(a.length||1))||1;return F.map((f,i)=>sp[i]?(f[k]-m)/sd:(k==='db'||k==='tdb'?Math.max(-4,(f[k]-m)/sd):0))};
 const d=zs('db'),t=zs('tdb'),l=zs('lr'),h=zs('hf');return F.map((f,i)=>[d[i],t[i],l[i],h[i],sp[i]?f.v:0,i?d[i]-d[i-1]:0,sp[i]?0:1])}
function align(F,ph,o){o=o||{};const T=F.length,H=F[0]?F[0].h||HOP:HOP;if(!T||!ph.length)return null;
 const M=o.model||MODEL;const X=feats(F);
 const gl={};for(const c in M){const [mu,vr]=M[c];gl[c]=x=>{let s=0;for(let j=0;j<mu.length;j++){const e=x[j]-mu[j];s-=e*e/(2*vr[j])+.5*Math.log(vr[j])}return s}};
 const em=(t,c)=>gl[c]?gl[c](X[t]):-50;
 // expand each sound into its minimum number of frames
 const MIN={V:Math.round(.03/H),N:Math.round(.02/H),L:Math.round(.015/H),G:Math.round(.015/H),S:Math.round(.02/H),F:Math.round(.03/H),H:1,P:1};
 const st=[];ph.forEach((p,k)=>{const n=Math.max(1,MIN[p.c]);for(let j=0;j<n;j++)st.push({k,c:p.c,first:j===0,last:j===n-1,opt:p.c==='P'||p.c==='H'})});
 const K=st.length,NEG=-1e18;let D=new Float64Array(K).fill(NEG);const back=[];const E=(t,s)=>em(t,st[s].c);
 // start: first state, or after optional leading states
 D[0]=E(0,0);for(let s=1;s<K&&st[s-1].opt&&st[s-1].last;s++)if(st[s].first)D[s]=E(0,s);
 for(let t=1;t<T;t++){const N2=new Float64Array(K).fill(NEG),B=new Int32Array(K);for(let s=0;s<K;s++){let best=NEG,bs=-1;
   if(st[s].last&&D[s]>best){best=D[s];bs=s} // stay (only on the last sub-state)
   if(s>0&&D[s-1]>best){best=D[s-1];bs=s-1}
   // skip an optional sound (pause or h) entirely
   if(st[s].first&&s>0){let q=s-1;while(q>=0&&st[q].opt){const f=q-(MIN[st[q].c]||1);if(f>=0&&D[f]>best&&st[f].last){best=D[f];bs=f}q=f;if(q<0||!st[q].opt||!st[q].last)break}}
   if(bs>=0){N2[s]=best+E(t,s);B[s]=bs}}back.push(B);D=N2}
 let s=K-1;if(D[s]===NEG)return null;const seg=new Int32Array(T);for(let t=T-1;t>=0;t--){seg[t]=st[s].k;if(t>0)s=back[t-1][s]}
 const res=ph.map(p=>({...p,a:-1,b:-1,dur:0}));for(let t=0;t<T;t++){const r=res[seg[t]];if(r.a<0)r.a=t;r.b=t;r.dur+=H}
 res.forEach(r=>{if(r.a>=0){r.a*=H;r.b=(r.b+1)*H}});return res}

// Refine each aligned vowel with the energy contour: from the loudest frame near the aligned vowel, extend while the frame
// is voiced and within EXT dB of that peak. The alignment decides which vowel is which; the energy decides how long it lasts.
function refine(F,al,o){o=o||{};const H=F[0].h||HOP,EXT=o.ext??6,PAD=Math.round((o.pad??.02)/H),VOI=o.voice??.4;
 const sm=F.map((f,i)=>{let s=0,n=0;for(let k=Math.max(0,i-1);k<=Math.min(F.length-1,i+1);k++){s+=F[k].db;n++}return s/n});
 const V=al.filter(p=>p.c==='V'&&p.a>=0);V.forEach((p,j)=>{const a0=Math.round(p.a/H),b0=Math.round(p.b/H)-1;
  const lo=j?Math.round((V[j-1].b/H+a0)/2):0,hi=j<V.length-1?Math.round((b0+V[j+1].a/H)/2):F.length-1;
  let pk=-1,pv=-Infinity;for(let t=Math.max(lo,a0-PAD);t<=Math.min(hi,b0+PAD);t++)if(F[t].v>=VOI&&sm[t]>pv){pv=sm[t];pk=t}
  if(pk<0){p.rdur=p.dur;return}let a=pk,b=pk;while(a-1>=lo&&F[a-1].v>=VOI&&sm[a-1]>=pv-EXT)a--;while(b+1<=hi&&F[b+1].v>=VOI&&sm[b+1]>=pv-EXT)b++;
  p.ra=a*H;p.rb=(b+1)*H;p.rdur=(b-a+1)*H;p.db=pv;let f0=0,n=0;for(let t=a;t<=b;t++)if(F[t].f0){f0+=F[t].f0;n++}p.f0=n?f0/n:0});return al}

// Align detected nuclei to the expected syllables and judge vowel length and stress.
// exp: [{w: word index, t: syllable text, long: bool (long vowel or diphthong), st: stressed, fin: last syllable of the utterance}]
function score(nu,exp,o){o=o||{};const LONG=o.long??1.3,SHORTMAX=o.short??1.75;const n=exp.length,m=nu.length;
 const base=med(nu.map(x=>x.dur))||.1;const rel=nu.map(x=>x.dur/base),want=exp.map(e=>e.long?1.5:.8);
 // edit-distance alignment with a duration term
 const D=[...Array(n+1)].map(()=>new Float64Array(m+1)),B=[...Array(n+1)].map(()=>new Int8Array(m+1));
 for(let i=1;i<=n;i++){D[i][0]=i;B[i][0]=1}for(let j=1;j<=m;j++){D[0][j]=j*.9;B[0][j]=2}
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){const c=D[i-1][j-1]+Math.min(1,Math.abs(Math.log(rel[j-1]/want[i-1]))*.35),d=D[i-1][j]+1,s=D[i][j-1]+.9;
  if(c<=d&&c<=s){D[i][j]=c;B[i][j]=0}else if(d<=s){D[i][j]=d;B[i][j]=1}else{D[i][j]=s;B[i][j]=2}}
 const map=new Array(n).fill(-1);let extra=0;for(let i=n,j=m;i>0||j>0;){const b=B[i][j];if(i>0&&j>0&&b===0){map[i-1]=j-1;i--;j--}else if(i>0&&(j===0||b===1))i--;else{extra++;j--}}
 // speaker's short-vowel tempo: median of matched short, non-final nuclei
 const sh=[],lg=[];exp.forEach((e,i)=>{if(map[i]<0||e.fin)return;(e.long?lg:sh).push(nu[map[i]].dur)});
 const ms=med(sh)||med(nu.map(x=>x.dur))*.8||.08;
 const res=exp.map((e,i)=>{const k=map[i];if(k<0)return{...e,ok:null,miss:1};const r=nu[k].dur/ms;let ok=true,why='';
  if(e.long&&r<LONG){ok=false;why='short'}else if(!e.long&&!e.fin&&r>SHORTMAX){ok=false;why='long'}return{...e,ok,why,r:+r.toFixed(2),dur:nu[k].dur,db:nu[k].db,f0:nu[k].f0}});
 // stress per word: the matched syllable with the most energy + pitch
 const words={};res.forEach((r,i)=>{(words[r.w]||(words[r.w]=[])).push(i)});const fz=z(res.filter(r=>r.f0).map(r=>r.f0));
 const stress=[];for(const w in words){const ix=words[w];if(ix.length<2)continue;const st=ix.find(i=>res[i].st);if(st==null||res[st].miss)continue;
  let best=-1,bv=-Infinity;ix.forEach(i=>{const r=res[i];if(r.miss)return;const v=r.db+(r.f0?fz(r.f0)*3:0)+(r.fin?-2:0);if(v>bv){bv=v;best=i}});stress.push({w:+w,want:st,got:best,ok:best===st})}
 const lenItems=res.filter(r=>r.ok!=null&&(r.long||!r.fin));const lenOK=lenItems.filter(r=>r.ok).length;
 return{syl:res,heard:m,expected:n,extra,missing:res.filter(r=>r.miss).length,lenOK,lenN:lenItems.length,stress,base:ms}}
function med(a){if(!a.length)return 0;const s=[...a].sort((p,q)=>p-q);const h=s.length>>1;return s.length%2?s[h]:(s[h-1]+s[h])/2}
function z(a){if(a.length<2)return()=>0;const mu=a.reduce((p,q)=>p+q,0)/a.length,sd=Math.sqrt(a.reduce((p,q)=>p+(q-mu)**2,0)/a.length)||1;return v=>(v-mu)/sd}
// Browser: record from the microphone until stop() is called; resolves {x: Float32Array mono, sr}.
async function record(){const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
 const ac=new (window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaStreamSource(st);const proc=ac.createScriptProcessor(4096,1,1);const chunks=[];
 proc.onaudioprocess=e=>chunks.push(new Float32Array(e.inputBuffer.getChannelData(0)));src.connect(proc);proc.connect(ac.destination);
 let level=0;const an=ac.createAnalyser();an.fftSize=512;src.connect(an);const buf=new Float32Array(512);
 return{sr:ac.sampleRate,level(){an.getFloatTimeDomainData(buf);let s=0;for(const v of buf)s+=v*v;level=Math.sqrt(s/buf.length);return level},
  async stop(){proc.disconnect();src.disconnect();st.getTracks().forEach(t=>t.stop());const sr=ac.sampleRate;await ac.close().catch(()=>{});let n=0;chunks.forEach(c=>n+=c.length);const x=new Float32Array(n);let o=0;chunks.forEach(c=>{x.set(c,o);o+=c.length});return{x:down(x,sr),sr:sr>=32000?sr/Math.round(sr/16000):sr}}}}
function down(x,sr){const f=sr>=32000?Math.round(sr/16000):1;if(f===1)return x;const y=new Float32Array(Math.floor(x.length/f));for(let i=0;i<y.length;i++){let s=0;for(let k=0;k<f;k++)s+=x[i*f+k];y[i]=s/f}return y}
// Trim leading and trailing silence (keeps 100 ms margins).
function trim(x,sr){const w=Math.round(sr*.02);let mx=0;const e=[];for(let s=0;s+w<=x.length;s+=w){let v=0;for(let i=0;i<w;i++)v+=x[s+i]*x[s+i];v=Math.sqrt(v/w);e.push(v);if(v>mx)mx=v}
 const th=mx*.05;let a=e.findIndex(v=>v>th),b=e.length-1-[...e].reverse().findIndex(v=>v>th);if(a<0)return x;a=Math.max(0,a-5);b=Math.min(e.length,b+6);return x.slice(a*w,b*w)}
// Sound-class models trained on labelled MBROLA Latin renders (ref/qatools/pron/train.js); features are per-recording z-scores.
const MODEL={"H":[[-0.496,-1.057,1.638,0.416,0.29,0.076,0.116],[1.933,1.459,0.952,0.144,0.023,0.111,0.102]],"V":[[0.812,0.649,-0.051,-0.36,0.873,0.03,0.002],[0.183,0.131,0.173,0.217,0.033,0.042,0.02]],"S":[[-0.929,-1.112,-0.097,0.106,0.554,-0.007,0.04],[1.125,1.268,1.483,0.675,0.086,0.144,0.038]],"N":[[0.247,0.431,-0.83,-0.576,0.952,-0.018,0.013],[0.464,0.423,0.155,0.143,0.021,0.042,0.02]],"G":[[-0.312,-0.379,-0.187,-0.834,0.723,0.017,0.184],[3.537,3.174,0.105,0.507,0.149,0.19,0.15]],"F":[[-0.722,0.191,1.049,1.807,0.402,-0.023,0.013],[0.375,0.529,1.418,0.67,0.027,0.043,0.02]],"L":[[0.476,0.289,-0.17,-0.548,0.771,-0.01,0],[0.241,0.235,0.17,0.307,0.066,0.041,0.02]],"P":[[-3.856,-3.884,0.037,0.013,0.025,-0.023,0.94],[0.35,0.223,0.088,0.02,0.02,0.05,0.056]]};
// One call for the app: recording + text -> vowels with measured length, the speaker's long/short contrast, and flags.
function check(x,sr,text,nucs,o){o=o||{};x=trim(x,sr);const F=analyze(x,sr,{hop:.005});const ph=phones(text,nucs);const al=align(F,ph,o);if(!al)return null;refine(F,al,o);
 const V=al.filter(p=>p.c==='V');if(!V.length)return null;const last=V.length-1;const sh=V.filter((p,k)=>k<last&&!p.long&&!p.diph).map(p=>p.rdur);const lg=V.filter((p,k)=>k<last&&(p.long||p.diph)).map(p=>p.rdur);
 const base=med(sh)||med(V.map(p=>p.rdur))*.8||.08;const words={};V.forEach((p,k)=>{p.r=p.rdur/base;p.fin=k===last;p.flag=(p.long&&!p.diph&&!p.fin&&p.r<(o.lmin??1.0))?'short':(!p.long&&!p.diph&&!p.fin&&p.r>(o.smax??2.0))?'long':'';(words[p.w]||(words[p.w]=[])).push(p)});
 const contrast=lg.length&&sh.length?med(lg)/med(sh):null;const voiced=F.filter(f=>f.v>.5).length*.005;return{V,words,contrast,base,secs:x.length/sr,voiced}}
const API={check,refine,feats,MODEL,analyze,nuclei,score,phones,align,record,trim,down,med};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.LV_PRON=API})(typeof window!=='undefined'?window:globalThis);
