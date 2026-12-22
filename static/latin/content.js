/* Latina Viva: chapters 3 onward. Original story; follows the grammar order of Lingua Latina Part 1 approximately. */
(function(){
const fig=(x,y,s,tunic,skin,hair)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="124" rx="24" ry="4.5" fill="#000" opacity=".12"/><rect x="-11" y="100" width="7" height="21" rx="3" fill="${skin}"/><rect x="4" y="100" width="7" height="21" rx="3" fill="${skin}"/><rect x="-13.5" y="119" width="11" height="4.5" rx="2" fill="#5a3f2c"/><rect x="2.5" y="119" width="11" height="4.5" rx="2" fill="#5a3f2c"/><path d="M-17 42 Q-26 62 -23 86" stroke="${tunic}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M17 42 Q26 62 23 86" stroke="${tunic}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="-23" cy="90" r="4.3" fill="${skin}"/><circle cx="23" cy="90" r="4.3" fill="${skin}"/><path d="M-19 39 Q0 30 19 39 L23 106 Q0 111 -23 106Z" fill="${tunic}"/><path d="M0 33 Q16 36 19 39 L23 106 Q12 109 0 109Z" fill="#000" opacity=".09"/><rect x="-20" y="66" width="40" height="3.5" rx="1.5" fill="#000" opacity=".16"/><rect x="-5" y="22" width="10" height="13" fill="${skin}"/><circle cx="0" cy="12" r="15" fill="${skin}"/><circle cx="-5" cy="12" r="1.6" fill="#2a1d18" opacity=".8"/><circle cx="5" cy="12" r="1.6" fill="#2a1d18" opacity=".8"/><path d="M-3.5 18.5 Q0 20.5 3.5 18.5" stroke="#2a1d18" stroke-width="1" fill="none" opacity=".45"/><path d="M-15 10 Q0 -12 15 10 Q12 -2 0 -3 Q-12 -2 -15 10Z" fill="${hair}"/></g>`;
const dog=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="30" rx="40" ry="5" fill="#000" opacity=".15"/><path d="M-30 12 l-12 16 M-18 14 l-4 16 M18 14 l6 16 M28 10 l14 12" stroke="#5a3a22" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="4" rx="36" ry="14" fill="#8a5a33"/><path d="M-34 0 q-16 -10 -20 -22" stroke="#8a5a33" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="40" cy="-10" r="14" fill="#8a5a33"/><path d="M34 -22 l-4 -12 l12 8z" fill="#5a3a22"/><circle cx="44" cy="-13" r="2.4" fill="#1d1513"/></g>`;
const sky=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="340" fill="url(#${id})"/>`;
const house=(x,y)=>`<g transform="translate(${x} ${y})"><rect x="0" y="40" width="200" height="120" fill="#f1dcc0"/><rect x="130" y="40" width="70" height="120" fill="#dcc09d"/><path d="M-14 44 L100 -6 L214 44Z" fill="#b2442d"/><rect x="80" y="96" width="36" height="64" fill="#7b4a33"/><rect x="26" y="70" width="26" height="22" fill="#7b4a33"/><rect x="150" y="70" width="26" height="22" fill="#6a3f2c"/></g>`;
const rose=(x,y,c)=>`<g><path d="M${x} ${y} v30" stroke="#3f6b2a" stroke-width="4"/><circle cx="${x}" cy="${y}" r="9" fill="${c}"/><circle cx="${x-2}" cy="${y-3}" r="3.5" fill="#fff" opacity=".35"/></g>`;
const SVG3=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Titus's family in front of their small house: Publius, Titus, Aurelia, Gaius, Claudia and the dog Ferox">${sky('k3','#f6c18e','#fde9cf')}<rect y="250" width="800" height="90" fill="#cfae7f"/>${house(500,90)}${[[90,242],[112,246],[134,240],[740,246],[762,242]].map(([x,y],i)=>rose(x,y,i%2?'#f4f0e6':'#d23a34')).join('')}
${fig(120,140,1.1,'#7d8c5a','#d9a77f','#d8d8d8')}${fig(210,124,1.25,'#2f6f8f','#c98f68','#3b2a20')}${fig(300,130,1.15,'#b2442d','#e0b48e','#4a2a18')}${fig(378,170,.85,'#e0a32a','#d39d76','#3b2a20')}${fig(440,176,.8,'#f4ead9','#e0b48e','#6b3a1e')}${dog(600,262,.9)}</svg>`;
const SVG4=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ferox the dog in the rose garden while Aurelia shouts from the door">${sky('k4','#a9d3ea','#eef6f8')}<rect y="236" width="800" height="104" fill="#8db15a"/><rect y="236" width="800" height="12" fill="#7aa04a"/>${house(40,76)}
${Array.from({length:14},(_,i)=>rose(320+i*34,236+(i%3)*14,i%3===1?'#f4f0e6':'#d23a34')).join('')}${fig(140,128,1.1,'#b2442d','#e0b48e','#4a2a18')}${dog(540,262,1)}<g transform="translate(470 264)"><path d="M0 0 q10 -14 20 0" stroke="#d23a34" stroke-width="7" fill="none"/></g></svg>`;
const SVG5=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Morning at the harbour: Titus carries fish from his boat while Gaius listens to sailors and Claudia picks flowers">${sky('k5','#f3b27a','#fde3c2')}<path d="M0 210 Q200 198 400 206 T800 204 V340 H0Z" fill="#2e6f8c"/><rect x="0" y="230" width="360" height="110" fill="#c79f78"/>
<g><path d="M440 250 Q520 284 610 250 L598 238 L452 238Z" fill="#6e3b21"/><rect x="522" y="150" width="5" height="90" fill="#4a2a17"/><path d="M470 160 Q524 150 578 160 Q582 200 576 228 Q524 220 472 228 Q466 196 470 160Z" fill="#e7bf82"/></g>
${fig(380,150,1,'#2f6f8f','#c98f68','#3b2a20')}<g transform="translate(404 196)">${[0,1,2].map(i=>`<ellipse cx="${i*8}" cy="${i*6}" rx="18" ry="6" fill="#a9bccb"/>`).join('')}</g>
${fig(170,140,1,'#556b7d','#b98258','#222')}${fig(230,146,.95,'#8c6a4a','#c98f68','#5a3a22')}${fig(110,170,.8,'#e0a32a','#d39d76','#3b2a20')}${fig(300,176,.75,'#f4ead9','#e0b48e','#6b3a1e')}${rose(270,268,'#d23a34')}${rose(330,272,'#f4f0e6')}</svg>`;
const SVG6=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The road from Ostia to Rome: a donkey pulls a cart of fish, Titus and Gaius walk beside it, and Rome's temples rise in the distance">${sky('k6','#9cc9e6','#f1f6f2')}<path d="M0 220 Q200 170 400 200 T800 180 V340 H0Z" fill="#b9c78a"/>
<g fill="#f2e8d6">${[560,600,640,680,720].map((x,i)=>`<rect x="${x}" y="${150-i%2*20}" width="34" height="${60+i%2*20}"/>`).join('')}<path d="M590 120 L640 92 L690 120Z"/></g><path d="M330 340 Q420 250 640 205 L660 210 Q470 260 430 340Z" fill="#d8c6a2"/>
<g transform="translate(250 230)"><rect x="40" y="10" width="120" height="44" fill="#8c5a36"/><g>${[0,1,2,3].map(i=>`<ellipse cx="${60+i*26}" cy="8" rx="16" ry="6" fill="#a9bccb"/>`).join('')}</g><circle cx="60" cy="62" r="18" fill="none" stroke="#5a3a22" stroke-width="6"/><circle cx="140" cy="62" r="18" fill="none" stroke="#5a3a22" stroke-width="6"/>
<path d="M-90 20 h70" stroke="#5a3a22" stroke-width="4"/><ellipse cx="-110" cy="26" rx="34" ry="16" fill="#8f8a84"/><circle cx="-146" cy="10" r="12" fill="#8f8a84"/><path d="M-150 -2 l-4 -18 M-140 -2 l2 -18" stroke="#8f8a84" stroke-width="5"/><path d="M-128 40 v24 M-96 40 v24" stroke="#6b6660" stroke-width="6"/></g>
${fig(470,176,1,'#2f6f8f','#c98f68','#3b2a20')}${fig(530,196,.8,'#e0a32a','#d39d76','#3b2a20')}</svg>`;
const SVG7=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Claudia's birthday: her family gives her a ring, a new dress and an apple, while Ferox licks her hand">${sky('k7','#f4c6b0','#fdeee6')}<rect y="250" width="800" height="90" fill="#c99d78"/><rect x="60" y="226" width="680" height="30" fill="#8c5a36"/>
${fig(400,120,1.15,'#f4ead9','#e0b48e','#6b3a1e')}<circle cx="452" cy="196" r="10" fill="none" stroke="#e0a32a" stroke-width="5"/><circle cx="452" cy="186" r="5" fill="#2f9fbf"/>
${fig(250,112,1.2,'#2f6f8f','#c98f68','#3b2a20')}${fig(540,116,1.15,'#b2442d','#e0b48e','#4a2a18')}${fig(160,150,.9,'#e0a32a','#d39d76','#3b2a20')}${fig(660,128,1.05,'#7d8c5a','#d9a77f','#d8d8d8')}
<path d="M570 200 h50 l-8 40 h-34z" fill="#3d7fbf"/><circle cx="180" cy="216" r="10" fill="#d32f2a"/>${dog(330,276,.8)}</svg>`;

const lex={
aurelia:['Aurēlia, -ae f.','nōmen fēminae','Aurelia (a name)',1],
publius:['Pūblius, -ī m.','nōmen virī','Publius (a name)',1],
mater:['māter, mātris f.','fēmina quae fīlium aut fīliam habet','mother'],
uxor:['uxor, uxōris f.','fēmina virī','wife'],
filius:['fīlius, -ī m.','puer patris et mātris','son'],
filia:['fīlia, -ae f.','puella patris et mātris','daughter'],
avus:['avus, -ī m.','pater patris aut mātris','grandfather'],
liberi:['līberī, -ōrum m. pl.','fīliī et fīliae','children'],
homo:['homō, hominis m.','vir aut fēmina aut puer','person, human being'],
unus:['ūnus, -a, -um','I','one'],
duo:['duo, duae, duo','II','two'],
quinque:['quīnque','V','five'],
quot:['quot?','quī numerus?','how many?'],
familia:['familia, -ae f.','pater, māter, līberī','family, household'],
nomen:['nōmen, nōminis n.','"Gāius" nōmen est','name, noun'],
masculinus:['masculīnus, -a, -um','ut "vir", "puer"','masculine'],
femininus:['fēminīnus, -a, -um','ut "fēmina", "puella"','feminine'],
neuter:['neuter, -tra, -trum','nec masculīnum nec fēminīnum','neuter'],
casa:['casa, -ae f.','domus parva','cottage, house'],
hortus:['hortus, -ī m.','locus ubi rosae sunt','garden'],
rosa:['rosa, -ae f.','flōs ruber','rose'],
lilium:['līlium, -ī n.','flōs albus','lily'],
improbus:['improbus, -a, -um','nōn bonus','naughty, wicked'],
edo:['edō, edere (ēsse)','cibum in ōre capere','eat'],
venio:['veniō, venīre','ad aliquem īre','come'],
cibus:['cibus, -ī m.','quod edimus','food'],
ecce:['ecce','vidē!','look! here is'],
rogo:['rogō, -āre','interrogāre: "quis?"','ask'],
respondeo:['respondeō, -ēre','ad interrogātum dīcere','answer'],
iratus:['īrātus, -a, -um','nōn laetus sed ferōx','angry'],
pono:['pōnō, pōnere','in locō collocāre','put, place'],
manus:['manus, -ūs f.','quā capimus','hand'],
bonus:['bonus, -a, -um','nōn improbus','good'],
voco:['vocō, -āre','nōmine clāmāre: "venī!"','call'],
mane:['māne','prīmā hōrā diēī','in the morning'],
ex:['ex/ē + abl.','ab interiōre locō','out of, from'],
exeo:['exeō, exīre','ex locō īre','go out'],
cum:['cum + abl.','','with'],
sine:['sine + abl.','nōn cum','without'],
nauta:['nauta, -ae m.','vir quī in nāve labōrat','sailor'],
porto:['portō, -āre','ferre','carry'],
ab:['ā/ab + abl.','','from, away from; by'],
taberna:['taberna, -ae f.','ubi vīnum et cibus vēnduntur','inn, shop'],
prope:['prope + acc.','nōn procul ā','near'],
carpo:['carpō, carpere','flōrēs capere','pick, pluck'],
fabula:['fābula, -ae f.','nārrātiō','story'],
audio:['audiō, audīre','auribus percipere','hear, listen to'],
vesperi:['vesperī','ultimā hōrā diēī','in the evening'],
omnis:['omnis, -e','nēmō nōn','all, every'],
redeo:['redeō, redīre','iterum īre unde venit','go back, return'],
eo:['eō, īre','ambulāre aut currere ad locum','go'],
maneo:['maneō, -ēre','nōn abīre','stay, remain'],
plaustrum:['plaustrum, -ī n.','currus quī rēs portat','cart, wagon'],
asinus:['asinus, -ī m.','animal quod plaustrum trahit','donkey'],
traho:['trahō, trahere','post sē dūcere','pull, drag'],
via:['via, -ae f.','iter ab oppidō ad oppidum','road, street'],
longus:['longus, -a, -um','nōn brevis','long'],
templum:['templum, -ī n.','domus deī','temple'],
dies:['diēs, diēī m.','ā māne ad vesperum','day'],
natalis:['nātālis, -e','diēs nātālis: diēs quō nātus es','of birth (diēs nātālis: birthday)'],
donum:['dōnum, -ī n.','quod damus','gift'],
anulus:['ānulus, -ī m.','in digitō est','ring'],
pulcher:['pulcher, -chra, -chrum','quod libenter spectāmus','beautiful'],
is:['is, ea, id','ille, illa, illud','he, she, it; that'],
suus:['suus, -a, -um','suī ipsīus','his/her/their own'],
vestis:['vestis, -is f.','tunica, stola','clothing, dress'],
novus:['novus, -a, -um','nōn vetus','new'],
soror:['soror, sorōris f.','fīlia eiusdem patris','sister'],
neptis:['neptis, -is f.','fīlia fīliī aut fīliae','granddaughter'],
narro:['nārrō, -āre','fābulam dīcere','tell'],
lambo:['lambō, lambere','linguā tangere','lick'],
specto:['spectō, -āre','oculīs vidēre','look at'],
placeo:['placeō, -ēre + dat.','grātum esse','please, be liked by'],
gratia:['grātia, -ae f.','grātiās agere: "grātiās!" dīcere','thanks; grātiās agere: to thank'],
ago:['agō, agere','facere','do, drive; grātiās agere: thank']
};
const gr={
gen:['Genitive','Of, \'s: pater Gāiī, rosae Aurēliae.',1],
gender:['Gender','Masculine, feminine, neuter nouns.',1],
num:['Numbers 1–10','ūnus, duo, trēs… decem; quot?',1],
que:['-que (and)','līlia rosaeque: "and" on the end of the second word.',1],
voc:['Vocative','Calling someone: Gāī! Claudia! Ferōx!',1],
imp:['Imperative singular','A command to one: venī! pōne!',1],
impl:['Imperative plural','A command to several: venīte! pōnite!',1],
ablmeans:['Ablative of means','With what: cibō vocat, manibus capit.',2],
ablpl:['Ablative plural','-īs and -ibus: in nāvibus, cum nautīs.',2],
prepabl:['ab, ex, cum, sine + ablative','From, out of, with, without.',2],
town:['Towns: motion to and from','Rōmam (to Rome), Rōmā (from Rome), no preposition.',2],
loc:['Locative','At or in a town: Rōmae, Ostiae.',2],
pass3:['Passive, 3rd person','Is done, are done: portātur, portantur.',2],
agent:['ā/ab + ablative of agent','By whom: ab asinō trahitur.',2],
isea:['is, ea, id','He, she, it, they: eum, eam, eī, eius.',2],
suus:['suus vs eius','suus = his/her own; eius = his/her (someone else\'s).',2]
};
const prep=['ab','ex','cum','sine','prope'];
const ch=[
{id:'c3',title:'Familia Titī',svg:SVG3,
sents:[
['Titus|titus|nom pater|pater|nom Gāiī|gaius|gen et|et|conj Claudiae|claudia|gen est|sum|esse .','Titus is the father of Gaius and Claudia.'],
['Aurēlia|aurelia|nom māter|mater|nom est|sum|esse ; Aurēlia|aurelia|nom uxor|uxor|nom Titī|titus|gen est|sum|esse .','Aurelia is the mother; Aurelia is the wife of Titus.'],
['Gāius|gaius|nom fīlius|filius|nom est|sum|esse , Claudia|claudia|nom fīlia|filia|nom .','Gaius is the son, Claudia the daughter.'],
['Pūblius|publius|nom avus|avus|nom est|sum|esse : pater|pater|nom Titī|titus|gen .','Publius is the grandfather: Titus\'s father.'],
['In|in|inabl familiā|familia|inabl sunt|sum|esse quīnque|quinque|num hominēs|homo|nompl : ūnus|unus|num,adj pater|pater|nom , ūna|unus|num,adj māter|mater|nom , duo|duo|num līberī|liberi|nompl , ūnus|unus|num,adj avus|avus|nom .','In the family there are five people: one father, one mother, two children, one grandfather.'],
['Ferōx|ferox|nom nōn|non|conj homō|homo|nom , sed|sed|conj canis|canis|nom familiae|familia|gen est|sum|esse .','Ferox is not a person, but the family\'s dog.'],
['« Gāius|gaius| » nōmen|nomen|nom masculīnum|masculinus|adj,gender est|sum|esse ; « Claudia|claudia| » nōmen|nomen|nom fēminīnum|femininus|adj,gender est|sum|esse .','"Gaius" is a masculine name; "Claudia" is a feminine name.'],
['« Oppidum|oppidum| » nec|nec| masculīnum|masculinus|adj,gender nec|nec| fēminīnum|femininus|adj,gender est|sum|esse : neutrum|neuter|adj,gender est|sum|esse .','"Oppidum" is neither masculine nor feminine: it is neuter.'],
['Casa|casa|nom Titī|titus|gen parva|parvus|adj est|sum|esse , sed|sed|conj hortus|hortus|nom casae|casa|gen magnus|magnus|adj est|sum|esse .','Titus\'s house is small, but the garden of the house is big.'],
['In|in|inabl hortō|hortus|inabl sunt|sum|esse rosae|rosa|nompl līliaque|lilium|nompl,que .','In the garden there are roses and lilies.'],
['Rosae|rosa|nompl Aurēliae|aurelia|gen sunt|sum|esse ; līlia|lilium|nompl Claudiae|claudia|gen sunt|sum|esse .','The roses are Aurelia\'s; the lilies are Claudia\'s.'],
['Quot|quot| līberī|liberi|nompl in|in|inabl familiā|familia|inabl sunt|sum|esse ? Duo|duo|num : fīlius|filius|nom fīliaque|filia|nom,que .','How many children are in the family? Two: a son and a daughter.'],
['Cuius|quis|quis,gen canis|canis|nom est|sum|esse Ferōx|ferox|nom ? Ferōx|ferox|nom canis|canis|nom Gāiī|gaius|gen Claudiaeque|claudia|gen,que est|sum|esse .','Whose dog is Ferox? Ferox is the dog of Gaius and Claudia.']],
comp:[
['Quis est māter Gāiī?',['Aurēlia.','Claudia.','Pūblius.'],'v:mater g:gen'],
['Quis est pater Titī?',['Pūblius.','Gāius.','Lūcius.'],'v:pater v:avus g:gen'],
['Quot līberī in familiā sunt?',['Duo.','Ūnus.','Quīnque.'],'v:liberi v:quot g:num'],
['Cuius rosae sunt?',['Aurēliae.','Claudiae.','Titī.'],'v:rosa g:gen'],
['Estne «oppidum» nōmen fēminīnum?',['Nōn est; neutrum est.','Est; fēminīnum est.','Masculīnum est.'],'v:neuter g:gender g:ne']],
form:[
['Titus pater ___ est.',['Gāiī','Gāius','Gāium'],'g:gen','Titus is the father of Gaius.'],
['Aurēlia uxor ___ est.',['Titī','Titus','Titum'],'g:gen','Aurelia is the wife of Titus.'],
['Rosae ___ sunt.',['Aurēliae','Aurēlia','Aurēliam'],'g:gen','The roses are Aurelia\'s.'],
['In hortō sunt rosae ___.',['līliaque','līliane','līliīque'],'g:que','In the garden there are roses and lilies.'],
['In familiā sunt ___ līberī.',['duo','ūnus','ūna'],'g:num','In the family there are two children.']],
prod:[
['Quis est pater Gāiī?',[['titus']],'Titus pater Gāiī est.','g:gen v:pater','Who is Gaius\'s father?'],
['Cuius canis est Ferōx?',[['gaii'],['claudiae']],'Ferōx canis Gāiī Claudiaeque est.','g:gen','Whose dog is Ferox?'],
['Quot hominēs sunt in familiā?',[['quinque']],'Quīnque hominēs sunt.','g:num v:homo','How many people are in the family?']]},

{id:'c4',title:'Canis improbus',svg:SVG4,
sents:[
['Ferōx|ferox|nom in|in|inabl hortō|hortus|inabl est|sum|esse . Ferōx|ferox|nom canis|canis|nom improbus|improbus|adj est|sum|esse .','Ferox is in the garden. Ferox is a naughty dog.'],
['Ferōx|ferox|nom rosās|rosa|accpl Aurēliae|aurelia|gen edit|edo|v3s !','Ferox is eating Aurelia\'s roses!'],
['Aurēlia|aurelia|nom clāmat|clamo|v3s : « Ferōx|ferox|voc , venī|venio|imp ! » Ferōx|ferox|nom nōn|non|conj venit|venio|v3s .','Aurelia shouts: "Ferox, come!" Ferox does not come.'],
['« Gāī|gaius|voc ! Claudia|claudia|voc ! Venīte|venio|impl ! Ferōx|ferox|nom rosās|rosa|accpl edit|edo|v3s ! »','"Gaius! Claudia! Come! Ferox is eating the roses!"'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom veniunt|venio|v3p .','Gaius and Claudia come.'],
['Claudia|claudia|nom canem|canis|acc cibō|cibus|abl,ablmeans vocat|voco|v3s : « Venī|venio|imp , Ferōx|ferox|voc ! Ecce|ecce| cibus|cibus|nom ! »','Claudia calls the dog with food: "Come, Ferox! Look, food!"'],
['Ferōx|ferox|nom venit|venio|v3s et|et|conj cibum|cibus|acc edit|edo|v3s .','Ferox comes and eats the food.'],
['Pūblius|publius|nom rogat|rogo|v3s : « Quem|quis|quis,acc Claudia|claudia|nom vocat|voco|v3s ? »','Publius asks: "Whom is Claudia calling?"'],
['Gāius|gaius|nom respondet|respondeo|v3s : « Ferōcem|ferox|acc vocat|voco|v3s . »','Gaius answers: "She is calling Ferox."'],
['Aurēlia|aurelia|nom īrāta|iratus|adj est|sum|esse : « Gāī|gaius|voc , pōne|pono|imp canem|canis|acc in|in|inabl casā|casa|inabl ! »','Aurelia is angry: "Gaius, put the dog in the house!"'],
['Gāius|gaius|nom canem|canis|acc manibus|manus|abl,ablpl,ablmeans capit|capio|v3s et|et|conj in|in|inabl casā|casa|inabl pōnit|pono|v3s .','Gaius takes the dog with his hands and puts him in the house.'],
['Titus|titus|nom rīdet|rideo|v3s : « Canis|canis|nom improbus|improbus|adj est|sum|esse , sed|sed|conj bonus|bonus|adj . »','Titus laughs: "The dog is naughty, but good."']],
comp:[
['Quid Ferōx edit?',['Rosās Aurēliae.','Māla Claudiae.','Piscēs Titī.'],'v:edo v:rosa g:gen'],
['Venitne Ferōx, ubi Aurēlia clāmat?',['Nōn venit.','Venit.','Ad forum currit.'],'v:venio g:ne'],
['Quā rē Claudia canem vocat?',['Cibō.','Manibus.','Rosīs.'],'g:ablmeans v:cibus'],
['Quem Claudia vocat?',['Ferōcem.','Gāium.','Titum.'],'g:quis g:acc'],
['Estne Aurēlia laeta?',['Nōn est; īrāta est.','Est; laeta est.','Aurēlia rīdet.'],'v:iratus g:ne']],
form:[
['«___, venī!» Aurēlia fīlium vocat.',['Gāī','Gāius','Gāium'],'g:voc','"Gaius, come!" Aurelia calls her son.'],
['«Gāī et Claudia, ___!»',['venīte','venī','veniunt'],'g:impl','"Gaius and Claudia, come!"'],
['Claudia canem ___ vocat.',['cibō','cibus','cibum'],'g:ablmeans','Claudia calls the dog with food.'],
['«___ Claudia vocat?» «Ferōcem.»',['Quem','Quis','Cuius'],'g:quis','"Whom is Claudia calling?" "Ferox."'],
['«Gāī, ___ canem in casā!»',['pōne','pōnit','pōnunt'],'g:imp','"Gaius, put the dog in the house!"']],
prod:[
['Quid Ferōx edit?',[['rosas']],'Ferōx rosās Aurēliae edit.','g:accpl v:rosa v:edo','What is Ferox eating?'],
['Quem Claudia vocat?',[['ferocem']],'Claudia Ferōcem vocat.','g:acc g:quis','Whom is Claudia calling?'],
['Ubi Gāius canem pōnit?',[['in','casa']],'In casā canem pōnit.','g:inabl v:casa','Where does Gaius put the dog?']]},

{id:'c5',title:'Ad portum',svg:SVG5,
sents:[
['Māne|mane| Gāius|gaius|nom et|et|conj Claudia|claudia|nom ex|ex|prepabl casā|casa|abl,prepabl exeunt|exeo|v3p .','In the morning Gaius and Claudia go out of the house.'],
['Cum|cum|prepabl patre|pater|abl,prepabl ad|ad|adacc portum|portus|acc,adacc ambulant|ambulo|v3p .','With their father they walk to the harbour.'],
['Ferōx|ferox|nom nōn|non|conj cum|cum|prepabl līberīs|liberi|abl,ablpl,prepabl est|sum|esse : in|in|inabl casā|casa|inabl est|sum|esse .','Ferox is not with the children: he is in the house.'],
['Sine|sine|prepabl cane|canis|abl,prepabl līberī|liberi|nompl nōn|non|conj laetī|laetus|adj,nompl sunt|sum|esse .','Without the dog the children are not happy.'],
['In|in|inabl portū|portus|inabl multae|multus|adj,nompl nāvēs|navis|nompl sunt|sum|esse ; nautae|nauta|nompl in|in|inabl nāvibus|navis|inabl,ablpl sunt|sum|esse .','In the harbour there are many ships; sailors are on the ships.'],
['Titus|titus|nom piscēs|piscis|accpl ex|ex|prepabl nāve|navis|abl,prepabl portat|porto|v3s .','Titus carries fish out of the boat.'],
['Nautae|nauta|nompl ā|ab|prepabl nāvibus|navis|abl,ablpl,prepabl ad|ad|adacc tabernam|taberna|acc,adacc ambulant|ambulo|v3p .','The sailors walk from the ships to the inn.'],
['Claudia|claudia|nom in|in|inabl hortīs|hortus|inabl,ablpl prope|prope| portum|portus|acc ambulat|ambulo|v3s .','Claudia walks in the gardens near the harbour.'],
['In|in|inabl hortīs|hortus|inabl,ablpl sunt|sum|esse rosae|rosa|nompl et|et|conj līlia|lilium|nompl .','In the gardens there are roses and lilies.'],
['Claudia|claudia|nom rosās|rosa|accpl et|et|conj līlia|lilium|accpl manibus|manus|abl,ablpl,ablmeans carpit|carpo|v3s .','Claudia picks roses and lilies with her hands.'],
['Gāius|gaius|nom cum|cum|prepabl nautīs|nauta|abl,ablpl,prepabl rīdet|rideo|v3s et|et|conj fābulās|fabula|accpl audit|audio|v3s .','Gaius laughs with the sailors and listens to stories.'],
['Vesperī|vesperi| omnēs|omnis|nompl ā|ab|prepabl portū|portus|abl,prepabl ad|ad|adacc casam|casa|acc,adacc redeunt|redeo|v3p . Ferōx|ferox|nom laetus|laetus|adj est|sum|esse !','In the evening everyone goes back from the harbour to the house. Ferox is happy!']],
comp:[
['Cum quō līberī ad portum ambulant?',['Cum patre.','Cum cane.','Cum nautīs.'],'g:prepabl v:pater'],
['Estne Ferōx cum līberīs?',['Nōn est; in casā est.','Est; in portū est.','Ferōx in nāve est.'],'g:prepabl g:ne'],
['Ubi sunt nautae?',['In nāvibus.','In hortīs.','In casā.'],'g:ablpl v:nauta'],
['Quid Claudia carpit?',['Rosās et līlia.','Piscēs Titī.','Māla et rosās.'],'v:carpo g:accpl'],
['Quid Gāius audit?',['Fābulās nautārum.','Cantum Claudiae.','Vōcem patris.'],'v:audio v:fabula']],
form:[
['Gāius et Claudia ex ___ exeunt.',['casā','casam','casa'],'g:prepabl','Gaius and Claudia go out of the house.'],
['Nautae in ___ sunt.',['nāvibus','nāvēs','nāvis'],'g:ablpl g:inabl','The sailors are on the ships.'],
['Sine ___ līberī nōn laetī sunt.',['cane','canem','canis'],'g:prepabl','Without the dog the children are not happy.'],
['Gāius cum ___ rīdet.',['nautīs','nautās','nautae'],'g:ablpl g:prepabl','Gaius laughs with the sailors.'],
['Claudia in ___ ambulat.',['hortīs','hortōs','hortī'],'g:ablpl g:inabl','Claudia walks in the gardens.']],
prod:[
['Cum quō līberī ad portum ambulant?',[['cum','patre']],'Cum patre ambulant.','g:prepabl v:pater','With whom do the children walk to the harbour?'],
['Ubi sunt nautae?',[['in','navibus']],'Nautae in nāvibus sunt.','g:ablpl v:navis','Where are the sailors?'],
['Quō omnēs vesperī redeunt?',[['ad','casam']],'Ad casam redeunt.','g:adacc v:redeo','Where does everyone go back to in the evening?']]},

{id:'c6',title:'Iter Rōmam',svg:SVG6,
sents:[
['Hodiē|hodie| Titus|titus|nom Rōmam|roma|acc,town it|eo|v3s : piscēs|piscis|nompl Rōmae|roma|loc vēnduntur|vendo|pass3 .','Today Titus goes to Rome: fish are sold in Rome.'],
['Gāius|gaius|nom cum|cum|prepabl patre|pater|abl,prepabl Rōmam|roma|acc,town it|eo|v3s ; Claudia|claudia|nom Ostiae|ostia|loc manet|maneo|v3s .','Gaius goes to Rome with his father; Claudia stays in Ostia.'],
['Piscēs|piscis|nompl in|in|inabl plaustrō|plaustrum|inabl portantur|porto|pass3 .','The fish are carried in a cart.'],
['Plaustrum|plaustrum|nom ab|ab|agent asinō|asinus|abl,agent trahitur|traho|pass3 .','The cart is pulled by a donkey.'],
['Via|via|nom Ostiā|ostia|abl,town Rōmam|roma|acc,town longa|longus|adj est|sum|esse .','The road from Ostia to Rome is long.'],
['In|in|inabl viā|via|inabl multī|multus|adj,nompl hominēs|homo|nompl videntur|video|pass3 .','On the road many people are seen.'],
['Gāius|gaius|nom ab|ab|agent asinō|asinus|abl,agent nōn|non|conj portātur|porto|pass3 : ambulat|ambulo|v3s .','Gaius is not carried by the donkey: he walks.'],
['Rōma|roma|nom urbs|urbs|nom magna|magnus|adj est|sum|esse ; Rōmae|roma|loc multa|multus|adj,nompl templa|templum|nompl sunt|sum|esse .','Rome is a great city; in Rome there are many temples.'],
['Piscēs|piscis|nompl Titī|titus|gen ā|ab|agent multīs|multus|adj,abl,ablpl,agent hominibus|homo|abl,ablpl,agent emuntur|emo|pass3 .','Titus\'s fish are bought by many people.'],
['Vesperī|vesperi| Titus|titus|nom et|et|conj Gāius|gaius|nom Rōmā|roma|abl,town Ostiam|ostia|acc,town redeunt|redeo|v3p .','In the evening Titus and Gaius go back from Rome to Ostia.'],
['Claudia|claudia|nom rogat|rogo|v3s : « Quid|quis|quis Rōmae|roma|loc vidētur|video|pass3 ? »','Claudia asks: "What is seen in Rome?"'],
['Gāius|gaius|nom respondet|respondeo|v3s : « Rōmae|roma|loc omnia|omnis|nompl magna|magnus|adj,nompl sunt|sum|esse ! »','Gaius answers: "In Rome everything is big!"']],
comp:[
['Quō Titus it?',['Rōmam.','Ostiam.','Ad portum.'],'g:town v:eo'],
['Ubi manet Claudia?',['Ostiae.','Rōmae.','In plaustrō.'],'g:loc v:maneo'],
['Ā quō plaustrum trahitur?',['Ab asinō.','Ā Gāiō.','Ā Titō.'],'g:agent g:pass3'],
['Portāturne Gāius ab asinō?',['Nōn portātur; ambulat.','Portātur.','Gāius asinum portat.'],'g:pass3 g:ne'],
['Quid Rōmae est?',['Multa templa.','Multae nāvēs.','Nihil.'],'g:loc v:templum']],
form:[
['Titus ___ it.',['Rōmam','Rōmae','Rōmā'],'g:town','Titus goes to Rome.'],
['Claudia ___ manet.',['Ostiae','Ostiam','Ostiā'],'g:loc','Claudia stays in Ostia.'],
['Piscēs in plaustrō ___.',['portantur','portātur','portant'],'g:pass3','The fish are carried in a cart.'],
['Plaustrum ab ___ trahitur.',['asinō','asinus','asinum'],'g:agent','The cart is pulled by a donkey.'],
['Titus et Gāius Rōmā ___ redeunt.',['Ostiam','Ostiae','in Ostiā'],'g:town','Titus and Gaius go back from Rome to Ostia.']],
prod:[
['Quō Titus et Gāius vesperī redeunt?',[['ostiam']],'Ostiam redeunt.','g:town','Where do Titus and Gaius go back to in the evening?'],
['Ā quō plaustrum trahitur?',[['asino']],'Ab asinō trahitur.','g:agent','By whom is the cart pulled?'],
['Ubi sunt multa templa?',[['romae']],'Rōmae sunt multa templa.','g:loc','Where are there many temples?']]},

{id:'c7',title:'Dōnum Claudiae',svg:SVG7,
sents:[
['Hodiē|hodie| diēs|dies|nom nātālis|natalis|adj Claudiae|claudia|gen est|sum|esse .','Today is Claudia\'s birthday.'],
['Titus|titus|nom Claudiae|claudia|dat dōnum|donum|acc dat|do|v3s : ānulum|anulus|acc .','Titus gives Claudia a present: a ring.'],
['Ānulus|anulus|nom pulcher|pulcher|adj est|sum|esse . Claudia|claudia|nom eum|is|acc,isea amat|amo|v3s .','The ring is beautiful. Claudia loves it.'],
['Aurēlia|aurelia|nom fīliae|filia|dat suae|suus|adj,dat,suus vestem|vestis|acc novam|novus|adj,acc dat|do|v3s .','Aurelia gives her daughter a new dress.'],
['Gāius|gaius|nom sorōrī|soror|dat mālum|malum|acc dat|do|v3s . Id|is|nom,isea magnum|magnus|adj est|sum|esse .','Gaius gives his sister an apple. It is big.'],
['Pūblius|publius|nom neptī|neptis|dat suae|suus|adj,dat,suus fābulam|fabula|acc nārrat|narro|v3s .','Publius tells his granddaughter a story.'],
['Ferōx|ferox|nom Claudiae|claudia|dat nihil|nihil| dat|do|v3s , sed|sed|conj eam|is|acc,isea lambit|lambo|v3s .','Ferox gives Claudia nothing, but he licks her.'],
['Claudia|claudia|nom eī|is|dat,isea cibum|cibus|acc dat|do|v3s .','Claudia gives him food.'],
['Claudia|claudia|nom ānulum|anulus|acc suum|suus|adj,acc,suus spectat|specto|v3s ; Gāius|gaius|nom quoque|quoque| ānulum|anulus|acc eius|is|gen,isea spectat|specto|v3s .','Claudia looks at her (own) ring; Gaius too looks at her ring.'],
['Pūblius|publius|nom rogat|rogo|v3s : « Cui|quis|quis,dat ānulus|anulus|nom placet|placeo|v3s ? »','Publius asks: "Who likes the ring?" (literally: to whom is the ring pleasing?)'],
['Omnēs|omnis|nompl respondent|respondeo|v3p : « Claudiae|claudia|dat placet|placeo|v3s ! »','Everyone answers: "Claudia likes it!"'],
['Claudia|claudia|nom familiae|familia|dat suae|suus|adj,dat,suus grātiās|gratia|accpl agit|ago|v3s .','Claudia thanks her family.']],
comp:[
['Quid Titus Claudiae dat?',['Ānulum.','Vestem novam.','Mālum.'],'g:dat v:anulus'],
['Cui Aurēlia vestem dat?',['Fīliae suae.','Fīliō suō.','Uxōrī suae.'],'g:dat g:suus'],
['Quid Ferōx Claudiae dat?',['Nihil; eam lambit.','Ānulum pulchrum.','Cibum et mālum.'],'v:lambo g:isea'],
['Cui ānulus placet?',['Claudiae.','Gāiō.','Ferōcī.'],'g:dat v:placeo'],
['Cuius ānulum Gāius spectat?',['Claudiae: ānulum eius.','Suum: ānulum Gāiī.','Titī: ānulum patris.'],'g:suus g:isea']],
form:[
['Titus ___ ānulum dat.',['Claudiae','Claudiam','Claudia'],'g:dat','Titus gives Claudia a ring.'],
['Gāius ___ mālum dat.',['sorōrī','sorōrem','soror'],'g:dat','Gaius gives his sister an apple.'],
['Ferōx Claudiam lambit; Claudia ___ cibum dat.',['eī','eum','eius'],'g:isea g:dat','Ferox licks Claudia; Claudia gives him food.'],
['Claudia ānulum ___ spectat (her own).',['suum','eius','eum'],'g:suus','Claudia looks at her own ring.'],
['«___ ānulus placet?» «Claudiae.»',['Cui','Quis','Quem'],'g:quis g:dat','"Who likes the ring?" "Claudia."']],
prod:[
['Cui Titus dōnum dat?',[['claudiae']],'Claudiae dōnum dat.','g:dat','To whom does Titus give a present?'],
['Quid Aurēlia fīliae suae dat?',[['vestem']],'Vestem novam dat.','g:acc v:vestis','What does Aurelia give her daughter?'],
['Cui Claudia grātiās agit?',[['familiae']],'Familiae suae grātiās agit.','g:dat g:suus','Whom does Claudia thank?']]}
];
lex.nec=['nec … nec','nōn … et nōn','neither … nor'];
lex.quoque=['quoque','etiam','also, too'];

const cards={
gen:{t:'Genitive, gender and numbers',h:`<p>The <b>genitive</b> means "of" or "'s": <span class="lat">pater Gāi<b>ī</b></span> (Gaius's father), <span class="lat">rosae Aurēli<b>ae</b></span> (Aurelia's roses). <span class="lat">Cuius?</span> asks "whose?".</p>
<table class="par lat"><tr><th>nominative</th><th>genitive sing.</th><th>genitive plur.</th></tr><tr><td>puella</td><td>puellae</td><td>puellārum</td></tr><tr><td>hortus</td><td>hortī</td><td>hortōrum</td></tr><tr><td>lilium</td><td>liliī</td><td>liliōrum</td></tr><tr><td>pater</td><td>patris</td><td>patrum</td></tr></table>
<p>Every noun has a <b>gender</b>: masculine (<span class="lat">hortus</span>), feminine (<span class="lat">rosa</span>) or neuter (<span class="lat">oppidum</span>). The dictionary entry shows it: <span class="lat">nōmen, nōminis n.</span></p>
<p><b class="lat">-que</b> joins the word it is stuck to: <span class="lat">rosae līlia<b>que</b></span> = roses and lilies. <b>Numbers</b>: <span class="lat">ūnus, duo, trēs, quattuor, quīnque</span>; <span class="lat">ūnus</span> and <span class="lat">duo</span> agree like adjectives.</p>`},
cmd:{t:'Calling and commanding',h:`<p>The <b>vocative</b> is the form for calling someone. It is the same as the nominative, except -us becomes <b>-e</b> and -ius becomes <b>-ī</b>: <span class="lat">Mārce!</span> <span class="lat">Gā<b>ī</b>!</span> but <span class="lat">Claudia! Ferōx!</span></p>
<p>The <b>imperative</b> gives an order. One person: the verb stem. Several: add <b>-te</b>.</p><table class="par lat"><tr><th>infinitive</th><th>to one</th><th>to several</th></tr><tr><td>vocāre</td><td>vocā</td><td>vocāte</td></tr><tr><td>vidēre</td><td>vidē</td><td>vidēte</td></tr><tr><td>pōnere</td><td>pōne</td><td>pōnite</td></tr><tr><td>venīre</td><td>venī</td><td>venīte</td></tr></table>`},
abl:{t:'The ablative',h:`<p>The ablative answers <b>with what, by whom, from where</b>. Alone it often means "with" or "by": <span class="lat">cib<b>ō</b> vocat</span>, she calls with food; <span class="lat">man<b>ibus</b> capit</span>, he takes with his hands.</p>
<p>After <span class="lat">ab, ex, cum, sine</span> (and <span class="lat">in</span> for place) the noun is ablative. With a passive verb, <span class="lat">ā/ab</span> + ablative names the doer: <span class="lat">ab asin<b>ō</b> trahitur</span>.</p>
<table class="par lat"><tr><th>nominative</th><th>abl. sing.</th><th>abl. plur.</th></tr><tr><td>casa</td><td>casā</td><td>casīs</td></tr><tr><td>hortus</td><td>hortō</td><td>hortīs</td></tr><tr><td>nāvis</td><td>nāve</td><td>nāvibus</td></tr><tr><td>manus</td><td>manū</td><td>manibus</td></tr></table>`},
towns:{t:'Towns and the locative',h:`<p>With names of towns, Latin uses no preposition. <span class="lat">Rōm<b>am</b></span> = to Rome (accusative). <span class="lat">Rōm<b>ā</b></span> = from Rome (ablative). <span class="lat">Rōm<b>ae</b></span> = in Rome: the <b>locative</b>, which looks like the genitive for -a names.</p>
<table class="par lat"><tr><th>to</th><th>from</th><th>in / at</th></tr><tr><td>Rōmam</td><td>Rōmā</td><td>Rōmae</td></tr><tr><td>Ostiam</td><td>Ostiā</td><td>Ostiae</td></tr></table><p class="small mut">Other places keep their prepositions: ad portum, in hortō, ex casā.</p>`},
pass:{t:'The passive: -tur, -ntur',h:`<p>The passive says what is done to the subject. Add <b>-r</b> to the active ending.</p><table class="par lat"><tr><th>active</th><th>passive</th></tr><tr><td>portat (carries)</td><td>portātur (is carried)</td></tr><tr><td>portant</td><td>portantur</td></tr><tr><td>videt</td><td>vidētur</td></tr><tr><td>trahit</td><td>trahitur</td></tr></table><p>The doer goes in <span class="lat">ā/ab</span> + ablative: <span class="lat">Plaustrum <b>ab asinō</b> trahitur.</span></p>`},
dat:{t:'Dative; is, ea, id; suus',h:`<p>The <b>dative</b> is the person something is given or told <b>to</b>: <span class="lat">Titus Claudi<b>ae</b> ānulum dat.</span> <span class="lat">Cui?</span> asks "to whom?". <span class="lat">placet</span> takes a dative: <span class="lat">Claudiae placet</span>, it pleases Claudia.</p>
<table class="par lat"><tr><th>nominative</th><th>dative sing.</th><th>dative plur.</th></tr><tr><td>fīlia</td><td>fīliae</td><td>fīliīs</td></tr><tr><td>fīlius</td><td>fīliō</td><td>fīliīs</td></tr><tr><td>soror</td><td>sorōrī</td><td>sorōribus</td></tr></table>
<p><b class="lat">is, ea, id</b> = he, she, it: <span class="lat">eum</span> (him), <span class="lat">eam</span> (her), <span class="lat">eī</span> (to him/her), <span class="lat">eius</span> (his/her).</p><p><b class="lat">suus</b> = the subject's own; <b class="lat">eius</b> = someone else's. <span class="lat">Claudia ānulum <b>suum</b> spectat</span> (her own); <span class="lat">Gāius ānulum <b>eius</b> spectat</span> (hers, not his).</p>`}};
const ck={gen:'gen',gender:'gen',num:'gen',que:'gen',voc:'cmd',imp:'cmd',impl:'cmd',ablmeans:'abl',ablpl:'abl',prepabl:'abl',agent:'abl',town:'towns',loc:'towns',pass3:'pass',dat:'dat',isea:'dat',suus:'dat'};
const pairs=[
['Titus is the father of Gaius.','Titus pater Gāiī est.','Gāius pater Titī est.','g:gen','The genitive Gāiī means "of Gaius".'],
['Gaius, come!','Gāī, venī!','Gāius venit.','g:voc g:imp','Gāī is vocative and venī an imperative.'],
['The cart is pulled by the donkey.','Plaustrum ab asinō trahitur.','Plaustrum asinum trahit.','g:pass3 g:agent','Passive verb plus ab + ablative for the doer.'],
['Titus goes to Rome.','Titus Rōmam it.','Titus Rōmae est.','g:town g:loc','Rōmam is motion to; Rōmae is location.'],
['Claudia gives the dog food.','Claudia canī cibum dat.','Claudia canem cibō vocat.','g:dat','canī is dative: the one the food is given to.'],
['Claudia looks at her own ring.','Claudia ānulum suum spectat.','Claudia ānulum eius spectat.','g:suus','suus refers back to the subject.'],
['The children are with the sailors.','Līberī cum nautīs sunt.','Līberī sine nautīs sunt.','g:prepabl g:ablpl','cum = with, sine = without.']];
const trans=[
['Make it passive (the fish are the subject).','Titus piscēs portat.',['Piscēs ā Titō portantur.','Piscēs ab Titō portantur.'],'g:pass3 g:agent'],
['Say the dog belongs to Claudia.','Ferōx canis est.',['Ferōx canis Claudiae est.'],'g:gen'],
['Command several people instead of one.','Venī ad casam!',['Venīte ad casam!'],'g:impl'],
['Say that Titus is in Rome, not going there.','Titus Rōmam it.',['Titus Rōmae est.'],'g:loc g:town'],
['Make Gaius the one receiving the apple.','Claudia mālum dat.',['Claudia Gāiō mālum dat.','Claudia mālum Gāiō dat.'],'g:dat']];
window.LV_MORE={lex,gr,prep,ch,cards,ck,pairs,trans};window.LV_ART={fig,dog,sky,house,rose};
})();
