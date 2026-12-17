/* Latina Viva: chapters XII–XIV, third sections (filling the structure inventory). Original text. */
(function(){
const M=window.LV_MORE;if(!M)return;
Object.assign(M.lex,{
kalendae:['Kalendae, -ārum f.','diēs prīmus mēnsis','the Kalends (1st day of the month)'],
nonae:['Nōnae, -ārum f.','diēs quīntus vel septimus mēnsis','the Nones (5th or 7th)'],
idus:['Īdūs, -uum f.','diēs tertius decimus vel quīntus decimus mēnsis','the Ides (13th or 15th)'],
vel:['vel','aut (quod tibi placet)','or'],
quintus:['quīntus, -a, -um','V (ōrdō)','fifth'],
decimus:['decimus, -a, -um','X (ōrdō)','tenth'],
utrum:['utrum … an …?','duās rēs rogat','(whether) … or …?'],
an:['an','aut (in interrogātiōne)','or (in questions)'],
vigilo:['vigilō, -āre','nōn dormīre','be awake'],
quartus:['quārtus, -a, -um','IV (ōrdō)','fourth'],
sextus2:['sextus, -a, -um','VI','sixth']
});
Object.assign(M.gr,{dies:['Roman dates','Kalendae, Nōnae, Īdūs; Kalendīs Mārtiīs, ante diem quīntum Nōnās Mārtiās.',2]});
Object.assign(M.ln=M.ln||{},{dies:'Diēs Rōmānī: Kalendae, Nōnae, Īdūs'});
const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c12',{title:'Quid mīles fert?',
sents:[
['Postrīdiē|postridie| Sextus|sextus|nom mīles|miles|nom,decl3 cum|cum|prepabl aliīs|alius|adj,ablpl mīlitibus|miles|abl,ablpl,prepabl,decl3 ad|ad|adacc portum|portus|acc,adacc,decl4 venit|venio|v3s .','The next day Sextus the soldier comes to the harbour with other soldiers.'],
['Mīlitēs|miles|nompl,decl3 gladiōs|gladius|accpl , scūta|scutum|accpl , hastās|hasta|accpl ferunt|fero|v3p ; Sextus|sextus|nom scūtum|scutum|acc magnum|magnus|adj,acc fert|fero|v3s .','The soldiers carry swords, shields and spears; Sextus carries a big shield.'],
['Gāius|gaius|nom rogat|rogo|v3s : « Cūr|cur| mīles|miles|nom,decl3 tam|tam| grave|gravis|adj,acc,neut3 scūtum|scutum|acc fert|fero|v3s ? » « Quia|quia| scūtum|scutum|nom mīlitem|miles|acc,decl3 ab|ab|prepabl hostium|hostis|gen,decl3 gladiīs|gladius|abl,ablpl,prepabl dēfendit|defendo|v3s . »','Gaius asks: "Why does a soldier carry such a heavy shield?" "Because the shield protects the soldier from the swords of the enemies."'],
['Sextus|sextus|nom scūtum|scutum|acc in|in|inabl terrā|terra|inabl pōnit|pono|v3s : « Scūtum|scutum|nom gravius|gravis|adj,comp est|sum|esse quam|quam2| gladius|gladius|nom ligneus|ligneus|adj Gāiī|gaius|gen ! »','Sextus puts the shield on the ground: "The shield is heavier than Gaius\'s wooden sword!"'],
['Gāius|gaius|nom scūtum|scutum|acc ferre|fero|inf nōn|non|conj potest|possum|poss : scūtum|scutum|nom gravius|gravis|adj,comp est|sum|esse quam|quam2| puer|puer|nom !','Gaius cannot carry the shield: the shield is heavier than the boy!'],
['Tum|tum| nautae|nauta|nompl veniunt|venio|v3p , quī|qui|nompl,rel piscēs|piscis|accpl,decl3 et|et|conj aquam|aqua|acc in|in|inabl nāvem|navis|acc,decl3 ferunt|fero|v3p .','Then sailors come, who carry fish and water onto the ship.'],
['Sextus|sextus|nom dīcit|dico|v3s nautās|nauta|accpl,indst fortēs|fortis|adj,accpl,decl3 esse|sum|inf,indst , sed|sed|conj mīlitēs|miles|accpl,indst,decl3 fortiōrēs|fortis|adj,comp esse|sum|inf,indst .','Sextus says that sailors are brave, but soldiers braver.'],
['Nauta|nauta|nom rīdet|rideo|v3s : « Vīta|vita|nom nautae|nauta|gen nōn|non|conj facilior|facilis|adj,comp est|sum|esse quam|quam2| vīta|vita|nom mīlitis|miles|gen,decl3 : nauta|nauta|nom nōn|non|conj sōlum|solum| cum|cum|prepabl hominibus|homo|abl,ablpl,prepabl,decl3 , sed|sed|conj etiam|etiam| cum|cum|prepabl marī|mare|abl,prepabl,neut3 pugnat|pugno|v3s ! »','A sailor laughs: "A sailor\'s life is not easier than a soldier\'s: a sailor fights not only with men but also with the sea!"'],
['Exercitus|exercitus|nom,decl4 Rōmānus|romanus|adj magnus|magnus|adj est|sum|esse , et|et|conj impetus|impetus|nom,decl4 exercitūs|exercitus|gen,decl4 fortis|fortis|adj,decl3 est|sum|esse .','The Roman army is big, and the attack of the army is strong.'],
['Sextus|sextus|nom Gāiō|gaius|dat dē|de| exercitū|exercitus|abl,decl4 nārrat|narro|v3s : « In|in|inabl exercitū|exercitus|inabl,decl4 Rōmānō|romanus|adj,inabl sunt|sum|esse peditēs|pedes|nompl,decl3 et|et|conj equitēs|eques|nompl,decl3 . »','Sextus tells Gaius about the army: "In the Roman army there are foot soldiers and horsemen."'],
['« Equitēs|eques|nompl,decl3 hastās|hasta|accpl longās|longus|adj,accpl ferunt|fero|v3p ; peditēs|pedes|nompl,decl3 gladiōs|gladius|accpl et|et|conj scūta|scutum|accpl graviōra|gravis|adj,comp ferunt|fero|v3p . »','"The horsemen carry long spears; the foot soldiers carry swords and heavier shields."'],
['« Dux|dux|nom,decl3 exercitūs|exercitus|gen,decl4 equum|equus|acc album|albus|adj,acc habet|habeo|v3s ; equus|equus|nom fortis|fortis|adj,decl3 ducem|dux|acc,decl3 fert|fero|v3s . »','"The general of the army has a white horse; a strong horse carries the general."'],
['Subitō|subito| Ferōx|ferox|nom gladium|gladius|acc ligneum|ligneus|adj,acc Gāiī|gaius|gen in|in|inabl ōre|os|inabl,neut3 fert|fero|v3s et|et|conj in|in|inabl hortum|hortus|acc currit|curro|v3s .','Suddenly Ferox carries Gaius\'s wooden sword in his mouth and runs into the garden.'],
['Sextus|sextus|nom rīdet|rideo|v3s : « Ferōx|ferox|nom fortior|fortis|adj,comp est|sum|esse quam|quam2| mīles|miles|nom,decl3 : gladium|gladius|acc hostis|hostis|gen,decl3 fert|fero|v3s ! »','Sextus laughs: "Ferox is braver than a soldier: he carries off the enemy\'s sword!"'],
['Vesperī|vesperi| mīlitēs|miles|nompl,decl3 Rōmam|roma|acc,town eunt|eo|v3p ; Gāius|gaius|nom mīlitēs|miles|accpl,decl3 spectat|specto|v3s , quī|qui|nompl,rel scūta|scutum|accpl et|et|conj hastās|hasta|accpl ferunt|fero|v3p .','In the evening the soldiers go to Rome; Gaius watches the soldiers, who carry shields and spears.']],
comp:[
['Quid Sextus fert?',['Scūtum magnum.','Piscēs.','Gladium ligneum.'],'v:fero'],
['Cūr mīles scūtum fert?',['Quia scūtum eum ab hostium gladiīs dēfendit.','Quia scūtum levius est quam gladius ligneus.','Quia dux exercitūs scūtum nōn habet.'],'g:gen g:decl3'],
['Quid Sextus dīcit dē nautīs et mīlitibus?',['Nautās fortēs, mīlitēs fortiōrēs esse.','Nautās fortiōrēs esse quam mīlitēs.','Nautās et mīlitēs nōn fortēs esse.'],'g:comp g:indst'],
['Quid peditēs ferunt?',['Gladiōs et scūta.','Hastās longās.','Piscēs.'],'v:fero'],
['Quid Ferōx in ōre fert?',['Gladium ligneum Gāiī.','Hastam longam Sextī.','Scūtum magnum mīlitis.'],'v:fero']],
form:[
['Mīlitēs scūta ___.',['ferunt','fert','ferre'],'v:fero','The soldiers carry shields.'],
['Gāius scūtum ___ nōn potest.',['ferre','fert','ferunt'],'v:fero g:inf','Gaius cannot carry the shield.'],
['Scūtum ___ est quam gladius.',['gravius','gravior','gravis'],'g:comp','The shield is heavier than the sword.'],
['Impetus ___ fortis est.',['exercitūs','exercitus','exercituum'],'g:decl4 g:gen','The army\'s attack is strong.'],
['Scūtum mīlitem ab ___ gladiīs dēfendit.',['hostium','hostēs','hostibus'],'g:gen g:decl3','The shield protects the soldier from the enemies\' swords.']],
prod:[
['Quid equitēs ferunt?',[['hastas']],'Equitēs hastās longās ferunt.','v:fero','What do the horsemen carry?'],
['Estne vīta nautae facilior quam vīta mīlitis?',[['non','facilior']],'Vīta nautae nōn facilior est quam vīta mīlitis.','g:comp','Is a sailor\'s life easier than a soldier\'s?']]});

P('c13',{title:'Kalendae, Nōnae, Īdūs',
sents:[
['Annus|annus|nom Rōmānus|romanus|adj duodecim|duodecim|num mēnsēs|mensis|accpl,decl3 habet|habeo|v3s ; in|in|inabl omnī|omnis|adj,inabl mēnse|mensis|inabl,decl3 sunt|sum|esse trēs|tres|num diēs|dies|nompl,decl5 clārī|clarus|adj,nompl : Kalendae|kalendae|nompl,dies , Nōnae|nonae|nompl,dies , Īdūs|idus|nompl,decl4,dies .','The Roman year has twelve months; in every month there are three famous days: the Kalends, the Nones, the Ides.'],
['Kalendae|kalendae|nompl,dies sunt|sum|esse diēs|dies|nom,decl5 prīmus|primus|adj,ordn mēnsis|mensis|gen,decl3 ; Nōnae|nonae|nompl,dies sunt|sum|esse diēs|dies|nom,decl5 quīntus|quintus|adj,ordn vel|vel| septimus|septimus|adj,ordn .','The Kalends are the first day of the month; the Nones are the fifth or the seventh day.'],
['Īdūs|idus|nompl,decl4,dies sunt|sum|esse diēs|dies|nom,decl5 tertius|tertius|adj,ordn decimus|decimus|adj,ordn vel|vel| quīntus|quintus|adj,ordn decimus|decimus|adj,ordn .','The Ides are the thirteenth or the fifteenth day.'],
['In|in|inabl mēnse|mensis|inabl,decl3 Mārtiō|martius|adj,inabl Nōnae|nonae|nompl,dies sunt|sum|esse diēs|dies|nom,decl5 septimus|septimus|adj,ordn , Īdūs|idus|nompl,decl4,dies diēs|dies|nom,decl5 quīntus|quintus|adj,ordn decimus|decimus|adj,ordn .','In the month of March the Nones are the seventh day, the Ides the fifteenth.'],
['Gāius|gaius|nom rogat|rogo|v3s : « Quandō|quando| est|sum|esse diēs|dies|nom,decl5 nātālis|natalis|adj,decl3 meus|meus|adj ? » Avus|avus|nom : « Ante|ante| diem|dies|acc,decl5,dies quīntum|quintus|adj,ordn,acc Nōnās|nonae|accpl,dies Mārtiās|martius|adj,accpl . »','Gaius asks: "When is my birthday?" Grandfather: "On the fifth day before the Nones of March."'],
['Gāius|gaius|nom : « Quid|quis| ? Diēs|dies|nom,decl5 tertius|tertius|adj,ordn mēnsis|mensis|gen,decl3 est|sum|esse ‹ diēs|dies|nom,decl5 quīntus|quintus|adj,ordn › ? Difficile|difficilis|adj,neut3 est|sum|esse ! »','Gaius: "What? The third day of the month is the \'fifth day\'? That is hard!"'],
['Avus|avus|nom rīdet|rideo|v3s : « Rōmānī|romanus|adj,nompl diēs|dies|accpl,decl5 ad|ad|adacc Kalendās|kalendae|accpl,adacc,dies , Nōnās|nonae|accpl,dies , Īdūs|idus|accpl,decl4,dies numerant|numero|v3p : diēs|dies|nom,decl5 tertius|tertius|adj,ordn , quārtus|quartus|adj,ordn , quīntus|quintus|adj,ordn , sextus|sextus3|adj,ordn , septimus|septimus|adj,ordn – Nōnae|nonae|nompl,dies ! »','Grandfather laughs: "The Romans count the days towards the Kalends, Nones and Ides: the third, fourth, fifth, sixth, seventh day – the Nones!"'],
['« Diēs|dies|nom,decl5 nātālis|natalis|adj,decl3 Claudiae|claudia|gen est|sum|esse Īdibus|idus|abl,time,decl4,dies Iānuāriīs|ianuarius|adj,abl , diē|dies|abl,time,decl5 tertiō|tertius|adj,ordn,abl decimō|decimus|adj,ordn,abl mēnsis|mensis|gen,decl3 Iānuāriī|ianuarius|adj,gen . »','"Claudia\'s birthday is on the Ides of January, the thirteenth day of the month of January."'],
['« Kalendīs|kalendae|abl,time,dies Februāriīs|februarius|adj,abl mēnsis|mensis|nom,decl3 secundus|secundus|adj,ordn incipit|incipio|v3s . »','"On the Kalends of February the second month begins."'],
['Hōrā|hora|abl,time prīmā|primus|adj,ordn,abl vel|vel| secundā|secundus|adj,ordn,abl Titus|titus|nom ad|ad|adacc mare|mare|acc,adacc,neut3 it|eo|v3s ; hōrā|hora|abl,time septimā|septimus|adj,ordn,abl redit|redeo|v3s .','At the first or second hour Titus goes to the sea; at the seventh hour he comes back.'],
['Hieme|hiems|abl,time,decl3 diēs|dies|nompl,decl5 brevēs|brevis|adj,nompl,decl3 sunt|sum|esse , noctēs|nox|nompl,decl3 longae|longus|adj,nompl ; aestāte|aestas|abl,time,decl3 diēs|dies|nompl,decl5 longiōrēs|longus|adj,comp sunt|sum|esse quam|quam2| noctēs|nox|nompl,decl3 .','In winter the days are short and the nights long; in summer the days are longer than the nights.'],
['Iānuārius|ianuarius|nom mēnsis|mensis|nom,decl3 frīgidissimus|frigidus|adj,sup est|sum|esse ; Iānuāriō|ianuarius|abl,time vel|vel| Februāriō|februarius|abl,time nix|nix|nom,decl3 ē|ex|prepabl caelō|caelum|abl,prepabl cadit|cado|v3s .','January is the coldest month; in January or February snow falls from the sky.'],
['« Quot|quot| diēs|dies|accpl,decl5 habet|habeo|v3s mēnsis|mensis|nom,decl3 Februārius|februarius|adj ? » « Vīgintī|viginti|num octō|octo|num ; cēterī|ceteri|adj,nompl mēnsēs|mensis|nompl,decl3 trīgintā|triginta|num vel|vel| ūnum|unus|num,acc et|et|conj trīgintā|triginta|num diēs|dies|accpl,decl5 habent|habeo|v3p . »','"How many days does the month of February have?" "Twenty-eight; the other months have thirty or thirty-one days."'],
['Gāius|gaius|nom nōn|non|conj diēs|dies|accpl,decl5 , sed|sed|conj hōrās|hora|accpl ad|ad|adacc diem|dies|acc,adacc,decl5 nātālem|natalis|adj,acc,decl3 suum|suus|adj,acc,suus numerat|numero|v3s !','Gaius counts not the days but the hours to his birthday!'],
['Ferōx|ferox|nom neque|neque| Kalendās|kalendae|accpl,dies neque|neque| Īdūs|idus|accpl,decl4,dies scit|scio|v3s : sōlum|solum| hōram|hora|acc cibī|cibus|gen scit|scio|v3s !','Ferox knows neither the Kalends nor the Ides: he knows only the hour of his food!']],
comp:[
['Quī sunt trēs diēs clārī in omnī mēnse?',['Kalendae, Nōnae, Īdūs.','Hōra prīma, secunda, tertia.','Hiems, aestās, autumnus.'],'g:dies'],
['Quī diēs sunt Kalendae?',['Diēs prīmus mēnsis.','Diēs septimus.','Diēs ultimus annī.'],'g:dies'],
['Quandō est diēs nātālis Gāiī?',['Ante diem quīntum Nōnās Mārtiās.','Īdibus Iānuāriīs, diē tertiō decimō.','Kalendīs Mārtiīs, diē prīmō mēnsis.'],'g:dies'],
['Quandō est diēs nātālis Claudiae?',['Īdibus Iānuāriīs.','Nōnīs Mārtiīs.','Kalendīs Iānuāriīs.'],'g:dies g:time'],
['Quid Ferōx scit?',['Sōlum hōram cibī.','Kalendās et Īdūs.','Omnēs diēs.'],'v:scio']],
form:[
['Nōnae sunt diēs quīntus ___ septimus.',['vel','et','nec'],'v:vel','The Nones are the fifth or the seventh day.'],
['___ Februāriīs mēnsis secundus incipit.',['Kalendīs','Kalendae','Kalendās'],'g:dies g:time','On the Kalends of February the second month begins.'],
['Hōrā ___ Titus redit.',['septimā','septima','septimam'],'g:time g:ordn','At the seventh hour Titus comes back.'],
['Iānuārius mēnsis ___ est.',['frīgidissimus','frīgidior','frīgidus'],'g:sup','January is the coldest month.'],
['Aestāte diēs ___ sunt quam noctēs.',['longiōrēs','longior','longissimī'],'g:comp','In summer the days are longer than the nights.']],
prod:[
['Quī diēs sunt Īdūs mēnsis Mārtiī?',[['quintus','decimus']],'Īdūs Mārtiae sunt diēs quīntus decimus.','g:dies','Which day are the Ides of March?'],
['Quot diēs habet mēnsis Februārius?',[['viginti','octo']],'Mēnsis Februārius vīgintī octō diēs habet.','g:num','How many days does February have?']]});

P('c14',{title:'Utrum dormit an vigilat?',
sents:[
['Nox|nox|nom,decl3 est|sum|esse ; Claudia|claudia|nom frātrem|frater|acc,decl3 in|in|inabl lectō|lectus|inabl iacentem|iaceo|acc,ptcpres videt|video|v3s .','It is night; Claudia sees her brother lying in bed.'],
['Claudia|claudia|nom cōgitat|cogito|v3s : « Utrum|utrum| frāter|frater|nom,decl3 dormit|dormio|v3s an|an| vigilat|vigilo|v3s ? »','Claudia wonders: "Is my brother asleep or awake?"'],
['Ad|ad|adacc lectum|lectus|acc,adacc frātris|frater|gen,decl3 dormientis|dormio|gen,ptcpres it|eo|v3s et|et|conj puerō|puer|dat dormientī|dormio|dat,ptcpres mālum|malum|acc ostendit|ostendo|v3s .','She goes to her sleeping brother\'s bed and shows the sleeping boy an apple.'],
['Gāius|gaius|nom oculōs|oculus|accpl aperit|aperio|v3s : « Utrum|utrum| illud|ille|nom,hic mālum|malum|nom mihi|ego|dat,pers est|sum|esse an|an| tibi|tu|dat,pers ? »','Gaius opens his eyes: "Is that apple for me or for you?"'],
['Claudia|claudia|nom : « Mālum|malum|nom nōn|non|conj tibi|tu|dat,pers , sed|sed|conj mihi|ego|dat,pers est|sum|esse ! Mālum|malum|nom nōn|non|conj puerō|puer|dat dormientī|dormio|dat,ptcpres , sed|sed|conj puellae|puella|dat vigilantī|vigilo|dat,ptcpres est|sum|esse ! »','Claudia: "The apple is not for you, but for me! The apple is not for a sleeping boy, but for a girl who is awake!"'],
['Gāius|gaius|nom surgit|surgo|v3s et|et|conj ad|ad|adacc sorōrem|soror|acc,adacc,decl3 currentem|curro|acc,ptcpres currit|curro|v3s .','Gaius gets up and runs after his running sister.'],
['Ferōx|ferox|nom , quī|qui|nom,rel sub|sub| lectō|lectus|abl iacet|iaceo|v3s , līberōs|liberi|accpl currentēs|curro|accpl,ptcpres audit|audio|v3s atque|atque| lātrat|latro|v3s .','Ferox, who is lying under the bed, hears the children running and barks.'],
['Aurēlia|aurelia|nom , vōcem|vox|acc,decl3 canis|canis|gen,decl3 lātrantis|latro|gen,ptcpres audiēns|audio|nom,ptcpres , in|in|inabl cubiculum|cubiculum|acc intrat|intro|v3s .','Aurelia, hearing the voice of the barking dog, comes into the bedroom.'],
['« Utrum|utrum| hīc|hic2| lūdus|ludus|nom est|sum|esse an|an| cubiculum|cubiculum|nom ? » rogat|rogo|v3s māter|mater|nom,decl3 īrāta|iratus|adj .','"Is this a playground or a bedroom?" asks their angry mother.'],
['Gāius|gaius|nom : « Claudia|claudia|nom mihi|ego|dat,pers mālum|malum|acc nōn|non|conj dat|do|v3s ! » Claudia|claudia|nom : « Mālum|malum|nom mihi|ego|dat,pers est|sum|esse , nōn|non|conj tibi|tu|dat,pers ! »','Gaius: "Claudia won\'t give me the apple!" Claudia: "The apple is mine, not yours!"'],
['Aurēlia|aurelia|nom mālum|malum|acc ā|ab|prepabl līberīs|liberi|abl,ablpl,prepabl rīdentibus|rideo|abl,ablpl,ptcpres sūmit|sumo|v3s : « Hoc|hic|nom,hic mālum|malum|nom neque|neque| tibi|tu|dat,pers neque|neque| tibi|tu|dat,pers est|sum|esse , sed|sed|conj mihi|ego|dat,pers ! »','Aurelia takes the apple from the laughing children: "This apple is neither for you nor for you, but for me!"'],
['Tum|tum| māter|mater|nom,decl3 līberōs|liberi|accpl in|in|inabl lectīs|lectus|inabl,ablpl iacentēs|iaceo|accpl,ptcpres relinquit|relinquo|v3s : « Dormīte|dormio|impl ! »','Then their mother leaves the children lying in their beds: "Sleep!"'],
['Gāius|gaius|nom sorōrī|soror|dat,decl3 dīcit|dico|v3s : « Utrum|utrum| māter|mater|nom,decl3 mālum|malum|acc edit|edo|v3s an|an| Ferōcī|ferox|dat,decl3 dat|do|v3s ? »','Gaius says to his sister: "Is mother eating the apple, or giving it to Ferox?"'],
['Mox|mox| in|in|inabl ātriō|atrium|inabl canis|canis|nom,decl3 mālum|malum|acc edēns|edo|nom,ptcpres vidētur|video|pass3 : māter|mater|nom,decl3 mālum|malum|acc Ferōcī|ferox|dat,decl3 dat|do|v3s !','Soon the dog is seen in the atrium eating the apple: mother gives the apple to Ferox!'],
['Claudia|claudia|nom rīdet|rideo|v3s : « Mālum|malum|nom nec|nec| mihi|ego|dat,pers nec|nec| tibi|tu|dat,pers , sed|sed|conj canī|canis|dat,decl3 est|sum|esse ! »','Claudia laughs: "The apple is neither for me nor for you, but for the dog!"']],
comp:[
['Quid Claudia cōgitat?',['«Utrum frāter dormit an vigilat?»','«Utrum māter mālum edit an dat?»','«Cūr Ferōx sub lectō lātrat?»'],'v:utrum'],
['Quid Claudia puerō dormientī ostendit?',['Mālum.','Ānulum.','Librum.'],'g:ptcpres g:dat'],
['Cuius vōcem Aurēlia audit?',['Canis lātrantis.','Gāiī dormientis.','Titī venientis.'],'g:ptcpres g:gen'],
['Quid Aurēlia rogat?',['Utrum hīc lūdus est an cubiculum.','Utrum Gāius dormiat an vigilet.','Ubi Ferōx sit et cūr lātret.'],'v:utrum'],
['Cui māter mālum dat?',['Ferōcī.','Claudiae.','Gāiō.'],'g:dat']],
form:[
['Claudia frātrem in lectō ___ videt.',['iacentem','iacēns','iacentis'],'g:ptcpres','Claudia sees her brother lying in bed.'],
['Ad lectum frātris ___ it.',['dormientis','dormientem','dormiēns'],'g:ptcpres g:gen','She goes to her sleeping brother\'s bed.'],
['___ frāter dormit an vigilat?',['Utrum','Num','Cūr'],'v:utrum','Is my brother asleep or awake?'],
['Mālum nōn tibi, sed ___ est!',['mihi','mē','ego'],'g:pers g:dat','The apple is not for you, but for me!'],
['Aurēlia vōcem canis ___ audit.',['lātrantis','lātrantem','lātrāns'],'g:ptcpres g:gen','Aurelia hears the voice of the barking dog.']],
prod:[
['Utrum Gāius dormit an vigilat?',[['vigilat']],'Gāius vigilat; nōn dormit.','v:utrum','Is Gaius asleep or awake?'],
['Cui est mālum?',[['cani'],['feroci']],'Mālum canī est.','g:dat','Whose is the apple?']]});
})();
