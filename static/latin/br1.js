/* Latina Viva: first branch readings (Rāmī): market, classroom, camp. Original text.
   Each part has cap0 = the main chapter whose grammar it assumes (1-based). */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
M.br=M.br||[];
const SVGm1=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A market street: a fishmonger's stall with fish on a slab, a fruit stall with apples; Aurelia and Claudia point at a fish">${sky('lbm1','#f2d8a8','#fbf0dc')}<rect y="240" width="800" height="100" fill="#b09070"/><rect x="80" y="150" width="260" height="90" fill="#8a5a3a"/><rect x="80" y="120" width="260" height="30" fill="#c0392b"/>${[120,170,220,270].map(x=>`<ellipse cx="${x}" cy="160" rx="20" ry="7" fill="#8aa0b0"/>`).join('')}<rect x="460" y="150" width="240" height="90" fill="#8a5a3a"/><rect x="460" y="120" width="240" height="30" fill="#2e7d5b"/>${[490,520,550,580,610,640,670].map(x=>`<circle cx="${x}" cy="160" r="10" fill="#c0392b"/>`).join('')}
${fig(210,90,.5,'#8a7a5a','#c98f68','#2b2018')}${fig(400,120,.62,'#2e7d5b','#e0b48e','#6b3a20')}${fig(440,150,.45,'#8e44ad','#e0b48e','#6b3a20')}${fig(580,90,.5,'#c8a86a','#d8a878','#5a3a20')}</svg>`;
const SVGm2=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A market official holds up a merchant's balance scale with false weights; the merchant hides his face; Aurelia watches">${sky('lbm2','#e8e0d0','#f8f4ec')}<rect y="240" width="800" height="100" fill="#b09070"/><path d="M400 90 v80 M330 110 h140" stroke="#5a3a22" stroke-width="5"/><path d="M330 110 l-20 40 h40z M470 110 l-20 50 h40z" fill="#c8a86a"/><rect x="320" y="140" width="20" height="10" fill="#555"/>
${fig(400,110,.62,'#f0ece0','#d8a878','#3b2a20')}<rect x="372" y="150" width="56" height="60" fill="#f0ece0"/>${fig(580,130,.55,'#8a5a3a','#c98f68','#2b2018')}${fig(180,120,.62,'#2e7d5b','#e0b48e','#6b3a20')}</svg>`;
const SVGs1=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A Roman schoolroom: the master on a high chair holds a scroll; boys sit on stools with wax tablets on their knees">${sky('lbs1','#e8dcc8','#f8f2e8')}<rect y="240" width="800" height="100" fill="#a08060"/><rect x="600" y="140" width="90" height="100" fill="#6a4a2a"/>
${fig(645,70,.7,'#d8d0c0','#c98f68','#e8e8e8')}<rect x="610" y="130" width="70" height="14" fill="#efe6d0"/>${[160,280,400].map((x,i)=>fig(x,140,.5,['#c0392b','#3d6fa0','#8a7a5a'][i],'#e0b48e','#3b2a20')).join('')}${[160,280,400].map(x=>`<rect x="${x-22}" y="200" width="44" height="28" fill="#c8a86a"/>`).join('')}</svg>`;
const SVGc1=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A Roman camp at dusk: soldiers dig a ditch and raise a rampart; rows of leather tents; a trumpeter on the rampart; standards before the general's tent">${sky('lbc1','#e8a070','#f8dcc0')}<rect y="250" width="800" height="90" fill="#7a6a4a"/><rect y="230" width="800" height="22" fill="#9a8a5a"/>${[60,160,260,360].map(x=>`<path d="M${x} 230 l40 -50 40 50z" fill="#c8b088"/>`).join('')}<rect x="520" y="160" width="120" height="70" fill="#a0322a"/><path d="M520 160 l60 -30 60 30z" fill="#7a221a"/>${[490,670].map(x=>`<rect x="${x}" y="110" width="5" height="120" fill="#5a3a22"/><circle cx="${x+2}" cy="108" r="10" fill="#e6b422"/>`).join('')}
${fig(720,110,.5,'#8a2a2a','#e0b48e','#3b2a20')}<path d="M730 125 l40 -20" stroke="#e6b422" stroke-width="5"/>${fig(420,180,.45,'#8a2a2a','#c98f68','#2b2018')}</svg>`;

Object.assign(M.lex,{
mensura:['mēnsūra, -ae f.','id quō rēs mētiuntur (longitūdō, cōpia)','measure'],
fallo:['fallō, fallere','dolō dēcipere','deceive, cheat'],
facies:['faciēs, -ēī f.','pars capitis ubi oculī, nāsus, ōs sunt','face'],
praeterea:['praetereā','ad hoc, etiam','besides'],
modo:['modo','nūper, paulō ante; tantum','just now; only'],
aquila:['aquila, -ae f.','avis magna; signum legiōnis','eagle'],
macellum:['macellum, -ī n.','forum ubi cibus vēnditur','food market'],
emptor:['emptor, -ōris m.','quī emit','buyer'],
as:['as, assis m.','nummus parvus aereus','as (small coin)'],
pendo:['pendō, pendere','pondus habēre; in lībrā ponderāre','weigh'],
libra:['lībra, -ae f.','(1) īnstrūmentum quō rēs ponderantur; (2) pondus XII ūnciārum','balance; pound'],
farina:['farīna, -ae f.','frūmentum molitum, ex quō pānis fit','flour'],
pondus:['pondus, -eris n.','id quod rēs gravis est; ferrum quō in lībrā ponderātur','weight'],
multa:['multa, -ae f.','pecūnia quae ob culpam solvitur','fine (penalty)'],
tentorium:['tentōrium, -ī n.','casa ex pellibus in castrīs','tent'],
praetorium:['praetōrium, -ī n.','tentōrium imperātōris','general\'s tent'],
quietus:['quiētus, -a, -um','sine strepitū, tranquillus','quiet'],
});

M.br.push({k:'mercatus',n:'In mercātū',parts:[
{title:'In macellō',cap0:12,svg:SVGm1,
sents:[
['Hodiē|hodie| Aurēlia|aurelia|nom cum|cum|prepabl Claudiā|claudia|abl,prepabl in|in|adacc macellum|macellum|acc,adacc it|eo|v3s , quod|qui|nom,rel in|in|inabl mediō|medius|adj,abl oppidō|oppidum|inabl est|sum|esse .','Today Aurelia goes with Claudia to the food market, which is in the middle of the town.'],
['In|in|inabl macellō|macellum|inabl multae|multus|adj,nompl tabernae|taberna|nompl sunt|sum|esse,v3p : in|in|inabl aliā|alius|adj,abl piscēs|piscis|nompl,decl3 , in|in|inabl aliā|alius|adj,abl carō|caro|nom,decl3 , in|in|inabl aliā|alius|adj,abl māla|malum|nompl et|et|conj ūvae|uva|nompl vēnduntur|vendo|pass3,v3p .','In the market there are many shops: in one fish, in another meat, in another apples and grapes are sold.'],
['Mercātōrēs|mercator|nompl,decl3 magnā|magnus|adj,abl vōce|vox|abl,ablmeans,decl3 clāmant|clamo|v3p : « Piscēs|piscis|nompl,decl3 recentēs|recens|adj,nompl,decl3 ! Māla|malum|nompl dulcia|dulcis|adj,nompl,decl3 ! Hūc|huc| venīte|venio|impl , ēmptōrēs|emptor|voc,decl3 ! »','The merchants shout in a loud voice: "Fresh fish! Sweet apples! Come here, buyers!"'],
['Aurēlia|aurelia|nom ad|ad|adacc tabernam|taberna|acc,adacc piscātōris|piscator|gen,decl3 accēdit|accedo|v3s et|et|conj interrogat|interrogo|v3s : « Quantī|quantus|gen,price cōnstat|consto|v3s hic|hic|nom,hic piscis|piscis|nom,decl3 ? »','Aurelia goes up to the fisherman\'s shop and asks: "How much does this fish cost?"'],
['Piscātor|piscator|nom,decl3 : « Hic|hic|nom,hic piscis|piscis|nom,decl3 magnus|magnus|adj,nom et|et|conj recēns|recens|adj,nom,decl3 est|sum|esse : octō|octo|num assibus|as|ablpl,price,decl3 cōnstat|consto|v3s . »','The fisherman: "This fish is big and fresh: it costs eight asses."'],
['Aurēlia|aurelia|nom : « Octō|octo|num assibus|as|ablpl,price,decl3 ? Nimis|nimis| cārus|carus|adj,nom est|sum|esse ! Ille|ille|nom piscis|piscis|nom,decl3 in|in|inabl tabernā|taberna|inabl vīcīnā|vicinus|adj,abl sex|sex|num assibus|as|ablpl,price,decl3 cōnstat|consto|v3s . »','Aurelia: "Eight asses? It is too dear! That fish in the shop next door costs six asses."'],
['Piscātor|piscator|nom,decl3 : « Ille|ille|nom piscis|piscis|nom,decl3 parvus|parvus|adj,nom est|sum|esse neque|neque| recēns|recens|adj,nom,decl3 ; meus|meus|adj,nom piscis|piscis|nom,decl3 duās|duo|adj,accpl lībrās|libra|accpl pendit|pendo|v3s . Sed|sed|conj tibi|tu|dat,pers eum|is|acc,isea septem|septem|num assibus|as|ablpl,price,decl3 vēndō|vendo|v1s . »','The fisherman: "That fish is small and not fresh; my fish weighs two pounds. But I sell it to you for seven asses."'],
['Aurēlia|aurelia|nom piscem|piscis|acc,decl3 septem|septem|num assibus|as|ablpl,price,decl3 emit|emo|v3s et|et|conj ad|ad|adacc tabernam|taberna|acc,adacc fēminae|femina|gen it|eo|v3s , quae|qui|nom,rel māla|malum|accpl et|et|conj ūvās|uva|accpl vēndit|vendo|v3s .','Aurelia buys the fish for seven asses and goes to the shop of a woman who sells apples and grapes.'],
['Claudia|claudia|nom : « Māter|mater|voc,decl3 , eme|emo|imp māla|malum|accpl ! Haec|hic|nompl,hic māla|malum|nompl rubra|ruber|adj,nompl et|et|conj magna|magnus|adj,nompl sunt|sum|esse,v3p . » Fēmina|femina|nom : « Decem|decem|num māla|malum|nompl duōbus|duo|adj,ablpl assibus|as|ablpl,price,decl3 cōnstant|consto|v3p . »','Claudia: "Mother, buy apples! These apples are red and big." The woman: "Ten apples cost two asses."'],
['Aurēlia|aurelia|nom decem|decem|num māla|malum|accpl emit|emo|v3s , et|et|conj Claudia|claudia|nom ūnum|unus|adj,acc statim|statim| edit|edo|v3s ; fēmina|femina|nom rīdet|rideo|v3s et|et|conj puellae|puella|dat aliud|alius|adj,acc mālum|malum|acc dat|do|v3s : « Hoc|hic|nom,hic mālum|malum|nom tuum|tuus|adj,nom est|sum|esse , puella|puella|voc : nihil|nihil|nom cōnstat|consto|v3s ! »','Aurelia buys ten apples, and Claudia eats one at once; the woman laughs and gives the girl another apple: "This apple is yours, girl: it costs nothing!"']],
comp:[
['Quid in macellō vēnditur?',['Piscēs, carō, māla, ūvae.','Librī, stilī, tabulae.','Equī, asinī, bovēs.'],'v:macellum'],
['Quantī piscis prīmō cōnstat?',['Octō assibus.','Sex assibus.','Duōbus assibus.'],'g:price'],
['Cūr Aurēlia "Nimis cārus est" dīcit?',['Alius piscis sex assibus cōnstat.','Piscis nōn recēns esse vidētur.','Pecūniam sēcum nōn habet.'],'v:carus'],
['Quantum pendit piscis?',['Duās lībrās.','Decem lībrās.','Ūnam lībram.'],'v:pendo'],
['Quantī Claudiae alterum mālum cōnstat?',['Nihil cōnstat.','Duōbus assibus.','Ūnō asse.'],'g:price']],
form:[
['Hic piscis octō ___ cōnstat.',['assibus','assēs','assium'],'g:price','This fish costs eight asses.'],
['___ cōnstat hic piscis?',['Quantī','Quantus','Quantum'],'g:price','How much does this fish cost?'],
['In macellō māla ___.',['vēnduntur','vēndunt','vēndit'],'g:pass3','In the market apples are sold.'],
['Decem māla duōbus assibus ___.',['cōnstant','cōnstat','cōnstāre'],'g:v3p','Ten apples cost two asses.']],
prod:[
['Rogā mercātōrem quantī piscis cōnstet. (quantī, cōnstat)',[['quanti'],['constat']],'Quantī cōnstat hic piscis?','g:price','Ask the merchant how much the fish costs.'],
['Quantī Aurēlia piscem emit? (septem assibus)',[['septem'],['assibus']],'Septem assibus.','g:price','For how much does Aurelia buy the fish?'],
['Dīc piscem nimis cārum esse. (nimis, cārus)',[['nimis'],['carus']],'Nimis cārus est!','v:carus','Say the fish is too dear.']]},
{title:'Lībra falsa',cap0:24,svg:SVGm2,
sents:[
['Postrīdiē|postridie| Aurēlia|aurelia|nom ā|ab|prepabl mercātōre|mercator|abl,prepabl,decl3 novō|novus|adj,abl decem|decem|num lībrās|libra|accpl farīnae|farina|gen ēmit|emo|v3s,perf et|et|conj quīnque|quinque|num sēstertiōs|sestertius|accpl solvit|solvo|v3s,perf .','The next day Aurelia bought ten pounds of flour from a new merchant and paid five sesterces.'],
['Domī|domi| autem|autem| ancilla|ancilla|nom , quae|qui|nom,rel pānem|panis|acc,decl3 factūra|facio|futptc,nom erat|sum|esse,impf , farīnam|farina|acc in|in|inabl lībrā|libra|inabl suā|suus|adj,abl,suus posuit|pono|v3s,perf et|et|conj mīrāta|miror|dep,deptemp,ppp,nom est|sum|esse,perfpass : farīna|farina|nom nōn|non| decem|decem|num sed|sed|conj octō|octo|num lībrās|libra|accpl pendēbat|pendo|v3s,impf !','At home, however, the maid, who was going to make bread, put the flour on her own balance and was amazed: the flour weighed not ten but eight pounds!'],
['Aurēlia|aurelia|nom īrāta|iratus|adj,nom cum|cum|prepabl ancillā|ancilla|abl,prepabl in|in|adacc macellum|macellum|acc,adacc rediit|redeo|v3s,perf et|et|conj aedīlem|aedilis|acc,decl3 vocāvit|voco|v3s,perf , quī|qui|nom,rel pondera|pondus|accpl,neut3 et|et|conj mēnsūrās|mensura|accpl mercātōrum|mercator|gen,decl3 probat|probo|v3s .','Aurelia went back angrily with the maid to the market and called the aedile, who tests the weights and measures of the merchants.'],
['Aedīlis|aedilis|nom,decl3 lībram|libra|acc mercātōris|mercator|gen,decl3 īnspexit|inspicio|v3s,perf et|et|conj pondera|pondus|accpl,neut3 eius|is|gen,isea in|in|inabl suā|suus|adj,abl,suus lībrā|libra|inabl posuit|pono|v3s,perf : pondus|pondus|nom,neut3 quod|qui|nom,rel " decem lībrae " īnscrīptum|inscribo|ppp,nom erat|sum|esse,impf , vērē|vere| octō|octo|num tantum|tantum| lībrās|libra|accpl pendēbat|pendo|v3s,impf .','The aedile inspected the merchant\'s balance and put his weights on his own balance: the weight on which "ten pounds" was written really weighed only eight pounds.'],
['Mercātor|mercator|nom,decl3 , quī|qui|nom,rel ēmptōrēs|emptor|accpl,decl3 multōs|multus|adj,accpl fefellerat|fallo|v3s,plpf , ērubuit|erubesco|v3s,perf et|et|conj faciem|facies|acc,decl5 manibus|manus|ablpl,ablmeans,decl4 tēxit|tego|v3s,perf ; aedīlis|aedilis|nom,decl3 autem|autem| pondera|pondus|accpl,neut3 falsa|falsus|adj,accpl frēgit|frango|v3s,perf et|et|conj mercātōrī|mercator|dat,decl3 multam|multa|acc magnam|magnus|adj,acc imposuit|impono|v3s,perf .','The merchant, who had cheated many buyers, blushed and covered his face with his hands; but the aedile broke the false weights and imposed a large fine on the merchant.'],
['Tum|tum| aedīlis|aedilis|nom,decl3 omnibus|omnis|dat,decl3 quī|qui|nompl,rel aderant|adsum|esse,v3p,impf dīxit|dico|v3s,perf : « Mercātor|mercator|nom,decl3 quī|qui|nom,rel falsīs|falsus|adj,ablpl ponderibus|pondus|ablpl,neut3 ūtitur|utor|dep,v3s , nōn|non| mercātor|mercator|nom,decl3 est|sum|esse sed|sed|conj fūr|fur|nom,decl3 ! »','Then the aedile said to all who were present: "A merchant who uses false weights is not a merchant but a thief!"'],
['Mercātor|mercator|nom,decl3 Aurēliae|aurelia|dat duās|duo|adj,accpl lībrās|libra|accpl farīnae|farina|gen reddidit|reddo|v3s,perf , et|et|conj ūnam|unus|adj,acc praetereā|praeterea| dōnō|donum|dat dedit|do|v3s,perf ; Aurēlia|aurelia|nom rīsit|rideo|v3s,perf : « Hodiē|hodie| pānis|panis|nom,decl3 noster|noster|adj,nom maior|magnus|adj,comp,nom,decl3 erit|sum|esse,fut ! »','The merchant gave Aurelia back two pounds of flour, and one more besides as a gift; Aurelia laughed: "Today our bread will be bigger!"']],
comp:[
['Quantum farīnae Aurēlia ēmit?',['Decem lībrās.','Octō lībrās.','Duās lībrās.'],'v:libra'],
['Quid ancilla domī invēnit?',['Farīnam octō tantum lībrās pendere.','Farīnam nimis albam et siccam esse.','Pānem iam ab aliō factum esse.'],'v:pendo'],
['Quid aedīlis probat?',['Pondera et mēnsūrās mercātōrum.','Pānem et vīnum macellī.','Nāvēs et mercēs in portū.'],'v:aedilis'],
['Quid aedīlis mercātōrī fēcit?',['Pondera falsa frēgit et multam imposuit.','Eum laudāvit et praemium dedit.','Pondera eius probāvit et dīmīsit.'],'v:multa'],
['Quid est mercātor quī falsīs ponderibus ūtitur, ut aedīlis dīcit?',['Fūr.','Bonus mercātor.','Aedīlis.'],'v:fur']],
form:[
['Aurēlia decem lībrās ___ ēmit.',['farīnae','farīnam','farīnā'],'g:gen','Aurelia bought ten pounds of flour.'],
['Mercātor falsīs ponderibus ___.',['ūtitur','ūtit','ūtuntur'],'g:dep','The merchant uses false weights.'],
['Aedīlis pondera falsa ___.',['frēgit','frangit','frangēbat'],'g:perf','The aedile broke the false weights.'],
['Hodiē pānis noster maior ___!',['erit','est','fuit'],'g:fut','Today our bread will be bigger!']],
prod:[
['Quid aedīlis īnspexit? (lībram)',[['libram']],'Lībram mercātōris īnspexit.','v:libra','What did the aedile inspect?'],
['Quis est mercātor quī falsīs ponderibus ūtitur? (fūr)',[['fur']],'Nōn mercātor sed fūr est.','v:fur','What is a merchant who uses false weights?'],
['Quantum farīnae mercātor reddidit? (duās lībrās)',[['duas'],['libras']],'Duās lībrās farīnae reddidit.','v:libra','How much flour did the merchant give back?']]}]});

M.br.push({k:'schola',n:'In scholā',parts:[
{title:'Magister interrogat',cap0:12,svg:SVGs1,
sents:[
['Māne|mane| puerī|puer|nompl in|in|adacc lūdum|ludus|acc,adacc veniunt|venio|v3p et|et|conj magistrum|magister|acc salūtant|saluto|v3p : « Salvē|salveo| , magister|magister|voc ! » Magister|magister|nom : « Salvēte|salveo| , discipulī|discipulus|voc ! Sedēte|sedeo|impl et|et|conj tacēte|taceo|impl ! »','In the morning the boys come to school and greet the master: "Good morning, master!" The master: "Good morning, pupils! Sit down and be quiet!"'],
['Discipulī|discipulus|nompl in|in|inabl sellīs|sella|ablpl sedent|sedeo|v3p ; in|in|inabl manū|manus|inabl,decl4 stilum|stilus|acc tenent|teneo|v3p , in|in|inabl genibus|genu|ablpl,decl4 tabulam|tabula|acc cērātam|ceratus|adj,acc .','The pupils sit on stools; in their hand they hold a stylus, on their knees a wax tablet.'],
['Magister|magister|nom : « Mārce|marcus|voc , aperī|aperio|imp librum|liber|acc et|et|conj lege|lego|imp ! » Mārcus|marcus|nom librum|liber|acc aperit|aperio|v3s et|et|conj legit|lego|v3s , sed|sed|conj lentē|lente| et|et|conj male|male| .','The master: "Marcus, open the book and read!" Marcus opens the book and reads, but slowly and badly.'],
['Magister|magister|nom : « Nōn|non| bene|bene| legis|lego|v2s , Mārce|marcus|voc . Iterum|iterum| lege|lego|imp , et|et|conj clārā|clarus|adj,abl vōce|vox|abl,ablmeans,decl3 ! » Mārcus|marcus|nom iterum|iterum| legit|lego|v3s , et|et|conj nunc|nunc| bene|bene| legit|lego|v3s .','The master: "You are not reading well, Marcus. Read again, and in a clear voice!" Marcus reads again, and now he reads well.'],
['Magister|magister|nom stilum|stilus|acc ostendit|ostendo|v3s : « Gāī|gaius|voc , quid|quis|nom,quis est|sum|esse hoc|hic|nom,hic ? » Gāius|gaius|nom : « Hoc|hic|nom,hic est|sum|esse stilus|stilus|nom ; stilō|stilus|abl,ablmeans in|in|inabl tabulā|tabula|inabl scrībimus|scribo|v1p . »','The master shows a stylus: "Gaius, what is this?" Gaius: "This is a stylus; we write on the tablet with a stylus."'],
['Magister|magister|nom : « Et|et|conj quid|quis|nom,quis est|sum|esse illud|ille|nom ? » Gāius|gaius|nom : « Illud|ille|nom est|sum|esse cēra|cera|nom ; in|in|inabl cērā|cera|inabl litterae|littera|nompl scrībuntur|scribo|pass3,v3p et|et|conj dēlentur|deleo|pass3,v3p . »','The master: "And what is that?" Gaius: "That is wax; on the wax letters are written and wiped out."'],
['Magister|magister|nom : « Mārce|marcus|voc , scrībe|scribo|imp in|in|inabl tabulā|tabula|inabl : " Rōma in Italiā est " . » Mārcus|marcus|nom scrībit|scribo|v3s , sed|sed|conj in|in|inabl verbō|verbum|inabl " Italiā " mendum|mendum|acc facit|facio|v3s .','The master: "Marcus, write on the tablet: Rōma in Italiā est." Marcus writes, but makes a mistake in the word Italiā.'],
['Magister|magister|nom : « Ecce|ecce| mendum|mendum|nom ! Dēlē|deleo|imp mendum|mendum|acc et|et|conj scrībe|scribo|imp rēctē|recte| ! » Mārcus|marcus|nom mendum|mendum|acc dēlet|deleo|v3s et|et|conj verbum|verbum|acc iterum|iterum| scrībit|scribo|v3s ; nunc|nunc| nūllum|nullus|adj,acc mendum|mendum|acc facit|facio|v3s .','The master: "Look, a mistake! Wipe out the mistake and write correctly!" Marcus wipes out the mistake and writes the word again; now he makes no mistake.'],
['Tum|tum| magister|magister|nom omnēs|omnis|accpl,decl3 interrogat|interrogo|v3s : « Quis|quis|nom,quis mihi|ego|dat,pers respondēre|respondeo|inf potest|possum|poss,v3s ? Ubi|ubi| est|sum|esse Rōma|roma|nom ? » Mārcus|marcus|nom : « Nesciō|nescio|v1s , magister|magister|voc ... » Gāius|gaius|nom : « Ego|ego|nom,pers sciō|scio|v1s : Rōma|roma|nom in|in|inabl Italiā|italia|inabl est|sum|esse ! »','Then the master asks everyone: "Who can answer me? Where is Rome?" Marcus: "I don\'t know, master..." Gaius: "I know: Rome is in Italy!"'],
['Omnēs|omnis|nompl,decl3 rīdent|rideo|v3p , et|et|conj magister|magister|nom quoque|quoque| rīdet|rideo|v3s : « Rēctē|recte| , Gāī|gaius|voc ! Et|et|conj tū|tu|nom,pers , Mārce|marcus|voc , modo|modo| " Italiā " scrībis|scribo|v2s , sed|sed|conj Italiam|italia|acc nescīs|nescio|v2s ! Nunc|nunc| domum|domus|acc,decl4 īte|eo|impl , discipulī|discipulus|voc ; valēte|valeo|impl ! »','Everyone laughs, and the master laughs too: "Right, Gaius! And you, Marcus, a moment ago you write Italiā, but you do not know Italy! Now go home, pupils; goodbye!"']],
comp:[
['Quid discipulī in genibus tenent?',['Tabulam cērātam.','Librum magnum.','Pānem.'],'v:tabula'],
['Quōmodo Mārcus prīmō legit?',['Lentē et male.','Bene et clārē.','Nōn legit.'],'v:lente'],
['Quid est stilus?',['Id quō in tabulā scrībimus.','Liber parvus discipulī.','Sella magistrī.'],'v:stilus'],
['Quid Mārcus in tabulā facit?',['Mendum in verbō "Italiā" facit.','Pictūram Italiae in tabulā facit.','Nōmen suum sine mendō scrībit.'],'v:mendum'],
['Quis scit ubi Rōma sit?',['Gāius.','Mārcus.','Nēmō.'],'v:scio']],
form:[
['"Mārce, aperī librum et ___!"',['lege','legit','legis'],'g:imp','"Marcus, open the book and read!"'],
['"Sedēte et ___, discipulī!"',['tacēte','tacē','tacent'],'g:impl','"Sit down and be quiet, pupils!"'],
['Stilō in tabulā ___.',['scrībimus','scrībit','scrībe'],'g:v1p','We write on the tablet with a stylus.'],
['In cērā litterae ___.',['scrībuntur','scrībunt','scrībitur'],'g:pass3','On the wax letters are written.']],
prod:[
['Salūtā magistrum. (salvē)',[['salve'],['magister']],'Salvē, magister!','v:salveo','Greet the master.'],
['Dīc tē nescīre. (nesciō)',[['nescio']],'Nesciō, magister.','v:nescio','Say that you do not know.'],
['Quid facit magister, cum mendum videt? (dēlē)',[['dele'],['mendum']],'Dēlē mendum et scrībe rēctē!','g:imp','What does the master say when he sees a mistake?']]}]});

M.br.push({k:'castra',n:'In castrīs',parts:[
{title:'Castra pōnuntur',cap0:21,svg:SVGc1,
sents:[
['Post|post|adacc longum|longus|adj,acc iter|iter|acc,neut3 legiō|legio|nom,decl3 ad|ad|adacc flūmen|flumen|acc,adacc,neut3 pervēnit|pervenio|v3s,perf , et|et|conj imperātor|imperator|nom,decl3 castra|castra|accpl,indst ibi|ibi| pōnī|pono|inf,pass,indst iussit|iubeo|v3s,perf .','After a long march the legion reached a river, and the general ordered a camp to be pitched there.'],
['Statim|statim| mīlitēs|miles|nompl,decl3 arma|arma|accpl dēposuērunt|depono|v3p,perf et|et|conj fossam|fossa|acc circum|circum| castra|castra|accpl fōdērunt|fodio|v3p,perf ; terram|terra|acc ex|ex|prepabl fossā|fossa|abl,prepabl in|in|adacc vāllum|vallum|acc,adacc iēcērunt|iacio|v3p,perf .','At once the soldiers laid down their arms and dug a ditch around the camp; they threw the earth from the ditch onto the rampart.'],
['Aliī|alius|adj,nompl mīlitēs|miles|nompl,decl3 tentōria|tentorium|accpl in|in|inabl ōrdine|ordo2|inabl,decl3 posuērunt|pono|v3p,perf , nam|nam| in|in|inabl castrīs|castra|ablpl omnia|omnis|nompl,decl3 certō|certus|adj,abl ōrdine|ordo2|abl,decl3 sunt|sum|esse,v3p : sua|suus|adj,nompl,suus cuique|quisque|dat via|via|nom et|et|conj suus|suus|adj,nom,suus locus|locus|nom est|sum|esse .','Other soldiers set up the tents in rows, for in a camp everything is in a fixed order: each man has his own street and his own place.'],
['In|in|inabl mediīs|medius|adj,ablpl castrīs|castra|ablpl est|sum|esse praetōrium|praetorium|nom , tentōrium|tentorium|nom imperātōris|imperator|gen,decl3 ; ante|ante|adacc praetōrium|praetorium|acc,adacc signa|signum|nompl legiōnis|legio|gen,decl3 stant|sto|v3p , et|et|conj aquila|aquila|nom aurea|aureus|adj,nom , quam|qui|acc,rel mīlitēs|miles|nompl,decl3 magis|magis| quam|quam2| vītam|vita|acc suam|suus|adj,acc,suus amant|amo|v3p .','In the middle of the camp is the praetorium, the general\'s tent; in front of the praetorium stand the standards of the legion, and the golden eagle, which the soldiers love more than their own life.'],
['Vesperī|vesperi| tuba|tuba|nom sonuit|sono|v3s,perf , et|et|conj centuriō|centurio|nom,decl3 vigilēs|vigil|accpl,decl3 ad|ad|adacc portās|porta|accpl,adacc castrōrum|castra|gen mīsit|mitto|v3s,perf : « Vigilāte|vigilo|impl ! Sī|si| hostēs|hostis|nompl,decl3 veniunt|venio|v3p , statim|statim| clāmāte|clamo|impl ! Nōlīte|nolo|impl,noli dormīre|dormio|inf ! »','In the evening the trumpet sounded, and the centurion sent the sentries to the gates of the camp: "Stay awake! If enemies come, shout at once! Do not sleep!"'],
['Prīmā|primus|adj,abl,ordn vigiliā|vigilia|abl,time omnia|omnis|nompl,decl3 quiēta|quietus|adj,nompl erant|sum|esse,impf,v3p ; secundā|secundus|adj,abl,ordn vigiliā|vigilia|abl,time autem|autem| ūnus|unus|adj,nom ē|ex|prepabl vigilibus|vigil|ablpl,prepabl,decl3 strepitum|strepitus|acc,decl4 in|in|inabl silvā|silva|inabl audīvit|audio|v3s,perf et|et|conj pīlum|pilum|acc sūmpsit|sumo|v3s,perf .','In the first watch all was quiet; but in the second watch one of the sentries heard a noise in the forest and took up his javelin.'],
['« Quis|quis|nom,quis es|sum|esse,v2s ? » clāmāvit|clamo|v3s,perf . « Dīc|dico|imp signum|signum|acc ! » Vōx|vox|nom,decl3 ex|ex|prepabl tenebrīs|tenebrae|ablpl,prepabl respondit|respondeo|v3s,perf : « Signum|signum|nom est|sum|esse " Victōria " ! » Erat|sum|esse,impf centuriō|centurio|nom,decl3 ipse|ipse|nom , quī|qui|nom,rel vigilēs|vigil|accpl,decl3 probābat|probo|v3s,impf .','"Who are you?" he shouted. "Give the password!" A voice answered out of the darkness: "The password is Victoria!" It was the centurion himself, who was testing the sentries.'],
['Centuriō|centurio|nom,decl3 : « Bene|bene| fēcistī|facio|v2s,perf , mīles|miles|voc,decl3 ; vigil|vigil|nom,decl3 quī|qui|nom,rel signum|signum|acc nōn|non| rogat|rogo|v3s , bonus|bonus|adj,nom mīles|miles|nom,decl3 nōn|non| est|sum|esse . » Postrīdiē|postridie| māne|mane| tuba|tuba|nom iterum|iterum| sonuit|sono|v3s,perf , et|et|conj legiō|legio|nom,decl3 castra|castra|accpl mōvit|moveo|v3s,perf .','The centurion: "You did well, soldier; a sentry who does not ask for the password is not a good soldier." The next morning the trumpet sounded again, and the legion struck camp.']],
comp:[
['Quid imperātor ad flūmen iussit?',['Castra pōnī.','Flūmen trānsīrī.','Mīlitēs dormīre.'],'v:castra'],
['Quid mīlitēs circum castra fodērunt?',['Fossam.','Puteum.','Hortum.'],'v:fossa'],
['Quid est praetōrium?',['Tentōrium imperātōris.','Porta castrōrum.','Signum legiōnis.'],'v:praetorium'],
['Quid vigil audīvit?',['Strepitum in silvā.','Tubam.','Cantum avium.'],'v:vigil'],
['Quis signum dedit?',['Centuriō ipse.','Hostis.','Imperātor.'],'v:signum']],
form:[
['Imperātor castra ___ iussit.',['pōnī','pōnere','pōnit'],'g:pass','The general ordered a camp to be pitched.'],
['"Nōlīte ___!"',['dormīre','dormīte','dormīs'],'g:noli','"Do not sleep!"'],
['Secundā ___ vigil strepitum audīvit.',['vigiliā','vigiliam','vigilia'],'g:time','In the second watch a sentry heard a noise.'],
['Legiō ad flūmen ___.',['pervēnit','pervenīre','pervenient'],'g:perf','The legion reached the river.']],
prod:[
['Quid dīcit vigil hominī ignōtō? (dīc signum)',[['dic'],['signum']],'Quis es? Dīc signum!','v:signum','What does the sentry say to an unknown person?'],
['Quid centuriō vigilibus imperat? (vigilāte)',[['vigilate']],'Vigilāte! Nōlīte dormīre!','g:impl','What does the centurion order the sentries?'],
['Quid fēcit legiō postrīdiē? (castra mōvit)',[['castra'],['movit']],'Legiō castra mōvit.','v:castra','What did the legion do the next day?']]}]});
})();
