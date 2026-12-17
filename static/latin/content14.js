/* Latina Viva: chapter XXVIII (Tempestās in fretō), Titus tells of a storm in the strait of Sicily; Gaius starts a little book. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG28a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening under the tree at the farm: Titus tells a story; the children listen; behind them a painted map shows Greece, the strait and Sicily">${sky('l28a','#e8a46a','#f7dcbc')}<rect y="240" width="800" height="100" fill="#a07a50"/><circle cx="640" cy="120" r="80" fill="#4a7a3a"/><rect x="632" y="170" width="16" height="80" fill="#5a3a22"/>
${fig(360,110,.82,'#8a6a4a','#c98f68','#2b2018')}${fig(200,160,.6,'#3d6fa0','#e0b48e','#3b2a20')}${fig(260,165,.58,'#c0392b','#e0b48e','#3b2a20')}${fig(130,170,.55,'#5a6a7a','#e0b48e','#3b2a20')}${fig(500,130,.72,'#8e5a9a','#e0b48e','#3b2a20')}${dog(300,305,.5)}</svg>`;
const SVG28b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Night storm in a narrow strait between rocky coasts: lightning, huge waves; sailors take in the sail and throw cargo overboard">${sky('l28b','#1a2030','#3a4458')}<path d="M0 0 l120 0 l-20 340 h-100z M800 0 l-130 0 l30 340 h100z" fill="#3a3a3a"/><path d="M0 240 q80 -50 160 0 t160 0 t160 0 t160 0 t160 0 v100 h-800z" fill="#2c4a6a"/>
<path d="M420 20 l-30 70 h24 l-34 80" stroke="#fff6a0" stroke-width="5" fill="none"/><path d="M280 220 h260 l-30 40 h-200z" fill="#5a3a22"/><rect x="400" y="120" width="7" height="100" fill="#3a2414"/>${fig(330,170,.42,'#6a7a8a','#e0b48e','#3b2a20')}${fig(470,172,.42,'#5a6a4a','#e0b48e','#2b2018')}<ellipse cx="560" cy="262" rx="20" ry="12" fill="#a06a3a"/></svg>`;
const SVG28c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Morning in a Sicilian harbour: a crowd on the quay, a flute player, the town's leading man greeting the battered ship; an altar with smoke">${sky('l28c','#bfe3f5','#f4fbff')}<rect y="250" width="800" height="90" fill="#3d7fbf"/><rect y="210" width="460" height="40" fill="#b0a080"/><path d="M500 250 h220 l-26 30 h-170z" fill="#5a3a22"/><rect x="600" y="160" width="6" height="90" fill="#3a2414"/>
${fig(120,120,.6,'#d8d0c0','#c98f68','#e8e8e8')}${fig(200,130,.55,'#8a5a2a','#c98f68','#2b2018')}<path d="M226 150 l30 -10" stroke="#c9a040" stroke-width="4"/>${fig(270,140,.5,'#6a6a9a','#e0b48e','#3b2a20')}${fig(320,140,.5,'#9a6a4a','#e0b48e','#3b2a20')}${fig(370,140,.5,'#4a7a6a','#e0b48e','#2b2018')}<rect x="400" y="180" width="30" height="30" fill="#ddd"/><path d="M415 175 q-10 -30 10 -50" stroke="#aaa" stroke-width="4" fill="none"/></svg>`;
const SVG28d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Gaius at a table by lamplight writing in a small book of wax tablets; Claudia reads over his shoulder">${sky('l28d','#3a2c3e','#6a4c5a')}<rect y="240" width="800" height="100" fill="#6a4a32"/><rect x="250" y="200" width="300" height="14" fill="#4a3220"/><rect x="330" y="186" width="80" height="14" fill="#d8c070"/><ellipse cx="480" cy="190" rx="10" ry="6" fill="#ffcf5a"/>
${fig(360,90,.78,'#3d6fa0','#e0b48e','#3b2a20')}${fig(480,110,.62,'#c0392b','#e0b48e','#3b2a20')}</svg>`;

Object.assign(M.gr,{
subjimpf:['Imperfect subjunctive','infinitive + endings: amāret, vidēret, legeret, audīret, esset, posset.',5],
result:['Result clauses (ut, ut nōn)','tantus ventus erat ut nēmō stāre posset: so great that…; after tam, ita, tantus, tot, adeō.',5],
seq:['Sequence of tenses','present main verb → present subjunctive; past main verb → imperfect subjunctive.',5]});
M.ln=Object.assign(M.ln||{},{subjimpf:'Coniūnctīvus imperfectī',result:'ut cōnsecūtīvum',seq:'Cōnsecūtiō temporum'});

Object.assign(M.lex,{
angustus:['angustus, -a, -um','nōn lātus','narrow'],
periculosus:['perīculōsus, -a, -um','plēnus perīculī','dangerous'],
operio:['operiō, operīre, -uisse, -ertum','tegere','cover'],
tono:['tonō, tonāre, -uisse','sonum magnum facere (dē caelō)','thunder'],
supero:['superāre','vincere; suprā īre','overcome, surpass'],
celeritas:['celeritās, -ātis f.','rēs celeris, cursus celer','speed'],
fragor:['fragor, -ōris m.','sonus rērum frangentium','crash'],
appareo:['appāreō, appārēre, -uisse','vidērī, in cōnspectum venīre','appear'],
sollicitus:['sollicitus, -a, -um','plēnus cūrae et timōris','anxious'],
noctu:['noctū','nocte','by night'],
inscribo:['īnscrībō, īnscrībere, -psisse, -ptum','in rē scrībere','write on, inscribe'],
omitto:['omittō, omittere, -mīsisse, -missum','nōn facere, praetermittere','leave out, omit'],
tonitrus:['tonitrus, -ūs m.','sonus caelī magnus','thunder'],
alte:['altē','in altum, magnā altitūdine','high, deep'],
fretum:['fretum, -ī n.','mare angustum inter duās terrās','strait'],
animus:['animus, -ī m.','mēns, id quō cōgitāmus et sentīmus','mind, spirit, courage'],
fama:['fāma, -ae f.','id quod hominēs nārrant (vērum aut falsum)','rumour, report'],
libellus:['libellus, -ī m.','liber parvus','little book'],
dictum:['dictum, -ī n.','id quod dictum est, sententia','saying'],
princeps:['prīnceps, -ipis m.','vir prīmus et potentissimus','leading man, chief'],
tibicen:['tībīcen, -inis m.','quī tībiā canit','flute player'],
tibia:['tībia, -ae f.','īnstrūmentum mūsicum quod īnflātur','pipe, flute'],
potestas:['potestās, -ātis f.','vīs, imperium','power'],
mundus:['mundus, -ī m.','caelum et terra et omnia quae sunt','world'],
vigilia:['vigilia, -ae f.','pars noctis (quattuor sunt)','night watch'],
contraho:['contrahere','in ūnum trahere, minuere','to draw in, take in (sail)'],
malus2:['mālus, -ī m.','lignum altum in nāve, quod vēlum sustinet','mast'],
procella:['procella, -ae f.','ventus vehemēns, tempestās','gale'],
fulmen:['fulmen, -inis n.','ignis ē caelō cadēns','lightning, thunderbolt'],
prora:['prōra, -ae f.','pars prīma nāvis','prow'],
siculus:['Siculus, -a, -um','ex Siciliā','Sicilian'],
naufragium:['naufragium, -ī n.','nāvis frācta et mersa','shipwreck'],
votum:['vōtum, -ī n.','prōmissum deīs datum','vow'],
ara:['āra, -ae f.','locus ubi deīs sacrificātur','altar'],
sacrifico:['sacrificāre','deīs dōnum dare (animal, vīnum…)','to sacrifice'],
cano:['canere','vōce aut tībiā mūsicam facere','to sing, play'],
sapiens:['sapiēns, -entis','quī multa scit et bene iūdicat','wise'],
spes:['spēs, speī f.','animus quī bonum exspectat','hope'],
adeo2:['adeō','tantum, tam','so much, to such a degree'],
tremo:['tremere','timōre aut frīgore movērī','to tremble'],
undique:['undique','ex omnibus partibus','from all sides'],
navigatio:['nāvigātiō, -ōnis f.','iter per mare','voyage'],
servo2:['servāre','salvum facere','to save, keep'],
gaudium2:['laetitia, -ae f.','gaudium','joy'],
});

M.ch.push({id:'c28',title:'Tempestās in fretō',svg:SVG28a,sents:[['Tempestās|tempestas|nom,decl3 in|in|inabl fretō|fretum|inabl .','A storm in the strait.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c28:{parts:[{title:'Titus nārrat',svg:SVG28a,
sents:[
['Vesperī|vesperi| , post|post|adacc vindēmiam|vindemia|acc,adacc , līberī|liberi|nompl patrem|pater|acc,decl3 ōrant|oro|v3p ut|ut2|indcmd,seq dē|de|prepabl nāvigātiōne|navigatio|abl,prepabl,decl3 suā|suus|adj,abl,suus nārret|narro|v3s,subjpr,indcmd,seq ; Mārcus|marcus|nom enim|enim| audīverat|audio|v3s,plpf nāvem|navis|acc,decl3,indst in|in|inabl fretō|fretum|inabl paene|paene|haud mersam|mergo|perf,pass,perfpass,acc,indst esse|sum|inf,perfpass,indst .','In the evening, after the grape harvest, the children beg their father to tell them about his voyage; for Marcus had heard that the ship had almost sunk in the strait.'],
['Titus|titus|nom , quī|qui|nom,rel iam|iam| quiētem|quies|acc,decl3 cupiēbat|cupio|v3s,impf , tamen|tamen| nārrāre|narro|inf incipit|incipio|v3s : « Ā|ab|prepabl Graeciā|graecia|abl,prepabl profectī|proficiscor|dep,perf,perfpass,nompl,deptemp , per|per| fretum|fretum|acc Siculum|siculus|adj,acc nāvigābāmus|navigo|v1p,impf ; ibi|ibi| mare|mare|nom,neut3 angustum|angustus|adj,nom et|et|conj perīculōsum|periculosus|adj,nom est|sum|esse . »','Titus, who was already longing for rest, nevertheless begins: "Having set out from Greece, we were sailing through the strait of Sicily; there the sea is narrow and dangerous."'],
['« Fretum|fretum|nom tam|tam| angustum|angustus|adj,nom erat|sum|esse,impf ut|ut2|result ab|ab|prepabl utrāque|uterque|adj,abl parte|pars|abl,prepabl,decl3 terram|terra|acc vidērēmus|video|v1p,subjimpf,result ; itaque|itaque| gubernātor|gubernator|nom,decl3 nautīs|nauta|dat imperāvit|impero|v3s,perf ut|ut2|indcmd,seq dīligenter|diligenter|adv vigilārent|vigilo|v3p,subjimpf,indcmd,seq . »','"The strait was so narrow that we saw land on both sides; so the helmsman ordered the sailors to keep careful watch."'],
['« Prīmā|primus|adj,ordn,abl vigiliā|vigilia|abl,time caelum|caelum|nom serēnum|serenus|adj,nom erat|sum|esse,impf , et|et|conj nautae|nauta|nompl cantābant|canto|v3p,impf ; sed|sed|conj tertiā|tertius|adj,ordn,abl vigiliā|vigilia|abl,time subitō|subito| procella|procella|nom orta|orior|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass . »','"In the first watch the sky was clear and the sailors were singing; but in the third watch suddenly a gale arose."'],
['« Tantus|tantus|adj,nom erat|sum|esse,impf ventus|ventus|nom ut|ut2|result nēmō|nemo|nom in|in|inabl nāve|navis|inabl,decl3 stāre|sto|inf posset|possum|poss,v3s,subjimpf,result ; flūctūs|fluctus|nompl,decl4 tam|tam| altī|altus|adj,nompl erant|sum|esse,impf,v3p ut|ut2|result nāvem|navis|acc,decl3 tōtam|totus|adj,acc operīrent|operio|v3p,subjimpf,result . »','"The wind was so strong that no one on the ship could stand; the waves were so high that they covered the whole ship."'],
['Claudia|claudia|nom : « Timēbāsne|timeo|v2s,impf,ne , pater|pater|voc,decl3 ? » Titus|titus|nom : « Timēbam|timeo|v1s,impf , fīlia|filia|voc ; sed|sed|conj animum|animus|acc fortem|fortis|adj,acc,decl3 ostendēbam|ostendo|v1s,impf , nē|ne3|ut nautae|nauta|nompl dēspērārent|despero|v3p,subjimpf,ut,seq . »','Claudia: "Were you afraid, father?" Titus: "I was afraid, daughter; but I showed a brave spirit, so that the sailors would not despair."'],
['Mārcus|marcus|nom : « Ego|ego|nom,pers nōn|non|conj timeō|timeo|v1s ! » Aurēlia|aurelia|nom rīdet|rideo|v3s : « Herī|heri| tamen|tamen| , ubi|ubi| tonuit|tono|v3s,perf , tam|tam| timidus|timidus|adj erās|sum|esse,impf,v2s ut|ut2|result sub|sub|prepabl lectō|lectus|abl,prepabl latērēs|lateo|v2s,subjimpf,result ! »','Marcus: "I\'m not afraid!" Aurelia laughs: "Yet yesterday, when it thundered, you were so frightened that you hid under the bed!"'],
['Titus|titus|nom pergit|pergo|v3s : « Gubernātor|gubernator|nom,decl3 , ut|ut2|ut nāvem|navis|acc,decl3 servāret|servo|v3s,subjimpf,ut,seq , nautīs|nauta|dat imperāvit|impero|v3s,perf ut|ut2|indcmd vēlum|velum|acc contraherent|contraho|v3p,subjimpf,indcmd et|et|conj ad|ad|adacc rēmōs|remus|accpl,adacc sedērent|sedeo|v3p,subjimpf,indcmd . »','Titus goes on: "The helmsman, to save the ship, ordered the sailors to take in the sail and sit at the oars."']],
comp:[
['Quid līberī patrem ōrant?',['Ut dē nāvigātiōne suā nārret.','Ut sēcum in vīneā labōret.','Ut dōna ē Graeciā ostendat.'],'g:indcmd'],
['Quam angustum erat fretum?',['Tam angustum ut ab utrāque parte terra vidērētur.','Tam lātum ut nūlla terra vidērētur.','Nōn angustum, sed lātum et tranquillum.'],'g:result'],
['Quid gubernātor nautīs prīmum imperāvit?',['Ut dīligenter vigilārent.','Ut vēlum contraherent.','Ut fortiter rēmigārent.'],'g:subjimpf'],
['Quantus erat ventus?',['Tantus ut nēmō stāre posset.','Tam lēnis ut nautae cantārent.','Nūllus.'],'g:result'],
['Cūr Titus animum fortem ostendēbat?',['Nē nautae dēspērārent.','Ut fīliī eum laudārent.','Quia nihil timēbat.'],'g:ut']],
form:[
['Gubernātor imperāvit ut nautae ___.',['vigilārent','vigilent','vigilant'],'g:seq','The helmsman ordered the sailors to keep watch.'],
['Tantus erat ventus ut nēmō stāre ___.',['posset','possit','poterat'],'g:result','The wind was so strong that no one could stand.'],
['Animum fortem ostendēbam, nē nautae ___.',['dēspērārent','dēspērent','dēspērābant'],'g:seq','I showed courage so that the sailors would not despair.'],
['Līberī patrem ōrant ut ___.',['nārret','nārrāret','nārrat'],'g:seq','The children beg their father to tell them.']],
prod:[
['Quid gubernātor imperāvit? (contrahere)',[['contraherent']],'Imperāvit ut vēlum contraherent.','g:subjimpf','What did the helmsman order?'],
['Quam altī erant flūctūs? (operīre)',[['operirent']],'Tam altī ut nāvem tōtam operīrent.','g:result','How high were the waves?'],
['Cūr nautae ad rēmōs sēdērunt? (servāre)',[['servarent']],'Ut nāvem servārent.','g:ut','Why did the sailors sit at the oars?']]},

{title:'Mercēs in mare',svg:SVG28b,
sents:[
['« Nāvis|navis|nom,decl3 autem|autem| mercibus|merx|ablpl,ablmeans,decl3 tam|tam| gravis|gravis|adj,decl3 erat|sum|esse,impf ut|ut2|result flūctūs|fluctus|nompl,decl4 superāre|supero|inf nōn|non|conj posset|possum|poss,v3s,subjimpf,result ; aqua|aqua|nom undique|undique| intrābat|intro|v3s,impf . »','"But the ship was so heavy with cargo that it could not rise over the waves; water was coming in from all sides."'],
['« Tum|tum| gubernātor|gubernator|nom,decl3 , ut|ut2|ut nāvem|navis|acc,decl3 levāret|levo|v3s,subjimpf,ut,seq , mē|ego|acc,pers rogāvit|rogo|v3s,perf ut|ut2|indcmd,seq nautīs|nauta|dat permitterem|permitto|v1s,subjimpf,indcmd,seq mercēs|merx|accpl,decl3 in|in|adacc mare|mare|acc,adacc,neut3 iacere|iacio|inf . »','"Then the helmsman, to lighten the ship, asked me to allow the sailors to throw the cargo into the sea."'],
['« Difficile|difficilis|adj,nom,decl3 erat|sum|esse,impf , nam|nam| mercēs|merx|nompl,decl3 pretiōsae|pretiosus|adj,nompl erant|sum|esse,impf,v3p ; sed|sed|conj vīta|vita|nom nautārum|nauta|gen mihi|ego|dat,pers cārior|carus|adj,comp erat|sum|esse,impf quam|quam2| pecūnia|pecunia|nom . Permīsī|permitto|v1s,perf . »','"It was hard, for the goods were valuable; but the sailors\' lives were dearer to me than money. I allowed it."'],
['« Nautae|nauta|nompl amphorās|amphora|accpl et|et|conj saccōs|saccus|accpl in|in|adacc flūctūs|fluctus|accpl,adacc,decl4 iēcērunt|iacio|v3p,perf , tantā|tantus|adj,abl celeritāte|celeritas|abl,ablmeans,decl3 ut|ut2|result brevī|brevi| nāvis|navis|nom,decl3 levior|levis|adj,comp,decl3 fieret|fio|v3s,subjimpf,result . »','"The sailors threw jars and sacks into the waves, so fast that the ship soon became lighter."'],
['« Subitō|subito| fulmen|fulmen|nom,neut3 in|in|adacc mālum|malus2|acc,adacc cecidit|cado|v3s,perf , et|et|conj tantus|tantus|adj,nom fragor|fragor|nom,decl3 fuit|sum|esse,perf ut|ut2|result omnēs|omnis|adj,nompl,decl3 in|in|adacc genua|genu|accpl,adacc,neut3 caderent|cado|v3p,subjimpf,result et|et|conj deōs|deus|accpl precārentur|precor|dep,v3p,subjimpf,result . »','"Suddenly a thunderbolt struck the mast, and the crash was so great that everyone fell to their knees and prayed to the gods."'],
['« Ego|ego|nom,pers Neptūnō|neptunus|dat vōtum|votum|acc fēcī|facio|v1s,perf : ‹ Sī|si| nōs|nos|acc,pers servābis|servo|v2s,fut , in|in|inabl portū|portus|inabl,decl4 tibi|tu|dat,pers sacrificābō|sacrifico|v1s,fut . › Deinde|deinde| nautās|nauta|accpl hortātus|hortor|dep,perf,perfpass,nom,deptemp sum|sum|esse,v1s,perfpass ut|ut2|indcmd,seq fortiter|fortiter|adv rēmigārent|remigo|v3p,subjimpf,indcmd,seq . »','"I made a vow to Neptune: \'If you save us, I will sacrifice to you in the harbour.\' Then I urged the sailors to row bravely."'],
['« Tōtam|totus|adj,acc noctem|nox|acc,time,decl3 labōrāvimus|laboro|v1p,perf ; manūs|manus|nompl,decl4 nostrae|noster|adj,nompl adeō|adeo2| dolēbant|doleo|v3p,impf ut|ut2|result rēmōs|remus|accpl vix|vix| tenēre|teneo|inf possēmus|possum|poss,v1p,subjimpf,result . »','"We toiled all night; our hands hurt so much that we could scarcely hold the oars."'],
['Gāius|gaius|nom : « Quid|quis|quis tum|tum| fēcistis|facio|v2p,perf ? » Titus|titus|nom : « Gubernātor|gubernator|nom,decl3 nōs|nos|acc,pers monuit|moneo|v3s,perf nē|ne3|indcmd,seq dēsinerēmus|desino|v1p,subjimpf,indcmd,seq : ‹ Nōlīte|nolo|impl,noli dēspērāre|despero|inf ! Lūx|lux|nom,decl3 mox|mox| veniet|venio|v3s,fut . › »','Gaius: "What did you do then?" Titus: "The helmsman warned us not to stop: \'Don\'t despair! Daylight will come soon.\'"']],
comp:[
['Cūr nāvis flūctūs superāre nōn poterat?',['Mercibus tam gravis erat.','Vēlum nūllum habēbat.','Gubernātor dormiēbat.'],'g:result'],
['Quid gubernātor Titum rogāvit?',['Ut nautīs permitteret mercēs in mare iacere.','Ut Neptūnō in portū sacrificāret.','Ut ipse ad rēmōs cum nautīs sedēret.'],'g:subjimpf'],
['Cūr Titus permīsit?',['Vīta nautārum eī cārior erat quam pecūnia.','Mercēs eius nūllīus pretiī erant.','Neptūnus ipse eum id facere iussit.'],'v:vita'],
['Quid fēcērunt omnēs, ubi fulmen cecidit?',['In genua cecidērunt et deōs precātī sunt.','In mare saluērunt et ad lītus natāvērunt.','Rīsērunt et cantāre coepērunt.'],'g:result'],
['Quid gubernātor nautās monuit?',['Nē dēsinerent.','Ut dormīrent.','Ut nāvem relinquerent.'],'g:indcmd']],
form:[
['Gubernātor mē rogāvit ut nautīs ___.',['permitterem','permittam','permittēbam'],'g:seq','The helmsman asked me to allow the sailors.'],
['Tantus fragor fuit ut omnēs in genua ___.',['caderent','cadant','cadēbant'],'g:result','The crash was so great that everyone fell to their knees.'],
['Manūs adeō dolēbant ut rēmōs vix tenēre ___.',['possēmus','possumus','possīmus'],'g:result','Our hands hurt so much that we could scarcely hold the oars.'],
['Nautās hortātus sum ut fortiter ___.',['rēmigārent','rēmigent','rēmigābant'],'g:subjimpf','I urged the sailors to row bravely.']],
prod:[
['Quid Titus nautās hortātus est? (rēmigāre)',[['remigarent']],'Hortātus est ut fortiter rēmigārent.','g:subjimpf','What did Titus urge the sailors to do?'],
['Quantus fuit fragor? (cadere)',[['caderent']],'Tantus ut omnēs in genua caderent.','g:result','How great was the crash?'],
['Cūr mercēs in mare iēcērunt? (levāre)',[['levarent']],'Ut nāvem levārent.','g:ut','Why did they throw the cargo into the sea?']]},

{title:'In portū Siculō',svg:SVG28c,
sents:[
['« Tandem|tandem| lūx|lux|nom,decl3 vēnit|venio|v3s,perf , et|et|conj ventus|ventus|nom adeō|adeo2| cecidit|cado|v3s,perf ut|ut2|result mare|mare|nom,neut3 iterum|iterum| tranquillum|tranquillus|adj,nom esset|sum|esse,subjimpf,result ; procul|procul| lītus|litus|nom,neut3 Siciliae|sicilia|gen appārēbat|appareo|v3s,impf . »','"At last daylight came, and the wind dropped so much that the sea was calm again; far off the coast of Sicily appeared."'],
['« Ubi|ubi| in|in|adacc portum|portus|acc,adacc,decl4 intrāvimus|intro|v1p,perf , magna|magnus|adj turba|turba|nom in|in|inabl lītore|litus|inabl,neut3 stābat|sto|v3s,impf ; fāma|fama|nom enim|enim| per|per| oppidum|oppidum|acc ierat|eo|v3s,plpf nāvem|navis|acc,decl3,indst nostram|noster|adj,acc,indst naufragium|naufragium|acc fēcisse|facio|inf,perfinf,inf6,indst . »','"When we entered the harbour, a large crowd was standing on the shore; for a rumour had gone round the town that our ship had been wrecked."'],
['« Prīnceps|princeps|nom,decl3 oppidī|oppidum|gen , vir|vir|nom sapiēns|sapiens|adj,nom,decl3 , ad|ad|adacc nōs|nos|acc,pers,adacc vēnit|venio|v3s,perf et|et|conj servīs|servus|dat imperāvit|impero|v3s,perf ut|ut2|indcmd,seq nautīs|nauta|dat cibum|cibus|acc et|et|conj vestēs|vestis|accpl,decl3 siccās|siccus|adj,accpl darent|do|v3p,subjimpf,indcmd,seq . »','"The leading man of the town, a wise man, came to us and ordered his slaves to give the sailors food and dry clothes."'],
['« Ego|ego|nom,pers , ut|ut2|ut vōtum|votum|acc solverem|solvo|v1s,subjimpf,ut,seq , ad|ad|adacc āram|ara|acc,adacc Neptūnī|neptunus|gen iī|eo|v1s,perf et|et|conj ibi|ibi| sacrificāvī|sacrifico|v1s,perf ; tībīcen|tibicen|nom,decl3 tībiā|tibia|abl,ablmeans canēbat|cano|v3s,impf , nē|ne3|ut quis|quis|nom,aliquis verba|verbum|accpl mala|malus|adj,accpl audīret|audio|v3s,subjimpf,ut,seq . »','"To fulfil my vow, I went to Neptune\'s altar and sacrificed there; a flute player played the pipe, so that no one would hear words of ill omen."'],
['« Tanta|tantus|adj,nom erat|sum|esse,impf laetitia|gaudium2|nom nautārum|nauta|gen ut|ut2|result alius|alius|adj,nom alium|alius|adj,acc amplecterētur|amplector|dep,v3s,subjimpf,result et|et|conj multī|multus|adj,nompl lacrimās|lacrima|accpl nōn|non|conj tenērent|teneo|v3p,subjimpf,result . »','"The sailors\' joy was so great that they hugged one another and many could not hold back their tears."'],
['« Prīnceps|princeps|nom,decl3 mē|ego|acc,pers ōrāvit|oro|v3s,perf ut|ut2|indcmd,seq paucōs|paucus|adj,accpl diēs|dies|accpl,time,decl5 apud|apud| sē|se|acc,pers manērem|maneo|v1s,subjimpf,indcmd,seq , ut|ut2|ut nāvis|navis|nom,decl3 reficerētur|reficio|pass3,subjimpf,ut,seq . »','"The leading man begged me to stay with him for a few days, so that the ship could be repaired."'],
['Aurēlia|aurelia|nom : « Et|et|conj nōs|nos|nom,pers hīc|hic2| tam|tam| sollicitae|sollicitus|adj,nompl erāmus|sum|esse,impf,v1p ut|ut2|result noctū|noctu| dormīre|dormio|inf nōn|non|conj possēmus|possum|poss,v1p,subjimpf,result ! Deīs|deus|dat grātiās|gratia|accpl agō|ago|v1s , quod|quod| salvus|salvus|adj rediistī|redeo|v2s,perf . »','Aurelia: "And we here were so anxious that we could not sleep at night! I thank the gods that you have come back safe."'],
['Titus|titus|nom uxōrem|uxor|acc,decl3 amplectitur|amplector|dep,v3s : « Mare|mare|nom,neut3 , ut|ut|ut vidētis|video|v2p , magnam|magnus|adj,acc potestātem|potestas|acc,decl3 habet|habeo|v3s ; nēmō|nemo|nom tam|tam| fortis|fortis|adj,decl3 est|sum|esse ut|ut2|result id|is|acc,isea nōn|non|conj timeat|timeo|v3s,subjpr,result . »','Titus hugs his wife: "The sea, as you see, has great power; no one is so brave that he does not fear it."']],
comp:[
['Quid accidit, ubi lūx vēnit?',['Ventus adeō cecidit ut mare tranquillum esset.','Procella maior facta est quam anteā.','Nāvis in flūctibus mersa est.'],'g:result'],
['Cūr turba in lītore stābat?',['Fāma nāvem naufragium fēcisse per oppidum ierat.','Rēx cum mīlitibus multīs in oppidum advēnerat.','Diēs fēstus erat et lūdī in lītore parābantur.'],'v:fama'],
['Quid prīnceps servīs imperāvit?',['Ut nautīs cibum et vestēs siccās darent.','Ut nāvem frāctam celeriter vēnderent.','Ut tībiā canerent et cantārent.'],'g:subjimpf'],
['Cūr Titus ad āram Neptūnī iit?',['Ut vōtum solveret.','Ut nāvem reficeret.','Ut fugeret.'],'g:ut'],
['Quanta erat laetitia nautārum?',['Tanta ut alius alium amplecterētur.','Nūlla, nam nāvis āmissa erat.','Parva, quia fessī erant.'],'g:result']],
form:[
['Ventus adeō cecidit ut mare tranquillum ___.',['esset','sit','erat'],'g:result','The wind dropped so much that the sea was calm.'],
['Prīnceps servīs imperāvit ut cibum ___.',['darent','dent','dabant'],'g:seq','The leading man ordered the slaves to give food.'],
['Ad āram iī ut vōtum ___.',['solverem','solvam','solvī'],'g:ut','I went to the altar to fulfil my vow.'],
['Nēmō tam fortis est ut mare nōn ___.',['timeat','timēret','timet'],'g:seq','No one is so brave as not to fear the sea.']],
prod:[
['Quid prīnceps Titum ōrāvit? (manēre)',[['maneret']],'Ōrāvit ut paucōs diēs apud sē manēret.','g:subjimpf','What did the leading man beg Titus?'],
['Quam sollicitae erant Aurēlia et fīlia? (posse)',[['possemus'],['possent']],'Tam sollicitae ut dormīre nōn possent.','g:result','How anxious were Aurelia and her daughter?'],
['Cūr tībīcen canēbat? (audīre)',[['audiret']],'Nē quis verba mala audīret.','g:ut','Why was the flute player playing?']]},

{title:'Libellus Gāiī',svg:SVG28d,
sents:[
['Posterō|posterus|adj,abl diē|dies|abl,time,decl5 Gāius|gaius|nom libellum|libellus|acc novum|novus|adj,acc sūmit|sumo|v3s , ut|ut2|ut omnia|omnis|accpl,decl3 quae|qui|accpl,rel pater|pater|nom,decl3 nārrāvit|narro|v3s,perf īnscrībat|inscribo|v3s,subjpr,ut,seq ; tanta|tantus|adj,nom est|sum|esse eius|is|gen,isea cūra|cura|nom ut|ut2|result nihil|nihil|acc omittat|omitto|v3s,subjpr,result .','The next day Gaius takes a new little book, to write in it everything his father told; his care is so great that he leaves nothing out.'],
['Claudia|claudia|nom eum|is|acc,isea rogat|rogo|v3s : « Cūr|cur| haec|hic|accpl,hic scrībis|scribo|v2s ? » Gāius|gaius|nom : « Scrībō|scribo|v1s nē|ne3|ut oblīvīscar|obliviscor|dep,v1s,subjpr,ut ; volō|volo|v1s,volo enim|enim| fābulam|fabula|acc patris|pater|gen,decl3 līberīs|liberi|dat meīs|meus|adj,dat ōlim|olim| nārrāre|narro|inf . »','Claudia asks him: "Why are you writing this?" Gaius: "I write so that I don\'t forget; for some day I want to tell father\'s story to my children."'],
['In|in|inabl prīmā|primus|adj,ordn,abl pāginā|pagina|inabl Gāius|gaius|nom dicta|dictum|accpl patris|pater|gen,decl3 scrībit|scribo|v3s : « Vīta|vita|nom hominum|homo|gen,decl3 cārior|carus|adj,comp est|sum|esse quam|quam2| aurum|aurum|nom . » « Nēmō|nemo|nom tam|tam| fortis|fortis|adj,decl3 est|sum|esse ut|ut2|result mare|mare|acc,neut3 nōn|non|conj timeat|timeo|v3s,subjpr,result . »','On the first page Gaius writes his father\'s sayings: "Human life is dearer than gold." "No one is so brave that he does not fear the sea."'],
['Deinde|deinde| dē|de|prepabl avō|avus|abl,prepabl scrībit|scribo|v3s : « Avus|avus|nom tam|tam| sapiēns|sapiens|adj,nom,decl3 est|sum|esse ut|ut2|result omnēs|omnis|adj,nompl,decl3 eum|is|acc,isea libenter|libenter|adv audiant|audio|v3p,subjpr,result ; colōnīs|colonus|dat imperat|impero|v3s ut|ut2|indcmd labōrent|laboro|v3p,subjpr,indcmd , sed|sed|conj numquam|numquam| īrātus|iratus|adj est|sum|esse . »','Then he writes about Grandfather: "Grandfather is so wise that everyone listens to him gladly; he orders the farmhands to work, but he is never angry."'],
['Mārcus|marcus|nom , quī|qui|nom,rel libellum|libellus|acc spectat|specto|v3s , clāmat|clamo|v3s : « Scrībe|scribo|imp etiam|etiam| dē|de|prepabl mē|ego|abl,pers,prepabl ! Scrībe|scribo|imp mē|ego|acc,pers,indst tam|tam| fortem|fortis|adj,acc,decl3 esse|sum|inf,indst ut|ut2|result nihil|nihil|acc timeam|timeo|v1s,subjpr,result ! »','Marcus, who is looking at the little book, shouts: "Write about me too! Write that I am so brave that I fear nothing!"'],
['Gāius|gaius|nom rīdet|rideo|v3s et|et|conj scrībit|scribo|v3s : « Mārcus|marcus|nom nūper|nuper| tam|tam| fortis|fortis|adj,decl3 erat|sum|esse,impf ut|ut2|result tonitrū|tonitrus|abl,ablmeans,decl4 audītō|audio|perf,pass,perfpass,abl,ablabs sub|sub|prepabl lectum|lectus|acc fugeret|fugio|v3s,subjimpf,result . »','Gaius laughs and writes: "Recently Marcus was so brave that, on hearing the thunder, he fled under the bed."'],
['Mārcus|marcus|nom īrātus|iratus|adj libellum|libellus|acc rapere|rapio|inf cōnātur|conor|dep,v3s , sed|sed|conj Gāius|gaius|nom eum|is|acc,isea tam|tam| altē|alte|adv tollit|tollo|v3s ut|ut2|result frāter|frater|nom,decl3 parvus|parvus|adj eum|is|acc,isea attingere|attingo|inf nōn|non|conj possit|possum|poss,v3s,subjpr,result .','Marcus angrily tries to snatch the little book, but Gaius lifts it so high that his little brother cannot reach it.'],
['Avus|avus|nom , quī|qui|nom,rel omnia|omnis|accpl,decl3 audīvit|audio|v3s,perf , dīcit|dico|v3s : « Dēsinite|desino|impl , puerī|puer|voc ! Hoc|hic|acc,hic quoque|quoque| dictum|dictum|acc in|in|inabl libellō|libellus|inabl scrībe|scribo|imp , Gāī|gaius|voc : nēmō|nemo|nom tam|tam| fortis|fortis|adj,decl3 est|sum|esse ut|ut2|result numquam|numquam| timeat|timeo|v3s,subjpr,result . »','Grandfather, who has heard everything, says: "Stop it, boys! Write this saying in your little book too, Gaius: no one is so brave that he is never afraid."'],
['Mārcus|marcus|nom tacet|taceo|v3s ; deinde|deinde| , ut|ut2|ut frātrī|frater|dat,decl3 placeat|placeo|v3s,subjpr,ut , dīcit|dico|v3s : « Scrībe|scribo|imp quod|qui|acc,rel vīs|volo|v2s,volo , Gāī|gaius|voc ; sed|sed|conj legere|lego|inf mihi|ego|dat,pers licet|licet|v3s ? »','Marcus is quiet; then, to please his brother, he says: "Write what you want, Gaius; but may I read it?"']],
comp:[
['Cūr Gāius omnia in libellō scrībit?',['Nē oblīvīscātur.','Ut Mārcum vexet.','Quia magister iubet.'],'g:ut'],
['Quantā cūrā Gāius scrībit?',['Tantā ut nihil omittat.','Tam parvā ut multa omittat.','Nūllā, quia piger est.'],'g:result'],
['Quālis est avus, ut Gāius scrībit?',['Tam sapiēns ut omnēs eum libenter audiant.','Tam īrātus ut omnēs eum valdē timeant.','Tam piger ut numquam in agrīs labōret.'],'g:result'],
['Cūr Mārcus libellum attingere nōn potest?',['Gāius eum tam altē tollit.','Libellus in arcā est.','Mārcus dormit.'],'g:result'],
['Quod dictum avus Gāium scrībere iubet?',['Nēminem tam fortem esse ut numquam timeat.','Vītam hominis cāriōrem esse quam aurum.','Mare aestāte semper tranquillum esse.'],'v:dictum']],
form:[
['Scrībō nē ___.',['oblīvīscar','oblīvīscerer','oblīvīscor'],'g:subjpr','I write so that I don\'t forget.'],
['Avus tam sapiēns est ut omnēs eum ___.',['audiant','audīrent','audiunt'],'g:seq','Grandfather is so wise that everyone listens to him.'],
['Mārcus nūper tam fortis erat ut sub lectum ___.',['fugeret','fugiat','fugit'],'g:seq','Recently Marcus was so brave that he fled under the bed.'],
['Gāius eum tam altē tollit ut Mārcus attingere nōn ___.',['possit','posset','potest'],'g:result','Gaius lifts it so high that Marcus cannot reach it.']],
prod:[
['Cūr Gāius scrībit? (oblīvīscī)',[['obliviscatur'],['obliviscar']],'Nē oblīvīscātur.','g:ut','Why does Gaius write?'],
['Quālis est avus? (audīre)',[['audiant']],'Tam sapiēns ut omnēs eum audiant.','g:result','What is Grandfather like?'],
['Quid fēcit Mārcus nūper? (fugere)',[['fugeret']],'Tam fortis erat ut sub lectum fugeret.','g:result','What did Marcus do recently?']]}
]}
});

Object.assign(M.cards,{
ci:{t:'Imperfect subjunctive; result clauses; sequence of tenses',h:`<p>The <b class="lat">coniūnctīvus imperfectī</b> is easy: the present infinitive + endings.</p>
<table class="par lat"><tr><th></th><th>āctīvum</th><th>passīvum / dēpōnēns</th></tr><tr><td>1 sg.</td><td>amāre<b>m</b></td><td>amāre<b>r</b></td></tr><tr><td>3 sg.</td><td>legere<b>t</b></td><td>legere<b>tur</b></td></tr><tr><td>3 pl.</td><td>audīre<b>nt</b></td><td>precāre<b>ntur</b></td></tr><tr><td>esse / posse</td><td>esset, posset</td><td></td></tr></table>
<p><b>Sequence of tenses</b>: <span class="lat">imperat ut veniant</span> (present → present subj.); <span class="lat">imperāvit ut venīrent</span> (past → imperfect subj.).</p>
<p><b>Result</b> (<span class="lat">ut cōnsecūtīvum</span>): after <span class="lat">tam, ita, tantus, tot, adeō</span>: <span class="lat">tantus erat ventus ut nēmō stāre posset</span>. Negative: <span class="lat">ut nōn</span> (purpose uses <span class="lat">nē</span>).</p>`}});
Object.assign(M.ck,{subjimpf:'ci',result:'ci',seq:'ci'});
M.pairs.push(
['He ordered them to come.','Imperāvit ut venīrent.','Imperāvit ut veniant.','g:seq','After a past main verb, use the imperfect subjunctive: venīrent.'],
['So strong that no one could stand.','Tantus ut nēmō stāre posset.','Tantus nē quis stāre posset.','g:result','A result clause takes ut (ut nōn, ut nēmō), not nē.']);
M.trans.push(
['Put the main verb in the past: "imperat ut veniant".','Imperat ut veniant.',['Imperāvit ut venīrent.'],'g:seq'],
['Make it a result: "the wind was so strong that we could not sail" (possumus).','Tantus erat ventus: nāvigāre nōn possumus.',['Tantus erat ventus ut nāvigāre nōn possēmus.'],'g:result']);
})();
