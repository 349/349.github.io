/* Latina Viva: chapter XXXV (Ars grammatica), the schoolmaster questions Gaius on grammar in Latin; interjections and conjunctions; Titus comes home and decides to send Gaius to Rome. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG35a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A schoolroom: the master on his chair questions Gaius, who stands; other pupils on benches with tablets; the eight parts of speech listed on the board">${sky('l35a','#d8c8b0','#f0e8dc')}<rect y="240" width="800" height="100" fill="#8a6a4a"/><rect x="420" y="40" width="330" height="170" fill="#2a3a2a" stroke="#6a4a2a" stroke-width="8"/>
${['NOMEN PRONOMEN','VERBVM ADVERBIVM','PARTICIPIVM','CONIVNCTIO','PRAEPOSITIO','INTERIECTIO'].map((t,i)=>`<text x="440" y="${70+i*24}" font-family="serif" font-size="18" fill="#eee">${t}</text>`).join('')}${fig(150,100,.78,'#d8d0c0','#c98f68','#2b2018')}<rect x="110" y="200" width="90" height="40" fill="#6a4a2a"/>${fig(300,130,.6,'#3d6fa0','#e0b48e','#3b2a20')}${fig(380,180,.42,'#6a8a5a','#e0b48e','#3b2a20')}</svg>`;
const SVG35b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Pupils chant a verb conjugation in chorus while the master beats time with a rod; a table of verb endings on the wall">${sky('l35b','#d8c8b0','#f0e8dc')}<rect y="240" width="800" height="100" fill="#8a6a4a"/><rect x="60" y="40" width="280" height="160" fill="#e8dcc0" stroke="#6a4a2a" stroke-width="6"/>
${['amō  amās  amat','amāmus  amātis  amant','amābam  amāvī','amer  amārer'].map((t,i)=>`<text x="80" y="${80+i*30}" font-family="serif" font-size="20" fill="#3a2a1a">${t}</text>`).join('')}${fig(420,100,.78,'#d8d0c0','#c98f68','#2b2018')}<path d="M460 150 l50 -60" stroke="#5a3a22" stroke-width="5"/>${fig(560,150,.55,'#3d6fa0','#e0b48e','#3b2a20')}${fig(630,155,.52,'#6a8a5a','#e0b48e','#3b2a20')}${fig(700,150,.55,'#8a5a3a','#e0b48e','#2b2018')}</svg>`;
const SVG35c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Marcus bursts into the schoolroom with Ferox; pupils cry out in surprise; the master throws up his hands">${sky('l35c','#d8c8b0','#f0e8dc')}<rect y="240" width="800" height="100" fill="#8a6a4a"/><rect x="40" y="70" width="90" height="170" fill="#5a3a22"/>
${fig(130,150,.55,'#5a6a7a','#e0b48e','#3b2a20')}${dog(240,300,.6)}${fig(420,95,.78,'#d8d0c0','#c98f68','#2b2018')}<path d="M400 140 l-30 -40 M440 140 l30 -40" stroke="#c98f68" stroke-width="7"/>${fig(560,150,.55,'#3d6fa0','#e0b48e','#3b2a20')}${fig(640,155,.52,'#6a8a5a','#e0b48e','#3b2a20')}${fig(710,150,.55,'#8a5a3a','#e0b48e','#2b2018')}</svg>`;
const SVG35d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Titus returns home with Davus carrying chests; the family runs to meet them at the gate; Titus hands Gaius a scroll">${sky('l35d','#f0c890','#fbeedd')}<rect y="240" width="800" height="100" fill="#a07a50"/><rect x="60" y="110" width="22" height="140" fill="#b0a080"/><rect x="220" y="110" width="22" height="140" fill="#b0a080"/>
${fig(300,100,.75,'#8a6a4a','#c98f68','#2b2018')}<rect x="340" y="170" width="40" height="14" rx="6" fill="#e8dcc0"/>${fig(180,120,.66,'#9a8a7a','#a87858','#2b2018')}<rect x="150" y="190" width="70" height="40" fill="#6a4a2a"/>${fig(420,150,.6,'#3d6fa0','#e0b48e','#3b2a20')}${fig(520,110,.72,'#8e5a9a','#e0b48e','#3b2a20')}${fig(610,155,.52,'#c0392b','#e0b48e','#3b2a20')}${fig(680,155,.5,'#5a6a7a','#e0b48e','#3b2a20')}${fig(760,110,.7,'#d8d0c0','#c98f68','#e8e8e8')}${dog(620,300,.5)}</svg>`;

Object.assign(M.gr,{
partes:['Parts of speech (in Latin)','octō partēs ōrātiōnis: nōmen, prōnōmen, verbum, adverbium, participium, coniūnctiō, praepositiō, interiectiō.',5],
interi:['Interjections','words of feeling: ēn! (look!), eia! (come on!), euax! (hurray!), papae! (wow!), attat! (oh dear!), heu! (alas!).',5],
coniu:['Kinds of conjunctions','copulātīvae (et, -que, atque), disiūnctīvae (aut, vel), causālēs (nam, quia, quoniam), rationālēs (itaque, igitur); also forsitan, quidnī, siquidem.',5]});
M.ln=Object.assign(M.ln||{},{partes:'Partēs ōrātiōnis',interi:'Interiectiōnēs',coniu:'Coniūnctiōnēs'});

Object.assign(M.lex,{
declino:['dēclīnō, dēclīnāre','fōrmās verbī per cāsūs aut persōnās dīcere','decline, conjugate'],
nominativus:['nōminātīvus, -ī m.','cāsus prīmus (quis? quid?)','nominative'],
genetivus:['genetīvus, -ī m.','cāsus secundus (cuius?)','genitive'],
dativus:['datīvus, -ī m.','cāsus tertius (cui?)','dative'],
accusativus:['accūsātīvus, -ī m.','cāsus quārtus (quem? quid?)','accusative'],
vocativus:['vocātīvus, -ī m.','cāsus quō vocāmus (ō Mārce!)','vocative'],
ablativus:['ablātīvus, -ī m.','cāsus sextus (quō? ā quō?)','ablative'],
locativus:['locātīvus, -ī m.','cāsus quī locum significat (Rōmae, domī)','locative'],
discerno:['discernō, discernere','rem ab aliā distinguere','distinguish'],
imperfectus:['imperfectus, -a, -um','nōn perfectus; tempus imperfectum','imperfect'],
futurus:['futūrus, -a, -um','quī erit; tempus futūrum','future'],
perfectus:['perfectus, -a, -um','absolūtus; tempus perfectum','perfect'],
plusquamperfectus:['plūsquamperfectus, -a, -um','tempus plūsquamperfectum (lēgeram)','pluperfect'],
imperativus:['imperātīvus, -a, -um','modus quō imperāmus','imperative'],
deponens:['dēpōnēns, -entis','(verbum) quod fōrmam passīvam, significātiōnem āctīvam habet','deponent'],
irrumpo:['irrumpō, irrumpere','vī intrāre','burst in'],
occasio:['occāsiō, -ōnis f.','tempus idōneum','opportunity'],
copulativus:['cōpulātīvus, -a, -um','quī iungit (et, -que)','copulative'],
disiunctivus:['disiūnctīvus, -a, -um','quī sēiungit (aut, vel)','disjunctive'],
causalis:['causālis, -e','quī causam significat (nam, quia)','causal'],
laete:['laetē','modō laetō','happily'],
circumsto:['circumstō, circumstāre','circum aliquid stāre','stand around'],
orator:['ōrātor, -ōris m.','quī ōrātiōnēs bene habet','orator'],
quasi:['quasi (+ coni.)','sīcut sī','as if'],
ululo:['ululō, ululāre','clāmāre ut lupus aut canis','howl'],
sextus2:['Sextus, -ī m.','discipulus in lūdō','Sextus'],
pronomen:['prōnōmen, -inis n.','pars ōrātiōnis quae prō nōmine pōnitur (ego, tū, is)','pronoun'],
adverbium:['adverbium, -ī n.','pars ōrātiōnis quae verbō adiungitur (bene, hodiē)','adverb'],
coniunctio:['coniūnctiō, -ōnis f.','pars ōrātiōnis quae verba et sententiās iungit (et, sed)','conjunction'],
praepositio:['praepositiō, -ōnis f.','pars ōrātiōnis quae nōminī praepōnitur (in, ad, cum)','preposition'],
interiectio:['interiectiō, -ōnis f.','pars ōrātiōnis quae affectum animī significat (heu!)','interjection'],
persona:['persōna, -ae f.','prīma (ego), secunda (tū), tertia (is)','person'],
coniugatio:['coniugātiō, -ōnis f.','ōrdō verbōrum eōdem modō dēclīnātōrum','conjugation'],
declinatio:['dēclīnātiō, -ōnis f.','ōrdō nōminum eōdem modō dēclīnātōrum','declension'],
singularis:['singulāris, -e','dē ūnā rē','singular'],
pluralis:['plūrālis, -e','dē plūribus rēbus','plural'],
activus:['āctīvus, -a, -um','(verbum) quod agere significat','active'],
passivus:['passīvus, -a, -um','(verbum) quod patī significat','passive'],
indicativus:['indicātīvus, -a, -um','modus quō aliquid indicāmus','indicative'],
coniunctivus:['coniūnctīvus, -a, -um','modus quī saepe post ut, nē, cum iungitur','subjunctive'],
en:['ēn','interiectiō: ecce!','look!'],
eia:['ēia','interiectiō hortantis','come on!'],
euax:['euax','interiectiō gaudentis','hurray!'],
papae:['papae','interiectiō admīrantis','wow!'],
attat:['attat','interiectiō subitō intellegentis aut timentis','oh dear!'],
heu:['heu','interiectiō dolentis','alas!'],
forsitan:['forsitan','fortasse','perhaps'],
quidni:['quidnī','cūr nōn?','why not?'],
siquidem:['sīquidem','quoniam, nam','since, inasmuch as'],
quapropter:['quāpropter','quam ob rem, itaque','for which reason'],
propterea:['proptereā','ob eam rem (proptereā quod = quia)','for that reason'],
significatio:['significātiō, -ōnis f.','id quod verbum significat','meaning'],
affectus:['affectus, -ūs m.','animī mōtus (gaudium, dolor, īra)','emotion'],
admiratio:['admīrātiō, -ōnis f.','animus mīrantis','wonder'],
ira:['īra, -ae f.','animus īrātus','anger'],
homerus:['Homērus, -ī m.','poēta Graecus (Īlias, Odyssēa)','Homer'],
rhetor:['rhētor, -oris m.','magister quī artem dīcendī docet','teacher of rhetoric'],
aelius:['Aelius, -ī m.','nōmen Rōmānum: Lūcius Aelius, rhētor','Aelius'],
studeo:['studeō, studēre (+ dat.)','operam dare, discere cupere','be keen on, study'],
grammatica:['grammatica, -ae f.','ars grammatica: ars rēctē loquendī et scrībendī','grammar'],
discipulus:['discipulus, -ī m.','quī ā magistrō discit','pupil'],
});

M.ch.push({id:'c35',title:'Ars grammatica',svg:SVG35a,sents:[['Ars|ars|nom,decl3 grammatica|grammatica|adj,nom .','The art of grammar.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c35:{parts:[{title:'Partēs ōrātiōnis',svg:SVG35a,
sents:[
['Magister|magister|nom , quī|qui|nom,rel discipulōs|discipulus|accpl suōs|suus|adj,accpl,suus nōn|non|conj sōlum|solum| versūs|versus|accpl,decl4 facere|facio|inf sed|sed|conj etiam|etiam| rēctē|recte| loquī|loquor|dep,inf et|et|conj scrībere|scribo|inf docēbat|doceo|v3s,impf , diē|dies|abl,time,decl5 quōdam|quidam|adj,abl Gāium|gaius|acc ad|ad|adacc sē|se|acc,pers,adacc vocāvit|voco|v3s,perf , ut|ut2|ut eum|is|acc,isea dē|de|prepabl arte|ars|abl,prepabl,decl3 grammaticā|grammatica|adj,abl interrogāret|interrogo|v3s,subjimpf,ut,seq .','The master, who taught his pupils not only to make verses but also to speak and write correctly, one day called Gaius to him to question him about the art of grammar.'],
['« Dīc|dico|imp mihi|ego|dat,pers , Gāī|gaius|voc , quot|quot| sint|sum|esse,subjpr,indq,v3p partēs|pars|nompl,decl3,partes ōrātiōnis|oratio|gen,decl3,partes . » Gāius|gaius|nom : « Octō|octo|num : nōmen|nomen|nom,neut3,partes , prōnōmen|pronomen|nom,neut3,partes , verbum|verbum|nom,partes , adverbium|adverbium|nom,partes , participium|participium|nom,partes , coniūnctiō|coniunctio|nom,decl3,partes , praepositiō|praepositio|nom,decl3,partes , interiectiō|interiectio|nom,decl3,partes . »','"Tell me, Gaius, how many parts of speech there are." Gaius: "Eight: noun, pronoun, verb, adverb, participle, conjunction, preposition, interjection."'],
['Magister|magister|nom : « Rēctē|recte| . Quid|quis|nom,quis est|sum|esse nōmen|nomen|nom,neut3,partes ? » Gāius|gaius|nom : « Nōmen|nomen|nom,neut3,partes est|sum|esse pars|pars|nom,decl3,partes ōrātiōnis|oratio|gen,decl3 quae|qui|nom,rel rem|res|acc,decl5 aut|aut| hominem|homo|acc,decl3 significat|significo|v3s , ut|ut| ‹ Ferōx|ferox|nom › , ‹ mēnsa|mensa|nom › , ‹ fortūna|fortuna|nom › ; nōmina|nomen|nompl,neut3 cāsibus|casus|ablpl,ablmeans,decl4 dēclīnantur|declino|pass3,v3p . »','The master: "Right. What is a noun?" Gaius: "A noun is a part of speech that names a thing or a person, like \'Ferox\', \'mēnsa\', \'fortūna\'; nouns are declined by cases."'],
['« Quot|quot| sunt|sum|esse,v3p cāsūs|casus|nompl,decl4 ? » « Sex|sex|num : nōminātīvus|nominativus|nom , genetīvus|genetivus|nom , datīvus|dativus|nom , accūsātīvus|accusativus|nom , vocātīvus|vocativus|nom , ablātīvus|ablativus|nom ; quibus|qui|ablpl,rel locātīvus|locativus|nom in|in|inabl nōminibus|nomen|ablpl,inabl,neut3 urbium|urbs|gen,decl3 et|et|conj paucīs|paucus|adj,ablpl aliīs|alius|adj,ablpl additur|addo|pass3,v3s , ut|ut| ‹ Rōmae|roma|loc › , ‹ domī|domus|loc,domus › , ‹ rūrī|rus|loc,rus › . »','"How many cases are there?" "Six: nominative, genitive, dative, accusative, vocative, ablative; to which the locative is added in the names of cities and a few other words, like \'Rōmae\', \'domī\', \'rūrī\'."'],
['Magister|magister|nom : « Euge|euge| ! Sed|sed|conj dīc|dico|imp etiam|etiam| quot|quot| genera|genus|nompl,neut3 nōminum|nomen|gen,neut3 sint|sum|esse,subjpr,indq,v3p et|et|conj quot|quot| numerī|numerus|nompl . » Gāius|gaius|nom : « Genera|genus|nompl,neut3 sunt|sum|esse,v3p tria|tres|adj,nompl : masculīnum|masculinus|adj,nom , fēminīnum|femininus|adj,nom , neutrum|neuter|adj,nom ; numerī|numerus|nompl duo|duo|adj,nompl : singulāris|singularis|adj,nom,decl3 et|et|conj plūrālis|pluralis|adj,nom,decl3 . »','The master: "Well done! But say also how many genders of nouns there are and how many numbers." Gaius: "There are three genders: masculine, feminine, neuter; two numbers: singular and plural."'],
['« Et|et|conj quot|quot| sunt|sum|esse,v3p dēclīnātiōnēs|declinatio|nompl,decl3 ? » « Quīnque|quinque|num , quae|qui|nompl,rel genetīvō|genetivus|abl,ablmeans singulārī|singularis|adj,abl,decl3 discernuntur|discerno|pass3,v3p : prīma|primus|adj,ordn,nom ‹ -ae › , ut|ut| ‹ mēnsae › , secunda|secundus|adj,ordn,nom ‹ -ī › , ut|ut| ‹ servī › , tertia|tertius|adj,ordn,nom ‹ -is › , ut|ut| ‹ mīlitis › , quārta|quartus|adj,ordn,nom ‹ -ūs › , ut|ut| ‹ portūs › , quīnta|quintus|adj,ordn,nom ‹ -eī › , ut|ut| ‹ diēī › . »','"And how many declensions are there?" "Five, which are told apart by the genitive singular: the first \'-ae\', like \'mēnsae\', the second \'-ī\', like \'servī\', the third \'-is\', like \'mīlitis\', the fourth \'-ūs\', like \'portūs\', the fifth \'-eī\', like \'diēī\'."']],
comp:[
['Cūr magister Gāium ad sē vocāvit?',['Ut eum dē arte grammaticā interrogāret.','Ut eum pūnīret, quia tardus vēnerat.','Ut versūs eius dē Ferōce audīret.'],'g:ut'],
['Quot sunt partēs ōrātiōnis?',['Octō.','Sex.','Quīnque.'],'g:partes'],
['Quid significat nōmen?',['Rem aut hominem.','Āctiōnem.','Affectum animī.'],'g:partes'],
['Quot sunt cāsūs?',['Sex (cum locātīvō septem).','Quīnque.','Octō.'],'v:casus'],
['Quō cāsū dēclīnātiōnēs discernuntur?',['Genetīvō singulārī.','Nōminātīvō plūrālī.','Ablātīvō.'],'v:genetivus']],
form:[
['Dīc mihi quot ___ partēs ōrātiōnis.',['sint','sunt','erant'],'g:indq','Tell me how many parts of speech there are.'],
['"Ferōx" est ___.',['nōmen','verbum','adverbium'],'g:partes','"Ferox" is a noun.'],
['Prīma dēclīnātiō genetīvum in ___ habet.',['-ae','-ī','-is'],'g:partes','The first declension has its genitive in -ae.'],
['Genera nōminum sunt tria: masculīnum, fēminīnum, ___.',['neutrum','plūrāle','āctīvum'],'g:gender','The genders of nouns are three: masculine, feminine, neuter.']],
prod:[
['Quot sunt partēs ōrātiōnis? (octō)',[['octo']],'Octō sunt partēs ōrātiōnis.','g:partes','How many parts of speech are there?'],
['Quot sunt numerī? (singulāris, plūrālis)',[['singularis'],['pluralis']],'Duo: singulāris et plūrālis.','g:partes','How many numbers are there?'],
['Quō cāsū dēclīnātiōnēs discernuntur? (genetīvus)',[['genetivo']],'Genetīvō singulārī.','v:genetivus','By which case are the declensions told apart?']]},

{title:'Dē verbō',svg:SVG35b,
sents:[
['Deinde|deinde| magister|magister|nom ad|ad|adacc alium|alius|adj,acc,adacc discipulum|discipulus|acc,adacc sē|se|acc,pers vertit|verto|v3s : « Tū|tu|nom,pers , Sexte|sextus2|voc , dīc|dico|imp quid|quis|nom,quis sit|sum|esse,subjpr,indq verbum|verbum|nom,partes . » Sextus|sextus2|nom : « Verbum|verbum|nom,partes est|sum|esse pars|pars|nom,decl3 ōrātiōnis|oratio|gen,decl3 quae|qui|nom,rel agere|ago|inf aliquid|aliquis|acc,aliquis aut|aut| patī|patior|dep,inf significat|significo|v3s , cum|cum|prepabl tempore|tempus|abl,prepabl,neut3 et|et|conj persōnā|persona|abl,prepabl , ut|ut| ‹ legō|lego|v1s › , ‹ legor|lego|pass12,v1s › . »','Then the master turns to another pupil: "You, Sextus, say what a verb is." Sextus: "A verb is a part of speech that means doing or undergoing something, with time and person, like \'legō\', \'legor\'."'],
['Magister|magister|nom : « Quot|quot| sunt|sum|esse,v3p tempora|tempus|nompl,neut3 ? » Sextus|sextus2|nom , cum|cum|cumsubj paulisper|paulisper| cōgitāvisset|cogito|v3s,subjplpf,cumsubj : « Sex|sex|num : praesēns|praesens|adj,nom,decl3 , ut|ut| ‹ legō|lego|v1s › , imperfectum|imperfectus|adj,nom , ut|ut| ‹ legēbam|lego|v1s,impf › , futūrum|futurus|adj,nom , ut|ut| ‹ legam|lego|v1s,fut › , perfectum|perfectus|adj,nom , ut|ut| ‹ lēgī|lego|v1s,perf › , plūsquamperfectum|plusquamperfectus|adj,nom , ut|ut| ‹ lēgeram|lego|v1s,plpf › , futūrum|futurus|adj,nom perfectum|perfectus|adj,nom , ut|ut| ‹ lēgerō|lego|v1s,futp › . »','The master: "How many tenses are there?" Sextus, after thinking for a moment: "Six: present, like \'legō\'; imperfect, like \'legēbam\'; future, like \'legam\'; perfect, like \'lēgī\'; pluperfect, like \'lēgeram\'; future perfect, like \'lēgerō\'."'],
['« Et|et|conj modī|modus|nompl ? » Gāius|gaius|nom , quī|qui|nom,rel tacēre|taceo|inf nōn|non|conj poterat|possum|poss,v3s,impf , respondit|respondeo|v3s,perf : « Indicātīvus|indicativus|adj,nom , ut|ut| ‹ legit|lego|v3s › ; imperātīvus|imperativus|adj,nom , ut|ut| ‹ lege|lego|imp › ; coniūnctīvus|coniunctivus|adj,nom , ut|ut| ‹ legat|lego|v3s,subjpr › ; īnfīnītīvus|infinitivus|adj,nom , ut|ut| ‹ legere|lego|inf › . »','"And the moods?" Gaius, who could not keep quiet, answered: "Indicative, like \'legit\'; imperative, like \'lege\'; subjunctive, like \'legat\'; infinitive, like \'legere\'."'],
['Magister|magister|nom : « Tacē|taceo|imp , Gāī|gaius|voc ; Sextum|sextus2|acc interrogāvī|interrogo|v1s,perf , nōn|non|conj tē|tu|acc,pers ! Sed|sed|conj rēctē|recte| dīxistī|dico|v2s,perf . Iam|iam| tū|tu|nom,pers , Sexte|sextus2|voc , dīc|dico|imp quot|quot| sint|sum|esse,subjpr,indq,v3p genera|genus|nompl,neut3 verbōrum|verbum|gen . »','The master: "Be quiet, Gaius; I asked Sextus, not you! But you spoke correctly. Now you, Sextus, say how many voices of verbs there are."'],
['Sextus|sextus2|nom : « Āctīvum|activus|adj,nom , quod|qui|nom,rel in|in|inabl ‹ -ō › exit|exeo|v3s , ut|ut| ‹ amō|amo|v1s › ; passīvum|passivus|adj,nom , quod|qui|nom,rel in|in|inabl ‹ -or › exit|exeo|v3s , ut|ut| ‹ amor|amo|pass12,v1s › ; et|et|conj dēpōnēns|deponens|adj,nom,decl3 , quod|qui|nom,rel in|in|inabl ‹ -or › exit|exeo|v3s sed|sed|conj agere|ago|inf significat|significo|v3s , ut|ut| ‹ loquor|loquor|dep,v1s › , ‹ hortor|hortor|dep,v1s › . »','Sextus: "Active, which ends in \'-ō\', like \'amō\'; passive, which ends in \'-or\', like \'amor\'; and deponent, which ends in \'-or\' but means doing, like \'loquor\', \'hortor\'."'],
['Tum|tum| magister|magister|nom omnēs|omnis|adj,accpl,decl3 discipulōs|discipulus|accpl iussit|iubeo|v3s,perf verbum|verbum|acc ‹ amāre › ūnā|una| vōce|vox|abl,ablmeans,decl3 per|per| omnia|omnis|accpl,decl3 tempora|tempus|accpl,neut3 dēclīnāre|declino|inf ; et|et|conj tantus|tantus|adj,nom erat|sum|esse,impf clāmor|clamor|nom,decl3 ‹ amō|amo|v1s , amās|amo|v2s , amat|amo|v3s › ut|ut2|result vīcīnī|vicinus|nompl mīrārentur|miror|dep,v3p,subjimpf,result .','Then the master ordered all the pupils to conjugate the verb "amāre" through all the tenses in chorus; and so great was the noise of "amō, amās, amat" that the neighbours were amazed.']],
comp:[
['Quid significat verbum?',['Agere aliquid aut patī, cum tempore et persōnā.','Rem aut hominem, sine tempore et persōnā.','Affectum animī, ut "heu" aut "ō" aut "ēn".'],'g:partes'],
['Quot tempora Sextus nōminat?',['Sex.','Trēs.','Quattuor.'],'v:tempus'],
['Cūr magister Gāium tacēre iussit?',['Sextum interrogāverat, nōn Gāium.','Gāius male et stultē respondit.','Gāius in scholā dormiēbat.'],'g:plpf'],
['Quid est verbum dēpōnēns?',['Quod in "-or" exit sed agere significat.','Quod in "-ō" exit et agere significat.','Quod in "-or" exit et patī significat.'],'g:dep'],
['Cūr vīcīnī mīrābantur?',['Tantus erat clāmor discipulōrum.','Magister versūs magnā vōce canēbat.','Ferōx in lūdō ferōciter lātrābat.'],'g:result']],
form:[
['"Lēgerō" est tempus ___.',['futūrum perfectum','plūsquamperfectum','imperfectum'],'g:futp','"Lēgerō" is the future perfect.'],
['"Legat" est modus ___.',['coniūnctīvus','indicātīvus','imperātīvus'],'g:subjpr','"Legat" is the subjunctive mood.'],
['"Loquor" est verbum ___.',['dēpōnēns','passīvum','āctīvum'],'g:dep','"Loquor" is a deponent verb.'],
['Dīc quot ___ genera verbōrum.',['sint','sunt','fuērunt'],'g:indq','Say how many voices of verbs there are.']],
prod:[
['Quot sunt tempora? (sex)',[['sex']],'Sex sunt tempora.','v:tempus','How many tenses are there?'],
['Quis est modus verbī "lege"? (imperātīvus)',[['imperativus']],'Imperātīvus.','g:imp','What is the mood of "lege"?'],
['Quid est dēpōnēns? (agere significat)',[['agere'],['significat']],'Verbum quod in "-or" exit sed agere significat.','g:dep','What is a deponent?']]},

{title:'Interiectiōnēs',svg:SVG35c,
sents:[
['Dum|dum| discipulī|discipulus|nompl ‹ amō|amo|v1s , amās|amo|v2s › clāmant|clamo|v3p , subitō|subito| ōstium|ostium|nom aperītur|aperio|pass3,v3s , et|et|conj Mārcus|marcus|nom cum|cum|prepabl Ferōce|ferox|abl,prepabl in|in|adacc lūdum|ludus|acc,adacc irrumpit|irrumpo|v3s , quod|quod| frātrem|frater|acc,decl3 domum|domus|acc,domus vocāre|voco|inf volēbat|volo|volo,v3s,impf .','While the pupils are shouting "amō, amās", suddenly the door opens and Marcus bursts into the school with Ferox, because he wanted to call his brother home.'],
['Discipulī|discipulus|nompl clāmant|clamo|v3p : « Papae|papae|interi ! Ēn|en|interi canis|canis|nom,decl3 ! » Magister|magister|nom autem|autem| : « Attat|attat|interi ! Quis|quis|nom,quis hunc|hic|acc,hic canem|canis|acc,decl3 in|in|adacc lūdum|ludus|acc,adacc dūxit|duco|v3s,perf ? » Mārcus|marcus|nom : « Ego|ego|nom,pers ; sed|sed|conj nōlī|nolo|imp,noli timēre|timeo|inf , magister|magister|voc , Ferōx|ferox|nom sōlum|solum| Hermippum|hermippus|acc ōdit|odi|v3s,perf,odi . »','The pupils shout: "Wow! Look, a dog!" But the master: "Oh dear! Who has brought this dog into the school?" Marcus: "I did; but don\'t be afraid, master, Ferox only hates Hermippus."'],
['Magister|magister|nom , quī|qui|nom,rel iam|iam| rīdēbat|rideo|v3s,impf , occāsiōne|occasio|abl,ablmeans,decl3 ūsus|utor|dep,perf,perfpass,nom,deptemp discipulōs|discipulus|accpl interrogāvit|interrogo|v3s,perf quae|quis|nom,quis pars|pars|nom,decl3,partes ōrātiōnis|oratio|gen,decl3 esset|sum|esse,subjimpf,indq,seq ‹ papae › et|et|conj ‹ attat › ; Gāius|gaius|nom respondit|respondeo|v3s,perf ea|is|accpl,isea,indst interiectiōnēs|interiectio|accpl,decl3,partes,interi,indst esse|sum|inf,indst , quae|qui|nompl,rel affectum|affectus|acc,decl4 animī|animus|gen significant|significo|v3p .','The master, who was already laughing, took the opportunity to ask the pupils what part of speech "papae" and "attat" were; Gaius answered that they were interjections, which express a feeling of the mind.'],
['« Rēctē|recte| » inquit|inquit| magister|magister|nom ; « ‹ papae › admīrātiōnem|admiratio|acc,decl3 significat|significo|v3s , ‹ attat › timōrem|timor|acc,decl3 , ‹ euax › gaudium|gaudium|acc , ‹ heu › dolōrem|dolor|acc,decl3 , ‹ ēia › hortantis|hortor|dep,ptcpres,gen est|sum|esse . Itaque|itaque| , sī|si| vōs|vos|acc,pers bene|bene| respondēre|respondeo|inf audiō|audio|v1s , ‹ euax|euax|interi ! › clāmō|clamo|v1s ; sī|si| male|male| , ‹ heu|heu|interi ! › »','"Right," says the master; "\'papae\' expresses wonder, \'attat\' fear, \'euax\' joy, \'heu\' grief, \'ēia\' belongs to someone urging others on. So if I hear you answer well, I shout \'euax!\'; if badly, \'heu!\'"'],
['Deinde|deinde| , quia|quia| Mārcus|marcus|nom manēre|maneo|inf volēbat|volo|volo,v3s,impf , magister|magister|nom etiam|etiam| dē|de|prepabl coniūnctiōnibus|coniunctio|ablpl,prepabl,decl3,partes dīxit|dico|v3s,perf : aliās|alius|adj,accpl,indst esse|sum|inf,indst cōpulātīvās|copulativus|adj,accpl,coniu,indst , ut|ut| ‹ et › et|et|conj ‹ -que › , aliās|alius|adj,accpl disiūnctīvās|disiunctivus|adj,accpl,coniu , ut|ut| ‹ aut › et|et|conj ‹ vel › , aliās|alius|adj,accpl causālēs|causalis|adj,accpl,decl3,coniu , ut|ut| ‹ nam › et|et|conj ‹ quia › .','Then, because Marcus wanted to stay, the master also spoke about conjunctions: that some are copulative, like "et" and "-que", some disjunctive, like "aut" and "vel", some causal, like "nam" and "quia".'],
['Mārcus|marcus|nom , cum|cum|cumsubj haec|hic|accpl,hic audīvisset|audio|v3s,subjplpf,cumsubj , rogāvit|rogo|v3s,perf : « Quidnī|quidni|coniu Ferōx|ferox|nom quoque|quoque| discipulus|discipulus|nom fīat|fio|v3s,subjpr,indq ? Forsitan|forsitan|coniu mox|mox| ‹ euax|euax|interi › lātrāre|latro|inf discet|disco|v3s,fut ! » Omnēs|omnis|nompl,decl3 rīsērunt|rideo|v3p,perf , sīquidem|siquidem|coniu Ferōx|ferox|nom ipse|ipse|nom eō|is|abl,isea ipsō|ipse|abl tempore|tempus|abl,time,neut3 lātrāvit|latro|v3s,perf .','Marcus, when he had heard this, asked: "Why shouldn\'t Ferox become a pupil too? Perhaps he will soon learn to bark \'euax\'!" Everyone laughed, since Ferox himself barked at that very moment.']],
comp:[
['Cūr Mārcus in lūdum irrūpit?',['Frātrem domum vocāre volēbat.','Ipse cum discipulīs discere volēbat.','Ferōx eum per ōstium trāxit.'],'v:irrumpo'],
['Quid clāmāvērunt discipulī, cum canem vīdissent?',['"Papae! Ēn canis!"','"Heu! Mortuus est!"','"Euax! Vīcimus!"'],'g:interi'],
['Quae pars ōrātiōnis est "attat"?',['Interiectiō.','Coniūnctiō.','Adverbium.'],'g:interi'],
['Quid significat "euax"?',['Gaudium.','Dolōrem.','Timōrem.'],'g:interi'],
['Quālis coniūnctiō est "aut"?',['Disiūnctīva.','Cōpulātīva.','Causālis.'],'g:coniu']],
form:[
['"Heu" dolōrem ___.',['significat','significant','significāre'],'g:interi','"Heu" expresses grief.'],
['"Et" et "-que" sunt coniūnctiōnēs ___.',['cōpulātīvae','disiūnctīvae','causālēs'],'g:coniu','"Et" and "-que" are copulative conjunctions.'],
['Magister rogāvit quae pars ōrātiōnis ___ "papae".',['esset','est','sit'],'g:indq','The master asked what part of speech "papae" was.'],
['"Nam" et "quia" sunt coniūnctiōnēs ___.',['causālēs','cōpulātīvae','disiūnctīvae'],'g:coniu','"Nam" and "quia" are causal conjunctions.']],
prod:[
['Quid clāmat magister, sī discipulī bene respondent? (euax)',[['euax']],'"Euax!" clāmat.','g:interi','What does the master shout if the pupils answer well?'],
['Quid significant interiectiōnēs? (affectus animī)',[['affectum'],['animi']],'Affectum animī significant.','g:interi','What do interjections express?'],
['Quid Mārcus rogāvit? (quidnī)',[['quidni']],'Quidnī Ferōx quoque discipulus fīat?','g:coniu','What did Marcus ask?']]},

{title:'Titus redit',svg:SVG35d,
sents:[
['Paucīs|paucus|adj,ablpl post|post| diēbus|dies|ablpl,time,decl5 , cum|cum|cumsubj omnēs|omnis|nompl,decl3 in|in|inabl hortō|hortus|inabl sedērent|sedeo|v3p,subjimpf,cumsubj , Ferōx|ferox|nom subitō|subito| ad|ad|adacc portam|porta|acc,adacc cucurrit|curro|v3s,perf et|et|conj tam|tam| laetē|laete| lātrāvit|latro|v3s,perf ut|ut2|result omnēs|omnis|nompl,decl3 statim|statim| intellegerent|intellego|v3p,subjimpf,result quis|quis|nom,quis advenīret|advenio|v3s,subjimpf,indq,seq : Titus|titus|nom ē|ex|prepabl Graeciā|graecia|abl,prepabl redierat|redeo|v3s,plpf !','A few days later, while everyone was sitting in the garden, Ferox suddenly ran to the gate and barked so happily that everyone understood at once who was arriving: Titus had come back from Greece!'],
['Post|post|adacc eum|is|acc,isea,adacc Dāvus|davus|nom duās|duo|adj,accpl arcās|arca|accpl portābat|porto|v3s,impf , plēnās|plenus|adj,accpl dōnōrum|donum|gen quae|qui|accpl,rel Titus|titus|nom in|in|inabl Graeciā|graecia|inabl ēmerat|emo|v3s,plpf ; līberī|liberi|nompl , cum|cum|cumsubj patrem|pater|acc,decl3 amplexī|amplector|dep,perf,perfpass,nompl,deptemp essent|sum|esse,subjimpf,subjplpf,cumsubj , arcās|arca|accpl circumstābant|circumsto|v3p,impf , ut|ut2|ut vidērent|video|v3p,subjimpf,ut,seq quid|quis|acc,quis pater|pater|nom,decl3 sibi|se|dat,pers attulisset|affero|v3s,subjplpf,indq,seq .','Behind him Davus was carrying two chests full of gifts which Titus had bought in Greece; the children, when they had hugged their father, stood round the chests to see what he had brought them.'],
['Claudiae|claudia|dat Titus|titus|nom vestem|vestis|acc,decl3 Graecam|graecus|adj,acc dedit|do|v3s,perf , Mārcō|marcus|dat equum|equus|acc ligneum|ligneus|adj,acc , Aurēliae|aurelia|dat gemmās|gemma|accpl ; Gāiō|gaius|dat autem|autem| librum|liber|acc Homērī|homerus|gen , dīcēns|dico|ptcpres,nom : « Hunc|hic|acc,hic librum|liber|acc tibi|tu|dat,pers attulī|affero|v1s,perf , quia|quia| audīvī|audio|v1s,perf tē|tu|acc,pers,indst studiōsum|studiosus|adj,acc,indst versuum|versus|gen,decl4 esse|sum|inf,indst . »','To Claudia Titus gave a Greek dress, to Marcus a wooden horse, to Aurelia jewels; but to Gaius a book of Homer, saying: "I have brought you this book because I have heard that you are keen on verse."'],
['Gāius|gaius|nom gaudēns|gaudeo|ptcpres,nom libellum|libellus|acc suum|suus|adj,acc,suus patrī|pater|dat,decl3 ostendit|ostendo|v3s , in|in|inabl quō|qui|abl,rel omnia|omnis|nompl,decl3 quae|qui|nompl,rel eō|is|abl,isea absente|absum|ptcpres,abl,ablabs acciderant|accido|v3p,plpf scrīpta|scribo|perf,pass,perfpass,nompl erant|sum|esse,impf,v3p : epistula|epistula|nom Pūbliī|publius|gen , lūdī|ludus|nompl in|in|inabl circō|circus|abl,inabl , cōmoedia|comoedia|nom , versūs|versus|nompl,decl4 dē|de|prepabl Ferōce|ferox|abl,prepabl , passer|passer|nom,decl3 Claudiae|claudia|gen .','Gaius, delighted, showed his father his little book, in which everything that had happened while he was away was written: Publius\' letter, the games in the circus, the comedy, the verses about Ferox, Claudia\'s sparrow.'],
['Titus|titus|nom , cum|cum|cumsubj libellum|libellus|acc lēgisset|lego|v3s,subjplpf,cumsubj , diū|diu| tacuit|taceo|v3s,perf ; deinde|deinde| avum|avus|acc et|et|conj Aurēliam|aurelia|acc spectāns|specto|ptcpres,nom dīxit|dico|v3s,perf : « Sī|si|condirr hunc|hic|acc,hic libellum|libellus|acc nōn|non|conj lēgissem|lego|v1s,subjplpf,condirr , numquam|numquam| crēdidissem|credo|v1s,subjplpf,condirr fīlium|filius|acc,indst meum|meus|adj,acc,indst tam|tam| bene|bene| Latīnē|latine| scrībere|scribo|inf,indst . »','Titus, when he had read the little book, was silent for a long time; then, looking at Grandfather and Aurelia, he said: "If I had not read this little book, I would never have believed that my son writes Latin so well."'],
['« Quāpropter|quapropter|coniu cōnstituī|constituo|v1s,perf : proximō|proximus|adj,abl annō|annus|abl,time Gāius|gaius|nom Rōmam|roma|acc,town ībit|eo|v3s,fut , ut|ut2|ut apud|apud| rhētorem|rhetor|acc,decl3 Lūcium|lucius|acc Aelium|aelius|acc , amīcum|amicus|acc meum|meus|adj,acc , artem|ars|acc,decl3 dīcendī|dico|gerund,gen discat|disco|v3s,subjpr,ut,seq ; nam|nam| quisquis|quisquis|nom,quisquis tam|tam| bene|bene| scrībit|scribo|v3s , ōrātor|orator|nom,decl3 fierī|fio|inf potest|possum|poss,v3s . »','"For that reason I have decided: next year Gaius will go to Rome to learn the art of speaking with the rhetor Lucius Aelius, a friend of mine; for whoever writes so well can become an orator."'],
['Gāius|gaius|nom tam|tam| laetus|laetus|adj,nom erat|sum|esse,impf ut|ut2|result ‹ euax|euax|interi ! › clāmāret|clamo|v3s,subjimpf,result ; Mārcus|marcus|nom autem|autem| : « Heu|heu|interi ! Sī|si|condirr Gāius|gaius|nom Rōmam|roma|acc,town abierit|abeo|v3s,futp , quis|quis|nom,quis mēcum|ego|abl,pers lūdet|ludo|v3s,fut ? » Et|et|conj Ferōx|ferox|nom , quasi|quasi| intellegeret|intellego|v3s,subjimpf , trīste|tristis|adj,acc,decl3 ululāvit|ululo|v3s,perf .','Gaius was so happy that he shouted "Hurray!"; but Marcus: "Alas! If Gaius goes away to Rome, who will play with me?" And Ferox, as if he understood, howled sadly.']],
comp:[
['Quōmodo omnēs intellēxērunt Titum advenīre?',['Ferōx tam laetē lātrāvit.','Nūntius ab urbe vēnit.','Dāvus magnā vōce clāmāvit.'],'g:result'],
['Quid Titus Gāiō dedit?',['Librum Homērī.','Equum ligneum.','Gemmās.'],'v:homerus'],
['Quid scrīptum erat in libellō Gāiī?',['Omnia quae Titō absente acciderant.','Versūs Homērī, quōs ipse Latīnē vertit.','Lēgēs Rōmānae et nōmina rēgum.'],'g:ablabs'],
['Quid Titus numquam crēdidisset, sī libellum nōn lēgisset?',['Fīlium tam bene Latīnē scrībere.','Pīrātās in marī nāvigāre.','Ferōcem versūs Graecōs amāre.'],'g:condirr'],
['Cūr Gāius Rōmam ībit?',['Ut apud rhētorem artem dīcendī discat.','Ut mīles fīat et in Germāniam eat.','Ut mercātor fīat sīcut pater.'],'g:ut']],
form:[
['Līberī arcās circumstābant ut vidērent quid pater ___.',['attulisset','attulit','afferret'],'g:subjplpf','The children stood round the chests to see what their father had brought.'],
['Sī hunc libellum nōn lēgissem, numquam ___.',['crēdidissem','crēdidī','crēdam'],'g:condirr','If I had not read this book, I would never have believed it.'],
['Gāius Rōmam ībit ut artem dīcendī ___.',['discat','disceret','discit'],'g:seq','Gaius will go to Rome to learn the art of speaking.'],
['Quāpropter ___: Gāius Rōmam ībit.',['cōnstituī','cōnstituam','cōnstituerem'],'g:perf','For that reason I have decided: Gaius will go to Rome.']],
prod:[
['Quid Titus cōnstituit? (Rōmam īre)',[['romam'],['ibit']],'Gāius Rōmam ībit.','g:fut','What did Titus decide?'],
['Quid Gāius clāmāvit? (euax)',[['euax']],'"Euax!" clāmāvit.','g:interi','What did Gaius shout?'],
['Quid Mārcus rogat? (abīre, lūdere)',[['abierit'],['ludet']],'Sī Gāius Rōmam abierit, quis mēcum lūdet?','g:futp','What does Marcus ask?']]}
]}
});

Object.assign(M.cards,{
cx:{t:'Ars grammatica: grammar in Latin',h:`<p><b class="lat">Partēs ōrātiōnis octō</b>: nōmen, prōnōmen, verbum, adverbium, participium, coniūnctiō, praepositiō, interiectiō.</p>
<p><b class="lat">Nōmen</b>: genus (masculīnum, fēminīnum, neutrum), numerus (singulāris, plūrālis), cāsus (nōminātīvus, genetīvus, datīvus, accūsātīvus, vocātīvus, ablātīvus; locātīvus), dēclīnātiō (I–V, by the genitive: -ae, -ī, -is, -ūs, -eī).</p>
<p><b class="lat">Verbum</b>: tempus (praesēns, imperfectum, futūrum, perfectum, plūsquamperfectum, futūrum perfectum), modus (indicātīvus, imperātīvus, coniūnctīvus, īnfīnītīvus), genus (āctīvum, passīvum, dēpōnēns), persōna, numerus, coniugātiō (I–IV).</p>
<p><b class="lat">Interiectiōnēs</b>: ēn! ēia! euax! papae! attat! heu!</p>
<p><b class="lat">Coniūnctiōnēs</b>: cōpulātīvae (et, -que, atque), disiūnctīvae (aut, vel), causālēs (nam, quia, sīquidem), ratiōnālēs (itaque, quāpropter); forsitan, quidnī.</p>`}});
Object.assign(M.ck,{partes:'cx',interi:'cx',coniu:'cx'});
M.pairs.push(
['"Heu" is an interjection.','"Heu" interiectiō est.','"Heu" coniūnctiō est.','g:interi','Interjections express feeling: heu, euax, papae.'],
['"Aut" is a disjunctive conjunction.','"Aut" coniūnctiō disiūnctīva est.','"Aut" coniūnctiō cōpulātīva est.','g:coniu','aut/vel separate (disiungunt); et/-que join (cōpulant).']);
M.trans.push(
['Name the part of speech of "bene".','bene',['adverbium'],'g:partes'],
['Name the part of speech of "ego".','ego',['prōnōmen','pronomen'],'g:partes']);
})();
