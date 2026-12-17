/* Latina Viva: chapter XIX (Ōlim et nunc), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const floor='<rect y="250" width="800" height="90" fill="#b98a62"/>';
const SVG19a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening in the atrium: the grandfather, white-haired, tells a story to Gaius and Claudia; a lamp burns; Ferox sleeps under the table">${sky('l19a','#3b2d3f','#6b4a52')}${floor}<rect x="420" y="214" width="260" height="14" fill="#8c5a36"/><rect x="440" y="228" width="10" height="60" fill="#6e4127"/><rect x="650" y="228" width="10" height="60" fill="#6e4127"/>
<path d="M548 206 q10 -6 20 0 l-4 8 h-12z" fill="#c9a46d"/><path d="M558 200 q4 -14 0 -22 q-6 10 0 22" fill="#ffcf5a"/>${fig(250,110,1,'#8a6a4a','#c98f68','#e8e8e8')}${fig(400,160,.66,'#7d8c5a','#e0b48e','#3b2a20')}${fig(480,160,.64,'#c0392b','#e0b48e','#3b2a20')}${dog(560,300,.6)}</svg>`;
const SVG19b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A memory: a merchant ship at the quay with a girl sitting on it; on the quay a young fisherman with a basket of fish looks at her; the wind blows a ring into the water">${sky('l19b','#a9d3ef','#e8f4fb')}<rect y="230" width="800" height="110" fill="#3f7fa8"/><rect x="0" y="210" width="300" height="30" fill="#b9a17c"/>
<path d="M380 230 h300 l-40 50 h-220z" fill="#7a4b2a"/><rect x="520" y="90" width="8" height="140" fill="#5a3a22"/><path d="M528 96 q90 40 0 110z" fill="#f4ecdc"/>${fig(470,130,.7,'#c0392b','#e0b48e','#3b2a20')}${fig(190,100,.9,'#7d8c5a','#c98f68','#2b2018')}<rect x="220" y="196" width="40" height="22" fill="#c9a46d" stroke="#8c5a36"/><circle cx="340" cy="250" r="6" fill="none" stroke="#f0c040" stroke-width="3"/><path d="M300 150 q30 -10 60 0 M300 165 q30 -10 60 0" stroke="#fff" stroke-width="3" fill="none"/></svg>`;
const SVG19c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Three boats of different sizes in a row: small, bigger, biggest; the smallest has the fastest wake">${sky('l19c','#bfe0f2','#eef7fb')}<rect y="200" width="800" height="140" fill="#3f7fa8"/>
<path d="M60 220 h90 l-15 22 h-60z" fill="#8c5a36"/><path d="M20 232 h40 M10 240 h50" stroke="#fff" stroke-width="3"/><path d="M260 214 h160 l-25 32 h-110z" fill="#7a4b2a"/><rect x="335" y="130" width="6" height="84" fill="#5a3a22"/><path d="M341 134 q50 30 0 76z" fill="#f4ecdc"/>
<path d="M500 206 h260 l-40 44 h-180z" fill="#6e4127"/><rect x="625" y="70" width="8" height="136" fill="#5a3a22"/><path d="M633 76 q80 50 0 124z" fill="#f4ecdc"/><text x="95" y="290" font-family="Georgia,serif" font-size="22" fill="#fff">minima</text><text x="300" y="290" font-family="Georgia,serif" font-size="22" fill="#fff">maior</text><text x="590" y="290" font-family="Georgia,serif" font-size="22" fill="#fff">maxima</text></svg>`;
const SVG19d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Night: Aurelia stands at the open door of the house and looks down a dark street; Marcus comes running, dirty; inside, Titus sits angry in the atrium">${sky('l19d','#141a33','#2c3558')}<rect y="250" width="800" height="90" fill="#4a4038"/><rect x="380" y="60" width="380" height="200" fill="#c9a47a"/><rect x="440" y="120" width="90" height="140" fill="#3a2a1c"/><rect x="600" y="150" width="120" height="100" fill="#e8c890" opacity=".5"/>
${fig(485,150,.82,'#8e5a9a','#e0b48e','#3b2a20')}${fig(660,170,.7,'#8a6a4a','#c98f68','#2b2018')}${fig(170,170,.62,'#5a6a7a','#e0b48e','#3b2a20')}<path d="M120 270 l-20 6 M130 280 l-24 4" stroke="#999" stroke-width="3"/><circle cx="90" cy="40" r="18" fill="#f4f1d0"/></svg>`;

Object.assign(M.gr,{
compirr:['Irregular comparison','bonus melior optimus, malus peior pessimus, magnus maior maximus, parvus minor minimus, multus plūs plūrimus.',2],
abldeg:['Ablative of degree','multō maior, paulō peior: "bigger by much", "worse by a little".',2],
domus:['domus: domī, domum, domō','at home, (to) home, from home: no preposition, like the names of towns.',2]});
M.ln=Object.assign(M.ln||{},{compirr:'Comparātiō irrēgulāris',abldeg:'Ablātīvus mēnsūrae',domus:'domī, domum, domō'});

Object.assign(M.lex,{
plagosus:['Plāgōsus, -ī m.','nōmen magistrī quī multās plāgās dat','"Whacker" (nickname)'],
discipula:['discipula, -ae f.','puella quae discit','(girl) pupil'],
advenio:['advenīre','ad locum venīre','to arrive'],
diu:['diū','longum tempus','for a long time'],
postea:['posteā','post hoc tempus','afterwards'],
olim:['ōlim','tempore praeteritō, nōn nunc','once, long ago'],
senex:['senex, senis m.','vir quī multōs annōs habet','old man'],
vita:['vīta, -ae f.','tempus quō vīvimus','life'],
litus:['lītus, -oris n.','terra ad mare','shore, beach'],
schola:['schola, -ae f.','lūdus ubi discipulī discunt','school'],
virga:['virga, -ae f.','baculum tenue','rod, stick'],
verbero:['verberāre','virgā pulsāre','to beat'],
pingo:['pingere','colōribus imāginem facere','to paint, draw'],
somnus:['somnus, -ī m.','quiēs eius quī dormit','sleep'],
excito:['excitāre','ē somnō movēre','to wake up'],
tamen:['tamen','sed, nihilōminus','yet, nevertheless'],
mercator:['mercātor, -ōris m.','vir quī rēs emit et vēndit','merchant'],
pauper:['pauper, -eris','quī nūllam pecūniam habet','poor'],
timidus:['timidus, -a, -um','quī saepe timet','shy, timid'],
audeo:['audēre','nōn timēre aliquid facere','to dare'],
desilio:['dēsilīre','deorsum salīre','to jump down'],
maritus:['marītus, -ī m.','vir cuius uxor est','husband'],
ullus:['ūllus, -a, -um','aliquī (post nōn, nec)','any'],
vicinus:['vīcīnus, -ī m.','quī prope habitat','neighbour'],
amita:['amita, -ae f.','soror patris','aunt (father\'s sister)'],
garrulus:['garrulus, -a, -um','quī multum loquitur','talkative'],
paulum:['paulum; paulō','nōn multum; paulō: parvā rē','a little; by a little'],
nondum:['nōndum','nōn adhūc','not yet'],
visito:['vīsitāre','ad aliquem venīre ut eum videat','to visit'],
clam:['clam','ita ut aliī nōn videant','secretly'],
celer:['celer, -eris, -ere','quī celeriter movētur','swift'],
longe:['longē','procul; multō','far; by far'],
cena:['cēna, -ae f.','cibus vesperī','dinner'],
ceno:['cēnāre','cēnam edere','to dine'],
nescio:['nescīre','nōn scīre','not to know'],
lana:['lāna, -ae f.','pilī ovium, ex quibus vestēs fīunt','wool'],
iacto:['iactāre','procul mittere','to throw, toss']});

M.ch.push({id:'c19',title:'Ōlim et nunc',svg:SVG19a,sents:[['Ōlim|olim| et|et|conj nunc|nunc| .','Then and now.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c19:{parts:[{title:'Ōlim avus puer erat',svg:SVG19a,
sents:[
['Mārcus|marcus|nom , frāter|frater|nom,decl3 minor|parvus|adj,comp,compirr Gāiī|gaius|gen et|et|conj Claudiae|claudia|gen , quī|qui|nom,rel anteā|antea| Rōmae|roma|loc,town apud|apud| amitam|amita|acc habitābat|habito|v3s,impf , nunc|nunc| domī|domus|loc,domus cum|cum|prepabl familiā|familia|abl,prepabl habitat|habito|v3s .','Marcus, the younger brother of Gaius and Claudia, who used to live in Rome with his aunt, now lives at home with the family.'],
['Vesperī|vesperi| familia|familia|nom in|in|inabl ātriō|atrium|inabl sedet|sedeo|v3s , et|et|conj avus|avus|nom , quī|qui|nom,rel senex|senex|nom,decl3 est|sum|esse , līberīs|liberi|dat dē|de|prepabl vītā|vita|abl,prepabl antīquā|antiquus|adj,abl nārrat|narro|v3s .','In the evening the family sits in the atrium, and Grandfather, who is an old man, tells the children about life long ago.'],
['« Ōlim|olim| ego|ego|nom,pers quoque|quoque| puer|puer|nom eram|sum|esse,impf,v1s , » inquit|inquit|v3s , « et|et|conj Ostia|ostia|nom nōn|non|conj tam|tam| magna|magnus|adj erat|sum|esse,impf quam|quam3| nunc|nunc| est|sum|esse . »','"Once I too was a boy," he says, "and Ostia was not as big as it is now."'],
['« Tum|tum| in|in|inabl hōc|hic|abl,hic oppidō|oppidum|inabl paucae|paucus|adj,nompl viae|via|nompl erant|sum|esse,impf,v3p , neque|neque|conj tot|tot| nāvēs|navis|nompl,decl3 in|in|inabl portū|portus|inabl,decl4 erant|sum|esse,impf,v3p quot|quot2| nunc|nunc| sunt|sum|esse . »','"Then there were few streets in this town, and there were not as many ships in the harbour as there are now."'],
['« Pater|pater|nom,decl3 meus|meus|adj piscātor|piscator|nom,decl3 erat|sum|esse,impf ; cotīdiē|cotidie| prīmā|primus|adj,ordn,abl hōrā|hora|abl,time ad|ad|adacc mare|mare|acc,adacc,neut3 ībat|eo|v3s,impf et|et|conj vesperī|vesperi| cum|cum|prepabl multīs|multus|adj,abl,ablpl piscibus|piscis|abl,ablpl,prepabl,decl3 domum|domus|acc,domus redībat|redeo|v3s,impf . »','"My father was a fisherman; every day at the first hour he went to the sea, and in the evening he came back home with many fish."'],
['« Māter|mater|nom,decl3 mea|meus|adj in|in|inabl casā|casa|inabl parvā|parvus|adj,abl lānam|lana|acc faciēbat|facio|v3s,impf et|et|conj cibum|cibus|acc parābat|paro|v3s,impf , dum|dum| ego|ego|nom,pers cum|cum|prepabl sorōre|soror|abl,prepabl,decl3 in|in|inabl lītore|litus|inabl,decl3,neut3 lūdēbam|ludo|v1s,impf . »','"My mother made wool and prepared food in a small cottage, while I played on the beach with my sister."'],
['« Nōs|nos|nom,pers puerī|puer|nompl nūllōs|nullus|adj,accpl nummōs|nummus|accpl habēbāmus|habeo|v1p,impf ; tamen|tamen| laetī|laetus|adj,nompl erāmus|sum|esse,impf,v1p , nam|nam| mare|mare|nom,neut3 et|et|conj sōl|sol|nom,decl3 nōbīs|nos|dat,pers semper|semper| aderant|adsum|v3p,impf . »','"We boys had no coins; yet we were happy, for the sea and the sun were always there for us."'],
['Claudia|claudia|nom avum|avus|acc interrogat|interrogo|v3s : « Erantne|sum|esse,impf,v3p,ne tum|tum| quoque|quoque| scholae|schola|nompl ? Discēbāsne|disco|v2s,impf,ne tū|tu|nom,pers litterās|littera|accpl ? »','Claudia asks Grandfather: "Were there schools then too? Did you learn your letters?"'],
['« Erant|sum|esse,impf,v3p , sed|sed|conj lūdus|ludus|nom longē|longe|adv aberat|absum|v3s,impf , et|et|conj magister|magister|nom , quī|qui|nom,rel ā|ab|agent discipulīs|discipulus|ablpl,agent Plāgōsus|plagosus| vocābātur|voco|pass3,impf , nōs|nos|acc,pers saepe|saepe| virgā|virga|abl,ablmeans verberābat|verbero|v3s,impf . »','"There were, but the school was far away, and the teacher, who was called Whacker by the pupils, often beat us with a rod."'],
['« Ego|ego|nom,pers nōn|non|conj saepe|saepe| verberābar|verbero|pass12,impf , quia|quia| dīligenter|diligenter|adv discēbam|disco|v1s,impf ; frāter|frater|nom,decl3 autem|autem| meus|meus|adj , quī|qui|nom,rel piger|piger|adj erat|sum|esse,impf , cotīdiē|cotidie| verberābātur|verbero|pass3,impf . »','"I was not often beaten, because I learned carefully; but my brother, who was lazy, was beaten every day."'],
['Gāius|gaius|nom rīdet|rideo|v3s : « Num|num2| tū|tu|nom,pers quoque|quoque| piger|piger|adj erās|sum|esse,impf,v2s ? » Avus|avus|nom : « Nōn|non|conj eram|sum|esse,impf,v1s ! Sed|sed|conj frāter|frater|nom,decl3 meus|meus|adj , dum|dum| magister|magister|nom nōn|non|conj spectābat|specto|v3s,impf , in|in|inabl tabulā|tabula|inabl equōs|equus|accpl pingēbat|pingo|v3s,impf . »','Gaius laughs: "You weren\'t lazy too, were you?" Grandfather: "I was not! But my brother, while the teacher was not watching, used to draw horses on his tablet."'],
['« Magister|magister|nom eum|is|acc,isea saepe|saepe| interrogābat|interrogo|v3s,impf : ‹ Quid|quis|quis facis|facio|v2s , puer|puer|voc ? › et|et|conj ille|ille|nom,hic semper|semper| respondēbat|respondeo|v3s,impf : ‹ Litterās|littera|accpl scrībō|scribo|v1s , magister|magister|voc ! › »','"The teacher often asked him: \'What are you doing, boy?\' and he always answered: \'I am writing my letters, master!\'"'],
['Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p , et|et|conj Ferōx|ferox|nom , quī|qui|nom,rel sub|sub|prepabl mēnsā|mensa|abl,prepabl dormiēbat|dormio|v3s,impf , ē|ex|prepabl somnō|somnus|abl,prepabl excitātur|excito|pass3 et|et|conj lātrat|latro|v3s .','Everyone laughs, and Ferox, who was sleeping under the table, is woken from his sleep and barks.']],
comp:[
['Quid avus līberīs nārrat?',['Dē vītā antīquā.','Dē nāvibus Graecīs.','Dē bellō.'],'v:vita v:olim'],
['Quālis erat Ostia ōlim?',['Nōn tam magna quam nunc.','Maior quam nunc.','Tam magna quam Rōma.'],'g:impf'],
['Quid faciēbat pater avī?',['Piscātor erat et ad mare ībat.','Mercātor erat et in forō labōrābat.','Magister erat et puerōs verberābat.'],'g:impf v:piscator'],
['Ubi avus cum sorōre lūdēbat?',['In lītore.','In lūdō.','In forō.'],'g:impf v:litus'],
['Cūr avus nōn saepe verberābātur?',['Quia dīligenter discēbat.','Quia magister aberat.','Quia piger erat.'],'g:pass3 g:impf'],
['Quid frāter avī in tabulā faciēbat?',['Equōs pingēbat.','Litterās scrībēbat.','Dormiēbat.'],'v:pingo g:impf']],
form:[
['Ōlim ego quoque puer ___.',['eram','erat','erās'],'g:impf','Once I too was a boy.'],
['Pater meus cotīdiē ad mare ___.',['ībat','ībam','ībant'],'g:impf','My father went to the sea every day.'],
['Nōs puerī nūllōs nummōs ___.',['habēbāmus','habēbant','habēbātis'],'g:impf','We boys had no coins.'],
['Frāter meus cotīdiē ___.',['verberābātur','verberābar','verberābat'],'g:impf','My brother was beaten every day.'],
['Ego nōn saepe ___, quia dīligenter discēbam.',['verberābar','verberābātur','verberābam'],'g:impf','I was not often beaten, because I learned carefully.']],
prod:[
['Quid erat pater avī?',[['piscator']],'Pater avī piscātor erat.','g:impf','What was Grandfather\'s father?'],
['Ubi avus lūdēbat?',[['litore']],'Avus in lītore lūdēbat.','g:impf','Where did Grandfather play?'],
['Quis cotīdiē verberābātur?',[['frater']],'Frāter avī cotīdiē verberābātur.','g:pass3','Who was beaten every day?']]},

{title:'Ego eram, tū erās',svg:SVG19b,
sents:[
['Posteā|postea| Gāius|gaius|nom patrem|pater|acc,decl3 et|et|conj mātrem|mater|acc,decl3 interrogat|interrogo|v3s : « Ubi|ubi| vōs|vos|nom,pers habitābātis|habito|v2p,impf , dum|dum| puer|puer|nom et|et|conj puella|puella|nom erātis|sum|esse,impf,v2p ? »','Afterwards Gaius asks his father and mother: "Where did you live while you were a boy and a girl?"'],
['Titus|titus|nom respondet|respondeo|v3s : « Ego|ego|nom,pers Ostiae|ostia|loc,town habitābam|habito|v1s,impf , in|in|inabl eādem|idem|abl,idem viā|via|inabl in|in|inabl quā|qui|abl,rel nunc|nunc| habitāmus|habito|v1p ; māter|mater|nom,decl3 tua|tuus|adj autem|autem| Rōmae|roma|loc,town habitābat|habito|v3s,impf . »','Titus answers: "I lived at Ostia, in the same street in which we live now; but your mother lived at Rome."'],
['Aurēlia|aurelia|nom : « Pater|pater|nom,decl3 meus|meus|adj mercātor|mercator|nom,decl3 erat|sum|esse,impf , et|et|conj saepe|saepe| Rōmā|roma|abl,town Ostiam|ostia|acc,town veniēbat|venio|v3s,impf , quod|quod| nāvēs|navis|nompl,decl3 eius|is|gen,isea in|in|inabl portū|portus|inabl,decl4 exspectābantur|exspecto|pass3,impf . »','Aurelia: "My father was a merchant, and he often came from Rome to Ostia, because his ships were awaited in the harbour."'],
['« Ego|ego|nom,pers cum|cum|prepabl eō|is|abl,isea,prepabl veniēbam|venio|v1s,impf , nam|nam| nāvēs|navis|accpl,decl3 et|et|conj nautās|nauta|accpl spectāre|specto|inf amābam|amo|v1s,impf . »','"I came with him, for I loved watching the ships and the sailors."'],
['Titus|titus|nom rīdet|rideo|v3s : « Et|et|conj ego|ego|nom,pers tē|tu|acc,pers in|in|inabl portū|portus|inabl,decl4 spectābam|specto|v1s,impf ! Tū|tu|nom,pers in|in|inabl nāve|navis|inabl,decl3 sedēbās|sedeo|v2s,impf , et|et|conj ego|ego|nom,pers , quī|qui|nom,rel tum|tum| piscātor|piscator|nom,decl3 pauper|pauper|adj,decl3 eram|sum|esse,impf,v1s , ā|ab|agent tē|tu|abl,pers,agent nōn|non|conj vidēbar|video|pass12,impf . »','Titus laughs: "And I used to watch you in the harbour! You sat on the ship, and I, who was a poor fisherman then, was not seen by you."'],
['Aurēlia|aurelia|nom : « Errās|erro|v2s , mī|meus|voc Tite|titus|voc ! Tē|tu|acc,pers bene|bene| vidēbam|video|v1s,impf , sed|sed|conj tū|tu|nom,pers timidus|timidus|adj erās|sum|esse,impf,v2s et|et|conj mēcum|ego|abl,pers loquī|loquor|inf,dep nōn|non|conj audēbās|audeo|v2s,impf . »','Aurelia: "You are wrong, my dear Titus! I saw you very well, but you were shy and did not dare to talk to me."'],
['« Cotīdiē|cotidie| ad|ad|adacc portum|portus|acc,adacc,decl4 veniēbās|venio|v2s,impf et|et|conj piscēs|piscis|accpl,decl3 tuōs|tuus|adj,accpl mihi|ego|dat,pers ostendēbās|ostendo|v2s,impf , sed|sed|conj nihil|nihil| dīcēbās|dico|v2s,impf . »','"Every day you came to the harbour and showed me your fish, but you said nothing."'],
['Titus|titus|nom : « Vērum|verus|adj est|sum|esse . Nōs|nos|nom,pers piscātōrēs|piscator|nompl,decl3 ā|ab|agent puellīs|puella|ablpl,agent Rōmānīs|romanus|adj,ablpl nōn|non|conj amābāmur|amo|pass12,impf ; itaque|itaque| nihil|nihil| dīcēbam|dico|v1s,impf . »','Titus: "It is true. We fishermen were not loved by Roman girls; so I said nothing."'],
['Claudia|claudia|nom : « Et|et|conj quid|quis|quis tum|tum| fīēbat|fio|v3s,impf , māter|mater|voc,decl3 ? Quōmodo|quomodo| pater|pater|nom,decl3 tandem|tandem| tēcum|tu|abl,pers loquēbātur|loquor|dep,impf ? »','Claudia: "And what happened then, mother? How did Father finally talk with you?"'],
['Aurēlia|aurelia|nom : « Ōlim|olim| , dum|dum| in|in|inabl nāve|navis|inabl,decl3 patris|pater|gen,decl3 meī|meus|adj,gen sedeō|sedeo|v1s , ventus|ventus|nom magnus|magnus|adj flat|flo|v3s et|et|conj ānulum|anulus|acc meum|meus|adj,acc in|in|adacc aquam|aqua|acc,adacc iactat|iacto|v3s . »','Aurelia: "One day, while I am sitting on my father\'s ship, a strong wind blows and tosses my ring into the water."'],
['« Pater|pater|nom,decl3 tuus|tuus|adj statim|statim| in|in|adacc aquam|aqua|acc,adacc dēsilit|desilio|v3s , ānulum|anulus|acc invenit|invenio|v3s mihique|ego|dat,pers,que reddit|reddo|v3s . Tum|tum| tandem|tandem| mēcum|ego|abl,pers loquī|loquor|inf,dep audēbat|audeo|v3s,impf ! »','"Your father at once jumps down into the water, finds the ring and gives it back to me. Then at last he dared to talk with me!"'],
['Titus|titus|nom : « Ita|ita| est|sum|esse . Tum|tum| timidus|timidus|adj eram|sum|esse,impf,v1s ; nunc|nunc| nōn|non|conj iam|iam| timidus|timidus|adj sum|sum|esse,v1s , sed|sed|conj senex|senex|nom,decl3 ! » Aurēlia|aurelia|nom : « Nōn|non|conj senex|senex|nom,decl3 , mī|meus|voc Tite|titus|voc , sed|sed|conj marītus|maritus|nom bonus|bonus|adj . »','Titus: "That\'s so. Then I was shy; now I am not shy any more, but an old man!" Aurelia: "Not an old man, my dear Titus, but a good husband."']],
comp:[
['Ubi Titus habitābat, dum puer erat?',['Ostiae.','Rōmae.','In Graeciā.'],'g:impf g:loc'],
['Quis erat pater Aurēliae?',['Mercātor.','Piscātor.','Nauta.'],'v:mercator'],
['Cūr Aurēlia Ostiam veniēbat?',['Nāvēs et nautās spectāre amābat.','In lūdō Ostiēnsī discere volēbat.','Piscēs in forō emere amābat.'],'g:impf'],
['Cūr Titus nihil dīcēbat?',['Timidus erat.','Īrātus erat.','Aurēliam nōn vidēbat.'],'v:timidus g:impf'],
['Quid ventus facit?',['Ānulum in aquam iactat.','Nāvem patris frangit.','Titum in aquam iactat.'],'v:iacto'],
['Quid Titus facit?',['In aquam dēsilit et ānulum reddit.','Domum fugit et Aurēliam relinquit.','Aurēliam vocat, sed in aquam nōn dēsilit.'],'v:desilio v:reddo']],
form:[
['Ubi vōs ___, dum puer et puella erātis?',['habitābātis','habitābāmus','habitābant'],'g:impf','Where did you live while you were a boy and a girl?'],
['Tū in nāve ___.',['sedēbās','sedēbam','sedēbat'],'g:impf','You were sitting on the ship.'],
['Ego ā tē nōn ___.',['vidēbar','vidēbāris','vidēbātur'],'g:impf','I was not seen by you.'],
['Nōs piscātōrēs ā puellīs nōn ___.',['amābāmur','amābāminī','amābantur'],'g:impf','We fishermen were not loved by girls.'],
['Errās, ___ Tite!',['mī','meus','mihi'],'g:voc','You are wrong, my dear Titus!']],
prod:[
['Ubi Aurēlia habitābat?',[['romae']],'Aurēlia Rōmae habitābat.','g:loc g:impf','Where did Aurelia live?'],
['Quālis erat Titus ōlim?',[['timidus']],'Titus ōlim timidus erat.','g:impf','What was Titus like long ago?'],
['Quid Titus Aurēliae reddit?',[['ānulum']],'Titus Aurēliae ānulum reddit.','v:anulus g:dat','What does Titus give back to Aurelia?']]},

{title:'Melior an peior?',svg:SVG19c,
sents:[
['Gāius|gaius|nom avum|avus|acc interrogat|interrogo|v3s : « Utrum|utrum| vīta|vita|nom antīqua|antiquus|adj melior|bonus|adj,comp,compirr erat|sum|esse,impf an|an| peior|malus|adj,comp,compirr quam|quam2| vīta|vita|nom nostra|noster|adj ? »','Gaius asks Grandfather: "Was life long ago better or worse than our life?"'],
['Avus|avus|nom : « Aliae|alius|adj,nompl rēs|res|nompl,decl5 meliōrēs|bonus|adj,nompl,comp,compirr erant|sum|esse,impf,v3p , aliae|alius|adj,nompl peiōrēs|malus|adj,nompl,comp,compirr . Nunc|nunc| domūs|domus|nompl,domus,decl4 multō|multus|abl,abldeg maiōrēs|magnus|adj,nompl,comp,compirr sunt|sum|esse et|et|conj viae|via|nompl multō|multus|abl,abldeg meliōrēs|bonus|adj,nompl,comp,compirr . »','Grandfather: "Some things were better, others worse. Now houses are much bigger and roads much better."'],
['« Hodiē|hodie| in|in|inabl urbe|urbs|inabl,decl3 plūrēs|multus|adj,nompl,comp,compirr hominēs|homo|nompl,decl3 habitant|habito|v3p quam|quam2| ōlim|olim| , et|et|conj plūs|multus|acc,comp,compirr pecūniae|pecunia|gen habent|habeo|v3p ; nōn|non|conj tamen|tamen| laetiōrēs|laetus|adj,nompl,comp sunt|sum|esse . »','"Today more people live in the city than long ago, and they have more money; yet they are not happier."'],
['« Pater|pater|nom,decl3 meus|meus|adj minimam|parvus|adj,acc,sup,compirr nāvem|navis|acc,decl3 in|in|inabl portū|portus|inabl,decl4 habēbat|habeo|v3s,impf , sed|sed|conj eam|is|acc,isea plūs|multus|comp,compirr quam|quam2| omnia|omnis|accpl,decl3 amābat|amo|v3s,impf . »','"My father had a very small boat in the harbour, but he loved it more than everything."'],
['« Nāvis|navis|nom,decl3 Lūciī|lucius|gen , vīcīnī|vicinus|gen nostrī|noster|adj,gen , maior|magnus|adj,comp,compirr erat|sum|esse,impf , et|et|conj nāvis|navis|nom,decl3 alterīus|alter|adj,gen vīcīnī|vicinus|gen maxima|magnus|adj,sup,compirr omnium|omnis|gen,decl3 ; nūlla|nullus|adj tamen|tamen| nāvis|navis|nom,decl3 celerior|celer|adj,comp,decl3 erat|sum|esse,impf quam|quam2| nostra|noster|adj . »','"The boat of Lucius, our neighbour, was bigger, and another neighbour\'s boat was the biggest of all; yet no boat was faster than ours."'],
['Claudia|claudia|nom : « Quid|quis|quis dē|de|prepabl puerīs|puer|ablpl,prepabl ? Eratne|sum|esse,impf,ne tum|tum| ūllus|ullus|adj puer|puer|nom melior|bonus|adj,comp,compirr quam|quam2| Gāius|gaius|nom ? »','Claudia: "What about the boys? Was there any boy then better than Gaius?"'],
['Avus|avus|nom rīdet|rideo|v3s : « Erant|sum|esse,impf,v3p multī|multus|adj,nompl meliōrēs|bonus|adj,nompl,comp,compirr , et|et|conj multī|multus|adj,nompl peiōrēs|malus|adj,nompl,comp,compirr ! Sed|sed|conj nūllus|nullus|adj puer|puer|nom erat|sum|esse,impf tam|tam| piger|piger|adj quam|quam3| frāter|frater|nom,decl3 meus|meus|adj , nec|nec|conj ūlla|ullus|adj puella|puella|nom tam|tam| garrula|garrulus|adj quam|quam3| tū|tu|nom,pers . »','Grandfather laughs: "There were many better ones, and many worse! But no boy was as lazy as my brother, nor any girl as talkative as you."'],
['Gāius|gaius|nom : « Ego|ego|nom,pers nōn|non|conj pessimus|malus|adj,sup,compirr discipulus|discipulus|nom sum|sum|esse,v1s ; magister|magister|nom dīcit|dico|v3s mē|ego|acc,indst,pers multō|multus|abl,abldeg meliōrem|bonus|adj,acc,comp,compirr,indst esse|sum|inf,indst quam|quam2| Mārcum|marcus|acc . »','Gaius: "I am not the worst pupil; the teacher says that I am much better than Marcus."'],
['Mārcus|marcus|nom , quī|qui|nom,rel audit|audio|v3s , clāmat|clamo|v3s : « Nōn|non|conj vērum|verus|adj est|sum|esse ! Ego|ego|nom,pers paulō|paulum|abl,abldeg peior|malus|adj,comp,compirr sum|sum|esse,v1s , nōn|non|conj multō|multus|abl,abldeg ! »','Marcus, who is listening, shouts: "It\'s not true! I am a little worse, not much!"'],
['Avus|avus|nom : « Optimus|bonus|adj,sup,compirr discipulus|discipulus|nom nōn|non|conj est|sum|esse quī|qui|nom,rel plūrimum|multus|sup,compirr clāmat|clamo|v3s , sed|sed|conj quī|qui|nom,rel plūrima|multus|adj,accpl,sup,compirr discit|disco|v3s . »','Grandfather: "The best pupil is not the one who shouts the most, but the one who learns the most things."'],
['Tum|tum| Claudia|claudia|nom , quae|qui|nom,rel optima|bonus|adj,sup,compirr discipula|discipula|nom esse|sum|inf vult|volo|v3s , recitat|recito|v3s : « Bonus|bonus|adj , melior|bonus|adj,comp,compirr , optimus|bonus|adj,sup,compirr ; malus|malus|adj , peior|malus|adj,comp,compirr , pessimus|malus|adj,sup,compirr ; magnus|magnus|adj , maior|magnus|adj,comp,compirr , maximus|magnus|adj,sup,compirr ; parvus|parvus|adj , minor|parvus|adj,comp,compirr , minimus|parvus|adj,sup,compirr . »','Then Claudia, who wants to be the best pupil, recites: "Good, better, best; bad, worse, worst; big, bigger, biggest; small, smaller, smallest."'],
['« Et|et|conj multus|multus|adj , plūs|multus|comp,compirr , plūrimus|multus|adj,sup,compirr ! » addit|addo|v3s Gāius|gaius|nom ; « hoc|hic|acc,hic etiam|etiam| Ferōx|ferox|nom scit|scio|v3s ! » Et|et|conj Ferōx|ferox|nom plūs|multus|comp,compirr quam|quam2| semel|semel|numadv lātrat|latro|v3s .','"And much, more, most!" adds Gaius; "even Ferox knows this!" And Ferox barks more than once.']],
comp:[
['Quid Gāius avum interrogat?',['Utrum vīta antīqua melior an peior erat.','Ubi avus puer cum patre suō habitābat.','Quot nāvēs pater eius ōlim habēbat.'],'g:compirr'],
['Quālēs sunt domūs nunc?',['Multō maiōrēs quam ōlim.','Minōrēs quam ōlim.','Tam parvae quam ōlim.'],'g:abldeg g:compirr'],
['Suntne hominēs hodiē laetiōrēs?',['Nōn sunt, quamquam plūs pecūniae habent.','Sunt, quia plūrēs sunt.','Nūllī hominēs in urbe habitant.'],'g:comp'],
['Cuius nāvis maxima erat?',['Alterīus vīcīnī.','Lūciī.','Patris avī.'],'g:compirr'],
['Quae nāvis celerrima erat?',['Nāvis patris avī.','Nāvis alterīus vīcīnī.','Nāvis Lūciī.'],'g:comp'],
['Quid Mārcus dē sē dīcit?',['Sē paulō peiōrem esse, nōn multō.','Sē optimum discipulum esse.','Sē nihil discere.'],'g:abldeg']],
form:[
['Vīta antīqua ___ erat an peior?',['melior','bonior','optimus'],'g:compirr','Was life long ago better or worse?'],
['Nunc domūs multō ___ sunt.',['maiōrēs','magniōrēs','maximī'],'g:compirr','Now houses are much bigger.'],
['Hodiē ___ hominēs in urbe habitant.',['plūrēs','plūs','multiōrēs'],'g:compirr','Today more people live in the city.'],
['Ego ___ peior sum, nōn multō.',['paulō','paulum','paulus'],'g:abldeg','I am a little worse, not much.'],
['Pater meus ___ nāvem habēbat.',['minimam','parvissimam','minōrem'],'g:compirr','My father had a very small boat.']],
prod:[
['Quid est comparātīvus "bonus"?',[['melior']],'Bonus, melior, optimus.','g:compirr','What is the comparative of bonus?'],
['Quid est superlātīvus "magnus"?',[['maximus']],'Magnus, maior, maximus.','g:compirr','What is the superlative of magnus?'],
['Estne Mārcus multō peior quam Gāius?',[['paulo']],'Nōn multō, sed paulō peior est.','g:abldeg','Is Marcus much worse than Gaius?']]},

{title:'Domī, domum, domō',svg:SVG19d,
sents:[
['Iam|iam| sērō|sero| est|sum|esse , et|et|conj Mārcus|marcus|nom , quī|qui|nom,rel apud|apud| amīcum|amicus|acc suum|suus|adj,acc,suus erat|sum|esse,impf , nōndum|nondum| domum|domus|acc,domus redit|redeo|v3s .','It is already late, and Marcus, who was at his friend\'s, is not yet coming back home.'],
['Aurēlia|aurelia|nom , quae|qui|nom,rel fīlium|filius|acc iam|iam| diū|diu| exspectābat|exspecto|v3s,impf , ad|ad|adacc ōstium|ostium|acc,adacc it|eo|v3s et|et|conj in|in|adacc viam|via|acc,adacc spectat|specto|v3s , sed|sed|conj in|in|inabl viā|via|inabl obscūrā|obscurus|adj,abl nēminem|nemo|acc videt|video|v3s .','Aurelia, who had been waiting for her son for a long time, goes to the door and looks out into the street, but in the dark street she sees no one.'],
['« Ubi|ubi| est|sum|esse Mārcus|marcus|nom ? Nōnne|nonne| domī|domus|loc,domus esse|sum|inf dēbet|debeo|v3s , dum|dum| cēna|cena|nom parātur|paro|pass3 ? Nox|nox|nom,decl3 est|sum|esse , et|et|conj puerī|puer|nompl nocte|nox|abl,time,decl3 per|per| viās|via|accpl ambulāre|ambulo|inf nōn|non|conj dēbent|debeo|v3p . »','"Where is Marcus? Shouldn\'t he be at home while dinner is being prepared? It is night, and boys ought not to walk through the streets at night."'],
['Tandem|tandem| Mārcus|marcus|nom currēns|curro|nom,ptcpres advenit|advenio|v3s ; vestis|vestis|nom,decl3 eius|is|gen,isea sordida|sordidus|adj est|sum|esse et|et|conj manūs|manus|nompl,decl4 nigrae|niger|adj,nompl .','At last Marcus comes running; his clothes are dirty and his hands black.'],
['« Unde|unde| venīs|venio|v2s , Mārce|marcus|voc ? Cūr|cur| nōn|non|conj domī|domus|loc,domus erās|sum|esse,impf,v2s , dum|dum| cēna|cena|nom ā|ab|agent mē|ego|abl,pers,agent parābātur|paro|pass3,impf ? »','"Where are you coming from, Marcus? Why were you not at home while dinner was being prepared by me?"'],
['Mārcus|marcus|nom : « Domō|domus|abl,domus Aulī|aulus|gen veniō|venio|v1s . Ibi|ibi| cum|cum|prepabl eō|is|abl,isea,prepabl in|in|inabl hortō|hortus|inabl lūdēbam|ludo|v1s,impf , et|et|conj hōrās|hora|accpl nōn|non|conj numerābam|numero|v1s,impf . »','Marcus: "I am coming from Aulus\'s house. There I was playing with him in the garden, and I wasn\'t counting the hours."'],
['« Pater|pater|nom,decl3 Aulī|aulus|gen mē|ego|acc,pers domum|domus|acc,domus dūcere|duco|inf volēbat|volo|v3s,impf , sed|sed|conj ego|ego|nom,pers sōlus|solus|adj īre|eo|inf volēbam|volo|v1s,impf , quod|quod| iam|iam| magnus|magnus|adj sum|sum|esse,v1s . »','"Aulus\'s father wanted to take me home, but I wanted to go alone, because I am already big."'],
['Titus|titus|nom , quī|qui|nom,rel in|in|inabl ātriō|atrium|inabl sedēbat|sedeo|v3s,impf , īrātus|iratus|adj surgit|surgo|v3s : « Magnus|magnus|adj ? Puer|puer|nom minimus|parvus|adj,sup,compirr es|sum|esse,v2s ! Domus|domus|nom,domus Aulī|aulus|gen nōn|non|conj longē|longe|adv abest|absum|v3s ; tamen|tamen| tē|tu|acc,pers diū|diu| exspectābāmus|exspecto|v1p,impf et|et|conj timēbāmus|timeo|v1p,impf . »','Titus, who was sitting in the atrium, gets up angry: "Big? You are a very small boy! Aulus\'s house is not far away; yet we waited for you a long time and were afraid."'],
['« Ōlim|olim| , dum|dum| ego|ego|nom,pers puer|puer|nom eram|sum|esse,impf,v1s , avus|avus|nom tuus|tuus|adj mē|ego|acc,pers vesperī|vesperi| domī|domus|loc,domus tenēbat|teneo|v3s,impf , nec|nec|conj ūllum|ullus|adj,acc amīcum|amicus|acc nocte|nox|abl,time,decl3 vīsitāre|visito|inf poteram|possum|poss,impf,v1s . »','"Long ago, when I was a boy, your grandfather kept me at home in the evening, and I could not visit any friend at night."'],
['Avus|avus|nom , quī|qui|nom,rel omnia|omnis|accpl,decl3 audit|audio|v3s , rīdet|rideo|v3s : « Errās|erro|v2s , Tite|titus|voc ; tū|tu|nom,pers saepe|saepe| vesperī|vesperi| ē|ex|prepabl domō|domus|abl,domus,prepabl fugiēbās|fugio|v2s,impf , et|et|conj ego|ego|nom,pers tē|tu|acc,pers per|per| tōtam|totus|adj,acc urbem|urbs|acc,decl3 quaerēbam|quaero|v1s,impf ! »','Grandfather, who hears everything, laughs: "You are wrong, Titus; you often ran away from home in the evening, and I looked for you through the whole town!"'],
['Nunc|nunc| Titus|titus|nom quoque|quoque| rīdet|rideo|v3s , et|et|conj Mārcus|marcus|nom , quī|qui|nom,rel nōn|non|conj iam|iam| timet|timeo|v3s , cum|cum|prepabl cēterīs|ceteri|adj,ablpl,prepabl cēnat|ceno|v3s ; Ferōx|ferox|nom autem|autem| sub|sub|prepabl mēnsā|mensa|abl,prepabl cibum|cibus|acc exspectat|exspecto|v3s , quī|qui|nom,rel eī|is|dat,isea ā|ab|agent Mārcō|marcus|abl,agent clam|clam| datur|do|pass3 .','Now Titus laughs too, and Marcus, who is no longer afraid, dines with the others; but Ferox waits under the table for food, which is given to him secretly by Marcus.']],
comp:[
['Ubi erat Mārcus?',['Apud amīcum suum.','In lūdō cum Gāiō.','In portū cum Titō.'],'g:impf'],
['Quid Aurēlia in viā videt?',['Nēminem.','Mārcum.','Ferōcem.'],'v:nemo'],
['Unde Mārcus venit?',['Domō Aulī.','Ē forō.','Rōmā.'],'g:domus'],
['Cūr Mārcus sōlus īre volēbat?',['Quod sē magnum esse putat.','Quod pater Aulī aberat.','Quod viam nōn sciēbat.'],'g:impf'],
['Quid avus Titō dīcit?',['Titum ōlim saepe ē domō fugere.','Titum semper domī manēre.','Mārcum pessimum puerum esse.'],'g:domus g:impf'],
['Quis Ferōcī cibum clam dat?',['Mārcus.','Aurēlia.','Avus.'],'v:clam g:dat']],
form:[
['Mārcus nōndum ___ redit.',['domum','domī','domō'],'g:domus','Marcus is not yet coming back home.'],
['Cūr nōn ___ erās?',['domī','domum','domō'],'g:domus','Why were you not at home?'],
['___ Aulī veniō.',['Domō','Domum','Domī'],'g:domus','I am coming from Aulus\'s house.'],
['Tē diū ___.',['exspectābāmus','exspectābant','exspectābātis'],'g:impf','We waited for you a long time.'],
['Nūllum amīcum vīsitāre ___.',['poteram','poterat','possum'],'g:impf','I could not visit any friend.']],
prod:[
['Ubi Mārcus esse dēbet, dum cēna parātur?',[['domi']],'Mārcus domī esse dēbet.','g:domus','Where should Marcus be while dinner is being prepared?'],
['Unde Mārcus venit?',[['domo']],'Mārcus domō Aulī venit.','g:domus','Where does Marcus come from?'],
['Quid Titus ōlim saepe faciēbat?',[['fugiebat']],'Titus ōlim saepe ē domō fugiēbat.','g:impf','What did Titus often do long ago?']]}]}
});

Object.assign(M.cards,{
im:{t:'The imperfect: was doing, used to do',h:`<p>The <b>tempus praeteritum imperfectum</b> tells what <i>was going on</i> or <i>used to happen</i> in the past. Its sign is <b>-bā-</b> (in the 3rd and 4th conjugations <b>-ēbā-</b>), then the usual personal endings.</p>
<table class="par lat"><tr><th></th><th>āctīvum</th><th>passīvum</th><th>esse</th></tr><tr><td>1 sg.</td><td>vocā<b>bam</b></td><td>vocā<b>bar</b></td><td>er<b>am</b></td></tr><tr><td>2 sg.</td><td>vocā<b>bās</b></td><td>vocā<b>bāris</b></td><td>er<b>ās</b></td></tr><tr><td>3 sg.</td><td>vocā<b>bat</b></td><td>vocā<b>bātur</b></td><td>er<b>at</b></td></tr><tr><td>1 pl.</td><td>vocā<b>bāmus</b></td><td>vocā<b>bāmur</b></td><td>er<b>āmus</b></td></tr><tr><td>2 pl.</td><td>vocā<b>bātis</b></td><td>vocā<b>bāminī</b></td><td>er<b>ātis</b></td></tr><tr><td>3 pl.</td><td>vocā<b>bant</b></td><td>vocā<b>bantur</b></td><td>er<b>ant</b></td></tr></table>
<p class="lat">habē-bat · discē-bat · scrīb-ēbat · audi-ēbat · fac-iēbat · ī-bat (īre) · poter-at (posse)</p>`},
cp:{t:'better, best; much bigger; domī, domum, domō',h:`<p>Five common adjectives compare <b>irregularly</b>:</p>
<table class="par lat"><tr><th>positīvus</th><th>comparātīvus</th><th>superlātīvus</th></tr><tr><td>bonus</td><td>melior, -ius</td><td>optimus</td></tr><tr><td>malus</td><td>peior, -ius</td><td>pessimus</td></tr><tr><td>magnus</td><td>maior, -ius</td><td>maximus</td></tr><tr><td>parvus</td><td>minor, minus</td><td>minimus</td></tr><tr><td>multī</td><td>plūrēs, plūra</td><td>plūrimī</td></tr></table>
<p><span class="lat">plūs</span> (more) is a neuter noun: <span class="lat">plūs pecūniae</span>, more money.</p>
<p><b>By how much</b> goes in the ablative (<b class="lat">ablātīvus mēnsūrae</b>): <span class="lat">multō maior</span> much bigger, <span class="lat">paulō peior</span> a little worse.</p>
<p><b class="lat">domus</b> behaves like the name of a town: <span class="lat">domī</span> at home, <span class="lat">domum</span> (to) home, <span class="lat">domō</span> from home, all without a preposition.</p>`}});
Object.assign(M.ck,{impf:'im',compirr:'cp',abldeg:'cp',domus:'cp'});
M.pairs.push(
['We were waiting for you.','Tē exspectābāmus.','Tē exspectābant.','g:impf','-bāmus is "we"; -bant is "they".'],
['I was not seen by you.','Ā tē nōn vidēbar.','Ā tē nōn vidēbam.','g:impf','-bar is passive (I was seen); -bam is active (I was seeing).'],
['Houses are much bigger now.','Nunc domūs multō maiōrēs sunt.','Nunc domūs multum maiōrēs sunt.','g:abldeg','With a comparative, "by much" is the ablative multō.'],
['Marcus is coming home.','Mārcus domum venit.','Mārcus ad domum venit.','g:domus','domum alone means "home(wards)", like Rōmam.']);
M.trans.push(
['Put it in the imperfect: "Gaius was playing".','Gāius in hortō lūdit.',['Gāius in hortō lūdēbat.','In hortō Gāius lūdēbat.'],'g:impf'],
['Say "much better".','Vīta nunc melior est.',['Vīta nunc multō melior est.','Nunc vīta multō melior est.'],'g:abldeg'],
['Say he is at home.','Titus in vīllā est.',['Titus domī est.','Domī Titus est.'],'g:domus']);
})();
