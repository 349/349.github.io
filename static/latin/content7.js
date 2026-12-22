/* Latina Viva: chapter XXI (Equus et flūmen), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG21a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening at the farm: Marcus, wet and muddy, stands at the door; Aurelia stares at him; Rufus stands behind him with the old horse">${sky('l21a','#f2c48c','#fbe9cf')}<path d="M0 240 q400 -40 800 0 v100 h-800z" fill="#8fb35a"/><rect x="420" y="90" width="300" height="170" fill="#e2c9a0"/><path d="M405 94 l165 -70 l165 70z" fill="#b3261e"/><rect x="540" y="160" width="60" height="100" fill="#6e4127"/>
${fig(570,150,.8,'#8e5a9a','#e0b48e','#3b2a20')}${fig(450,190,.6,'#5a6a7a','#e0b48e','#3b2a20')}<path d="M425 230 q25 10 50 0 M430 215 q20 8 40 0" stroke="#6b4a2a" stroke-width="5" fill="none"/><path d="M440 160 l-4 14 M452 162 l-3 12 M464 160 l-2 12" stroke="#5aa0d8" stroke-width="3"/>
${fig(300,180,.6,'#7d8c5a','#c98f68','#3b2a20')}<ellipse cx="180" cy="240" rx="70" ry="30" fill="#9a7a5a"/><rect x="225" y="190" width="22" height="50" fill="#9a7a5a" transform="rotate(20 236 215)"/><ellipse cx="258" cy="180" rx="20" ry="14" fill="#9a7a5a"/>${[140,165,200,225].map(x=>`<rect x="${x}" y="262" width="9" height="40" fill="#8a6a4a"/>`).join('')}</svg>`;
const SVG21b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="By the river: the old horse stands still on the bank with its head down to drink; Marcus tumbles over its head into the water with a splash; Rufus runs along the bank">${sky('l21b','#a9d3ef','#eef7fb')}<path d="M0 200 q200 -20 800 10 v40 h-800z" fill="#8fb35a"/><rect y="240" width="800" height="100" fill="#3f7fa8"/>
<ellipse cx="300" cy="200" rx="80" ry="32" fill="#9a7a5a"/><path d="M370 190 q40 20 50 50" stroke="#9a7a5a" stroke-width="22" fill="none" stroke-linecap="round"/>${[250,280,320,350].map(x=>`<rect x="${x}" y="222" width="10" height="38" fill="#8a6a4a"/>`).join('')}
<g transform="rotate(130 470 240)">${fig(470,170,.55,'#5a6a7a','#e0b48e','#3b2a20')}</g><path d="M430 250 q20 -40 40 0 q20 -50 40 0 q15 -30 30 0" stroke="#fff" stroke-width="5" fill="none"/>${fig(620,110,.6,'#7d8c5a','#c98f68','#3b2a20')}</svg>`;
const SVG21c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Inside, Aurelia washes a cut on Marcus's knee; Grandfather and Titus look on; the farmer's wife brings a towel">${sky('l21c','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>
${fig(330,190,.55,'#5a6a7a','#e0b48e','#3b2a20')}<circle cx="335" cy="262" r="6" fill="#b3261e"/>${fig(420,140,.75,'#8e5a9a','#e0b48e','#3b2a20')}<rect x="380" y="240" width="40" height="22" rx="6" fill="#c9a46d"/>${fig(560,100,.9,'#8a6a4a','#c98f68','#e8e8e8')}${fig(660,100,.95,'#8a6a4a','#c98f68','#2b2018')}${fig(180,120,.8,'#a07a4a','#c98f68','#3b2a20')}<rect x="200" y="200" width="40" height="30" fill="#f4f1e8"/></svg>`;
const SVG21d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Marcus at a table writes a letter on a wax tablet by lamplight; Ferox lies at his feet">${sky('l21d','#2c2440','#4a3a5a')}<rect y="250" width="800" height="90" fill="#7a5a3a"/><rect x="250" y="200" width="320" height="14" fill="#8c5a36"/><rect x="270" y="214" width="10" height="70" fill="#6e4127"/><rect x="540" y="214" width="10" height="70" fill="#6e4127"/>
<rect x="360" y="182" width="90" height="20" fill="#c9a46d" stroke="#8c5a36"/><rect x="366" y="186" width="78" height="12" fill="#d8b66a"/><path d="M500 190 q10 -6 20 0 l-4 8 h-12z" fill="#c9a46d"/><path d="M510 184 q4 -14 0 -22 q-6 10 0 22" fill="#ffcf5a"/>${fig(380,110,.8,'#5a6a7a','#e0b48e','#3b2a20')}${dog(200,300,.6)}</svg>`;

Object.assign(M.gr,{
perfinf:['Perfect infinitive','-isse: dīcit sē cecidisse (says that he fell).',3],
perfpass:['Perfect passive','-tus est: vulnerātus est (he was wounded), servātī sunt.',3],
postquam:['postquam','after (+ perfect): postquam vēnit…',3],
aliquis:['aliquis, aliquid','someone, something: aliquis venit; aliquid audīvī.',3],
aio:['ait, aiunt','he says, they say (like inquit).',3]});
M.ln=Object.assign(M.ln||{},{perfinf:'Īnfīnītīvus perfectī',perfpass:'Perfectum passīvum',postquam:'postquam',aliquis:'aliquis, aliquid',aio:'āiō: ait, aiunt'});

Object.assign(M.lex,{
volo2:['volō, volāre, volāvī, volātum','per āerem movērī, ut avis','to fly'],
sitio:['sitīre','aquam bibere velle','to be thirsty'],
caput:['caput, capitis n.','pars corporis summa','head'],
periculum:['perīculum, -ī n.','rēs quae nocēre potest','danger'],
consido:['cōnsīdere','sēdem capere','to sit down'],
crus:['crūs, crūris n.','pars corporis inter genū et pedem','leg'],
equito:['equitāre','in equō vehī','to ride (a horse)'],
stabulum:['stabulum, -ī n.','locus ubi equī et bovēs habitant','stable'],
capillus:['capillus, -ī m.','pilī capitis','hair'],
demitto:['dēmittere','deorsum mittere','to let down, lower'],
euge:['euge!','bene!','hooray! well done!'],
evanesco:['ēvānēscere','ab oculīs abīre','to vanish'],
interea:['intereā','eōdem tempore','meanwhile'],
posthac:['posthāc','post hoc tempus','from now on'],
affero:['afferre','ad aliquem ferre','to bring'],
saxum:['saxum, -ī n.','lapis magnus','rock'],
superbe:['superbē','ut vir superbus','proudly'],
vere:['vērē','rē vērā','truly'],
cognosco:['cognōscere','prīmum vidēre et nōscere','to get to know'],
desidero:['dēsīderāre','dolēre quod aliquis abest','to miss, long for'],
iulius:['Iūlius, -a, -um','mēnsis septimus','July'],
primo:['prīmō','initiō','at first'],
stulte:['stultē','stultō modō','foolishly'],
postquam:['postquam','post id tempus quō…','after'],
aliquis:['aliquis, aliquid','nesciō quis','someone, something'],
aio:['āiō, ait','dīcit','says'],
heri:['herī','diē ante hodiē','yesterday'],
vulnero:['vulnerāre','vulnus facere','to wound'],
vulnus:['vulnus, -eris n.','locus ubi corpus laesum est','wound'],
genu:['genū, -ūs n.','pars media crūris','knee'],
lutum:['lutum, -ī n.','terra cum aquā mixta','mud'],
madidus:['madidus, -a, -um','aquā plēnus','wet, soaked'],
consisto:['cōnsistere','subitō stāre','to stop, stand still'],
mergo:['mergere','in aquam dūcere','to dip, sink'],
sanguis:['sanguis, -inis m.','liquor ruber in corpore','blood'],
linteum:['linteum, -ī n.','pannus quō corpus siccātur','towel'],
memini:['meminisse','in animō tenēre','to remember'],
salto:['saltāre','pedibus movērī ad mūsicam','to dance'],
celeriter:['celeriter','celerī modō','quickly']});

M.ch.push({id:'c21',title:'Equus et flūmen',svg:SVG21a,sents:[['Equus|equus|nom et|et|conj flūmen|flumen|nom,neut3 .','The horse and the river.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c21:{parts:[{title:'Quid hodiē fēcistī?',svg:SVG21a,
sents:[
['Vesperī|vesperi| Mārcus|marcus|nom cum|cum|prepabl Rūfō|rufus|abl,prepabl ad|ad|adacc vīllam|villa|acc,adacc redit|redeo|v3s ; vestis|vestis|nom,decl3 eius|is|gen,isea madida|madidus|adj est|sum|esse , et|et|conj crūra|crus|nompl,neut3 lutō|lutum|abl,ablmeans sordida|sordidus|adj,nompl .','In the evening Marcus comes back to the farmhouse with Rufus; his clothes are soaked, and his legs dirty with mud.'],
['Māter|mater|nom,decl3 eum|is|acc,isea videt|video|v3s et|et|conj clāmat|clamo|v3s : « Mārce|marcus|voc ! Quid|quis|quis hodiē|hodie| fēcistī|facio|v2s,perf ? Ubi|ubi| fuistī|sum|esse,perf,v2s ? »','His mother sees him and shouts: "Marcus! What have you done today? Where have you been?"'],
['Mārcus|marcus|nom : « Nihil|nihil| malī|malus|gen fēcī|facio|v1s,perf , māter|mater|voc,decl3 ! Cum|cum|prepabl Rūfō|rufus|abl,prepabl ad|ad|adacc flūmen|flumen|acc,adacc,neut3 equitāvī|equito|v1s,perf , ut|ut| avus|avus|nom prōmīsit|promitto|v3s,perf . »','Marcus: "I have done nothing bad, mother! I rode to the river with Rufus, as Grandfather promised."'],
['« Equum|equus|acc avī|avus|gen ascendī|ascendo|v1s,perf , et|et|conj Rūfus|rufus|nom equum|equus|acc dūxit|duco|v3s,perf ; prīmum|primum| lentē|lente|adv ambulāvimus|ambulo|v1p,perf , deinde|deinde| celeriter|celeriter|adv cucurrimus|curro|v1p,perf . »','"I got on Grandfather\'s horse, and Rufus led the horse; first we walked slowly, then we ran fast."'],
['Aurēlia|aurelia|nom : « Et|et|conj cūr|cur| tam|tam| madidus|madidus|adj es|sum|esse,v2s ? Num|num2| in|in|adacc flūmen|flumen|acc,adacc,neut3 cecidistī|cado|v2s,perf ? »','Aurelia: "And why are you so wet? You didn\'t fall into the river, did you?"'],
['Mārcus|marcus|nom tacet|taceo|v3s ; Rūfus|rufus|nom autem|autem| rīdet|rideo|v3s et|et|conj « Cecidit|cado|v3s,perf , » ait|aio|v3s,aio , « sed|sed|conj ego|ego|nom,pers eum|is|acc,isea ex|ex|prepabl aquā|aqua|abl,prepabl trāxī|traho|v1s,perf . »','Marcus is silent; but Rufus laughs and says: "He fell, but I pulled him out of the water."'],
['Avus|avus|nom , quī|qui|nom,rel omnia|omnis|accpl,decl3 audīvit|audio|v3s,perf , ex|ex|prepabl ātriō|atrium|abl,prepabl venit|venio|v3s : « Quid|quis|quis audīvī|audio|v1s,perf ? Ab|ab|prepabl equō|equus|abl,prepabl meō|meus|adj,abl cecidistī|cado|v2s,perf ? Equus|equus|nom meus|meus|adj numquam|numquam| puerum|puer|acc dēiēcit|deicio|v3s,perf ! »','Grandfather, who has heard everything, comes from the atrium: "What did I hear? You fell off my horse? My horse has never thrown a boy!"'],
['« Equus|equus|nom tuus|tuus|adj mē|ego|acc,pers nōn|non|conj dēiēcit|deicio|v3s,perf , ave|avus|voc , » respondet|respondeo|v3s Mārcus|marcus|nom ; « ipse|ipse|nom cecidī|cado|v1s,perf . »','"Your horse didn\'t throw me, Grandfather," Marcus answers; "I fell by myself."'],
['Titus|titus|nom : « Nārrā|narro|imp nōbīs|nos|dat,pers omnia|omnis|accpl,decl3 , fīlī|filius|voc : quid|quis|quis vīdistī|video|v2s,perf , quid|quis|quis fēcistī|facio|v2s,perf , quōmodo|quomodo| cecidistī|cado|v2s,perf ? »','Titus: "Tell us everything, son: what you saw, what you did, how you fell."'],
['Mārcus|marcus|nom in|in|inabl sellā|sella|inabl cōnsīdit|consido|v3s et|et|conj nārrāre|narro|inf incipit|incipio|v3s : « Hodiē|hodie| māne|mane| , postquam|postquam| cibum|cibus|acc sūmpsimus|sumo|v1p,perf,postquam , ego|ego|nom,pers et|et|conj Rūfus|rufus|nom ad|ad|adacc stabulum|stabulum|acc,adacc īvimus|eo|v1p,perf . »','Marcus sits down on a chair and begins to tell: "This morning, after we had eaten, Rufus and I went to the stable."'],
['« Ibi|ibi| equum|equus|acc avī|avus|gen vīdimus|video|v1p,perf ; senex|senex|nom,decl3 erat|sum|esse,impf , sed|sed|conj magnus|magnus|adj et|et|conj fortis|fortis|adj,decl3 . Rūfus|rufus|nom mē|ego|acc,pers in|in|adacc equum|equus|acc,adacc sustulit|tollo|v3s,perf , et|et|conj nōs|nos|nom,pers ex|ex|prepabl stabulō|stabulum|abl,prepabl exīvimus|exeo|v1p,perf . »','"There we saw Grandfather\'s horse; he was old, but big and strong. Rufus lifted me onto the horse, and we went out of the stable."'],
['« Deinde|deinde| … » Sed|sed|conj Mārcus|marcus|nom fessus|fessus|adj est|sum|esse , et|et|conj Aurēlia|aurelia|nom : « Satis|satis| est|sum|esse , » inquit|inquit|v3s ; « prīmum|primum| lavāberis|lavo|pass12,fut , deinde|deinde| nārrābis|narro|v2s,fut . »','"Then …" But Marcus is tired, and Aurelia says: "That\'s enough; first you will be washed, then you will tell us."']],
comp:[
['Quālis est vestis Mārcī?',['Madida.','Nova.','Sicca.'],'v:madidus'],
['Quid Mārcus cum Rūfō fēcit?',['Ad flūmen equitāvit.','In forō lūsit.','Piscēs cēpit.'],'g:perf'],
['Quis equum dūxit?',['Rūfus.','Avus.','Titus.'],'g:perf'],
['Quis Mārcum ex aquā trāxit?',['Rūfus.','Ferōx.','Agricola.'],'g:perf'],
['Quid avus dē equō suō dīcit?',['Equum suum numquam puerum dēiēcisse.','Equum suum Mārcum in flūmen dēiēcisse.','Equum suum senem et fessum esse.'],'g:perf'],
['Quō Mārcus et Rūfus māne īvērunt?',['Ad stabulum.','Ad mare.','In silvam.'],'g:perf g:postquam']],
form:[
['Quid hodiē ___, Mārce?',['fēcistī','fēcī','fēcit'],'g:perf','What have you done today, Marcus?'],
['Nihil malī ___, māter!',['fēcī','fēcistī','fēcimus'],'g:perf','I have done nothing bad, mother!'],
['Prīmum lentē ___, deinde cucurrimus.',['ambulāvimus','ambulāvistis','ambulāvērunt'],'g:perf','First we walked slowly, then we ran.'],
['Num in flūmen ___?',['cecidistī','cecidī','cadis'],'g:perf','You didn\'t fall into the river, did you?'],
['Ego eum ex aquā ___.',['trāxī','trāxit','trahō'],'g:perf','I pulled him out of the water.']],
prod:[
['Quid Mārcus fēcit? (equitāre)',[['equitavit']],'Mārcus ad flūmen equitāvit.','g:perf','What did Marcus do? (ride)'],
['Quis Mārcum servāvit?',[['rufus']],'Rūfus Mārcum ex aquā trāxit.','g:perf','Who saved Marcus?'],
['Quō īvērunt postquam cibum sūmpsērunt?',[['stabulum']],'Postquam cibum sūmpsērunt, ad stabulum īvērunt.','g:postquam','Where did they go after they had eaten?']]},

{title:'Ad flūmen',svg:SVG21b,
sents:[
['Postquam|postquam| Mārcus|marcus|nom lōtus|lavo|perf,pass,perfpass,nom est|sum|esse,perfpass , Rūfus|rufus|nom , quī|qui|nom,rel melius|bene|adv,comp,compirr nārrat|narro|v3s , rem|res|acc,decl5 tōtam|totus|adj,acc ita|ita| nārrāvit|narro|v3s,perf .','After Marcus was washed, Rufus, who tells things better, told the whole story like this.'],
['« Ē|ex|prepabl stabulō|stabulum|abl,prepabl per|per| agrōs|ager|accpl ad|ad|adacc flūmen|flumen|acc,adacc,neut3 īvimus|eo|v1p,perf . Mārcus|marcus|nom in|in|inabl equō|equus|inabl sēdit|sedeo|v3s,perf , ego|ego|nom,pers pedibus|pes|ablpl,ablmeans,decl3 ambulāvī|ambulo|v1s,perf et|et|conj equum|equus|acc rēxī|rego|v1s,perf . »','"From the stable we went through the fields to the river. Marcus sat on the horse, I walked on foot and guided the horse."'],
['« Mārcus|marcus|nom autem|autem| mox|mox| clāmāvit|clamo|v3s,perf : ‹ Nōlī|nolo|imp,noli tam|tam| lentē|lente|adv ambulāre|ambulo|inf,noli ! Currere|curro|inf volō|volo|v1s,volo ! › Itaque|itaque| equum|equus|acc virgā|virga|abl,ablmeans pulsāvit|pulso|v3s,perf . »','"But Marcus soon shouted: \'Don\'t walk so slowly! I want to run!\' So he hit the horse with a stick."'],
['« Equus|equus|nom , quamquam|quamquam| senex|senex|nom,decl3 est|sum|esse , subitō|subito| celerrimē|celeriter|adv,sup cucurrit|curro|v3s,perf ; ego|ego|nom,pers post|post| eum|is|acc,isea cucurrī|curro|v1s,perf , sed|sed|conj equum|equus|acc tenēre|teneo|inf nōn|non|conj potuī|possum|poss,perf,v1s . »','"The horse, although he is old, suddenly ran very fast; I ran after him, but I could not hold the horse."'],
['« Mārcus|marcus|nom prīmum|primum| rīsit|rideo|v3s,perf et|et|conj ‹ Euge|euge| ! › clāmāvit|clamo|v3s,perf ; deinde|deinde| , postquam|postquam| equus|equus|nom etiam|etiam| celerius|celeriter|adv,comp cucurrit|curro|v3s,perf,postquam , timuit|timeo|v3s,perf et|et|conj tacuit|taceo|v3s,perf . »','"Marcus first laughed and shouted \'Hooray!\'; then, after the horse ran even faster, he got scared and went quiet."'],
['« Ad|ad|adacc flūmen|flumen|acc,adacc,neut3 equus|equus|nom pervēnit|pervenio|v3s,perf et|et|conj in|in|inabl rīpā|ripa|inabl subitō|subito| cōnstitit|consisto|v3s,perf , nam|nam| sitiēbat|sitio|v3s,impf ; caput|caput|acc,neut3 dēmīsit|demitto|v3s,perf et|et|conj aquam|aqua|acc bibit|bibo|v3s,perf . »','"The horse reached the river and suddenly stopped on the bank, for he was thirsty; he put his head down and drank water."'],
['« Mārcus|marcus|nom autem|autem| nōn|non|conj cōnstitit|consisto|v3s,perf ! Per|per| caput|caput|acc,neut3 equī|equus|gen in|in|adacc flūmen|flumen|acc,adacc,neut3 volāvit|volo2|v3s,perf et|et|conj in|in|inabl aquā|aqua|inabl ēvanuit|evanesco|v3s,perf . »','"But Marcus did not stop! He flew over the horse\'s head into the river and disappeared in the water."'],
['« Ego|ego|nom,pers statim|statim| in|in|adacc aquam|aqua|acc,adacc dēsiluī|desilio|v1s,perf , Mārcum|marcus|acc capillīs|capillus|ablpl,ablmeans cēpī|capio|v1s,perf et|et|conj ad|ad|adacc rīpam|ripa|acc,adacc trāxī|traho|v1s,perf . »','"I jumped into the water at once, grabbed Marcus by his hair and pulled him to the bank."'],
['« Equus|equus|nom intereā|interea| , nihil|nihil| cūrāns|curo|nom,ptcpres , aquam|aqua|acc bibēbat|bibo|v3s,impf et|et|conj herbam|herba|acc edēbat|edo|v3s,impf . »','"Meanwhile the horse, caring about nothing, went on drinking water and eating grass."'],
['Avus|avus|nom rīdet|rideo|v3s : « Ita|ita| est|sum|esse equus|equus|nom meus|meus|adj : ubi|ubi| sitit|sitio|v3s , nēmō|nemo|nom eum|is|acc,isea tenēre|teneo|inf potest|possum|poss . Sed|sed|conj cūr|cur| eum|is|acc,isea virgā|virga|abl,ablmeans pulsāvistī|pulso|v2s,perf , Mārce|marcus|voc ? »','Grandfather laughs: "That\'s my horse: when he is thirsty, nobody can hold him. But why did you hit him with a stick, Marcus?"'],
['Mārcus|marcus|nom : « Errāvī|erro|v1s,perf , ave|avus|voc ; posthāc|posthac| equum|equus|acc tuum|tuus|adj nōn|non|conj pulsābō|pulso|v1s,fut . Sed|sed|conj Rūfum|rufus|acc laudā|laudo|imp : ille|ille|nom,hic mē|ego|acc,pers servāvit|servo|v3s,perf ! »','Marcus: "I was wrong, Grandfather; from now on I will not hit your horse. But praise Rufus: he saved me!"'],
['Avus|avus|nom Rūfum|rufus|acc laudāvit|laudo|v3s,perf et|et|conj eī|is|dat,isea nummum|nummus|acc dedit|do|v3s,perf ; Rūfus|rufus|nom laetus|laetus|adj grātiās|gratia|accpl ēgit|ago|v3s,perf .','Grandfather praised Rufus and gave him a coin; Rufus, delighted, thanked him.']],
comp:[
['Quis rem tōtam nārrāvit?',['Rūfus.','Mārcus.','Avus.'],'g:perf'],
['Cūr equus celeriter cucurrit?',['Mārcus eum virgā pulsāvit.','Lupum in agrō vīdit.','Rūfus magnā vōce clāmāvit.'],'g:perf g:ablmeans'],
['Cūr equus in rīpā cōnstitit?',['Sitiēbat.','Fessus erat.','Rūfus eum tenuit.'],'g:perf g:impf'],
['Quid Mārcō accidit?',['Per caput equī in flūmen volāvit.','In agrō dē equō cecidit.','Ab equō in silvam portātus est.'],'g:perf'],
['Quōmodo Rūfus Mārcum cēpit?',['Capillīs.','Manū.','Virgā.'],'g:ablmeans'],
['Quid avus Rūfō dedit?',['Nummum.','Equum.','Virgam.'],'g:perf g:dat']],
form:[
['Ego pedibus ___ et equum rēxī.',['ambulāvī','ambulāvit','ambulō'],'g:perf','I walked on foot and guided the horse.'],
['Equum tenēre nōn ___.',['potuī','possum','poterō'],'g:perf','I could not hold the horse.'],
['Mārcus prīmum ___, deinde timuit.',['rīsit','rīdet','rīdēbit'],'g:perf','Marcus first laughed, then got scared.'],
['Ego statim in aquam ___.',['dēsiluī','dēsiluit','dēsiliō'],'g:perf','I jumped into the water at once.'],
['Ille mē ___!',['servāvit','servat','servābit'],'g:perf','He saved me!']],
prod:[
['Quid equus ad flūmen fēcit?',[['bibit']],'Equus aquam bibit.','g:perf','What did the horse do at the river?'],
['Quid Rūfus fēcit, postquam Mārcus cecidit?',[['desiluit']],'Rūfus in aquam dēsiluit.','g:postquam g:perf','What did Rufus do after Marcus fell?'],
['Quid avus Rūfō dedit?',[['nummum']],'Avus Rūfō nummum dedit.','g:perf','What did Grandfather give Rufus?']]},

{title:'Vulnerātusne es?',svg:SVG21c,
sents:[
['Aurēlia|aurelia|nom genū|genu|acc,decl4 Mārcī|marcus|gen spectat|specto|v3s : « Ecce|ecce| , sanguis|sanguis|nom,decl3 ! Vulnerātus|vulnero|perf,pass,perfpass,nom es|sum|esse,v2s,perfpass , Mārce|marcus|voc ! Ā|ab|agent quō|quis|abl,agent vulnerātus|vulnero|perf,pass,perfpass,nom es|sum|esse,v2s,perfpass ? »','Aurelia looks at Marcus\'s knee: "Look, blood! You have been wounded, Marcus! By what were you wounded?"'],
['Mārcus|marcus|nom : « Ā|ab|agent nūllō|nullus|abl,agent ; aliquid|aliquis|nom,aliquis dūrum|durus|adj,nom in|in|inabl flūmine|flumen|inabl,decl3,neut3 erat|sum|esse,impf , fortasse|fortasse| saxum|saxum|nom , et|et|conj in|in|adacc id|is|acc,isea genū|genu|acc,decl4 meum|meus|adj,acc pulsāvī|pulso|v1s,perf . »','Marcus: "By nobody; there was something hard in the river, perhaps a rock, and I hit my knee on it."'],
['Uxor|uxor|nom,decl3 agricolae|agricola|gen linteum|linteum|acc et|et|conj aquam|aqua|acc calidam|calidus|adj,acc affert|affero|v3s ; vulnus|vulnus|nom,neut3 lavātur|lavo|pass3 , et|et|conj Mārcus|marcus|nom nōn|non|conj flet|fleo|v3s , quamquam|quamquam| dolet|doleo|v3s .','The farmer\'s wife brings a towel and warm water; the wound is washed, and Marcus does not cry, although it hurts.'],
['Titus|titus|nom : « Bene|bene| fēcistī|facio|v2s,perf , quod|quod| nōn|non|conj flēvistī|fleo|v2s,perf ; vir|vir|nom fortis|fortis|adj,decl3 fuistī|sum|esse,perf,v2s . Sed|sed|conj in|in|inabl magnō|magnus|adj,abl perīculō|periculum|inabl fuistī|sum|esse,perf,v2s . »','Titus: "You did well not to cry; you were a brave man. But you were in great danger."'],
['« Ā|ab|agent Rūfō|rufus|abl,agent servātus|servo|perf,pass,perfpass,nom es|sum|esse,v2s,perfpass ; eī|is|dat,isea grātiās|gratia|accpl agere|ago|inf dēbēs|debeo|v2s . »','"You were saved by Rufus; you ought to thank him."'],
['Avus|avus|nom : « Ōlim|olim| ego|ego|nom,pers quoque|quoque| ab|ab|agent equō|equus|abl,agent dēiectus|deicio|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass ; pater|pater|nom,decl3 meus|meus|adj semper|semper| dīcēbat|dico|v3s,impf : ‹ Quī|qui|nom,rel numquam|numquam| cecidit|cado|v3s,perf , numquam|numquam| equitāvit|equito|v3s,perf . › »','Grandfather: "Once I too was thrown off a horse; my father always used to say: \'He who has never fallen has never ridden.\'"'],
['Mārcus|marcus|nom : « Ergō|ergo| nunc|nunc| vērē|vere|adv equitāvī|equito|v1s,perf ! » Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p .','Marcus: "So now I have really ridden!" Everyone laughs.'],
['Posteā|postea| Gāius|gaius|nom et|et|conj Claudia|claudia|nom , quī|qui|nom,rel tōtum|totus|adj,acc diem|dies|acc,time,decl5 in|in|inabl agrīs|ager|ablpl,inabl labōrāvērunt|laboro|v3p,perf , domum|domus|acc,domus redeunt|redeo|v3p .','Later Gaius and Claudia, who have worked in the fields all day, come back to the house.'],
['Claudia|claudia|nom ait|aio|v3s,aio sē|se|acc,indst trīgintā|triginta|num ōva|ovum|accpl,indst collēgisse|colligo|inf,perfinf,indst et|et|conj bovem|bos|acc,indst,decl3 mulsisse|mulgeo|inf,perfinf,indst ; nec|nec|conj ā|ab|agent bove|bos|abl,agent,decl3 pulsāta|pulso|perf,pass,perfpass,nom est|sum|esse,perfpass .','Claudia says that she gathered thirty eggs and milked the cow; and she was not kicked by the cow.'],
['Gāius|gaius|nom dīcit|dico|v3s sē|se|acc,indst frūmentum|frumentum|acc,indst cum|cum|prepabl agricolā|agricola|abl,prepabl messuisse|meto|inf,perfinf,indst , et|et|conj ab|ab|agent agricolā|agricola|abl,agent laudātum|laudo|perf,pass,perfpass,acc,indst esse|sum|inf,indst,perfpass .','Gaius says that he reaped the grain with the farmer, and that he was praised by the farmer.'],
['« Et|et|conj tū|tu|nom,pers , Mārce|marcus|voc , quid|quis|quis fēcistī|facio|v2s,perf ? » interrogat|interrogo|v3s Gāius|gaius|nom . « Aliquis|aliquis|nom,aliquis dīxit|dico|v3s,perf tē|tu|acc,indst,pers in|in|adacc flūmen|flumen|acc,adacc,neut3 cecidisse|cado|inf,perfinf,indst ! »','"And you, Marcus, what did you do?" asks Gaius. "Someone said that you fell into the river!"'],
['Mārcus|marcus|nom superbē|superbe|adv respondet|respondeo|v3s : « Nōn|non|conj cecidī|cado|v1s,perf ; in|in|adacc flūmen|flumen|acc,adacc,neut3 volāvī|volo2|v1s,perf ! Et|et|conj vulnus|vulnus|acc,neut3 accēpī|accipio|v1s,perf , ut|ut| mīles|miles|nom,decl3 ! »','Marcus answers proudly: "I didn\'t fall; I flew into the river! And I got a wound, like a soldier!"']],
comp:[
['Quid Aurēlia in genū Mārcī videt?',['Sanguinem.','Lutum.','Aquam.'],'v:sanguis'],
['Ā quō Mārcus vulnerātus est?',['Ā nūllō: saxum in flūmine erat.','Ab equō, quī eum pede pulsāvit.','Ā Rūfō, quī saxum iēcit.'],'g:perfpass g:aliquis'],
['Ā quō Mārcus servātus est?',['Ā Rūfō.','Ab avō.','Ā Ferōce.'],'g:perfpass'],
['Quid pater avī ōlim dīxit?',['Quī numquam cecidit, numquam equitāvit.','Quī equum pulsat, numquam equitābit.','Puer bonus numquam in flūmen cadit.'],'g:perf'],
['Quid Claudia ait?',['Sē trīgintā ōva collēgisse.','Sē in flūmine natāvisse.','Sē ā bove pulsātam esse.'],'g:perfinf g:aio'],
['Quid aliquis dē Mārcō dīxit?',['Eum in flūmen cecidisse.','Eum optimē equitāvisse.','Eum domī mānsisse.'],'g:perfinf']],
form:[
['Vulnerātus ___, Mārce!',['es','est','sum'],'g:perfpass','You have been wounded, Marcus!'],
['Ā Rūfō ___ es.',['servātus','servāvit','servat'],'g:perfpass','You were saved by Rufus.'],
['Claudia ait sē ōva ___.',['collēgisse','colligere','collēgit'],'g:perfinf','Claudia says that she gathered eggs.'],
['___ dīxit tē in flūmen cecidisse.',['Aliquis','Aliquid','Nēmō'],'g:aliquis','Someone said that you fell into the river.'],
['Gāius dīcit sē ab agricolā laudātum ___.',['esse','est','fuisse'],'g:perfpass','Gaius says that he was praised by the farmer.']],
prod:[
['Ā quō Mārcus servātus est?',[['rufo']],'Mārcus ā Rūfō servātus est.','g:perfpass','By whom was Marcus saved?'],
['Quid Gāius dīcit? (laudāre)',[['laudatum','esse']],'Gāius dīcit sē ab agricolā laudātum esse.','g:perfinf g:perfpass','What does Gaius say? (praise)'],
['Quid Mārcus accēpit, ut mīles?',[['vulnus']],'Mārcus vulnus accēpit.','g:perf','What did Marcus get, like a soldier?']]},

{title:'Epistula ad Aulum',svg:SVG21d,
sents:[
['Postrīdiē|postridie| Mārcus|marcus|nom , quod|quod| genū|genu|nom,decl4 eius|is|gen,isea etiam|etiam| dolet|doleo|v3s , domī|domus|loc,domus manet|maneo|v3s et|et|conj epistulam|epistula|acc ad|ad|adacc Aulum|aulus|acc,adacc scrībit|scribo|v3s .','The next day Marcus, because his knee still hurts, stays at home and writes a letter to Aulus.'],
['« Mārcus|marcus|nom Aulō|aulus|dat salūtem|salus|acc,decl3 dīcit|dico|v3s . Kalendīs|kalendae|abl,time Iūniīs|iunius|adj,abl,ablpl māne|mane| ex|ex|prepabl urbe|urbs|abl,prepabl,decl3 profectī|proficiscor|dep,perf,perfpass,nompl sumus|sum|esse,v1p , et|et|conj vesperī|vesperi| ad|ad|adacc vīllam|villa|acc,adacc avī|avus|gen pervēnimus|pervenio|v1p,perf . »','"Marcus greets Aulus. On the first of June we set out from the town early in the morning, and in the evening we reached Grandfather\'s farm."'],
['« Iter|iter|nom,neut3 longum|longus|adj fuit|sum|esse,perf ; merīdiē|meridies|abl,time,decl5 ad|ad|adacc flūmen|flumen|acc,adacc,neut3 cōnsēdimus|consido|v1p,perf et|et|conj pānem|panis|acc,decl3 cum|cum|prepabl cāseō|caseus|abl,prepabl ēdimus|edo|v1p,perf , sed|sed|conj natāre|nato|inf nōn|non|conj potuimus|possum|poss,perf,v1p . »','"The journey was long; at midday we sat down by a river and ate bread with cheese, but we could not swim."'],
['« Prīmō|primo| diē|dies|abl,time,decl5 Rūfum|rufus|acc cognōvī|cognosco|v1s,perf , fīlium|filius|acc agricolae|agricola|gen ; puer|puer|nom bonus|bonus|adj est|sum|esse et|et|conj multa|multus|adj,accpl dē|de|prepabl agrīs|ager|ablpl,prepabl et|et|conj dē|de|prepabl animālibus|animal|ablpl,prepabl,neut3 scit|scio|v3s . »','"On the first day I got to know Rufus, the farmer\'s son; he is a good boy and knows many things about fields and animals."'],
['« Herī|heri| equum|equus|acc avī|avus|gen ascendī|ascendo|v1s,perf et|et|conj ad|ad|adacc flūmen|flumen|acc,adacc,neut3 equitāvī|equito|v1s,perf . Equum|equus|acc virgā|virga|abl,ablmeans pulsāvī|pulso|v1s,perf — hoc|hic|acc,hic stultē|stulte|adv fēcī|facio|v1s,perf — et|et|conj equus|equus|nom celerrimē|celeriter|adv,sup cucurrit|curro|v3s,perf . »','"Yesterday I mounted Grandfather\'s horse and rode to the river. I hit the horse with a stick (I did that stupidly), and the horse ran very fast."'],
['« Ad|ad|adacc flūmen|flumen|acc,adacc,neut3 equus|equus|nom subitō|subito| cōnstitit|consisto|v3s,perf , et|et|conj ego|ego|nom,pers per|per| caput|caput|acc,neut3 eius|is|gen,isea in|in|adacc aquam|aqua|acc,adacc volāvī|volo2|v1s,perf ! Ā|ab|agent Rūfō|rufus|abl,agent servātus|servo|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass , quī|qui|nom,rel mē|ego|acc,pers capillīs|capillus|ablpl,ablmeans ex|ex|prepabl aquā|aqua|abl,prepabl trāxit|traho|v3s,perf . »','"At the river the horse suddenly stopped, and I flew over his head into the water! I was saved by Rufus, who pulled me out of the water by my hair."'],
['« In|in|inabl flūmine|flumen|inabl,decl3,neut3 genū|genu|acc,decl4 vulnerāvī|vulnero|v1s,perf , et|et|conj multus|multus|adj sanguis|sanguis|nom,decl3 fluxit|fluo|v3s,perf ; nōn|non|conj tamen|tamen| flēvī|fleo|v1s,perf . Pater|pater|nom,decl3 dīxit|dico|v3s,perf mē|ego|acc,indst,pers virum|vir|acc,indst fortem|fortis|adj,acc,indst,decl3 fuisse|sum|inf,perfinf,indst . »','"In the river I hurt my knee, and a lot of blood flowed; yet I did not cry. Father said that I had been a brave man."'],
['« Avus|avus|nom ait|aio|v3s,aio : ‹ Quī|qui|nom,rel numquam|numquam| cecidit|cado|v3s,perf , numquam|numquam| equitāvit|equito|v3s,perf . › Ergō|ergo| ego|ego|nom,pers nunc|nunc| vērus|verus|adj eques|eques|nom,decl3 sum|sum|esse,v1s ! »','"Grandfather says: \'He who has never fallen has never ridden.\' So now I am a real horseman!"'],
['« Gāius|gaius|nom et|et|conj Claudia|claudia|nom in|in|inabl agrīs|ager|ablpl,inabl labōrāvērunt|laboro|v3p,perf ; Claudia|claudia|nom ōva|ovum|accpl collēgit|colligo|v3s,perf , Gāius|gaius|nom frūmentum|frumentum|acc messuit|meto|v3s,perf . Ego|ego|nom,pers nihil|nihil| labōrāvī|laboro|v1s,perf , sed|sed|conj plūs|multus|comp,compirr quam|quam2| illī|ille|nompl,hic vīdī|video|v1s,perf ! »','"Gaius and Claudia worked in the fields; Claudia gathered eggs, Gaius reaped grain. I did no work, but I saw more than they did!"'],
['« Ferōx|ferox|nom quoque|quoque| nōbīscum|nos|abl,pers vēnit|venio|v3s,perf ; post|post| raedam|raeda|acc tōtum|totus|adj,acc iter|iter|acc,neut3 cucurrit|curro|v3s,perf , et|et|conj vesperī|vesperi| tam|tam| fessus|fessus|adj fuit|sum|esse,perf quam|quam3| mūlus|mulus|nom . »','"Ferox came with us too; he ran behind the cart the whole way, and in the evening he was as tired as the mule."'],
['« Rūs|rus|nom,rus mihi|ego|dat,pers prīmō|primo| nōn|non|conj placuit|placeo|v3s,perf , nunc|nunc| placet|placeo|v3s ; sed|sed|conj tē|tu|acc,pers et|et|conj viās|via|accpl Ostiae|ostia|loc,town etiam|etiam| dēsīderō|desidero|v1s . Mēnse|mensis|abl,time,decl3 Iūliō|iulius|adj,abl redībō|redeo|v1s,fut , et|et|conj tibi|tu|dat,pers omnia|omnis|accpl,decl3 nārrābō|narro|v1s,fut . Valē|valeo|imp ! »','"At first I didn\'t like the country, now I do; but I still miss you and the streets of Ostia. I will come back in July and tell you everything. Farewell!"'],
['Mārcus|marcus|nom epistulam|epistula|acc cērā|cera|abl,ablmeans clausit|claudo|v3s,perf et|et|conj avō|avus|dat dedit|do|v3s,perf ; avus|avus|nom eam|is|acc,isea mercātōrī|mercator|dat,decl3 , quī|qui|nom,rel crās|cras| Ostiam|ostia|acc,town ībit|eo|v3s,fut , dabit|do|v3s,fut .','Marcus sealed the letter with wax and gave it to Grandfather; Grandfather will give it to a merchant who will go to Ostia tomorrow.']],
comp:[
['Cūr Mārcus postrīdiē domī manet?',['Genū eius etiam dolet.','Equus avī iterum aegrōtat.','Pater eum domī manēre iubet.'],'g:domus'],
['Quandō familia ad vīllam pervēnit?',['Kalendīs Iūniīs vesperī.','Īdibus Iūniīs merīdiē.','Kalendīs Iūliīs māne.'],'g:perf g:dies'],
['Quem Mārcus prīmō diē cognōvit?',['Rūfum.','Aulum.','Medicum.'],'g:perf'],
['Quid pater dīxit dē Mārcō?',['Eum virum fortem fuisse.','Eum stultum fuisse.','Eum nimis flēvisse.'],'g:perfinf'],
['Quid Gāius et Claudia fēcērunt?',['In agrīs labōrāvērunt.','Equitāvērunt.','Domī dormīvērunt.'],'g:perf'],
['Quandō Mārcus Ostiam redībit?',['Mēnse Iūliō.','Crās.','Numquam.'],'g:fut']],
form:[
['Ex urbe profectī ___.',['sumus','estis','sunt'],'g:perfpass','We set out from the town.'],
['Iter longum ___.',['fuit','erat','erit'],'g:perf','The journey was long.'],
['Natāre nōn ___.',['potuimus','possumus','poterimus'],'g:perf','We could not swim.'],
['Ā Rūfō servātus ___.',['sum','es','est'],'g:perfpass','I was saved by Rufus.'],
['Pater dīxit mē virum fortem ___.',['fuisse','esse','fuit'],'g:perfinf','Father said that I had been a brave man.']],
prod:[
['Ad quem Mārcus epistulam scrībit?',[['aulum']],'Mārcus ad Aulum epistulam scrībit.','g:perf','To whom does Marcus write a letter?'],
['Quid Mārcus herī fēcit? (ascendere)',[['ascendit']],'Mārcus herī equum avī ascendit.','g:perf','What did Marcus do yesterday? (mount)'],
['Quid Claudia collēgit?',[['ova']],'Claudia ōva collēgit.','g:perf','What did Claudia gather?']]}]}
});

Object.assign(M.cards,{
pf:{t:'The perfect: did, has done',h:`<p>The <b>tempus praeteritum perfectum</b> tells what <i>happened</i> or <i>has happened</i>. It is built on the <b>perfect stem</b> with its own endings:</p>
<table class="par lat"><tr><th></th><th>endings</th><th>vocāre</th><th>esse</th></tr><tr><td>1 sg.</td><td>-ī</td><td>vocāv<b>ī</b></td><td>fu<b>ī</b></td></tr><tr><td>2 sg.</td><td>-istī</td><td>vocāv<b>istī</b></td><td>fu<b>istī</b></td></tr><tr><td>3 sg.</td><td>-it</td><td>vocāv<b>it</b></td><td>fu<b>it</b></td></tr><tr><td>1 pl.</td><td>-imus</td><td>vocāv<b>imus</b></td><td>fu<b>imus</b></td></tr><tr><td>2 pl.</td><td>-istis</td><td>vocāv<b>istis</b></td><td>fu<b>istis</b></td></tr><tr><td>3 pl.</td><td>-ērunt</td><td>vocāv<b>ērunt</b></td><td>fu<b>ērunt</b></td></tr></table>
<p><b>Kinds of perfect stem</b></p><table class="par lat"><tr><th>-v-</th><td>vocā-v-ī, audī-v-ī</td></tr><tr><th>-u-</th><td>tim-u-ī, ten-u-ī, pot-u-ī</td></tr><tr><th>-s- / -x-</th><td>rī-s-ī, mī-s-ī, dī-x-ī, trā-x-ī</td></tr><tr><th>doubling</th><td>cu-curr-ī, ce-cid-ī, de-d-ī, ste-t-ī</td></tr><tr><th>long vowel</th><td>vēn-ī, ēd-ī, vīd-ī, fēc-ī, cēp-ī</td></tr></table>
<p><b>Perfect infinitive</b>: stem + <b>-isse</b>: dīcit sē cecid<b>isse</b>. <b>Perfect passive</b>: participle + esse: vulnerāt<b>us est</b>, servātī <b>sunt</b>.</p>`}});
Object.assign(M.ck,{perf:'pf',perfinf:'pf',perfpass:'pf',postquam:'pf'});
M.pairs.push(
['Marcus fell into the river.','Mārcus in flūmen cecidit.','Mārcus in flūmen cadit.','g:perf','cecidit is perfect (fell); cadit is present (falls).'],
['I saw the horse.','Equum vīdī.','Equum videō.','g:perf','vīdī is perfect; videō is present.'],
['You were saved by Rufus.','Ā Rūfō servātus es.','Ā Rūfō servāvistī.','g:perfpass','servātus es is passive (you were saved); servāvistī is active (you saved).'],
['She says that she milked the cow.','Ait sē bovem mulsisse.','Ait sē bovem mulgēre.','g:perfinf','mulsisse is the perfect infinitive: the milking is already done.']);
M.trans.push(
['Put it in the perfect: "Rufus pulled".','Rūfus Mārcum ex aquā trahit.',['Rūfus Mārcum ex aquā trāxit.'],'g:perf'],
['Put it in the perfect: "we went".','Ad flūmen īmus.',['Ad flūmen īvimus.','Ad flūmen iimus.'],'g:perf'],
['Make it passive: "Marcus was saved by Rufus".','Rūfus Mārcum servāvit.',['Mārcus ā Rūfō servātus est.','Ā Rūfō Mārcus servātus est.'],'g:perfpass']);
})();
