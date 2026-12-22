/* Latina Viva: chapters XVI–XVII, second sections. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const boat=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-110 0 H110 L80 36 H-80Z" fill="#7a4a2a"/><path d="M-110 0 H110" stroke="#4e2d18" stroke-width="5"/><path d="M0 0 V-150" stroke="#4e2d18" stroke-width="6"/><path d="M4 -146 Q80 -90 6 -24Z" fill="#f4ead9" stroke="#c9b9a0"/><path d="M-96 2 L-130 40" stroke="#4e2d18" stroke-width="5"/></g>`;
const SVG16b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sunrise over a calm sea: the sun rises in the east, the sail is full, Titus steers at the stern and Gaius looks at the small waves; fish fill the boat">${sky('s16','#f4a66a','#fde7c9')}<circle cx="660" cy="200" r="60" fill="#ffd66b"/><rect y="200" width="800" height="140" fill="#4c95c0"/>${[0,1,2,3,4,5].map(i=>`<path d="M${40+i*130} ${250+(i%2)*30} q20 -8 40 0" stroke="#d7ecf7" stroke-width="3" fill="none"/>`).join('')}
${boat(330,230)}${fig(250,128,.78,'#8a6a4a','#c98f68','#2b2018')}${fig(370,150,.62,'#7d8c5a','#d39d76','#7a3b1e')}${[300,318,336,354].map((x,i)=>`<ellipse cx="${x}" cy="${224-(i%2)*4}" rx="10" ry="4" fill="#b7c4cc"/>`).join('')}</svg>`;
const SVG17b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A test at school: each pupil writes on a wax tablet; the teacher scolds Aulus, who yawns, while Claudia holds up a full tablet">${sky('s17','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="60" y="60" width="220" height="130" fill="#3d4a3a" stroke="#6e4127" stroke-width="8"/><text x="80" y="110" fill="#f4f1e8" font-family="Georgia,serif" font-size="26">VII + VIII = ?</text><text x="80" y="160" fill="#f4f1e8" font-family="Georgia,serif" font-size="26">C + CC = ?</text>
${fig(340,110,1,'#8a6a4a','#c98f68','#9a9a9a')}<path d="M370 160 L420 140" stroke="#c98f68" stroke-width="6"/>
${fig(460,180,.68,'#e0a32a','#d39d76','#3b2a20')}<ellipse cx="460" cy="182" rx="8" ry="6" fill="#3b2a20"/>${fig(570,180,.68,'#c0392b','#e0b48e','#3b2a20')}<rect x="590" y="190" width="40" height="30" fill="#c9a46d" stroke="#8c5a36"/><path d="M596 200 h28 M596 208 h28 M596 214 h20" stroke="#5a3d1e"/>${fig(680,180,.68,'#7d8c5a','#e0b48e','#3b2a20')}<rect x="664" y="238" width="36" height="22" fill="#c9a46d" stroke="#8c5a36"/></svg>`;

Object.assign(M.lex,{
cesso:['cessāre','dēsinere','to stop, cease'],
fio:['fīō, fierī','nōn esse sed incipere esse','to become, be made'],
tranquillus:['tranquillus, -a, -um','sine ventō et flūctibus','calm'],
serenus:['serēnus, -a, -um','sine nūbibus','clear, fair'],
oriens:['oriēns, -entis m.','ubi sōl surgit','east'],
occidens:['occidēns, -entis m.','ubi sōl cadit','west'],
puppis:['puppis, -is f.','pars nāvis posterior','stern'],
gubernator:['gubernātor, -ōris m.','quī nāvem regit','helmsman'],
fluctus:['flūctus, -ūs m.','unda maris','wave'],
intueor:['intuērī','oculōs in rem vertere','to look at'],
laetor:['laetārī','laetus esse','to rejoice'],
saevus:['saevus, -a, -um','ferus, terribilis','fierce, savage'],
semper:['semper','omnī tempore','always'],
velum:['vēlum, -ī n.','in nāve; ventus id implet','sail'],
simul:['simul','eōdem tempore','at the same time'],
vix:['vix','nōn facile','hardly'],
tot:['tot','tam multī','so many'],
iterum:['iterum','rūrsus, alterum','again'],
doctus:['doctus, -a, -um','quī multa scit','learned'],
indoctus:['indoctus, -a, -um','nōn doctus','unlearned'],
prudens:['prūdēns, -entis','quī bene cōgitat','sensible, wise'],
certus:['certus, -a, -um','quod nōn dubium est','certain'],
reprehendo:['reprehendere','dīcere eum male facere','to blame, scold'],
oportet:['oportet','necesse est','it is right, one ought'],
quisque:['quisque, quidque','omnis (singulī)','each'],
numquam:['numquam','nūllō tempore','never'],
quamquam:['quamquam','etsī','although'],
scribo:['scrībere','litterās in tabulā facere','to write'],
disco:['discere','scientiam accipere','to learn'],
quindecim:['quīndecim','XV','fifteen'],
olfacio:['olfacere','nāsō sentīre','to smell']});

Object.assign(M.rw,{
c16:{parts:[{keep:1},{title:'Post tempestātem',svg:SVG16b,
sents:[
['Postrīdiē|postridie| Titus|titus|nom et|et|conj Gāius|gaius|nom iterum|iterum| in|in| mare|mare|acc,neut3 nāvigant|navigo|v3p .','The next day Titus and Gaius sail out to sea again.'],
['Ventō|ventus|abl,ablabs cessante|cesso|abl,ablabs,ptcpres , mare|mare|nom,neut3 tranquillum|tranquillus|adj fit|fio|v3s ; caelum|caelum|nom serēnum|serenus|adj est|sum|esse .','With the wind dying down, the sea becomes calm; the sky is clear.'],
['Sōl|sol|nom,decl3 ab|ab|prepabl oriente|oriens|abl,prepabl,decl3 surgit|surgo|v3s ; vēlum|velum|nom ventō|ventus|ablmeans levī|levis|adj,decl3 plēnum|plenus|adj est|sum|esse .','The sun rises in the east; the sail is full with a light wind.'],
['Titus|titus|nom in|in|inabl puppī|puppis|inabl,decl3 sedet|sedeo|v3s : ipse|ipse|nom gubernātor|gubernator|nom,decl3 est|sum|esse .','Titus sits at the stern: he himself is the helmsman.'],
['Gāius|gaius|nom flūctūs|fluctus|accpl,decl4 intuētur|intueor|dep et|et|conj laetātur|laetor|dep : « Hodiē|hodie| mare|mare|nom,neut3 nōn|non|conj saevum|saevus|adj est|sum|esse ! »','Gaius looks at the waves and is glad: "Today the sea is not fierce!"'],
['Titus|titus|nom : « Mare|mare|nom,neut3 nōn|non|conj semper|semper| tranquillum|tranquillus|adj est|sum|esse , fīlī|filius|voc . Nauta|nauta|nom semper|semper| caelum|caelum|acc intuērī|intueor|inf,dep dēbet|debeo|v3s . »','Titus: "The sea is not always calm, son. A sailor must always watch the sky."'],
['Patre|pater|abl,ablabs,decl3 rēte|rete|acc,neut3 iaciente|iacio|abl,ablabs,ptcpres , Gāius|gaius|nom piscēs|piscis|accpl,decl3 numerat|numero|v3s .','While his father casts the net, Gaius counts the fish.'],
['Vix|vix| eōs|is|accpl,isea numerāre|numero|inf potest|possum|poss : tot|tot| piscēs|piscis|nompl,decl3 sunt|sum|esse !','He can hardly count them: there are so many fish!'],
['Mox|mox| nāvis|navis|nom,decl3 piscibus|piscis|ablpl,ablmeans,decl3 plēna|plenus|adj fit|fio|v3s .','Soon the boat becomes full of fish.'],
['Ventō|ventus|abl,ablabs ab|ab|prepabl occidente|occidens|abl,prepabl,decl3 flante|flo|abl,ablabs,ptcpres , nāvis|navis|nom,decl3 ad|ad|adacc portum|portus|acc,adacc,decl4 redit|redeo|v3s .','With the wind blowing from the west, the boat returns to the harbour.'],
['Aurēlia|aurelia|nom in|in|inabl lītore|litus|inabl,neut3 stāns|sto|nom,ptcpres virum|vir|acc et|et|conj fīlium|filius|acc exspectat|exspecto|v3s ; nāvem|navis|acc,decl3 vidēns|video|nom,ptcpres laetātur|laetor|dep .','Aurelia, standing on the shore, waits for her husband and son; seeing the boat, she rejoices.'],
['Gāius|gaius|nom : « Māter|mater|voc,decl3 , hodiē|hodie| nōn|non|conj timeō|timeo|v1s ! Ego|ego|nom,pers quoque|quoque| nauta|nauta|nom fīō|fio|v1s ! »','Gaius: "Mother, today I am not afraid! I am becoming a sailor too!"'],
['Ferōx|ferox|nom piscēs|piscis|accpl,decl3 olfacit|olfacio|v3s et|et|conj ad|ad|adacc nāvem|navis|acc,adacc,decl3 currit|curro|v3s : ille|ille|nom,hic quoque|quoque| laetātur|laetor|dep !','Ferox smells the fish and runs to the boat: he is glad too!']],
comp:[
['Quāle est mare hodiē?',['Tranquillum.','Saevum.','Nigrum.'],'v:tranquillus'],
['Unde sōl surgit?',['Ab oriente.','Ab occidente.','Ē marī.'],'v:oriens'],
['Quis est gubernātor?',['Titus.','Gāius.','Sextus.'],'v:gubernator'],
['Quid Gāius facit, patre rēte iaciente?',['Piscēs numerat.','Dormit.','Vēlum tenet.'],'g:ablabs g:ptcpres'],
['Quid Gāius fierī vult?',['Nauta.','Mīles.','Medicus.'],'v:fio']],
form:[
['Ventō ___, mare tranquillum fit.',['cessante','cessāns','cessantem'],'g:ablabs g:ptcpres','With the wind dying down, the sea becomes calm.'],
['Gāius flūctūs ___.',['intuētur','intuērī','intuentur'],'g:dep','Gaius looks at the waves.'],
['Patre rēte ___, Gāius piscēs numerat.',['iaciente','iaciēns','iacit'],'g:ablabs','While his father casts the net, Gaius counts the fish.'],
['Nāvis piscibus plēna ___.',['fit','fīunt','fierī'],'v:fio','The boat becomes full of fish.']],
prod:[
['Estne mare semper tranquillum?',[['non','semper']],'Mare nōn semper tranquillum est.','v:semper','Is the sea always calm?'],
['Quid Aurēlia facit, nāvem vidēns?',[['laetatur']],'Nāvem vidēns laetātur.','g:dep g:ptcpres','What does Aurelia do when she sees the boat?']]}]},

c17:{parts:[{keep:1},{title:'Discipulus piger',svg:SVG17b,
sents:[
['Hodiē|hodie| discipulī|discipulus|nompl ā|ab|agent magistrō|magister|abl,agent interrogantur|interrogo|pass3 .','Today the pupils are questioned by the teacher.'],
['Magister|magister|nom : « Quisque|quisque|nom discipulus|discipulus|nom in|in|inabl tabulā|tabula|inabl scrībere|scribo|inf dēbet|debeo|v3s . »','The teacher: "Each pupil must write on his tablet."'],
['Claudia|claudia|nom prūdēns|prudens|adj,decl3 est|sum|esse : semper|semper| bene|bene| respondet|respondeo|v3s .','Claudia is sensible: she always answers well.'],
['Aulus|aulus|nom autem|autem| piger|piger|adj est|sum|esse : numquam|numquam| in|in|inabl casā|casa|inabl discit|disco|v3s .','Aulus, however, is lazy: he never studies at home.'],
['Magister|magister|nom : « Aule|aulus|voc , quot|quot| sunt|sum|esse septem|septem|num et|et|conj octō|octo|num ? » Aulus|aulus|nom : « Novem|novem|num ? »','The teacher: "Aulus, how many are seven and eight?" Aulus: "Nine?"'],
['Magister|magister|nom Aulum|aulus|acc reprehendit|reprehendo|v3s : « Indoctus|indoctus|adj es|sum|v2s , Aule|aulus|voc ! Nōn|non|conj bene|bene| respondēs|respondeo|v2s . »','The teacher scolds Aulus: "You are ignorant, Aulus! You do not answer well."'],
['Aulus|aulus|nom : « Cūr|cur| semper|semper| ego|ego|nom,pers ā|ab|agent tē|tu|abl,agent,pers reprehendor|reprehendo|pass12 ? »','Aulus: "Why am I always scolded by you?"'],
['Magister|magister|nom : « Tū|tu|nom,pers reprehenderis|reprehendo|pass12 , quia|quia| numquam|numquam| discis|disco|v2s . »','The teacher: "You are scolded because you never study."'],
['« Quamquam|quamquam| piger|piger|adj es|sum|v2s , stultus|stultus|adj nōn|non|conj es|sum|v2s : oportet|oportet| tē|tu|acc,pers,indst discere|disco|inf,indst . »','"Although you are lazy, you are not stupid: you ought to study."'],
['Post|post| lūdum|ludus|acc Gāius|gaius|nom Aulō|aulus|dat dīcit|dico|v3s : « Certum|certus|adj,neut3 est|sum|esse : sī|si| discis|disco|v2s , laudāris|laudo|pass12 . »','After school Gaius says to Aulus: "It is certain: if you study, you are praised."'],
['Postrīdiē|postridie| Aulus|aulus|nom iterum|iterum| interrogātur|interrogo|pass3 : « Septem|septem|num et|et|conj octō|octo|num sunt|sum|esse quīndecim|quindecim|num ! »','The next day Aulus is questioned again: "Seven and eight are fifteen!"'],
['Magister|magister|nom : « Bene|bene| ! Nunc|nunc| laudāris|laudo|pass12 , Aule|aulus|voc . » Aulus|aulus|nom : « Laudor|laudo|pass12 ! Facile|facilis|adj,neut3 est|sum|esse ! »','The teacher: "Good! Now you are praised, Aulus." Aulus: "I am praised! It\'s easy!"'],
['Discipulī|discipulus|nompl clāmant|clamo|v3p : « Hodiē|hodie| nōs|nos|nom,pers omnēs|omnis|adj,nompl,decl3 laudāmur|laudo|pass12 ! »','The pupils shout: "Today we are all praised!"']],
comp:[
['Quālis est Claudia?',['Prūdēns.','Pigra.','Indocta.'],'v:prudens'],
['Cūr Aulus reprehenditur?',['Numquam discit.','Sērō venit.','Tabulam nōn habet.'],'v:reprehendo v:numquam'],
['Quot sunt septem et octō?',['Quīndecim.','Novem.','Duodecim.'],'v:quindecim'],
['Quid Gāius Aulō dīcit?',['Sī discis, laudāris.','Piger es.','Nōn oportet discere.'],'g:pass12 v:si'],
['Quid fit postrīdiē?',['Aulus bene respondet et laudātur.','Aulus iterum reprehenditur.','Magister dormit.'],'g:pass12']],
form:[
['Cūr semper ā tē ___?',['reprehendor','reprehenderis','reprehenditur'],'g:pass12','Why am I always scolded by you?'],
['Tū ___, quia numquam discis.',['reprehenderis','reprehendor','reprehendimur'],'g:pass12','You are scolded because you never study.'],
['Sī discis, ___.',['laudāris','laudor','laudātur'],'g:pass12','If you study, you are praised.'],
['Hodiē nōs omnēs ___!',['laudāmur','laudāminī','laudantur'],'g:pass12','Today we are all praised!']],
prod:[
['Laudārisne ā magistrō? (Respondē ut Aulus.)',[['laudor']],'Laudor!','g:pass12','Are you praised by the teacher? (Answer as Aulus.)'],
['Quid oportet Aulum facere?',[['discere']],'Oportet Aulum discere.','v:oportet g:inf','What ought Aulus to do?']]}]}
});
})();
