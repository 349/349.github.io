/* Latina Viva: extra sections for chapters XXII, XXIII, XXIV and XXXI (longer narrative sentences, recycling their grammar). Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A||!M.rw)return;
const {fig,dog,sky}=A;
const SVGy22=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Night in the garden: Marcus at the door, Ferox barking at a donkey among the roses, Grandfather with a stick">${sky('ly22','#141a38','#2a3260')}<circle cx="660" cy="70" r="26" fill="#f4f0d0"/><rect y="250" width="800" height="90" fill="#2a3a2a"/><ellipse cx="470" cy="235" rx="60" ry="26" fill="#5a5a5a"/><rect x="510" y="190" width="14" height="40" fill="#5a5a5a"/><ellipse cx="532" cy="190" rx="18" ry="12" fill="#5a5a5a"/>${[380,420,600].map(x=>`<circle cx="${x}" cy="245" r="9" fill="#c03050"/>`).join('')}${fig(150,120,.6,'#5a6a7a','#e0b48e','#3b2a20')}${fig(260,105,.7,'#7a6a5a','#e0b48e','#e8e8e8')}${dog(360,300,.5)}</svg>`;
const SVGy31=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ostia harbour: Titus shows Davus a large merchant ship with its sail; Gaius watches">${sky('ly31','#9cc8e8','#e8f4fb')}<rect y="230" width="800" height="110" fill="#4a7aa8"/><path d="M380 225 L700 225 L660 265 L420 265 Z" fill="#7a5030"/><rect x="535" y="80" width="8" height="145" fill="#5a3a20"/><path d="M470 95 L610 95 L600 200 L480 200 Z" fill="#efe6cf"/>${fig(170,125,.65,'#5a6a7a','#e0b48e','#3b2a20')}${fig(270,120,.68,'#8a7a5a','#c98f68','#3b2a20')}${fig(110,150,.5,'#5a7a8a','#e0b48e','#3b2a20')}</svg>`;
const SVGy23=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening in the atrium: a new clay lamp burns on the table; Grandfather speaks while the family listens">${sky('ly23','#2a2a48','#4a3a50')}<rect y="240" width="800" height="100" fill="#5a4030"/><rect x="300" y="210" width="200" height="14" fill="#3a2516"/><ellipse cx="400" cy="204" rx="26" ry="9" fill="#b0623a"/><path d="M420 200 q8 -18 2 -30 q-6 12 -2 30z" fill="#ffd060"/><circle cx="420" cy="185" r="60" fill="#ffd060" opacity=".12"/>${fig(250,120,.62,'#7a6a5a','#e0b48e','#e8e8e8')}${fig(560,135,.55,'#5a6a7a','#e0b48e','#3b2a20')}${fig(640,150,.45,'#b06070','#e8c098','#5a3a20')}</svg>`;
const SVGy24=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The harbour gate in the morning: the big watchman eats bread; Titus and Gaius come to thank him with a jar of wine">${sky('ly24','#9cc8e8','#e8f4fb')}<rect y="250" width="800" height="90" fill="#7a96b0"/><rect x="80" y="100" width="160" height="150" fill="#c8b89a"/><rect x="130" y="160" width="60" height="90" fill="#6a5a44"/>${fig(300,115,.75,'#6a4a3a','#c98f68','#3b2a20')}${fig(520,125,.65,'#5a6a7a','#e0b48e','#3b2a20')}${fig(610,150,.5,'#5a7a8a','#e0b48e','#3b2a20')}<path d="M580 210 q-10 20 0 40 q10 -20 0 -40z" fill="#b0623a"/></svg>`;
M.rw.c22.parts.push({title:"Latrō in hortō",svg:SVGy22,
sents:[
[
"Nocte|nox|abl,time,decl3 , dum|dum| omnēs|omnis|adj,nompl,decl3 in|in|inabl vīllā|villa|inabl dormiunt|dormio|v3p , Mārcus|marcus|nom , quī|qui|nom,rel nimis|nimis| multōs|multus|adj,accpl piscēs|piscis|accpl,decl3 ēdit|edo|v3s,perf , dormīre|dormio|inf nōn|non|conj potest|possum|poss,v3s et|et|conj per|per| fenestram|fenestra|acc lūnam|luna|acc et|et|conj stellās|stella|accpl spectat|specto|v3s .",
"At night, while everyone in the farmhouse is asleep, Marcus, who ate too many fish, cannot sleep and looks at the moon and the stars through the window."
],
[
"Subitō|subito| sonum|sonus|acc pedum|pes|gen,decl3 audit|audio|v3s : homō|homo|nom,decl3 forīs|foris| in|in|inabl hortō|hortus|inabl ambulat|ambulo|v3s ! Itaque|itaque| Gāium|gaius|acc , quī|qui|nom,rel in|in|inabl eōdem|idem|abl,idem,inabl cubiculō|cubiculum|inabl dormit|dormio|v3s , excitat|excito|v3s et|et|conj susurrat|susurro|v3s : « Quis|quis|nom,quis est|sum|esse iste|iste|nom,iste quī|qui|nom,rel forīs|foris| ambulat|ambulo|v3s ? »",
"Suddenly he hears the sound of feet: a man is walking outside in the garden! So he wakes Gaius, who sleeps in the same bedroom, and whispers: \"Who is that fellow walking outside?\""
],
[
"Gāius|gaius|nom , quī|qui|nom,rel dormīre|dormio|inf māvult|malo|v3s,volo , respondet|respondeo|v3s : « Quīn|quin|quin dormīs|dormio|v2s , Mārce|marcus|voc ? Nēmō|nemo|nom forīs|foris| est|sum|esse ; ventus|ventus|nom est|sum|esse , quī|qui|nom,rel folia|folium|accpl arborum|arbor|gen,decl3 movet|moveo|v3s . »",
"Gaius, who would rather sleep, answers: \"Why don't you go to sleep, Marcus? Nobody is outside; it is the wind, which moves the leaves of the trees.\""
],
[
"Sed|sed|conj Mārcus|marcus|nom , quī|qui|nom,rel viātōrem|viator|acc,decl3 illum|ille|acc ignōtum|ignotus|adj,acc memoriā|memoria|abl tenet|teneo|v3s , nōn|non|conj dormit|dormio|v3s ; surgit|surgo|v3s , sine|sine| lūmine|lumen|abl,neut3,prepabl ad|ad|adacc iānuam|ianua|acc,adacc it|eo|v3s et|et|conj forās|foras| in|in|adacc hortum|hortus|acc,adacc spectat|specto|v3s .",
"But Marcus, who remembers that unknown traveller, does not sleep; he gets up, goes to the door without a light and looks out into the garden."
],
[
"Ibi|ibi| videt|video|v3s Ferōcem|ferox|acc,indst , quī|qui|nom,rel nōn|non|conj in|in|inabl casā|casa|inabl sed|sed|conj forīs|foris| sub|sub|prepabl arbore|arbor|decl3,inabl dormīre|dormio|inf solet|soleo|v3s , iam|iam| surgere|surgo|inf,indst et|et|conj ad|ad|adacc rosās|rosa|accpl,adacc currere|curro|inf,indst , ubi|ubi| umbra|umbra|nom magna|magnus|adj,nom inter|inter| arborēs|arbor|accpl,decl3 sē|se|acc,pers movet|moveo|v3s .",
"There he sees Ferox, who usually sleeps not in the house but outside under a tree, already getting up and running to the roses, where a large shadow is moving among the trees."
],
[
"Mārcus|marcus|nom umbram|umbra|acc illam|ille|acc latrōnem|latro2|acc,decl3,indst esse|sum|inf,indst putat|puto|v3s et|et|conj magnā|magnus|adj,abl vōce|vox|abl,decl3,ablmeans clāmat|clamo|v3s : « Latrō|latro2|nom,decl3 ! Latrō|latro2|nom,decl3 ! Surgite|surgo|impl omnēs|omnis|adj,nompl,decl3 ! Latrō|latro2|nom,decl3 in|in|inabl hortō|hortus|inabl est|sum|esse ! »",
"Marcus thinks that the shadow is a robber and shouts in a loud voice: \"A robber! A robber! Get up, everyone! There is a robber in the garden!\""
],
[
"Avus|avus|nom cum|cum|prepabl baculō|baculum|abl,prepabl , Gāius|gaius|nom cum|cum|prepabl lūmine|lumen|abl,neut3,prepabl , Rūfus|rufus|nom quoque|quoque| , quī|qui|nom,rel eā|is|abl,isea nocte|nox|abl,time,decl3 in|in|inabl vīllā|villa|inabl dormiēbat|dormio|v3s,impf , forās|foras| currunt|curro|v3p , et|et|conj Ferōx|ferox|nom ferōciter|ferociter| lātrat|latro|v3s ; sed|sed|conj umbra|umbra|nom nōn|non|conj latrō|latro2|nom,decl3 est|sum|esse , sed|sed|conj asinus|asinus|nom vīcīnī|vicinus|gen , quī|qui|nom,rel ē|ex|prepabl stabulō|stabulum|abl,prepabl suō|suus|adj,abl,suus fūgit|fugio|v3s,perf et|et|conj rosās|rosa|accpl avī|avus|gen edit|edo|v3s .",
"Grandfather with his stick, Gaius with a light, and Rufus too, who was sleeping at the farmhouse that night, run outside, and Ferox barks fiercely; but the shadow is not a robber but the neighbour's donkey, which ran away from its stable and is eating Grandfather's roses."
],
[
"Avus|avus|nom rīdet|rideo|v3s et|et|conj dīcit|dico|v3s : « Ecce|ecce| latrō|latro2|nom,decl3 tuus|tuus|adj,nom , Mārce|marcus|voc ! Iste|iste|nom,iste latrō|latro2|nom,decl3 nōn|non|conj aurum|aurum|acc sed|sed|conj rosās|rosa|accpl quaerit|quaero|v3s ; quīn|quin|quin eum|is|acc,isea ad|ad|adacc dominum|dominus|acc,adacc suum|suus|adj,acc,suus redūcis|reduco|v2s ? » Itaque|itaque| Mārcus|marcus|nom et|et|conj Rūfus|rufus|nom asinum|asinus|acc ad|ad|adacc vīllam|villa|acc,adacc vīcīnī|vicinus|gen redūcunt|reduco|v3p , et|et|conj tum|tum| dēmum|demum| Mārcus|marcus|nom dormit|dormio|v3s .",
"Grandfather laughs and says: \"Here is your robber, Marcus! That robber is looking not for gold but for roses; why don't you take him back to his master?\" So Marcus and Rufus take the donkey back to the neighbour's farm, and only then does Marcus sleep."
]
],
comp:[["Cūr Mārcus dormīre nōn potest?", ["Nimis multōs piscēs ēdit.", "Ventus folia arborum movet.", "Ferōx forīs ferōciter lātrat."], ""], ["Quid Gāius dē sonō dīcit?", ["Ventum folia arborum movēre.", "Latrōnem in hortō esse.", "Asinum rosās edere."], "g:indst"], ["Quis erat latrō?", ["Asinus vīcīnī.", "Viātor ignōtus.", "Rūfus."], ""], ["Quid avus Mārcō dīcit?", ["Quīn asinum ad dominum suum redūcis?", "Quīn dormīs, Mārce? Nēmō forīs est.", "Quīn latrōnem in hortō capis?"], "g:quin"]],
form:[["Quis est ___ quī forīs ambulat?", ["iste", "istum", "istī"], "g:iste", "Who is that fellow walking outside?"], ["___ dormīs, Mārce?", ["Quīn", "Quis", "Quō"], "g:quin", "Why don't you sleep, Marcus?"], ["Nēmō ___ est.", ["forīs", "forās", "forum"], "g:foris", "Nobody is outside."], ["Avus, Gāius, Rūfus ___ currunt.", ["forās", "forīs", "forum"], "g:foris", "Grandfather, Gaius and Rufus run outside."]],
prod:[["Quid Mārcus clāmat? (latrō, hortō)", [["latro"], ["horto"]], "Latrō in hortō est!", "v:latro2", "What does Marcus shout?"], ["Quid avus dē asinō dīcit? (iste, rosās)", [["iste"], ["rosas"]], "Iste latrō rosās quaerit.", "g:iste", "What does Grandfather say about the donkey?"]]});
M.rw.c23.parts.push({title:"Lucerna nova",svg:SVGy23,
sents:[
[
"Vesperī|vesperi| , ubi|ubi| sōl|sol|nom,decl3 occidit|occido|v3s et|et|conj tenebrae|tenebrae|nompl in|in|adacc vīllam|villa|acc,adacc vēnērunt|venio|v3p,perf , avus|avus|nom lucernam|lucerna|acc novam|novus|adj,acc , quam|qui|acc,rel Gāius|gaius|nom sex|sex|num sēstertiīs|sestertius|ablpl,price ēmit|emo|v3s,perf , oleō|oleum|abl,ablmeans implēvit|impleo|v3s,perf et|et|conj in|in|inabl mēnsā|mensa|inabl ātriī|atrium|gen posuit|pono|v3s,perf .",
"In the evening, when the sun set and darkness came into the farmhouse, Grandfather filled the new lamp, which Gaius had bought for six sesterces, with oil and put it on the table of the atrium."
],
[
"Tum|tum| Gāius|gaius|nom lūmen|lumen|nom,neut3 attulit|affero|v3s,perf , et|et|conj avus|avus|nom lucernam|lucerna|acc incendit|incendo|v3s ; flamma|flamma|nom parva|parvus|adj,nom sed|sed|conj clāra|clarus|adj,nom surrēxit|surgo|v3s,perf , et|et|conj figūrae|figura|nompl in|in|inabl lucernā|lucerna|inabl pictae|pingo|ppp,nompl lūce|lux|abl,decl3,ablmeans flammae|flamma|gen vidēbantur|video|pass3,v3p,impf .",
"Then Gaius brought a light, and Grandfather lit the lamp; a small but bright flame rose, and the figures painted on the lamp could be seen by the light of the flame."
],
[
"Omnēs|omnis|adj,nompl,decl3 , quī|qui|nom,rel circum|circum| mēnsam|mensa|acc sedēbant|sedeo|v3p,impf , lucernam|lucerna|acc spectābant|specto|v3p,impf , et|et|conj Claudia|claudia|nom dīxit|dico|v3s,perf : « Haec|hic|nom,hic lucerna|lucerna|nom pulchrior|pulcher|adj,comp,nom est|sum|esse quam|quam2| vetus|vetus|adj,nom,decl3 ! »",
"Everyone who was sitting around the table was looking at the lamp, and Claudia said: \"This lamp is more beautiful than the old one!\""
],
[
"Avus|avus|nom autem|autem| , quī|qui|nom,rel diū|diu| tacēbat|taceo|v3s,impf , lentē|lente| loquī|loquor|dep,inf coepit|coepi|v3s,perf,coepi : « Lucerna|lucerna|nom vetus|vetus|adj,nom , quam|qui|acc,rel frāctam|frango|ppp,acc vīdistis|video|v2p,perf , ā|ab|agent patre|pater|abl,decl3,agent meō|meus|adj,abl mihi|ego|dat,pers data|do|perf,pass,perfpass,nom est|sum|esse,perfpass , ubi|ubi| puer|puer|nom parvus|parvus|adj,nom prīmum|primum| in|in|adacc scholam|schola|acc,adacc ībam|eo|v1s,impf . »",
"But Grandfather, who had long been silent, slowly began to speak: \"The old lamp, which you saw broken, was given to me by my father, when as a small boy I was first going to school.\""
],
[
"« Pater|pater|nom,decl3 mihi|ego|dat,pers dīxit|dico|v3s,perf : ‹ Hāc|hic|abl,hic,ablmeans lucernā|lucerna|abl,ablmeans , fīlī|filius|voc , librōs|liber|accpl legēs|lego|v2s,fut et|et|conj sapiēns|sapiens|adj,nom,decl3 eris|sum|esse,fut,v2s . › Ob|ob|ob eam|is|acc,isea rem|res|acc,decl5 lucernam|lucerna|acc semper|semper| servāvī|servo|v1s,perf , et|et|conj multōs|multus|adj,accpl librōs|liber|accpl eius|is|gen,isea lūmine|lumen|abl,neut3,ablmeans lēgī|lego|v1s,perf . »",
"\"My father said to me: 'By this lamp, son, you will read books and you will be wise.' For that reason I always kept the lamp, and I read many books by its light.\""
],
[
"Gāius|gaius|nom , quem|qui|acc,rel iterum|iterum| pudēbat|pudet|pudet,impf , oculōs|oculus|accpl in|in|adacc terram|terra|acc,adacc dēmīsit|demitto|v3s,perf ; sed|sed|conj avus|avus|nom manum|manus|acc,decl4 eius|is|gen,isea cēpit|capio|v3s,perf et|et|conj dīxit|dico|v3s,perf : « Nōlī|nolo|imp,noli trīstis|tristis|adj,nom,decl3 esse|sum|inf , Gāī|gaius|voc ; nunc|nunc| haec|hic|nom,hic lucerna|lucerna|nom nova|novus|adj,nom tua|tuus|adj,nom erit|sum|esse,fut , nōn|non|conj mea|meus|adj,nom . »",
"Gaius, who was ashamed again, lowered his eyes to the ground; but Grandfather took his hand and said: \"Do not be sad, Gaius; now this new lamp will be yours, not mine.\""
],
[
"« Ego|ego|nom,pers enim|enim| senex|senex|nom,decl3 sum|sum|esse,v1s et|et|conj paucōs|paucus|adj,accpl librōs|liber|accpl lēctūrus|lego|futptc,nom sum|sum|esse,v1s ; tū|tu|nom,pers autem|autem| iuvenis|iuvenis|nom,decl3 es|sum|esse,v2s , et|et|conj multōs|multus|adj,accpl librōs|liber|accpl Graecōs|graecus|adj,accpl et|et|conj Latīnōs|latinus|adj,accpl hāc|hic|abl,hic,ablmeans lucernā|lucerna|abl,ablmeans lēctūrus|lego|futptc,nom es|sum|esse,v2s . »",
"\"For I am an old man and am going to read few books; but you are young, and you are going to read many Greek and Latin books by this lamp.\""
],
[
"Gāius|gaius|nom , gaudiō|gaudium|abl,ablmeans plēnus|plenus|adj,nom , lucernam|lucerna|acc accēpit|accipio|v3s,perf et|et|conj prōmīsit|promitto|v3s,perf sē|se|acc,pers,indst eam|is|acc,isea numquam|numquam| frāctūrum|frango|futptc,acc,indst esse|sum|inf,futinf,indst ; Mārcus|marcus|nom autem|autem| rīdēns|rideo|ptcpres,nom susurrāvit|susurro|v3s,perf : « Quisnam|quisnam|nom,quisnam hoc|hic|acc,hic crēdit|credo|v3s ? »",
"Gaius, full of joy, took the lamp and promised that he would never break it; but Marcus whispered with a smile: \"Who on earth believes that?\""
],
[
"Avus|avus|nom quoque|quoque| rīsit|rideo|v3s,perf , et|et|conj omnēs|omnis|adj,nompl,decl3 , lucernā|lucerna|abl novā|novus|adj,abl ārdente|ardeo|ptcpres,abl,ablabs , diū|diu| in|in|inabl ātriō|atrium|inabl sēdērunt|sedeo|v3p,perf et|et|conj fābulās|fabula|accpl avī|avus|gen audīvērunt|audio|v3p,perf , dōnec|donec| Claudia|claudia|nom in|in|inabl gremiō|gremium|inabl mātris|mater|gen,decl3 obdormīvit|obdormio|v3s,perf .",
"Grandfather laughed too, and while the new lamp burned, they all sat in the atrium for a long time and listened to Grandfather's stories, until Claudia fell asleep in her mother's lap."
]
],
comp:[["Quis lucernam novam ēmit?", ["Gāius", "Mārcus", "Claudia"], "g:price"], ["Ā quō avus lucernam veterem accēpit?", ["Ā patre suō.", "Ā figulō.", "Ā Titō."], "g:agent"], ["Quid avus Gāiō dīcit?", ["Lucernam novam Gāiī esse.", "Gāium pūnītum īrī.", "Lucernam vēndendam esse."], "g:futptc"], ["Quid Gāius prōmīsit?", ["Sē lucernam numquam frāctūrum esse.", "Sē multōs librōs Graecōs lēctūrum esse.", "Sē lucernam avō redditūrum esse."], "g:futinf"]],
form:[["Ego paucōs librōs ___ sum.", ["lēctūrus", "lēctus", "legēns"], "g:futptc", "I am going to read few books."], ["Prōmīsit sē eam numquam frāctūrum ___.", ["esse", "est", "erat"], "g:futinf", "He promised that he would never break it."], ["Lucerna ā patre meō mihi ___ est.", ["data", "datūra", "dans"], "g:ppp", "The lamp was given to me by my father."]],
prod:[["Quid Gāius prōmīsit? (frāctūrum)", [["fracturum"], ["esse"]], "Prōmīsit sē eam numquam frāctūrum esse.", "g:futinf", "What did Gaius promise?"], ["Quid tū hāc lucernā factūrus es? (lēctūrus)", [["lecturus"]], "Multōs librōs lēctūrus sum.", "g:futptc", "What are you going to do by this lamp?"]]});
M.rw.c24.parts.push({title:"Custōs portūs",svg:SVGy24,
sents:[
[
"Paucīs|paucus|adj,ablpl diēbus|dies|ablpl,decl5 postquam|postquam| familia|familia|nom Ostiam|ostia|acc,town redierat|redeo|v3s,plpf , Titus|titus|nom Gāium|gaius|acc sēcum|se|abl,pers ad|ad|adacc portum|portus|acc,decl4,adacc dūxit|duco|v3s,perf , quod|quod| custōdī|custos|dat,decl3 , quī|qui|nom,rel fūrem|fur|acc,decl3 comprehenderat|comprehendo|v3s,plpf , grātiās|gratia|accpl agere|ago|inf volēbat|volo|volo,v3s,impf .",
"A few days after the family had returned to Ostia, Titus took Gaius with him to the harbour, because he wanted to thank the watchman who had caught the thief."
],
[
"Custōs|custos|nom,decl3 , vir|vir|nom magnus|magnus|adj,nom et|et|conj fortis|fortis|adj,nom,decl3 , quī|qui|nom,rel tōtam|totus|adj,acc noctem|nox|acc,decl3 vigilāverat|vigilo|v3s,plpf , prope|prope| portam|porta|acc sedēbat|sedeo|v3s,impf et|et|conj pānem|panis|acc,decl3 edēbat|edo|v3s,impf ; ubi|ubi| Titum|titus|acc vīdit|video|v3s,perf , surrēxit|surgo|v3s,perf et|et|conj eum|is|acc,isea salūtāvit|saluto|v3s,perf .",
"The watchman, a big strong man who had kept watch all night, was sitting near the gate and eating bread; when he saw Titus, he stood up and greeted him."
],
[
"Titus|titus|nom : « Hic|hic|nom,hic est|sum|esse fīlius|filius|nom meus|meus|adj,nom Gāius|gaius|nom , quī|qui|nom,rel ā|ab|prepabl tē|tu|abl,pers,prepabl ipsō|ipse|abl rem|res|acc,decl5 tōtam|totus|adj,acc audīre|audio|inf vult|volo|v3s . »",
"Titus: \"This is my son Gaius, who wants to hear the whole story from you yourself.\""
],
[
"Custōs|custos|nom,decl3 , quem|qui|acc,rel nēmō|nemo|nom ante|ante| tantā|tantus|adj,abl cūrā|cura|abl,ablmanner audīverat|audio|v3s,plpf , laetus|laetus|adj,nom rem|res|acc,decl5 tōtam|totus|adj,acc iterum|iterum| nārrāvit|narro|v3s,perf , etsī|etsi| eam|is|acc,isea iam|iam| multīs|multus|adj,dat hominibus|homo|dat,decl3 nārrāverat|narro|v3s,plpf .",
"The watchman, whom no one had ever listened to with such care before, happily told the whole story again, although he had already told it to many people."
],
[
"« Nox|nox|nom,decl3 illa|ille|nom obscūrior|obscurus|adj,comp,nom,decl3 erat|sum|esse,impf quam|quam2| cēterae|ceteri|nompl ; lūna|luna|nom nūbibus|nubes|ablpl,decl3,ablmeans tēcta|tego|ppp,nom erat|sum|esse,impf , et|et|conj nēmō|nemo|nom in|in|inabl portū|portus|inabl ambulābat|ambulo|v3s,impf praeter|praeter| mē|ego|acc,pers . »",
"\"That night was darker than the others; the moon was covered by clouds, and no one was walking in the harbour except me.\""
],
[
"« Subitō|subito| sonum|sonus|acc audīvī|audio|v1s,perf : fūr|fur|nom,decl3 , quī|qui|nom,rel in|in|adacc nāvem|navis|acc,decl3,adacc ascenderat|ascendo|v3s,plpf , saccum|saccus|acc in|in|inabl umerō|umerus|inabl portābat|porto|v3s,impf ; sed|sed|conj saccus|saccus|nom eī|is|dat,isea gravior|gravis|adj,comp,nom,decl3 erat|sum|esse,impf plumbō|plumbum|abl,ablcomp , itaque|itaque| celeriter|celeriter| currere|curro|inf nōn|non|conj poterat|possum|poss,v3s,impf . »",
"\"Suddenly I heard a sound: the thief, who had climbed onto the ship, was carrying a sack on his shoulder; but the sack was heavier than lead for him, and so he could not run fast.\""
],
[
"Gāius|gaius|nom interrogāvit|interrogo|v3s,perf : « Nōnne|nonne| timēbās|timeo|v2s,impf ? Fūr|fur|nom,decl3 enim|enim| fortasse|fortasse| gladium|gladius|acc habēbat|habeo|v3s,impf ! » Custōs|custos|nom,decl3 rīsit|rideo|v3s,perf : « Timēbam|timeo|v1s,impf paulum|paulum| , sed|sed|conj officium|officium|nom meum|meus|adj,nom mihi|ego|dat,pers cārius|carus|adj,comp,nom,decl3 est|sum|esse vītā|vita|abl,ablcomp . »",
"Gaius asked: \"Weren't you afraid? The thief might have had a sword!\" The watchman laughed: \"I was a little afraid, but my duty is dearer to me than life.\""
],
[
"Tum|tum| Titus|titus|nom custōdī|custos|dat,decl3 amphoram|amphora|acc vīnī|vinum|gen Graecī|graecus|adj,gen dedit|do|v3s,perf , quam|qui|acc,rel ē|ex|prepabl nāve|navis|abl,decl3,prepabl sēcum|se|abl,pers attulerat|affero|v3s,plpf , et|et|conj custōs|custos|nom,decl3 , etsī|etsi| dōnum|donum|acc nōn|non|conj exspectāverat|exspecto|v3s,plpf , eam|is|acc,isea libenter|libenter| accēpit|accipio|v3s,perf .",
"Then Titus gave the watchman a jar of Greek wine, which he had brought with him from the ship, and the watchman, although he had not expected a present, gladly accepted it."
],
[
"Domum|domus|acc,domus rediēns|redeo|ptcpres,nom Gāius|gaius|nom patrī|pater|dat,decl3 dīxit|dico|v3s,perf : « Hodiē|hodie| didicī|disco|v1s,perf virum|vir|acc,indst honestum|honestus|adj,acc fortiōrem|fortis|adj,comp,acc,decl3,indst esse|sum|inf,indst omnibus|omnis|adj,ablpl,decl3,ablcomp fūribus|fur|ablpl,decl3,ablcomp ; crās|cras| dē|de|prepabl custōde|custos|abl,decl3,prepabl in|in|inabl tabulā|tabula|inabl meā|meus|adj,abl scrībam|scribo|v1s,fut . »",
"On the way home Gaius said to his father: \"Today I learned that an honest man is stronger than all thieves; tomorrow I shall write about the watchman on my tablet.\""
]
],
comp:[["Cūr Titus ad portum iit?", ["Custōdī quī fūrem comprehenderat grātiās agere volēbat.", "Nāvem novam ā mercātōre Graecō ēmptūrus erat.", "Fūrem quaerēbat, quī ex nāve fūgerat."], "g:plpf"], ["Quid custōs tōtam noctem fēcerat?", ["Vigilāverat.", "Dormīverat.", "Piscēs cēperat."], "g:plpf"], ["Cūr fūr celeriter currere nōn poterat?", ["Saccus eī gravior erat plumbō.", "Aeger erat et pedēs eī dolēbant.", "Nox obscūra erat et viam nōn vidēbat."], "g:ablcomp"], ["Quid custōdī cārius est vītā?", ["Officium suum.", "Pecūnia.", "Vīnum Graecum."], "g:ablcomp"]],
form:[["Saccus eī gravior erat ___.", ["plumbō", "plumbum", "plumbī"], "g:ablcomp", "The sack was heavier than lead for him."], ["Officium meum mihi cārius est ___.", ["vītā", "vīta", "vītam"], "g:ablcomp", "My duty is dearer to me than life."], ["___ dōnum nōn exspectāverat, eam libenter accēpit.", ["Etsī", "Quia", "Ubi"], "g:etsi", "Although he had not expected a present, he gladly accepted it."], ["Custōs, quī tōtam noctem ___, prope portam sedēbat.", ["vigilāverat", "vigilat", "vigilābit"], "g:plpf", "The watchman, who had kept watch all night, was sitting near the gate."]],
prod:[["Quid Gāius hodiē didicit? (fūribus)", [["fortiorem"], ["furibus"]], "Virum honestum fortiōrem esse omnibus fūribus.", "g:ablcomp", "What did Gaius learn today?"], ["Quid custōs fēcerat? (comprehendere)", [["comprehenderat"]], "Fūrem comprehenderat.", "g:plpf", "What had the watchman done?"]]});
M.rw.c31.parts.push({title:"Dāvus et mare",svg:SVGy31,
sents:[
[
"Paucīs|paucus|adj,ablpl diēbus|dies|ablpl,time,decl5 post|post| , Titus|titus|nom , quī|qui|nom,rel mox|mox| in|in|adacc Graeciam|graecia|acc,adacc nāvigātūrus|navigo|futptc,nom erat|sum|esse,impf , Dāvum|davus|acc ad|ad|adacc portum|portus|acc,decl4,adacc Ostiae|ostia|loc,town dūxit|duco|v3s,perf , ut|ut2|ut nāvem|navis|acc,decl3 in|in|inabl quā|qui|abl,rel,inabl nāvigātūrī|navigo|futptc,nompl erant|sum|esse,impf,v3p eī|is|dat,isea ostenderet|ostendo|v3s,subjimpf,ut .",
"A few days later Titus, who was soon going to sail to Greece, took Davus to the harbour of Ostia, to show him the ship in which they were going to sail."
],
[
"Dāvus|davus|nom , quī|qui|nom,rel numquam|numquam| anteā|antea| in|in|inabl nāve|navis|decl3,inabl labōrāverat|laboro|v3s,plpf , nāvem|navis|acc,decl3 magnam|magnus|adj,acc mīrātus|miror|dep,deptemp,perf,nom est|sum|esse , et|et|conj Titus|titus|nom eī|is|dat,isea multa|multus|adj,accpl explicāvit|explico|v3s,perf quae|qui|nompl,rel nautīs|nauta|dat,datag in|in|inabl itinere|iter|neut3,inabl facienda|facio|gerv,pass,nompl sunt|sum|esse .",
"Davus, who had never worked on a ship before, marvelled at the great ship, and Titus explained to him many things which sailors must do on a voyage."
],
[
"« Haec|hic|nom,hic vēla|velum|nompl tibi|tu|dat,pers,datag tollenda|tollo|gerv,pass,nompl sunt|sum|esse , sī|si| ventus|ventus|nom secundus|secundus|adj,nom est|sum|esse ; sī|si| autem|autem| tempestās|tempestas|nom,decl3 venit|venio|v3s , celeriter|celeriter| dēmittenda|demitto|gerv,pass,nompl sunt|sum|esse , priusquam|priusquam| nāvis|navis|nom,decl3 ā|ab|agent ventō|ventus|abl,agent frangitur|frango|pass3,v3s . »",
"\"You must raise these sails if the wind is favourable; but if a storm comes, they must be lowered quickly, before the ship is broken by the wind.\""
],
[
"« Quisquis|quisquis|nom,quisquis in|in|inabl nāve|navis|decl3,inabl labōrat|laboro|v3s , gubernātōrī|gubernator|dat,decl3 pārēre|pareo|inf dēbet|debeo|v3s ; nam|nam| in|in|inabl marī|mare|neut3,inabl nēmō|nemo|nom sōlus|solus|adj,nom vīvere|vivo|inf potest|possum|poss , et|et|conj omnibus|omnis|adj,dat,decl3,datag ūnā|una| labōrandum|laboro|gerv,pass,nom est|sum|esse . »",
"\"Whoever works on a ship must obey the helmsman; for at sea nobody can live alone, and everyone must work together.\""
],
[
"Dāvus|davus|nom , quī|qui|nom,rel mare|mare|nom,neut3 ōderat|odi|v3s,plpf,odi , quod|quod| ā|ab|agent pīrātīs|pirata|ablpl,agent per|per| mare|mare|acc,neut3 in|in|adacc servitūtem|servitus|acc,decl3,adacc ductus|duco|perf,pass,perfpass,nom erat|sum|esse,impf,plpf,perfpass , tamen|tamen| nihil|nihil|nom dīxit|dico|v3s,perf , nam|nam| dominō|dominus|dat novō|novus|adj,dat fīdus|fidus|adj,nom esse|sum|inf volēbat|volo|volo,v3s,impf .",
"Davus, who hated the sea because he had been taken across the sea into slavery by pirates, still said nothing, for he wanted to be loyal to his new master."
],
[
"Sed|sed|conj Titus|titus|nom , quī|qui|nom,rel vultum|vultus|acc,decl4 eius|is|gen,isea trīstem|tristis|adj,acc,decl3 vīdit|video|v3s,perf , rogāvit|rogo|v3s,perf : « Cūr|cur| trīstis|tristis|adj,nom,decl3 es|sum|esse,v2s , Dāve|davus|voc ? Quidquid|quisquis|acc,quisquis timēs|timeo|v2s , mihi|ego|dat,pers dīc|dico|imp ; nēmō|nemo|nom tē|tu|acc,pers rīdēbit|rideo|v3s,fut . »",
"But Titus, who saw his sad face, asked: \"Why are you sad, Davus? Whatever you fear, tell me; nobody will laugh at you.\""
],
[
"Dāvus|davus|nom : « Mare|mare|nom,neut3 ōdī|odi|v1s,perf,odi , domine|dominus|voc , quia|quia| mē|ego|acc,pers ā|ab|prepabl patriā|patria|abl,prepabl meā|meus|adj,abl abstulit|aufero|v3s,perf ; sed|sed|conj tē|tu|acc,pers nōn|non|conj ōdī|odi|v1s,perf,odi , et|et|conj tēcum|tu|abl,pers libenter|libenter| in|in|adacc Graeciam|graecia|acc,adacc nāvigābō|navigo|v1s,fut . »",
"Davus: \"I hate the sea, master, because it took me away from my homeland; but I do not hate you, and I will gladly sail with you to Greece.\""
],
[
"Titus|titus|nom , verbīs|verbum|ablpl,ablmeans eius|is|gen,isea mōtus|moveo|perf,pass,perfpass,nom , manum|manus|acc,decl4 Dāvī|davus|gen cēpit|capio|v3s,perf et|et|conj dīxit|dico|v3s,perf : « Bene|bene| dīcis|dico|v2s ; sed|sed|conj priusquam|priusquam| nāvigāmus|navigo|v1p , tibi|tu|dat,pers,datag natandum|nato|gerv,pass,nom est|sum|esse , nam|nam| quisquis|quisquis|nom,quisquis in|in|inabl nāve|navis|decl3,inabl est|sum|esse , natāre|nato|inf scīre|scio|inf dēbet|debeo|v3s . » Itaque|itaque| cotīdiē|cotidie| Dāvus|davus|nom cum|cum|prepabl Gāiō|gaius|abl,prepabl in|in|inabl flūmine|flumen|neut3,inabl natāre|nato|inf discēbat|disco|v3s,impf .",
"Titus, moved by his words, took Davus' hand and said: \"You speak well; but before we sail, you must learn to swim, for whoever is on a ship ought to know how to swim.\" So every day Davus learned to swim in the river with Gaius."
]
],
comp:[["Cūr Titus Dāvum ad portum dūxit?", ["Ut nāvem eī ostenderet.", "Ut eum vēnderet.", "Ut piscēs emeret."], "g:ut"], ["Quid nautīs faciendum est, sī tempestās venit?", ["Vēla celeriter dēmittenda sunt.", "Vēla celeriter tollenda sunt.", "Nāvis statim relinquenda est."], "g:gerv"], ["Cūr Dāvus mare ōderat?", ["Ā pīrātīs per mare in servitūtem ductus erat.", "Natāre nōn poterat et aquam timēbat.", "Hermippus eum ōlim in mare iēcerat."], "g:odi"], ["Quid Dāvō faciendum est, priusquam nāvigant?", ["Natandum est.", "Arandum est.", "Fugiendum est."], "g:datag"]],
form:[["Haec vēla tibi ___ sunt.", ["tollenda", "tollendum", "tollere"], "g:gerv", "These sails must be raised by you."], ["___ in nāve labōrat, gubernātōrī pārēre dēbet.", ["Quisquis", "Quidquid", "Quem"], "g:quisquis", "Whoever works on a ship must obey the helmsman."], ["Mare ___, domine.", ["ōdī", "ōdit", "ōderat"], "g:odi", "I hate the sea, master."], ["Priusquam nāvigāmus, ___ natandum est.", ["tibi", "tū", "tē"], "g:datag", "Before we sail, you must swim."]],
prod:[["Quid Dāvō faciendum est? (natandum)", [["natandum"]], "Dāvō natandum est.", "g:datag", "What must Davus do?"], ["Quid Dāvus dē marī dīcit? (ōdī)", [["odi"]], "Mare ōdī.", "g:odi", "What does Davus say about the sea?"]]});
})();
