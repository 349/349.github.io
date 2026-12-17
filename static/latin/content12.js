/* Latina Viva: chapter XXVI (Saccus ventōrum), Gaius reads on; then Marcus learns to sail. Original retelling. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG26a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A king on a rocky island hands Ulysses a great leather bag tied with a silver cord; behind them, a cave with bars where the winds are kept">${sky('l26a','#bcd8ea','#eef6fb')}<rect y="250" width="800" height="90" fill="#3d7fbf"/><path d="M0 260 q200 -120 420 -40 v120 h-420z" fill="#9a8a6a"/><path d="M60 230 q40 -70 110 0z" fill="#2a2420"/><path d="M80 230 v-40 M100 230 v-52 M120 230 v-54 M140 230 v-44" stroke="#888" stroke-width="4"/>
${fig(260,110,.8,'#6a3a8a','#c98f68','#e8e8e8')}${fig(380,120,.75,'#8a6a4a','#c98f68','#2b2018')}<ellipse cx="320" cy="215" rx="34" ry="26" fill="#8a5a2a"/><path d="M300 194 q20 -10 40 0" stroke="#d8d8e0" stroke-width="4" fill="none"/><path d="M560 250 h170 l-26 30 h-120z" fill="#6a4a2a"/><rect x="640" y="160" width="6" height="90" fill="#3a2414"/></svg>`;
const SVG26b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A ship under full sail; far away a green island with smoke rising; at the stern Ulysses sleeps while sailors whisper around the leather bag">${sky('l26b','#9fd0f0','#e8f4fb')}<rect y="220" width="800" height="120" fill="#3d7fbf"/><path d="M600 222 q60 -50 140 0z" fill="#6a9a4a"/><path d="M670 190 q-6 -30 10 -60" stroke="#999" stroke-width="5" fill="none"/>
<path d="M80 250 h380 l-40 50 h-300z" fill="#6a4a2a"/><rect x="260" y="80" width="8" height="170" fill="#3a2414"/><path d="M268 90 q90 60 0 140z" fill="#f4f1e8"/>${fig(140,200,.42,'#8a6a4a','#c98f68','#2b2018')}<ellipse cx="350" cy="240" rx="22" ry="16" fill="#8a5a2a"/>${fig(320,180,.45,'#6a7a8a','#e0b48e','#3b2a20')}${fig(390,182,.45,'#5a6a4a','#e0b48e','#2b2018')}</svg>`;
const SVG26c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Storm: the opened bag, dark winds rushing out like grey shapes, the ship tossed on high waves, the island vanishing behind">${sky('l26c','#3a4456','#6a7488')}<path d="M0 230 q100 -60 200 0 t200 0 t200 0 t200 0 v110 h-800z" fill="#2c5a8a"/>
<path d="M300 200 h260 l-30 40 h-200z" fill="#6a4a2a" transform="rotate(-12 430 220)"/><ellipse cx="420" cy="190" rx="20" ry="14" fill="#8a5a2a"/><path d="M420 180 q-80 -80 -200 -100 M430 178 q60 -90 200 -110 M425 176 q0 -90 -20 -150" stroke="#cfd6e0" stroke-width="16" fill="none" opacity=".7"/></svg>`;
const SVG26d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A stream by the farm: Grandfather and Marcus kneel at the bank; a little boat of wood and bark with a leaf sail floats away; birds fly overhead">${sky('l26d','#bfe3f5','#f2fbff')}<rect y="200" width="800" height="140" fill="#8fb35a"/><path d="M0 270 q200 -40 400 0 t400 -10 v40 q-200 20 -400 0 t-400 10z" fill="#5a9ad0"/>
<path d="M560 268 h40 l-8 10 h-24z" fill="#a06a3a"/><path d="M580 268 v-26 l16 18z" fill="#6a9a3a"/>${fig(200,120,.8,'#8a6a4a','#c98f68','#e8e8e8')}${fig(300,150,.62,'#c0392b','#e0b48e','#3b2a20')}<path d="M500 60 q10 -8 20 0 q10 -8 20 0 M580 90 q8 -6 16 0 q8 -6 16 0" stroke="#333" stroke-width="3" fill="none"/></svg>`;

Object.assign(M.gr,{
gerund:['Gerund','the -nd- verbal noun: ars nāvigandī, ad nāvigandum, nāvigandō discimus.',4],
videri:['vidērī = seem','Ithaca propinqua vidētur: Ithaca seems near.',4],
esto:['estō (imperative of esse)','cautus estō! = be careful!',4],
quisquam:['quisquam (anyone, after a negative)','nec quisquam respondet: and nobody answers.',4],
haud:['haud, paene, tamquam, quoniam','haud = not; paene = almost; tamquam = like, as if; quoniam = since.',4],
sin:['sīn','but if: sī levis erit, natābit; sīn gravis, mergētur.',4]});
M.ln=Object.assign(M.ln||{},{gerund:'Gerundium',videri:'vidērī',esto:'estō',quisquam:'quisquam',haud:'haud, paene, tamquam, quoniam',sin:'sīn'});

Object.assign(M.lex,{
oro:['ōrāre','rogāre, precārī','to beg, pray'],
liber2:['līber, -era, -erum','nōn servus, nōn vīnctus','free'],
guberno:['gubernāre','nāvem regere','to steer'],
dubie:['dubiē','modō dubiō; haud dubiē = certē','doubtfully'],
miser:['miser, -era, -erum','īnfēlīx, trīstis','wretched, unhappy'],
rursus:['rūrsus','iterum, retrō','again, back'],
adeo:['adīre','ad aliquem īre','to go up to'],
ave:['avē!','salvē!','hello, hail'],
ingeniosus:['ingeniōsus, -a, -um','quī bonum ingenium habet','clever, gifted'],
sicut:['sīcut','ita ut, tamquam','just as'],
posterus:['posterus, -a, -um','quī post venit, proximus','next, following'],
aeolus:['Aeolus, -ī m.','rēx ventōrum','Aeolus'],
aeolia:['Aeolia, -ae f.','īnsula Aeolī','Aeolia'],
zephyrus:['Zephyrus, -ī m.','ventus lēnis ab occidente','the west wind'],
ars:['ars, artis f.','scientia aliquid bene faciendī','skill, art'],
benigne:['benignē','modō benignō','kindly'],
cupiditas:['cupiditās, -ātis f.','id quod animus valdē cupit','desire, greed'],
conspectus:['cōnspectus, -ūs m.','id quod oculī vident','sight, view'],
quisquam:['quisquam, quidquam','aliquis (post "nōn", "nec", "sine")','anyone, anything'],
haud:['haud','nōn','not'],
paene:['paene','nōn omnīnō, sed prope','almost'],
tamquam:['tamquam','sīcut','like, as if'],
quoniam:['quoniam','quia','since, because'],
sin:['sīn','sī autem nōn','but if'],
cautus:['cautus, -a, -um','quī perīcula cavet','careful, cautious'],
gubernaculum:['gubernāculum, -ī n.','id quō nāvis regitur','rudder, helm'],
summus:['summus, -a, -um','superlātīvus "superus": altissimus','highest, top of'],
propinquus:['propinquus, -a, -um','quī prope est','near'],
opprimo:['opprimere','premere, vincere','to overpower'],
audax:['audāx, -ācis','quī audet, temerārius','bold, daring'],
temerarius:['temerārius, -a, -um','quī sine cōnsiliō agit','rash, reckless'],
veto:['vetāre','"nōlī!" dīcere','to forbid'],
seco:['secāre','ferrō dīvidere','to cut'],
evolo:['ēvolāre','volandō exīre','to fly out'],
captivus:['captīvus, -ī m.','quī captus est','prisoner'],
libero:['līberāre','līberum facere','to set free'],
quatio:['quatere','vehementer movēre','to shake'],
sursum:['sūrsum','ad locum superiōrem','upwards'],
deorsum:['deorsum','ad locum īnferiōrem','downwards'],
ater:['āter, ātra, ātrum','niger','black, dark'],
attingo:['attingere','tangere, ad locum pervenīre','to touch, reach'],
dolor:['dolor, -ōris m.','id quod aeger aut trīstis sentit','pain, grief'],
iuvo:['iuvāre','adiuvāre','to help'],
invisus:['invīsus, -a, -um','quem aliī ōdērunt','hated'],
remus:['rēmus, -ī m.','lignum quō nāvis movētur','oar'],
despero:['dēspērāre','spem nōn iam habēre','to despair'],
persequor:['persequor, persequī','sequī usque ad fīnem','to pursue'],
navicula:['nāvicula, -ae f.','nāvis parva','little boat'],
lignum:['lignum, -ī n.','māteria arboris','wood'],
cortex:['cortex, -icis m.','pars extrēma arboris','bark'],
attente:['attentē','animō attentō','attentively'],
imitor:['imitārī','idem facere quod alius facit','to imitate'],
studiosus:['studiōsus, -a, -um + gen.','cupidus, quī studet','keen on'],
excogito:['excōgitāre','cōgitandō invenīre','to think out, devise'],
folium:['folium, -ī n.','pars arboris viridis et plāna','leaf'],
perficio:['perficere','ad fīnem dūcere','to finish'],
inflo:['īnflāre','flandō implēre','to blow into, fill'],
aberro:['aberrāre','ā viā errāre','to stray'],
revoco:['revocāre','iterum vocāre, retrō vocāre','to call back'],
frustra:['frūstrā','sine fīne bonō, nēquīquam','in vain'],
natura:['nātūra, -ae f.','vīs quae omnia gignit et regit','nature'],
suspicio:['suspicere','sūrsum aspicere','to look up at'],
despicio:['dēspicere','deorsum aspicere','to look down at'],
multitudo:['multitūdō, -inis f.','numerus magnus','great number, crowd'],
firmus:['firmus, -a, -um','quī nōn facile frangitur','strong, firm'],
exerceo:['exerceō, exercēre','saepe facere ut discās','to practise'],
opus:['opus, -eris n.','id quod aliquis facit, labor','work'],
fuga:['fuga, -ae f.','actiō fugiendī','flight'],
levo:['levāre','tollere, levem facere','to lift'],
});

M.ch.push({id:'c26',title:'Saccus ventōrum',svg:SVG26a,sents:[['Saccus|saccus|nom ventōrum|ventus|gen .','The bag of the winds.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c26:{parts:[{title:'Rēx ventōrum',svg:SVG26a,
sents:[
['Posterō|posterus|adj,abl diē|dies|abl,time,decl5 post|post|adacc cēnam|cena|acc,adacc līberī|liberi|nompl Gāium|gaius|acc ōrant|oro|v3p : « Lege|lego|imp nōbīs|nos|dat,pers reliquam|reliquus|adj,acc partem|pars|acc,decl3 fābulae|fabula|gen ! » Gāius|gaius|nom , quī|qui|nom,rel ipse|ipse|nom studiōsus|studiosus|adj legendī|lego|gerund,gen est|sum|esse , librum|liber|acc statim|statim| aperit|aperio|v3s .','The next day after dinner the children beg Gaius: "Read us the rest of the story!" Gaius, who is himself keen on reading, opens the book at once.'],
['« Ulixēs|ulixes|nom,decl3 , postquam|postquam| ā|ab|prepabl Cyclōpe|cyclops|abl,prepabl,decl3 effūgit|effugio|v3s,perf,postquam , cum|cum|prepabl sociīs|socius|ablpl,prepabl ad|ad|adacc īnsulam|insula|acc,adacc Aeoliam|aeolia|acc pervēnit|pervenio|v3s,perf , ubi|ubi| Aeolus|aeolus|nom , rēx|rex|nom,decl3 ventōrum|ventus|gen , habitābat|habito|v3s,impf . »','"Ulysses, after he had escaped from the Cyclops, came with his comrades to the island of Aeolia, where Aeolus, king of the winds, lived."'],
['« Aeolus|aeolus|nom ventōs|ventus|accpl in|in|inabl carcere|carcer|inabl,decl3 magnō|magnus|adj,abl sub|sub|prepabl monte|mons|abl,prepabl,decl3 tenēbat|teneo|v3s,impf ; artem|ars|acc,decl3 enim|enim| regendī|rego|gerund,gen ventōs|ventus|accpl ā|ab|prepabl deīs|deus|ablpl,prepabl accēperat|accipio|v3s,plpf , nec|nec|conj quisquam|quisquam|nom,quisquam alius|alius|adj eam|is|acc,isea artem|ars|acc,decl3 habēbat|habeo|v3s,impf . »','"Aeolus kept the winds in a great prison under a mountain; for he had received from the gods the skill of ruling the winds, and nobody else had that skill."'],
['« Rēx|rex|nom,decl3 Graecōs|graecus|accpl benignē|benigne| accēpit|accipio|v3s,perf et|et|conj ūnum|unus|num,acc mēnsem|mensis|acc,time,decl3 apud|apud| sē|se|acc,pers habuit|habeo|v3s,perf ; Ulixēs|ulixes|nom,decl3 eī|is|dat,isea dē|de|prepabl bellō|bellum|abl,prepabl et|et|conj dē|de|prepabl Cyclōpe|cyclops|abl,prepabl,decl3 multa|multus|adj,accpl nārrāvit|narro|v3s,perf , et|et|conj Aeolus|aeolus|nom audiendō|audio|gerund,abl numquam|numquam| fessus|fessus|adj fīēbat|fio|v3s,impf . »','"The king welcomed the Greeks kindly and kept them with him for a month; Ulysses told him much about the war and about the Cyclops, and Aeolus never grew tired of listening."'],
['« Ubi|ubi| tempus|tempus|nom,decl3 proficīscendī|proficiscor|gerund,gen,dep vēnit|venio|v3s,perf , Aeolus|aeolus|nom Ulixī|ulixes|dat,decl3 saccum|saccus|acc ingentem|ingens|adj,acc,decl3 dedit|do|v3s,perf , quī|qui|nom,rel omnēs|omnis|adj,accpl,decl3 ventōs|ventus|accpl saevōs|saevus|adj,accpl continēbat|contineo|v3s,impf ; saccum|saccus|acc fūne|funis|abl,ablmeans,decl3 argenteō|argenteus|adj,abl ligāverat|ligo|v3s,plpf , et|et|conj ūnum|unus|num,acc Zephyrum|zephyrus|acc līberum|liber2|adj,acc relīquerat|relinquo|v3s,plpf . »','"When the time for setting out came, Aeolus gave Ulysses a huge bag which held all the fierce winds; he had tied the bag with a silver cord and had left only the West Wind free."'],
['« ‹ Hic|hic|nom,hic ventus|ventus|nom , › inquit|inquit|v3s , ‹ tē|tu|acc,pers domum|domus|acc,domus feret|fero|v3s,fut , quoniam|quoniam| ab|ab|prepabl occidente|occidens|abl,prepabl,decl3 flat|flo|v3s ; tū|tu|nom,pers autem|autem| cautus|cautus|adj estō|sum|esse,imp,esto , et|et|conj saccum|saccus|acc nōlī|nolo|imp,noli aperīre|aperio|inf ! › »','"\'This wind,\' he said, \'will carry you home, since it blows from the west; but you, be careful, and don\'t open the bag!\'"'],
['« ‹ Sī|si| quisquam|quisquam|nom,quisquam saccum|saccus|acc aperiet|aperio|v3s,fut , ventī|ventus|nompl ēvolābunt|evolo|v3p,fut et|et|conj tē|tu|acc,pers longē|longe|adv ab|ab|prepabl Ithacā|ithaca|abl,prepabl portābunt|porto|v3p,fut . › »','"\'If anyone opens the bag, the winds will fly out and carry you far from Ithaca.\'"'],
['« Ulixēs|ulixes|nom,decl3 grātiās|gratia|accpl ēgit|ago|v3s,perf et|et|conj saccum|saccus|acc in|in|inabl nāve|navis|inabl,decl3 posuit|pono|v3s,perf ; deinde|deinde| Zephyrus|zephyrus|nom nāvēs|navis|accpl,decl3 celeriter|celeriter|adv per|per| mare|mare|acc,neut3 tulit|fero|v3s,perf , et|et|conj nāvēs|navis|nompl,decl3 tamquam|tamquam|haud avēs|avis|nompl,decl3 per|per| flūctūs|fluctus|accpl,decl4 volābant|volo2|v3p,impf . »','"Ulysses thanked him and put the bag in the ship; then the West Wind carried the ships swiftly over the sea, and the ships flew over the waves like birds."'],
['Mārcus|marcus|nom : « Ego|ego|nom,pers quoque|quoque| artem|ars|acc,decl3 regendī|rego|gerund,gen ventōs|ventus|accpl discere|disco|inf volō|volo|v1s,volo ! Tum|tum| nāvigandō|navigo|gerund,abl numquam|numquam| fessus|fessus|adj erō|sum|esse,fut,v1s . »','Marcus: "I want to learn the skill of ruling the winds too! Then I will never be tired of sailing."'],
['Gāius|gaius|nom : « Tacē|taceo|imp et|et|conj audī|audio|imp , Mārce|marcus|voc ; haec|hic|nom,hic pars|pars|nom,decl3 haud|haud|haud longa|longus|adj est|sum|esse . »','Gaius: "Be quiet and listen, Marcus; this part is not long."']],
comp:[
['Cūr Gāius librum libenter aperit?',['Ipse studiōsus legendī est.','Pater eum legere iubet.','Avus fābulās nōn nārrat.'],'g:gerund'],
['Quam artem Aeolus habēbat?',['Artem regendī ventōs.','Artem nāvigandī.','Artem pugnandī.'],'g:gerund'],
['Quid saccus continēbat?',['Omnēs ventōs saevōs.','Aurum et argentum.','Vīnum dulce.'],'v:saccus'],
['Quī ventus līber erat?',['Zephyrus, quī ab occidente flat.','Nūllus: omnēs in saccō erant.','Boreās, quī ā septentriōnibus flat.'],'v:zephyrus'],
['Quid Aeolus Ulixī dīxit?',['"Cautus estō!"','"Fortis estō!"','"Laetus estō!"'],'g:esto']],
form:[
['Gāius studiōsus ___ est.',['legendī','legere','legendō'],'g:gerund','Gaius is keen on reading.'],
['Tū autem cautus ___!',['estō','es','esse'],'g:esto','But you, be careful!'],
['Nec ___ alius eam artem habēbat.',['quisquam','aliquis','quisque'],'g:quisquam','Nor did anyone else have that skill.'],
['Nāvēs ___ avēs per flūctūs volābant.',['tamquam','quoniam','paene'],'g:haud','The ships flew over the waves like birds.']],
prod:[
['Quam artem Mārcus discere vult?',[['regendi']],'Mārcus artem regendī ventōs discere vult.','g:gerund','What skill does Marcus want to learn?'],
['Dīc Ulixī: "Be careful!"',[['esto']],'Cautus estō, Ulixēs!','g:esto','Tell Ulysses: "Be careful!"'],
['Cūr Zephyrus Ulixem domum feret?',[['quoniam']],'Quoniam ab occidente flat.','g:haud','Why will the West Wind carry Ulysses home?']]},

{title:'Ithaca vidētur',svg:SVG26b,
sents:[
['« Novem|novem|num diēs|dies|accpl,time,decl5 et|et|conj novem|novem|num noctēs|nox|accpl,time,decl3 Ulixēs|ulixes|nom,decl3 ipse|ipse|nom gubernāculum|gubernaculum|acc tenēbat|teneo|v3s,impf ; nēminī|nemo|dat enim|enim| aliī|alius|adj,dat id|is|acc,isea dare|do|inf volēbat|volo|v3s,impf,volo , et|et|conj vigilandō|vigilo|gerund,abl ac|atque|conj gubernandō|guberno|gerund,abl valdē|valde| fessus|fessus|adj erat|sum|esse,impf . »','"For nine days and nine nights Ulysses himself held the helm; for he wanted to give it to nobody else, and he was very tired from staying awake and steering."'],
['« Decimō|decimus|adj,ordn,abl diē|dies|abl,time,decl5 terra|terra|nom procul|procul| vidērī|video|inf,pass,videri poterat|possum|poss,impf : in|in|inabl summō|summus|adj,abl monte|mons|inabl,decl3 fūmus|fumus|nom surgēbat|surgo|v3s,impf , et|et|conj sociī|socius|nompl lītus|litus|acc,neut3 patriae|patria|gen cōnspicātī|conspicor|dep,perf,perfpass,nompl sunt|sum|esse,perfpass . »','"On the tenth day land could be seen in the distance: smoke was rising on top of a mountain, and the comrades caught sight of the shore of their homeland."'],
['« ‹ Ithaca|ithaca|nom est|sum|esse ! › clāmāvērunt|clamo|v3p,perf nautae|nauta|nompl ; ‹ Ecce|ecce| , Ithaca|ithaca|nom tam|tam| propinqua|propinquus|adj vidētur|video|pass3,videri ! Paene|paene|haud eam|is|acc,isea manū|manus|abl,ablmeans,decl4 tangere|tango|inf possumus|possum|poss,v1p ! › »','"\'It\'s Ithaca!\' shouted the sailors. \'Look, Ithaca seems so near! We can almost touch it with our hands!\'"'],
['« Ulixēs|ulixes|nom,decl3 , quī|qui|nom,rel tot|tot| diēs|dies|accpl,time,decl5 nōn|non|conj dormīverat|dormio|v3s,plpf , sē|se|acc,pers in|in|inabl puppī|puppis|inabl,decl3 dēposuit|depono|v3s,perf : ‹ Nunc|nunc| quidem|quidem| , › inquit|inquit|v3s , ‹ dormīre|dormio|inf possum|possum|poss,v1s , quoniam|quoniam| patria|patria|nom in|in|inabl cōnspectū|conspectus|inabl,decl4 est|sum|esse . › »','"Ulysses, who had not slept for so many days, lay down in the stern: \'Now at least,\' he said, \'I can sleep, since my homeland is in sight.\'"'],
['« Brevī|brevi| somnō|somnus|abl,ablmeans oppressus|opprimo|perf,pass,perfpass,nom est|sum|esse,perfpass ; sociī|socius|nompl autem|autem| , dum|dum| dux|dux|nom,decl3 dormit|dormio|v3s , saccum|saccus|acc Aeolī|aeolus|gen aspiciēbant|aspicio|v3p,impf et|et|conj inter|inter| sē|se|acc,pers loquēbantur|loquor|dep,impf,v3p . »','"Soon he was overcome by sleep; but the comrades, while their leader was sleeping, kept looking at the bag of Aeolus and talking among themselves."'],
['« Ūnus|unus|num ex|ex|prepabl nautīs|nauta|ablpl,prepabl , homō|homo|nom,decl3 audāx|audax|adj,decl3 et|et|conj temerārius|temerarius|adj : ‹ Quid|quis|quis in|in|inabl illō|ille|abl,inabl saccō|saccus|inabl inest|insum|v3s ? Aurum|aurum|nom , ut|ut| vidētur|video|pass3,videri , et|et|conj argentum|argentum|nom ; rēx|rex|nom,decl3 enim|enim| Ulixī|ulixes|dat,decl3 dōnum|donum|acc magnum|magnus|adj,acc dedit|do|v3s,perf , nōbīs|nos|dat,pers nihil|nihil|acc . › »','"One of the sailors, a bold and reckless man: \'What is in that bag? Gold, it seems, and silver; for the king gave Ulysses a great present, and us nothing.\'"'],
['« Alius|alius|adj,nom , quī|qui|nom,rel cautior|cautus|adj,comp vidēbātur|video|pass3,impf,videri : ‹ Nōlī|nolo|imp,noli saccum|saccus|acc tangere|tango|inf ; Ulixēs|ulixes|nom,decl3 enim|enim| nōs|nos|acc,pers eum|is|acc,isea aperīre|aperio|inf vetuit|veto|v3s,perf . › »','"Another, who seemed more careful: \'Don\'t touch the bag; for Ulysses forbade us to open it.\'"'],
['« Sed|sed|conj prīmus|primus|adj,ordn nauta|nauta|nom respondit|respondeo|v3s,perf : ‹ Haud|haud|haud dubiē|dubie|adv aurum|aurum|nom est|sum|esse ! Ulixēs|ulixes|nom,decl3 id|is|acc,isea sibi|se|dat,pers servat|servo|v3s ; nōs|nos|nom,pers , quī|qui|nompl,rel tot|tot| labōrēs|labor|accpl,decl3 passī|patior|dep,perf,perfpass,nompl,deptemp sumus|sum|esse,v1p,perfpass , nihil|nihil|acc accipiēmus|accipio|v1p,fut . › »','"But the first sailor answered: \'It\'s gold, no doubt! Ulysses is keeping it for himself; we, who have suffered so many hardships, will get nothing.\'"'],
['« Cēterī|ceteri|adj,nompl quoque|quoque| , cupidī|cupidus|adj,nompl aurum|aurum|acc videndī|video|gerund,gen , ad|ad|adacc saccum|saccus|acc,adacc accessērunt|accedo|v3p,perf ; nec|nec|conj quisquam|quisquam|nom,quisquam iam|iam| dē|de|prepabl perīculō|periculum|abl,prepabl cōgitābat|cogito|v3s,impf . »','"The others too, eager to see gold, went up to the bag; and nobody was thinking about the danger any more."'],
['Claudia|claudia|nom : « Ō|o| nautās|nauta|accpl stultōs|stultus|adj,accpl ! » Aurēlia|aurelia|nom : « Cupiditās|cupiditas|nom,decl3 hominēs|homo|accpl,decl3 saepe|saepe| caecōs|caecus|adj,accpl facit|facio|v3s , et|et|conj quī|qui|nom,rel aurī|aurum|gen cupidus|cupidus|adj est|sum|esse , haud|haud|haud facile|facile|adv cautus|cautus|adj vidētur|video|pass3,videri . »','Claudia: "Oh, the foolish sailors!" Aurelia: "Greed often makes people blind, and anyone who is greedy for gold hardly ever seems careful."']],
comp:[
['Quamdiū Ulixēs gubernāculum tenēbat?',['Novem diēs et novem noctēs.','Ūnum diem et ūnam noctem.','Ūnum mēnsem sine somnō.'],'v:gubernaculum'],
['Quid decimō diē vidērī poterat?',['Terra, et fūmus in summō monte.','Cyclōps in lītore stāns.','Tempestās et nūbēs ātrae.'],'g:videri'],
['Cūr Ulixēs dormīre potest?',['Quoniam patria in cōnspectū est.','Quoniam sociī vigilant.','Quoniam Aeolus eum iubet.'],'g:haud'],
['Quid saccus continēre vidētur nautae audācī?',['Aurum et argentum.','Ventōs saevōs.','Cibum et vīnum.'],'g:videri'],
['Quid fēcērunt cēterī nautae?',['Ad saccum accessērunt.','Ulixem excitāvērunt.','Rēmīs nāvigāvērunt.'],'g:gerund']],
form:[
['Ulixēs vigilandō et ___ fessus erat.',['gubernandō','gubernāre','gubernandī'],'g:gerund','Ulysses was tired from staying awake and steering.'],
['Ithaca propinqua ___.',['vidētur','videt','vidēre'],'g:videri','Ithaca seems near.'],
['Nec ___ iam dē perīculō cōgitābat.',['quisquam','aliquis','quisque'],'g:quisquam','And nobody was thinking about the danger any more.'],
['___ dubiē aurum est!',['Haud','Paene','Tamquam'],'g:haud','No doubt it is gold!']],
prod:[
['Cūr sociī ad saccum accessērunt?',[['videndi']],'Cupidī aurum videndī erant.','g:gerund','Why did the comrades go up to the bag?'],
['Quid saccus continēre vidētur?',[['videtur']],'Aurum continēre vidētur.','g:videri','What does the bag seem to contain?'],
['Cōgitābatne quisquam dē perīculō?',[['quisquam']],'Nec quisquam dē perīculō cōgitābat.','g:quisquam','Was anyone thinking about the danger?']]},

{title:'Ventī ēvolant',svg:SVG26c,
sents:[
['« Tandem|tandem| audāx|audax|adj,decl3 ille|ille|nom nauta|nauta|nom gladiō|gladius|abl,ablmeans fūnem|funis|acc,decl3 argenteum|argenteus|adj,acc secuit|seco|v3s,perf et|et|conj saccum|saccus|acc aperuit|aperio|v3s,perf ; statim|statim| omnēs|omnis|adj,nompl,decl3 ventī|ventus|nompl ē|ex|prepabl carcere|carcer|abl,prepabl,decl3 suō|suus|adj,abl,suus ēvolāvērunt|evolo|v3p,perf , tamquam|tamquam|haud captīvī|captivus|nompl līberātī|libero|perf,pass,perfpass,nompl . »','"At last that bold sailor cut the silver cord with his sword and opened the bag; at once all the winds flew out of their prison, like prisoners set free."'],
['« Ingēns|ingens|adj,nom,decl3 tempestās|tempestas|nom,decl3 orta|orior|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass : ventī|ventus|nompl nāvēs|navis|accpl,decl3 quatiēbant|quatio|v3p,impf , flūctūs|fluctus|nompl,decl4 eās|is|accpl,isea sūrsum|sursum| deorsum|deorsum| ferēbant|fero|v3p,impf , et|et|conj caelum|caelum|nom nūbibus|nubes|ablpl,ablmeans,decl3 ātrīs|ater|adj,ablpl tēctum|tego|perf,pass,perfpass,nom est|sum|esse,perfpass . »','"A huge storm arose: the winds shook the ships, the waves carried them up and down, and the sky was covered with black clouds."'],
['« Ulixēs|ulixes|nom,decl3 clāmōre|clamor|abl,ablmeans,decl3 nautārum|nauta|gen excitātus|excito|perf,pass,perfpass,nom surrēxit|surgo|v3s,perf et|et|conj vīdit|video|v3s,perf Ithacam|ithaca|acc,indst , quam|qui|acc,rel paene|paene|haud attigerant|attingo|v3p,plpf , iam|iam| longē|longe|adv abesse|absum|inf,indst . »','"Ulysses, woken by the sailors\' shouting, got up and saw that Ithaca, which they had almost reached, was already far away."'],
['« ‹ Quid|quis|quis fēcistis|facio|v2p,perf , miserī|miser|adj,voc ? › clāmāvit|clamo|v3s,perf ; ‹ Paene|paene|haud domī|domus|loc,domus erāmus|sum|esse,impf,v1p ! › Sociī|socius|nompl tacēbant|taceo|v3p,impf , nec|nec|conj quisquam|quisquam|nom,quisquam respondēre|respondeo|inf audēbat|audeo|v3s,impf . »','"\'What have you done, you wretches?\' he shouted. \'We were almost home!\' The comrades were silent, and nobody dared to answer."'],
['« Ulixēs|ulixes|nom,decl3 , dolōre|dolor|abl,ablmeans,decl3 victus|vinco|perf,pass,perfpass,nom , sē|se|acc,pers in|in|adacc mare|mare|acc,adacc,neut3 iacere|iacio|inf voluit|volo|v3s,perf,volo ; tandem|tandem| tamen|tamen| in|in|inabl nāve|navis|inabl,decl3 mānsit|maneo|v3s,perf et|et|conj omnia|omnis|accpl,decl3 tacitus|tacitus|adj passus|patior|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass . »','"Ulysses, overcome by grief, wanted to throw himself into the sea; in the end, however, he stayed in the ship and endured it all in silence."'],
['« Ventī|ventus|nompl nāvēs|navis|accpl,decl3 per|per| multōs|multus|adj,accpl diēs|dies|accpl,time,decl5 persecūtī|persequor|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass et|et|conj tandem|tandem| ad|ad|adacc īnsulam|insula|acc,adacc Aeoliam|aeolia|acc rūrsus|rursus| portāvērunt|porto|v3p,perf , unde|unde| profectae|proficiscor|dep,perf,perfpass,nompl erant|sum|esse,impf,plpf,perfpass . »','"The winds chased the ships for many days and in the end carried them back to the island of Aeolia, where they had set out from."'],
['« Ulixēs|ulixes|nom,decl3 ad|ad|adacc rēgem|rex|acc,adacc,decl3 iit|eo|v3s,perf et|et|conj auxilium|auxilium|acc iterum|iterum| petīvit|peto|v3s,perf : ‹ Ō|o| Aeole|aeolus|voc , iuvā|iuvo|imp nōs|nos|acc,pers ! Sociī|socius|nompl meī|meus|adj,nompl , dum|dum| ego|ego|nom,pers dormiō|dormio|v1s , saccum|saccus|acc aperuērunt|aperio|v3p,perf . › »','"Ulysses went to the king and asked for help again: \'O Aeolus, help us! My comrades opened the bag while I was sleeping.\'"'],
['« Aeolus|aeolus|nom autem|autem| īrātus|iratus|adj respondit|respondeo|v3s,perf : ‹ Abī|abeo|imp ex|ex|prepabl hāc|hic|abl,hic,prepabl īnsulā|insula|abl,prepabl , homō|homo|voc,decl3 miserrime|miser|adj,voc,sup ! Deīs|deus|dat invīsus|invisus|adj esse|sum|inf vidēris|video|pass12,v2s,videri ; nec|nec|conj ego|ego|nom,pers nec|nec|conj quisquam|quisquam|nom,quisquam alius|alius|adj tē|tu|acc,pers iuvābit|iuvo|v3s,fut . › »','"But Aeolus answered angrily: \'Get off this island, you most wretched man! You seem to be hated by the gods; neither I nor anyone else will help you.\'"'],
['« Ita|ita| Graecī|graecus|nompl , sine|sine|prepabl ventō|ventus|abl,prepabl secundō|secundus|adj,abl , rēmīs|remus|ablpl,ablmeans nāvigāre|navigo|inf coepērunt|coepi|v3p,perf,coepi ; rēmigandō|remigo|gerund,abl et|et|conj labōrandō|laboro|gerund,abl fessī|fessus|adj,nompl , tamen|tamen| nōn|non|conj dēspērāvērunt|despero|v3p,perf . »','"So the Greeks, without a favourable wind, began to sail with oars; tired from rowing and toiling, they still did not despair."'],
['Gāius|gaius|nom librum|liber|acc claudit|claudo|v3s : « Haec|hic|nom,hic pars|pars|nom,decl3 fābulae|fabula|gen trīstis|tristis|adj,decl3 quidem|quidem| est|sum|esse , sed|sed|conj vēra|verus|adj : cupiditās|cupiditas|nom,decl3 multa|multus|adj,accpl mala|malus|adj,accpl facit|facio|v3s . »','Gaius closes the book: "This part of the story is sad, indeed, but true: greed does much harm."']],
comp:[
['Quis saccum aperuit?',['Nauta audāx et temerārius.','Ulixēs ipse, quī dormīre nōn poterat.','Aeolus, rēx ventōrum, in nāve.'],'v:audax'],
['Quid ventī fēcērunt, ubi saccus apertus est?',['Ē carcere ēvolāvērunt, tamquam captīvī līberātī.','In saccō mānsērunt, quia dormiēbant.','Nāvem celeriter domum in Ithacam tulērunt.'],'g:haud'],
['Quam prope Ithacam erant?',['Paene domī erant.','Longē aberant.','Iam in portū erant.'],'g:haud'],
['Respondēbatne quisquam Ulixī?',['Nēmō respondēre audēbat.','Omnēs respondērunt.','Nauta audāx respondit.'],'g:quisquam'],
['Quid Aeolus dē Ulixe dīxit?',['Eum deīs invīsum esse vidērī.','Eum fortem esse.','Eum ventōs regere posse.'],'g:videri'],
['Quōmodo Graecī tandem nāvigāvērunt?',['Rēmīs, sine ventō secundō.','Zephyrō, quī ā tergō flābat.','Nōn nāvigāvērunt, sed in īnsulā mānsērunt.'],'v:remus']],
form:[
['Ventī ē carcere ēvolāvērunt, ___ captīvī līberātī.',['tamquam','quoniam','haud'],'g:haud','The winds flew out of the prison like freed prisoners.'],
['___ domī erāmus!',['Paene','Haud','Sīn'],'g:haud','We were almost home!'],
['Deīs invīsus esse ___.',['vidēris','vidēs','vidē'],'g:videri','You seem to be hated by the gods.'],
['Rēmigandō et ___ fessī erant.',['labōrandō','labōrāre','labōrantēs'],'g:gerund','They were tired from rowing and toiling.']],
prod:[
['Quid Ulixēs clāmāvit?',[['paene']],'Paene domī erāmus!','g:haud','What did Ulysses shout?'],
['Quid Aeolus Ulixī dīxit? (vidērī)',[['videris']],'Deīs invīsus esse vidēris.','g:videri','What did Aeolus say to Ulysses?'],
['Cūr Graecī fessī erant?',[['remigando']],'Rēmigandō et labōrandō fessī erant.','g:gerund','Why were the Greeks tired?']]},

{title:'Ars nāvigandī',svg:SVG26d,
sents:[
['Postrīdiē|postridie| Mārcus|marcus|nom , quī|qui|nom,rel fābulae|fabula|gen dē|de|prepabl Aeolō|aeolus|abl,prepabl nōn|non|conj oblītus|obliviscor|dep,perf,perfpass,nom erat|sum|esse,impf,plpf,perfpass , avum|avus|acc adit|adeo|v3s : « Avē|ave| , mī|meus|voc ave|avus|voc ! Ego|ego|nom,pers cupidus|cupidus|adj sum|sum|esse,v1s nāvigandī|navigo|gerund,gen ; docē|doceo|imp mē|ego|acc,pers artem|ars|acc,decl3 nāvigandī|navigo|gerund,gen ! »','The next day Marcus, who had not forgotten the story about Aeolus, goes up to Grandfather: "Hello, dear Grandfather! I\'m eager to sail; teach me the art of sailing!"'],
['Avus|avus|nom rīdet|rideo|v3s : « Ars|ars|nom,decl3 nāvigandī|navigo|gerund,gen haud|haud|haud facilis|facilis|adj,decl3 est|sum|esse ; nōn|non|conj legendō|lego|gerund,abl sed|sed|conj agendō|ago|gerund,abl discitur|disco|pass3 . Venī|venio|imp mēcum|ego|abl,pers ad|ad|adacc rīvum|rivus|acc,adacc ! »','Grandfather laughs: "The art of sailing is not easy; it is learned not by reading but by doing. Come with me to the stream!"'],
['Ad|ad|adacc rīvum|rivus|acc,adacc , quī|qui|nom,rel prope|prope| vīllam|villa|acc fluit|fluo|v3s , avus|avus|nom et|et|conj Mārcus|marcus|nom nāviculam|navicula|acc ex|ex|prepabl lignō|lignum|abl,prepabl et|et|conj cortice|cortex|abl,prepabl,decl3 faciunt|facio|v3p ; Mārcus|marcus|nom avum|avus|acc attentē|attente| spectat|specto|v3s et|et|conj opus|opus|acc,neut3 eius|is|gen,isea imitātur|imitor|dep,v3s .','At the stream, which flows near the farm, Grandfather and Marcus make a little boat out of wood and bark; Marcus watches Grandfather attentively and copies his work.'],
['Avus|avus|nom : « Nāvis|navis|nom,decl3 levis|levis|adj,decl3 estō|sum|esse,imp,esto , sed|sed|conj firma|firmus|adj ! Sī|si| levis|levis|adj,decl3 erit|sum|esse,fut,v3s , natābit|nato|v3s,fut ; sīn|sin|sin gravis|gravis|adj,decl3 , mergētur|mergo|pass3,fut . »','Grandfather: "Let the boat be light, but strong! If it is light, it will float; but if heavy, it will sink."'],
['Mārcus|marcus|nom , quī|qui|nom,rel puer|puer|nom ingeniōsus|ingeniosus|adj vidētur|video|pass3,videri , vēlum|velum|acc parvum|parvus|adj,acc ē|ex|prepabl foliō|folium|abl,prepabl magnō|magnus|adj,abl excōgitat|excogito|v3s , et|et|conj brevī|brevi| opus|opus|nom,neut3 perfectum|perficio|perf,pass,perfpass,nom est|sum|esse,perfpass .','Marcus, who seems a clever boy, thinks up a little sail from a big leaf, and soon the work is finished.'],
['Nāviculam|navicula|acc in|in|adacc aquam|aqua|acc,adacc pōnunt|pono|v3p ; ventus|ventus|nom vēlum|velum|acc īnflat|inflo|v3s , et|et|conj nāvicula|navicula|nom per|per| rīvum|rivus|acc celeriter|celeriter|adv currit|curro|v3s , tamquam|tamquam|haud nāvis|navis|nom,decl3 Ulixis|ulixes|gen,decl3 .','They put the little boat in the water; the wind fills the sail, and the little boat runs swiftly down the stream, like Ulysses\' ship.'],
['Mārcus|marcus|nom post|post|adacc eam|is|acc,isea currit|curro|v3s et|et|conj clāmat|clamo|v3s : « Ecce|ecce| , nāvis|navis|nom,decl3 mea|meus|adj ! Ego|ego|nom,pers gubernātor|gubernator|nom,decl3 sum|sum|esse,v1s , ventus|ventus|nom mihi|ego|dat,pers pāret|pareo|v3s ! »','Marcus runs after it and shouts: "Look, my ship! I\'m the helmsman, the wind obeys me!"'],
['Sed|sed|conj subitō|subito| nāvicula|navicula|nom ā|ab|prepabl rīpā|ripa|abl,prepabl aberrat|aberro|v3s et|et|conj in|in|adacc mediam|medius|adj,acc aquam|aqua|acc,adacc fertur|fero|pass3 ; Mārcus|marcus|nom eam|is|acc,isea revocāre|revoco|inf cōnātur|conor|dep,v3s , sed|sed|conj frūstrā|frustra| .','But suddenly the little boat strays from the bank and is carried into the middle of the water; Marcus tries to call it back, but in vain.'],
['Mārcus|marcus|nom : « Nāvis|navis|nom,decl3 mea|meus|adj fugit|fugio|v3s ! Ad|ad|adacc mare|mare|acc,adacc,neut3 nāvigāre|navigo|inf vidētur|video|pass3,videri . » Avus|avus|nom : « Nōlī|nolo|imp,noli trīstis|tristis|adj,decl3 esse|sum|inf ; nātūra|natura|nom rērum|res|gen,decl5 ita|ita| est|sum|esse : aqua|aqua|nom deorsum|deorsum| fluit|fluo|v3s , nōn|non|conj sūrsum|sursum| . »','Marcus: "My ship is running away! It seems to be sailing to the sea." Grandfather: "Don\'t be sad; that is the nature of things: water flows downwards, not upwards."'],
['Mārcus|marcus|nom caelum|caelum|acc suspicit|suspicio|v3s , ubi|ubi| multitūdō|multitudo|nom,decl3 avium|avis|gen,decl3 volat|volo2|v3s ; deinde|deinde| rīvum|rivus|acc dēspicit|despicio|v3s : nāvicula|navicula|nom iam|iam| vidērī|video|inf,pass,videri nōn|non|conj potest|possum|poss .','Marcus looks up at the sky, where a crowd of birds is flying; then he looks down at the stream: the little boat can no longer be seen.'],
['Avus|avus|nom : « Haud|haud|haud male|male| labōrāvistī|laboro|v2s,perf , Mārce|marcus|voc ; crās|cras| aliam|alius|adj,acc nāvem|navis|acc,decl3 faciēmus|facio|v1p,fut , meliōrem|bonus|adj,acc,comp,compirr,decl3 quidem|quidem| . Ita|ita| nāvigandō|navigo|gerund,abl et|et|conj errandō|erro|gerund,abl discēs|disco|v2s,fut , sīcut|sicut| Ulixēs|ulixes|nom,decl3 . »','Grandfather: "You didn\'t do badly, Marcus; tomorrow we\'ll make another boat, a better one indeed. That is how you will learn, by sailing and by going wrong, just like Ulysses."'],
['Mārcus|marcus|nom , quī|qui|nom,rel iam|iam| laetior|laetus|adj,comp vidētur|video|pass3,videri , avum|avus|acc amplectitur|amplector|dep,v3s : « Crās|cras| nāvem|navis|acc,decl3 tam|tam| magnam|magnus|adj,acc faciam|facio|v1s,fut quam|quam3| nāvem|navis|acc,decl3 Ulixis|ulixes|gen,decl3 ! »','Marcus, who already seems happier, hugs Grandfather: "Tomorrow I\'ll make a ship as big as Ulysses\' ship!"']],
comp:[
['Quid Mārcus ab avō discere cupit?',['Artem nāvigandī.','Artem legendī.','Artem pugnandī.'],'g:gerund'],
['Quōmodo ars nāvigandī discitur, ut avō vidētur?',['Nōn legendō sed agendō.','Librōs dē nāvibus legendō.','Fābulās dē Ulixe audiendō.'],'g:gerund'],
['Quid fīet, sī nāvis gravis erit?',['Mergētur.','Natābit.','Volābit.'],'g:sin'],
['Unde Mārcus vēlum excōgitat?',['Ē foliō magnō.','Ē lānā.','Ē cortice.'],'v:folium'],
['Cūr Mārcus nāviculam revocāre nōn potest?',['Aqua eam in medium rīvum fert.','Ventus nūllus vēlum īnflat.','Avus nāviculam manū tenet.'],'v:revoco']],
form:[
['Ars nāvigandī nōn legendō sed ___ discitur.',['agendō','agere','agendī'],'g:gerund','The art of sailing is learned not by reading but by doing.'],
['Nāvis levis ___, sed firma!',['estō','est','esse'],'g:esto','Let the boat be light, but strong!'],
['Sī levis erit, natābit; ___ gravis, mergētur.',['sīn','sī','nisi'],'g:sin','If it is light it will float; but if heavy, it will sink.'],
['Nāvicula iam ___ nōn potest.',['vidērī','vidēre','vidētur'],'g:videri','The little boat can no longer be seen.']],
prod:[
['Quid Mārcus cupit? (nāvigāre)',[['navigandi']],'Mārcus cupidus est nāvigandī.','g:gerund','What does Marcus want?'],
['Quōmodo Mārcus discet?',[['navigando']],'Nāvigandō et errandō discet.','g:gerund','How will Marcus learn?'],
['Quālis Mārcus vidētur?',[['videtur']],'Mārcus puer ingeniōsus vidētur.','g:videri','What does Marcus seem like?']]}
]}
});

Object.assign(M.cards,{
gd:{t:'The gerund; vidērī; estō; small words',h:`<p>The <b class="lat">gerundium</b> is a verbal noun in <b>-nd-</b>: "(the) sailing". It has no nominative; use the infinitive for that.</p>
<table class="par lat"><tr><td>gen.</td><td>ars nāviga<b>ndī</b></td><td>the art of sailing</td></tr><tr><td>dat./abl.</td><td>nāviga<b>ndō</b> discimus</td><td>we learn by sailing</td></tr><tr><td>acc.</td><td>ad nāviga<b>ndum</b></td><td>for sailing</td></tr></table>
<p>Stems: 1 -andum, 2 -endum, 3 -endum, 3io/4 -iendum (audiendī, capiendō).</p>
<p><b class="lat">vidērī</b> = seem: <span class="lat">Ithaca propinqua vidētur.</span> <b class="lat">estō</b> = be! (future imperative of esse).</p>
<p><span class="lat">quisquam</span> = anyone (after nōn, nec, sī); <span class="lat">haud</span> = not; <span class="lat">paene</span> = almost; <span class="lat">tamquam</span> = like; <span class="lat">quoniam</span> = since; <span class="lat">sīn</span> = but if.</p>`}});
Object.assign(M.ck,{gerund:'gd',videri:'gd',esto:'gd',quisquam:'gd',haud:'gd',sin:'gd'});
M.pairs.push(
['We learn by sailing.','Nāvigandō discimus.','Nāvigāre discimus.','g:gerund','nāvigandō = by sailing; nāvigāre discimus = we learn to sail.'],
['Ithaca seems near.','Ithaca propinqua vidētur.','Ithaca propinqua videt.','g:videri','vidētur = seems; videt = sees.']);
M.trans.push(
['Say "the art of reading" with a gerund.','ars (legere)',['ars legendī'],'g:gerund'],
['Command one person: "be careful!" (cautus)','cautus es',['cautus estō','cautus estō!'],'g:esto']);
})();
