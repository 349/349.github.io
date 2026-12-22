/* Latina Viva: chapters VI–X, second sections. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky,house,rose}=A;
const sheep=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="22" rx="26" ry="4" fill="#000" opacity=".15"/><path d="M-14 8 v14 M10 8 v14" stroke="#3b2a20" stroke-width="5"/><ellipse cx="0" cy="0" rx="24" ry="15" fill="#f6f1e6"/><circle cx="-12" cy="-6" r="9" fill="#fff"/><circle cx="6" cy="-9" r="9" fill="#fff"/><ellipse cx="26" cy="-4" rx="9" ry="7" fill="#3b2a20"/></g>`;
const SVG6b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A gate in Rome's city wall: a master rides a horse with slaves behind him, Titus greets his friend Rufus, and a bad-tempered man stands far off">${sky('r6','#f3b27a','#fde3c2')}<rect y="250" width="800" height="90" fill="#c79f78"/><rect x="0" y="90" width="800" height="160" fill="#cdb59a"/>${[...Array(16)].map((_,i)=>`<rect x="${i*50}" y="74" width="30" height="20" fill="#cdb59a"/>`).join('')}<path d="M330 250 V150 Q400 90 470 150 V250Z" fill="#5a4030"/>
<g transform="translate(150 200)"><ellipse cx="0" cy="40" rx="50" ry="6" fill="#000" opacity=".15"/><path d="M-34 10 v34 M-20 12 v32 M22 12 v32 M34 10 v34" stroke="#6e4127" stroke-width="7"/><ellipse cx="0" cy="0" rx="46" ry="20" fill="#8c5a36"/><path d="M40 -6 l28 -26 l10 8 l-24 30z" fill="#8c5a36"/></g>${fig(150,90,.8,'#f6f1e6','#e0b48e','#8a6a4a')}${fig(60,160,.75,'#8c6a4a','#b98258','#2b2018')}
${fig(520,140,.95,'#3d7fbf','#c98f68','#2b2018')}${fig(590,140,.95,'#7d8c5a','#d39d76','#7a3b1e')}${fig(560,180,.65,'#e0a32a','#d39d76','#3b2a20')}${fig(740,170,.6,'#4a4a4a','#b98258','#1a1a1a')}</svg>`;
const SVG7b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Claudia cries at an empty table while Aurelia comforts her; outside in the garden Ferox lies with the ring between his paws">${sky('l7','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="430" y="40" width="370" height="300" fill="#8db15a"/><rect x="420" y="40" width="14" height="300" fill="#8c5a36"/>
<rect x="120" y="200" width="200" height="16" fill="#8c5a36"/><rect x="130" y="216" width="10" height="70" fill="#6e4127"/><rect x="300" y="216" width="10" height="70" fill="#6e4127"/><circle cx="270" cy="194" r="12" fill="#c9d6e2" stroke="#8a8a8a" stroke-width="3"/>
${fig(200,150,.8,'#f4ead9','#e0b48e','#6b3a1e')}<path d="M192 172 q-4 10 0 16 M208 172 q4 10 0 16" stroke="#3d7fbf" stroke-width="3" fill="none"/>${fig(110,120,1,'#b2442d','#e0b48e','#4a2a18')}${dog(620,290,.75)}<circle cx="590" cy="312" r="8" fill="none" stroke="#e0a32a" stroke-width="4"/>${[700,740,770].map((x,i)=>rose(x,236,i%2?'#d23a34':'#f4f1e8')).join('')}</svg>`;
const SVG8b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At Lucius's counter Titus and Gaius look at gems and rings; Lucius holds up a necklace; coins lie on the counter">${sky('p8','#f3dcc4','#fbefe2')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="0" y="60" width="800" height="16" fill="#8c5a36"/>
<rect x="300" y="200" width="420" height="24" fill="#8c5a36"/><rect x="310" y="224" width="12" height="70" fill="#6e4127"/><rect x="698" y="224" width="12" height="70" fill="#6e4127"/>${[350,400,450].map((x,i)=>`<circle cx="${x}" cy="192" r="9" fill="none" stroke="#e0a32a" stroke-width="4"/><circle cx="${x}" cy="183" r="4" fill="${['#2f9fbf','#d23a34','#5cae4a'][i]}"/>`).join('')}${[560,580,600].map(x=>`<ellipse cx="${x}" cy="196" rx="10" ry="4" fill="#c9c9c9" stroke="#8a8a8a"/>`).join('')}
${fig(640,100,1.05,'#556b7d','#c98f68','#2b2018')}<path d="M600 120 Q640 170 680 120" stroke="#e0a32a" stroke-width="4" fill="none"/><circle cx="640" cy="150" r="7" fill="#2f9fbf"/>${fig(170,110,1.05,'#3d7fbf','#c98f68','#2b2018')}${fig(250,160,.78,'#e0a32a','#d39d76','#3b2a20')}</svg>`;
const SVG9b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A valley between hills with a stream; one small sheep stands on a mountain under dark clouds while a wolf bares its teeth and Ferox runs up barking; the shepherd and the children search below">${sky('o9','#9aa8b4','#e4ecef')}${[[560,60],[640,50],[720,64]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="70" ry="22" fill="#6d7680"/>`).join('')}<path d="M440 260 L640 80 L800 230 V340 H440Z" fill="#7d8c5a"/><path d="M0 240 Q200 200 460 250 V340 H0Z" fill="#8db15a"/><path d="M0 300 Q200 270 420 300 T800 320 V340 H0Z" fill="#3d7fbf" opacity=".7"/>
${sheep(630,100,.7)}<g transform="translate(700 126)"><path d="M-24 6 l-8 16 M-10 8 v16 M14 8 v16 M26 4 l8 16" stroke="#555" stroke-width="5"/><ellipse cx="0" cy="0" rx="32" ry="12" fill="#7d7d7d"/><path d="M-28 -8 l-22 -4 l6 12z" fill="#7d7d7d"/><path d="M-46 -6 l4 4 l4 -4" stroke="#fff" stroke-width="2" fill="none"/></g>${dog(560,190,.6)}
${fig(120,130,1,'#8c6a4a','#b98258','#3b2a20')}${fig(220,160,.78,'#e0a32a','#d39d76','#3b2a20')}${fig(290,164,.76,'#f4ead9','#e0b48e','#6b3a1e')}</svg>`;
const SVG10b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A tall tree in the garden with a nest of small birds on a thin branch; Gaius falls from the tree holding a bird while Claudia shouts and Publius comes running">${sky('a10','#9fcde8','#eaf5f6')}<rect y="250" width="800" height="90" fill="#8db15a"/><rect x="330" y="80" width="30" height="180" fill="#6e4127"/><circle cx="345" cy="70" r="80" fill="#4f8a35"/><circle cx="300" cy="50" r="40" fill="#5f9c43"/>
<path d="M360 130 L520 110" stroke="#6e4127" stroke-width="7"/><path d="M470 100 q20 18 40 0" fill="#8c5a36" stroke="#6e4127" stroke-width="3"/>${[478,494].map(x=>`<circle cx="${x}" cy="98" r="6" fill="#e0a32a"/>`).join('')}
<g transform="rotate(-35 470 190)">${fig(470,150,.75,'#e0a32a','#d39d76','#3b2a20')}</g>${fig(620,150,.8,'#f4ead9','#e0b48e','#6b3a1e')}${fig(150,120,1.05,'#7d8c5a','#d9a77f','#d8d8d8')}${dog(720,290,.65)}</svg>`;
Object.assign(M.lex,{
oculus:['oculus, -ī m.','oculīs vidēmus','eye'],
lacrima:['lacrima, -ae f.','aqua ex oculīs','tear'],
speculum:['speculum, -ī n.','in speculō nōs vidēmus','mirror'],
osculum:['ōsculum, -ī n.','quod māter fīliae dat','kiss'],
plenus:['plēnus, -a, -um (+ gen.)','nōn vacuus','full (of)'],
formosus:['fōrmōsus, -a, -um','pulcher','beautiful'],
exspecto:['exspectō, -āre','manēre dum aliquis venit','wait for'],
claudo:['claudō, claudere','nōn aperīre','close, shut'],
verto:['vertō, vertere','in aliam partem movēre','turn'],
nonne:['nōnne?','"est" exspectat','surely? (expects "yes")'],
illic:['illīc','in illō locō','there'],
pretium:['pretium, -ī n.','quantī rēs cōnstat','price'],
sestertius:['sēstertius, -ī m.','nummus; IV sēstertiī = I dēnārius','sesterce (coin)'],
tantus:['tantus, -a, -um','tam magnus; tantī: tantō pretiō','so great; tantī: at such a price'],
satis:['satis','nōn parum','enough'],
monstro:['mōnstrō, -āre','ostendere','show, point out'],
ostendo:['ostendō, ostendere','vidēre facere','show'],
accipio:['accipiō, accipere','capere quod datur','receive, accept'],
aspicio:['aspiciō, aspicere','spectāre','look at'],
abeo:['abeō, abīre','discēdere','go away'],
medius:['medius, -a, -um','in mediō','middle'],
digitus:['digitus, -ī m.','in manū sunt quīnque digitī','finger'],
collum:['collum, -ī n.','inter caput et corpus','neck'],
orno:['ōrnō, -āre','pulchrum facere','decorate, adorn'],
campus:['campus, -ī m.','terra plāna','plain, field'],
herba:['herba, -ae f.','ovēs herbam edunt','grass'],
rivus:['rīvus, -ī m.','fluvius parvus','stream'],
mons:['mōns, montis m.','terra alta','mountain'],
vallis:['vallis, -is f.','inter montēs','valley'],
umbra:['umbra, -ae f.','ubi sōl nōn lūcet','shade, shadow'],
nubes:['nūbēs, -is f.','in caelō; aquam dat','cloud'],
panis:['pānis, -is m.','cibus ex frūmentō','bread'],
dens:['dēns, dentis m.','dentibus edimus','tooth'],
timor:['timor, -ōris m.','metus','fear'],
clamor:['clāmor, -ōris m.','vōx magna','shout, cry'],
erro:['errō, -āre','viam nōn scīre','wander, stray'],
quaero:['quaerō, quaerere','reperīre temptāre','look for'],
reperio:['reperiō, -īre','invenīre','find'],
bibo:['bibō, bibere','aquam in ōs dare','drink'],
duco:['dūcō, dūcere','sēcum ferre (ad locum)','lead'],
supra:['suprā + acc.','nōn sub','above'],
ipse:['ipse, ipsa, ipsum','nōn alius','himself, herself; the very'],
dum:['dum','eō tempore quō','while'],
ramus:['rāmus, -ī m.','pars arboris','branch'],
nidus:['nīdus, -ī m.','casa avis','nest'],
ascendo:['ascendō, ascendere','sursum īre','climb'],
cado:['cadō, cadere','ad terram īre','fall'],
sustineo:['sustineō, -ēre','tenēre nē cadat','hold up, support'],
ludo:['lūdō, lūdere','sine labōre sē dēlectāre','play'],
vivus:['vīvus, -a, -um','nōn mortuus','alive'],
mortuus:['mortuus, -a, -um','nōn vīvus','dead'],
perterritus:['perterritus, -a, -um','timōris plēnus','terrified'],
nemo:['nēmō','nūllus homō','nobody'],
enim:['enim','nam','for, indeed'],
ergo:['ergō','itaque','therefore'],
necesse:['necesse est','fierī dēbet','it is necessary'],
nunc:['nunc','hōc tempore','now'],
deinde:['deinde','posteā','then, next']
});
M.prep.push('supra');
M.rw=Object.assign(M.rw||{},{
c6:{parts:[{keep:1},{title:'In urbe',svg:SVG6b,
sents:[
['Circum|circum| Rōmam|roma|acc est|sum|esse mūrus|murus|nom magnus|magnus|adj ; in|in|inabl mūrō|murus|inabl multae|multus|adj,nompl portae|porta|nompl sunt|sum|esse .','Around Rome there is a great wall; in the wall there are many gates.'],
['Titus|titus|nom et|et|conj Gāius|gaius|nom per|per| portam|porta|acc in|in| urbem|urbs|acc intrant|intro|v3p .','Titus and Gaius go through a gate into the city.'],
['Ante|ante| portam|porta|acc multī|multus|adj,nompl equī|equus|nompl et|et|conj plaustra|plaustrum|nompl sunt|sum|esse .','In front of the gate there are many horses and carts.'],
['Dominus|dominus|nom ab|ab|prepabl equō|equus|abl,agent vehitur|veho|pass3 ; servī|servus|nompl post|post| dominum|dominus|acc ambulant|ambulo|v3p .','A master is carried by a horse; slaves walk behind the master.'],
['Apud|apud| portam|porta|acc Titus|titus|nom amīcum|amicus|acc videt|video|v3s : Rūfus|rufus|nom vocātur|voco|pass3 .','At the gate Titus sees a friend: he is called Rufus.'],
['Rūfus|rufus|nom vir|vir|nom bonus|bonus|adj est|sum|esse , nōn|non|conj malus|malus|adj .','Rufus is a good man, not a bad one.'],
['Rūfus|rufus|nom rogat|rogo|v3s : « Unde|unde| venit|venio|v3s puer|puer|nom ? » Titus|titus|nom respondet|respondeo|v3s : « Puer|puer|nom Ostiā|ostia|abl,town venit|venio|v3s . »','Rufus asks: "Where does the boy come from?" Titus answers: "The boy comes from Ostia."'],
['« Quō|quo| it|eo|v3s puer|puer|nom ? » « Ad|ad|adacc forum|forum|acc,adacc it|eo|v3s . »','"Where is the boy going?" "He is going to the forum."'],
['In|in|inabl forō|forum|inabl inter|inter| multōs|multus|adj,accpl virōs|vir|accpl procul|procul| stat|sto|v3s vir|vir|nom malus|malus|adj , inimīcus|inimicus|nom Titī|titus|gen .','In the forum, far off among many men, stands a bad man, an enemy of Titus.'],
['Inimīcus|inimicus|nom piscēs|piscis|accpl Titī|titus|gen nōn|non|conj emit|emo|v3s , sed|sed|conj Rūfus|rufus|nom multōs|multus|adj,accpl emit|emo|v3s .','The enemy does not buy Titus\'s fish, but Rufus buys many.'],
['Vesperī|vesperi| Gāius|gaius|nom fessus|fessus|adj est|sum|esse ; equō|equus|abl,ablmeans Rūfī|rufus|gen Ostiam|ostia|acc,town vehitur|veho|pass3 .','In the evening Gaius is tired; he rides back to Ostia on Rufus\'s horse.'],
['Aut|aut| ambulat|ambulo|v3s aut|aut| vehitur|veho|pass3 Gāius|gaius|nom : hodiē|hodie| vehitur|veho|pass3 !','Gaius either walks or rides: today he rides!']],
comp:[
['Quid est circum Rōmam?',['Mūrus magnus.','Fluvius parvus.','Hortus.'],'v:murus'],
['Quis est Rūfus?',['Amīcus Titī.','Inimīcus Titī.','Servus.'],'v:amicus'],
['Quōmodo Gāius Ostiam redit?',['Equō vehitur.','Ambulat.','Nāve vehitur.'],'g:pass3 v:veho']],
form:[
['Titus et Gāius per ___ in urbem intrant.',['portam','porta','portā'],'v:porta g:acc','Titus and Gaius go through the gate into the city.'],
['Dominus ab equō ___.',['vehitur','vehit','vehunt'],'g:pass3 v:veho','The master is carried by a horse.'],
['Servī ___ dominum ambulant.',['post','sine','ex'],'v:post','The slaves walk behind the master.']],
prod:[
['Unde venit puer?',[['ostia']],'Puer Ostiā venit.','g:town','Where does the boy come from?']]}]},
c7:{parts:[{keep:1},{title:'Lacrimae',svg:SVG7b,
sents:[
['Claudia|claudia|nom speculum|speculum|acc tenet|teneo|v3s et|et|conj ānulum|anulus|acc suum|suus|adj,acc,suus spectat|specto|v3s .','Claudia holds a mirror and looks at her ring.'],
['In|in|inabl speculō|speculum|inabl Claudia|claudia|nom oculōs|oculus|accpl suōs|suus|adj,accpl,suus et|et|conj ānulum|anulus|acc videt|video|v3s : puella|puella|nom fōrmōsa|formosus|adj est|sum|esse !','In the mirror Claudia sees her eyes and the ring: she is a beautiful girl!'],
['Claudia|claudia|nom ānulum|anulus|acc in|in|inabl mēnsā|mensa|inabl pōnit|pono|v3s et|et|conj ex|ex|prepabl casā|casa|abl,prepabl exit|exeo|v3s .','Claudia puts the ring on the table and goes out of the house.'],
['Ferōx|ferox|nom ānulum|anulus|acc videt|video|v3s ; ānulus|anulus|nom eī|is|dat,isea placet|placeo|v3s .','Ferox sees the ring; the ring pleases him.'],
['Ferōx|ferox|nom ānulum|anulus|acc capit|capio|v3s et|et|conj in|in| hortum|hortus|acc currit|curro|v3s .','Ferox grabs the ring and runs into the garden.'],
['Claudia|claudia|nom redit|redeo|v3s : mēnsa|mensa|nom vacua|vacuus|adj est|sum|esse ! Ubi|ubi| est|sum|esse ānulus|anulus|nom eius|is|gen,isea ?','Claudia comes back: the table is empty! Where is her ring?'],
['Oculī|oculus|nompl Claudiae|claudia|gen lacrimārum|lacrima|gen plēnī|plenus|adj,nompl sunt|sum|esse .','Claudia\'s eyes are full of tears.'],
['Aurēlia|aurelia|nom fīliae|filia|dat ōsculum|osculum|acc dat|do|v3s : « Nōnne|nonne| ānulus|anulus|nom in|in|inabl casā|casa|inabl est|sum|esse ? »','Aurelia gives her daughter a kiss: "Surely the ring is in the house?"'],
['Claudia|claudia|nom respondet|respondeo|v3s : « Ānulus|anulus|nom neque|neque| in|in|inabl mēnsā|mensa|inabl neque|neque| in|in|inabl casā|casa|inabl est|sum|esse ! »','Claudia answers: "The ring is neither on the table nor in the house!"'],
['Gāius|gaius|nom ōstium|ostium|acc aperit|aperio|v3s et|et|conj in|in|inabl hortō|hortus|inabl Ferōcem|ferox|acc videt|video|v3s .','Gaius opens the door and sees Ferox in the garden.'],
['Ferōx|ferox|nom sub|sub|prepabl rosīs|rosa|abl,ablpl,prepabl iacet|iaceo|v3s ; illīc|illic| ānulus|anulus|nom quoque|quoque| est|sum|esse !','Ferox is lying under the roses; the ring is there too!'],
['Gāius|gaius|nom ānulum|anulus|acc sūmit|sumo|v3s et|et|conj sorōrī|soror|dat dat|do|v3s . Claudia|claudia|nom ānulum|anulus|acc vertit|verto|v3s et|et|conj rīdet|rideo|v3s .','Gaius picks up the ring and gives it to his sister. Claudia turns the ring and laughs.'],
['Gāius|gaius|nom ōstium|ostium|acc claudit|claudo|v3s : nunc|nunc| Ferōx|ferox|nom in|in|inabl hortō|hortus|inabl cibum|cibus|acc exspectat|exspecto|v3s .','Gaius shuts the door: now Ferox waits in the garden for his food.']],
comp:[
['Quid Claudia in speculō videt?',['Oculōs suōs et ānulum.','Ferōcem in hortō.','Mātrem suam.'],'v:speculum g:suus'],
['Quis ānulum capit?',['Ferōx.','Gāius.','Aurēlia.'],'v:capio g:isea'],
['Cūr oculī Claudiae lacrimārum plēnī sunt?',['Ānulus eius abest.','Ferōx eam pulsat.','Māter īrāta est.'],'v:lacrima v:plenus'],
['Ubi est ānulus?',['Sub rosīs, apud Ferōcem.','In mēnsā, ante speculum.','In casā, apud Aurēliam.'],'v:illic'],
['Quid Aurēlia fīliae dat?',['Ōsculum.','Ānulum.','Speculum.'],'v:osculum g:dat']],
form:[
['Claudia ānulum ___ spectat.',['suum','eius','suam'],'g:suus','Claudia looks at her (own) ring.'],
['Ubi est ānulus ___?',['eius','suus','eī'],'g:isea','Where is her ring?'],
['Aurēlia ___ ōsculum dat.',['fīliae','fīliam','fīlia'],'g:dat','Aurelia gives her daughter a kiss.'],
['Oculī Claudiae lacrimārum ___ sunt.',['plēnī','plēnae','plēnus'],'g:adj v:plenus','Claudia\'s eyes are full of tears.']],
prod:[
['Quid Gāius sorōrī dat?',[['ānulum']],'Gāius sorōrī ānulum dat.','g:dat g:acc','What does Gaius give his sister?'],
['Ubi Ferōx iacet?',[['sub','rosis']],'Ferōx sub rosīs iacet.','g:prepabl g:ablpl','Where is Ferox lying?']]}]},
c8:{parts:[{keep:1},{title:'Pretium',svg:SVG8b,
sents:[
['Hodiē|hodie| diēs|dies|nom nātālis|natalis|adj Aurēliae|aurelia|gen est|sum|esse ; Titus|titus|nom dōnum|donum|acc quaerit|quaero|v3s .','Today is Aurelia\'s birthday; Titus is looking for a present.'],
['Titus|titus|nom cum|cum|prepabl Gāiō|gaius|abl,prepabl ad|ad|adacc tabernam|taberna|acc,adacc Lūciī|lucius|gen it|eo|v3s .','Titus goes with Gaius to Lucius\'s shop.'],
['Lūcius|lucius|nom Titō|titus|dat gemmās|gemma|accpl mōnstrat|monstro|v3s : « Hae|hic|nompl,hic gemmae|gemma|nompl pulchrae|pulcher|adj,nompl sunt|sum|esse . »','Lucius shows Titus some gems: "These gems are beautiful."'],
['Titus|titus|nom gemmās|gemma|accpl aspicit|aspicio|v3s et|et|conj rogat|rogo|v3s : « Quantī|quantus|price cōnstat|consto|v3s haec|hic|nom,hic gemma|gemma|nom ? »','Titus looks at the gems and asks: "How much does this gem cost?"'],
['« Haec|hic|nom,hic gemma|gemma|nom centum|centum|num sēstertiīs|sestertius|abl,ablpl,price cōnstat|consto|v3s . »','"This gem costs a hundred sesterces."'],
['Titus|titus|nom : « Pretium|pretium|nom magnum|magnus|adj est|sum|esse ! Pecūnia|pecunia|nom mea|meus|adj nōn|non|conj satis|satis| est|sum|esse . »','Titus: "The price is high! My money is not enough."'],
['Lūcius|lucius|nom alium|alius|adj,acc ānulum|anulus|acc ostendit|ostendo|v3s , quī|qui|nom,rel vīgintī|viginti|num sēstertiīs|sestertius|abl,ablpl,price cōnstat|consto|v3s .','Lucius shows another ring, which costs twenty sesterces.'],
['Gāius|gaius|nom ānulum|anulus|acc in|in|inabl digitō|digitus|inabl mediō|medius|adj,inabl pōnit|pono|v3s : ānulus|anulus|nom digitum|digitus|acc ōrnat|orno|v3s .','Gaius puts the ring on his middle finger: the ring adorns the finger.'],
['Titus|titus|nom vīgintī|viginti|num sēstertiōs|sestertius|accpl dat|do|v3s ; Lūcius|lucius|nom pecūniam|pecunia|acc accipit|accipio|v3s .','Titus gives twenty sesterces; Lucius receives the money.'],
['Lūcius|lucius|nom illam|ille|acc,hic gemmam|gemma|acc , quae|qui|nom,rel centum|centum|num sēstertiīs|sestertius|abl,ablpl,price cōnstat|consto|v3s , in|in|inabl collō|collum|inabl suō|suus|adj,inabl,suus pōnit|pono|v3s .','Lucius puts that gem, which costs a hundred sesterces, on his own neck.'],
['Titus|titus|nom rīdet|rideo|v3s : « Satis|satis| est|sum|esse ! » et|et|conj cum|cum|prepabl Gāiō|gaius|abl,prepabl abit|abeo|v3s .','Titus laughs: "Enough!" and goes off with Gaius.'],
['Aurēlia|aurelia|nom ānulum|anulus|acc accipit|accipio|v3s et|et|conj laeta|laetus|adj est|sum|esse : ānulus|anulus|nom tantī|tantus|price nōn|non|conj cōnstat|consto|v3s , sed|sed|conj eī|is|dat,isea placet|placeo|v3s .','Aurelia receives the ring and is happy: the ring does not cost so much, but it pleases her.']],
comp:[
['Quid Titus quaerit?',['Dōnum Aurēliae.','Piscēs.','Gladium.'],'v:quaero v:donum'],
['Quantī cōnstat gemma pulchra?',['Centum sēstertiīs.','Vīgintī sēstertiīs.','Decem dēnāriīs.'],'g:price v:sestertius'],
['Cūr Titus gemmam nōn emit?',['Pretium magnum est.','Gemma foeda est.','Lūcius eam nōn vēndit.'],'v:pretium v:satis'],
['Quis pecūniam accipit?',['Lūcius.','Titus.','Gāius.'],'v:accipio'],
['Ubi Lūcius gemmam pōnit?',['In collō suō.','In digitō Gāiī.','In mēnsā.'],'v:collum g:suus']],
form:[
['Haec gemma centum ___ cōnstat.',['sēstertiīs','sēstertiōs','sēstertiī'],'g:price','This gem costs a hundred sesterces.'],
['___ gemmae pulchrae sunt.',['Hae','Haec','Hī'],'g:hic','These gems are beautiful.'],
['Lūcius ___ ānulum ostendit.',['alium','alius','aliud'],'v:alius g:acc','Lucius shows another ring.'],
['Lūcius ___ gemmam in collō suō pōnit.',['illam','ille','illa'],'g:hic g:acc','Lucius puts that gem on his own neck.']],
prod:[
['Quantī cōnstat ānulus Aurēliae?',[['viginti','sestertiis']],'Vīgintī sēstertiīs cōnstat.','g:price g:num','How much does Aurelia\'s ring cost?'],
['Quid Lūcius accipit?',[['pecuniam'],['sestertios']],'Lūcius pecūniam accipit.','g:acc v:accipio','What does Lucius receive?']]}]},
c9:{parts:[{keep:1},{title:'Ovis errat',svg:SVG9b,
sents:[
['Ūna|unus|num ovis|ovis|nom,decl3 parva|parvus|adj ā|ab|prepabl grege|grex|abl,prepabl,decl3 errat|erro|v3s .','One small sheep strays from the flock.'],
['Dum|dum| pāstor|pastor|nom,decl3 sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 dormit|dormio|v3s , ovis|ovis|nom,decl3 per|per| campum|campus|acc ad|ad|adacc rīvum|rivus|acc,adacc it|eo|v3s .','While the shepherd sleeps under a tree, the sheep goes across the field to the stream.'],
['Ovis|ovis|nom,decl3 herbam|herba|acc edit|edo|v3s et|et|conj aquam|aqua|acc rīvī|rivus|gen bibit|bibo|v3s .','The sheep eats grass and drinks the water of the stream.'],
['Deinde|deinde| ovis|ovis|nom,decl3 per|per| vallem|vallis|acc,decl3 ad|ad|adacc montem|mons|acc,adacc,decl3 errat|erro|v3s .','Then the sheep wanders through the valley to the mountain.'],
['Suprā|supra| montem|mons|acc,decl3 nūbēs|nubes|nompl,decl3 nigrae|niger|adj,nompl sunt|sum|esse ; sōl|sol|nom,decl3 nōn|non|conj lūcet|luceo|v3s , et|et|conj umbra|umbra|nom magna|magnus|adj est|sum|esse .','Above the mountain there are black clouds; the sun is not shining, and the shade is deep.'],
['Pāstor|pastor|nom,decl3 ovēs|ovis|accpl,decl3 numerat|numero|v3s : ūna|unus|num abest|absum|v3s !','The shepherd counts his sheep: one is missing!'],
['Pāstor|pastor|nom,decl3 ovem|ovis|acc,decl3 quaerit|quaero|v3s ; Gāius|gaius|nom et|et|conj Claudia|claudia|nom ipsī|ipse|nompl quoque|quoque| quaerunt|quaero|v3p .','The shepherd looks for the sheep; Gaius and Claudia themselves look too.'],
['In|in|inabl campō|campus|inabl et|et|conj in|in|inabl valle|vallis|inabl,decl3 ovem|ovis|acc,decl3 quaerunt|quaero|v3p , sed|sed|conj nōn|non|conj reperiunt|reperio|v3p .','They look for the sheep in the field and in the valley, but they do not find it.'],
['Subitō|subito| clāmōrem|clamor|acc,decl3 audiunt|audio|v3p : « Bē ! Bē ! »','Suddenly they hear a cry: "Baa! Baa!"'],
['Ovis|ovis|nom,decl3 in|in|inabl monte|mons|inabl,decl3 est|sum|esse ; ante|ante| ovem|ovis|acc,decl3 lupus|lupus|nom dentēs|dens|accpl,decl3 ostendit|ostendo|v3s !','The sheep is on the mountain; in front of the sheep a wolf is showing its teeth!'],
['Ovis|ovis|nom,decl3 timōris|timor|gen,decl3 plēna|plenus|adj est|sum|esse .','The sheep is full of fear.'],
['Ferōx|ferox|nom ad|ad|adacc lupum|lupus|acc,adacc currit|curro|v3s et|et|conj lātrat|latro|v3s ; lupus|lupus|nom in|in| silvam|silva|acc fugit|fugio|v3s .','Ferox runs at the wolf and barks; the wolf flees into the forest.'],
['Pāstor|pastor|nom,decl3 ovem|ovis|acc,decl3 ad|ad|adacc gregem|grex|acc,adacc,decl3 dūcit|duco|v3s et|et|conj Ferōcī|ferox|dat,decl3 pānem|panis|acc,decl3 dat|do|v3s .','The shepherd leads the sheep to the flock and gives Ferox some bread.']],
comp:[
['Quid facit pāstor dum ovis errat?',['Sub arbore dormit.','Ovēs numerat.','Lupum fugat.'],'v:dum v:erro'],
['Ubi ovis aquam bibit?',['In rīvō.','In monte.','In silvā.'],'v:rivus v:bibo'],
['Ubi pāstor et līberī ovem nōn reperiunt?',['In campō et in valle.','In monte, ubi lupus est.','In silvā et in monte.'],'v:reperio g:decl3'],
['Quis lupum fugat?',['Ferōx.','Pāstor.','Gāius.'],'v:lupus'],
['Quid pāstor Ferōcī dat?',['Pānem.','Herbam.','Aquam.'],'v:panis g:dat']],
form:[
['Ovis per ___ ad montem errat.',['vallem','vallis','valle'],'g:decl3','The sheep wanders through the valley to the mountain.'],
['Lupus ___ ostendit.',['dentēs','dēns','dentium'],'g:decl3 g:accpl','The wolf shows its teeth.'],
['Ovis timōris ___ est.',['plēna','plēnus','plēnum'],'g:adj v:plenus','The sheep is full of fear.'],
['Pāstor Ferōcī ___ dat.',['pānem','pānis','pāne'],'g:decl3 g:acc','The shepherd gives Ferox bread.']],
prod:[
['Quid ovis edit?',[['herbam']],'Ovis herbam edit.','g:acc v:herba','What does the sheep eat?'],
['Ubi est ovis?',[['in','monte']],'Ovis in monte est.','g:inabl g:decl3','Where is the sheep?']]}]},
c10:{parts:[{keep:1},{title:'Avis capta',svg:SVG10b,
sents:[
['In|in|inabl hortō|hortus|inabl est|sum|esse arbor|arbor|nom,decl3 magna|magnus|adj ; in|in|inabl rāmō|ramus|inabl est|sum|esse nīdus|nidus|nom .','In the garden there is a big tree; on a branch there is a nest.'],
['In|in|inabl nīdō|nidus|inabl sunt|sum|esse avēs|avis|nompl,decl3 parvae|parvus|adj,nompl , quae|qui|nompl,rel volāre|volare|inf nōn|non|conj possunt|possum|poss .','In the nest there are little birds, which cannot fly.'],
['Gāius|gaius|nom avem|avis|acc,decl3 capere|capio|inf vult|volo|v3s et|et|conj in|in| arborem|arbor|acc,decl3 ascendit|ascendo|v3s .','Gaius wants to catch a bird and climbs into the tree.'],
['Claudia|claudia|nom clāmat|clamo|v3s : « Gāī|gaius|voc , venī|venio|imp ! Rāmus|ramus|nom parvus|parvus|adj puerum|puer|acc sustinēre|sustineo|inf nōn|non|conj potest|possum|poss ! »','Claudia shouts: "Gaius, come! The branch is small; it can\'t hold a boy!"'],
['Sed|sed|conj Gāius|gaius|nom nōn|non|conj audit|audio|v3s : iam|iam| avem|avis|acc,decl3 in|in|inabl manū|manus|inabl tenet|teneo|v3s .','But Gaius does not listen: he already holds a bird in his hand.'],
['Subitō|subito| Gāius|gaius|nom ex|ex|prepabl arbore|arbor|abl,prepabl,decl3 cadit|cado|v3s !','Suddenly Gaius falls out of the tree!'],
['Gāius|gaius|nom in|in|inabl terrā|terra|inabl iacet|iaceo|v3s ; Claudia|claudia|nom perterrita|perterritus|adj est|sum|esse .','Gaius lies on the ground; Claudia is terrified.'],
['Claudia|claudia|nom frātrem|frater|acc,indst mortuum|mortuus|adj,acc,indst esse|sum|inf,indst putat|puto|v3s !','Claudia thinks that her brother is dead!'],
['Sed|sed|conj Gāius|gaius|nom vīvus|vivus|adj est|sum|esse ; rīdet|rideo|v3s et|et|conj avem|avis|acc,decl3 ostendit|ostendo|v3s .','But Gaius is alive; he laughs and shows the bird.'],
['Avis|avis|nom,decl3 quoque|quoque| vīva|vivus|adj est|sum|esse , sed|sed|conj perterrita|perterritus|adj : volāre|volare|inf nōn|non|conj potest|possum|poss .','The bird is alive too, but terrified: it cannot fly.'],
['Pūblius|publius|nom venit|venio|v3s : « Necesse|necesse| est|sum|esse avem|avis|acc,indst,decl3 ad|ad|adacc mātrem|mater|acc,adacc,decl3 suam|suus|adj,acc,suus redīre|redeo|inf,indst . »','Publius comes: "The bird must go back to its mother."'],
['« Avis|avis|nom,decl3 enim|enim| in|in|inabl caelō|caelum|inabl , nōn|non|conj in|in|inabl manū|manus|inabl , vīvere|vivo|inf vult|volo|v3s . »','"For a bird wants to live in the sky, not in a hand."'],
['Ergō|ergo| Pūblius|publius|nom avem|avis|acc,decl3 in|in| nīdum|nidus|acc pōnit|pono|v3s . Nēmō|nemo| iam|iam| īrātus|iratus|adj est|sum|esse ; Ferōx|ferox|nom lūdere|ludo|inf vult|volo|v3s .','So Publius puts the bird into the nest. Nobody is angry any more; Ferox wants to play.']],
comp:[
['Quid Gāius capere vult?',['Avem.','Piscem.','Rāmum.'],'g:inf v:volo'],
['Cūr Claudia perterrita est?',['Gāius ex arbore cadit.','Lupus in hortō est.','Avis cantat.'],'v:cado v:perterritus'],
['Quid Claudia putat?',['Frātrem mortuum esse.','Avem volāre posse.','Pūblium venīre.'],'g:indst v:mortuus'],
['Ubi avis vīvere vult?',['In caelō.','In manū.','In casā.'],'v:vivo g:inf'],
['Quis avem in nīdum pōnit?',['Pūblius.','Gāius.','Claudia.'],'v:nidus']],
form:[
['Gāius avem capere ___.',['vult','volunt','velle'],'v:volo g:inf','Gaius wants to catch the bird.'],
['Rāmus puerum ___ nōn potest.',['sustinēre','sustinet','sustinent'],'g:inf g:poss','The branch cannot hold the boy.'],
['Claudia frātrem mortuum ___ putat.',['esse','est','sunt'],'g:indst','Claudia thinks that her brother is dead.'],
['Necesse est avem ad mātrem suam ___.',['redīre','redit','redeunt'],'g:indst g:inf','The bird must go back to its mother.']],
prod:[
['Potestne avis perterrita volāre?',[['non','potest']],'Nōn potest; volāre nōn potest.','g:poss g:inf','Can the frightened bird fly?'],
['Quid Claudia putat?',[['mortuum','esse']],'Claudia frātrem mortuum esse putat.','g:indst','What does Claudia think?']]}]}
});
})();
