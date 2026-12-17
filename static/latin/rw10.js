/* Latina Viva: chapters XIII–XVII, fourth sections (longer sentences). Original text. */
(function(){
const M=window.LV_MORE;if(!M)return;
Object.assign(M.lex,{
iunius:['Iūnius, -a, -um','mēnsis sextus','June'],
milia:['mīlia, -ium n.','plūs quam mīlle: duo mīlia','thousands'],
leviter:['leviter','levī modō','lightly'],
orior:['orior, orīrī','surgere (dē sōle)','rise']
});
const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c13',{title:'Hiems et aestās',
sents:[
['Hieme|hiems|abl,time,decl3 diēs|dies|nompl,decl5 brevissimī|brevis|adj,sup sunt|sum|esse et|et|conj noctēs|nox|nompl,decl3 longissimae|longus|adj,sup , quia|quia| sōl|sol|nom,decl3 paucās|paucus|adj,accpl hōrās|hora|accpl,time in|in|inabl caelō|caelum|inabl lūcet|luceo|v3s .','In winter the days are very short and the nights very long, because the sun shines in the sky for few hours.'],
['Mēnse|mensis|abl,time,decl3 Iānuāriō|ianuarius|adj,abl , quī|qui|nom,rel frīgidissimus|frigidus|adj,sup est|sum|esse , Titus|titus|nom nōn|non|conj saepe|saepe| in|in|inabl mare|mare|acc,neut3 nāvigat|navigo|v3s , nam|nam| ventus|ventus|nom frīgidior|frigidus|adj,comp est|sum|esse quam|quam2| aestāte|aestas|abl,time,decl3 .','In the month of January, which is the coldest, Titus does not often sail out to sea, for the wind is colder than in summer.'],
['Aurēlia|aurelia|nom dīcit|dico|v3s līberōs|liberi|accpl,indst in|in|inabl casā|casa|inabl manēre|maneo|inf dēbēre|debeo|inf,indst , dum|dum| nix|nix|nom,decl3 ē|ex|prepabl caelō|caelum|abl,prepabl cadit|cado|v3s et|et|conj via|via|nom frīgida|frigidus|adj est|sum|esse .','Aurelia says that the children must stay in the house while snow is falling from the sky and the road is cold.'],
['Gāius|gaius|nom autem|autem| putat|puto|v3s nivem|nix|acc,indst,decl3 pulcherrimam|pulcher|adj,sup,acc,indst esse|sum|inf,indst et|et|conj cum|cum|prepabl Claudiā|claudia|abl,prepabl in|in|inabl hortum|hortus|acc currit|curro|v3s , ubi|ubi| omnia|omnis|adj,nompl,decl3 alba|albus|adj,nompl sunt|sum|esse .','Gaius, however, thinks that the snow is very beautiful and runs with Claudia into the garden, where everything is white.'],
['Līberī|liberi|nompl nivem|nix|acc,decl3 manibus|manus|abl,ablpl,ablmeans,decl4 capiunt|capio|v3p atque|atque| Ferōcem|ferox|acc,decl3 spectant|specto|v3p , quī|qui|nom,rel per|per| nivem|nix|acc,decl3 currit|curro|v3s et|et|conj lātrat|latro|v3s .','The children catch the snow in their hands and watch Ferox, who runs through the snow and barks.'],
['Pūblius|publius|nom , quī|qui|nom,rel ad|ad|adacc fenestram|fenestra|acc,adacc sedet|sedeo|v3s , dīcit|dico|v3s hiemem|hiems|acc,indst,decl3 tempus|tempus|acc,neut3 annī|annus|gen frīgidissimum|frigidus|adj,sup,acc,indst et|et|conj longissimum|longus|adj,sup,acc,indst esse|sum|inf,indst .','Publius, who is sitting at the window, says that winter is the coldest and longest season of the year.'],
['Aestāte|aestas|abl,time,decl3 autem|autem| diēs|dies|nompl,decl5 longiōrēs|longus|adj,comp sunt|sum|esse quam|quam2| noctēs|nox|nompl,decl3 , et|et|conj sōl|sol|nom,decl3 hōrā|hora|abl,time prīmā|primus|adj,ordn,abl iam|iam| in|in|inabl caelō|caelum|inabl clārus|clarus|adj lūcet|luceo|v3s .','In summer, however, the days are longer than the nights, and at the first hour the sun is already shining bright in the sky.'],
['Mēnse|mensis|abl,time,decl3 Iūniō|iunius|adj,abl Titus|titus|nom hōrā|hora|abl,time prīmā|primus|adj,ordn,abl vel|vel| secundā|secundus|adj,ordn,abl ad|ad|adacc mare|mare|acc,adacc,neut3 it|eo|v3s et|et|conj hōrā|hora|abl,time septimā|septimus|adj,ordn,abl cum|cum|prepabl multīs|multus|adj,abl,ablpl piscibus|piscis|abl,ablpl,prepabl,decl3 redit|redeo|v3s .','In the month of June Titus goes to the sea at the first or second hour and comes back at the seventh hour with many fish.'],
['Kalendīs|kalendae|abl,time,dies Mārtiīs|martius|adj,abl , quae|qui|nompl,rel diēs|dies|nom,decl5 prīmus|primus|adj,ordn mēnsis|mensis|gen,decl3 tertiī|tertius|adj,ordn,gen sunt|sum|esse , vēr|ver|nom,neut3 incipit|incipio|v3s et|et|conj rosae|rosa|nompl in|in|inabl hortō|hortus|inabl crēscunt|cresco|v3p .','On the Kalends of March, which are the first day of the third month, spring begins and roses grow in the garden.'],
['Gāius|gaius|nom , cuius|qui|gen,rel diēs|dies|nom,decl5 nātālis|natalis|adj,decl3 est|sum|esse ante|ante| diem|dies|acc,decl5,dies quīntum|quintus|adj,ordn,acc Nōnās|nonae|accpl,dies Mārtiās|martius|adj,accpl , hōrās|hora|accpl numerat|numero|v3s , quia|quia| dōna|donum|accpl exspectat|exspecto|v3s .','Gaius, whose birthday is on the fifth day before the Nones of March, counts the hours, because he is waiting for presents.'],
['Claudia|claudia|nom dīcit|dico|v3s diem|dies|acc,indst,decl5 nātālem|natalis|adj,acc,indst,decl3 suum|suus|adj,acc,suus , quī|qui|nom,rel Īdibus|idus|abl,time,decl4,dies Iānuāriīs|ianuarius|adj,abl est|sum|esse , frīgidiōrem|frigidus|adj,comp,acc,indst esse|sum|inf,indst quam|quam2| diem|dies|acc,decl5 Gāiī|gaius|gen .','Claudia says that her birthday, which is on the Ides of January, is colder than Gaius\'s day.'],
['Avus|avus|nom rīdet|rideo|v3s et|et|conj dīcit|dico|v3s diem|dies|acc,indst,decl5 nātālem|natalis|adj,acc,indst,decl3 semper|semper| laetissimum|laetus|adj,sup,acc,indst esse|sum|inf,indst , hieme|hiems|abl,time,decl3 et|et|conj aestāte|aestas|abl,time,decl3 .','Grandfather laughs and says that a birthday is always very happy, in winter and in summer.'],
['Ferōx|ferox|nom neque|neque| nivem|nix|acc,decl3 neque|neque| sōlem|sol|acc,decl3 timet|timeo|v3s : hieme|hiems|abl,time,decl3 et|et|conj aestāte|aestas|abl,time,decl3 in|in|inabl hortō|hortus|inabl lūdit|ludo|v3s et|et|conj dormit|dormio|v3s .','Ferox fears neither snow nor sun: in winter and in summer he plays and sleeps in the garden.']],
comp:[
['Cūr hieme diēs brevissimī sunt?',['Quia sōl paucās hōrās lūcet.','Quia nix cadit.','Quia Titus nōn nāvigat.'],'g:sup'],
['Quid Gāius putat dē nive?',['Nivem pulcherrimam esse.','Nivem frīgidissimam esse.','Nivem malam esse.'],'g:sup g:indst'],
['Quandō vēr incipit?',['Kalendīs Mārtiīs.','Īdibus Iānuāriīs.','Mēnse Iūniō.'],'g:dies'],
['Quid Claudia dīcit dē diē nātālī suō?',['Eum frīgidiōrem esse quam diem Gāiī.','Eum longiōrem esse quam diem Gāiī.','Eum aestāte esse, mēnse Iūniō.'],'g:comp g:indst']],
form:[
['Hieme noctēs ___ sunt.',['longissimae','longior','longissimus'],'g:sup','In winter the nights are very long.'],
['Aestāte diēs ___ sunt quam noctēs.',['longiōrēs','longissimī','longī'],'g:comp','In summer the days are longer than the nights.'],
['Gāius putat nivem pulcherrimam ___.',['esse','est','sunt'],'g:indst','Gaius thinks the snow is very beautiful.'],
['___ Mārtiīs vēr incipit.',['Kalendīs','Kalendae','Kalendās'],'g:dies g:time','On the Kalends of March spring begins.']],
prod:[
['Quid Pūblius dīcit dē hieme?',[['tempus','frigidissimum'],['frigidissimum']],'Hiemem tempus annī frīgidissimum esse.','g:sup g:indst','What does Publius say about winter?']]});

P('c14',{title:'Uter prīmus surgit?',
sents:[
['Māne|mane| Aurēlia|aurelia|nom , in|in|inabl ātriō|atrium|inabl stāns|sto|nom,ptcpres , līberōs|liberi|accpl in|in|inabl cubiculō|cubiculum|inabl dormientēs|dormio|accpl,ptcpres vocat|voco|v3s : « Surgite|surgo|impl , līberī|liberi|voc ! Sōl|sol|nom,decl3 iam|iam| lūcet|luceo|v3s ! »','In the morning Aurelia, standing in the atrium, calls the children sleeping in the bedroom: "Get up, children! The sun is already shining!"'],
['Gāius|gaius|nom , quī|qui|nom,rel nōndum|nondum| vigilat|vigilo|v3s , vōcem|vox|acc,decl3 mātris|mater|gen,decl3 vocantis|voco|gen,ptcpres nōn|non|conj audit|audio|v3s , sed|sed|conj Claudia|claudia|nom statim|statim| ē|ex|prepabl lectō|lectus|abl,prepabl surgit|surgo|v3s .','Gaius, who is not yet awake, does not hear the voice of his mother calling, but Claudia gets out of bed at once.'],
['Claudia|claudia|nom duās|duo|num,accpl tunicās|tunica|accpl in|in|inabl sellā|sella|inabl iacentēs|iaceo|accpl,ptcpres videt|video|v3s , alteram|alter|adj,acc,uter albam|albus|adj,acc , alteram|alter|adj,acc,uter rubram|ruber|adj,acc .','Claudia sees two tunics lying on the chair, one white, the other red.'],
['« Utra|uter|adj,nom,uter tunica|tunica|nom mihi|ego|dat,pers pulchrior|pulcher|adj,comp est|sum|esse , māter|mater|voc,decl3 : alba|albus|adj an|an| rubra|ruber|adj ? »','"Which tunic is prettier on me, mother: the white or the red?"'],
['Aurēlia|aurelia|nom , fīliam|filia|acc rīdentem|rideo|acc,ptcpres aspiciēns|aspicio|nom,ptcpres , respondet|respondeo|v3s utramque|uterque|adj,acc,uter tunicam|tunica|acc,indst pulchram|pulcher|adj,acc,indst esse|sum|inf,indst , sed|sed|conj albam|albus|adj,acc,indst longiōrem|longus|adj,comp,acc,indst esse|sum|inf,indst .','Aurelia, looking at her laughing daughter, answers that both tunics are pretty, but that the white one is longer.'],
['Tum|tum| Ferōx|ferox|nom in|in|inabl cubiculum|cubiculum|acc currit|curro|v3s et|et|conj puerum|puer|acc dormientem|dormio|acc,ptcpres lambit|lambo|v3s , dum|dum| Claudia|claudia|nom tunicam|tunica|acc albam|albus|adj,acc induit|induo|v3s .','Then Ferox runs into the bedroom and licks the sleeping boy, while Claudia puts on the white tunic.'],
['Gāius|gaius|nom tandem|tandem| oculōs|oculus|accpl aperit|aperio|v3s et|et|conj canem|canis|acc,decl3 in|in|inabl lectō|lectus|inabl stantem|sto|acc,ptcpres videt|video|v3s : « Utrum|utrum| canis|canis|nom,decl3 est|sum|esse an|an| lupus|lupus|nom ? »','At last Gaius opens his eyes and sees the dog standing on the bed: "Is it a dog or a wolf?"'],
['Claudia|claudia|nom , frātrem|frater|acc,decl3 perterritum|perterritus|adj,acc vidēns|video|nom,ptcpres , rīdet|rideo|v3s : « Nōn|non|conj lupus|lupus|nom , sed|sed|conj Ferōx|ferox|nom est|sum|esse , quī|qui|nom,rel tibi|tu|dat,pers dīcit|dico|v3s : Surge|surgo|imp ! »','Claudia, seeing her terrified brother, laughs: "It is not a wolf but Ferox, who is saying to you: Get up!"'],
['Tum|tum| Titus|titus|nom , ex|ex|prepabl hortō|hortus|abl,prepabl veniēns|venio|nom,ptcpres , duo|duo|num māla|malum|accpl portat|porto|v3s , alterum|alter|adj,acc,uter magnum|magnus|adj,acc , alterum|alter|adj,acc,uter parvum|parvus|adj,acc , et|et|conj rogat|rogo|v3s : « Uter|uter|nom,uter līberōrum|liberi|gen prīmus|primus|adj,ordn surgit|surgo|v3s ? »','Then Titus, coming from the garden, carries two apples, one big, the other small, and asks: "Which of the children gets up first?"'],
['Aurēlia|aurelia|nom dīcit|dico|v3s Claudiam|claudia|acc,indst prīmam|primus|adj,ordn,acc surgere|surgo|inf,indst , Gāium|gaius|acc,indst autem|autem| ā|ab|agent cane|canis|abl,agent,decl3 excitārī|excito|inf,pass,indst .','Aurelia says that Claudia gets up first, but that Gaius is woken by the dog.'],
['Itaque|itaque| Titus|titus|nom fīliae|filia|dat surgentī|surgo|dat,ptcpres mālum|malum|acc magnum|magnus|adj,acc dat|do|v3s , fīliō|filius|dat dormientī|dormio|dat,ptcpres parvum|parvus|adj,acc ; neuter|neuter|adj,uter līberōrum|liberi|gen īrātus|iratus|adj est|sum|esse .','So Titus gives the big apple to his daughter, who is getting up, and the small one to his sleeping son; neither of the children is angry.'],
['Gāius|gaius|nom enim|enim| , mālum|malum|acc parvum|parvus|adj,acc edēns|edo|nom,ptcpres , dīcit|dico|v3s sē|se|acc,indst semper|semper| prīmum|primus|adj,ordn,acc surgere|surgo|inf velle|volo|inf,indst .','For Gaius, eating the small apple, says that he always wants to get up first.']],
comp:[
['Quem Aurēlia vocat?',['Līberōs in cubiculō dormientēs.','Titum in hortō labōrantem.','Ferōcem currentem.'],'g:ptcpres'],
['Quid Aurēlia dē tunicīs respondet?',['Utramque pulchram, sed albam longiōrem esse.','Neutram pulchram, sed rubram longiōrem esse.','Utramque parvam, sed rubram pulchriōrem esse.'],'v:uterque g:indst'],
['Quid Gāius videt, oculōs aperiēns?',['Canem in lectō stantem.','Lupum in hortō.','Patrem māla portantem.'],'g:ptcpres'],
['Cui Titus mālum magnum dat?',['Fīliae surgentī.','Fīliō dormientī.','Ferōcī.'],'g:ptcpres g:dat']],
form:[
['Aurēlia līberōs ___ vocat.',['dormientēs','dormientem','dormientibus'],'g:ptcpres','Aurelia calls the sleeping children.'],
['Gāius vōcem mātris ___ nōn audit.',['vocantis','vocantem','vocāns'],'g:ptcpres g:gen','Gaius does not hear the voice of his mother calling.'],
['Titus duo māla portat, ___ magnum, alterum parvum.',['alterum','alter','altera'],'v:alter','Titus carries two apples, one big, the other small.'],
['___ līberōrum īrātus est.',['Neuter','Uter','Uterque'],'v:neuter','Neither of the children is angry.']],
prod:[
['Uter līberōrum prīmus surgit?',[['claudia']],'Claudia prīma surgit.','v:uter','Which of the children gets up first?']]});

P('c15',{title:'Aulus iterum sērō venit',
sents:[
['Postrīdiē|postridie| Aulus|aulus|nom , quī|qui|nom,rel prīmā|primus|adj,ordn,abl hōrā|hora|abl,time in|in|inabl lūdō|ludus|inabl adesse|adsum|inf dēbet|debeo|v3s , iterum|iterum| sērō|sero| venit|venio|v3s .','The next day Aulus, who should be at school at the first hour, comes late again.'],
['Magister|magister|nom , quī|qui|nom,rel discipulōs|discipulus|accpl fābulam|fabula|acc recitantēs|recito|accpl,ptcpres audit|audio|v3s , Aulum|aulus|acc in|in|inabl iānuā|ianua|inabl stantem|sto|acc,ptcpres videt|video|v3s .','The teacher, who is listening to the pupils reciting the story, sees Aulus standing in the doorway.'],
['« Sī|si| iterum|iterum| sērō|sero| venīs|venio|v2s , Aule|aulus|voc , tē|tu|acc,pers virgā|virga|abl,ablmeans pūniō|punio|v1s ; nisi|nisi| rēctē|recte| respondēs|respondeo|v2s , tē|tu|acc,pers nōn|non|conj laudō|laudo|v1s ! »','"If you come late again, Aulus, I punish you with the rod; unless you answer correctly, I do not praise you!"'],
['Aulus|aulus|nom , quī|qui|nom,rel magistrum|magister|acc īrātum|iratus|adj,acc timet|timeo|v3s , respondet|respondeo|v3s sē|se|acc,indst sērō|sero| venīre|venio|inf,indst et|et|conj canem|canis|acc,indst,decl3 suum|suus|adj,acc,suus aegrōtum|aegrotus|adj,acc esse|sum|inf,indst .','Aulus, who fears the angry teacher, answers that he is coming late and that his dog is ill.'],
['Magister|magister|nom autem|autem| putat|puto|v3s Aulum|aulus|acc,indst nōn|non|conj vērum|verus|adj,acc dīcere|dico|inf,indst , nam|nam| Aulus|aulus|nom saepe|saepe| fābulās|fabula|accpl nārrat|narro|v3s .','The teacher, however, thinks that Aulus is not telling the truth, for Aulus often tells stories.'],
['« Nisi|nisi| vērum|verus|adj,acc dīcis|dico|v2s , Aule|aulus|voc , in|in|inabl sellā|sella|inabl tuā|tuus|adj,inabl nōn|non|conj sedēs|sedeo|v2s , sed|sed|conj ante|ante| omnēs|omnis|adj,accpl,decl3 discipulōs|discipulus|accpl stās|sto|v2s ! »','"Unless you tell the truth, Aulus, you do not sit on your chair, but stand in front of all the pupils!"'],
['Tum|tum| Iūlia|iulia|nom , soror|soror|nom,decl3 Aulī|aulus|gen , surgit|surgo|v3s et|et|conj dīcit|dico|v3s : « Magister|magister|voc , antequam|antequam| ad|ad|adacc lūdum|ludus|acc,adacc venīmus|venio|v1p , Aulus|aulus|nom mēcum|ego|abl,pers in|in|inabl forō|forum|inabl lūdit|ludo|v3s . »','Then Julia, Aulus\'s sister, stands up and says: "Teacher, before we come to school, Aulus plays with me in the forum."'],
['Omnēs|omnis|adj,nompl,decl3 discipulī|discipulus|nompl rīdent|rideo|v3p , et|et|conj Aulus|aulus|nom , quī|qui|nom,rel nunc|nunc| ā|ab|agent sorōre|soror|abl,agent,decl3 suā|suus|adj,abl,suus accūsātur|accuso|pass3 , tacet|taceo|v3s et|et|conj terram|terra|acc spectat|specto|v3s .','All the pupils laugh, and Aulus, who is now accused by his own sister, is silent and looks at the ground.'],
['Magister|magister|nom : « Quia|quia| nunc|nunc| vērum|verus|adj,acc audiō|audio|v1s , tē|tu|acc,pers nōn|non|conj pūniō|punio|v1s ; sed|sed|conj sī|si| crās|cras| sērō|sero| venīs|venio|v2s , tē|tu|acc,pers pūniō|punio|v1s ! »','The teacher: "Because I am hearing the truth now, I do not punish you; but if you come late tomorrow, I punish you!"'],
['Post|post| lūdum|ludus|acc Gāius|gaius|nom Aulō|aulus|dat dīcit|dico|v3s : « Sī|si| mēcum|ego|abl,pers māne|mane| ad|ad|adacc lūdum|ludus|acc,adacc venīs|venio|v2s , numquam|numquam| sērō|sero| venīs|venio|v2s , et|et|conj magister|magister|nom tē|tu|acc,pers laudat|laudo|v3s . »','After school Gaius says to Aulus: "If you come to school with me in the morning, you are never late, and the teacher praises you."'],
['Aulus|aulus|nom rīdet|rideo|v3s : « Tēcum|tu|abl,pers veniō|venio|v1s , sī|si| Ferōx|ferox|nom nōbīscum|nos|abl,pers nōn|non|conj venit|venio|v3s : nam|nam| canis|canis|nom,decl3 tuus|tuus|adj pilam|pila|acc meam|meus|adj,acc semper|semper| rapit|rapio|v3s ! »','Aulus laughs: "I\'ll come with you, if Ferox doesn\'t come with us: for your dog always snatches my ball!"']],
comp:[
['Quid magister videt?',['Aulum in iānuā stantem.','Iūliam dormientem.','Ferōcem in lūdō.'],'g:ptcpres'],
['Quid magister putat?',['Aulum nōn vērum dīcere.','Aulum aegrōtum esse.','Canem aegrōtum esse.'],'g:indst'],
['Quid Iūlia dīcit?',['Aulum sēcum in forō lūdere, antequam ad lūdum veniunt.','Aulum domī manēre, quia canis eius aegrōtus est.','Aulum cum Gāiō in forō lūdere, post lūdum.'],'v:antequam'],
['Quid Gāius Aulō dīcit?',['Sī mēcum venīs, numquam sērō venīs.','Nisi mēcum venīs, tē nōn exspectō.','Venī ad forum, sed nōlī currere!'],'v:si g:pers']],
form:[
['___ iterum sērō venīs, tē pūniō.',['Sī','Nisi','Antequam'],'v:si','If you come late again, I punish you.'],
['___ vērum dīcis, in sellā nōn sedēs.',['Nisi','Sī','Quia'],'v:nisi','Unless you tell the truth, you don\'t sit on your chair.'],
['Aulus ___ in forō lūdit.',['mēcum','mē','mihi'],'g:pers','Aulus plays with me in the forum.'],
['Aulus ā sorōre suā ___.',['accūsātur','accūsat','accūsant'],'g:pass3','Aulus is accused by his own sister.']],
prod:[
['Cūr Aulus sērō venit?',[['ludit'],['foro']],'Quia in forō cum Iūliā lūdit.','v:ludo','Why does Aulus come late?']]});

P('c16',{title:'Gāius gubernātor',
sents:[
['Sōle|sol|abl,ablabs,decl3 oriente|orior|abl,ablabs,ptcpres,dep Titus|titus|nom et|et|conj Gāius|gaius|nom ad|ad|adacc portum|portus|acc,adacc,decl4 eunt|eo|v3p , ubi|ubi| multae|multus|adj,nompl nāvēs|navis|nompl,decl3 , ventō|ventus|abl,ablabs leviter|leviter| flante|flo|abl,ablabs,ptcpres , in|in|inabl marī|mare|inabl,neut3 tranquillō|tranquillus|adj,inabl moventur|moveo|pass3 .','As the sun rises, Titus and Gaius go to the harbour, where many ships, with the wind blowing lightly, are moving on the calm sea.'],
['Gāius|gaius|nom , quī|qui|nom,rel hodiē|hodie| prīmum|primum| nāvem|navis|acc,decl3 regere|rego|inf cōnātur|conor|dep , patrem|pater|acc,decl3 rogat|rogo|v3s : « Quōmodo|quomodo| nāvis|navis|nom,decl3 regitur|rego|pass3 , pater|pater|voc,decl3 ? »','Gaius, who today for the first time is trying to steer the boat, asks his father: "How is a boat steered, father?"'],
['Titus|titus|nom , fīlium|filius|acc intuēns|intueor|nom,ptcpres,dep , dīcit|dico|v3s gubernātōrem|gubernator|acc,indst,decl3 in|in|inabl puppī|puppis|inabl,decl3 sedentem|sedeo|acc,ptcpres nāvem|navis|acc,decl3 regere|rego|inf,indst , dum|dum| nautae|nauta|nompl rēmigant|remigo|v3p .','Titus, looking at his son, says that the helmsman, sitting at the stern, steers the boat while the sailors row.'],
['« Sī|si| ventus|ventus|nom flat|flo|v3s , vēlum|velum|nom ventum|ventus|acc capit|capio|v3s ; sī|si| ventus|ventus|nom cessat|cesso|v3s , nautae|nauta|nompl rēmigant|remigo|v3p et|et|conj nāvis|navis|nom,decl3 lentē|lente| prōcēdit|procedo|v3s . »','"If the wind blows, the sail catches the wind; if the wind stops, the sailors row and the boat moves slowly forward."'],
['Gāius|gaius|nom patrem|pater|acc,decl3 sequitur|sequor|dep et|et|conj in|in|inabl puppī|puppis|inabl,decl3 sedet|sedeo|v3s ; ipse|ipse|nom gubernātor|gubernator|nom,decl3 fierī|fio|inf vult|volo|v3s , sed|sed|conj nāvis|navis|nom,decl3 , puerō|puer|abl,ablabs regente|rego|abl,ablabs,ptcpres , vix|vix| prōcēdit|procedo|v3s .','Gaius follows his father and sits at the stern; he wants to become a helmsman himself, but with the boy steering, the boat hardly moves.'],
['Subitō|subito| , ventō|ventus|abl,ablabs crēscente|cresco|abl,ablabs,ptcpres , undae|unda|nompl magnae|magnus|adj,nompl fīunt|fio|v3p , et|et|conj Gāius|gaius|nom , nāvem|navis|acc,decl3 in|in|inabl flūctibus|fluctus|inabl,ablpl,decl4 movērī|moveo|inf,pass sentiēns|sentio|nom,ptcpres , verētur|vereor|dep .','Suddenly, as the wind grows, the waves become big, and Gaius, feeling the boat being tossed in the waves, is afraid.'],
['Titus|titus|nom autem|autem| , quī|qui|nom,rel tempestātēs|tempestas|accpl,decl3 nōn|non|conj verētur|vereor|dep , fīlium|filius|acc amplectitur|amplector|dep et|et|conj ipse|ipse|nom nāvem|navis|acc,decl3 in|in|inabl portum|portus|acc,decl4 regit|rego|v3s .','Titus, however, who is not afraid of storms, embraces his son and steers the boat into the harbour himself.'],
['Nāve|navis|abl,ablabs,decl3 in|in|inabl portū|portus|inabl,decl4 stante|sto|abl,ablabs,ptcpres , Gāius|gaius|nom , nunc|nunc| tūtus|tutus|adj , laetātur|laetor|dep et|et|conj dīcit|dico|v3s sē|se|acc,indst nautam|nauta|acc,indst fierī|fio|inf velle|volo|inf,indst , sīve|sive| mare|mare|nom,neut3 tranquillum|tranquillus|adj est|sum|esse sīve|sive| saevum|saevus|adj .','With the boat standing in the harbour, Gaius, now safe, is glad and says that he wants to become a sailor, whether the sea is calm or fierce.'],
['Titus|titus|nom rīdet|rideo|v3s : « Nauta|nauta|nom bonus|bonus|adj nōn|non|conj ūnō|unus|num,abl diē|dies|abl,time,decl5 fit|fio|v3s , fīlī|filius|voc ; multōs|multus|adj,accpl annōs|annus|accpl,time mare|mare|acc,neut3 intuērī|intueor|inf,dep et|et|conj ventōs|ventus|accpl sequī|sequor|inf,dep dēbēs|debeo|v2s . »','Titus laughs: "A good sailor is not made in one day, son; you must watch the sea and follow the winds for many years."'],
['Domī|domi| Gāius|gaius|nom mātrī|mater|dat,decl3 dē|de| nāve|navis|abl,decl3 et|et|conj dē|de| flūctibus|fluctus|abl,ablpl,decl4 loquitur|loquor|dep , dum|dum| Ferōx|ferox|nom , quī|qui|nom,rel aquam|aqua|acc nōn|non|conj amat|amo|v3s , sub|sub| mēnsā|mensa|abl dormit|dormio|v3s .','At home Gaius talks to his mother about the boat and the waves, while Ferox, who does not like water, sleeps under the table.']],
comp:[
['Quid Gāius hodiē cōnātur?',['Nāvem regere.','Piscēs capere.','Rēmigāre.'],'g:dep'],
['Quis nāvem regit, dum nautae rēmigant?',['Gubernātor in puppī sedēns.','Titus ipse in prōrā stāns.','Nauta quīdam in mediā nāve sedēns.'],'g:ptcpres v:dum'],
['Quid fit, ventō crēscente?',['Undae magnae fīunt.','Nāvis in portū stat.','Sōl occidit.'],'g:ablabs v:fio'],
['Quid Gāius dīcit, nāve in portū stante?',['Sē nautam fierī velle.','Sē mare timēre.','Sē domum īre velle.'],'g:ablabs g:indst']],
form:[
['Sōle ___, Titus ad portum it.',['oriente','oriēns','orientem'],'g:ablabs','As the sun rises, Titus goes to the harbour.'],
['Gāius nāvem regere ___.',['cōnātur','cōnat','cōnantur'],'g:dep','Gaius tries to steer the boat.'],
['Undae magnae ___.',['fīunt','fit','faciunt'],'v:fio','The waves become big.'],
['Nauta bonus nōn ūnō diē ___.',['fit','fīunt','facit'],'v:fio','A good sailor is not made in one day.']],
prod:[
['Quōmodo nāvis regitur?',[['gubernator'],['puppi']],'Gubernātor in puppī sedēns nāvem regit.','g:ptcpres','How is a boat steered?']]});

P('c17',{title:'Laudāmur et reprehendimur',
sents:[
['Hodiē|hodie| magister|magister|nom , quī|qui|nom,rel discipulōs|discipulus|accpl saepe|saepe| interrogat|interrogo|v3s , cuique|quisque|dat discipulō|discipulus|dat tabulam|tabula|acc dat|do|v3s et|et|conj eōs|is|accpl,isea numerōs|numerus|accpl scrībere|scribo|inf iubet|iubeo|v3s .','Today the teacher, who often questions the pupils, gives each pupil a tablet and orders them to write numbers.'],
['« Sī|si| rēctē|recte| scrībitis|scribo|v2p , laudāminī|laudo|pass12 ; sī|si| prāvē|prave| , reprehendiminī|reprehendo|pass12 : quisque|quisque|nom discipulus|discipulus|nom ā|ab|agent mē|ego|abl,agent,pers spectātur|specto|pass3 ! »','"If you write correctly, you are praised; if wrongly, you are scolded: each pupil is watched by me!"'],
['Claudia|claudia|nom , quae|qui|nom,rel semper|semper| bene|bene| respondet|respondeo|v3s , tot|tot| numerōs|numerus|accpl scrībit|scribo|v3s quot|quot2| magister|magister|nom dīcit|dico|v3s , et|et|conj ab|ab|agent eō|is|abl,agent,isea laudātur|laudo|pass3 .','Claudia, who always answers well, writes as many numbers as the teacher says, and is praised by him.'],
['Aulus|aulus|nom autem|autem| , quamquam|quamquam| hodiē|hodie| nōn|non|conj dormit|dormio|v3s , numerōs|numerus|accpl prāvē|prave| scrībit|scribo|v3s , quia|quia| nōn|non|conj magistrum|magister|acc , sed|sed|conj fenestram|fenestra|acc spectat|specto|v3s .','Aulus, however, although he is not asleep today, writes the numbers wrongly, because he is looking not at the teacher but at the window.'],
['« Cūr|cur| numquam|numquam| laudor|laudo|pass12 , magister|magister|voc ? » rogat|rogo|v3s Aulus|aulus|nom . « Quia|quia| numquam|numquam| audīs|audio|v2s , Aule|aulus|voc : discipulus|discipulus|nom quī|qui|nom,rel nōn|non|conj audit|audio|v3s nōn|non|conj laudātur|laudo|pass3 ! »','"Why am I never praised, teacher?" asks Aulus. "Because you never listen, Aulus: a pupil who does not listen is not praised!"'],
['Tum|tum| Gāius|gaius|nom , cuius|qui|gen,rel tabula|tabula|nom plēna|plenus|adj numerōrum|numerus|gen est|sum|esse , ā|ab|agent magistrō|magister|abl,agent interrogātur|interrogo|pass3 : « Quot|quot| sunt|sum|esse trecentī|trecenti|num et|et|conj ducentī|ducenti|num ? » « Quīngentī|quingenti|num sunt|sum|esse . »','Then Gaius, whose tablet is full of numbers, is questioned by the teacher: "How many are three hundred and two hundred?" "Five hundred."'],
['Magister|magister|nom : « Bene|bene| ! Tū|tu|nom,pers , Gāī|gaius|voc , ā|ab|agent mē|ego|abl,agent,pers laudāris|laudo|pass12 , et|et|conj vōs|vos|nom,pers omnēs|omnis|adj,nompl,decl3 , quī|qui|nompl,rel tam|tam| bene|bene| numerātis|numero|v2p , hodiē|hodie| laudāminī|laudo|pass12 . »','The teacher: "Good! You, Gaius, are praised by me, and all of you, who count so well, are praised today."'],
['Aulus|aulus|nom , quī|qui|nom,rel nunc|nunc| audit|audio|v3s , clāmat|clamo|v3s : « Ego|ego|nom,pers quoque|quoque| numerāre|numero|inf possum|possum|poss,v1s ! Mīlle|mille|num et|et|conj mīlle|mille|num sunt|sum|esse duo|duo|num mīlia|milia|nompl ! »','Aulus, who is now listening, shouts: "I can count too! A thousand and a thousand are two thousand!"'],
['Magister|magister|nom rīdet|rideo|v3s : « Rēctē|recte| , Aule|aulus|voc ! Quamquam|quamquam| piger|piger|adj es|sum|esse , stultus|stultus|adj nōn|non|conj es|sum|esse ; nunc|nunc| tū|tu|nom,pers quoque|quoque| laudāris|laudo|pass12 . »','The teacher laughs: "Right, Aulus! Although you are lazy, you are not stupid; now you too are praised."'],
['Post|post| lūdum|ludus|acc discipulī|discipulus|nompl , quī|qui|nompl,rel omnēs|omnis|adj,nompl,decl3 laudantur|laudo|pass3 , laetī|laetus|adj,nompl domum|domus|acc currunt|curro|v3p , et|et|conj Aulus|aulus|nom clāmat|clamo|v3s sē|se|acc,indst crās|cras| prīmum|primus|adj,ordn,acc in|in|inabl lūdō|ludus|inabl adesse|adsum|inf,indst .','After school the pupils, who are all praised, run home happy, and Aulus shouts that tomorrow he will be the first at school.']],
comp:[
['Quid magister discipulōs iubet?',['Numerōs scrībere.','Fābulam recitāre.','Domum īre.'],'g:inf'],
['Cūr Aulus numerōs prāvē scrībit?',['Quia fenestram spectat.','Quia dormit.','Quia tabulam nōn habet.'],'v:quamquam'],
['Quid magister dīcit dē discipulō quī nōn audit?',['Nōn laudātur.','Semper laudātur.','Domum it.'],'g:pass3'],
['Quot sunt mīlle et mīlle?',['Duo mīlia.','Mīlle.','Centum.'],'g:numbig']],
form:[
['Sī rēctē scrībitis, ___.',['laudāminī','laudātis','laudantur'],'g:pass12','If you write correctly, you are praised.'],
['Cūr numquam ___, magister?',['laudor','laudō','laudat'],'g:pass12','Why am I never praised, teacher?'],
['Claudia tot numerōs scrībit ___ magister dīcit.',['quot','quam','quod'],'v:quot2','Claudia writes as many numbers as the teacher says.'],
['Magister ___ discipulō tabulam dat.',['cuique','quisque','quemque'],'v:quisque g:dat','The teacher gives each pupil a tablet.']],
prod:[
['Cūr Aulus numquam laudātur?',[['numquam','audit']],'Quia numquam audit.','g:pass3','Why is Aulus never praised?']]});
})();
