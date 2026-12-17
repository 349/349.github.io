/* Latina Viva: Plūs legē, the extensive-reading branch: short original stories, each written with only the words and grammar
   of the chapters up to its cap0. Story files (pl1.js, pl2.js …, loaded after this one) call LV_PLUS([...parts]) with parts in the
   usual branch shape {title,cap0,svg,sents:[[Latin tokens "form|lemma|tags", English]],comp,form,prod}. The branch appears once it has a story. */
(function(){const M=window.LV_MORE;if(!M)return;M.br=M.br||[];
window.LV_PLUS=function(parts){let b=M.br.find(x=>x.k==='pluslege');if(!b){b={k:'pluslege',n:'Plūs legē',parts:[]};M.br.push(b)}
 b.parts.push(...parts);b.parts.sort((a,c)=>(a.cap0||0)-(c.cap0||0))}})();
