/* Latina Viva: chapter XXII (Ad portam), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG22a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Early morning at the farm gate: Marcus and Rufus go out carrying fishing rods and a basket; Ferox follows; Aurelia calls from the door">${sky('l22a','#f6d9a8','#fdf2dc')}<path d="M0 240 q400 -40 800 0 v100 h-800z" fill="#8fb35a"/><rect x="40" y="110" width="250" height="140" fill="#e2c9a0"/><path d="M28 114 l135 -60 l135 60z" fill="#b3261e"/><rect x="140" y="170" width="50" height="80" fill="#6e4127"/>
${fig(165,160,.6,'#8e5a9a','#e0b48e','#3b2a20')}<rect x="330" y="170" width="12" height="90" fill="#6e4127"/><rect x="430" y="170" width="12" height="90" fill="#6e4127"/><path d="M342 190 h88 M342 220 h88" stroke="#8c5a36" stroke-width="6"/>
${fig(540,170,.6,'#5a6a7a','#e0b48e','#3b2a20')}${fig(610,165,.62,'#7d8c5a','#c98f68','#3b2a20')}<path d="M560 200 l70 -110 M632 196 l60 -120" stroke="#6e4127" stroke-width="3"/><rect x="590" y="232" width="34" height="22" fill="#c9a46d" stroke="#8c5a36"/>${dog(700,300,.55)}</svg>`;
const SVG22b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A stranger with a pack and a staff stands outside the farm gate; the farm's big dog barks behind the gate; Grandfather comes out with a stick">${sky('l22b','#bfe0f2','#eef7fb')}<path d="M0 240 q400 -30 800 0 v100 h-800z" fill="#9ab86a"/><rect x="330" y="150" width="14" height="110" fill="#6e4127"/><rect x="470" y="150" width="14" height="110" fill="#6e4127"/><path d="M344 175 h126 M344 215 h126" stroke="#8c5a36" stroke-width="7"/>
${fig(620,120,.8,'#6a5a7a','#c98f68','#2b2018')}<rect x="650" y="150" width="34" height="46" rx="6" fill="#8a6a3a"/><path d="M590 150 l-10 120" stroke="#6e4127" stroke-width="5"/>${dog(410,300,.75)}${fig(200,110,.85,'#8a6a4a','#c98f68','#e8e8e8')}<path d="M230 150 l40 70" stroke="#6e4127" stroke-width="5"/></svg>`;
const SVG22c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Under a tree Grandfather writes four forms of a verb on a wax tablet for Claudia and Gaius: videō, vidēre, vīdī, vīsum">${sky('l22c','#bfe0f2','#eef7fb')}<path d="M0 230 q400 -30 800 0 v110 h-800z" fill="#8fb35a"/><rect x="640" y="90" width="20" height="150" fill="#6e4127"/><circle cx="650" cy="80" r="80" fill="#4f7d32"/>
<rect x="200" y="60" width="380" height="130" fill="#c9a46d" stroke="#8c5a36" stroke-width="6"/><rect x="212" y="72" width="356" height="106" fill="#d8b66a"/><text x="230" y="140" font-family="Georgia,serif" font-size="30" fill="#4a2f1c">videō · vidēre · vīdī · vīsum</text>
${fig(120,140,.85,'#8a6a4a','#c98f68','#e8e8e8')}${fig(300,210,.55,'#c0392b','#e0b48e','#3b2a20')}${fig(420,210,.56,'#7d8c5a','#e0b48e','#3b2a20')}</svg>`;

Object.assign(M.gr,{
supine:['Supine','-tum after verbs of going (piscātum it, he goes fishing); -tū with adjectives (mīrābile dictū).',3],
iste:['iste, ista, istud','"that … of yours", often scornful: quis est iste?',3],
foris:['forīs, forās','outside (place) and out (motion): forīs manet, forās exit.',3],
quin:['quīn?','why not…? come on!: quīn venīs? quīn tacēs?',3],
pparts:['Principal parts','The four forms of a verb: videō, vidēre, vīdī, vīsum.',3]});
M.ln=Object.assign(M.ln||{},{supine:'Supīnum',iste:'iste, ista, istud',foris:'forīs, forās',quin:'quīn',pparts:'Fōrmae prīncipālēs verbī'});

Object.assign(M.lex,{
accedo:['accēdere','prope venīre','to come near'],
accurro:['accurrere','ad aliquem currere','to run up'],
aureus:['aureus, -a, -um','ex aurō factus','golden'],
culina:['culīna, -ae f.','locus ubi cibus parātur','kitchen'],
ferociter:['ferōciter','ferōcī modō','fiercely'],
futurum:['futūrum, -ī n.','tempus quod veniet','future (tense)'],
imperfectum:['imperfectum, -ī n.','tempus praeteritum quō aliquid fīēbat','imperfect (tense)'],
impono:['impōnere','in aliquā rē pōnere','to put on'],
infinitivus:['īnfīnītīvus, -ī m.','fōrma verbī in -re','infinitive'],
latratus:['lātrātus, -ūs m.','vōx canis','barking'],
mature:['mātūrē','prīmā hōrā, nōn sērō','early'],
nitor:['nītī','corpus in aliquā rē pōnere ut stet','to lean on'],
participium:['participium, -ī n.','fōrma verbī quae ut adiectīvum dēclīnātur','participle'],
perfectum:['perfectum, -ī n.','tempus praeteritum quō aliquid factum est','perfect (tense)'],
praesens:['praesēns, -entis','quod nunc est','present'],
principalis:['prīncipālis, -e','prīmus, maximī mōmentī','principal'],
probo:['probāre','ostendere vērum esse','to prove'],
regula:['rēgula, -ae f.','lēx quam omnēs sequuntur','rule'],
scindo:['scindere','in partēs dīvidere','to tear'],
solvo:['solvere','pecūniam dare quae dēbētur','to pay'],
supinum:['supīnum, -ī n.','fōrma verbī in -tum, -tū','supine'],
umerus:['umerus, -ī m.','pars corporis inter collum et bracchium','shoulder'],
piscor:['piscārī','piscēs capere','to fish'],
foris:['forīs','extrā domum (ubi?)','outside'],
foras:['forās','ex domō (quō?)','out, outdoors'],
iste:['iste, ista, istud','ille quem tū vidēs (saepe cum contemptū)','that (of yours)'],
quin:['quīn?','cūr nōn?','why not?; (after nōn dubitō, nōn dubium est) that, but that'],
antea:['anteā','ante hoc tempus','before, previously'],
prius:['prius','ante, prīmum','before, first'],
harundo:['harundō, -inis f.','virga longa quā piscēs capiuntur','fishing rod, reed'],
corbis:['corbis, -is f.','vās ex virgīs factum','basket'],
hamus:['hāmus, -ī m.','ferrum acūtum quō piscis capitur','hook'],
esca:['ēsca, -ae f.','cibus quō piscēs capiuntur','bait'],
vermis:['vermis, -is m.','bēstiola longa sine pedibus','worm'],
viator:['viātor, -ōris m.','quī iter facit','traveller'],
sarcina:['sarcina, -ae f.','onus quod viātor portat','pack, bundle'],
baculum:['baculum, -ī n.','virga quā senex nītitur','staff, stick'],
ianua:['iānua, -ae f.','ōstium domūs','door'],
pulso2:['pulsāre','ferīre, ad iānuam: iānuam pulsāre','to knock'],
latro2:['latrō, -ōnis m.','vir malus quī rēs aliēnās rapit','robber'],
fur:['fūr, fūris m.','quī clam rēs aliēnās capit','thief'],
mirabilis:['mīrābilis, -e','quod mīrārī oportet','wonderful, amazing'],
miror:['mīrārī','oculīs apertīs spectāre et nōn intellegere','to wonder at'],
horribilis:['horribilis, -e','quī timōrem facit','dreadful'],
memoria:['memoria, -ae f.','vīs meminisse','memory'],
forma2:['fōrma, -ae f.','modus quō verbum scrībitur','form'],
merx:['merx, mercis f.','rēs quae vēnditur','goods, wares'],
cultellus:['cultellus, -ī m.','parvus gladius ad cibum secandum','little knife'],
pecten:['pecten, -inis m.','quō capillī ōrnantur','comb'],
speculum:['speculum, -ī n.','in eō faciem tuam vidēs','mirror'],
cupio:['cupere','valdē velle','to desire'],
mendax:['mendāx, -ācis','quī nōn vērum dīcit','lying, liar']});

M.ch.push({id:'c22',title:'Ad portam',svg:SVG22a,sents:[['Ad|ad|adacc portam|porta|acc,adacc .','At the gate.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c22:{parts:[{title:'Piscātum īmus',svg:SVG22a,
sents:[
['Prīmā|primus|adj,ordn,abl lūce|lux|abl,time,decl3 Rūfus|rufus|nom ad|ad|adacc iānuam|ianua|acc,adacc vīllae|villa|gen venit|venio|v3s et|et|conj Mārcum|marcus|acc vocat|voco|v3s : « Mārce|marcus|voc , surge|surgo|imp , nam|nam| piscātum|piscor|supine,acc īmus|eo|v1p ! »','At first light Rufus comes to the farmhouse door and calls Marcus: "Marcus, get up, for we are going fishing!"'],
['Mārcus|marcus|nom , quī|qui|nom,rel anteā|antea| numquam|numquam| tam|tam| mātūrē|mature|adv surrēxit|surgo|v3s,perf , statim|statim| ē|ex|prepabl lectō|lectus|abl,prepabl surgit|surgo|v3s et|et|conj vestem|vestis|acc,decl3 induit|induo|v3s .','Marcus, who had never got up so early before, at once gets out of bed and puts on his clothes.'],
['« Quō|quo| īs|eo|v2s , Mārce|marcus|voc ? » ex|ex|prepabl cubiculō|cubiculum|abl,prepabl clāmat|clamo|v3s māter|mater|nom,decl3 , quae|qui|nom,rel sonum|sonus|acc audīvit|audio|v3s,perf , « nōndum|nondum| sōl|sol|nom,decl3 ortus|orior|dep,perf,perfpass,nom est|sum|esse,perfpass ! » Mārcus|marcus|nom autem|autem| respondet|respondeo|v3s sē|se|acc,pers,indst cum|cum|prepabl Rūfō|rufus|abl,prepabl forās|foras|foris piscātum|piscor|supine,acc īre|eo|inf,indst .','"Where are you going, Marcus?" calls his mother, who heard the noise, from the bedroom; "the sun has not risen yet!" But Marcus answers that he is going out fishing with Rufus.'],
['Rūfus|rufus|nom duās|duo|num,accpl harundinēs|harundo|accpl,decl3 et|et|conj corbem|corbis|acc,decl3 portat|porto|v3s , in|in|inabl quā|qui|rel,inabl sunt|sum|esse hāmī|hamus|nompl et|et|conj vermēs|vermis|nompl,decl3 , quōs|qui|accpl,rel herī|heri| in|in|inabl hortō|hortus|inabl ad|ad|adacc ēscam|esca|acc,adacc collēgit|colligo|v3s,perf .','Rufus carries two fishing rods and a basket, in which are hooks and the worms that he gathered in the garden yesterday for bait.'],
['« Prius|prius| vermem|vermis|acc,decl3 in|in|adacc hāmum|hamus|acc,adacc impōnere|impono|inf oportet|oportet| , » ait|aio|v3s,aio Rūfus|rufus|nom , « deinde|deinde| harundinem|harundo|acc,decl3 in|in|adacc aquam|aqua|acc,adacc dēmittere|demitto|inf et|et|conj tacēre|taceo|inf . »','"First you have to put a worm on the hook," says Rufus, "then lower the rod into the water and be quiet."'],
['Ferōx|ferox|nom , quī|qui|nom,rel forīs|foris|foris ante|ante| iānuam|ianua|acc dormiēbat|dormio|v3s,impf , surgit|surgo|v3s et|et|conj post|post| puerōs|puer|accpl currit|curro|v3s .','Ferox, who was sleeping outside in front of the door, gets up and runs after the boys.'],
['Ad|ad|adacc flūmen|flumen|acc,adacc,neut3 perveniunt|pervenio|v3p , ubi|ubi| Mārcus|marcus|nom anteā|antea| in|in|adacc aquam|aqua|acc,adacc cecidit|cado|v3s,perf ; hodiē|hodie| autem|autem| nōn|non|conj natātum|nato|supine,acc , sed|sed|conj piscātum|piscor|supine,acc vēnērunt|venio|v3p,perf .','They reach the river where Marcus had fallen into the water; but today they have come not to swim but to fish.'],
['Diū|diu| tacitī|tacitus|adj,nompl sedent|sedeo|v3p , dum|dum| aqua|aqua|nom lentē|lente| fluit|fluo|v3s , sed|sed|conj Mārcus|marcus|nom , quī|qui|nom,rel tacēre|taceo|inf nōn|non|conj solet|soleo|v3s , mox|mox| « Quīn|quin|quin piscēs|piscis|nompl,decl3 veniunt|venio|v3p ? » interrogat|interrogo|v3s .','For a long time they sit in silence while the water flows slowly, but Marcus, who is not used to keeping quiet, soon asks: "Why aren\'t the fish coming?"'],
['Rūfus|rufus|nom , quī|qui|nom,rel piscātor|piscator|nom,decl3 perītus|peritus|adj,nom est|sum|esse , respondet|respondeo|v3s piscēs|piscis|accpl,decl3,indst , quī|qui|nompl,rel vōcem|vox|acc,decl3 eius|is|gen,isea audiunt|audio|v3p , fugere|fugio|inf,indst .','Rufus, who is a skilled fisherman, answers that the fish, which hear his voice, run away.'],
['Tandem|tandem| harundō|harundo|nom,decl3 Mārcī|marcus|gen sē|se|acc movet|moveo|v3s , et|et|conj ubi|ubi| Mārcus|marcus|nom eam|is|acc,isea tollit|tollo|v3s , ecce|ecce| ! piscis|piscis|nom,decl3 magnus|magnus|adj in|in|inabl hāmō|hamus|inabl pendet|pendeo|v3s .','At last Marcus\'s rod moves, and when Marcus lifts it, look! a big fish hangs on the hook.'],
['« Piscem|piscis|acc,decl3 cēpī|capio|v1s,perf ! » clāmat|clamo|v3s Mārcus|marcus|nom , quī|qui|nom,rel piscem|piscis|acc,decl3 tam|tam| magnum|magnus|adj,acc numquam|numquam| vīdit|video|v3s,perf , « mīrābile|mirabilis|adj,decl3 vīsū|video|supine,abl est|sum|esse ! » et|et|conj Ferōx|ferox|nom , quī|qui|nom,rel post|post| eum|is|acc,isea stat|sto|v3s , laetus|laetus|adj lātrat|latro|v3s .','"I\'ve caught a fish!" shouts Marcus, who has never seen such a big fish, "it\'s amazing to see!" And Ferox, who is standing behind him, barks happily.'],
['Ante|ante| merīdiem|meridies|acc,decl5 puerī|puer|nompl septem|septem|num piscēs|piscis|accpl,decl3 cēpērunt|capio|v3p,perf , itaque|itaque| laetī|laetus|adj,nompl domum|domus|acc,domus redeunt|redeo|v3p , et|et|conj Mārcus|marcus|nom dīcit|dico|v3s sē|se|acc,indst sōlum|solus|adj,acc,indst quīnque|quinque|num cēpisse|capio|inf,perfinf,indst .','Before midday the boys have caught seven fish, so they go back home happy, and Marcus says that he alone caught five.']],
comp:[
['Cūr Rūfus Mārcum prīmā lūce vocat?',['Piscātum eunt.','Natātum eunt.','Ad forum eunt.'],'g:supine'],
['Quid in corbe est?',['Hāmī et ēsca.','Piscēs.','Pānis et cāseus.'],'v:hamus v:esca'],
['Ubi Ferōx dormiēbat?',['Forīs, ante iānuam.','In cubiculō.','Sub mēnsā.'],'g:foris'],
['Quid prius facere oportet?',['Vermem in hāmum impōnere.','Harundinem in aquam dēmittere.','Piscēs magnā vōce vocāre.'],'v:prius'],
['Cūr piscēs fugiunt, ut Rūfus ait?',['Vōcem Mārcī audiunt.','Ferōcem vident.','Sōl ārdet.'],'g:quin'],
['Quot piscēs puerī cēpērunt?',['Septem.','Quīnque.','Ūnum.'],'g:perf']],
form:[
['Piscātum ___!',['īmus','īvimus','ībimus'],'g:supine','We are going fishing!'],
['Hodiē nōn ___, sed piscātum vēnērunt.',['natātum','natāre','natāvērunt'],'g:supine','Today they came not to swim but to fish.'],
['___ eō, māter.',['Forās','Forīs','Forum'],'g:foris','I\'m going out, mother.'],
['Ferōx ___ ante iānuam dormiēbat.',['forīs','forās','forum'],'g:foris','Ferox was sleeping outside in front of the door.'],
['Mīrābile ___ est!',['vīsū','vīsum','vidēre'],'g:supine','It\'s amazing to see!']],
prod:[
['Quō puerī eunt? (piscārī)',[['piscatum']],'Puerī piscātum eunt.','g:supine','Where are the boys going? (to fish)'],
['Ubi Ferōx dormiēbat?',[['foris']],'Ferōx forīs dormiēbat.','g:foris','Where was Ferox sleeping?'],
['Quot piscēs Mārcus sē cēpisse dīcit?',[['quinque']],'Mārcus sē quīnque cēpisse dīcit.','g:perfinf','How many fish does Marcus say he caught?']]},

{title:'Quis est iste?',svg:SVG22b,
sents:[
['Dum|dum| puerī|puer|nompl piscēs|piscis|accpl,decl3 ad|ad|adacc culīnam|culina|acc,adacc portant|porto|v3p , vir|vir|nom ignōtus|ignotus|adj ad|ad|adacc portam|porta|acc,adacc vīllae|villa|gen accēdit|accedo|v3s .','While the boys carry the fish to the kitchen, an unknown man comes up to the gate of the farm.'],
['Sarcinam|sarcina|acc magnam|magnus|adj,acc in|in|inabl umerīs|umerus|ablpl,inabl portat|porto|v3s , et|et|conj baculō|baculum|abl,ablmeans nītitur|nitor|dep , quia|quia| via|via|nom longa|longus|adj est|sum|esse , et|et|conj vestis|vestis|nom,decl3 eius|is|gen,isea sordida|sordidus|adj et|et|conj scissa|scindo|perf,pass,perfpass,nom est|sum|esse .','He carries a big pack on his shoulders and leans on a staff, because the road is long, and his clothes are dirty and torn.'],
['Canis|canis|nom,decl3 agricolae|agricola|gen , quī|qui|nom,rel Ferōce|ferox|abl,decl3 multō|multus|abl,abldeg maior|magnus|adj,comp,compirr est|sum|esse , ad|ad|adacc portam|porta|acc,adacc currit|curro|v3s et|et|conj ferōciter|ferociter|adv lātrat|latro|v3s .','The farmer\'s dog, which is much bigger than Ferox, runs to the gate and barks fiercely.'],
['Mārcus|marcus|nom ad|ad|adacc Rūfum|rufus|acc,adacc susurrat|susurro|v3s : « Quis|quis|quis est|sum|esse iste|iste|nom,iste , fūr|fur|nom,decl3 an|an| latrō|latro2|nom,decl3 , et|et|conj quid|quis|quis in|in|inabl istā|iste|abl,iste sarcinā|sarcina|inabl portat|porto|v3s ? »','Marcus whispers to Rufus: "Who is that fellow, a thief or a robber, and what is he carrying in that pack of his?"'],
['Avus|avus|nom , quī|qui|nom,rel latrātum|latratus|acc,decl4 audīvit|audio|v3s,perf , forās|foras|foris cum|cum|prepabl baculō|baculum|abl,prepabl venit|venio|v3s et|et|conj virum|vir|acc rogat|rogo|v3s : « Quis|quis|quis es|sum|esse,v2s , homō|homo|voc,decl3 , et|et|conj quid|quis|quis vīs|volo|v2s,volo ? »','Grandfather, who heard the barking, comes out with a stick and asks the man: "Who are you, fellow, and what do you want?"'],
['Vir|vir|nom respondet|respondeo|v3s sē|se|acc,pers,indst viātōrem|viator|acc,decl3,indst esse|sum|inf,indst , nōn|non|conj fūrem|fur|acc,decl3 , et|et|conj mercēs|merx|accpl,decl3 vēnditum|vendo|supine,acc vēnisse|venio|inf,perfinf,indst , nam|nam| vīcīnum|vicinus|acc,indst , in|in|inabl cuius|qui|gen,rel vīllā|villa|inabl anteā|antea| fuit|sum|esse,perf , multa|multus|adj,accpl ā|ab|prepabl sē|se|abl,pers,prepabl ēmisse|emo|inf,perfinf,indst .','The man answers that he is a traveller, not a thief, and has come to sell goods, for the neighbour, at whose farm he was earlier, bought many things from him.'],
['« Iste|iste|nom,iste vīcīnus|vicinus|nom meus|meus|adj omnia|omnis|accpl,decl3 emit|emo|v3s quae|qui|accpl,rel videt|video|v3s , » inquit|inquit|v3s avus|avus|nom , « ego|ego|nom,pers autem|autem| nōn|non|conj tam|tam| stultus|stultus|adj sum|sum|esse,v1s ; sed|sed|conj quid|quis|quis vēndis|vendo|v2s ? »','"That neighbour of mine buys everything he sees," says Grandfather, "but I am not so foolish; so what are you selling?"'],
['Viātor|viator|nom,decl3 sarcinam|sarcina|acc aperit|aperio|v3s et|et|conj mercēs|merx|accpl,decl3 ostendit|ostendo|v3s : cultellōs|cultellus|accpl , pectinēs|pecten|accpl,decl3 , specula|speculum|accpl , ānulōs|anulus|accpl .','The traveller opens his pack and shows his goods: little knives, combs, mirrors, rings.'],
['Claudia|claudia|nom , quae|qui|nom,rel forīs|foris|foris in|in|inabl hortō|hortus|inabl erat|sum|esse,impf , statim|statim| accurrit|accurro|v3s : « Quīn|quin|quin mihi|ego|dat,pers ānulum|anulus|acc emis|emo|v2s , ave|avus|voc ? Iste|iste|nom,iste ānulus|anulus|nom pulcherrimus|pulcher|adj,sup est|sum|esse ! »','Claudia, who was outside in the garden, runs up at once: "Why don\'t you buy me a ring, Grandfather? That ring is very beautiful!"'],
['Avus|avus|nom , quī|qui|nom,rel ānulum|anulus|acc diū|diu| spectat|specto|v3s , « Pulcher|pulcher|adj vidētur|video|pass3 , » inquit|inquit|v3s , « sed|sed|conj nōn|non|conj aureus|aureus|adj est|sum|esse , nam|nam| facile|facilis|adj,decl3 dictū|dico|supine,abl est|sum|esse ‹ aureus|aureus|adj › , difficile|difficilis|adj,decl3 probātū|probo|supine,abl ! »','Grandfather, who looks at the ring for a long time, says: "It looks beautiful, but it is not gold, for it is easy to say \'gold\', hard to prove!"'],
['Viātor|viator|nom,decl3 rīdet|rideo|v3s et|et|conj ānulum|anulus|acc Claudiae|claudia|dat parvō|parvus|abl,price pretiō|pretium|abl,price dat|do|v3s , et|et|conj avus|avus|nom , quī|qui|nom,rel puellam|puella|acc laetam|laetus|adj,acc videt|video|v3s , virō|vir|dat duōs|duo|num,accpl nummōs|nummus|accpl solvit|solvo|v3s et|et|conj pānem|panis|acc,decl3 cum|cum|prepabl cāseō|caseus|abl,prepabl addit|addo|v3s .','The traveller laughs and gives Claudia the ring for a small price, and Grandfather, who sees the girl is happy, pays the man two coins and adds bread and cheese.'],
['Posteā|postea| , ubi|ubi| viātor|viator|nom,decl3 discessit|discedo|v3s,perf , Mārcus|marcus|nom dīcit|dico|v3s eum|is|acc,isea,indst nōn|non|conj fūrem|fur|acc,decl3,indst fuisse|sum|inf,perfinf,indst , sed|sed|conj sē|se|acc,pers,indst eum|is|acc,isea prius|prius| timuisse|timeo|inf,perfinf,indst .','Afterwards, when the traveller has left, Marcus says that he was not a thief, but that at first he was afraid of him.']],
comp:[
['Quid vir ignōtus portat?',['Sarcinam magnam.','Piscēs.','Harundinem.'],'v:sarcina'],
['Quid Mārcus dē virō putat?',['Eum fūrem aut latrōnem esse.','Eum vīcīnum avī esse.','Eum patrem Rūfī esse.'],'g:iste'],
['Cūr viātor vēnit?',['Mercēs vēnditum.','Piscātum.','Cibum petītum.'],'g:supine'],
['Quid vīcīnus avī fēcit?',['Multa ā viātōre ēmit.','Viātōrem pulsāvit.','Nihil ēmit.'],'g:perf'],
['Quid Claudia cupit?',['Ānulum.','Speculum.','Pectinem.'],'v:anulus'],
['Estne ānulus aureus?',['Nōn est, sed pulcher vidētur.','Est, et pretium eius magnum est.','Nēmō scit, nam nēmō eum vīdit.'],'g:supine']],
form:[
['Quis est ___?',['iste','ista','istud'],'g:iste','Who\'s that man?'],
['Quid in ___ sarcinā portat?',['istā','iste','istud'],'g:iste','What is he carrying in that pack of his?'],
['Mercēs ___ vēnī.',['vēnditum','vēndere','vēndidī'],'g:supine','I have come to sell goods.'],
['___ mihi ānulum emis, ave?',['Quīn','Quis','Quod'],'g:quin','Why don\'t you buy me a ring, Grandfather?'],
['Facile ___ est.',['dictū','dictum','dīcere'],'g:supine','It is easy to say.']],
prod:[
['Quid viātor vēndit?',[['merces']],'Viātor mercēs vēndit.','g:supine','What does the traveller sell?'],
['Quid avus dē vīcīnō dīcit? (iste)',[['iste']],'Iste vīcīnus omnia emit quae videt.','g:iste','What does Grandfather say about the neighbour? (iste)'],
['Quid Claudia avum rogat? (quīn)',[['quin','emis']],'Quīn mihi ānulum emis, ave?','g:quin','What does Claudia ask Grandfather? (quīn)']]},

{title:'Videō, vidēre, vīdī, vīsum',svg:SVG22c,
sents:[
['Post|post| merīdiem|meridies|acc,decl5 , dum|dum| sōl|sol|nom,decl3 ārdet|ardeo|v3s , avus|avus|nom līberōs|liberi|accpl sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 docet|doceo|v3s , nam|nam| ōlim|olim| ipse|ipse|nom magister|magister|nom fuit|sum|esse,perf .','After midday, while the sun is blazing, Grandfather teaches the children under a tree, for he was once a teacher himself.'],
['« Hodiē|hodie| , » inquit|inquit|v3s , « fōrmās|forma2|accpl prīncipālēs|principalis|adj,accpl,decl3 verbī|verbum|gen discēmus|disco|v1p,fut , quia|quia| quī|qui|nom,rel eās|is|accpl,isea scit|scio|v3s , omnia|omnis|accpl,decl3 tempora|tempus|accpl,neut3 facile|facile|adv facit|facio|v3s . »','"Today," he says, "we will learn the principal parts of the verb, because whoever knows them makes all the tenses easily."'],
['In|in|inabl tabulā|tabula|inabl quattuor|quattuor|num verba|verbum|accpl scrībit|scribo|v3s : « videō|video|v1s,pparts , vidēre|video|inf,pparts , vīdī|video|v1s,perf,pparts , vīsum|video|supine,acc,pparts . »','On the tablet he writes four words: "videō, vidēre, vīdī, vīsum."'],
['« Ex|ex|prepabl prīmā|primus|adj,ordn,abl fōrmā|forma2|abl,prepabl praesēns|praesens|adj,decl3 fit|fio|v3s , ex|ex|prepabl alterā|alter|abl,uter īnfīnītīvus|infinitivus|nom , imperfectum|imperfectum|nom et|et|conj futūrum|futurum|nom , ex|ex|prepabl tertiā|tertius|adj,ordn,abl perfectum|perfectum|nom , ex|ex|prepabl quārtā|quartus|adj,ordn,abl supīnum|supinum|nom et|et|conj participium|participium|nom , ut|ut| vīsus|video|perf,pass,perfpass,nom . »','"From the first form the present is made; from the second the infinitive, imperfect and future; from the third the perfect; from the fourth the supine and the participle: vīsus."'],
['Claudia|claudia|nom : « Ergō|ergo| ‹ vīsus|video|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass › ex|ex|prepabl quārtā|quartus|adj,ordn,abl fōrmā|forma2|abl,prepabl fit|fio|v3s , ut|ut| ‹ ā|ab|prepabl patre|pater|abl,prepabl,decl3 vīsus|video|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass › ; et|et|conj supīnum|supinum|nom : ‹ Rōmam|roma|acc,town vīsum|video|supine,acc eō|eo|v1s › ! »','Claudia: "So \'vīsus sum\' comes from the fourth form, as in \'ā patre vīsus sum\' (I was seen by Father); and the supine: \'Rōmam vīsum eō\' (I am going to see Rome)!"'],
['Avus|avus|nom : « Optimē|bene|adv,sup,compirr , Claudia|claudia|voc ! Nunc|nunc| tū|tu|nom,pers , Gāī|gaius|voc : quae|qui|nompl sunt|sum|esse fōrmae|forma2|nompl verbī|verbum|gen ‹ capere|capio|inf,pparts › ? »','Grandfather: "Excellent, Claudia! Now you, Gaius: what are the forms of the verb \'capere\'?"'],
['Gāius|gaius|nom diū|diu| cōgitat|cogito|v3s : « Capiō|capio|v1s,pparts , capere|capio|inf,pparts , … capīvī|capio|v1s,perf ? » Avus|avus|nom : « Nōn|non|conj capīvī|capio|v1s,perf , sed|sed|conj cēpī|capio|v1s,perf,pparts , captum|capio|supine,acc,pparts ; hoc|hic|nom,hic memoriā|memoria|abl,ablmeans tenēre|teneo|inf dēbēs|debeo|v2s . »','Gaius thinks for a long time: "Capiō, capere … capīvī?" Grandfather: "Not capīvī, but cēpī, captum; you must keep this in your memory."'],
['« Multa|multus|adj,nompl verba|verbum|nompl perfectum|perfectum|acc suum|suus|adj,acc,suus nōn|non|conj ex|ex|prepabl rēgulā|regula|abl,prepabl faciunt|facio|v3p , ut|ut| faciō|facio|v1s,pparts , fēcī|facio|v1s,perf,pparts , factum|facio|supine,acc,pparts , currō|curro|v1s,pparts , cucurrī|curro|v1s,perf,pparts , cursum|curro|supine,acc,pparts , dō|do|v1s,pparts , dedī|do|v1s,perf,pparts , datum|do|supine,acc,pparts . »','"Many verbs do not make their perfect by the rule: faciō, fēcī, factum; currō, cucurrī, cursum; dō, dedī, datum."'],
['Mārcus|marcus|nom , quī|qui|nom,rel forīs|foris|foris lūdere|ludo|inf māvult|malo|v3s,volo , tabulam|tabula|acc spectat|specto|v3s : « Horribile|horribilis|adj,decl3 dictū|dico|supine,abl ! Quot|quot| verba|verbum|nompl sunt|sum|esse ? »','Marcus, who would rather play outside, looks at the tablet: "Dreadful to say! How many verbs are there?"'],
['Avus|avus|nom rīdet|rideo|v3s : « Mīlia|milia|nompl sunt|sum|esse , sed|sed|conj nōlī|nolo|imp,noli timēre|timeo|inf,noli , nam|nam| cotīdiē|cotidie| pauca|paucus|adj,accpl discēs|disco|v2s,fut , et|et|conj post|post| ūnum|unus|num,acc annum|annus|acc omnia|omnis|accpl,decl3 sciēs|scio|v2s,fut . »','Grandfather laughs: "There are thousands, but don\'t be afraid, for every day you will learn a few, and after one year you will know them all."'],
['« Quīn|quin|quin nunc|nunc| forās|foras|foris īmus|eo|v1p , ave|avus|voc ? » interrogat|interrogo|v3s Mārcus|marcus|nom , quī|qui|nom,rel satis|satis| verbōrum|verbum|gen hodiē|hodie| didicit|disco|v3s,perf .','"Why don\'t we go out now, Grandfather?" asks Marcus, who has learned enough words today.'],
['Avus|avus|nom : « Prius|prius| mihi|ego|dat,pers quattuor|quattuor|num fōrmās|forma2|accpl verbī|verbum|gen ‹ īre|eo|inf,pparts › dīc|dico|imp ! » Mārcus|marcus|nom : « Eō|eo|v1s,pparts , īre|eo|inf,pparts , iī|eo|v1s,perf,pparts , itum|eo|supine,acc,pparts ! Et|et|conj nunc|nunc| forās|foras|foris eō|eo|v1s ! » Et|et|conj currit|curro|v3s .','Grandfather: "First tell me the four forms of the verb \'īre\'!" Marcus: "Eō, īre, iī, itum! And now I\'m going out!" And he runs.']],
comp:[
['Cūr avus bene docet?',['Ōlim ipse magister fuit.','Multōs librōs habet.','Senex est.'],'g:perf'],
['Quae sunt fōrmae prīncipālēs verbī "vidēre"?',['videō, vidēre, vīdī, vīsum','videō, vidēre, vidēvī, vidētum','vīdī, vīsum, vidēre, vīsus'],'g:pparts'],
['Quid significat "Rōmam vīsum eō"?',['I go to see Rome.','Rome was seen by me.','I saw Rome.'],'g:supine'],
['Quid Gāius prāvē dīxit?',['Capīvī prō cēpī.','Capere prō capiō.','Captum prō capere.'],'g:pparts'],
['Quid Mārcus māvult?',['Forīs lūdere.','Verba discere.','Dormīre.'],'g:volo g:foris'],
['Quae sunt fōrmae verbī "īre"?',['eō, īre, iī, itum','eō, īre, ēvī, ētum','īmus, īre, iī, itum'],'g:pparts']],
form:[
['videō, vidēre, vīdī, ___',['vīsum','vidētum','vīdum'],'g:pparts','see, saw, seen'],
['capiō, capere, ___, captum',['cēpī','capīvī','capuī'],'g:pparts','take, took, taken'],
['currō, currere, ___, cursum',['cucurrī','currīvī','currī'],'g:pparts','run, ran'],
['dō, dare, ___, datum',['dedī','dāvī','dī'],'g:pparts','give, gave, given'],
['Horribile ___!',['dictū','dictum','dīcere'],'g:supine','Dreadful to say!']],
prod:[
['Quid est perfectum verbī "facere"?',[['feci']],'faciō, facere, fēcī, factum','g:pparts','What is the perfect of facere?'],
['Quid est supīnum verbī "dare"?',[['datum']],'dō, dare, dedī, datum','g:pparts','What is the supine of dare?'],
['Quō Mārcus īre vult?',[['foras']],'Mārcus forās īre vult.','g:foris','Where does Marcus want to go?']]}]}
});

Object.assign(M.cards,{
sp:{t:'Principal parts; supine; iste; forīs/forās',h:`<p>Every verb has four <b>fōrmae prīncipālēs</b>. Learn them together:</p>
<table class="par lat"><tr><th>praesēns</th><th>īnfīnītīvus</th><th>perfectum</th><th>supīnum</th></tr><tr><td>vocō</td><td>vocāre</td><td>vocāvī</td><td>vocātum</td></tr><tr><td>videō</td><td>vidēre</td><td>vīdī</td><td>vīsum</td></tr><tr><td>capiō</td><td>capere</td><td>cēpī</td><td>captum</td></tr><tr><td>currō</td><td>currere</td><td>cucurrī</td><td>cursum</td></tr><tr><td>dō</td><td>dare</td><td>dedī</td><td>datum</td></tr><tr><td>eō</td><td>īre</td><td>iī</td><td>itum</td></tr></table>
<p>The 1st form gives the present; the 2nd the infinitive, imperfect and future; the 3rd the perfect; the 4th the <b>supīnum</b> and the perfect participle (<span class="lat">vīsus, captus</span>).</p>
<p><b>Supine in -tum</b> after verbs of going = purpose: <span class="lat">piscātum eunt</span> (they go fishing). <b>Supine in -tū</b> with adjectives: <span class="lat">mīrābile vīsū, facile dictū</span>.</p>
<p><b class="lat">iste, ista, istud</b> (declined like ille): "that one by you", often scornful. <b class="lat">forīs</b> outside (where?), <b class="lat">forās</b> out (where to?). <b class="lat">quīn?</b> why not…?</p>`}});
Object.assign(M.ck,{supine:'sp',pparts:'sp',iste:'sp',foris:'sp',quin:'sp'});
M.pairs.push(
['They are going fishing.','Piscātum eunt.','Piscārī eunt.','g:supine','After a verb of going, purpose is the supine in -tum.'],
['He goes outside.','Forās exit.','Forīs exit.','g:foris','Motion out = forās; place outside = forīs.'],
['Who\'s that man (of yours)?','Quis est iste?','Quis est ista?','g:iste','iste is masculine; ista is feminine.']);
M.trans.push(
['Say they came to sell.','Viātor vēnit. Mercēs vēndit.',['Viātor mercēs vēnditum vēnit.','Mercēs vēnditum viātor vēnit.'],'g:supine'],
['Give the four forms of vocāre.','vocāre',['vocō, vocāre, vocāvī, vocātum'],'g:pparts']);
})();
