/* Latina Viva: chapters I–V, third sections (filling the structure inventory). Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky,house,rose}=A;
const room=(id)=>`${sky(id,'#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>`;
const SVG1c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At home Gaius and Claudia look at a painted map of Italy with three rivers, Sicily, Sardinia and Corsica; Titus stands behind them laughing">${room('r1c')}<rect x="250" y="30" width="300" height="200" fill="#e9d9b4" stroke="#8c5a36" stroke-width="6"/><path d="M380 50 l30 20 l10 40 l40 40 l30 30 l-10 10 l-40 -20 l-30 -40 l-30 -30 l-10 -40z" fill="#9db06a"/><ellipse cx="455" cy="205" rx="30" ry="14" fill="#9db06a"/><ellipse cx="330" cy="150" rx="14" ry="26" fill="#9db06a"/><ellipse cx="335" cy="105" rx="10" ry="18" fill="#9db06a"/><path d="M390 60 q20 10 40 0 M400 100 q10 15 2 30 M392 80 q-10 10 -4 20" stroke="#3d86b8" stroke-width="3" fill="none"/><circle cx="415" cy="120" r="6" fill="#b3261e"/>
${fig(200,150,.8,'#7d8c5a','#e0b48e','#3b2a20')}${fig(610,150,.8,'#c0392b','#e0b48e','#3b2a20')}${fig(700,110,.95,'#8a6a4a','#c98f68','#2b2018')}</svg>`;
const SVG2c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the atrium of the master's villa a slave lays old and new book rolls on a table; Gaius counts the pages while Ferox chews one of them">${room('r2c')}<rect x="200" y="200" width="380" height="16" fill="#8c5a36"/><rect x="220" y="216" width="12" height="70" fill="#6e4127"/><rect x="550" y="216" width="12" height="70" fill="#6e4127"/>${[240,290,340,390,440,490].map((x,i)=>`<rect x="${x}" y="${178+(i%2)*4}" width="40" height="20" rx="9" fill="${i<3?'#d8c08a':'#f2e6c4'}" stroke="#8c6a3a"/>`).join('')}
${fig(140,120,.9,'#8c6a4a','#b98258','#2b2018')}${fig(620,160,.7,'#7d8c5a','#e0b48e','#3b2a20')}${dog(450,305,.65)}<rect x="470" y="292" width="26" height="14" fill="#f2e6c4" stroke="#8c6a3a"/></svg>`;
const SVG3c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Morning in the garden: Claudia sings among the roses; Gaius comes out of the house angry, rubbing his eyes; Ferox barks">${sky('r3c','#bfe0f2','#eef7fb')}<rect y="240" width="800" height="100" fill="#8db15a"/>${house(40,90)}${[480,520,560,600].map((x,i)=>rose(x,226,i%2?'#d23a34':'#f4f1e8')).join('')}
${fig(540,130,.8,'#c0392b','#e0b48e','#3b2a20')}<path d="M570 140 q14 -10 24 0 M576 128 q14 -10 24 0" stroke="#5a3d1e" stroke-width="2" fill="none"/>${fig(300,150,.8,'#7d8c5a','#e0b48e','#3b2a20')}${dog(700,300,.7)}</svg>`;
const SVG4c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In his shop Lucius points angrily at a purse on the table while his slave counts coins; in the doorway Aulus hides a coin behind his back">${room('r4c')}<rect x="180" y="200" width="320" height="16" fill="#8c5a36"/><rect x="200" y="216" width="12" height="70" fill="#6e4127"/><rect x="470" y="216" width="12" height="70" fill="#6e4127"/><path d="M300 196 q-14 -24 10 -30 q24 6 10 30z" fill="#a0743c"/>${[350,366,382].map(x=>`<circle cx="${x}" cy="192" r="7" fill="#e0a32a"/>`).join('')}
${fig(140,110,1,'#3d7fbf','#c98f68','#2b2018')}${fig(420,130,.85,'#8c6a4a','#b98258','#2b2018')}<rect x="620" y="60" width="120" height="200" fill="#6e4127"/>${fig(680,150,.72,'#e0a32a','#d39d76','#3b2a20')}<circle cx="714" cy="210" r="6" fill="#e0a32a"/></svg>`;
const SVG5c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The peristyle of the villa: columns around a garden with roses; the lady of the house shows the children the flowers; Ferox puts his nose into the pool of the impluvium">${sky('r5c','#bfe0f2','#eef7fb')}<rect y="240" width="800" height="100" fill="#d9c7a8"/>${[60,180,300,420,540,660,760].map(x=>`<rect x="${x}" y="70" width="22" height="180" fill="#f4ede0" stroke="#d1c3a8"/>`).join('')}<rect x="0" y="52" width="800" height="22" fill="#b3261e"/><rect x="120" y="250" width="300" height="40" fill="#6fa7c9"/>${[480,520,560,600,640].map((x,i)=>rose(x,226,i%2?'#d23a34':'#f4f1e8')).join('')}
${fig(500,120,.95,'#9b59b6','#e0b48e','#4a2a18')}${fig(600,170,.7,'#c0392b','#e0b48e','#3b2a20')}${fig(680,170,.7,'#7d8c5a','#e0b48e','#3b2a20')}${dog(300,290,.65)}</svg>`;

Object.assign(M.lex,{
o:['ō!','vōx admīrantis aut vocantis','oh! O (calling)'],
cantus:['cantus, -ūs m.','id quod cantātur','song, singing'],
invenio:['inveniō, -īre','quaerere et tandem habēre','find'],
padus:['Padus, -ī m.','fluvius magnus in Italiā septentriōnālī','the Po'],
arnus:['Arnus, -ī m.','fluvius in Italiā','the Arno'],
corsica:['Corsica, -ae f.','īnsula prope Sardiniam','Corsica'],
sardinia:['Sardinia, -ae f.','īnsula magna','Sardinia'],
felix:['Fēlīx, -īcis m.','servus dominī','Felix'],
pagina:['pāgina, -ae f.','pars librī','page'],
titulus:['titulus, -ī m.','nōmen librī','title'],
pamphilus:['Pamphilus, -ī m.','servus Lūciī','Pamphilus'],
sacculus:['sacculus, -ī m.','saccus parvus in quō nummī sunt','purse'],
impluvium:['impluvium, -ī n.','in ātriō; in eō aqua est','pool in the atrium'],
peristylum:['peristȳlum, -ī n.','hortus cum columnīs post ātrium','peristyle'],
nasus:['nāsus, -ī m.','in mediō ōre est; eō olfacimus','nose'],
excito:['excitāre','ē somnō vocāre','to wake up'],
solus:['sōlus, -a, -um','sine aliīs','alone'],
verbero:['verberāre','baculō pulsāre','to beat'],
absum:['abesse','nōn adesse','to be away'],
iterum:['iterum','alterum, rūrsus','again'],
tandem:['tandem','post longum tempus','at last'],
canto:['cantāre','carmen vōce facere','to sing']});

const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c1',{title:'Quot sunt?',svg:SVG1c,
sents:[
['In|in|inabl casā|casa|inabl Gāius|gaius|nom et|et|conj Claudia|claudia|nom tabulam|tabula|acc Italiae|italia|gen spectant|specto|v3p .','At home Gaius and Claudia look at a map of Italy.'],
['In|in|inabl tabulā|tabula|inabl sunt|sum|esse fluviī|fluvius|nompl , īnsulae|insula|nompl , oppida|oppidum|nompl et|et|conj urbēs|urbs|nompl,decl3 .','On the map there are rivers, islands, towns and cities.'],
['Gāius|gaius|nom : « Quot|quot| fluviī|fluvius|nompl in|in|inabl tabulā|tabula|inabl sunt|sum|esse ? » Claudia|claudia|nom : « Trēs|tres|num fluviī|fluvius|nompl : Tiberis|tiberis|nom , Padus|padus|nom , Arnus|arnus|nom . »','Gaius: "How many rivers are on the map?" Claudia: "Three rivers: the Tiber, the Po, the Arno."'],
['« Tiberis|tiberis|nom prīmus|primus|adj,ordn fluvius|fluvius|nom est|sum|esse , Padus|padus|nom secundus|secundus|adj,ordn , Arnus|arnus|nom tertius|tertius|adj,ordn . »','"The Tiber is the first river, the Po the second, the Arno the third."'],
['« Suntne|sum|esse,ne Padus|padus|nom et|et|conj Arnus|arnus|nom fluviī|fluvius|nompl magnī|magnus|adj,nompl ? » « Padus|padus|nom fluvius|fluvius|nom magnus|magnus|adj est|sum|esse ; Arnus|arnus|nom nōn|non|conj magnus|magnus|adj , sed|sed|conj parvus|parvus|adj est|sum|esse . »','"Are the Po and the Arno big rivers?" "The Po is a big river; the Arno is not big but small."'],
['« Quot|quot| īnsulae|insula|nompl in|in|inabl tabulā|tabula|inabl sunt|sum|esse ? » « Duae|duo|num īnsulae|insula|nompl magnae|magnus|adj,nompl sunt|sum|esse , Sicilia|sicilia|nom et|et|conj Sardinia|sardinia|nom , et|et|conj multae|multus|adj,nompl īnsulae|insula|nompl parvae|parvus|adj,nompl . »','"How many islands are on the map?" "There are two big islands, Sicily and Sardinia, and many small islands."'],
['« Num|num2| Melita|melita|nom īnsula|insula|nom magna|magnus|adj est|sum|esse ? » « Nōn|non|conj est|sum|esse : Melita|melita|nom nōn|non|conj magna|magnus|adj , sed|sed|conj parva|parvus|adj īnsula|insula|nom est|sum|esse . »','"Surely Malta is not a big island?" "No: Malta is not a big island but a small one."'],
['« Quot|quot| oppida|oppidum|nompl in|in|inabl Italiā|italia|inabl sunt|sum|esse ? » Titus|titus|nom rīdet|rideo|v3s : « Oppida|oppidum|nompl Italiae|italia|gen nōn|non|conj pauca|paucus|adj,nompl , sed|sed|conj multa|multus|adj,nompl sunt|sum|esse : mīlle|mille|num oppida|oppidum|nompl ! »','"How many towns are there in Italy?" Titus laughs: "The towns of Italy are not few but many: a thousand towns!"'],
['« Num|num2| mīlle|mille|num oppida|oppidum|nompl in|in|inabl tabulā|tabula|inabl sunt|sum|esse ? » « Nōn|non|conj sunt|sum|esse : in|in|inabl tabulā|tabula|inabl pauca|paucus|adj,nompl oppida|oppidum|nompl sunt|sum|esse et|et|conj ūna|unus|num urbs|urbs|nom,decl3 magna|magnus|adj , Rōma|roma|nom . »','"Surely there aren\'t a thousand towns on the map?" "No: on the map there are a few towns and one great city, Rome."'],
['« Ubi|ubi| est|sum|esse Ostia|ostia|nom ? Estne|sum|esse,ne Ostia|ostia|nom in|in|inabl tabulā|tabula|inabl ? » « Est|sum|esse : ecce|ecce| Ostia|ostia|nom , oppidum|oppidum|nom parvum|parvus|adj , et|et|conj ecce|ecce| Rōma|roma|nom , urbs|urbs|nom,decl3 magna|magnus|adj ! »','"Where is Ostia? Is Ostia on the map?" "Yes: here is Ostia, a small town, and here is Rome, a great city!"'],
['Claudia|claudia|nom litterās|littera|accpl in|in|inabl tabulā|tabula|inabl videt|video|v3s : « R , O , M , A : quattuor|quattuor|num litterae|littera|nompl sunt|sum|esse ; ‹ Rōma › vocābulum|vocabulum|nom parvum|parvus|adj est|sum|esse . »','Claudia sees the letters on the map: "R, O, M, A: there are four letters; \'Roma\' is a short word."'],
['« Et|et|conj ‹ Italia › ? Quot|quot| litterae|littera|nompl in|in|inabl vocābulō|vocabulum|inabl ‹ Italia › sunt|sum|esse ? » « Sex|sex|num litterae|littera|nompl sunt|sum|esse . »','"And \'Italia\'? How many letters are in the word \'Italia\'?" "There are six letters."'],
['Gāius|gaius|nom : « Num|num2| Ferōx|ferox|nom in|in|inabl tabulā|tabula|inabl est|sum|esse ? » Claudia|claudia|nom rīdet|rideo|v3s : « Ferōx|ferox|nom nōn|non|conj in|in|inabl tabulā|tabula|inabl , sed|sed|conj in|in|inabl hortō|hortus|inabl est|sum|esse ! »','Gaius: "Ferox isn\'t on the map, is he?" Claudia laughs: "Ferox is not on the map but in the garden!"']],
comp:[
['Quot fluviī in tabulā sunt?',['Trēs.','Duo.','Mīlle.'],'v:quot'],
['Quī fluvius tertius est?',['Arnus.','Padus.','Tiberis.'],'v:tertius'],
['Estne Arnus fluvius magnus?',['Nōn est; parvus est.','Est; Arnus maximus est.','Arnus īnsula est.'],'g:ne'],
['Quot īnsulae magnae in tabulā sunt?',['Duae, Sicilia et Sardinia.','Ūna, Corsica, nōn magna.','Trēs, Sicilia, Corsica et Creta.'],'v:quot g:nompl'],
['Quot litterae in vocābulō "Rōma" sunt?',['Quattuor.','Sex.','Trēs.'],'v:littera']],
form:[
['In tabulā sunt multa ___.',['oppida','oppidum','oppidī'],'g:nompl','On the map there are many towns.'],
['Padus et Arnus ___ sunt.',['fluviī','fluvius','fluvia'],'g:nompl','The Po and the Arno are rivers.'],
['Duae īnsulae ___ sunt.',['magnae','magna','magnī'],'g:adj g:nompl','Two islands are big.'],
['___ Melita īnsula magna est? Nōn est!',['Num','Quot','Ubi'],'g:ne','Surely Malta is not a big island? It is not!']],
prod:[
['Quot fluviī in tabulā sunt?',[['tres']],'Trēs fluviī in tabulā sunt.','v:quot','How many rivers are on the map?'],
['Num Ferōx in tabulā est?',[['non','est'],['in','horto']],'Nōn est: Ferōx in hortō est.','g:ne','Ferox isn\'t on the map, is he?']]});

P('c2',{title:'Cuius liber?',svg:SVG2c,
sents:[
['In|in|inabl vīllā|villa|inabl dominī|dominus|gen sunt|sum|esse centum|centum|num librī|liber|nompl : librī|liber|nompl dominī|dominus|gen et|et|conj dominae|domina|gen .','In the master\'s villa there are a hundred books: books of the master and of the mistress.'],
['Fēlīx|felix|nom , servus|servus|nom dominī|dominus|gen , librōs|liber|accpl antīquōs|antiquus|adj,accpl et|et|conj novōs|novus|adj,accpl in|in|inabl mēnsā|mensa|inabl pōnit|pono|v3s .','Felix, the master\'s slave, puts old and new books on the table.'],
['Gāius|gaius|nom in|in|inabl ātriō|atrium|inabl vīllae|villa|gen est|sum|esse et|et|conj librōs|liber|accpl spectat|specto|v3s .','Gaius is in the atrium of the villa and looks at the books.'],
['Gāius|gaius|nom : « Cuius|qui|gen,quis liber|liber|nom magnus|magnus|adj est|sum|esse ? » Fēlīx|felix|nom : « Liber|liber|nom magnus|magnus|adj dominī|dominus|gen est|sum|esse , liber|liber|nom parvus|parvus|adj dominae|domina|gen . »','Gaius: "Whose is the big book?" Felix: "The big book is the master\'s, the small book the mistress\'s."'],
['« Quī|qui|nom,quis liber|liber|nom antīquus|antiquus|adj est|sum|esse ? » « Liber|liber|nom Graecus|graecus|adj antīquus|antiquus|adj est|sum|esse ; liber|liber|nom Latīnus|latinus|adj novus|novus|adj . »','"Which book is old?" "The Greek book is old; the Latin book is new."'],
['« Quae|qui|nom,quis pāgina|pagina|nom prīma|primus|adj,ordn est|sum|esse ? » « Pāgina|pagina|nom prīma|primus|adj,ordn titulum|titulus|acc librī|liber|gen habet|habeo|v3s : ‹ Fābulae|fabula|nompl Graecae|graecus|adj,nompl › . »','"Which page is the first?" "The first page has the title of the book: \'Greek Stories\'."'],
['« Quot|quot| pāginae|pagina|nompl in|in|inabl librō|liber|inabl sunt|sum|esse ? » « Centum|centum|num pāginae|pagina|nompl : librī|liber|nompl dominōrum|dominus|gen magnī|magnus|adj,nompl sunt|sum|esse . »','"How many pages are in the book?" "A hundred pages: the books of masters are big."'],
['Gāius|gaius|nom : « Estne|sum|esse,ne liber|liber|nom tuus|tuus|adj , Fēlīx|felix|voc ? » Fēlīx|felix|nom rīdet|rideo|v3s : « Meus|meus|adj nōn|non|conj est|sum|esse : librī|liber|nompl dominōrum|dominus|gen sunt|sum|esse , nōn|non|conj servōrum|servus|gen . »','Gaius: "Is the book yours, Felix?" Felix laughs: "It\'s not mine: books belong to masters, not to slaves."'],
['« In|in|inabl cubiculō|cubiculum|inabl dominae|domina|gen quoque|quoque| librī|liber|nompl sunt|sum|esse , librī|liber|nompl dominae|domina|gen et|et|conj ancillārum|ancilla|gen . »','"In the mistress\'s bedroom there are books too, books of the mistress and of her maids."'],
['« Quī|qui|nompl,quis librī|liber|nompl ancillārum|ancilla|gen sunt|sum|esse ? » « Paucī|paucus|adj,nompl librī|liber|nompl novī|novus|adj,nompl ; cēterī|ceteri|adj,nompl librī|liber|nompl dominae|domina|gen sunt|sum|esse . »','"Which books are the maids\'?" "A few new books; the other books are the mistress\'s."'],
['Gāius|gaius|nom pāginās|pagina|accpl librī|liber|gen magnī|magnus|adj,gen numerat|numero|v3s : ūna|unus|num , duae|duo|num , trēs|tres|num … centum|centum|num !','Gaius counts the pages of the big book: one, two, three … a hundred!'],
['Sed|sed|conj ecce|ecce| Ferōx|ferox|nom ! Canis|canis|nom,decl3 Titī|titus|gen pāginam|pagina|acc prīmam|primus|adj,ordn,acc librī|liber|gen dominī|dominus|gen edit|edo|v3s !','But look, Ferox! Titus\'s dog is eating the first page of the master\'s book!'],
['Fēlīx|felix|nom clāmat|clamo|v3s : « Ō|o| canis|canis|voc,decl3 improbe|improbus|adj,voc ! Titulus|titulus|nom librī|liber|gen in|in|inabl pāginā|pagina|inabl prīmā|primus|adj,ordn est|sum|esse ! »','Felix shouts: "O wicked dog! The book\'s title is on the first page!"']],
comp:[
['Cuius est liber magnus?',['Dominī.','Dominae.','Fēlīcis.'],'g:gen'],
['Quī liber antīquus est?',['Liber Graecus.','Liber Latīnus.','Liber ancillārum.'],'v:antiquus'],
['Quid in pāginā prīmā est?',['Titulus librī.','Nummus dominī.','Liber parvus.'],'v:titulus v:pagina'],
['Cūr liber Fēlīcis nōn est?',['Librī dominōrum sunt, nōn servōrum.','Fēlīx librōs antīquōs nōn amat.','Liber dominae est, nōn dominī.'],'g:gen'],
['Quid Ferōx edit?',['Pāginam prīmam librī.','Librum parvum dominae.','Pāginās librī ancillārum.'],'v:pagina']],
form:[
['Librī ___ magnī sunt.',['dominōrum','dominī','dominīs'],'g:gen','The masters\' books are big.'],
['In cubiculō sunt librī ___.',['ancillārum','ancillae','ancillās'],'g:gen','In the bedroom there are the maids\' books.'],
['___ liber est? Dominī.',['Cuius','Quī','Quot'],'g:gen','Whose book is it? The master\'s.'],
['___ pāgina prīma est?',['Quae','Quī','Quod'],'g:gender','Which page is the first?']],
prod:[
['Cuius est liber parvus?',[['dominae']],'Liber parvus dominae est.','g:gen','Whose is the small book?'],
['Quot pāginae in librō sunt?',[['centum']],'Centum pāginae in librō sunt.','v:centum','How many pages are in the book?']]});

P('c3',{title:'Claudia cantat',svg:SVG3c,
sents:[
['Māne|mane| Claudia|claudia|nom in|in|inabl hortō|hortus|inabl cantat|canto|v3s ; Gāius|gaius|nom in|in|inabl casā|casa|inabl dormit|dormio|v3s .','In the morning Claudia sings in the garden; Gaius is asleep in the house.'],
['Gāius|gaius|nom Claudiam|claudia|acc cantantem|canto|acc,ptcpres audit|audio|v3s neque|neque| iam|iam| dormit|dormio|v3s .','Gaius hears Claudia singing and is no longer asleep.'],
['Gāius|gaius|nom īrātus|iratus|adj in|in| hortum|hortus|acc venit|venio|v3s et|et|conj clāmat|clamo|v3s : « Quis|quis|quis mē|ego|acc,pers excitat|excito|v3s ? Quid|quis|quis Claudia|claudia|nom cantat|canto|v3s ? »','Gaius comes angrily into the garden and shouts: "Who is waking me? What is Claudia singing?"'],
['Aurēlia|aurelia|nom respondet|respondeo|v3s : « Claudia|claudia|nom cantat|canto|v3s , quia|quia| laeta|laetus|adj est|sum|esse ; Claudia|claudia|nom tē|tu|acc,pers nōn|non|conj excitat|excito|v3s , sōl|sol|nom,decl3 tē|tu|acc,pers excitat|excito|v3s ! »','Aurelia answers: "Claudia is singing because she is happy; it\'s not Claudia who wakes you, it\'s the sun!"'],
['« Cūr|cur| Claudia|claudia|nom laeta|laetus|adj est|sum|esse ? » « Laeta|laetus|adj est|sum|esse , quia|quia| rosae|rosa|nompl in|in|inabl hortō|hortus|inabl pulchrae|pulcher|adj,nompl sunt|sum|esse . »','"Why is Claudia happy?" "She is happy because the roses in the garden are beautiful."'],
['Gāius|gaius|nom : « Rosae|rosa|nompl mē|ego|acc,pers nōn|non|conj dēlectant|delecto|v3p , neque|neque| cantus|cantus|nom,decl4 Claudiae|claudia|gen ! »','Gaius: "The roses don\'t please me, and nor does Claudia\'s singing!"'],
['Claudia|claudia|nom iam|iam| nōn|non|conj cantat|canto|v3s , sed|sed|conj plōrat|ploro|v3s : « Gāius|gaius|nom mē|ego|acc,pers nōn|non|conj amat|amo|v3s ! »','Claudia no longer sings, but cries: "Gaius doesn\'t love me!"'],
['Aurēlia|aurelia|nom Gāium|gaius|acc interrogat|interrogo|v3s : « Quem|quis|acc,quis Claudia|claudia|nom amat|amo|v3s ? Quem|quis|acc,quis Gāius|gaius|nom amat|amo|v3s ? »','Aurelia asks Gaius: "Whom does Claudia love? Whom does Gaius love?"'],
['Gāius|gaius|nom tacet|taceo|v3s ; tum|tum| sorōrem|soror|acc,decl3 suam|suus|adj,acc,suus aspicit|aspicio|v3s et|et|conj rīdet|rideo|v3s : « Ō|o| Claudia|claudia|voc ! Gāius|gaius|nom tē|tu|acc,pers amat|amo|v3s . Cantā|canto|imp ! »','Gaius is silent; then he looks at his sister and laughs: "O Claudia! Gaius loves you. Sing!"'],
['Titus|titus|nom venit|venio|v3s et|et|conj interrogat|interrogo|v3s : « Quis|quis|quis plōrat|ploro|v3s ? Quis|quis|quis rīdet|rideo|v3s ? Quid|quis|quis est|sum|esse ? »','Titus comes and asks: "Who is crying? Who is laughing? What is going on?"'],
['Aurēlia|aurelia|nom : « Ecce|ecce| , Claudia|claudia|nom iam|iam| nōn|non|conj plōrat|ploro|v3s , et|et|conj Gāius|gaius|nom nōn|non|conj iam|iam| īrātus|iratus|adj est|sum|esse , sed|sed|conj rīdet|rideo|v3s . »','Aurelia: "Look, Claudia is not crying any more, and Gaius is no longer angry but is laughing."'],
['Nunc|nunc| Claudia|claudia|nom cantat|canto|v3s et|et|conj Gāius|gaius|nom quoque|quoque| cantat|canto|v3s ; Ferōx|ferox|nom autem|autem| nōn|non|conj cantat|canto|v3s , sed|sed|conj lātrat|latro|v3s !','Now Claudia sings and Gaius sings too; Ferox, however, does not sing but barks!']],
comp:[
['Ubi Gāius māne est?',['In casā; dormit.','In hortō; cantat.','In portū.'],'v:dormio'],
['Quis Gāium excitat?',['Sōl, nōn Claudia.','Claudia, nōn sōl.','Ferōx, nōn Titus.'],'v:excito g:quis'],
['Cūr Claudia laeta est?',['Quia rosae pulchrae sunt.','Quia Gāius dormit.','Quia Titus venit.'],'v:quia v:cur'],
['Cūr Claudia plōrat?',['Quia Gāius eam nōn amat.','Quia rosae foedae sunt.','Quia Ferōx lātrat.'],'g:acc'],
['Quid Ferōx facit?',['Lātrat.','Cantat.','Dormit.'],'v:latro']],
form:[
['Quis ___ excitat?',['mē','ego','meus'],'g:pers','Who is waking me?'],
['Sōl ___ excitat.',['tē','tū','tuus'],'g:pers','The sun wakes you.'],
['___ Claudia amat?',['Quem','Quis','Cuius'],'g:quis g:acc','Whom does Claudia love?'],
['Claudia laeta est, ___ rosae pulchrae sunt.',['quia','cūr','neque'],'v:quia','Claudia is happy because the roses are beautiful.']],
prod:[
['Cūr Claudia cantat?',[['quia','laeta']],'Claudia cantat quia laeta est.','v:quia','Why does Claudia sing?'],
['Quem Gāius amat?',[['claudiam']],'Gāius Claudiam amat.','g:acc','Whom does Gaius love?']]});

P('c4',{title:'Sacculus Lūciī',svg:SVG4c,
sents:[
['Lūcius|lucius|nom et|et|conj servus|servus|nom eius|is|gen,isea Pamphilus|pamphilus|nom in|in|inabl tabernā|taberna|inabl sunt|sum|esse .','Lucius and his slave Pamphilus are in the shop.'],
['Lūcius|lucius|nom sacculum|sacculus|acc suum|suus|adj,acc,suus in|in|inabl mēnsā|mensa|inabl pōnit|pono|v3s ; in|in|inabl sacculō|sacculus|inabl eius|is|gen,isea decem|decem|num nummī|nummus|nompl sunt|sum|esse .','Lucius puts his purse on the table; in his purse there are ten coins.'],
['Lūcius|lucius|nom : « Pamphile|pamphilus|voc , venī|venio|imp ! Sūme|sumo|imp sacculum|sacculus|acc et|et|conj numerā|numero|imp nummōs|nummus|accpl ! »','Lucius: "Pamphilus, come! Take the purse and count the coins!"'],
['Pamphilus|pamphilus|nom pāret|pareo|v3s : sacculum|sacculus|acc dominī|dominus|gen sūmit|sumo|v3s et|et|conj nummōs|nummus|accpl eius|is|gen,isea numerat|numero|v3s .','Pamphilus obeys: he takes his master\'s purse and counts his coins.'],
['« Novem|novem|num nummī|nummus|nompl sunt|sum|esse , domine|dominus|voc . » Lūcius|lucius|nom : « Novem|novem|num ? Nōn|non|conj novem|novem|num , sed|sed|conj decem|decem|num sunt|sum|esse ! Numerā|numero|imp iterum|iterum| , serve|servus|voc ! »','"There are nine coins, master." Lucius: "Nine? There are not nine but ten! Count again, slave!"'],
['Pamphilus|pamphilus|nom iterum|iterum| numerat|numero|v3s , sed|sed|conj nōn|non|conj decem|decem|num , sed|sed|conj novem|novem|num nummōs|nummus|accpl invenit|invenio|v3s .','Pamphilus counts again, but finds nine coins, not ten.'],
['Lūcius|lucius|nom īrātus|iratus|adj est|sum|esse , quod|quod| ūnus|unus|num nummus|nummus|nom abest|absum|v3s : « Tacē|taceo|imp et|et|conj audī|audio|imp , serve|servus|voc improbe|improbus|adj,voc ! Ubi|ubi| est|sum|esse nummus|nummus|nom meus|meus|adj ? »','Lucius is angry, because one coin is missing: "Be quiet and listen, you wicked slave! Where is my coin?"'],
['Pamphilus|pamphilus|nom tacet|taceo|v3s ; nummum|nummus|acc dominī|dominus|gen nōn|non|conj habet|habeo|v3s .','Pamphilus is silent; he does not have his master\'s coin.'],
['Ecce|ecce| Aulus|aulus|nom , fīlius|filius|nom Lūciī|lucius|gen , in|in|inabl ōstiō|ostium|inabl tabernae|taberna|gen stat|sto|v3s ; in|in|inabl manū|manus|inabl suā|suus|adj,abl,suus nummum|nummus|acc tenet|teneo|v3s .','Look, Aulus, Lucius\'s son, is standing in the doorway of the shop; he is holding a coin in his hand.'],
['Lūcius|lucius|nom fīlium|filius|acc suum|suus|adj,acc,suus aspicit|aspicio|v3s : « Aule|aulus|voc , fīlī|filius|voc improbe|improbus|adj,voc ! Cūr|cur| nummus|nummus|nom meus|meus|adj in|in|inabl manū|manus|inabl tuā|tuus|adj,abl est|sum|esse ? »','Lucius looks at his son: "Aulus, you wicked son! Why is my coin in your hand?"'],
['« Pōne|pono|imp nummum|nummus|acc in|in|inabl sacculō|sacculus|inabl meō|meus|adj,abl et|et|conj discēde|discedo|imp ! » Aulus|aulus|nom pāret|pareo|v3s et|et|conj discēdit|discedo|v3s .','"Put the coin in my purse and go away!" Aulus obeys and leaves.'],
['Iam|iam| Lūcius|lucius|nom Pamphilum|pamphilus|acc nōn|non|conj accūsat|accuso|v3s ; Pamphilus|pamphilus|nom laetus|laetus|adj est|sum|esse , quod|quod| dominus|dominus|nom eius|is|gen,isea iam|iam| nōn|non|conj īrātus|iratus|adj est|sum|esse .','Now Lucius does not accuse Pamphilus; Pamphilus is glad, because his master is no longer angry.'],
['Aulus|aulus|nom autem|autem| sacculum|sacculus|acc suum|suus|adj,acc,suus habet|habeo|v3s , sed|sed|conj vacuum|vacuus|adj,acc : nūllus|nullus|adj nummus|nummus|nom in|in|inabl sacculō|sacculus|inabl eius|is|gen,isea est|sum|esse !','Aulus, though, has his own purse, but it is empty: there is not a single coin in his purse!']],
comp:[
['Quot nummī in sacculō Lūciī sunt?',['Decem.','Novem.','Nūllī.'],'v:decem'],
['Cūr Lūcius īrātus est?',['Quod ūnus nummus abest.','Quod Pamphilus cantat.','Quod Aulus dormit.'],'v:quod v:absum'],
['Quis nummum in manū tenet?',['Aulus, fīlius Lūciī.','Pamphilus, servus Lūciī.','Lūcius, dominus servī.'],'g:gen'],
['Quid Lūcius Aulō imperat?',['Pōne nummum in sacculō et discēde!','Numerā nummōs et dā mihi sacculum!','Venī ad mē et cantā cum Iūliā!'],'g:imp'],
['Quid est in sacculō Aulī?',['Nihil: sacculus eius vacuus est.','Decem nummī et ūnus ānulus.','Ūnus nummus: sacculus nōn plēnus est.'],'g:suus v:vacuus']],
form:[
['Lūcius sacculum ___ in mēnsā pōnit.',['suum','eius','meum'],'g:suus','Lucius puts his (own) purse on the table.'],
['Pamphilus nummōs ___ numerat.',['eius','suōs','suum'],'g:suus','Pamphilus counts his (master\'s) coins.'],
['Numerā iterum, ___!',['serve','servus','servum'],'g:voc','Count again, slave!'],
['Pamphilus laetus est, ___ dominus iam nōn īrātus est.',['quod','quid','quem'],'v:quod','Pamphilus is glad because his master is no longer angry.']],
prod:[
['Ubi est nummus Lūciī?',[['in','manu']],'Nummus in manū Aulī est.','g:gen','Where is Lucius\'s coin?'],
['Quid Lūcius servō dīcit? (Imperātīvus: numerāre)',[['numera']],'Numerā nummōs, serve!','g:imp g:voc','What does Lucius tell the slave? (Imperative of numerāre)']]});

P('c5',{title:'Peristȳlum',svg:SVG5c,
sents:[
['In|in|inabl ātriō|atrium|inabl vīllae|villa|gen est|sum|esse impluvium|impluvium|nom : in|in|inabl impluviō|impluvium|inabl aqua|aqua|nom est|sum|esse .','In the atrium of the villa there is an impluvium: there is water in the impluvium.'],
['Ex|ex|prepabl ātriō|atrium|abl,prepabl domina|domina|nom cum|cum|prepabl Claudiā|claudia|abl,prepabl et|et|conj Gāiō|gaius|abl,prepabl in|in| peristȳlum|peristylum|acc ambulat|ambulo|v3s .','From the atrium the mistress walks with Claudia and Gaius into the peristyle.'],
['Peristȳlum|peristylum|nom hortus|hortus|nom pulcher|pulcher|adj est|sum|esse ; in|in|inabl eō|is|abl,isea sunt|sum|esse rosae|rosa|nompl et|et|conj līlia|lilium|nompl .','The peristyle is a beautiful garden; in it there are roses and lilies.'],
['Domina|domina|nom : « Venīte|venio|impl , līberī|liberi|voc ! Spectāte|specto|impl rosās|rosa|accpl meās|meus|adj,accpl ! »','The mistress: "Come, children! Look at my roses!"'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom veniunt|venio|v3p et|et|conj rosās|rosa|accpl spectant|specto|v3p .','Gaius and Claudia come and look at the roses.'],
['Domina|domina|nom : « Carpite|carpo|impl rosās|rosa|accpl et|et|conj in|in| aquam|aqua|acc pōnite|pono|impl ! » Līberī|liberi|nompl rosās|rosa|accpl carpunt|carpo|v3p et|et|conj in|in| aquam|aqua|acc pōnunt|pono|v3p .','The mistress: "Pick roses and put them in the water!" The children pick roses and put them in the water.'],
['Ancillae|ancilla|nompl dominae|domina|gen in|in|inabl peristȳlō|peristylum|inabl rīdent|rideo|v3p ; Gāius|gaius|nom eās|is|accpl,isea videt|video|v3s , et|et|conj ancillae|ancilla|nompl eum|is|acc,isea spectant|specto|v3p .','The mistress\'s maids are laughing in the peristyle; Gaius sees them, and the maids look at him.'],
['Domina|domina|nom ancillīs|ancilla|dat imperat|impero|v3s : « Tacēte|taceo|impl , ancillae|ancilla|voc , et|et|conj discēdite|discedo|impl ! » Ancillae|ancilla|nompl tacent|taceo|v3p et|et|conj discēdunt|discedo|v3p .','The mistress orders the maids: "Be quiet, maids, and go away!" The maids fall silent and leave.'],
['Subitō|subito| Ferōx|ferox|nom in|in| ātrium|atrium|acc currit|curro|v3s et|et|conj nāsum|nasus|acc in|in| aquam|aqua|acc impluviī|impluvium|gen pōnit|pono|v3s .','Suddenly Ferox runs into the atrium and puts his nose into the water of the impluvium.'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom clāmant|clamo|v3p : « Ferōx|ferox|voc , venī|venio|imp ! » Sed|sed|conj canis|canis|nom,decl3 eōs|is|accpl,isea nōn|non|conj audit|audio|v3s .','Gaius and Claudia shout: "Ferox, come!" But the dog does not listen to them.'],
['Domina|domina|nom rīdet|rideo|v3s : « Vocāte|voco|impl canem|canis|acc,decl3 , līberī|liberi|voc , et|et|conj cibum|cibus|acc mōnstrāte|monstro|impl ! » Līberī|liberi|nompl canem|canis|acc,decl3 cibō|cibus|ablmeans vocant|voco|v3p , et|et|conj tandem|tandem| Ferōx|ferox|nom venit|venio|v3s .','The mistress laughs: "Call the dog, children, and show him food!" The children call the dog with food, and at last Ferox comes.'],
['Domina|domina|nom in|in|inabl vīllā|villa|inabl sine|sine|prepabl virō|vir|abl,prepabl habitat|habito|v3s , sed|sed|conj sōla|solus|adj nōn|non|conj est|sum|esse : multī|multus|adj,nompl servī|servus|nompl et|et|conj ancillae|ancilla|nompl cum|cum|prepabl eā|is|abl,prepabl,isea habitant|habito|v3p .','The mistress lives in the villa without a husband, but she is not alone: many slaves and maids live with her.'],
['Canis|canis|nom,decl3 eōrum|is|gen,isea improbus|improbus|adj est|sum|esse , sed|sed|conj domina|domina|nom et|et|conj eum|is|acc,isea et|et|conj līberōs|liberi|accpl amat|amo|v3s .','Their dog is naughty, but the mistress loves him and the children too.']],
comp:[
['Quid est in impluviō?',['Aqua.','Rosae.','Nummī.'],'v:impluvium'],
['Quid est peristȳlum?',['Hortus pulcher post ātrium.','Cubiculum dominae prope ātrium.','Taberna parva ante iānuam.'],'v:peristylum'],
['Quid domina ancillīs imperat?',['Tacēte et discēdite!','Carpite rosās!','Venīte!'],'g:impl'],
['Quid Ferōx in aquam pōnit?',['Nāsum.','Rosam.','Cibum.'],'v:nasus'],
['Estne domina sōla in vīllā?',['Nōn est: servī et ancillae cum eā habitant.','Est: sōla in vīllā sine servīs habitat.','Nōn est: vir eius et fīlius cum eā habitant.'],'v:solus g:prepabl']],
form:[
['___, līberī! Spectāte rosās!',['Venīte','Venī','Veniunt'],'g:impl','Come, children! Look at the roses!'],
['Līberī rosās ___.',['carpunt','carpit','carpite'],'g:v3p','The children pick roses.'],
['___, ancillae, et discēdite!',['Tacēte','Tacē','Tacent'],'g:impl','Be quiet, maids, and go away!'],
['Servī et ancillae cum ___ habitant.',['eā','ea','eam'],'g:isea g:prepabl','Slaves and maids live with her.']],
prod:[
['Quid domina līberīs dīcit? (spectāre)',[['spectate']],'Spectāte rosās meās!','g:impl','What does the mistress say to the children? (spectāre)'],
['Quid līberī faciunt?',[['carpunt'],['ponunt']],'Līberī rosās carpunt et in aquam pōnunt.','g:v3p','What do the children do?']]});
})();
