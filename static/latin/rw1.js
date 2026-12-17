/* Latina Viva: chapters I–V redesigned as two sections each (I.i, I.ii …), each with its own quiz. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky,house,rose}=A;
const lab=(x,y,t,s)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="${s||16}" fill="#3b2a20" letter-spacing="1">${t}</text>`;
const SVG_MAP=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A simple map of the Roman world: Italy with Rome and Ostia on the Tiber, the islands Sicily, Sardinia and Malta, Spain to the west, Greece to the east, and Egypt with the Nile to the south-east"><rect width="800" height="340" fill="#9fcde8"/>
<path d="M0 0 H800 V70 Q700 90 640 80 Q560 60 470 76 Q400 88 330 70 Q240 50 160 72 Q80 90 0 80Z" fill="#e8d7b0"/>
<path d="M0 90 Q60 96 110 120 Q140 170 100 210 Q50 230 0 220Z" fill="#e8d7b0"/>
<path d="M300 72 Q330 96 352 130 Q376 170 410 196 Q432 214 428 232 Q414 236 400 222 Q382 206 360 196 L372 232 Q362 244 352 230 Q336 180 312 150 Q290 118 280 80Z" fill="#e8d7b0"/>
<path d="M340 250 L392 244 L366 274Z" fill="#e8d7b0"/><ellipse cx="262" cy="176" rx="18" ry="34" fill="#e8d7b0"/><circle cx="386" cy="296" r="5" fill="#e8d7b0"/>
<path d="M500 90 Q540 110 552 150 Q560 190 534 214 Q512 196 506 170 Q492 140 480 110Z" fill="#e8d7b0"/>
<path d="M560 300 Q640 270 800 280 V340 H540Z" fill="#e8d7b0"/><path d="M690 340 Q684 312 700 290" stroke="#3d7fbf" stroke-width="4" fill="none"/>
<path d="M326 112 Q318 124 314 132" stroke="#3d7fbf" stroke-width="3" fill="none"/><circle cx="318" cy="126" r="5" fill="#b2302b"/><circle cx="310" cy="134" r="3.5" fill="#3b2a20"/>
${lab(392,178,'ITALIA')}${lab(334,124,'Rōma',13)}${lab(286,142,'Ostia',12)}${lab(366,266,'SICILIA',13)}${lab(262,222,'SARDINIA',13)}${lab(386,318,'Melita',12)}${lab(60,160,'HISPĀNIA',14)}${lab(526,240,'GRAECIA',14)}${lab(640,322,'AEGYPTUS',14)}${lab(724,306,'Nīlus',12)}${lab(400,40,'EURŌPA',18)}${lab(290,104,'Tiberis',11)}</svg>`;
const SVG_DOM=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the forum a master in a white toga and a mistress walk ahead; slaves and maids follow carrying baskets; a man sells books from a table">${sky('d2','#f3dcc4','#fbefe2')}<rect y="250" width="800" height="90" fill="#d8c39a"/><rect x="560" y="70" width="200" height="180" fill="#efe2cc"/>${[580,630,680,730].map(x=>`<rect x="${x}" y="90" width="16" height="160" fill="#fff" opacity=".7"/>`).join('')}<path d="M550 70 L660 30 L770 70Z" fill="#e6d4b4"/>
<rect x="430" y="214" width="120" height="14" fill="#8c5a36"/><rect x="440" y="228" width="8" height="40" fill="#6e4127"/><rect x="532" y="228" width="8" height="40" fill="#6e4127"/>${[446,470,494,518].map((x,i)=>`<rect x="${x}" y="${200-i%2*4}" width="20" height="14" fill="${['#b2302b','#2f6f8f','#7d8c5a','#e0a32a'][i]}"/>`).join('')}${fig(500,140,.85,'#556b7d','#c98f68','#2b2018')}
${fig(120,120,1.1,'#f6f1e6','#e0b48e','#8a6a4a')}${fig(200,124,1.05,'#c2588a','#e0b48e','#4a2a18')}${fig(290,160,.85,'#8c6a4a','#b98258','#2b2018')}${fig(360,162,.82,'#a08a6a','#c98f68','#3b2a20')}<ellipse cx="290" cy="210" rx="22" ry="10" fill="#c79f78"/><ellipse cx="360" cy="212" rx="22" ry="10" fill="#c79f78"/></svg>`;
const SVG_MARC=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In Titus's garden Aulus pushes Claudia, who cries; Gaius runs up angry; Publius and Lucius watch from the house">${sky('m3','#a8d4ec','#eef7f4')}<rect y="230" width="800" height="110" fill="#8db15a"/>${house(560,72)}${[60,90,120,150].map((x,i)=>rose(x,236,i%2?'#d23a34':'#f4f1e8')).join('')}
${fig(330,150,.82,'#2f6f8f','#d9a77f','#2b2018')}${fig(400,156,.78,'#f4ead9','#e0b48e','#6b3a1e')}<path d="M392 176 q-4 10 0 16 M408 176 q4 10 0 16" stroke="#3d7fbf" stroke-width="3" fill="none"/>${fig(230,150,.82,'#e0a32a','#d39d76','#3b2a20')}${fig(640,140,.9,'#7d8c5a','#d9a77f','#d8d8d8')}${fig(710,140,.95,'#556b7d','#c98f68','#2b2018')}${dog(150,290,.6)}</svg>`;
const SVG_COIN=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Titus counts seven coins on a table; Gaius stands silent; Claudia points at Ferox, who has a coin in his mouth">${sky('n4','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>
<rect x="250" y="200" width="300" height="20" fill="#8c5a36"/><rect x="262" y="220" width="12" height="70" fill="#6e4127"/><rect x="526" y="220" width="12" height="70" fill="#6e4127"/>${[290,322,354,386,418,450,482].map(x=>`<ellipse cx="${x}" cy="196" rx="12" ry="5" fill="#e0a32a" stroke="#a87412" stroke-width="2"/>`).join('')}
${fig(400,90,1.05,'#3d7fbf','#c98f68','#2b2018')}${fig(170,150,.82,'#e0a32a','#d39d76','#3b2a20')}${fig(620,150,.8,'#f4ead9','#e0b48e','#6b3a1e')}<path d="M640 196 l40 26" stroke="#e0b48e" stroke-width="6"/>${dog(720,290,.7)}<ellipse cx="752" cy="280" rx="8" ry="4" fill="#e0a32a"/></svg>`;
const SVG_VILLA=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Inside a villa's hall: the mistress sits with two maids, Aurelia and Claudia bring roses, and a wet Ferox runs in through the door">${sky('v5','#f3e6d4','#fbf4ea')}<rect y="250" width="800" height="90" fill="#c9b18e"/>${[80,240,560,720].map(x=>`<rect x="${x}" y="40" width="26" height="210" fill="#f6efe2"/><rect x="${x-6}" y="34" width="38" height="12" fill="#e6d8c0"/>`).join('')}<rect x="330" y="230" width="140" height="20" fill="#6aa0c8" opacity=".7"/>
<rect x="640" y="120" width="70" height="130" fill="#6e4127"/>${fig(160,120,1.05,'#c2588a','#e0b48e','#4a2a18')}${fig(110,150,.82,'#a08a6a','#c98f68','#3b2a20')}${fig(210,152,.8,'#8c6a4a','#b98258','#2b2018')}
${fig(400,120,1.05,'#b2442d','#e0b48e','#4a2a18')}${fig(470,160,.8,'#f4ead9','#e0b48e','#6b3a1e')}${[440,452,464].map(x=>rose(x,190,'#d23a34')).join('')}${dog(620,290,.7)}<path d="M600 300 q10 -6 20 0 q10 6 20 0" stroke="#6aa0c8" stroke-width="3" fill="none"/></svg>`;
Object.assign(M.lex,{
aegyptus:['Aegyptus, -ī f.','terra ubi Nīlus est','Egypt',1],
sparta:['Sparta, -ae f.','oppidum Graecum','Sparta',1],
num2:['num?','"nōn" exspectat','surely not? (expects "no")'],
europa:['Eurōpa, -ae f.','terra ubi Italia est','Europe',1],
tiberis:['Tiberis, -is m.','fluvius Rōmae','the Tiber',1],
nilus:['Nīlus, -ī m.','fluvius Aegyptī','the Nile',1],
sicilia:['Sicilia, -ae f.','īnsula prope Italiam','Sicily',1],
sardinia:['Sardinia, -ae f.','īnsula magna','Sardinia',1],
hispania:['Hispānia, -ae f.','prōvincia Rōmāna','Spain',1],
graecia:['Graecia, -ae f.','terra Graecōrum','Greece',1],
melita:['Melita, -ae f.','īnsula parva','Malta',1],
fluvius:['fluvius, -ī m.','aqua quae fluit: Tiberis, Nīlus','river'],
insula:['īnsula, -ae f.','terra in marī','island'],
imperium:['imperium, -ī n.','multae prōvinciae ūnīus urbis','empire, command'],
provincia:['prōvincia, -ae f.','terra in imperiō Rōmānō','province'],
numerus:['numerus, -ī m.','I, II, III …','number'],
littera:['littera, -ae f.','A, B, C …','letter (of the alphabet)'],
vocabulum:['vocābulum, -ī n.','verbum, nōmen','word'],
graecus:['Graecus, -a, -um','Graeciae','Greek'],
latinus:['Latīnus, -a, -um','Rōmānōrum (lingua)','Latin'],
paucus:['paucī, -ae, -a','nōn multī','few'],
tres:['trēs, tria','III','three'],
servus:['servus, -ī m.','vir quī dominō pāret','slave, servant'],
dominus:['dominus, -ī m.','vir quī servōs habet','master'],
domina:['domina, -ae f.','fēmina quae ancillās habet','mistress (of the house)'],
ancilla:['ancilla, -ae f.','fēmina quae dominae pāret','maid, female slave'],
liber:['liber, librī m.','in librō legimus','book'],
antiquus:['antīquus, -a, -um','nōn novus','old, ancient'],
ceteri:['cēterī, -ae, -a','aliī omnēs','the others, the rest'],
probus:['probus, -a, -um','bonus, nōn improbus','good, honest'],
pulso:['pulsō, -āre','manū ferīre','hit, strike'],
ploro:['plōrō, -āre','lacrimāre','cry'],
quia:['quia','quod (causa)','because'],
hic2:['hīc','in hōc locō','here'],
absum:['absum, abesse','nōn adesse','be away, be missing'],
adsum:['adsum, adesse','hīc esse','be here, be present'],
nummus:['nummus, -ī m.','pecūnia parva','coin'],
quattuor:['quattuor','IV','four'],
septem:['septem','VII','seven'],
octo:['octō','VIII','eight'],
novem:['novem','IX','nine'],
accuso:['accūsō, -āre','culpam dare','accuse, blame'],
taceo:['taceō, -ēre','nihil dīcere','be silent'],
impero:['imperō, -āre','"fac!" dīcere','order, command'],
pareo:['pāreō, -ēre','facere quod imperātur','obey'],
sumo:['sūmō, sūmere','capere','take'],
discedo:['discēdō, discēdere','abīre','go away'],
nullus:['nūllus, -a, -um','nōn ūllus','no, none'],
vacuus:['vacuus, -a, -um','sine rēbus','empty'],
villa:['vīlla, -ae f.','casa magna dominī','country house, villa'],
ostium:['ōstium, -ī n.','per ōstium intrāmus','door'],
fenestra:['fenestra, -ae f.','per fenestram vidēmus','window'],
atrium:['ātrium, -ī n.','prīmus locus magnus in vīllā','atrium, hall'],
cubiculum:['cubiculum, -ī n.','in cubiculō dormīmus','bedroom'],
foedus:['foedus, -a, -um','nōn pulcher','ugly, foul'],
delecto:['dēlectō, -āre','laetum facere','delight, please'],
aperio:['aperiō, -īre','nōn claudere','open'],
murus:['mūrus, -ī m.','circum urbem est','wall'],
porta:['porta, -ae f.','per portam in urbem intrāmus','gate'],
equus:['equus, -ī m.','animal magnum quod virōs vehit','horse'],
veho:['vehō, vehere','portāre (equō, plaustrō, nāve)','carry; passive: ride'],
amicus:['amīcus, -ī m.','vir quem amāmus','friend'],
inimicus:['inimīcus, -ī m.','nōn amīcus','enemy (personal)'],
malus:['malus, -a, -um','nōn bonus','bad, evil'],
fessus:['fessus, -a, -um','quī dormīre cupit','tired'],
rufus:['Rūfus, -ī m.','nōmen virī','Rufus (a name)',1],
unde:['unde?','ex quō locō?','where from?'],
quo:['quō?','ad quem locum?','where to?'],
inter:['inter + acc.','in mediō','between, among'],
per:['per + acc.','ab ūnā parte ad alteram','through'],
circum:['circum + acc.','in orbe','around'],
ante:['ante + acc.','nōn post','in front of, before'],
post:['post + acc.','nōn ante','behind, after'],
apud:['apud + acc.','prope','at, near, at the house of'],
procul:['procul','nōn prope','far away'],
aut:['aut … aut','vel','or; either … or']
});
M.prep.push('inter','per','circum','ante','post','apud');
M.rw=Object.assign(M.rw||{},{
c1:{parts:[
{title:'Ostia et Rōma',svg:SVG_MAP,
sents:[
['Rōma|roma|nom urbs|urbs|nom est|sum|esse .','Rome is a city.'],
['Rōma|roma|nom in|in|inabl Italiā|italia|inabl est|sum|esse ; Italia|italia|nom in|in|inabl Eurōpā|europa|inabl est|sum|esse .','Rome is in Italy; Italy is in Europe.'],
['Rōma|roma|nom urbs|urbs|nom magna|magnus|adj est|sum|esse .','Rome is a big city.'],
['Ostia|ostia|nom quoque|quoque| in|in|inabl Italiā|italia|inabl est|sum|esse . Ostia|ostia|nom nōn|non|conj urbs|urbs|nom , sed|sed|conj oppidum|oppidum|nom est|sum|esse .','Ostia is in Italy too. Ostia is not a city, but a town.'],
['Oppidum|oppidum|nom parvum|parvus|adj est|sum|esse ; urbs|urbs|nom magna|magnus|adj est|sum|esse .','A town is small; a city is big.'],
['Tiberis|tiberis|nom fluvius|fluvius|nom est|sum|esse . Ubi|ubi| est|sum|esse Tiberis|tiberis|nom ? Tiberis|tiberis|nom in|in|inabl Italiā|italia|inabl est|sum|esse .','The Tiber is a river. Where is the Tiber? The Tiber is in Italy.'],
['Nīlus|nilus|nom quoque|quoque| fluvius|fluvius|nom est|sum|esse , sed|sed|conj Nīlus|nilus|nom nōn|non|conj in|in|inabl Italiā|italia|inabl , sed|sed|conj in|in|inabl Aegyptō|aegyptus|inabl est|sum|esse .','The Nile is a river too, but the Nile is not in Italy, but in Egypt.'],
['Tiberis|tiberis|nom fluvius|fluvius|nom parvus|parvus|adj est|sum|esse ; Nīlus|nilus|nom fluvius|fluvius|nom magnus|magnus|adj est|sum|esse .','The Tiber is a small river; the Nile is a big river.'],
['Sicilia|sicilia|nom īnsula|insula|nom est|sum|esse . Sicilia|sicilia|nom īnsula|insula|nom magna|magnus|adj est|sum|esse ; Melita|melita|nom īnsula|insula|nom parva|parvus|adj est|sum|esse .','Sicily is an island. Sicily is a big island; Malta is a small island.'],
['Sicilia|sicilia|nom prōvincia|provincia|nom Rōmāna|romanus|adj est|sum|esse ; Hispānia|hispania|nom quoque|quoque| prōvincia|provincia|nom Rōmāna|romanus|adj est|sum|esse .','Sicily is a Roman province; Spain is a Roman province too.'],
['Imperium|imperium|nom Rōmānum|romanus|adj magnum|magnus|adj est|sum|esse . Graecia|graecia|nom quoque|quoque| in|in|inabl imperiō|imperium|inabl Rōmānō|romanus|adj,inabl est|sum|esse .','The Roman Empire is big. Greece too is in the Roman Empire.'],
['Sparta|sparta|nom in|in|inabl Graeciā|graecia|inabl est|sum|esse : Sparta|sparta|nom oppidum|oppidum|nom Graecum|graecus|adj est|sum|esse , nōn|non|conj Rōmānum|romanus|adj .','Sparta is in Greece: Sparta is a Greek town, not a Roman one.'],
['« Ostia|ostia|nom » vocābulum|vocabulum|nom Latīnum|latinus|adj est|sum|esse . « O » littera|littera|nom Latīna|latinus|adj est|sum|esse ; « I » numerus|numerus|nom Rōmānus|romanus|adj est|sum|esse .','"Ostia" is a Latin word. "O" is a Latin letter; "I" is a Roman number.']],
comp:[
['Estne Rōma oppidum parvum?',['Nōn est; Rōma urbs magna est.','Est; Rōma oppidum parvum est.','Rōma fluvius est.'],'v:urbs v:oppidum g:adj'],
['Ubi est Tiberis?',['In Italiā.','In Aegyptō.','In Graeciā.'],'v:fluvius g:inabl'],
['Quid est Sicilia?',['Īnsula magna.','Īnsula parva.','Urbs magna.'],'v:insula g:adj'],
['Quid est Hispānia?',['Prōvincia Rōmāna.','Īnsula Graeca.','Oppidum parvum.'],'v:provincia v:romanus'],
['Estne Sparta oppidum Rōmānum?',['Nōn est; Sparta oppidum Graecum est.','Est; Sparta oppidum in Italiā est.','Nōn est; Sparta urbs in Aegyptō est.'],'v:graecus g:adj']],
form:[
['Rōma urbs ___ est.',['magna','magnus','magnum'],'g:adj v:magnus','Rome is a big city.'],
['Ostia oppidum ___ est.',['parvum','parva','parvus'],'g:adj v:parvus','Ostia is a small town.'],
['Tiberis in ___ est.',['Italiā','Italia','Italiam'],'g:inabl','The Tiber is in Italy.'],
['Imperium ___ magnum est.',['Rōmānum','Rōmānus','Rōmāna'],'g:adj v:imperium','The Roman Empire is big.']],
prod:[
['Quid est Rōma?',[['urbs']],'Rōma urbs magna est.','v:urbs g:nom g:esse','What is Rome?'],
['Ubi est Ostia?',[['in','italia']],'Ostia in Italiā est.','g:inabl','Where is Ostia?'],
['Quid est Tiberis?',[['fluvius']],'Tiberis fluvius est.','v:fluvius g:nom','What is the Tiber?']]},
{title:'In portū',
sents:[
['In|in|inabl Ostiā|ostia|inabl est|sum|esse portus|portus|nom . In|in|inabl portū|portus|inabl sunt|sum|esse nāvēs|navis|nompl .','In Ostia there is a harbour. In the harbour there are ships.'],
['Nāvēs|navis|nompl magnae|magnus|adj,nompl sunt|sum|esse ; in|in|inabl portū|portus|inabl multae|multus|adj,nompl nāvēs|navis|nompl sunt|sum|esse .','The ships are big; in the harbour there are many ships.'],
['Nāvēs|navis|nompl Rōmānae|romanus|adj,nompl et|et|conj Graecae|graecus|adj,nompl in|in|inabl portū|portus|inabl sunt|sum|esse .','Roman and Greek ships are in the harbour.'],
['In|in|inabl portū|portus|inabl multī|multus|adj,nompl piscātōrēs|piscator|nompl sunt|sum|esse . Titus|titus|nom piscātor|piscator|nom est|sum|esse .','In the harbour there are many fishermen. Titus is a fisherman.'],
['Gāius|gaius|nom puer|puer|nom est|sum|esse ; Claudia|claudia|nom puella|puella|nom est|sum|esse . Titus|titus|nom pater|pater|nom est|sum|esse .','Gaius is a boy; Claudia is a girl. Titus is the father.'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom in|in|inabl portū|portus|inabl sunt|sum|esse .','Gaius and Claudia are in the harbour.'],
['Estne|sum|esse,ne Claudia|claudia|nom piscātor|piscator|nom ? Nōn|non|conj est|sum|esse ! Claudia|claudia|nom puella|puella|nom est|sum|esse .','Is Claudia a fisherman? She is not! Claudia is a girl.'],
['Ferōx|ferox|nom canis|canis|nom est|sum|esse . Canis|canis|nom parvus|parvus|adj est|sum|esse , sed|sed|conj ferōx|ferox|adj !','Ferox is a dog. The dog is small, but fierce!'],
['Ubi|ubi| est|sum|esse Ferōx|ferox|nom ? Num|num2| in|in|inabl nāve|navis|inabl est|sum|esse ? Nōn|non|conj est|sum|esse : Ferōx|ferox|nom in|in|inabl aquā|aqua|inabl est|sum|esse !','Where is Ferox? He isn\'t in the boat, is he? He is not: Ferox is in the water!'],
['In|in|inabl aquā|aqua|inabl sunt|sum|esse trēs|tres|num piscēs|piscis|nompl et|et|conj ūnus|unus|num canis|canis|nom !','In the water there are three fish and one dog!'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom laetī|laetus|adj,nompl sunt|sum|esse ; Titus|titus|nom laetus|laetus|adj nōn|non|conj est|sum|esse !','Gaius and Claudia are happy; Titus is not happy!']],
comp:[
['Ubi sunt nāvēs?',['In portū.','In Graeciā.','In hortō.'],'v:navis g:inabl'],
['Quis est Titus?',['Piscātor.','Puer.','Canis.'],'v:piscator g:quis'],
['Estne Claudia puella?',['Est; Claudia puella est.','Nōn est; Claudia puer est.','Claudia canis est.'],'g:ne v:puella'],
['Num Ferōx in nāve est?',['Nōn est; Ferōx in aquā est.','Est; Ferōx in nāve est.','Ferōx in Rōmā est.'],'v:num2 g:inabl'],
['Quot piscēs in aquā sunt?',['Trēs.','Duo.','Ūnus.'],'v:tres']],
form:[
['Nāvēs magnae ___.',['sunt','est','es'],'g:esse g:nompl','The ships are big.'],
['In portū multae ___ sunt.',['nāvēs','nāvis','nāve'],'g:nompl v:navis','In the harbour there are many ships.'],
['Gāius et Claudia ___ sunt.',['laetī','laetus','laeta'],'g:adj g:nompl','Gaius and Claudia are happy.'],
['___ Claudia piscātor? Nōn est!',['Estne','Est','Sunt'],'g:ne','Is Claudia a fisherman? She is not!']],
prod:[
['Ubi est Ferōx?',[['in','aqua']],'Ferōx in aquā est.','g:inabl','Where is Ferox?'],
['Estne Gāius puella?',[['non'],['puer']],'Nōn est; Gāius puer est.','g:ne v:puer g:esse','Is Gaius a girl?'],
['Quālis canis est Ferōx?',[['parvus']],'Ferōx canis parvus sed ferōx est.','v:parvus g:adj v:canis','What kind of dog is Ferox?']]}]},
c2:{parts:[
{title:'In forō',
sents:[
['Hodiē|hodie| Titus|titus|nom in|in|inabl forō|forum|inabl est|sum|esse .','Today Titus is in the forum.'],
['In|in|inabl forō|forum|inabl multī|multus|adj,nompl virī|vir|nompl et|et|conj multae|multus|adj,nompl fēminae|femina|nompl sunt|sum|esse .','In the forum there are many men and many women.'],
['Titus|titus|nom piscem|piscis|acc vēndit|vendo|v3s ; fēmina|femina|nom mālum|malum|acc vēndit|vendo|v3s .','Titus is selling a fish; a woman is selling an apple.'],
['Claudia|claudia|nom mālum|malum|acc videt|video|v3s . Claudia|claudia|nom mālum|malum|acc amat|amo|v3s .','Claudia sees an apple. Claudia loves the apple.'],
['Gāius|gaius|nom nōn|non|conj mālum|malum|acc , sed|sed|conj piscem|piscis|acc videt|video|v3s .','Gaius sees not an apple, but a fish.'],
['Quis|quis|quis piscem|piscis|acc vēndit|vendo|v3s ? Titus|titus|nom piscem|piscis|acc vēndit|vendo|v3s .','Who is selling a fish? Titus is selling a fish.'],
['Vir|vir|nom pecūniam|pecunia|acc dat|do|v3s et|et|conj piscem|piscis|acc emit|emo|v3s .','A man gives money and buys a fish.'],
['Claudia|claudia|nom quoque|quoque| pecūniam|pecunia|acc dat|do|v3s et|et|conj mālum|malum|acc emit|emo|v3s .','Claudia too gives money and buys an apple.'],
['Quid|quis|quis Gāius|gaius|nom emit|emo|v3s ? Gāius|gaius|nom nihil|nihil| emit|emo|v3s : pecūniam|pecunia|acc nōn|non|conj habet|habeo|v3s .','What does Gaius buy? Gaius buys nothing: he has no money.'],
['Subitō|subito| Ferōx|ferox|nom piscem|piscis|acc capit|capio|v3s et|et|conj currit|curro|v3s !','Suddenly Ferox grabs a fish and runs!'],
['Titus|titus|nom clāmat|clamo|v3s : « Ferōx|ferox|nom ! Ubi|ubi| est|sum|esse piscis|piscis|nom meus|meus|adj ? »','Titus shouts: "Ferox! Where is my fish?"'],
['Claudia|claudia|nom rīdet|rideo|v3s ; Ferōx|ferox|nom laetus|laetus|adj est|sum|esse .','Claudia laughs; Ferox is happy.']],
comp:[
['Quid fēmina vēndit?',['Mālum.','Piscem.','Nāvem.'],'v:femina v:vendo v:malum'],
['Quis piscem vēndit?',['Titus.','Claudia.','Fēmina.'],'g:quis v:vendo'],
['Cūr Gāius nihil emit?',['Pecūniam nōn habet.','Mālum nōn amat.','Ferōx piscem capit.'],'v:nihil v:pecunia v:habeo'],
['Quid Ferōx capit?',['Piscem.','Mālum.','Pecūniam.'],'v:capio g:acc']],
form:[
['Claudia ___ videt.',['mālum','mālō','mālī'],'g:acc v:malum','Claudia sees an apple.'],
['Titus piscem ___.',['vēndit','vēndunt','vēndis'],'g:v3s v:vendo','Titus sells a fish.'],
['Claudia ___ dat.',['pecūniam','pecūnia','pecūniae'],'g:acc v:pecunia','Claudia gives money.'],
['Gāius nōn mālum, sed ___ videt.',['piscem','piscis','piscī'],'g:acc v:piscis','Gaius sees not an apple but a fish.']],
prod:[
['Quid Claudia emit?',[['malum']],'Claudia mālum emit.','v:malum g:acc v:emo','What does Claudia buy?'],
['Quis piscem capit?',[['ferox']],'Ferōx piscem capit.','g:quis g:nom v:capio','Who grabs the fish?']]},
{title:'Dominus et servī',svg:SVG_DOM,
sents:[
['Dominus|dominus|nom et|et|conj domina|domina|nom ad|ad|adacc forum|forum|acc,adacc ambulant|ambulo|v3p ; servī|servus|nompl et|et|conj ancillae|ancilla|nompl quoque|quoque| ambulant|ambulo|v3p .','A master and a mistress walk to the forum; slaves and maids walk too.'],
['Dominus|dominus|nom servōs|servus|accpl habet|habeo|v3s ; domina|domina|nom ancillās|ancilla|accpl habet|habeo|v3s .','The master has slaves; the mistress has maids.'],
['Servī|servus|nompl ad|ad|adacc Titum|titus|acc,adacc ambulant|ambulo|v3p et|et|conj piscēs|piscis|accpl emunt|emo|v3p ; ancillae|ancilla|nompl māla|malum|accpl emunt|emo|v3p .','The slaves walk up to Titus and buy fish; the maids buy apples.'],
['Cēterī|ceteri|nompl servī|servus|nompl nihil|nihil| emunt|emo|v3p .','The other slaves buy nothing.'],
['Gāius|gaius|nom librōs|liber|accpl videt|video|v3s : vir|vir|nom librōs|liber|accpl vēndit|vendo|v3s .','Gaius sees books: a man is selling books.'],
['Multī|multus|adj,nompl librī|liber|nompl antīquī|antiquus|adj,nompl sunt|sum|esse , paucī|paucus|adj,nompl novī|novus|adj,nompl .','Many books are old, few are new.'],
['Gāius|gaius|nom librum|liber|acc novum|novus|adj,acc amat|amo|v3s , sed|sed|conj pecūniam|pecunia|acc nōn|non|conj habet|habeo|v3s .','Gaius loves a new book, but he has no money.'],
['Dominus|dominus|nom librōs|liber|accpl antīquōs|antiquus|adj,accpl emit|emo|v3s ; servī|servus|nompl librōs|liber|accpl portant|porto|v3p .','The master buys old books; the slaves carry the books.'],
['Quis|quis|quis librōs|liber|accpl portat|porto|v3s ? Servī|servus|nompl librōs|liber|accpl portant|porto|v3p , nōn|non|conj dominus|dominus|nom .','Who carries the books? The slaves carry the books, not the master.'],
['Ancillae|ancilla|nompl Ferōcem|ferox|acc vident|video|v3p et|et|conj rīdent|rideo|v3p ; domina|domina|nom canēs|canis|accpl nōn|non|conj amat|amo|v3s .','The maids see Ferox and laugh; the mistress does not love dogs.']],
comp:[
['Quō ambulant dominus et domina?',['Ad forum.','Ad portum.','Ad nāvem.'],'g:adacc v:forum'],
['Quid habet domina?',['Ancillās.','Servōs.','Librōs.'],'v:ancilla g:accpl'],
['Quid emunt ancillae?',['Māla.','Piscēs.','Librōs.'],'g:accpl g:v3p'],
['Quis librōs portat?',['Servī.','Dominus.','Gāius.'],'v:servus v:liber'],
['Cūr Gāius librum nōn emit?',['Pecūniam nōn habet.','Librum nōn amat.','Liber antīquus est.'],'v:pecunia v:liber']],
form:[
['Dominus ___ habet.',['servōs','servī','servus'],'g:accpl v:servus','The master has slaves.'],
['Servī ad ___ ambulant.',['forum','forō','forī'],'g:adacc v:forum','The slaves walk to the forum.'],
['Ancillae māla ___.',['emunt','emit','emere'],'g:v3p v:emo','The maids buy apples.'],
['Gāius librum ___ amat.',['novum','novus','novī'],'g:adj g:acc v:novus','Gaius loves the new book.']],
prod:[
['Quid vēndit vir?',[['libros']],'Vir librōs vēndit.','g:accpl v:liber','What does the man sell?'],
['Quō ambulant servī?',[['ad','forum'],['ad','titum']],'Ad forum ambulant.','g:adacc','Where do the slaves walk to?']]}]},
c3:{parts:[{keep:1},{title:'Puer improbus',svg:SVG_MARC,
sents:[
['Aulus|aulus|nom fīlius|filius|nom Lūciī|lucius|gen est|sum|esse .','Aulus is the son of Lucius.'],
['Aulus|aulus|nom puer|puer|nom improbus|improbus|adj est|sum|esse ; Gāius|gaius|nom puer|puer|nom probus|probus|adj est|sum|esse .','Aulus is a naughty boy; Gaius is a good boy.'],
['In|in|inabl hortō|hortus|inabl Titī|titus|gen Aulus|aulus|nom Claudiam|claudia|acc pulsat|pulso|v3s ; Claudia|claudia|nom plōrat|ploro|v3s .','In Titus\'s garden Aulus hits Claudia; Claudia cries.'],
['Gāius|gaius|nom Claudiam|claudia|acc audit|audio|v3s et|et|conj venit|venio|v3s .','Gaius hears Claudia and comes.'],
['« Cūr|cur| plōrat|ploro|v3s Claudia|claudia|nom ? » « Plōrat|ploro|v3s quia|quia| Aulus|aulus|nom eam|is|acc pulsat|pulso|v3s . »','"Why is Claudia crying?" "She is crying because Aulus is hitting her."'],
['Gāius|gaius|nom īrātus|iratus|adj Aulum|aulus|acc pulsat|pulso|v3s ; Aulus|aulus|nom quoque|quoque| plōrat|ploro|v3s .','Angry, Gaius hits Aulus; Aulus cries too.'],
['Lūcius|lucius|nom , pater|pater|nom Aulī|aulus|gen , venit|venio|v3s et|et|conj rogat|rogo|v3s : « Cuius|quis|quis,gen fīlius|filius|nom Aulum|aulus|acc pulsat|pulso|v3s ? »','Lucius, Aulus\'s father, comes and asks: "Whose son is hitting Aulus?"'],
['Pūblius|publius|nom respondet|respondeo|v3s : « Fīlius|filius|nom Titī|titus|gen Aulum|aulus|acc pulsat|pulso|v3s , quia|quia| Aulus|aulus|nom fīliam|filia|acc Titī|titus|gen pulsat|pulso|v3s . »','Publius answers: "Titus\'s son is hitting Aulus, because Aulus is hitting Titus\'s daughter."'],
['Lūcius|lucius|nom Aulum|aulus|acc vocat|voco|v3s , et|et|conj Aulus|aulus|nom cum|cum|prepabl patre|pater|abl,prepabl abit|eo|v3s .','Lucius calls Aulus, and Aulus goes off with his father.'],
['Hīc|hic2| in|in|inabl hortō|hortus|inabl Claudia|claudia|nom iam|iam| nōn|non|conj plōrat|ploro|v3s , sed|sed|conj rīdet|rideo|v3s .','Here in the garden Claudia is no longer crying, but laughing.'],
['Gāius|gaius|nom Claudiaque|claudia|nom,que rīdent|rideo|v3p ; Ferōx|ferox|nom quoque|quoque| laetus|laetus|adj est|sum|esse .','Gaius and Claudia laugh; Ferox is happy too.']],
comp:[
['Cūr Claudia plōrat?',['Quia Aulus eam pulsat.','Quia Ferōx eam pulsat.','Quia mālum nōn habet.'],'v:quia v:ploro'],
['Cuius fīlius est Aulus?',['Lūciī.','Titī.','Pūbliī.'],'g:gen'],
['Estne Gāius puer improbus?',['Nōn est; Gāius puer probus est.','Est; Gāius improbus est.','Gāius Lūciī fīlius est.'],'v:probus g:ne']],
form:[
['Aulus fīlius ___ est.',['Lūciī','Lūcius','Lūcium'],'g:gen','Aulus is the son of Lucius.'],
['Gāius puer ___ est.',['probus','proba','probum'],'g:adj g:gender','Gaius is a good boy.'],
['Gāius Claudia___ rīdent.',['que','et','sed'],'g:que','Gaius and Claudia laugh.']],
prod:[
['Quis Claudiam pulsat?',[['marcus']],'Aulus Claudiam pulsat.','g:nom','Who hits Claudia?']]}]},
c4:{parts:[{keep:1},{title:'Nummī',svg:SVG_COIN,
sents:[
['Titus|titus|nom nummōs|nummus|accpl numerat|numero|v3s : « Ūnus|unus|num , duo|duo|num , trēs|tres|num , quattuor|quattuor|num , quīnque|quinque|num , sex|sex|num , septem|septem|num … »','Titus counts his coins: "One, two, three, four, five, six, seven…"'],
['Titus|titus|nom octō|octo|num nummōs|nummus|accpl habet|habeo|v3s , sed|sed|conj in|in|inabl mēnsā|mensa|inabl septem|septem|num sunt|sum|esse : ūnus|unus|num nummus|nummus|nom abest|absum|v3s !','Titus has eight coins, but on the table there are seven: one coin is missing!'],
['Titus|titus|nom Gāium|gaius|acc accūsat|accuso|v3s : « Gāī|gaius|voc , ubi|ubi| est|sum|esse nummus|nummus|nom ? »','Titus blames Gaius: "Gaius, where is the coin?"'],
['Gāius|gaius|nom tacet|taceo|v3s ; nummum|nummus|acc nōn|non|conj habet|habeo|v3s .','Gaius is silent; he does not have the coin.'],
['Titus|titus|nom imperat|impero|v3s : « Venī|venio|imp , Gāī|gaius|voc ! Respondē|respondeo|imp ! »','Titus orders: "Come, Gaius! Answer!"'],
['Gāius|gaius|nom pāret|pareo|v3s et|et|conj venit|venio|v3s , sed|sed|conj nihil|nihil| respondet|respondeo|v3s .','Gaius obeys and comes, but answers nothing.'],
['Subitō|subito| Claudia|claudia|nom adest|adsum|v3s : « Pater|pater|voc , vidē|video|imp Ferōcem|ferox|acc ! Ferōx|ferox|nom nummum|nummus|acc habet|habeo|v3s ! »','Suddenly Claudia is there: "Father, look at Ferox! Ferox has the coin!"'],
['Titus|titus|nom nummum|nummus|acc sūmit|sumo|v3s et|et|conj rīdet|rideo|v3s : « Ferōx|ferox|nom , nōn|non|conj Gāius|gaius|nom , improbus|improbus|adj est|sum|esse ! »','Titus takes the coin and laughs: "Ferox, not Gaius, is the naughty one!"'],
['Ferōx|ferox|nom discēdit|discedo|v3s ; iam|iam| nūllum|nullus|adj,acc nummum|nummus|acc habet|habeo|v3s .','Ferox goes away; now he has no coin.'],
['Mēnsa|mensa|nom vacua|vacuus|adj nōn|non|conj est|sum|esse : octō|octo|num nummī|nummus|nompl in|in|inabl mēnsā|mensa|inabl sunt|sum|esse , nōn|non|conj novem|novem|num .','The table is not empty: there are eight coins on the table, not nine.']],
comp:[
['Quot nummōs Titus habet?',['Octō.','Septem.','Novem.'],'v:nummus v:octo'],
['Quem Titus accūsat?',['Gāium.','Claudiam.','Ferōcem.'],'v:accuso g:acc'],
['Quis nummum habet?',['Ferōx.','Gāius.','Claudia.'],'v:nummus']],
form:[
['Ūnus nummus ___.',['abest','abesse','absunt'],'v:absum g:v3s','One coin is missing.'],
['Titus imperat: « Respondē, ___! »',['Gāī','Gāius','Gāium'],'g:voc','Titus orders: "Answer, Gaius!"'],
['Ferōx iam ___ nummum habet.',['nūllum','nūllus','nūlla'],'v:nullus g:adj','Ferox now has no coin.']],
prod:[
['Quid facit Gāius?',[['tacet']],'Gāius tacet.','g:v3s','What does Gaius do?']]}]},
c5:{parts:[{keep:1},{title:'Vīlla dominī',svg:SVG_VILLA,
sents:[
['Aurēlia|aurelia|nom et|et|conj Claudia|claudia|nom rosās|rosa|accpl ad|ad|adacc vīllam|villa|acc,adacc dominī|dominus|gen portant|porto|v3p .','Aurelia and Claudia carry roses to the master\'s villa.'],
['Vīlla|villa|nom magna|magnus|adj et|et|conj pulchra|pulcher|adj est|sum|esse ; casa|casa|nom Titī|titus|gen parva|parvus|adj est|sum|esse .','The villa is big and beautiful; Titus\'s house is small.'],
['Casa|casa|nom ūnum|unus|num,acc ōstium|ostium|acc et|et|conj duās|duo|num,accpl fenestrās|fenestra|accpl habet|habeo|v3s .','The house has one door and two windows.'],
['Vīlla|villa|nom multa|multus|adj,accpl cubicula|cubiculum|accpl et|et|conj multās|multus|adj,accpl fenestrās|fenestra|accpl habet|habeo|v3s .','The villa has many bedrooms and many windows.'],
['Ancilla|ancilla|nom ōstium|ostium|acc aperit|aperio|v3s : « Intrāte|intro|impl ! »','A maid opens the door: "Come in!"'],
['In|in|inabl ātriō|atrium|inabl domina|domina|nom cum|cum|prepabl ancillīs|ancilla|abl,ablpl,prepabl sedet|sedeo|v3s .','In the hall the mistress is sitting with her maids.'],
['Rosae|rosa|nompl dominam|domina|acc dēlectant|delecto|v3p : « Rosae|rosa|nompl pulchrae|pulcher|adj,nompl sunt|sum|esse ! »','The roses delight the mistress: "The roses are beautiful!"'],
['Domina|domina|nom pecūniam|pecunia|acc dat|do|v3s et|et|conj rosās|rosa|accpl sūmit|sumo|v3s .','The mistress gives money and takes the roses.'],
['Subitō|subito| Ferōx|ferox|nom ex|ex|prepabl hortō|hortus|abl,prepabl in|in| ātrium|atrium|acc currit|curro|v3s !','Suddenly Ferox runs out of the garden into the hall!'],
['Ferōx|ferox|nom ūmidus|umidus|adj et|et|conj foedus|foedus|adj est|sum|esse ; ancillae|ancilla|nompl clāmant|clamo|v3p .','Ferox is wet and filthy; the maids shout.'],
['Sed|sed|conj domina|domina|nom rīdet|rideo|v3s : canis|canis|nom foedus|foedus|adj eam|is|acc dēlectat|delecto|v3s .','But the mistress laughs: the filthy dog delights her.'],
['Aurēlia|aurelia|nom et|et|conj Claudia|claudia|nom cum|cum|prepabl cane|canis|abl,prepabl ex|ex|prepabl vīllā|villa|abl,prepabl discēdunt|discedo|v3p .','Aurelia and Claudia leave the villa with the dog.']],
comp:[
['Quid Aurēlia et Claudia ad vīllam portant?',['Rosās.','Piscēs.','Nummōs.'],'v:villa v:rosa'],
['Quot fenestrās habet casa Titī?',['Duās.','Multās.','Nūllam.'],'v:fenestra g:num'],
['Quis in ātriō cum ancillīs sedet?',['Domina.','Claudia.','Ferōx.'],'g:ablpl g:prepabl']],
form:[
['Domina cum ___ sedet.',['ancillīs','ancillās','ancillae'],'g:ablpl g:prepabl','The mistress sits with her maids.'],
['Rosae dominam ___.',['dēlectant','dēlectat','dēlectā'],'g:v3p v:delecto','The roses delight the mistress.'],
['Ancilla ___ aperit.',['ōstium','ōstia','ōstiō'],'v:ostium g:acc','A maid opens the door.']],
prod:[
['Quis ōstium aperit?',[['ancilla']],'Ancilla ōstium aperit.','g:nom','Who opens the door?']]}]}
});
})();
