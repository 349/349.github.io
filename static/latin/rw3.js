/* Latina Viva: chapters XI–XV, second sections. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky,house,rose}=A;
const star=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff7d6"/>`;
const SVG11b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="On the beach Gaius sits holding his bleeding foot; Titus kneels beside him, Claudia points at his bare feet, and Ferox runs up">${sky('s11','#9fd0ee','#e4f3fb')}<rect y="200" width="800" height="60" fill="#3d86b8"/><rect y="250" width="800" height="90" fill="#ecd7a6"/>
${fig(330,160,.95,'#7d8c5a','#d39d76','#7a3b1e')}${fig(430,200,.75,'#c0392b','#e0b48e','#3b2a20')}<ellipse cx="470" cy="322" rx="14" ry="7" fill="#e0b48e"/><path d="M470 322 q8 6 4 16" stroke="#b3261e" stroke-width="4" fill="none"/>${fig(540,170,.8,'#b2442d','#e0b48e','#4a2a18')}${dog(660,300,.7)}<path d="M120 300 q20 -16 40 0 q-20 10 -40 0z" fill="#f4e2c8" stroke="#c9a46d"/></svg>`;
const SVG12b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A camp on a hill: soldiers with shields march towards it, a horseman rides beside them; in the foreground Sextus tells the story to Gaius">${sky('s12','#d8c3a2','#f2e6d2')}<path d="M0 230 Q400 90 800 230 V340 H0Z" fill="#9db06a"/><rect x="470" y="120" width="190" height="60" fill="#8c5a36"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${470+i*22}" y="108" width="8" height="18" fill="#6e4127"/>`).join('')}
${[0,1,2,3,4].map(i=>`<g transform="translate(${180+i*48} ${190-i*8})"><rect x="-12" y="0" width="24" height="34" rx="4" fill="#b3261e"/><circle cx="0" cy="-8" r="8" fill="#c98f68"/><path d="M0 -40 v30" stroke="#6b4a2a" stroke-width="3"/></g>`).join('')}
<g transform="translate(110 210)"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#6e4127"/><path d="M26 -4 l18 -18 l8 6 l-16 20z" fill="#6e4127"/><circle cx="-4" cy="-24" r="8" fill="#c98f68"/></g>
${fig(620,190,.9,'#a33','#c98f68','#2b2018')}${fig(700,220,.7,'#7d8c5a','#d39d76','#7a3b1e')}</svg>`;
const SVG13b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Night in the garden: a bright moon and many stars over the house; Grandfather Publius points at the brightest star while Gaius sleeps and Ferox sleeps at his feet">${sky('s13','#0e1633','#3a3f6b')}<circle cx="640" cy="70" r="36" fill="#f6efd0"/><circle cx="652" cy="62" r="34" fill="#0e1633" opacity=".18"/>${[[80,50,2],[150,90,2.5],[230,40,1.8],[300,110,2],[360,60,5],[440,30,2],[500,100,2],[560,150,1.5],[720,140,2.2],[760,40,1.6],[120,150,1.5],[400,150,1.8]].map(a=>star(...a)).join('')}<path d="M360 45 v30 M345 60 h30" stroke="#fff7d6" stroke-width="2"/>
<rect y="250" width="800" height="90" fill="#24402a"/>${house(40,120).replace(/#f1dcc0/g,'#6d6a78').replace(/#dcc09d/g,'#585566')}
${fig(420,150,.9,'#5c5a72','#a98a72','#d9d9d9')}<path d="M440 175 L370 75" stroke="#a98a72" stroke-width="5"/>${fig(520,200,.7,'#3d5c7f','#a98a72','#3b2a20')}${fig(600,190,.72,'#7a3d55','#a98a72','#3b2a20')}${dog(530,318,.55)}</svg>`;
const SVG14b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the house Titus wraps himself in a long white toga, Gaius holds up two dirty shoes, Claudia holds a red dress and a white one, and Ferox runs in muddy from the garden">${sky('s14','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>
${fig(160,120,1,'#f6f1e6','#d39d76','#7a3b1e')}<path d="M138 168 Q170 190 186 236 L196 236 Q182 180 150 160z" fill="#e9e2d2"/>
${fig(340,170,.75,'#7d8c5a','#e0b48e','#3b2a20')}<path d="M310 214 h20 v10 h-20z M352 214 h20 v10 h-20z" fill="#5a3d1e"/><circle cx="318" cy="210" r="4" fill="#6b5232"/><circle cx="362" cy="212" r="4" fill="#6b5232"/>
${fig(500,160,.8,'#c0392b','#e0b48e','#3b2a20')}<path d="M560 200 l24 0 l10 60 l-44 0z" fill="#f4f1e8" stroke="#c9b9a0"/>${dog(680,300,.7)}${[[650,322],[620,326],[600,318]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#6b5232"/>`).join('')}</svg>`;
const SVG15b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A schoolroom: the strict teacher holds a rod, pupils sit quietly with tablets, and Aulus and his sister Julia come in late through the door">${sky('s15','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="640" y="70" width="110" height="190" fill="#6e4127"/><rect x="652" y="82" width="86" height="178" fill="#3b2a20"/>
${fig(160,110,1,'#8a6a4a','#c98f68','#9a9a9a')}<path d="M190 170 L250 120" stroke="#6b4a2a" stroke-width="5"/>
${[300,380,460].map((x,i)=>`${fig(x,180,.65,['#7d8c5a','#c0392b','#3d7fbf'][i],'#e0b48e','#3b2a20')}<rect x="${x-18}" y="238" width="36" height="22" fill="#c9a46d" stroke="#8c5a36"/>`).join('')}
${fig(680,160,.75,'#e0a32a','#d39d76','#3b2a20')}${fig(730,172,.68,'#9b59b6','#d39d76','#5a3d1e')}</svg>`;

Object.assign(M.lex,{
humanus:['hūmānus, -a, -um','hominis','human'],
membrum:['membrum, -ī n.','pars corporis: bracchium, pēs…','limb'],
bracchium:['bracchium, -ī n.','membrum inter umerum et manum','arm'],
pectus:['pectus, -oris n.','pars corporis sub collō; in eō est cor','chest'],
os:['ōs, ōris n.','pars capitis quā edimus et loquimur','mouth, face'],
frons:['frōns, frontis f.','pars capitis suprā oculōs','forehead'],
lingua:['lingua, -ae f.','in ōre est; eā loquimur','tongue, language'],
cor:['cor, cordis n.','in pectore est; sanguinem per corpus movet','heart'],
sanguis:['sanguis, -inis m.','rubrum quod in corpore fluit','blood'],
color:['color, -ōris m.','albus, ruber, niger… colōrēs sunt','colour'],
poculum:['pōculum, -ī n.','ex eō bibimus','cup'],
litus:['lītus, -oris n.','terra apud mare','shore, beach'],
calceus:['calceus, -ī m.','vestīmentum pedis','shoe'],
vulnero:['vulnerāre','sanguinem fluere facere','to wound'],
vulnus:['vulnus, -eris n.','quod vulnerātur, ex quō sanguis fluit','wound'],
fluo:['fluere','īre ut aqua','to flow'],
stultus:['stultus, -a, -um','quī nōn cōgitat','foolish'],
arcesso:['arcessere','vocāre ut veniat','to send for'],
gravis:['gravis, -e','quod portāre difficile est','heavy, serious'],
sano:['sānāre','sānum facere','to heal'],
iubeo:['iubēre','imperāre','to order'],
lavo:['lavāre','aquā pūrum facere','to wash'],
gaudeo:['gaudēre','laetus esse','to be glad'],
bene:['bene','bonō modō','well'],
male:['male','malō modō','badly'],
maneo:['manēre','nōn abīre','to stay'],
hostis:['hostis, -is m.','inimīcus in bellō','enemy'],
bellum:['bellum, -ī n.','pugna inter populōs','war'],
dux:['dux, ducis m.','quī exercitum dūcit','leader, general'],
noster:['noster, -tra, -trum','quī nōbīs est','our'],
pedes:['pedes, -itis m.','mīles quī pedibus it','foot soldier'],
eques:['eques, -itis m.','mīles quī in equō sedet','horseman'],
fero:['ferre','portāre','to carry, bear'],
passus:['passus, -ūs m.','quīnque pedēs','pace (mīlle passūs: a Roman mile)'],
castra:['castra, -ōrum n. pl.','ubi mīlitēs habitant in bellō','camp'],
tandem:['tandem','post longum tempus','at last'],
oppugno:['oppugnāre','pugnāre contrā oppidum vel castra','to attack'],
defendo:['dēfendere','contrā hostēs tenēre','to defend'],
levis:['levis, -e','nōn gravis','light'],
pars:['pars, partis f.','nōn tōtum','part'],
contra:['contrā + acc.','adversus','against'],
finis:['fīnis, -is m.','ubi rēs dēsinit','end, border'],
vinco:['vincere','hostēs superāre','to win, conquer'],
patria:['patria, -ae f.','terra patrum','fatherland'],
vita:['vīta, -ae f.','quod vīvit habet vītam','life'],
difficilis:['difficilis, -e','nōn facilis','difficult'],
facilis:['facilis, -e','quod sine labōre fit','easy'],
luna:['lūna, -ae f.','nocte in caelō lūcet','moon'],
stella:['stella, -ae f.','nocte in caelō multae lūcent','star'],
luceo:['lūcēre','lūcem dare','to shine'],
clarus:['clārus, -a, -um','plēnus lūcis','bright, famous'],
obscurus:['obscūrus, -a, -um','sine lūce','dark'],
lux:['lūx, lūcis f.','quod sōl dat','light'],
ver:['vēr, vēris n.','tempus annī post hiemem','spring'],
autumnus:['autumnus, -ī m.','tempus annī post aestātem','autumn'],
imber:['imber, -bris m.','aqua quae ē caelō cadit','rain'],
nix:['nix, nivis f.','alba et frīgida ē caelō cadit hieme','snow'],
tunc:['tunc','illō tempore','then'],
igitur:['igitur','itaque','therefore'],
numero:['numerāre','ūnus, duo, trēs… dīcere','to count'],
piger:['piger, -gra, -grum','quī labōrāre nōn vult','lazy'],
toga:['toga, -ae f.','vestīmentum Rōmānum album et longum','toga'],
vestimentum:['vestīmentum, -ī n.','quod induimus: tunica, toga','garment'],
gero:['gerere','in corpore habēre (vestem)','to wear, carry'],
saepe:['saepe','multīs temporibus','often'],
sordidus:['sordidus, -a, -um','nōn pūrus','dirty'],
purus:['pūrus, -a, -um','nōn sordidus','clean'],
primum:['prīmum','ante cētera','first'],
quomodo:['quōmodo','quō modō?','how'],
soleo:['solēre','saepe facere','to be used to'],
lectus:['lectus, -ī m.','in eō dormīmus','bed'],
verus:['vērus, -a, -um','nōn falsus; vērum dīcere','true'],
severus:['sevērus, -a, -um','quī nōn rīdet, dūrus','strict'],
tacitus:['tacitus, -a, -um','quī tacet','silent'],
recito:['recitāre','magnā vōce legere','to read aloud'],
ianua:['iānua, -ae f.','ōstium domūs vel lūdī','door'],
sero:['sērō','post tempus','late'],
nondum:['nōndum','nōn iam… sed mox','not yet'],
punio:['pūnīre','poenam dare improbō','to punish'],
virga:['virga, -ae f.','rāmus tenuis quō magister pūnit','rod'],
si:['sī','condiciō: sī… tum','if'],
nisi:['nisi','sī nōn','unless'],
statim:['statim','sine morā','at once'],
desino:['dēsinere','fīnem facere','to stop'],
at:['at','sed','but'],
iulia:['Iūlia, -ae f.','soror Aulī','Julia'],
pugno:['pugnāre','in bellō contrā hostem agere','to fight'],
hasta:['hasta, -ae f.','tēlum longum mīlitis','spear'],
festus:['fēstus, -a, -um','diēs fēstus: diēs sine labōre','festive; holiday'],
debeo:['dēbēre','necesse est mihi…','to have to, ought'],
cras:['crās','diē post hodiē','tomorrow']});

Object.assign(M.rw,{
c11:{parts:[{keep:1},{title:'Corpus hūmānum',svg:SVG11b,
sents:[
['Corpus|corpus|nom,neut3 hūmānum|humanus|adj multa|multus|adj,accpl membra|membrum|accpl habet|habeo|v3s : caput|caput|acc,neut3 , pectus|pectus|acc,neut3 , duo|duo|num bracchia|bracchium|accpl , duōs|duo|num pedēs|pes|accpl,decl3 .','The human body has many limbs: a head, a chest, two arms, two feet.'],
['In|in|inabl capite|caput|inabl,neut3 sunt|sum|esse oculī|oculus|nompl et|et|conj ōs|os|nom,neut3 ; suprā|supra| oculōs|oculus|accpl est|sum|esse frōns|frons|nom,decl3 ; in|in|inabl ōre|os|inabl,neut3 est|sum|esse lingua|lingua|nom .','In the head are the eyes and the mouth; above the eyes is the forehead; in the mouth is the tongue.'],
['In|in|inabl pectore|pectus|inabl,neut3 est|sum|esse cor|cor|nom,neut3 ; sanguis|sanguis|nom,decl3 per|per| corpus|corpus|acc,neut3 fluit|fluo|v3s .','In the chest is the heart; blood flows through the body.'],
['Hodiē|hodie| Gāius|gaius|nom in|in|inabl lītore|litus|inabl,neut3 sine|sine|prepabl calceīs|calceus|ablpl,prepabl currit|curro|v3s .','Today Gaius runs on the beach without shoes.'],
['Subitō|subito| pēs|pes|nom,decl3 eius|is|gen,isea vulnerātur|vulnero|pass3 : sanguis|sanguis|nom,decl3 ruber|ruber|adj ex|ex|prepabl pede|pes|abl,prepabl,decl3 fluit|fluo|v3s !','Suddenly his foot is cut: red blood flows from the foot!'],
['Gāius|gaius|nom plōrat|ploro|v3s : « Pēs|pes|nom,decl3 mihi|ego|dat,pers dolet|doleo|v3s ! »','Gaius cries: "My foot hurts!"'],
['Claudia|claudia|nom : « Stulte|stultus|adj,voc puer|puer|voc ! Cūr|cur| sine|sine|prepabl calceīs|calceus|ablpl,prepabl curris|curro|v2s ? »','Claudia: "Silly boy! Why do you run without shoes?"'],
['Titus|titus|nom fīlium|filius|acc in|in|inabl bracchiīs|bracchium|ablpl,inabl ad|ad|adacc casam|casa|acc,adacc portat|porto|v3s ; Aurēlia|aurelia|nom medicum|medicus|acc arcessit|arcesso|v3s .','Titus carries his son in his arms to the house; Aurelia sends for the doctor.'],
['Medicus|medicus|nom vulnus|vulnus|acc,neut3 aspicit|aspicio|v3s : « Vulnus|vulnus|nom,neut3 nōn|non|conj grave|gravis|adj,neut3 est|sum|esse ; pedem|pes|acc,decl3 sānāre|sano|inf possum|possum|poss,v1s . »','The doctor looks at the wound: "The wound is not serious; I can heal the foot."'],
['Medicus|medicus|nom vulnus|vulnus|acc,neut3 aquā|aqua|ablmeans lavat|lavo|v3s et|et|conj Gāium|gaius|acc,indst aquam|aqua|acc ex|ex|prepabl pōculō|poculum|abl,prepabl bibere|bibo|inf,indst iubet|iubeo|v3s .','The doctor washes the wound with water and orders Gaius to drink water from a cup.'],
['Mox|mox| color|color|nom,decl3 in|in| ōs|os|acc,neut3 Gāiī|gaius|gen redit|redeo|v3s ; Gāius|gaius|nom gaudet|gaudeo|v3s .','Soon the colour comes back to Gaius\'s face; Gaius is glad.'],
['Titus|titus|nom : « Bene|bene| est|sum|esse , fīlī|filius|voc ! Sed|sed|conj nunc|nunc| male|male| curris|curro|v2s : hodiē|hodie| in|in|inabl casā|casa|inabl manē|maneo|imp . »','Titus: "All is well, son! But now you run badly: stay in the house today."'],
['Ferōx|ferox|nom pedem|pes|acc,decl3 Gāiī|gaius|gen lambit|lambo|v3s ; Gāius|gaius|nom rīdet|rideo|v3s : « Ferōx|ferox|nom quoque|quoque| medicus|medicus|nom est|sum|esse ! »','Ferox licks Gaius\'s foot; Gaius laughs: "Ferox is a doctor too!"']],
comp:[
['Ubi est cor?',['In pectore.','In capite.','In pede.'],'v:cor v:pectus'],
['Cūr Gāius plōrat?',['Pēs eius vulnerātur.','Caput eius dolet.','Ferōx eum mordet.'],'v:vulnero v:pes'],
['Quis medicum arcessit?',['Aurēlia.','Titus.','Claudia.'],'v:arcesso'],
['Quid medicus Gāium facere iubet?',['Aquam bibere.','In lītore currere.','Calceōs lavāre.'],'v:iubeo g:indst'],
['Estne vulnus grave?',['Nōn est.','Est, et Gāius aeger est.','Medicus id nōn videt.'],'v:gravis g:neut3']],
form:[
['In ___ est cor.',['pectore','pectus','pectora'],'g:neut3','The heart is in the chest.'],
['Medicus ___ aspicit.',['vulnus','vulnere','vulneris'],'g:neut3','The doctor looks at the wound.'],
['In capite sunt oculī et ___.',['ōs','ōre','ōris'],'g:neut3','In the head are the eyes and the mouth.'],
['Medicus Gāium aquam ___ iubet.',['bibere','bibit','bibunt'],'g:indst g:inf','The doctor orders Gaius to drink water.']],
prod:[
['Ubi sunt oculī et ōs?',[['in','capite']],'Oculī et ōs in capite sunt.','g:neut3 g:inabl','Where are the eyes and mouth?'],
['Quid ex pede fluit?',[['sanguis']],'Sanguis ex pede fluit.','v:sanguis','What flows from the foot?']]}]},

c12:{parts:[{keep:1},{title:'Bellum',svg:SVG12b,
sents:[
['Sextus|sextus|nom in|in|inabl tabernā|taberna|inabl sedet|sedeo|v3s et|et|conj Gāiō|gaius|dat dē|de|prepabl bellō|bellum|abl,prepabl nārrat|narro|v3s .','Sextus sits in the inn and tells Gaius about the war.'],
['« Patria|patria|nom nostra|noster|adj magna|magnus|adj est|sum|esse , sed|sed|conj hostēs|hostis|nompl,decl3 multī|multus|adj,nompl sunt|sum|esse . »','"Our fatherland is great, but the enemies are many."'],
['« Dux|dux|nom,decl3 noster|noster|adj exercitum|exercitus|acc,decl4 in|in| Galliam|gallia|acc dūcit|duco|v3s : peditēs|pedes|accpl,decl3 et|et|conj equitēs|eques|accpl,decl3 . »','"Our general leads the army into Gaul: foot soldiers and horsemen."'],
['« Peditēs|pedes|nompl,decl3 gladiīs|gladius|ablpl,ablmeans et|et|conj scūtīs|scutum|ablpl,ablmeans pugnant|pugno|v3p ; equitēs|eques|nompl,decl3 hastās|hasta|accpl ferunt|fero|v3p . »','"The foot soldiers fight with swords and shields; the horsemen carry spears."'],
['« Multa|multus|adj,accpl mīlia|mille|accpl passuum|passus|gen,decl4 ambulāmus|ambulo|v1p : haec|hic|nom,hic via|via|nom longior|longus|adj,comp est|sum|esse quam|quam2| via|via|nom Rōmam|roma|acc,town ! »','"We walk many thousands of paces: this road is longer than the road to Rome!"'],
['« Tandem|tandem| castra|castra|accpl hostium|hostis|gen,decl3 in|in|inabl colle|collis|inabl,decl3 vidēmus|video|v1p . »','"At last we see the enemy\'s camp on a hill."'],
['« Hostēs|hostis|nompl,decl3 fortēs|fortis|adj,nompl,decl3 sunt|sum|esse , sed|sed|conj nōs|nos|nom,pers fortiōrēs|fortis|adj,comp sumus|sum|v1p . »','"The enemies are brave, but we are braver."'],
['« Nōs|nos|nom,pers castra|castra|accpl oppugnāmus|oppugno|v1p ; hostēs|hostis|nompl,decl3 castra|castra|accpl sua|suus|adj,accpl,suus dēfendunt|defendo|v3p . »','"We attack the camp; the enemies defend their camp."'],
['« Scūtum|scutum|nom meum|meus|adj gravius|gravis|adj,comp est|sum|esse quam|quam2| gladius|gladius|nom , sed|sed|conj hasta|hasta|nom levior|levis|adj,comp est|sum|esse . »','"My shield is heavier than the sword, but the spear is lighter."'],
['« Pars|pars|nom,decl3 hostium|hostis|gen,decl3 fugit|fugio|v3s ; pars|pars|nom,decl3 contrā|contra| nōs|nos|acc,pers pugnat|pugno|v3s . »','"Part of the enemy flees; part fights against us."'],
['« Tandem|tandem| fīnis|finis|nom,decl3 bellī|bellum|gen est|sum|esse : nōs|nos|nom,pers vincimus|vinco|v1p ! »','"At last the war is over: we win!"'],
['Gāius|gaius|nom : « Ego|ego|nom,pers quoque|quoque| mīles|miles|nom,decl3 esse|sum|inf volō|volo|v1s ! »','Gaius: "I want to be a soldier too!"'],
['Sextus|sextus|nom rīdet|rideo|v3s : « Bellum|bellum|nom lūdus|ludus|nom nōn|non|conj est|sum|esse , Gāī|gaius|voc : vīta|vita|nom mīlitis|miles|gen,decl3 difficilior|difficilis|adj,comp est|sum|esse quam|quam2| vīta|vita|nom piscātōris|piscator|gen,decl3 . »','Sextus laughs: "War is not a game, Gaius: a soldier\'s life is harder than a fisherman\'s life."']],
comp:[
['Quī hastās ferunt?',['Equitēs.','Peditēs.','Hostēs.'],'v:eques v:fero'],
['Ubi sunt castra hostium?',['In colle.','In lītore.','In urbe.'],'v:castra v:collis'],
['Quid gravius est quam gladius?',['Scūtum.','Hasta.','Equus.'],'g:comp v:gravis'],
['Quid Gāius esse vult?',['Mīles.','Piscātor.','Medicus.'],'v:miles g:inf'],
['Cuius vīta difficilior est?',['Mīlitis.','Piscātōris.','Gāiī.'],'g:comp v:difficilis']],
form:[
['Haec via ___ est quam via Rōmam.',['longior','longus','longissima'],'g:comp','This road is longer than the road to Rome.'],
['Hasta ___ est quam scūtum.',['levior','levis','levius'],'g:comp','The spear is lighter than the shield.'],
['Scūtum ___ est quam gladius.',['gravius','gravior','gravis'],'g:comp','The shield is heavier than the sword.'],
['Nōs castra ___.',['oppugnāmus','oppugnant','oppugnātis'],'g:v1p','We attack the camp.']],
prod:[
['Quid est gravius, scūtum an gladius?',[['scutum','gravius']],'Scūtum gravius est quam gladius.','g:comp','Which is heavier, the shield or the sword?'],
['Estne vīta mīlitis facilis?',[['difficilior'],['non','facilis']],'Nōn est: vīta mīlitis difficilior est quam vīta piscātōris.','g:comp','Is a soldier\'s life easy?']]}]},

c13:{parts:[{keep:1},{title:'Caelum noctū',svg:SVG13b,
sents:[
['Nox|nox|nom,decl3 est|sum|esse ; Gāius|gaius|nom et|et|conj Claudia|claudia|nom cum|cum|prepabl avō|avus|abl,prepabl in|in|inabl hortō|hortus|inabl sedent|sedeo|v3p .','It is night; Gaius and Claudia sit in the garden with their grandfather.'],
['Caelum|caelum|nom obscūrum|obscurus|adj est|sum|esse , sed|sed|conj lūna|luna|nom clāra|clarus|adj lūcet|luceo|v3s .','The sky is dark, but the moon shines bright.'],
['In|in|inabl caelō|caelum|inabl sunt|sum|esse multae|multus|adj,nompl stellae|stella|nompl .','In the sky there are many stars.'],
['Pūblius|publius|nom : « Illa|ille|nom,hic stella|stella|nom clārissima|clarus|adj,sup est|sum|esse omnium|omnis|gen,decl3 stellārum|stella|gen . »','Publius: "That star is the brightest of all the stars."'],
['Claudia|claudia|nom : « Estne|sum|esse,ne lūna|luna|nom clārior|clarus|adj,comp quam|quam2| sōl|sol|nom,decl3 ? »','Claudia: "Is the moon brighter than the sun?"'],
['Pūblius|publius|nom : « Nōn|non|conj est|sum|esse . Sōl|sol|nom,decl3 clārissimus|clarus|adj,sup est|sum|esse : lūx|lux|nom,decl3 sōlis|sol|gen,decl3 diem|dies|acc,decl5 facit|facio|v3s . »','Publius: "It is not. The sun is the brightest: the light of the sun makes the day."'],
['« Aestāte|aestas|abl,time,decl3 noctēs|nox|nompl,decl3 brevissimae|brevis|adj,sup sunt|sum|esse , hieme|hiems|abl,time,decl3 longissimae|longus|adj,sup . »','"In summer the nights are very short, in winter very long."'],
['« Vēre|ver|abl,time,neut3 rosae|rosa|nompl in|in|inabl hortō|hortus|inabl sunt|sum|esse ; autumnō|autumnus|abl,time māla|malum|nompl in|in|inabl arboribus|arbor|ablpl,inabl,decl3 sunt|sum|esse . »','"In spring there are roses in the garden; in autumn there are apples on the trees."'],
['« Hieme|hiems|abl,time,decl3 imber|imber|nom,decl3 et|et|conj nix|nix|nom,decl3 ē|ex|prepabl caelō|caelum|abl,prepabl cadunt|cado|v3p . »','"In winter rain and snow fall from the sky."'],
['« Nunc|nunc| autumnus|autumnus|nom est|sum|esse ; deinde|deinde| hiems|hiems|nom,decl3 venit|venio|v3s . »','"Now it is autumn; then winter comes."'],
['Gāius|gaius|nom : « Igitur|igitur| nunc|nunc| stellās|stella|accpl numerāre|numero|inf volō|volo|v1s ! »','Gaius: "So now I want to count the stars!"'],
['Sed|sed|conj mox|mox| Gāius|gaius|nom dormit|dormio|v3s : puer|puer|nom fessissimus|fessus|adj,sup est|sum|esse !','But soon Gaius is asleep: the boy is very tired!'],
['Claudia|claudia|nom rīdet|rideo|v3s : « Et|et|conj Ferōx|ferox|nom dormit|dormio|v3s , canis|canis|nom,decl3 pigerrimus|piger|adj,sup ! »','Claudia laughs: "And Ferox is asleep, the laziest dog!"']],
comp:[
['Quālis est lūna?',['Clāra.','Obscūra.','Parva et nigra.'],'v:luna v:clarus'],
['Quae stella clārissima est?',['Illa stella quam Pūblius mōnstrat.','Illa stella quam Claudia mōnstrat.','Nūlla stella; lūna clārior est.'],'g:sup'],
['Quid diem facit?',['Lūx sōlis.','Lūx lūnae.','Stellae.'],'v:lux v:sol'],
['Quandō noctēs longissimae sunt?',['Hieme.','Aestāte.','Vēre.'],'g:sup g:time'],
['Quid Gāius numerāre vult?',['Stellās.','Hōrās.','Ovēs.'],'v:numero v:stella']],
form:[
['Illa stella ___ est omnium stellārum.',['clārissima','clārior','clāra'],'g:sup','That star is the brightest of all the stars.'],
['Estne lūna ___ quam sōl?',['clārior','clārissima','clārum'],'g:comp','Is the moon brighter than the sun?'],
['Aestāte noctēs ___ sunt.',['brevissimae','brevissimus','brevissimī'],'g:sup g:adj','In summer the nights are very short.'],
['___ imber et nix ē caelō cadunt.',['Hieme','Hiems','Hiemem'],'g:time','In winter rain and snow fall from the sky.']],
prod:[
['Quid hieme ē caelō cadit?',[['imber'],['nix']],'Hieme imber et nix ē caelō cadunt.','v:imber v:nix g:time','What falls from the sky in winter?'],
['Estne Ferōx canis pigerrimus?',[['pigerrimus']],'Ita, Ferōx canis pigerrimus est.','g:sup','Is Ferox the laziest dog?']]}]},

c14:{parts:[{keep:1},{title:'Vestīmenta',svg:SVG14b,
sents:[
['Hodiē|hodie| diēs|dies|nom,decl5 fēstus|festus|adj est|sum|esse ; tōta|totus|adj familia|familia|nom ad|ad|adacc forum|forum|acc,adacc īre|eo|inf vult|volo|v3s .','Today is a holiday; the whole family wants to go to the forum.'],
['Prīmum|primum| Titus|titus|nom tunicam|tunica|acc induit|induo|v3s , deinde|deinde| togam|toga|acc .','First Titus puts on a tunic, then a toga.'],
['Toga|toga|nom alba|albus|adj et|et|conj longissima|longus|adj,sup est|sum|esse ; Titus|titus|nom eam|is|acc,isea nōn|non|conj saepe|saepe| gerit|gero|v3s .','The toga is white and very long; Titus does not often wear it.'],
['Gāius|gaius|nom : « Pater|pater|voc,decl3 , quōmodo|quomodo| togam|toga|acc induis|induo|v2s ? » Titus|titus|nom : « Nōn|non|conj facile|facilis|adj,neut3 est|sum|esse : toga|toga|nom longa|longus|adj et|et|conj gravis|gravis|adj est|sum|esse . »','Gaius: "Father, how do you put on a toga?" Titus: "It is not easy: the toga is long and heavy."'],
['Gāius|gaius|nom calceōs|calceus|accpl suōs|suus|adj,accpl,suus quaerit|quaero|v3s : duo|duo|num calceī|calceus|nompl sub|sub| lectō|lectus|abl sunt|sum|esse .','Gaius looks for his shoes: two shoes are under the bed.'],
['Aurēlia|aurelia|nom : « Uter|uter|nom,uter calceus|calceus|nom pūrus|purus|adj est|sum|esse ? »','Aurelia: "Which shoe is clean?"'],
['Gāius|gaius|nom : « Neuter|neuter|adj,uter ! Uterque|uterque|adj,uter sordidus|sordidus|adj est|sum|esse : Ferōx|ferox|nom cum|cum|prepabl eīs|is|ablpl,isea in|in|inabl hortō|hortus|inabl lūdere|ludo|inf solet|soleo|v3s . »','Gaius: "Neither! Both are dirty: Ferox usually plays with them in the garden."'],
['Aurēlia|aurelia|nom calceōs|calceus|accpl aquā|aqua|ablmeans lavat|lavo|v3s .','Aurelia washes the shoes with water.'],
['Claudia|claudia|nom duās|duo|num vestēs|vestis|accpl,decl3 habet|habeo|v3s : altera|alter|nom,uter rubra|ruber|adj est|sum|esse , altera|alter|nom,uter alba|albus|adj .','Claudia has two dresses: one is red, the other white.'],
['« Utram|uter|acc,uter vestem|vestis|acc,decl3 induere|induo|inf dēbeō|debeo|v1s ? » rogat|rogo|v3s Claudia|claudia|nom .','"Which dress should I put on?" asks Claudia.'],
['Māter|mater|nom,decl3 : « Utraque|uterque|adj,uter pulchra|pulcher|adj est|sum|esse ; sed|sed|conj rubram|ruber|adj,acc indue|induo|imp , nam|nam| alba|albus|adj longior|longus|adj,comp est|sum|esse . »','Mother: "Both are pretty; but put on the red one, for the white one is longer."'],
['Tandem|tandem| tōta|totus|adj familia|familia|nom pūra|purus|adj ex|ex|prepabl casā|casa|abl,prepabl exit|exeo|v3s .','At last the whole family, clean, goes out of the house.'],
['Sed|sed|conj Ferōx|ferox|nom ex|ex|prepabl hortō|hortus|abl,prepabl currit|curro|v3s et|et|conj vestem|vestis|acc,decl3 Claudiae|claudia|gen sordidam|sordidus|adj,acc facit|facio|v3s !','But Ferox runs out of the garden and makes Claudia\'s dress dirty!']],
comp:[
['Quid Titus prīmum induit?',['Tunicam.','Togam.','Calceōs.'],'v:primum v:induo'],
['Quālis est toga?',['Alba et longissima.','Rubra et brevis.','Sordida.'],'v:toga g:sup'],
['Uter calceus pūrus est?',['Neuter.','Uterque.','Alter.'],'g:uter v:purus'],
['Cūr calceī sordidī sunt?',['Ferōx cum eīs in hortō lūdit.','Gāius cum eīs in marī natāvit.','Imber in viā cadit et via sordida est.'],'v:sordidus v:soleo'],
['Utram vestem Claudia induit?',['Rubram.','Albam.','Neutram.'],'g:uter']],
form:[
['___ calceus pūrus est?',['Uter','Utra','Utrum'],'g:uter','Which shoe is clean?'],
['___ sordidus est.',['Uterque','Utraque','Utrumque'],'g:uter','Both are dirty.'],
['Altera vestis rubra est, ___ alba.',['altera','alter','alterum'],'g:uter','One dress is red, the other white.'],
['Prīmum tunicam induit, ___ togam.',['deinde','numquam','nōndum'],'v:deinde','First he puts on a tunic, then a toga.']],
prod:[
['Uter calceus pūrus est?',[['neuter']],'Neuter; uterque sordidus est.','g:uter','Which shoe is clean?'],
['Quid Titus gerit?',[['togam']],'Titus tunicam et togam gerit.','v:gero v:toga','What does Titus wear?']]}]},

c15:{parts:[{keep:1},{title:'Aulus sērō venit',svg:SVG15b,
sents:[
['Hodiē|hodie| magister|magister|nom sevērus|severus|adj est|sum|esse ; discipulī|discipulus|nompl tacitī|tacitus|adj,nompl sedent|sedeo|v3p .','Today the teacher is strict; the pupils sit in silence.'],
['Magister|magister|nom : « Vōs|vos|nom,pers , discipulī|discipulus|voc , fābulam|fabula|acc recitātis|recito|v2p ; ego|ego|nom,pers audiō|audio|v1s . »','The teacher: "You, pupils, read the story aloud; I listen."'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom recitant|recito|v3p ; sed|sed|conj Aulus|aulus|nom nōndum|nondum| adest|adsum|v3s .','Gaius and Claudia read aloud; but Aulus is not here yet.'],
['Subitō|subito| iānua|ianua|nom aperītur|aperio|pass3 : Aulus|aulus|nom et|et|conj soror|soror|nom,decl3 eius|is|gen,isea Iūlia|iulia|nom intrant|intro|v3p .','Suddenly the door is opened: Aulus and his sister Julia come in.'],
['Magister|magister|nom : « Cūr|cur| sērō|sero| venītis|venio|v2p ? »','The teacher: "Why are you late?"'],
['Aulus|aulus|nom : « Sērō|sero| venīmus|venio|v1p , quia|quia| māter|mater|nom,decl3 nōs|nos|acc,pers in|in|inabl casā|casa|inabl tenet|teneo|v3s . »','Aulus: "We are late because mother keeps us in the house."'],
['Magister|magister|nom virgam|virga|acc sūmit|sumo|v3s : « Sī|si| vērum|verus|adj,acc nōn|non|conj dīcitis|dico|v2p , vōs|vos|acc,pers pūniō|punio|v1s ! »','The teacher takes up the rod: "If you are not telling the truth, I punish you!"'],
['Iūlia|iulia|nom tacet|taceo|v3s ; tandem|tandem| Aulus|aulus|nom : « Vērum|verus|adj,acc nōn|non|conj dīcimus|dico|v1p : in|in|inabl forō|forum|inabl lūdimus|ludo|v1p . »','Julia is silent; at last Aulus says: "We are not telling the truth: we are playing in the forum."'],
['Magister|magister|nom virgam|virga|acc statim|statim| dēpōnit|depono|v3s : « At|at| nunc|nunc| vērum|verus|adj,acc dīcitis|dico|v2p ; itaque|itaque| vōs|vos|acc,pers nōn|non|conj pūniō|punio|v1s . »','The teacher puts down the rod at once: "But now you are telling the truth; so I do not punish you."'],
['« Nisi|nisi| crās|cras| prīmā|primus|adj,ordn hōrā|hora|abl,time adestis|adsum|v2p , vōs|vos|acc,pers pūniō|punio|v1s ! Nunc|nunc| sedēte|sedeo|impl et|et|conj recitāte|recito|impl ! »','"Unless you are here at the first hour tomorrow, I punish you! Now sit down and read aloud!"'],
['Post|post| lūdum|ludus|acc Aulus|aulus|nom Gāiō|gaius|dat dīcit|dico|v3s : « Tū|tu|nom,pers et|et|conj Claudia|claudia|nom bonī|bonus|adj,nompl discipulī|discipulus|nompl estis|sum|v2p ; nōs|nos|nom,pers nōndum|nondum| ! »','After school Aulus says to Gaius: "You and Claudia are good pupils; we are not yet!"'],
['Gāius|gaius|nom rīdet|rideo|v3s : « Nōs|nos|nom,pers quoque|quoque| in|in|inabl forō|forum|inabl lūdere|ludo|inf amāmus|amo|v1p ! »','Gaius laughs: "We love to play in the forum too!"']],
comp:[
['Quālis est magister hodiē?',['Sevērus.','Laetus.','Piger.'],'v:severus'],
['Quis nōndum adest?',['Aulus.','Gāius.','Claudia.'],'v:nondum'],
['Quis cum Aulō intrat?',['Iūlia, soror eius.','Ferōx.','Sextus mīles.'],'v:iulia'],
['Ubi Aulus et Iūlia lūdunt?',['In forō.','In casā.','In lītore.'],'g:v1p'],
['Cūr magister eōs nōn pūnit?',['Nunc vērum dīcunt.','Nōn sērō veniunt.','Ferōx eōs dēfendit.'],'v:punio v:verus']],
form:[
['Cūr sērō ___, Aule et Iūlia?',['venītis','venīmus','venit'],'g:v2p','Why are you late, Aulus and Julia?'],
['Sērō ___, quia māter nōs tenet.',['venīmus','venītis','veniunt'],'g:v1p','We are late because mother keeps us.'],
['Sī vērum nōn dīcitis, ___ pūniō!',['vōs','vōbīs','vester'],'g:pers','If you are not telling the truth, I punish you!'],
['Tū et Claudia bonī discipulī ___.',['estis','sumus','sunt'],'g:v2p','You and Claudia are good pupils.']],
prod:[
['Cūr sērō venītis? (Respondē ut Aulus.)',[['venimus']],'Sērō venīmus, quia in forō lūdimus.','g:v1p','Why are you late? (Answer as Aulus.)'],
['Quid magister discipulīs dīcit?',[['recitate'],['sedete']],'Sedēte et recitāte!','g:impl v:recito','What does the teacher say to the pupils?']]}]}
});
})();
