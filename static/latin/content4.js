/* Latina Viva: chapter XVIII (Litterae), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG18a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At school the teacher points at a board with the letters A to Z, vowels in red; pupils write on wax tablets with iron styluses">${sky('l18','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="40" y="40" width="430" height="150" fill="#3d4a3a" stroke="#6e4127" stroke-width="8"/>
${'ABCDEFGHIKLMNOPQRSTVXYZ'.split('').map((l,i)=>`<text x="${62+(i%12)*34}" y="${92+Math.floor(i/12)*56}" font-family="Georgia,serif" font-size="30" fill="${'AEIOVY'.includes(l)?'#ff8a7a':'#f4f1e8'}">${l}</text>`).join('')}
${fig(530,110,1,'#8a6a4a','#c98f68','#9a9a9a')}<path d="M510 150 L470 120" stroke="#c98f68" stroke-width="6"/>
${[600,680,750].map((x,i)=>`${fig(x,180,.62,['#c0392b','#7d8c5a','#3d7fbf'][i],'#e0b48e','#3b2a20')}<rect x="${x-20}" y="232" width="40" height="28" fill="#c9a46d" stroke="#8c5a36"/><rect x="${x-16}" y="236" width="32" height="20" fill="#d8b66a"/><path d="M${x+6} 226 l14 -14" stroke="#555" stroke-width="3"/>`).join('')}</svg>`;
const SVG18b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At home Claudia writes a letter on papyrus with a reed pen while Gaius watches; Titus presses his ring into a blob of red wax on the folded letter; Ferox waits by the door">${sky('l18b','#f3dcc4','#fbefe2')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="150" y="200" width="420" height="16" fill="#8c5a36"/><rect x="170" y="216" width="12" height="70" fill="#6e4127"/><rect x="540" y="216" width="12" height="70" fill="#6e4127"/>
<rect x="260" y="182" width="110" height="20" fill="#efe0b8" stroke="#c9b48a"/><path d="M272 188 h80 M272 194 h70" stroke="#5a3d1e"/><path d="M350 178 l26 -26" stroke="#8a6a3a" stroke-width="3"/><rect x="440" y="186" width="60" height="14" fill="#efe0b8"/><circle cx="470" cy="193" r="7" fill="#b3261e"/>
${fig(300,110,.82,'#c0392b','#e0b48e','#3b2a20')}${fig(200,120,.78,'#7d8c5a','#e0b48e','#3b2a20')}${fig(490,90,.95,'#8a6a4a','#c98f68','#2b2018')}<path d="M478 150 L470 186" stroke="#c98f68" stroke-width="7"/>${dog(690,300,.7)}</svg>`;

Object.assign(M.gr,{
adv:['Adverbs from adjectives','rēctus → rēctē, piger → pigrē, celer → celeriter, facilis → facile.',2],
idem:['īdem, eadem, idem','"the same": is + -dem (eundem, eandem, eōsdem…).',2],
numadv:['Numeral adverbs','semel, bis, ter, quater, quīnquiēs, deciēs: once, twice… quotiēs? totiēs.',2]});
M.ln=Object.assign(M.ln||{},{adv:'Adverbium',idem:'Prōnōmen īdem',numadv:'Adverbia numerālia'});

Object.assign(M.lex,{
ut:['ut','sīcut: eōdem modō','as, like'],
meridies:['merīdiēs, -ēī m.','hōra sexta, sōl altissimus','midday, noon'],
domus:['domus, -ūs f.','vīlla aut casa ubi familia habitat','house, home'],
doceo:['docēre','discipulīs dīcere quid discere dēbent','to teach'],
latinus:['Latīnus, -a, -um','Rōmānōrum (lingua)','Latin'],
vocalis:['vōcālis, -is f.','littera quae sōla sonat: A, E, I, O, V','vowel'],
consonans:['cōnsonāns, -antis f.','littera quae cum vōcālī sonat: B, C, D…','consonant'],
verbum:['verbum, -ī n.','vōx quae rem significat','word'],
efficio:['efficere','facere','to make, bring about'],
coniungo:['coniungere','iungere, ūnum facere ex duōbus','to join together'],
sic:['sīc','hōc modō','thus, so'],
sententia:['sententia, -ae f.','verba coniuncta quae rem dīcunt','sentence, opinion'],
significo:['significāre','dīcere quid est','to mean'],
ceratus:['cērātus, -a, -um','cērā tēctus','waxed'],
cera:['cēra, -ae f.','mollis est; ex eā apēs cellās faciunt','wax'],
mollis:['mollis, -e','nōn dūrus','soft'],
durus:['dūrus, -a, -um','nōn mollis','hard'],
ferrum:['ferrum, -ī n.','ex eō gladiī et stilī fīunt','iron'],
stilus:['stilus, -ī m.','eō in cērā scrībimus','stylus'],
acutus:['acūtus, -a, -um','quī pungit','sharp, pointed'],
planus:['plānus, -a, -um','sine monte, aequus','flat, plain'],
mendum:['mendum, -ī n.','quod prāvē scrībitur','mistake'],
deleo:['dēlēre','tollere quod scrīptum est','to wipe out, delete'],
dicto:['dictāre','dīcere ut alius scrībat','to dictate'],
apis:['apis, -is f.','bēstiola quae mel facit','bee'],
flos:['flōs, flōris m.','rosa et līlium flōrēs sunt','flower'],
celeriter:['celeriter','celerī modō, nōn lentē','quickly'],
recte:['rēctē','sine mendō','correctly'],
lente:['lentē','nōn celeriter','slowly'],
prave:['prāvē','nōn rēctē','wrongly'],
lego:['legere','litterās vidēre et intellegere','to read'],
desum:['deesse','abesse, nōn adesse','to be missing'],
addo:['addere','ad aliud pōnere','to add'],
corrigo:['corrigere','rēctum facere','to correct'],
supersum:['superesse','relinquī','to be left over'],
facile:['facile','sine labōre','easily'],
domi:['domī','in casā suā','at home'],
charta:['charta, -ae f.','in eā calamō scrībimus','paper (papyrus sheet)'],
calamus:['calamus, -ī m.','eō in chartā scrībimus','reed pen'],
papyrus:['papȳrus, -ī f.','herba Aegyptia ex quā charta fit','papyrus'],
comparo:['comparāre','duās rēs inter sē cōnspicere','to compare'],
diligenter:['dīligenter','cum cūrā','carefully'],
intellego:['intellegere','scīre quid significat','to understand'],
epistula:['epistula, -ae f.','litterae quās ad absentem mittimus','letter'],
salus:['salūs, -ūtis f.','salūtem dīcere: salvē dīcere','safety, health; greeting (salūtem dīcere)'],
idem:['īdem, eadem, idem','nōn alius','the same'],
semel:['semel','ūnā vice','once'],
bis:['bis','duābus vicibus','twice'],
ter:['ter','tribus vicibus','three times'],
decies:['deciēs','decem vicibus','ten times'],
quotiens:['quotiēs','quot vicibus?','how often'],
totiens:['totiēs','tot vicibus','so often'],
cotidie:['cotīdiē','omnī diē','every day'],
valeo:['valēre','sānus esse; valē!','to be well; goodbye'],
talis:['tālis, -e','huius modī','such'],
qualis:['quālis, -e','cuius modī?','what sort of'],
vanus:['vānus, -a, -um','sine rē, inānis','empty, idle'],
impiger:['impiger, -gra, -grum','nōn piger','diligent'],
signo:['signāre','signum imprimere','to seal'],
signum:['signum, -ī n.','nota quae rem significat','sign, seal'],
imprimo:['imprimere','premere in rem mollem','to press in'],
vester:['vester, -tra, -trum','vōbīs est','your (pl.)'],
postremo:['postrēmō','ad fīnem','finally'],
animadverto:['animadvertere','vidēre et intellegere','to notice'],
ita:['ita','sīc','so, thus'],
iungo:['iungere','coniungere','to join']});

M.ch.push({id:'c18',title:'Litterae',svg:SVG18a,sents:[['Litterae|littera|nompl .','Letters.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c18:{parts:[{title:'Tabula et stilus',svg:SVG18a,
sents:[
['Hodiē|hodie| magister|magister|nom in|in|inabl lūdō|ludus|inabl discipulōs|discipulus|accpl litterās|littera|accpl docet|doceo|v3s .','Today the teacher is teaching the pupils their letters in the school.'],
['In|in|inabl tabulā|tabula|inabl magnā|magnus|adj omnēs|omnis|adj,accpl,decl3 litterās|littera|accpl Latīnās|latinus|adj,accpl scrībit|scribo|v3s , ab|ab|prepabl A ad|ad|adacc Z .','On a big board he writes all the Latin letters, from A to Z.'],
['« Litterae|littera|nompl A , E , I , O , V vōcālēs|vocalis|nompl,decl3 sunt|sum|esse ; cēterae|ceteri|adj,nompl , ut|ut| B , C , D , cōnsonantēs|consonans|nompl,decl3 sunt|sum|esse . »','"The letters A, E, I, O, V are vowels; the others, like B, C, D, are consonants."'],
['« Sine|sine|prepabl vōcālī|vocalis|abl,prepabl,decl3 nūllum|nullus|adj verbum|verbum|nom efficī|efficio|inf potest|possum|poss . »','"Without a vowel no word can be made."'],
['« Vōcālēs|vocalis|accpl,decl3 et|et|conj cōnsonantēs|consonans|accpl,decl3 coniungimus|coniungo|v1p , et|et|conj sīc|sic| verba|verbum|accpl facimus|facio|v1p . »','"We join vowels and consonants, and so we make words."'],
['« Verba|verbum|nompl coniuncta|coniungo|adj,nompl sententiam|sententia|acc efficiunt|efficio|v3p ; sententia|sententia|nom rem|res|acc,decl5 significat|significo|v3s . »','"Words joined together make a sentence; a sentence means something."'],
['Discipulī|discipulus|nompl nōn|non|conj in|in|inabl chartā|charta|inabl scrībunt|scribo|v3p , sed|sed|conj in|in|inabl tabulīs|tabula|ablpl,inabl cērātīs|ceratus|adj,ablpl .','The pupils do not write on paper, but on waxed tablets.'],
['Cēra|cera|nom mollis|mollis|adj,decl3 est|sum|esse ; stilus|stilus|nom autem|autem| dūrus|durus|adj est|sum|esse , nam|nam| ex|ex|prepabl ferrō|ferrum|abl,prepabl est|sum|esse .','The wax is soft; but the stylus is hard, for it is made of iron.'],
['Stilus|stilus|nom ab|ab|prepabl ūnā|unus|num parte|pars|abl,prepabl,decl3 acūtus|acutus|adj est|sum|esse , ab|ab|prepabl alterā|alter|abl,uter parte|pars|abl,prepabl,decl3 plānus|planus|adj .','The stylus is pointed at one end and flat at the other.'],
['« Parte|pars|abl,ablmeans,decl3 acūtā|acutus|adj,abl litterās|littera|accpl in|in|inabl cērā|cera|inabl scrībitis|scribo|v2p , parte|pars|abl,ablmeans,decl3 plānā|planus|adj,abl menda|mendum|accpl dēlētis|deleo|v2p , » inquit|inquit|v3s magister|magister|nom .','"With the pointed end you write letters in the wax, with the flat end you wipe out mistakes," says the teacher.'],
['Tum|tum| magister|magister|nom sententiam|sententia|acc dictat|dicto|v3s , et|et|conj discipulī|discipulus|nompl eam|is|acc,isea in|in|inabl tabulīs|tabula|ablpl,inabl scrībunt|scribo|v3p : « Apis|apis|nom,decl3 in|in|inabl flōre|flos|inabl,decl3 sedet|sedeo|v3s . »','Then the teacher dictates a sentence, and the pupils write it on their tablets: "The bee sits on the flower."'],
['Claudia|claudia|nom celeriter|celeriter|adv et|et|conj rēctē|recte|adv scrībit|scribo|v3s : nūllum|nullus|adj mendum|mendum|nom in|in|inabl tabulā|tabula|inabl eius|is|gen,isea est|sum|esse .','Claudia writes quickly and correctly: there is no mistake on her tablet.'],
['Gāius|gaius|nom autem|autem| lentē|lente|adv et|et|conj prāvē|prave|adv scrībit|scribo|v3s ; in|in|inabl tabulā|tabula|inabl eius|is|gen,isea duo|duo|num menda|mendum|nompl sunt|sum|esse .','But Gaius writes slowly and badly; there are two mistakes on his tablet.'],
['Magister|magister|nom tabulam|tabula|acc Gāiī|gaius|gen legit|lego|v3s : « Quid|quis|quis est|sum|esse ‹ flre › ? Quid|quis|quis significat|significo|v3s hoc|hic|nom,hic verbum|verbum|nom ? Littera|littera|nom O deest|desum|v3s ! »','The teacher reads Gaius\'s tablet: "What is \'flre\'? What does this word mean? The letter O is missing!"'],
['Gāius|gaius|nom stilum|stilus|acc vertit|verto|v3s , et|et|conj parte|pars|abl,ablmeans,decl3 plānā|planus|adj,abl verbum|verbum|acc dēlet|deleo|v3s ; deinde|deinde| rēctē|recte|adv scrībit|scribo|v3s et|et|conj litteram|littera|acc quae|qui|nom,rel deest|desum|v3s addit|addo|v3s .','Gaius turns his stylus and wipes out the word with the flat end; then he writes it correctly and adds the missing letter.'],
['« Etiam|etiam| hīc|hic| mendum|mendum|acc videō|video|v1s , » inquit|inquit|v3s magister|magister|nom ; « nōn|non|conj ‹ abis › , sed|sed|conj ‹ apis › scrībitur|scribo|pass3 . »','"I see a mistake here too," says the teacher; "it is written not \'abis\' but \'apis\'."'],
['Gāius|gaius|nom hoc|hic|acc,hic quoque|quoque| mendum|mendum|acc corrigit|corrigo|v3s ; nunc|nunc| nūllum|nullus|adj mendum|mendum|nom superest|supersum|v3s .','Gaius corrects this mistake too; now no mistake is left.'],
['Magister|magister|nom : « Bene|bene| , Gāī|gaius|voc ! Nunc|nunc| rēctē|recte|adv scrībis|scribo|v2s . Sed|sed|conj cūr|cur| tam|tam| lentē|lente|adv ? »','The teacher: "Good, Gaius! Now you write correctly. But why so slowly?"'],
['« Quia|quia| stilus|stilus|nom meus|meus|adj nōn|non|conj acūtus|acutus|adj est|sum|esse , » respondet|respondeo|v3s Gāius|gaius|nom . Magister|magister|nom rīdet|rideo|v3s : « Nōn|non|conj stilus|stilus|nom , sed|sed|conj discipulus|discipulus|nom piger|piger|adj est|sum|esse ! »','"Because my stylus is not sharp," Gaius answers. The teacher laughs: "It\'s not the stylus but the pupil that is lazy!"'],
['Domī|domi| pater|pater|nom,decl3 chartam|charta|acc et|et|conj calamum|calamus|acc habet|habeo|v3s , nōn|non|conj tabulam|tabula|acc et|et|conj stilum|stilus|acc .','At home Father has paper and a reed pen, not a tablet and stylus.'],
['Charta|charta|nom ex|ex|prepabl papȳrō|papyrus|abl,prepabl fit|fio|v3s ; papȳrus|papyrus|nom in|in|inabl Aegyptō|aegyptus|inabl crēscit|cresco|v3s .','Paper is made from papyrus; papyrus grows in Egypt.'],
['Claudia|claudia|nom cēram|cera|acc et|et|conj chartam|charta|acc comparat|comparo|v3s : « In|in|inabl cērā|cera|inabl litterae|littera|nompl facile|facile|adv dēlentur|deleo|pass3 , in|in|inabl chartā|charta|inabl nōn|non|conj dēlentur|deleo|pass3 . »','Claudia compares wax and paper: "On wax letters are easily wiped out; on paper they are not wiped out."'],
['« Itaque|itaque| in|in|inabl chartā|charta|inabl dīligenter|diligenter|adv scrībere|scribo|inf oportet|oportet| : mendum|mendum|nom in|in|inabl chartā|charta|inabl manet|maneo|v3s ! »','"So one must write carefully on paper: a mistake on paper stays!"'],
['Gāius|gaius|nom : « Ergō|ergo| ego|ego|nom,pers cēram|cera|acc amō|amo|v1s , nōn|non|conj chartam|charta|acc ! In|in|inabl cērā|cera|inabl menda|mendum|nompl mea|meus|adj,nompl nēmō|nemo| videt|video|v3s . »','Gaius: "Then I love wax, not paper! On wax nobody sees my mistakes."']],
comp:[
['Quae litterae vōcālēs sunt?',['A, E, I, O, V.','B, C, D.','Omnēs litterae.'],'v:vocalis'],
['Quid sine vōcālī efficī nōn potest?',['Verbum.','Stilus.','Tabula.'],'v:vocalis v:efficio'],
['Quid facit pars plāna stilī?',['Menda dēlet.','Litterās scrībit.','Cēram frangit.'],'v:planus v:deleo'],
['Quōmodo Claudia scrībit?',['Celeriter et rēctē.','Lentē et prāvē.','Nōn scrībit.'],'g:adv'],
['Quae littera in verbō "flre" deest?',['O.','A.','R.'],'v:desum'],
['Cūr in chartā dīligenter scrībere oportet?',['Mendum in chartā manet.','Charta mollis est.','Stilus acūtus est.'],'v:charta g:adv']],
form:[
['Claudia ___ et rēctē scrībit.',['celeriter','celer','celerem'],'g:adv','Claudia writes quickly and correctly.'],
['Gāius lentē et ___ scrībit.',['prāvē','prāvus','prāvum'],'g:adv','Gaius writes slowly and badly.'],
['In cērā litterae ___ dēlentur.',['facile','facilis','facilem'],'g:adv','On wax letters are easily wiped out.'],
['Vōcālēs et cōnsonantēs ___.',['coniungimus','coniungit','coniungunt'],'g:v1p','We join vowels and consonants.'],
['Nunc nūllum mendum ___.',['superest','supersunt','superesse'],'v:supersum','Now no mistake is left.']],
prod:[
['Quōmodo Gāius scrībit?',[['lente'],['prave']],'Gāius lentē et prāvē scrībit.','g:adv','How does Gaius write?'],
['Ex quā rē charta fit?',[['papyro']],'Charta ex papȳrō fit.','v:papyrus','What is paper made from?'],
['Quid stilus est, dūrus an mollis?',[['durus']],'Stilus dūrus est, nam ex ferrō est.','v:durus','Is a stylus hard or soft?']]},

{title:'Epistula ad avum',svg:SVG18b,
sents:[
['Avus|avus|nom Pūblius|publius|nom nunc|nunc| Rōmae|roma|loc est|sum|esse apud|apud| amīcum|amicus|acc suum|suus|adj,acc,suus .','Grandfather Publius is now in Rome, staying with a friend of his.'],
['Pater|pater|nom,decl3 : « Līberī|liberi|voc , epistulam|epistula|acc ad|ad|adacc avum|avus|acc,adacc scrībite|scribo|impl ! Nauta|nauta|nom amīcus|amicus|nom meus|meus|adj hodiē|hodie| Rōmam|roma|acc,town nāvigat|navigo|v3s et|et|conj epistulam|epistula|acc vehere|veho|inf potest|possum|poss . »','Father: "Children, write a letter to Grandfather! A sailor friend of mine is sailing to Rome today and can carry a letter."'],
['Claudia|claudia|nom chartam|charta|acc et|et|conj calamum|calamus|acc sūmit|sumo|v3s ; Gāius|gaius|nom prope|prope| eam|is|acc,isea sedet|sedeo|v3s .','Claudia takes paper and a reed pen; Gaius sits near her.'],
['Claudia|claudia|nom scrībit|scribo|v3s : « Claudia|claudia|nom et|et|conj Gāius|gaius|nom Pūbliō|publius|dat avō|avus|dat salūtem|salus|acc,decl3 dīcunt|dico|v3p . »','Claudia writes: "Claudia and Gaius send greetings to Grandfather Publius."'],
['Gāius|gaius|nom : « Ego|ego|nom,pers quoque|quoque| scrībere|scribo|inf volō|volo|v1s ! » Claudia|claudia|nom eī|is|dat,isea calamum|calamus|acc dat|do|v3s .','Gaius: "I want to write too!" Claudia gives him the pen.'],
['Gāius|gaius|nom eadem|idem|accpl,idem verba|verbum|accpl scrībit|scribo|v3s : « Claudia|claudia|nom et|et|conj Gāius|gaius|nom Pūbliō|publius|dat avō|avus|dat salūtem|salus|acc,decl3 dīcunt|dico|v3p . »','Gaius writes the same words: "Claudia and Gaius send greetings to Grandfather Publius."'],
['Claudia|claudia|nom : « Cūr|cur| eandem|idem|acc,idem sententiam|sententia|acc scrībis|scribo|v2s ? Eandem|idem|acc,idem salūtem|salus|acc,decl3 bis|bis|numadv dīcere|dico|inf nōn|non|conj oportet|oportet| : semel|semel|numadv satis|satis| est|sum|esse ! »','Claudia: "Why are you writing the same sentence? You shouldn\'t give the same greeting twice: once is enough!"'],
['« Nunc|nunc| dē|de|prepabl rēbus|res|ablpl,prepabl,decl5 novīs|novus|adj,ablpl scrībe|scribo|imp . » Gāius|gaius|nom cōgitat|cogito|v3s , deinde|deinde| scrībit|scribo|v3s :','"Now write about the news." Gaius thinks, then writes:'],
['« Ferōx|ferox|nom valet|valeo|v3s . Cotīdiē|cotidie| ter|ter|numadv ad|ad|adacc portum|portus|acc,adacc,decl4 currit|curro|v3s : māne|mane| , merīdiē|meridies|abl,time,decl5 , vesperī|vesperi| . »','"Ferox is well. Every day he runs to the harbour three times: in the morning, at midday, in the evening."'],
['« Pater|pater|nom,decl3 quoque|quoque| valet|valeo|v3s . Cotīdiē|cotidie| semel|semel|numadv nāvigat|navigo|v3s et|et|conj multōs|multus|adj,accpl piscēs|piscis|accpl,decl3 capit|capio|v3s . »','"Father is well too. Every day he sails once and catches many fish."'],
['« Māter|mater|nom,decl3 eadem|idem|accpl,idem verba|verbum|accpl deciēs|decies|numadv in|in|inabl diē|dies|inabl,decl5 dīcit|dico|v3s : ‹ Gāī|gaius|voc , lavā|lavo|imp manūs|manus|accpl,decl4 ! › »','"Mother says the same words ten times a day: \'Gaius, wash your hands!\'"'],
['Claudia|claudia|nom rīdet|rideo|v3s : « Num|num2| tālia|talis|adj,accpl avō|avus|dat scrībere|scribo|inf oportet|oportet| ? » Gāius|gaius|nom : « Quālia|qualis|adj,accpl ? » Claudia|claudia|nom : « Tam|tam| vāna|vanus|adj,accpl ! »','Claudia laughs: "Surely you shouldn\'t write such things to Grandfather?" Gaius: "What sort of things?" Claudia: "Such idle things!"'],
['Gāius|gaius|nom : « Errās|erro|v2s ! Avus|avus|nom Ferōcem|ferox|acc amat|amo|v3s ; totiēs|totiens|numadv dē|de|prepabl Ferōce|ferox|abl,prepabl rogat|rogo|v3s quotiēs|quotiens|numadv dē|de|prepabl nōbīs|nos|abl,prepabl,pers ! »','Gaius: "You\'re wrong! Grandfather loves Ferox; he asks about Ferox as often as he asks about us!"'],
['Claudia|claudia|nom epistulam|epistula|acc legit|lego|v3s et|et|conj mendum|mendum|acc animadvertit|animadverto|v3s : « Gāī|gaius|voc , hīc|hic| ‹ pater › bis|bis|numadv scrībis|scribo|v2s : ‹ Pater pater quoque valet › ! »','Claudia reads the letter and notices a mistake: "Gaius, here you write \'father\' twice: \'Father father is well too\'!"'],
['Gāius|gaius|nom : « Dēlē|deleo|imp mendum|mendum|acc , Claudia|claudia|voc ! » Claudia|claudia|nom : « Nōn|non|conj possum|possum|poss,v1s : in|in|inabl chartā|charta|inabl mendum|mendum|nom dēlērī|deleo|inf nōn|non|conj potest|possum|poss ! »','Gaius: "Wipe out the mistake, Claudia!" Claudia: "I can\'t: on paper a mistake can\'t be wiped out!"'],
['Itaque|itaque| Claudia|claudia|nom , quae|qui|nom,rel impigra|impiger|adj est|sum|esse , eandem|idem|acc,idem epistulam|epistula|acc in|in|inabl aliā|alius|adj,abl chartā|charta|inabl iterum|iterum| scrībit|scribo|v3s , sine|sine|prepabl mendō|mendum|abl,prepabl .','So Claudia, who is hard-working, writes the same letter again on another sheet, without a mistake.'],
['Postrēmō|postremo| scrībit|scribo|v3s : « Valē|valeo|imp ! » Tum|tum| pater|pater|nom,decl3 : « Nunc|nunc| epistulam|epistula|acc signāte|signo|impl ! »','Finally she writes: "Farewell!" Then Father says: "Now seal the letter!"'],
['Claudia|claudia|nom cēram|cera|acc mollem|mollis|adj,acc,decl3 in|in| epistulam|epistula|acc pōnit|pono|v3s ; pater|pater|nom,decl3 ānulum|anulus|acc suum|suus|adj,acc,suus in|in| cēram|cera|acc imprimit|imprimo|v3s .','Claudia puts soft wax on the letter; Father presses his ring into the wax.'],
['Sīc|sic| signum|signum|nom ānulī|anulus|gen in|in|inabl cērā|cera|inabl manet|maneo|v3s . « Quid|quis|quis significat|significo|v3s hoc|hic|nom,hic signum|signum|nom ? » rogat|rogo|v3s Gāius|gaius|nom .','So the mark of the ring stays in the wax. "What does this seal mean?" asks Gaius.'],
['Pater|pater|nom,decl3 : « Signum|signum|nom significat|significo|v3s epistulam|epistula|acc,indst ā|ab|prepabl nōbīs|nos|abl,prepabl,pers venīre|venio|inf,indst . Avus|avus|nom signum|signum|acc videt|video|v3s et|et|conj scit|scio|v3s epistulam|epistula|acc,indst nostram|noster|adj,acc,indst esse|sum|inf,indst . »','Father: "The seal means that the letter comes from us. Grandfather sees the seal and knows that the letter is ours."'],
['Tum|tum| Gāius|gaius|nom epistulam|epistula|acc ad|ad|adacc portum|portus|acc,adacc,decl4 portat|porto|v3s ; Ferōx|ferox|nom eum|is|acc,isea , ut|ut| semper|semper| , sequitur|sequor|dep .','Then Gaius carries the letter to the harbour; Ferox, as always, follows him.'],
['Nauta|nauta|nom epistulam|epistula|acc accipit|accipio|v3s : « Hodiē|hodie| Rōmam|roma|acc,town nāvigō|navigo|v1s ; mox|mox| avus|avus|nom vester|vester|adj eam|is|acc,isea legere|lego|inf potest|possum|poss . »','The sailor takes the letter: "I sail to Rome today; soon your grandfather can read it."'],
['Gāius|gaius|nom laetus|laetus|adj domum|domus|acc currit|curro|v3s , et|et|conj Ferōx|ferox|nom cum|cum|prepabl eō|is|abl,prepabl,isea : idem|idem|acc,idem iter|iter|acc,neut3 hodiē|hodie| iam|iam| ter|ter|numadv faciunt|facio|v3p !','Gaius runs home happy, and Ferox with him: they have already made the same trip three times today!']],
comp:[
['Ubi est avus Pūblius?',['Rōmae.','Ostiae.','In Aegyptō.'],'g:loc'],
['Quid Gāius prīmum scrībit?',['Eandem sententiam quam Claudia.','Nōmen suum et nōmen Ferōcis.','Epistulam ad patrem, quī abest.'],'g:idem'],
['Quotiēs Ferōx cotīdiē ad portum currit?',['Ter.','Semel.','Deciēs.'],'g:numadv'],
['Quotiēs māter eadem verba dīcit?',['Deciēs in diē.','Bis in diē.','Numquam.'],'g:numadv g:idem'],
['Cūr Claudia epistulam iterum scrībit?',['In chartā mendum dēlērī nōn potest.','Gāius epistulam in viā āmittit.','Ferōx chartam in ōre capit.'],'v:charta v:deleo'],
['Quid signum in cērā significat?',['Epistulam ā familiā venīre.','Epistulam vānam esse.','Nautam epistulam legere.'],'v:signum v:significo']],
form:[
['Cūr ___ sententiam scrībis?',['eandem','eadem','eundem'],'g:idem','Why are you writing the same sentence?'],
['Gāius ___ verba scrībit.',['eadem','eandem','īdem'],'g:idem','Gaius writes the same words.'],
['Ferōx cotīdiē ___ ad portum currit.',['ter','tertius','trēs'],'g:numadv','Ferox runs to the harbour three times a day.'],
['Pater cotīdiē ___ nāvigat.',['semel','ūnus','prīmus'],'g:numadv','Father sails once every day.'],
['Pater ānulum in cēram ___.',['imprimit','imprimunt','imprimere'],'v:imprimo','Father presses his ring into the wax.']],
prod:[
['Quotiēs pater cotīdiē nāvigat?',[['semel']],'Pater cotīdiē semel nāvigat.','g:numadv','How many times a day does Father sail?'],
['Scrībitne Gāius aliam sententiam an eandem?',[['eandem']],'Gāius eandem sententiam scrībit.','g:idem','Does Gaius write a different sentence or the same one?'],
['Quid Claudia postrēmō scrībit?',[['vale']],'Postrēmō Claudia "Valē!" scrībit.','v:valeo v:postremo','What does Claudia write at the end?']]}]}
});

Object.assign(M.cards,{
ad:{t:'Adverbs; īdem; once, twice',h:`<p>An <b>adverbium</b> tells how something is done. From adjectives of the 1st and 2nd declension add <b>-ē</b>; from the 3rd add <b>-iter</b> (sometimes <b>-e</b>):</p>
<table class="par lat"><tr><th>adjective</th><th>adverb</th></tr><tr><td>rēctus</td><td>rēct<b>ē</b></td></tr><tr><td>prāvus</td><td>prāv<b>ē</b></td></tr><tr><td>lentus</td><td>lent<b>ē</b></td></tr><tr><td>celer</td><td>celer<b>iter</b></td></tr><tr><td>facilis</td><td>facil<b>e</b></td></tr><tr><td>bonus · malus</td><td>bene · male</td></tr></table>
<p><b class="lat">īdem, eadem, idem</b> "the same" is <span class="lat">is, ea, id</span> + <b>-dem</b>: <span class="lat">eundem, eandem, idem; eōsdem, eāsdem, eadem</span>. (<span class="lat">is-dem</span> becomes <span class="lat">īdem</span>; <span class="lat">eum-dem</span> becomes <span class="lat">eundem</span>.)</p>
<p><b>How many times:</b> <span class="lat">semel, bis, ter, quater, quīnquiēs … deciēs</span>. <span class="lat">Quotiēs?</span> how often? <span class="lat">totiēs … quotiēs</span>, as often … as.</p>`}});
Object.assign(M.ck,{adv:'ad',idem:'ad',numadv:'ad'});
M.pairs.push(
['Claudia writes quickly.','Claudia celeriter scrībit.','Claudia celer scrībit.','g:adv','celeriter is the adverb: it tells how she writes.'],
['Gaius writes the same words.','Gāius eadem verba scrībit.','Gāius eandem verba scrībit.','g:idem','verba is neuter plural, so eadem; eandem is feminine singular.']);
M.trans.push(
['Turn the adjective into an adverb: "Gaius writes correctly".','Gāius rēctus est. Gāius scrībit.',['Gāius rēctē scrībit.'],'g:adv'],
['Say it happens twice a day.','Pater ad portum it.',['Pater bis in diē ad portum it.','Bis in diē pater ad portum it.','Pater ad portum bis in diē it.'],'g:numadv']);
})();
