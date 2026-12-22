/* Latina Viva: chapter XXXIV (Versūs), games in the town, a comedy, the schoolmaster teaches metre, Gaius writes his first epigram. Original text (quoted lines of Vergil are public domain). */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG34a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Chariot race in the circus: four-horse chariots in red, white, green and blue round the turning posts; crowds in the stands">${sky('l34a','#f0d8a0','#fbf0d8')}<rect y="120" width="800" height="70" fill="#c8b090"/>${Array.from({length:30},(_,i)=>`<circle cx="${15+i*27}" cy="${140+(i%3)*12}" r="7" fill="${['#c0392b','#3d6fa0','#4a8a3a','#e8e0d0'][i%4]}"/>`).join('')}<rect y="190" width="800" height="150" fill="#d8b878"/><rect x="200" y="250" width="400" height="12" fill="#b09060"/><path d="M190 262 l10 -40 l10 40z M590 262 l10 -40 l10 40z" fill="#8a6a3a"/>
${[['#c0392b',140,220],['#3d6fa0',300,280],['#4a8a3a',480,215],['#e8e0d0',650,285]].map(([c,x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="10" fill="#6a4a2a"/><rect x="${x+24}" y="${y-22}" width="22" height="20" fill="${c}"/>`).join('')}</svg>`;
const SVG34b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A Roman theatre stage: an actor in a slave's mask tricks an old miser; a flute player at the side; the audience laughing in the semicircle of seats">${sky('l34b','#cfe6f2','#f6fbff')}<path d="M0 340 v-110 q400 -120 800 0 v110z" fill="#c8b890"/><rect x="200" y="120" width="400" height="110" fill="#a07a50"/><rect x="220" y="60" width="360" height="60" fill="#e8dcc0"/>
${fig(320,70,.6,'#c0a040','#f0e0c0','#3b2a20')}${fig(460,70,.6,'#5a5a7a','#f0e0c0','#e8e8e8')}${fig(560,90,.45,'#8a5a2a','#c98f68','#2b2018')}${fig(250,220,.45,'#d8d0c0','#c98f68','#e8e8e8')}${fig(320,230,.4,'#5a6a7a','#e0b48e','#3b2a20')}${fig(380,232,.38,'#c0392b','#e0b48e','#3b2a20')}${fig(440,230,.4,'#3d6fa0','#e0b48e','#3b2a20')}</svg>`;
const SVG34c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A schoolroom: the master writes a line of verse on a board with long and short marks over the syllables; Gaius counts on his fingers">${sky('l34c','#d8c8b0','#f0e8dc')}<rect y="240" width="800" height="100" fill="#8a6a4a"/><rect x="250" y="50" width="420" height="120" fill="#2a3a2a" stroke="#6a4a2a" stroke-width="8"/>
<text x="270" y="105" font-family="serif" font-size="26" fill="#eee">ARMA VIRVMQVE CANO</text><text x="270" y="80" font-family="serif" font-size="22" fill="#e8c040">—  ∪ ∪  —  ∪  ∪  —</text>${fig(180,95,.78,'#d8d0c0','#c98f68','#2b2018')}${fig(560,160,.55,'#3d6fa0','#e0b48e','#3b2a20')}</svg>`;
const SVG34d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening at home: Gaius proudly recites two lines from his tablet; grandfather laughs; Ferox lies full beside an empty plate">${sky('l34d','#3a2c3e','#6a4c5a')}<rect y="240" width="800" height="100" fill="#6a4a32"/>
${fig(330,95,.75,'#3d6fa0','#e0b48e','#3b2a20')}<rect x="360" y="150" width="40" height="28" fill="#d8c070"/>${fig(480,100,.75,'#d8d0c0','#c98f68','#e8e8e8')}${fig(620,150,.55,'#5a6a7a','#e0b48e','#3b2a20')}${fig(700,150,.55,'#c0392b','#e0b48e','#3b2a20')}${dog(180,300,.65)}<ellipse cx="250" cy="300" rx="30" ry="8" fill="#ddd"/></svg>`;

Object.assign(M.gr,{
metrum:['Syllable quantity','a syllable is long if its vowel is long (mā-ter) or a diphthong (Trō-iae), or if two consonants follow (ar-ma); otherwise short (pa-ter).',5],
hexam:['Dactylic hexameter','six feet: dactyls (— ∪ ∪) or spondees (— —); the fifth foot usually a dactyl, the sixth a spondee: Arma virumque canō…',5],
eleg:['Elegiac couplet','a hexameter followed by a pentameter (— ∪ ∪ | — ∪ ∪ | — ‖ — ∪ ∪ | — ∪ ∪ | —); the metre of epigrams.',5]});
M.ln=Object.assign(M.ln||{},{metrum:'Quantitās syllabārum',hexam:'Hexameter dactylicus',eleg:'Distichon elegīacum'});

Object.assign(M.lex,{
ordo2:['ōrdō, -inis m.','seriēs rērum quae aliae post aliās sunt','order, row'],
quaterni:['quaternī, -ae, -a','quattuor et quattuor (cuique quattuor)','four each'],
albatus:['albātus, -a, -um','albus (factiō aurīgārum)','white (team)'],
rota:['rota, -ae f.','pars currūs quae volvitur','wheel'],
adulescens:['adulēscēns, -entis m.','vir iuvenis','young man'],
modus:['modus, -ī m.','ratiō quā aliquid fit','way, manner'],
ennius:['Ennius, -ī m.','poēta Rōmānus antīquus','Ennius'],
fere:['ferē','plērumque, paene','usually, almost'],
aeneis:['Aenēis, -idis f.','carmen Vergiliī dē Aenēā','the Aeneid'],
ora:['ōra, -ae f.','lītus, fīnis terrae','shore, coast'],
divido:['dīvidō, dīvidere','in partēs dare','divide'],
regredior:['regredior, regredī, regressum','redīre','go back'],
appropinquo:['appropinquō, appropinquāre','propius venīre','approach'],
gloria:['glōria, -ae f.','laus magna','glory, pride'],
resto:['restō, restāre','manēre (cēterīs ablātīs)','be left'],
certamen:['certāmen, -inis n.','pugna aut cursus ut quis vincat','contest'],
gladiator:['gladiātor, -ōris m.','quī in amphitheātrō gladiō pugnat','gladiator'],
spectator:['spectātor, -ōris m.','quī spectat','spectator'],
palma:['palma, -ae f.','rāmus arboris quī victōrī datur','palm (of victory)'],
circus:['circus, -ī m.','locus ubi currūs currunt','circus, racecourse'],
auriga:['aurīga, -ae m.','quī currum regit','charioteer'],
theatrum:['theātrum, -ī n.','locus ubi fābulae aguntur','theatre'],
comoedia:['cōmoedia, -ae f.','fābula rīdicula quae in theātrō agitur','comedy'],
ingenium:['ingenium, -ī n.','vīs mentis','talent, intelligence'],
ratio:['ratiō, -ōnis f.','mēns quae cōgitat; modus, ars','reason; method, system'],
mens:['mēns, mentis f.','animus quō cōgitāmus','mind'],
cachinnus:['cachinnus, -ī m.','rīsus magnus','loud laugh'],
epigramma:['epigramma, -atis n.','carmen breve et acūtum','epigram'],
aedilis:['aedīlis, -is m.','magistrātus quī lūdōs dat','aedile'],
populus:['populus, -ī m.','omnēs cīvēs','people'],
russatus:['russātus, -a, -um','ruber (factiō aurīgārum)','red (team)'],
spatium:['spatium, -ī n.','cursus ūnus circum mētās','lap; space'],
meta:['mēta, -ae f.','columna circum quam currūs vertuntur','turning post'],
septies:['septiēs','VII-iēns','seven times'],
currus:['currus, -ūs m.','vehiculum aurīgae','chariot'],
amphitheatrum:['amphitheātrum, -ī n.','locus ubi gladiātōrēs pugnant','amphitheatre'],
actor:['āctor, -ōris m.','quī in theātrō fābulam agit','actor'],
scaena:['scaena, -ae f.','locus in theātrō ubi āctōrēs agunt','stage'],
oratio:['ōrātiō, -ōnis f.','verba quae dīcuntur; ōrātiō solūta = sine versibus','speech; prose'],
solutus:['solūtus, -a, -um','līber, nōn vīnctus','loose, free'],
saltatio:['saltātiō, -ōnis f.','mōtus corporis ad mūsicam','dance'],
diphthongus:['diphthongus, -ī f.','duae vōcālēs in ūnā syllabā: ae, au, oe','diphthong'],
distichon:['distichon, -ī n.','duo versūs: hexameter et pentameter','couplet'],
utor:['ūtor, ūtī (+ abl.)','rē aliquā aliquid facere','use'],
suaviter:['suāviter','dulciter','sweetly'],
decipio:['dēcipiō, dēcipere','fallere','deceive'],
scamnum:['scamnum, -ī n.','sella longa sine dorsō','bench'],
latine:['Latīnē','linguā Latīnā','in Latin'],
versus:['versus, -ūs m.','ōrdō verbōrum certō modō dispositōrum (in carmine)','verse, line'],
syllaba:['syllaba, -ae f.','pars verbī cum ūnā vōcālī','syllable'],
vocalis:['vōcālis, -is f.','littera quae sola sonat (a, e, i, o, u)','vowel'],
consonans:['cōnsonāns, -antis f.','littera quae cum vōcālī sonat (b, c, d…)','consonant'],
dactylus:['dactylus, -ī m.','pēs ex syllabā longā et duābus brevibus (— ∪ ∪)','dactyl'],
spondeus:['spondēus, -ī m.','pēs ex duābus syllabīs longīs (— —)','spondee'],
hexameter:['hexameter, -trī m.','versus sex pedum','hexameter'],
pentameter:['pentameter, -trī m.','versus quīnque pedum, post hexametrum','pentameter'],
vergilius:['Vergilius, -ī m.','poēta Rōmānus (Aenēis)','Vergil'],
cauda:['cauda, -ae f.','pars posterior animālis','tail'],
titulus:['titulus, -ī m.','nōmen librī aut carminis','title'],
recito:['recitō, recitāre','magnā vōce legere','recite'],
});

M.ch.push({id:'c34',title:'Versūs',svg:SVG34a,sents:[['Versūs|versus|nompl,decl4 .','Verses.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c34:{parts:[{title:'Lūdī circēnsēs',svg:SVG34a,
sents:[
['Diē|dies|abl,time,decl5 fēstō|festus|adj,abl avus|avus|nom Gāium|gaius|acc , Claudiam|claudia|acc Mārcumque|marcus|acc,que in|in|adacc oppidum|oppidum|acc,adacc dūxit|duco|v3s,perf , ut|ut2|ut lūdōs|ludus|accpl vidērent|video|v3p,subjimpf,ut,seq quōs|qui|accpl,rel aedīlis|aedilis|nom,decl3 populō|populus|dat dabat|do|v3s,impf ; nam|nam| cum|cum|cumsubj Titus|titus|nom abesset|absum|esse,subjimpf,cumsubj , avus|avus|nom līberōs|liberi|accpl dēlectāre|delecto|inf cupiēbat|cupio|v3s,impf .','On a holiday Grandfather took Gaius, Claudia and Marcus into the town to see the games which the aedile was giving to the people; for since Titus was away, Grandfather wanted to entertain the children.'],
['Prīmum|primum| in|in|adacc circum|circus|acc,adacc iērunt|eo|v3p,perf , ubi|ubi| tanta|tantus|adj,nom multitūdō|multitudo|nom,decl3 spectātōrum|spectator|gen,decl3 erat|sum|esse,impf ut|ut2|result vix|vix| locum|locus|acc invenīrent|invenio|v3p,subjimpf,result ; ubīque|ubique| hominēs|homo|nompl,decl3 clāmābant|clamo|v3p,impf et|et|conj colōrēs|color|accpl,decl3 aurīgārum|auriga|gen laudābant|laudo|v3p,impf .','First they went into the circus, where there was such a crowd of spectators that they scarcely found a place; everywhere people were shouting and cheering the colours of the charioteers.'],
['Quattuor|quattuor|num aurīgae|auriga|nompl , quōrum|qui|gen,rel singulī|singuli|adj,nompl,distr quaternōs|quaterni|adj,accpl,distr equōs|equus|accpl regēbant|rego|v3p,impf , signum|signum|acc exspectābant|exspecto|v3p,impf ; cum|cum|cumsubj signum|signum|nom datum|do|perf,pass,perfpass,nom esset|sum|esse,subjimpf,subjplpf,cumsubj , equī|equus|nompl tantā|tantus|adj,abl celeritāte|celeritas|abl,ablmeans,decl3 ēvolāvērunt|evolo|v3p,perf ut|ut2|result pulvis|pulvis|nom,decl3 tōtum|totus|adj,acc circum|circus|acc complēret|compleo|v3s,subjimpf,result .','Four charioteers, each of whom drove four horses, were waiting for the signal; when the signal had been given, the horses shot off with such speed that the dust filled the whole circus.'],
['Mārcus|marcus|nom aurīgae|auriga|dat russātō|russatus|adj,dat favēbat|faveo|v3s,impf et|et|conj tam|tam| magnā|magnus|adj,abl vōce|vox|abl,ablmeans,decl3 clāmābat|clamo|v3s,impf ut|ut2|result avus|avus|nom aurēs|auris|accpl,decl3 manibus|manus|ablpl,ablmeans,decl4 tegeret|tego|v3s,subjimpf,result ; Claudia|claudia|nom autem|autem| aurīgam|auriga|acc albātum|albatus|adj,acc spectābat|specto|v3s,impf , quod|quod| equī|equus|nompl eius|is|gen,isea pulcherrimī|pulcher|adj,nompl erant|sum|esse,impf,v3p .','Marcus supported the red charioteer and shouted so loudly that Grandfather covered his ears with his hands; Claudia, however, watched the white charioteer, because his horses were the most beautiful.'],
['Aurīgae|auriga|nompl septiēs|septies|numadv circum|circum| mētās|meta|accpl currēbant|curro|v3p,impf ; in|in|inabl ultimō|ultimus|adj,abl spatiō|spatium|inabl aurīga|auriga|nom russātus|russatus|adj,nom , cum|cum|cumsubj cēterōs|ceteri|adj,accpl paene|paene|haud iam|iam| superāvisset|supero|v3s,subjplpf,cumsubj , ad|ad|adacc mētam|meta|acc,adacc tam|tam| prope|prope| vēnit|venio|v3s,perf ut|ut2|result rota|rota|nom eius|is|gen,isea eam|is|acc,isea tangeret|tango|v3s,subjimpf,result .','The charioteers ran seven times round the turning posts; in the last lap the red charioteer, when he had nearly overtaken the others, came so close to the post that his wheel touched it.'],
['Omnēs|omnis|nompl,decl3 spectātōrēs|spectator|nompl,decl3 surrēxērunt|surgo|v3p,perf ; sed|sed|conj currus|currus|nom,decl4 nōn|non|conj cecidit|cado|v3s,perf , et|et|conj aurīga|auriga|nom russātus|russatus|adj,nom prīmus|primus|adj,ordn,nom ad|ad|adacc fīnem|finis|acc,adacc,decl3 pervēnit|pervenio|v3s,perf et|et|conj palmam|palma|acc accēpit|accipio|v3s,perf .','All the spectators stood up; but the chariot did not fall, and the red charioteer reached the finish first and received the palm.'],
['Mārcus|marcus|nom : « Utinam|utinam|utinam ego|ego|nom,pers aurīga|auriga|nom essem|sum|esse,subjimpf,utinam,v1s ! » Claudia|claudia|nom : « Sī|si|condirr tū|tu|nom,pers aurīga|auriga|nom essēs|sum|esse,subjimpf,condirr,v2s , in|in|inabl prīmō|primus|adj,ordn,abl spatiō|spatium|inabl dē|de|prepabl currū|currus|abl,prepabl,decl4 cecidissēs|cado|v2s,subjplpf,condirr ! » Avus|avus|nom autem|autem| eōs|is|accpl,isea ad|ad|adacc amphitheātrum|amphitheatrum|acc,adacc dūcere|duco|inf nōluit|nolo|volo,v3s,perf : « Gladiātōrēs|gladiator|nompl,decl3 puerīs|puer|dat,datag nōn|non|conj spectandī|specto|gerv,pass,nompl sunt|sum|esse,v3p . »','Marcus: "If only I were a charioteer!" Claudia: "If you were a charioteer, you would have fallen off the chariot in the first lap!" But Grandfather refused to take them to the amphitheatre: "Gladiators are not for children to watch."']],
comp:[
['Cūr avus līberōs in oppidum dūxit?',['Ut lūdōs vidērent.','Ut in lūdum īrent.','Ut Titum quaererent.'],'g:ut'],
['Quot equōs singulī aurīgae regēbant?',['Quaternōs.','Bīnōs.','Sēnōs.'],'g:distr'],
['Quid accidit, cum signum datum esset?',['Equī tantā celeritāte ēvolāvērunt ut pulvis circum complēret.','Aurīga russātus statim dē currū cecidit et pulvis surrēxit.','Spectātōrēs omnēs surrēxērunt et ex circō abiērunt.'],'g:cumsubj'],
['Quis palmam accēpit?',['Aurīga russātus.','Aurīga albātus.','Mārcus.'],'v:palma'],
['Cūr avus līberōs ad amphitheātrum nōn dūxit?',['Gladiātōrēs puerīs nōn spectandī sunt.','Amphitheātrum eō diē clausum erat.','Nox erat et via longa.'],'g:gerv']],
form:[
['Singulī aurīgae ___ equōs regēbant.',['quaternōs','quattuor','quārtōs'],'g:distr','Each charioteer drove four horses.'],
['Cum signum datum ___, equī ēvolāvērunt.',['esset','est','erat'],'g:cumsubj','When the signal had been given, the horses shot off.'],
['Sī tū aurīga essēs, dē currū ___.',['cecidissēs','cecidistī','cadēs'],'g:condirr','If you were a charioteer, you would have fallen off the chariot.'],
['Gladiātōrēs puerīs nōn ___ sunt.',['spectandī','spectātī','spectantēs'],'g:gerv','Gladiators are not for children to watch.']],
prod:[
['Quid Mārcus optat? (utinam, aurīga)',[['utinam'],['auriga']],'Utinam ego aurīga essem!','g:utinam','What does Marcus wish?'],
['Quotiēs aurīgae circum mētās currēbant? (septiēs)',[['septies']],'Septiēs.','g:numadv','How many times did the charioteers run round the turning posts?'],
['Cūr avus aurēs tegēbat? (clāmāre)',[['clamabat']],'Mārcus tam magnā vōce clāmābat.','g:result','Why did Grandfather cover his ears?']]},

{title:'In theātrō',svg:SVG34b,
sents:[
['Post|post|adacc merīdiem|meridies|acc,adacc,decl5 in|in|adacc theātrum|theatrum|acc,adacc iērunt|eo|v3p,perf , ubi|ubi| cōmoedia|comoedia|nom agēbātur|ago|pass3,v3s,impf quam|qui|acc,rel poēta|poeta|nom quīdam|quidam|adj,nom Rōmānus|romanus|adj,nom ōlim|olim| ē|ex|prepabl fābulā|fabula|abl,prepabl Graecā|graecus|adj,abl Latīnē|latine| scrīpserat|scribo|v3s,plpf .','In the afternoon they went to the theatre, where a comedy was being performed which a certain Roman poet had once written in Latin from a Greek play.'],
['In|in|inabl cōmoediā|comoedia|inabl servus|servus|nom callidus|callidus|adj,nom senem|senex|acc,decl3 avārum|avarus|adj,acc dēcipiēbat|decipio|v3s,impf , ut|ut2|ut adulēscēns|adulescens|nom,decl3 , dominus|dominus|nom eius|is|gen,isea , puellam|puella|acc quam|qui|acc,rel amābat|amo|v3s,impf emere|emo|inf posset|possum|poss,v3s,subjimpf,ut,seq .','In the comedy a clever slave was tricking a greedy old man, so that the young man, his master, could buy the girl whom he loved.'],
['Spectātōrēs|spectator|nompl,decl3 tantum|tantum| rīdēbant|rideo|v3p,impf ut|ut2|result theātrum|theatrum|nom cachinnīs|cachinnus|ablpl,ablmeans sonāret|sono|v3s,subjimpf,result ; Mārcus|marcus|nom quidem|quidem| tam|tam| valdē|valde| rīsit|rideo|v3s,perf ut|ut2|result paene|paene|haud dē|de|prepabl scamnō|scamnum|abl,prepabl caderet|cado|v3s,subjimpf,result .','The spectators laughed so much that the theatre rang with roars of laughter; Marcus indeed laughed so hard that he almost fell off the bench.'],
['Āctōrēs|actor|nompl,decl3 nōn|non|conj sōlum|solum| loquēbantur|loquor|dep,v3p,impf , sed|sed|conj etiam|etiam| canēbant|cano|v3p,impf , et|et|conj tībīcen|tibicen|nom,decl3 , quī|qui|nom,rel in|in|inabl scaenā|scaena|inabl stābat|sto|v3s,impf , eōs|is|accpl,isea tībiā|tibia|abl,ablmeans comitābātur|comitor|dep,v3s,impf .','The actors not only spoke but also sang, and a flute player who stood on the stage accompanied them on the flute.'],
['Gāius|gaius|nom , quī|qui|nom,rel verba|verbum|accpl attentē|attente| audiēbat|audio|v3s,impf , animadvertit|animadverto|v3s,perf āctōrēs|actor|accpl,decl3,indst nōn|non|conj eōdem|idem|abl,idem modō|modus|abl,indst loquī|loquor|dep,inf,indst quō|qui|abl,rel hominēs|homo|nompl,decl3 in|in|inabl forō|forum|inabl loquuntur|loquor|dep,v3p , et|et|conj avum|avus|acc rogāvit|rogo|v3s,perf cūr|cur| verba|verbum|nompl eōrum|is|gen,isea tam|tam| suāviter|suaviter|adv sonārent|sono|v3p,subjimpf,indq,seq .','Gaius, who was listening carefully to the words, noticed that the actors did not speak in the same way as people speak in the forum, and asked Grandfather why their words sounded so sweet.'],
['Avus|avus|nom : « Quia|quia| poēta|poeta|nom versibus|versus|ablpl,ablmeans,decl4 scrīpsit|scribo|v3s,perf , nōn|non|conj ōrātiōne|oratio|abl,ablmeans,decl3 solūtā|solutus|adj,abl . In|in|inabl versibus|versus|ablpl,inabl,decl4 syllabae|syllaba|nompl,metrum longae|longus|adj,nompl,metrum et|et|conj brevēs|brevis|adj,nompl,decl3,metrum ōrdine|ordo2|abl,decl3 certō|certus|adj,abl sequuntur|sequor|dep,v3p , sīcut|sicut| pedēs|pes|nompl,decl3 in|in|inabl saltātiōne|saltatio|inabl,decl3 . »','Grandfather: "Because the poet wrote in verse, not in prose. In verse, long and short syllables follow in a fixed order, like the feet in a dance."'],
['« Crās|cras| , sī|si| vīs|volo|volo,v2s , magistrum|magister|acc tuum|tuus|adj,acc rogā|rogo|imp quōmodo|quomodo| versūs|versus|nompl,decl4 fīant|fio|v3p,subjpr,indq ; nam|nam| ipse|ipse|nom poēta|poeta|nom est|sum|esse , et|et|conj puerīs|puer|dat ingeniōsīs|ingeniosus|adj,dat artem|ars|acc,decl3 suam|suus|adj,acc,suus libenter|libenter| docet|doceo|v3s . »','"Tomorrow, if you like, ask your master how verses are made; for he is a poet himself, and gladly teaches his art to clever boys."']],
comp:[
['Quid in cōmoediā servus callidus faciēbat?',['Senem avārum dēcipiēbat.','Aurīgam laudābat.','Gladiō pugnābat.'],'v:decipio'],
['Cūr servus senem dēcipiēbat?',['Ut adulēscēns puellam emere posset.','Ut ipse ā dominō suō līber fieret.','Quia senem avārum valdē ōderat.'],'g:ut'],
['Quantum spectātōrēs rīdēbant?',['Tantum ut theātrum cachinnīs sonāret.','Nihil, nam fābula trīstis erat.','Parum, quia āctōrēs malī erant.'],'g:result'],
['Quid Gāius avum rogāvit?',['Cūr verba āctōrum tam suāviter sonārent.','Quis poēta fābulam scrīpsisset.','Ubi tībīcen sedēret et cūr caneret.'],'g:indq'],
['Quid in versibus ōrdine certō sequitur?',['Syllabae longae et brevēs.','Verba longa et verba brevia.','Āctōrēs et spectātōrēs.'],'g:metrum']],
form:[
['Cōmoedia ___ quam poēta scrīpserat.',['agēbātur','agēbat','ēgit'],'g:pass3','A comedy was being performed which a poet had written.'],
['Tam valdē rīsit ut paene dē scamnō ___.',['caderet','cecidit','cadit'],'g:result','He laughed so hard that he almost fell off the bench.'],
['Rogāvit cūr verba tam suāviter ___.',['sonārent','sonant','sonābant'],'g:indq','He asked why the words sounded so sweet.'],
['Magistrum rogā quōmodo versūs ___.',['fīant','fīunt','fīēbant'],'g:indq','Ask the master how verses are made.']],
prod:[
['Quid Gāius rogāvit? (sonāre)',[['sonarent']],'Cūr verba tam suāviter sonārent.','g:indq','What did Gaius ask?'],
['Quōmodo poēta cōmoediam scrīpsit? (versus)',[['versibus']],'Versibus, nōn ōrātiōne solūtā.','v:versus','How did the poet write the comedy?'],
['Quid avus Gāium facere iubet? (rogāre)',[['roga']],'Magistrum rogā quōmodo versūs fīant.','g:imp','What does Grandfather tell Gaius to do?']]},

{title:'Syllabae longae et brevēs',svg:SVG34c,
sents:[
['Postrīdiē|postridie| Gāius|gaius|nom , cum|cum|cumsubj in|in|adacc lūdum|ludus|acc,adacc vēnisset|venio|v3s,subjplpf,cumsubj , magistrum|magister|acc ōrāvit|oro|v3s,perf ut|ut2|indcmd,seq sē|se|acc,pers versūs|versus|accpl,decl4 facere|facio|inf docēret|doceo|v3s,subjimpf,indcmd,seq ; magister|magister|nom , quī|qui|nom,rel ipse|ipse|nom poēta|poeta|nom erat|sum|esse,impf , laetus|laetus|adj,nom respondit|respondeo|v3s,perf sē|se|acc,pers,indst id|is|acc,isea,indst libenter|libenter| factūrum|facio|futptc,acc,futinf,inf6,indst esse|sum|inf,futinf,indst .','The next day Gaius, when he had come to school, begged the master to teach him to make verses; the master, who was a poet himself, gladly answered that he would do it with pleasure.'],
['« Prīmum|primum| » inquit|inquit| « tibi|tu|dat,pers,datag discendum|disco|gerv,pass,nom est|sum|esse quae|quis|nompl,quis syllabae|syllaba|nompl,metrum longae|longus|adj,nompl,metrum sint|sum|esse,subjpr,indq,v3p et|et|conj quae|quis|nompl,quis brevēs|brevis|adj,nompl,decl3,metrum . Syllaba|syllaba|nom,metrum longa|longus|adj,nom,metrum est|sum|esse , sī|si| vōcālem|vocalis|acc,decl3 longam|longus|adj,acc habet|habeo|v3s , ut|ut| ‹ mā › in|in|inabl ‹ māter › , aut|aut| sī|si| post|post|adacc vōcālem|vocalis|acc,decl3 duae|duo|adj,nompl cōnsonantēs|consonans|nompl,decl3 sequuntur|sequor|dep,v3p , ut|ut| ‹ ar › in|in|inabl ‹ arma › . »','"First," he said, "you must learn which syllables are long and which short. A syllable is long if it has a long vowel, like \'mā\' in \'māter\', or if two consonants follow the vowel, like \'ar\' in \'arma\'."'],
['« Diphthongī|diphthongus|nompl quoque|quoque| longae|longus|adj,nompl,metrum sunt|sum|esse,v3p , ut|ut| ‹ ae › in|in|inabl ‹ Trōiae › ; brevis|brevis|adj,nom,decl3,metrum autem|autem| est|sum|esse syllaba|syllaba|nom,metrum ‹ pa › in|in|inabl ‹ pater › , nam|nam| vōcālis|vocalis|nom,decl3 brevis|brevis|adj,nom,decl3 est|sum|esse et|et|conj ūna|unus|adj,nom sōla|solus|adj,nom cōnsonāns|consonans|nom,decl3 sequitur|sequor|dep,v3s . »','"Diphthongs are long too, like \'ae\' in \'Trōiae\'; but the syllable \'pa\' in \'pater\' is short, for the vowel is short and only one consonant follows."'],
['« Ex|ex|prepabl syllabīs|syllaba|ablpl,prepabl,metrum pedēs|pes|nompl,decl3 fīunt|fio|v3p : dactylus|dactylus|nom,hexam ūnam|unus|adj,acc syllabam|syllaba|acc,metrum longam|longus|adj,acc,metrum et|et|conj duās|duo|adj,accpl brevēs|brevis|adj,accpl,decl3,metrum habet|habeo|v3s , ut|ut| ‹ Mārcule › ; spondēus|spondeus|nom,hexam duās|duo|adj,accpl longās|longus|adj,accpl,metrum , ut|ut| ‹ mātrem › . »','"From syllables, feet are made: a dactyl has one long syllable and two short ones, like \'Mārcule\'; a spondee has two long ones, like \'mātrem\'."'],
['« Hexameter|hexameter|nom,hexam , quō|qui|abl,rel Vergilius|vergilius|nom et|et|conj Ennius|ennius|nom ūsī|utor|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,v3p,perfpass , sex|sex|num pedēs|pes|accpl,decl3 habet|habeo|v3s : quīntus|quintus|adj,ordn,nom pēs|pes|nom,decl3 ferē|fere| dactylus|dactylus|nom,hexam est|sum|esse , sextus|sextus3|adj,ordn,nom spondēus|spondeus|nom,hexam ; cēterī|ceteri|adj,nompl aut|aut| dactylī|dactylus|nompl,hexam aut|aut| spondēī|spondeus|nompl,hexam esse|sum|inf possunt|possum|poss,v3p . »','"The hexameter, which Vergil and Ennius used, has six feet: the fifth foot is usually a dactyl, the sixth a spondee; the others can be either dactyls or spondees."'],
['Tum|tum| magister|magister|nom prīmum|primus|adj,ordn,acc versum|versus|acc,decl4,hexam Aenēidis|aeneis|gen,decl3 in|in|inabl tabulā|tabula|inabl scrīpsit|scribo|v3s,perf , ‹ Arma|arma|accpl virumque|vir|acc,que canō|cano|v1s , Trōiae|troia|gen quī|qui|nom,rel prīmus|primus|adj,ordn,nom ab|ab|prepabl ōrīs|ora|ablpl,prepabl › , et|et|conj Gāium|gaius|acc iussit|iubeo|v3s,perf syllabās|syllaba|accpl,metrum numerāre|numero|inf et|et|conj pedēs|pes|accpl,decl3 dīvidere|divido|inf .','Then the master wrote the first line of the Aeneid on the board, "Arms and the man I sing, who first from the shores of Troy", and told Gaius to count the syllables and divide the feet.'],
['Gāius|gaius|nom , cum|cum|cumsubj digitīs|digitus|ablpl,ablmeans syllabās|syllaba|accpl,metrum diū|diu| numerāvisset|numero|v3s,subjplpf,cumsubj , respondit|respondeo|v3s,perf prīmum|primus|adj,ordn,acc et|et|conj secundum|secundus|adj,ordn,acc pedem|pes|acc,decl3,indst dactylōs|dactylus|accpl,hexam,indst esse|sum|inf,indst , tertium|tertius|adj,ordn,acc et|et|conj quārtum|quartus|adj,ordn,acc spondēōs|spondeus|accpl,hexam,indst , quīntum|quintus|adj,ordn,acc dactylum|dactylus|acc,hexam , sextum|sextus3|adj,ordn,acc spondēum|spondeus|acc,hexam . Magister|magister|nom : « Rēctē|recte| ! Ingenium|ingenium|acc habēs|habeo|v2s . »','Gaius, when he had counted the syllables on his fingers for a long time, answered that the first and second feet were dactyls, the third and fourth spondees, the fifth a dactyl, the sixth a spondee. The master: "Right! You have talent."']],
comp:[
['Quid Gāius magistrum ōrāvit?',['Ut sē versūs facere docēret.','Ut sibi librum daret.','Ut domum īre licēret.'],'g:indcmd'],
['Quandō syllaba longa est?',['Sī vōcālem longam habet aut sī duae cōnsonantēs sequuntur.','Semper, sī in prīmā parte verbī est.','Sī vōcālis brevis est et ūna cōnsonāns sequitur.'],'g:metrum'],
['Cūr syllaba "pa" in "pater" brevis est?',['Vōcālis brevis est et ūna sōla cōnsonāns sequitur.','Diphthongum habet, ut "ae" aut "au".','Duae cōnsonantēs sequuntur, "t" et "r".'],'g:metrum'],
['Quid est dactylus?',['Pēs ex ūnā syllabā longā et duābus brevibus.','Pēs ex duābus syllabīs longīs factus.','Pēs ex syllabā brevī et longā.'],'g:hexam'],
['Quot pedēs hexameter habet?',['Sex.','Quīnque.','Septem.'],'g:hexam']],
form:[
['Syllaba "ar" in "arma" ___ est.',['longa','brevis','dactylus'],'g:metrum','The syllable "ar" in "arma" is long.'],
['Syllaba "pa" in "pater" ___ est.',['brevis','longa','spondēus'],'g:metrum','The syllable "pa" in "pater" is short.'],
['"Mārcule" est ___.',['dactylus','spondēus','hexameter'],'g:hexam','"Mārcule" is a dactyl.'],
['In hexametrō sextus pēs ferē ___ est.',['spondēus','dactylus','pentameter'],'g:hexam','In a hexameter the sixth foot is usually a spondee.']],
prod:[
['Quid est spondēus? (duae syllabae longae)',[['duas','longas'],['duae','longae']],'Pēs ex duābus syllabīs longīs.','g:hexam','What is a spondee?'],
['Quot pedēs habet hexameter? (sex)',[['sex']],'Sex pedēs.','g:hexam','How many feet does a hexameter have?'],
['Quid Gāiō discendum est? (syllabae longae, brevēs)',[['longae'],['breves']],'Quae syllabae longae sint et quae brevēs.','g:metrum','What must Gaius learn?']]},

{title:'Gāius poēta',svg:SVG34d,
sents:[
['Domum|domus|acc,domus regressus|regredior|dep,perf,perfpass,nom,deptemp , Gāius|gaius|nom statim|statim| versūs|versus|accpl,decl4 dē|de|prepabl Ferōce|ferox|abl,prepabl facere|facio|inf coepit|coepi|v3s,perf,coepi ; diū|diu| cōgitābat|cogito|v3s,impf , digitīs|digitus|ablpl,ablmeans syllabās|syllaba|accpl,metrum numerābat|numero|v3s,impf , multa|multus|adj,accpl verba|verbum|accpl scrībēbat|scribo|v3s,impf et|et|conj iterum|iterum| dēlēbat|deleo|v3s,impf .','Having returned home, Gaius at once began to make verses about Ferox; he thought for a long time, counted syllables on his fingers, wrote many words and rubbed them out again.'],
['Prīmum|primum| hunc|hic|acc,hic versum|versus|acc,decl4 scrīpsit|scribo|v3s,perf : ‹ Ferōx|ferox|nom canis|canis|nom,decl3 noster|noster|adj,nom magnus|magnus|adj,nom est|sum|esse › ; sed|sed|conj cum|cum|cumsubj syllabās|syllaba|accpl,metrum numerāvisset|numero|v3s,subjplpf,cumsubj , intellēxit|intellego|v3s,perf eum|is|acc,isea,indst nūllō|nullus|adj,abl modō|modus|abl hexametrum|hexameter|acc,hexam,indst esse|sum|inf,indst .','First he wrote this line: "Ferox our dog is big"; but when he had counted the syllables, he realised that it was in no way a hexameter.'],
['Tandem|tandem| , cum|cum|cumsubj iam|iam| nox|nox|nom,decl3 appropinquāret|appropinquo|v3s,subjimpf,cumsubj , duōs|duo|adj,accpl versūs|versus|accpl,decl4 fēcit|facio|v3s,perf , quōs|qui|accpl,rel avō|avus|dat magnā|magnus|adj,abl cum|cum|prepabl glōriā|gloria|abl,prepabl recitāvit|recito|v3s,perf : ‹ Nocte|nox|abl,time,decl3 Ferōx|ferox|nom tacitus|tacitus|adj,nom mēnsam|mensa|acc petit|peto|v3s atque|atque| culīnam|culina|acc ; māne|mane| nihil|nihil|nom restat|resto|v3s : plēnus|plenus|adj,nom at|at| ille|ille|nom iacet|iaceo|v3s . ›','At last, when night was already approaching, he made two lines, which he recited to Grandfather with great pride: "By night Ferox silently goes for the table and the kitchen; in the morning nothing is left: but he lies there, full."'],
['Avus|avus|nom , cum|cum|cumsubj versūs|versus|accpl,decl4 audīvisset|audio|v3s,subjplpf,cumsubj , rīsit|rideo|v3s,perf : « Optimē|bene|adv ! Prīmus|primus|adj,ordn,nom versus|versus|nom,decl4 hexameter|hexameter|nom,hexam est|sum|esse , secundus|secundus|adj,ordn,nom pentameter|pentameter|nom,eleg ; tālēs|talis|adj,nompl,decl3 duo|duo|adj,nompl versūs|versus|nompl,decl4 distichon|distichon|nom,eleg vocantur|voco|pass3,v3p , quō|qui|abl,rel poētae|poeta|nompl in|in|inabl epigrammatīs|epigramma|ablpl,inabl,neut3 ūtuntur|utor|dep,v3p . »','Grandfather, when he had heard the lines, laughed: "Excellent! The first line is a hexameter, the second a pentameter; two such lines are called a couplet, which poets use in epigrams."'],
['Mārcus|marcus|nom , quī|qui|nom,rel versūs|versus|accpl,decl4 nōn|non|conj intellegēbat|intellego|v3s,impf , rogāvit|rogo|v3s,perf num|num2|indq Ferōx|ferox|nom ipse|ipse|nom eōs|is|accpl,isea audīre|audio|inf vellet|volo|volo,v3s,subjimpf,indq ; tum|tum| canem|canis|acc,decl3 vocāvit|voco|v3s,perf , quī|qui|nom,rel , cum|cum|cumsubj nōmen|nomen|acc,neut3 suum|suus|adj,acc,suus audīvisset|audio|v3s,subjplpf,cumsubj , laetus|laetus|adj,nom caudam|cauda|acc mōvit|moveo|v3s,perf .','Marcus, who did not understand the lines, asked whether Ferox himself wanted to hear them; then he called the dog, which, when it had heard its name, happily wagged its tail.'],
['Claudia|claudia|nom : « Sī|si|condirr Ferōx|ferox|nom legere|lego|inf posset|possum|poss,v3s,subjimpf,condirr , tē|tu|acc,pers semper|semper| amāret|amo|v3s,subjimpf,condirr ; nunc|nunc| tantum|tantum| cēnam|cena|acc tuam|tuus|adj,acc amat|amo|v3s ! » Gāius|gaius|nom versūs|versus|accpl,decl4 in|in|inabl libellō|libellus|inabl sub|sub|prepabl titulō|titulus|abl,prepabl ‹ Dē|de|prepabl Ferōce|ferox|abl,prepabl › scrīpsit|scribo|v3s,perf , et|et|conj sīc|sic| prīmum|primus|adj,ordn,nom epigramma|epigramma|nom,neut3 eius|is|gen,isea factum|facio|perf,pass,perfpass,nom est|sum|esse,perfpass .','Claudia: "If Ferox could read, he would always love you; as it is, he only loves your dinner!" Gaius wrote the lines in his little book under the title "On Ferox", and so his first epigram was made.']],
comp:[
['Quid Gāius intellēxit, cum syllabās prīmī versūs numerāvisset?',['Eum nūllō modō hexametrum esse.','Eum optimum esse hexametrum.','Eum pentametrum esse, nōn hexametrum.'],'g:hexam'],
['Quandō Gāius duōs versūs fēcit?',['Cum iam nox appropinquāret.','Māne, priusquam ad lūdum iit.','In lūdō, dum magister dormit.'],'g:cumsubj'],
['Quid est distichon?',['Hexameter et pentameter.','Duo hexametrī sine pentametrō.','Versus sex pedum.'],'g:eleg'],
['Quid Mārcus rogāvit?',['Num Ferōx versūs audīre vellet.','Quid esset hexameter et pentameter.','Cūr Gāius tam diū rīdēret.'],'g:indq'],
['Quid Ferōx faceret, sī legere posset?',['Gāium semper amāret.','Cēnam relinqueret.','Versūs faceret.'],'g:condirr']],
form:[
['Prīmus versus hexameter est, secundus ___.',['pentameter','spondēus','dactylus'],'g:eleg','The first line is a hexameter, the second a pentameter.'],
['Tālēs duo versūs ___ vocantur.',['distichon','dactylī','syllabae'],'g:eleg','Two such lines are called a couplet.'],
['Cum syllabās ___, intellēxit.',['numerāvisset','numerāvit','numerat'],'g:subjplpf','When he had counted the syllables, he realised.'],
['Sī Ferōx legere posset, tē semper ___.',['amāret','amat','amāvit'],'g:condirr','If Ferox could read, he would always love you.']],
prod:[
['Quid est distichon? (hexameter, pentameter)',[['hexameter'],['pentameter']],'Hexameter et pentameter.','g:eleg','What is a couplet?'],
['Quid Mārcus rogāvit? (velle)',[['vellet']],'Rogāvit num Ferōx versūs audīre vellet.','g:indq','What did Marcus ask?'],
['Quō titulō Gāius versūs scrīpsit? (Dē Ferōce)',[["feroce"]],'Sub titulō "Dē Ferōce".','v:titulus','Under what title did Gaius write the lines?']]}
]}
});

Object.assign(M.cards,{
cm:{t:'Syllables, feet and metre',h:`<p>A syllable is <b>long</b> (—) if its vowel is long (<span class="lat">mā-ter</span>), if it is a diphthong (<span class="lat">Trō-iae</span>), or if two consonants follow its vowel (<span class="lat">ar-ma</span>). Otherwise it is <b>short</b> (∪): <span class="lat">pa-ter</span>.</p>
<p>Feet: <b class="lat">dactylus</b> — ∪ ∪ (<span class="lat">Mārcule</span>); <b class="lat">spondēus</b> — — (<span class="lat">mātrem</span>).</p>
<p><b class="lat">Hexameter</b> (6 feet):</p>
<p class="lat">Ar-ma vi- | rum-que ca- | nō, Trō- | iae quī | prī-mus ab | ō-rīs</p>
<p class="lat">— ∪ ∪ | — ∪ ∪ | — — | — — | — ∪ ∪ | — —</p>
<p><b class="lat">Pentameter</b>: — ∪ ∪ | — ∪ ∪ | — ‖ — ∪ ∪ | — ∪ ∪ | —. Hexameter + pentameter = <b class="lat">distichon</b> (elegiac couplet):</p>
<p class="lat">Noc-te Fe- | rōx ta-ci- | tus mēn- | sam pe-ti- | t‿at-que cu- | lī-nam;<br>mā-ne ni- | hil res- | tat: ‖ plē-nus at | il-le ia- | cet.</p>
<p>A final vowel before a word beginning with a vowel is usually dropped (<i>elīsiō</i>): <span class="lat">petit atque</span> is read <span class="lat">peti-tatque</span>.</p>`}});
Object.assign(M.ck,{metrum:'cm',hexam:'cm',eleg:'cm'});
M.pairs.push(
['The syllable "ar" in "arma" is long.','Syllaba "ar" longa est.','Syllaba "ar" brevis est.','g:metrum','Two consonants (r, m) follow the vowel, so the syllable is long by position.'],
['A dactyl: one long, two short.','Dactylus: — ∪ ∪','Dactylus: — —','g:hexam','— — is a spondee.']);
M.trans.push(
['Name the foot: "Mārcule" (— ∪ ∪).','Mārcule',['dactylus'],'g:hexam'],
['Name the foot: "mātrem" (— —).','mātrem',['spondēus','spondeus'],'g:hexam']);
})();
