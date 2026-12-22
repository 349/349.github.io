/* Latina Viva: second branch readings: Martial (real, Tesserae corpus, macrons added), classroom II, camp II (original). */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A||!M.br)return;
const {fig,sky}=A;
const B=k=>M.br.find(b=>b.k===k);
const SVGmar=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A poet reads short poems from a little book at a dinner; one guest laughs, another covers his face">${sky('lbmr','#e8d0a8','#f8ecd8')}<rect y="240" width="800" height="100" fill="#8a6a4a"/><rect x="220" y="200" width="360" height="14" fill="#5a3a22"/>
${fig(400,100,.62,'#f4f0e6','#d8a878','#3b2a20')}<rect x="420" y="140" width="34" height="24" fill="#c8a86a"/>${fig(220,130,.5,'#8e44ad','#e0b48e','#3b2a20')}${fig(600,130,.5,'#2e7d5b','#c98f68','#2b2018')}</svg>`;
const SVGs2=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A classroom on a Monday morning: one pupil raises a hand; the master points to a word on a board">${sky('lbs2','#e8dcc8','#f8f2e8')}<rect y="240" width="800" height="100" fill="#a08060"/><rect x="480" y="60" width="260" height="130" fill="#2a3a2a"/><text x="510" y="135" font-size="34" fill="#f0f0e0" font-family="serif">feriae</text>
${fig(610,120,.6,'#d8d0c0','#c98f68','#e8e8e8')}${fig(180,150,.5,'#c0392b','#e0b48e','#3b2a20')}<path d="M195 140 v-50" stroke="#e0b48e" stroke-width="7"/>${fig(320,150,.5,'#3d6fa0','#e0b48e','#3b2a20')}</svg>`;
const SVGc2=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A legion on the march in a long column with baggage mules; scouts on horseback ride ahead towards a river">${sky('lbc2','#cfe6f2','#f6fbff')}<rect y="230" width="800" height="110" fill="#8a7a4a"/><path d="M640 230 C680 260 720 300 760 340" stroke="#4a8ab0" stroke-width="20" fill="none"/>${[40,80,120,160,200,240,280,320].map(x=>`<rect x="${x}" y="200" width="14" height="34" fill="#8a2a2a"/><circle cx="${x+7}" cy="194" r="7" fill="#9a9a9a"/>`).join('')}${[380,430].map(x=>`<ellipse cx="${x}" cy="220" rx="22" ry="12" fill="#7a6a5a"/><rect x="${x-14}" y="200" width="28" height="14" fill="#c8b088"/>`).join('')}${[560,610].map(x=>`<ellipse cx="${x}" cy="215" rx="26" ry="12" fill="#5a3a22"/><rect x="${x-4}" y="180" width="8" height="26" fill="#8a2a2a"/>`).join('')}</svg>`;

Object.assign(M.lex,{
pensum:['pēnsum, -ī n.','opus quod discipulus domī facere dēbet','homework, task'],
gemo:['gemō, gemere','dolōrem vōce ostendere','groan'],
marianus:['Mariānus, -a, -um','C. Mariī, ducis Rōmānī','of Marius'],
pertineo:['pertineō, pertinēre','pervenīre, extendī (ad)','reach, extend'],
martialis:['Mārtiālis, -is m.','M. Valerius Mārtiālis, poēta epigrammatum','Martial'],
epigramma:['epigramma, -atis n.','carmen breve, saepe iocōsum','epigram'],
acumen:['acūmen, -inis n.','pars acūta; sententia acūta in fīne epigrammatis','sharp point, sting'],
recito:['recitō, recitāre','clārā vōce legere','recite'],
fidentinus:['Fīdentīnus, -ī m.','nōmen hominis','Fidentinus'],
diaulus:['Diaulus, -ī m.','nōmen medicī','Diaulus'],
vispillo:['vispillō, -ōnis m.','quī mortuōs pauperēs nocte efferet','undertaker'],
versiculus:['versiculus, -ī m.','versus parvus','little verse'],
cinna:['Cinna, -ae m.','nōmen hominis','Cinna'],
thais:['Thāis, -idis f.','nōmen fēminae','Thais'],
laecania:['Laecānia, -ae f.','nōmen fēminae','Laecania'],
niveus:['niveus, -a, -um','albus ut nix','snow-white'],
ratio:['ratiō, -ōnis f.','causa; mēns','reason'],
feriae:['fēriae, -ārum f.','diēs fēstī sine labōre','holidays'],
significo:['significō, significāre','dēmōnstrāre quid verbum velit','mean'],
latine:['Latīnē','Latīnā linguā','in Latin'],
anglice:['Anglicē','linguā Anglicā','in English'],
dicto:['dictō, dictāre','dīcere ut alius scrībat','dictate'],
agmen:['agmen, -inis n.','exercitus iter faciēns','column (on the march)'],
explorator:['explōrātor, -ōris m.','mīles quī ante agmen equitat ut loca et hostēs videat','scout'],
impedimenta:['impedīmenta, -ōrum n.','sarcinae exercitūs','baggage'],
mulus:['mūlus, -ī m.','animal ex equā et asinō nātum','mule'],
vadum:['vadum, -ī n.','locus ubi flūmen pedibus trānsīrī potest','ford'],
acies:['aciēs, -ēī f.','mīlitēs in ōrdine ad pugnam īnstrūctī','battle line'],
instruo:['īnstruō, īnstruere','in ōrdine pōnere','draw up'],
passus2:['passus, -ūs m.','duo gradūs; mīlle passūs = mīliārium','pace'],
legatus:['lēgātus, -ī m.','quī prō imperātōre legiōnem dūcit; nūntius pūblicus','officer; envoy'],
});

B('carmina1').parts.push({title:'Epigrammata Mārtiālis',cap0:24,svg:SVGmar,
sents:[
['Mārtiālis|martialis|nom,decl3 epigrammata|epigramma|accpl,neut3 scrīpsit|scribo|v3s,perf , carmina|carmen|accpl,neut3 brevia|brevis|adj,accpl,decl3 , quōrum|qui|gen,rel in|in|inabl fīne|finis|inabl,decl3 semper|semper| est|sum|esse acūmen|acumen|nom,neut3 : sententia|sententia|nom quae|qui|nom,rel legentem|lego|ptcpres,acc subitō|subito| rīdēre|rideo|inf facit|facio|v3s .','Martial wrote epigrams, short poems, at the end of which there is always a sting: a sentence which suddenly makes the reader laugh.'],
['Quem|qui|acc,rel recitās|recito|v2s meus|meus|adj,nom est|sum|esse , ō|o| Fīdentīne|fidentinus|voc , libellus|libellus|nom : / sed|sed|conj male|male| cum|cum| recitās|recito|v2s , incipit|incipio|v3s esse|sum|inf tuus|tuus|adj,nom .','The little book you are reciting is mine, Fidentinus: but when you recite it badly, it begins to be yours.'],
['Nūper|nuper| erat|sum|esse,impf medicus|medicus|nom , nunc|nunc| est|sum|esse vispillō|vispillo|nom,decl3 Diaulus|diaulus|nom : / quod|qui|acc,rel vispillō|vispillo|nom,decl3 facit|facio|v3s , fēcerat|facio|v3s,plpf et|et|conj medicus|medicus|nom .','Diaulus was recently a doctor, now he is an undertaker: what he does as an undertaker, he had already done as a doctor.'],
['Versiculōs|versiculus|accpl in|in|adacc mē|ego|acc,pers nārrātur|narro|pass3 scrībere|scribo|inf Cinna|cinna|nom . / Nōn|non| scrībit|scribo|v3s , cuius|qui|gen,rel carmina|carmen|accpl,neut3 nēmō|nemo|nom legit|lego|v3s .','Cinna is said to be writing little verses against me. A man whose poems nobody reads does not write.'],
['Thāis|thais|nom,decl3 habet|habeo|v3s nigrōs|niger|adj,accpl , niveōs|niveus|adj,accpl Laecānia|laecania|nom dentēs|dens|accpl,decl3 . / Quae|quis|nom,quis ratiō|ratio|nom,decl3 est|sum|esse ? Ēmptōs|emo|ppp,accpl haec|hic|nom,hic habet|habeo|v3s , illa|ille|nom suōs|suus|adj,accpl,suus .','Thais has black teeth, Laecania snow-white ones. What is the reason? This one has bought teeth, that one her own.'],
['Vidēsne|video|v2s,ne ? In|in|inabl omnibus|omnis|ablpl,decl3 versus|versus|nom,decl4 prīmus|primus|adj,nom,ordn rem|res|acc,decl5 nārrat|narro|v3s , alter|alter|adj,nom acūmen|acumen|acc,neut3 habet|habeo|v3s ; et|et|conj ultimum|ultimus|adj,nom verbum|verbum|nom saepe|saepe| plūrimum|multus|adj,sup,nom valet|valeo|v3s .','Do you see? In all of them the first line tells the situation, the second has the sting; and the last word often counts most.']],
comp:[
['Quid est in fīne epigrammatis?',['Acūmen.','Nōmen poētae.','Nihil.'],'v:acumen'],
['Cūr libellus "incipit esse tuus"?',['Quia Fīdentīnus eum male recitat.','Quia Fīdentīnus eum ēmit.','Quia Mārtiālis eum dōnāvit.'],'v:recito'],
['Quid fēcerat Diaulus medicus?',['Quod nunc vispillō facit: hominēs sepelīverat.','Multōs aegrōs bene et celeriter sānāverat.','Nihil nisi pecūniam ab aegrīs accēperat.'],'g:plpf'],
['Cūr Cinna "nōn scrībit"?',['Nēmō eius carmina legit.','Nōn scit scrībere.','Stilum nōn habet.'],'v:cinna'],
['Cūr Laecānia dentēs niveōs habet?',['Dentēs ēmit.','Dentēs saepe lavat.','Puella est.'],'g:ppp']],
form:[
['Quem ___ meus est, ō Fīdentīne, libellus.',['recitās','recitat','recitāre'],'g:v2s','The little book you recite is mine, Fidentinus.'],
['Quod vispillō facit, ___ et medicus.',['fēcerat','faciēbat','faciet'],'g:plpf','What he does as an undertaker, he had done as a doctor.'],
['Versiculōs in mē ___ scrībere Cinna.',['nārrātur','nārrat','nārrant'],'g:pass3','Cinna is said to be writing verses against me.'],
['___ haec habet, illa suōs.',['Ēmptōs','Emptōrēs','Emere'],'g:ppp','This one has bought teeth, that one her own.']],
prod:[
['Quid fit libellus, cum male recitātur? (tuus)',[['tuus']],'Incipit esse tuus.','v:recito','What does the book become when it is recited badly?'],
['Quid nunc est Diaulus? (vispillō)',[['vispillo']],'Nunc est vispillō.','v:vispillo','What is Diaulus now?']]});

B('schola').parts.push({title:'Quid herī fēcistī?',cap0:21,svg:SVGs2,
sents:[
['Post|post|adacc fēriās|feriae|accpl,adacc discipulī|discipulus|nompl in|in|adacc lūdum|ludus|acc,adacc rediērunt|redeo|v3p,perf , et|et|conj magister|magister|nom , quī|qui|nom,rel Latīnē|latine| semper|semper| loquitur|loquor|dep,v3s , singulōs|singuli|adj,accpl interrogāvit|interrogo|v3s,perf : « Quid|quis|acc,quis in|in|inabl fēriīs|feriae|ablpl fēcistī|facio|v2s,perf ? »','After the holidays the pupils came back to school, and the master, who always speaks Latin, asked them one by one: "What did you do in the holidays?"'],
['Mārcus|marcus|nom : « Cum|cum|prepabl patre|pater|abl,prepabl,decl3 rūs|rus|acc,rus iī|eo|v1s,perf et|et|conj in|in|inabl flūmine|flumen|inabl,neut3 natāvī|nato|v1s,perf ; ūnō|unus|adj,abl diē|dies|abl,time,decl5 etiam|etiam| magnum|magnus|adj,acc piscem|piscis|acc,decl3 cēpī|capio|v1s,perf . » Magister|magister|nom : « Bene|bene| ! Et|et|conj tū|tu|nom,pers , Gāī|gaius|voc ? »','Marcus: "I went to the country with my father and swam in the river; one day I even caught a big fish." The master: "Good! And you, Gaius?"'],
['Gāius|gaius|nom : « Ego|ego|nom,pers domī|domi| mānsī|maneo|v1s,perf et|et|conj multōs|multus|adj,accpl librōs|liber|accpl lēgī|lego|v1s,perf . » Tum|tum| manum|manus|acc,decl4 sustulit|tollo|v3s,perf : « Magister|magister|voc , quid|quis|nom,quis significat|significo|v3s verbum|verbum|nom " fēriae " ? »','Gaius: "I stayed at home and read many books." Then he raised his hand: "Master, what does the word fēriae mean?"'],
['Magister|magister|nom : « Fēriae|feriae|nompl sunt|sum|esse,v3p diēs|dies|nompl,decl5 fēstī|festus|adj,nompl , quibus|qui|ablpl,rel nēmō|nemo|nom labōrat|laboro|v3s et|et|conj puerī|puer|nompl in|in|adacc lūdum|ludus|acc,adacc nōn|non| veniunt|venio|v3p . Anglicē|anglice| " holidays " dīcitur|dico|pass3 . »','The master: "Fēriae are festive days on which nobody works and children do not come to school. In English it is called holidays."'],
['Sextus|sextus2|nom , quī|qui|nom,rel nōn|non| bene|bene| audīvit|audio|v3s,perf : « Nōn|non| intellēxī|intellego|v1s,perf , magister|magister|voc ; iterum|iterum| dīc|dico|imp , quaesō|quaeso| ! Et|et|conj quōmodo|quomodo| dīcitur|dico|pass3 Latīnē|latine| " homework " ? »','Sextus, who did not hear well: "I did not understand, master; say it again, please! And how do you say homework in Latin?"'],
['Magister|magister|nom rīsit|rideo|v3s,perf : « Pēnsum|pensum|nom dīcitur|dico|pass3 ; et|et|conj hodiē|hodie| pēnsum|pensum|acc vōbīs|vos|dat,pers dabō|do|v1s,fut : scrībite|scribo|impl dē|de|prepabl fēriīs|feriae|ablpl,prepabl vestrīs|vester|adj,ablpl decem|decem|num sententiās|sententia|accpl Latīnās|latinus|adj,accpl ! »','The master laughed: "It is called pēnsum; and today I shall give you homework: write ten Latin sentences about your holidays!"'],
['Omnēs|omnis|nompl,decl3 discipulī|discipulus|nompl gemuērunt|gemo|v3p,perf ; sed|sed|conj Mārcus|marcus|nom : « Licetne|licet|ne nōbīs|nos|dat,pers dē|de|prepabl pisce|piscis|abl,prepabl,decl3 meō|meus|adj,abl scrībere|scribo|inf ? » « Licet|licet| » inquit|inquit| magister|magister|nom , « sed|sed|conj nōlī|nolo|imp,noli piscem|piscis|acc,decl3 maiōrem|magnus|adj,comp,acc,decl3 facere|facio|inf quam|quam2| erat|sum|esse,impf ! »','All the pupils groaned; but Marcus: "May we write about my fish?" "You may," said the master, "but do not make the fish bigger than it was!"']],
comp:[
['Quid magister singulōs interrogāvit?',['"Quid in fēriīs fēcistī?"','"Ubi habitās?"','"Quot annōs habēs?"'],'v:feriae'],
['Quid Mārcus in fēriīs fēcit?',['Rūs iit, natāvit, piscem cēpit.','Domī mānsit et lēgit.','Rōmam iit et forum vīdit.'],'g:perf'],
['Quid Gāius rogāvit?',['"Quid significat verbum fēriae?"','"Ubi est piscis Sextī?"','"Cūr Sextus nōn audit magistrum?"'],'v:significo'],
['Quōmodo dīcitur "homework" Latīnē?',['Pēnsum.','Fēriae.','Sententia.'],'v:pensum']],
form:[
['Quid in fēriīs ___, Mārce?',['fēcistī','facis','faciēs'],'g:perf','What did you do in the holidays, Marcus?'],
['Nōn ___, magister.',['intellēxī','intellegō','intellegit'],'g:v1s','I did not understand, master.'],
['Quōmodo ___ Latīnē "homework"?',['dīcitur','dīcit','dīcunt'],'g:pass3','How do you say homework in Latin?'],
['Hodiē pēnsum vōbīs ___.',['dabō','dabit','dedī'],'g:fut','Today I shall give you homework.']],
prod:[
['Rogā magistrum quid verbum significet. (quid significat)',[['quid'],['significat']],'Quid significat hoc verbum?','v:significo','Ask the master what a word means.'],
['Rogā ut iterum dīcat. (iterum, quaesō)',[['iterum'],['quaeso']],'Iterum dīc, quaesō!','v:quaeso','Ask him to say it again.'],
['Dīc quid herī fēcerīs. (herī)',[['heri']],'Herī domī mānsī.','g:perf','Say what you did yesterday.']]});

B('castra').parts.push({title:'Agmen',cap0:33,svg:SVGc2,
sents:[
['Cum|cum|cumsubj castra|castra|accpl mōta|moveo|ppp,nompl essent|sum|esse,subjimpf,subjplpf,cumsubj , legiō|legio|nom,decl3 longō|longus|adj,abl agmine|agmen|abl,neut3 iter|iter|acc,neut3 faciēbat|facio|v3s,impf : prīmī|primus|adj,nompl,ordn ībant|eo|v3p,impf explōrātōrēs|explorator|nompl,decl3 , deinde|deinde| mīlitēs|miles|nompl,decl3 , postrēmō|postremo| impedīmenta|impedimenta|nompl in|in|inabl mūlīs|mulus|ablpl et|et|conj carrīs|carrus|ablpl .','When the camp had been struck, the legion marched in a long column: first went the scouts, then the soldiers, last the baggage on mules and wagons.'],
['Mīles|miles|nom,decl3 Rōmānus|romanus|adj,nom nōn|non| sōlum|solum| arma|arma|accpl sua|suus|adj,accpl,suus , sed|sed|conj etiam|etiam| cibum|cibus|acc et|et|conj vāsa|vas|accpl,neut3 et|et|conj pālum|palus|acc portābat|porto|v3s,impf , ut|ut2|ut,seq vesperī|vesperi| castra|castra|accpl mūnīre|munio|inf posset|possum|poss,v3s,subjimpf,ut,seq ; itaque|itaque| mīlitēs|miles|nompl,decl3 " mūlōs|mulus|accpl Mariānōs|marianus|adj,accpl " sē|se|acc,pers ipsōs|ipse|accpl rīdentēs|rideo|ptcpres,nompl vocābant|voco|v3p,impf .','A Roman soldier carried not only his weapons but also food, cooking pots and a stake, so that in the evening he could fortify the camp; so the soldiers, laughing, called themselves "Marius\'s mules".'],
['Merīdiē|meridie| , cum|cum|cumsubj vīgintī|viginti|num mīlia|milia|accpl passuum|passus2|gen,decl4 iam|iam| fēcissent|facio|v3p,subjplpf,cumsubj , explōrātōrēs|explorator|nompl,decl3 revertērunt|reverto|v3p,perf et|et|conj lēgātō|legatus|dat nūntiāvērunt|nuntio|v3p,perf flūmen|flumen|acc,neut3,indst lātum|latus2|adj,acc,indst ante|ante|adacc agmen|agmen|acc,adacc,neut3 esse|sum|inf,indst , sed|sed|conj vadum|vadum|acc,indst nōn|non| procul|procul| inventum|invenio|ppp,acc,indst esse|sum|inf,indst .','At midday, when they had already covered twenty miles, the scouts returned and reported to the officer that there was a wide river ahead of the column, but that a ford had been found not far off.'],
['Lēgātus|legatus|nom , quī|qui|nom,rel timēbat|timeo|v3s,impf nē|ne3|fear hostēs|hostis|nompl,decl3 in|in|inabl rīpā|ripa|inabl alterā|alter|adj,abl latērent|lateo|v3p,subjimpf,fear , equitēs|eques|accpl,decl3 prīmōs|primus|adj,accpl trānsīre|transeo|inf iussit|iubeo|v3s,perf ; sī|si|condirr hostēs|hostis|nompl,decl3 ibi|ibi| fuissent|sum|esse,subjplpf,condirr , equitēs|eques|nompl,decl3 eōs|is|accpl,isea vīdissent|video|v3p,subjplpf,condirr .','The officer, who was afraid that enemies were hiding on the other bank, ordered the cavalry to cross first; if there had been enemies there, the cavalry would have seen them.'],
['Equitibus|eques|ablpl,ablabs,decl3 incolumibus|incolumis|adj,ablpl,ablabs,decl3 reversīs|reverto|ppp,ablpl,ablabs , tōta|totus|adj,nom legiō|legio|nom,decl3 vadum|vadum|acc trānsiit|transeo|v3s,perf ; aqua|aqua|nom mīlitibus|miles|dat,decl3 ad|ad|adacc pectus|pectus|acc,adacc,neut3 pertinēbat|pertineo|v3s,impf , et|et|conj arma|arma|accpl suprā|supra| caput|caput|acc,neut3 tenenda|teneo|gerv,pass,nompl erant|sum|esse,impf,v3p .','When the cavalry had returned unharmed, the whole legion crossed the ford; the water reached the soldiers up to the chest, and their weapons had to be held above their heads.'],
['Subitō|subito| ex|ex|prepabl silvā|silva|abl,prepabl clāmor|clamor|nom,decl3 ortus|orior|dep,deptemp,ppp,nom est|sum|esse,perfpass : hostēs|hostis|nompl,decl3 ! Lēgātus|legatus|nom statim|statim| aciem|acies|acc,decl5 īnstruī|instruo|inf,pass iussit|iubeo|v3s,perf , et|et|conj tuba|tuba|nom signum|signum|acc proeliī|proelium|gen dedit|do|v3s,perf .','Suddenly a shout rose from the forest: the enemy! The officer at once ordered the battle line to be drawn up, and the trumpet gave the signal for battle.'],
['Sed|sed|conj hostēs|hostis|nompl,decl3 , cum|cum|cumsubj aciem|acies|acc,decl5 Rōmānam|romanus|adj,acc tam|tam| celeriter|celeriter|adv īnstrūctam|instruo|ppp,acc vīdissent|video|v3p,subjplpf,cumsubj , in|in|adacc silvam|silva|acc,adacc fūgērunt|fugio|v3p,perf ; et|et|conj legiō|legio|nom,decl3 , nūllō|nullus|adj,abl,ablabs mīlite|miles|abl,ablabs,decl3 āmissō|amitto|ppp,abl,ablabs , vesperī|vesperi| nova|novus|adj,accpl castra|castra|accpl posuit|pono|v3s,perf .','But the enemy, when they had seen the Roman line drawn up so quickly, fled into the forest; and the legion, without losing a single soldier, pitched a new camp in the evening.']],
comp:[
['Quī prīmī in agmine ībant?',['Explōrātōrēs.','Impedīmenta.','Lēgātus.'],'v:explorator'],
['Cūr mīlitēs "mūlī Mariānī" vocābantur?',['Multa sēcum portābant.','Mūlōs dūcēbant.','Tardē ībant.'],'v:mulus'],
['Quid explōrātōrēs nūntiāvērunt?',['Flūmen ante agmen esse, sed vadum inventum esse.','Hostēs trāns flūmen in silvam fūgisse.','Castra hostium in rīpā alterā capta esse.'],'g:indst'],
['Cūr lēgātus equitēs prīmōs trānsīre iussit?',['Timēbat nē hostēs in rīpā alterā latērent.','Equī celeriōrēs quam peditēs erant.','Peditēs fessī et aegrī erant.'],'g:fear'],
['Quid fēcērunt hostēs cum aciem vīdissent?',['In silvam fūgērunt.','Pugnāvērunt.','Pācem petīvērunt.'],'g:cumsubj']],
form:[
['Cum vīgintī mīlia passuum ___, explōrātōrēs revertērunt.',['fēcissent','facerent','fēcērunt'],'g:cumsubj','When they had covered twenty miles, the scouts returned.'],
['Sī hostēs ibi fuissent, equitēs eōs ___.',['vīdissent','vidērent','vīdērunt'],'g:condirr','If there had been enemies there, the cavalry would have seen them.'],
['Arma suprā caput ___ erant.',['tenenda','tenēre','tenentia'],'g:gerv','The weapons had to be held above their heads.'],
['Nūllō mīlite ___, legiō castra posuit.',['āmissō','āmittēns','āmissum'],'g:ablabs','Without losing a soldier, the legion pitched camp.']],
prod:[
['Quid lēgātus iussit cum clāmor ortus est? (aciem īnstruī)',[['aciem'],['instrui']],'Aciem īnstruī iussit.','v:acies','What did the officer order when the shout rose?'],
['Quantum itineris fēcerant merīdiē? (vīgintī mīlia passuum)',[['viginti'],['milia'],['passuum']],'Vīgintī mīlia passuum fēcerant.','v:passus2','How far had they marched by midday?']]});
})();
