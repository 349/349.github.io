/* Latina Viva: chapter XXXIII (Mīles in Germāniā), a letter from cousin Publius, a legionary on the Rhine: a battle in the forest; what would have happened if…; Gaius writes back. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG33a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A Roman legion crosses a wide river on a bridge of rafts in a long column; dark forest on the far bank">${sky('l33a','#b8c8d0','#e8eef0')}<rect y="200" width="800" height="70" fill="#4a7aa0"/><rect y="270" width="800" height="70" fill="#6a8a4a"/><path d="M0 200 h800 v-60 q-60 -30 -120 0 q-60 -40 -120 0 q-60 -30 -120 0 q-60 -40 -120 0 q-60 -30 -120 0 q-60 -40 -200 0z" fill="#2a4a2a"/><rect x="200" y="220" width="420" height="16" fill="#7a5a3a"/>
${[230,280,330,380,430,480,530,580].map(x=>fig(x,170,.34,'#a03a2a','#c98f68','#2b2018')).join('')}<rect x="300" y="120" width="6" height="60" fill="#3a2414"/><circle cx="303" cy="116" r="10" fill="#d4b040"/></svg>`;
const SVG33b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Battle in the forest: Roman soldiers with red shields and swords hold their line; warriors attack from behind the trees; a trumpet sounds on a hill">${sky('l33b','#5a6a5a','#9aaa9a')}<rect y="250" width="800" height="90" fill="#4a5a3a"/>${[60,160,640,740].map(x=>`<rect x="${x}" y="60" width="24" height="200" fill="#3a2a1a"/><circle cx="${x+12}" cy="70" r="60" fill="#2a4a2a"/>`).join('')}
${[300,360,420].map(x=>fig(x,140,.55,'#a03a2a','#c98f68','#2b2018')+`<rect x="${x-30}" y="190" width="36" height="60" rx="6" fill="#c0392b" stroke="#d4b040" stroke-width="3"/>`).join('')}${fig(560,130,.6,'#6a5a3a','#d8b890','#c8a040')}${fig(620,140,.58,'#5a4a3a','#d8b890','#a87830')}<path d="M520 160 l-60 30" stroke="#888" stroke-width="5"/></svg>`;
const SVG33c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Indoors, the family listens: Aurelia in tears, grandfather gesturing, Marcus waving a wooden sword, Claudia laughing">${sky('l33c','#d8c8b0','#f0e8dc')}<rect y="240" width="800" height="100" fill="#8a6a4a"/>
${fig(180,105,.75,'#8e5a9a','#e0b48e','#3b2a20')}${fig(330,105,.75,'#d8d0c0','#c98f68','#e8e8e8')}${fig(480,150,.55,'#5a6a7a','#e0b48e','#3b2a20')}<path d="M510 180 l50 -50" stroke="#8a5a2a" stroke-width="6"/>${fig(600,150,.55,'#c0392b','#e0b48e','#3b2a20')}${fig(700,150,.55,'#3d6fa0','#e0b48e','#3b2a20')}</svg>`;
const SVG33d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Gaius writes a letter on a wax tablet; grandfather leans over his shoulder; Aurelia seals another letter for a waiting messenger">${sky('l33d','#3a2c3e','#6a4c5a')}<rect y="240" width="800" height="100" fill="#6a4a32"/><rect x="220" y="200" width="300" height="14" fill="#4a3220"/><rect x="300" y="186" width="70" height="14" fill="#d8c070"/><ellipse cx="460" cy="190" rx="10" ry="6" fill="#ffcf5a"/>
${fig(330,95,.75,'#3d6fa0','#e0b48e','#3b2a20')}${fig(440,90,.75,'#d8d0c0','#c98f68','#e8e8e8')}${fig(610,110,.72,'#8e5a9a','#e0b48e','#3b2a20')}${fig(720,120,.66,'#6a8a5a','#c98f68','#2b2018')}</svg>`;

Object.assign(M.gr,{
subjplpf:['Pluperfect subjunctive','perfect infinitive + endings: amāvisset, vīdisset, fuisset; passive: vulnerātus esset.',5],
cumsubj:['cum + subjunctive (narrative)','cum + imperfect subj. "while/as": cum iter facerēmus; cum + pluperfect subj. "when/after": cum pervēnissēmus.',5],
condirr:['Unreal conditions','sī + imperfect subj. (not so now): sī mīles essem, pugnārem; sī + pluperfect subj. (not so then): sī nōn vēnissent, periisset.',5],
futimp:['Future imperative','-tō, -tōte: scītō, mementō, estōte, cavētō; for rules and instructions.',5]});
M.ln=Object.assign(M.ln||{},{subjplpf:'Coniūnctīvus plūsquamperfectī',cumsubj:'cum + coniūnctīvus',condirr:'Condiciō irrealis',futimp:'Imperātīvus futūrī'});

Object.assign(M.lex,{
trans:['trāns (+ acc.)','ad alteram partem','across'],
transeo:['trānseō, trānsīre','trāns aliquid īre','cross'],
sono:['sonō, sonāre','sonum facere','sound'],
adhuc:['adhūc','usque ad hoc tempus','still, so far'],
terreo:['terreō, terrēre','timōrem facere','frighten'],
publius:['Pūblius, -ī m.','fīlius frātris Aurēliae, mīles','Publius'],
legio:['legiō, -ōnis f.','magna pars exercitūs (circiter sex mīlia mīlitum)','legion'],
cohors:['cohors, -rtis f.','decima pars legiōnis','cohort'],
agmen:['agmen, -inis n.','exercitus iter faciēns','column on the march'],
acies:['aciēs, -ēī f.','exercitus ad pugnandum īnstrūctus','battle line'],
proelium:['proelium, -ī n.','pugna exercituum','battle'],
imperator:['imperātor, -ōris m.','dux exercitūs','commander'],
legionarius:['legiōnārius, -a, -um','legiōnis','legionary'],
pax:['pāx, pācis f.','tempus sine bellō','peace'],
caedes:['caedēs, -is f.','multī hominēs occīsī','slaughter'],
vulnus:['vulnus, -eris n.','locus corporis vulnerātī','wound'],
incolumis:['incolumis, -e','salvus, sine vulnere','unharmed'],
germania:['Germānia, -ae f.','terra trāns Rhēnum','Germany'],
germanus:['Germānus, -ī m.','quī in Germāniā habitat','a German'],
rhenus:['Rhēnus, -ī m.','flūmen magnum inter Galliam et Germāniam','the Rhine'],
pons:['pōns, pontis m.','via super flūmen','bridge'],
ratis:['ratis, -is f.','ligna iūncta quae in aquā natant','raft'],
pilum:['pīlum, -ī n.','hasta mīlitis Rōmānī','javelin'],
tuba:['tuba, -ae f.','īnstrūmentum quō signum datur','trumpet'],
vallum:['vāllum, -ī n.','mūrus ē terrā circum castra','rampart'],
fossa:['fossa, -ae f.','locus in terrā effossus','ditch'],
centurio:['centuriō, -ōnis m.','quī centuriae (centum mīlitibus) praeest','centurion'],
eques:['eques, -itis m.','mīles quī in equō pugnat','horseman'],
sagittarius:['sagittārius, -ī m.','mīles quī sagittās mittit','archer'],
subvenio:['subveniō, subvenīre (+ dat.)','auxilium ferre','come to help'],
victoria:['victōria, -ae f.','rēs victa, vincere','victory'],
vasto:['vāstō, vāstāre','dēlēre, rēs aliēnās capere et ūrere','lay waste'],
densus:['dēnsus, -a, -um','arborēs multae et propinquae','thick, dense'],
stringo:['stringō, stringere, strīnxisse, strictum','gladium ē vāgīnā ēdūcere','draw (a sword)'],
ruo:['ruō, ruere','magnā vī currere','rush'],
cedo:['cēdō, cēdere','locum relinquere, recēdere','give way, yield'],
repello:['repellō, repellere, reppulisse','retrō pellere','drive back'],
subsidium:['subsidium, -ī n.','mīlitēs quī post aciem exspectant ut auxilium ferant','reserve, support'],
militia:['mīlitia, -ae f.','vīta mīlitis','military service'],
munio:['mūniō, mūnīre','vallō et fossā tūtum facere','fortify'],
rescribo:['rescrībō, rescrībere','epistulae respondēre','write back'],
temere:['temere','sine cōnsiliō','rashly'],
tergum:['tergum, -ī n.','pars posterior corporis; terga vertere = fugere','back'],
stipendium:['stipendium, -ī n.','pecūnia mīlitis; stipendia facere = mīles esse','pay; military service'],
deni:['dēnī, -ae, -a','decem et decem (cuique decem)','ten each'],
seni:['sēnī, -ae, -a','sex et sex (cuique sex)','six each'],
quini:['quīnī, -ae, -a','quīnque et quīnque (cuique quīnque)','five each'],
ripa:['rīpa, -ae f.','terra ad flūmen','river bank'],
});

M.ch.push({id:'c33',title:'Mīles in Germāniā',svg:SVG33a,sents:[['Mīles|miles|nom,decl3 in|in|inabl Germāniā|germania|inabl .','A soldier in Germany.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c33:{parts:[{title:'Epistula ē Germāniā',svg:SVG33a,
sents:[
['Paucīs|paucus|adj,ablpl diēbus|dies|ablpl,time,decl5 post|post| , cum|cum|cumsubj Aurēlia|aurelia|nom epistulam|epistula|acc Titī|titus|gen iterum|iterum| legeret|lego|v3s,subjimpf,cumsubj , alius|alius|adj,nom nūntius|nuntius|nom vēnit|venio|v3s,perf , quī|qui|nom,rel epistulam|epistula|acc ā|ab|prepabl Pūbliō|publius|abl,prepabl , fīliō|filius|abl frātris|frater|gen,decl3 eius|is|gen,isea , attulit|affero|v3s,perf ; Pūblius|publius|nom enim|enim| iam|iam| duōs|duo|adj,accpl annōs|annus|accpl mīles|miles|nom,decl3 in|in|inabl legiōne|legio|inabl,decl3 prīmā|primus|adj,ordn,abl in|in|inabl Germāniā|germania|inabl erat|sum|esse,impf .','A few days later, while Aurelia was reading Titus\'s letter again, another messenger came, who brought a letter from Publius, her brother\'s son; for Publius had already been a soldier in the Fifth Legion in Germany for two years.'],
['Gāius|gaius|nom , quī|qui|nom,rel Pūblium|publius|acc valdē|valde| amābat|amo|v3s,impf , epistulam|epistula|acc rapuit|rapio|v3s,perf et|et|conj , cum|cum|cumsubj frātrem|frater|acc,decl3 sorōremque|soror|acc,decl3,que tacēre|taceo|inf iussisset|iubeo|v3s,subjplpf,cumsubj , magnā|magnus|adj,abl vōce|vox|abl,ablmeans,decl3 legere|lego|inf coepit|coepi|v3s,perf,coepi .','Gaius, who was very fond of Publius, snatched the letter and, after he had ordered his brother and sister to be quiet, began to read aloud.'],
['« Pūblius|publius|nom Aurēliae|aurelia|dat et|et|conj līberīs|liberi|dat eius|is|gen,isea salūtem|salus|acc,decl3 dīcit|dico|v3s . Sī|si| valētis|valeo|v2p , bene|bene| est|sum|esse ; ego|ego|nom,pers valeō|valeo|v1s , quamquam|quamquam| nūper|nuper| in|in|inabl proeliō|proelium|inabl vulnerātus|vulnero|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass . »','"Publius sends greetings to Aurelia and her children. If you are well, good; I am well, although I was recently wounded in battle."'],
['« Cum|cum|cumsubj legiō|legio|nom,decl3 nostra|noster|adj,nom tōtam|totus|adj,acc hiemem|hiems|acc,time,decl3 in|in|inabl castrīs|castra|inabl,ablpl ad|ad|adacc Rhēnum|rhenus|acc,adacc mānsisset|maneo|v3s,subjplpf,cumsubj , prīmō|primus|adj,ordn,abl vēre|ver|abl,time,decl3 imperātor|imperator|nom,decl3 nōs|nos|acc,pers trāns|trans| flūmen|flumen|acc,neut3 dūxit|duco|v3s,perf , ut|ut2|ut Germānōs|germanus|accpl , quī|qui|nompl,rel agrōs|ager|accpl sociōrum|socius|gen vāstāverant|vasto|v3p,plpf , pūnīret|punio|v3s,subjimpf,ut,seq . »','"After our legion had stayed the whole winter in camp on the Rhine, at the beginning of spring the commander led us across the river to punish the Germans, who had laid waste the fields of our allies."'],
['« Mīlitēs|miles|nompl,decl3 pontem|pons|acc,decl3 ratibus|ratis|ablpl,ablmeans,decl3 fēcērunt|facio|v3p,perf ; deinde|deinde| legiō|legio|nom,decl3 longō|longus|adj,abl agmine|agmen|abl,ablmeans,neut3 flūmen|flumen|acc,neut3 trānsiit|transeo|v3s,perf , et|et|conj in|in|inabl singulīs|singuli|adj,ablpl,distr cohortibus|cohors|ablpl,decl3 sēnī|seni|adj,nompl,distr centuriōnēs|centurio|nompl,decl3 prīmī|primus|adj,ordn,nompl ībant|eo|v3p,impf . »','"The soldiers made a bridge out of rafts; then the legion crossed the river in a long column, and in each cohort six centurions marched at the front."'],
['« Cum|cum|cumsubj per|per| silvās|silva|accpl dēnsās|densus|adj,accpl iter|iter|acc,neut3 facerēmus|facio|v1p,subjimpf,cumsubj , Germānī|germanus|nompl , quī|qui|nompl,rel post|post|adacc arborēs|arbor|accpl,adacc,decl3 latēbant|lateo|v3p,impf , subitō|subito| in|in|adacc agmen|agmen|acc,adacc,neut3 nostrum|noster|adj,acc impetum|impetus|acc,decl4 fēcērunt|facio|v3p,perf . »','"While we were marching through thick forests, the Germans, who were hiding behind the trees, suddenly attacked our column."'],
['« Tam|tam| dēnsa|densus|adj,nom erat|sum|esse,impf silva|silva|nom ut|ut2|result neque|neque| equitēs|eques|nompl,decl3 neque|neque| sagittāriī|sagittarius|nompl nōs|nos|acc,pers adiuvāre|adiuvo|inf possent|possum|poss,v3p,subjimpf,result ; itaque|itaque| nōbīs|nos|dat,pers,datag pīlīs|pilum|ablpl,ablmeans et|et|conj gladiīs|gladius|ablpl,ablmeans pugnandum|pugno|gerv,pass,nom erat|sum|esse,impf . »','"The forest was so thick that neither the horsemen nor the archers could help us; so we had to fight with javelins and swords."']],
comp:[
['Quid accidit, cum Aurēlia epistulam Titī legeret?',['Alius nūntius epistulam ā Pūbliō attulit.','Titus ipse subitō domum rediit.','Ferōx epistulam rapuit et aufūgit.'],'g:cumsubj'],
['Quid Gāius fēcit, cum frātrem sorōremque tacēre iussisset?',['Epistulam magnā vōce legere coepit.','Epistulam cēlāvit et tacitus lēgit.','Cum epistulā ad avum cucurrit.'],'g:cumsubj'],
['Quō tempore imperātor legiōnem trāns flūmen dūxit?',['Prīmō vēre, cum legiō hiemem in castrīs mānsisset.','Mediā hieme, cum flūmen glaciē tegerētur.','Nocte, cum hostēs dormīrent.'],'g:subjplpf'],
['Quid accidit, cum mīlitēs per silvās iter facerent?',['Germānī in agmen impetum fēcērunt.','Pontem in flūmine Rhēnō fēcērunt.','Imperātor mīlitēs laudāvit.'],'g:cumsubj'],
['Cūr equitēs mīlitēs adiuvāre nōn poterant?',['Silva tam dēnsa erat.','Equī aegrī erant.','Flūmen altum erat.'],'g:result']],
form:[
['Cum Aurēlia epistulam ___, nūntius vēnit.',['legeret','legit','legēbat'],'g:cumsubj','While Aurelia was reading the letter, a messenger came.'],
['Cum legiō hiemem in castrīs ___, imperātor nōs dūxit.',['mānsisset','mānserat','manēret'],'g:subjplpf','After the legion had stayed the winter in camp, the commander led us.'],
['In singulīs cohortibus ___ centuriōnēs ībant.',['sēnī','sex','sextī'],'g:distr','In each cohort six centurions marched.'],
['Cum per silvās iter ___, Germānī impetum fēcērunt.',['facerēmus','faciēbāmus','fēcimus'],'g:cumsubj','While we were marching through the forests, the Germans attacked.']],
prod:[
['Quid accidit, cum mīlitēs per silvās iter facerent? (impetum facere)',[['impetum']],'Germānī in agmen impetum fēcērunt.','v:impetus','What happened while the soldiers were marching through the forests?'],
['Quandō Gāius legere coepit? (iubēre, coniūnctīvus plūsquamperfectī)',[['iussisset']],'Cum frātrem sorōremque tacēre iussisset.','g:subjplpf','When did Gaius begin to read?'],
['Quot centuriōnēs in singulīs cohortibus erant? (sēnī)',[['seni']],'Sēnī centuriōnēs.','g:distr','How many centurions were there in each cohort?']]},

{title:'Proelium in silvā',svg:SVG33b,
sents:[
['« Centuriō|centurio|nom,decl3 noster|noster|adj,nom , vir|vir|nom fortissimus|fortis|adj,nom , cum|cum|cumsubj hostēs|hostis|accpl,decl3,indst adesse|adsum|inf,indst vīdisset|video|v3s,subjplpf,cumsubj , statim|statim| clāmāvit|clamo|v3s,perf : ‹ Pīla|pilum|accpl mittite|mitto|impl ! Deinde|deinde| gladiōs|gladius|accpl stringite|stringo|impl et|et|conj aciem|acies|acc,decl5 tenēte|teneo|impl ! › »','"Our centurion, a very brave man, when he had seen that the enemy were there, shouted at once: \'Throw your javelins! Then draw your swords and hold the line!\'"'],
['« Nōs|nos|nom,pers , cum|cum|cumsubj pīla|pilum|accpl mīsissēmus|mitto|v1p,subjplpf,cumsubj , gladiīs|gladius|ablpl,ablabs strictīs|stringo|perf,pass,perfpass,ablpl,ablabs in|in|adacc hostēs|hostis|accpl,adacc,decl3 ruimus|ruo|v1p,perf ; sed|sed|conj Germānī|germanus|nompl tam|tam| multī|multus|adj,nompl erant|sum|esse,impf,v3p ut|ut2|result prīmō|primo| aciēs|acies|nom,decl5 nostra|noster|adj,nom paene|paene|haud cēderet|cedo|v3s,subjimpf,result . »','"When we had thrown our javelins, we rushed at the enemy with drawn swords; but the Germans were so many that at first our line almost gave way."'],
['« Ubīque|ubique| clāmor|clamor|nom,decl3 , caedēs|caedes|nom,decl3 , sanguis|sanguis|nom,decl3 erat|sum|esse,impf ; ego|ego|nom,pers , cum|cum|cumsubj hostem|hostis|acc,decl3 ingentem|ingens|adj,acc,decl3 scūtō|scutum|abl,ablmeans reppulissem|repello|v1s,subjplpf,cumsubj , ab|ab|prepabl,agent alterō|alter|adj,abl,agent hastā|hasta|abl,ablmeans in|in|inabl bracchiō|bracchium|inabl vulnerātus|vulnero|perf,pass,perfpass,nom sum|sum|esse,v1s,perfpass . »','"Everywhere there was shouting, slaughter, blood; when I had driven back a huge enemy with my shield, I was wounded in the arm with a spear by another."'],
['« Subitō|subito| tubae|tuba|nompl sonuērunt|sono|v3p,perf : imperātor|imperator|nom,decl3 enim|enim| , cum|cum|cumsubj proelium|proelium|acc ā|ab|prepabl colle|collis|abl,prepabl,decl3 spectāret|specto|v3s,subjimpf,cumsubj , duās|duo|adj,accpl cohortēs|cohors|accpl,decl3 , quae|qui|nompl,rel in|in|inabl subsidiō|subsidium|inabl erant|sum|esse,impf,v3p , nōbīs|nos|dat,pers mīserat|mitto|v3s,plpf . »','"Suddenly the trumpets sounded: for the commander, while he was watching the battle from a hill, had sent us two cohorts which were in reserve."'],
['« Germānī|germanus|nompl , cum|cum|cumsubj cohortēs|cohors|accpl,decl3,indst novās|novus|adj,accpl,indst venīre|venio|inf,indst cōnspicerent|conspicio|v3p,subjimpf,cumsubj , terga|tergum|accpl vertērunt|verto|v3p,perf et|et|conj in|in|adacc silvās|silva|accpl,adacc fūgērunt|fugio|v3p,perf ; multī|multus|adj,nompl eōrum|is|gen,isea,partgen in|in|inabl fugā|fuga|inabl occīsī|occido|perf,pass,perfpass,nompl sunt|sum|esse,v3p,perfpass . »','"The Germans, when they saw the new cohorts coming, turned their backs and fled into the forests; many of them were killed in the flight."'],
['« Postrīdiē|postridie| imperātor|imperator|nom,decl3 , cum|cum|cumsubj omnēs|omnis|adj,accpl,decl3 legiōnēs|legio|accpl,decl3 convocāvisset|convoco|v3s,subjplpf,cumsubj , mīlitēs|miles|accpl,decl3 laudāvit|laudo|v3s,perf et|et|conj singulīs|singuli|adj,dat,distr mīlitibus|miles|dat,decl3 quī|qui|nompl,rel fortiter|fortiter|adv pugnāverant|pugno|v3p,plpf dēnōs|deni|adj,accpl,distr dēnāriōs|denarius|accpl dedit|do|v3s,perf . »','"The next day the commander, when he had called all the legions together, praised the soldiers and gave ten denarii to each soldier who had fought bravely."'],
['« Nunc|nunc| in|in|inabl castrīs|castra|inabl,ablpl sum|sum|esse,v1s , et|et|conj medicus|medicus|nom vulnus|vulnus|acc,neut3 meum|meus|adj,acc cūrat|curo|v3s ; bracchium|bracchium|nom mihi|ego|dat,pers adhūc|adhuc| dolet|doleo|v3s , sed|sed|conj medicus|medicus|nom dīcit|dico|v3s mē|ego|acc,pers,indst mox|mox| iterum|iterum| pugnāre|pugno|inf,indst posse|possum|inf,poss,indst . »','"Now I am in camp, and the doctor is treating my wound; my arm still hurts, but the doctor says that I shall soon be able to fight again."']],
comp:[
['Quid centuriō fēcit, cum hostēs adesse vīdisset?',['Statim clāmāvit ut pīla mitterent.','Statim aufūgit et mīlitēs relīquit.','Imperātōrem vocāvit et exspectāvit.'],'g:cumsubj'],
['Cūr aciēs Rōmāna paene cessit?',['Germānī tam multī erant.','Gladiī frāctī erant.','Centuriō vulnerātus erat.'],'g:result'],
['Quid Pūbliō accidit, cum hostem scūtō reppulisset?',['Ab alterō hastā vulnerātus est.','Ab imperātōre praemium accēpit.','Ab hostibus captus et in silvam ductus est.'],'g:subjplpf'],
['Quid imperātor fēcerat, cum proelium ā colle spectāret?',['Duās cohortēs subsidiō mīserat.','Ipse fūgerat cum equitibus suīs.','Equitēs revocāverat et castra mōverat.'],'g:cumsubj'],
['Quot dēnāriōs singulī mīlitēs fortēs accēpērunt?',['Dēnōs.','Sēnōs.','Singulōs.'],'g:distr']],
form:[
['Cum hostēs adesse ___, centuriō clāmāvit.',['vīdisset','vīderat','videt'],'g:subjplpf','When he had seen that the enemy were there, the centurion shouted.'],
['Cum pīla ___, in hostēs ruimus.',['mīsissēmus','mīsimus','mittēbāmus'],'g:subjplpf','When we had thrown our javelins, we rushed at the enemy.'],
['Cum proelium ā colle ___, cohortēs mīserat.',['spectāret','spectābat','spectat'],'g:cumsubj','While he was watching the battle from a hill, he had sent cohorts.'],
['Singulīs mīlitibus ___ dēnāriōs dedit.',['dēnōs','decem','decimōs'],'g:distr','He gave ten denarii to each soldier.']],
prod:[
['Quid centuriō clāmāvit? (stringere)',[['stringite']],'Gladiōs stringite et aciem tenēte!','g:impl','What did the centurion shout?'],
['Quid Germānī fēcērunt, cum cohortēs novās cōnspicerent? (terga vertere)',[['terga','verterunt']],'Terga vertērunt et fūgērunt.','g:cumsubj','What did the Germans do when they saw the new cohorts?'],
['Quid imperātor singulīs mīlitibus dedit? (dēnī)',[['denos']],'Dēnōs dēnāriōs dedit.','g:distr','What did the commander give each soldier?']]},

{title:'Sī…',svg:SVG33c,
sents:[
['Aurēlia|aurelia|nom , cum|cum|cumsubj haec|hic|accpl,hic audīvisset|audio|v3s,subjplpf,cumsubj , lacrimāns|lacrimo|ptcpres,nom dīxit|dico|v3s,perf : « Sī|si|condirr cohortēs|cohors|nompl,decl3 nōn|non|conj vēnissent|venio|v3p,subjplpf,condirr , Pūblius|publius|nom noster|noster|adj,nom periisset|pereo|v3s,subjplpf,condirr ! »','Aurelia, when she had heard this, said in tears: "If the cohorts had not come, our Publius would have died!"'],
['Avus|avus|nom : « Ita|ita| est|sum|esse ; sed|sed|conj imperātor|imperator|nom,decl3 eōrum|is|gen,isea prūdēns|prudens|adj,nom,decl3 erat|sum|esse,impf . Sī|si|condirr ego|ego|nom,pers imperātor|imperator|nom,decl3 fuissem|sum|esse,subjplpf,condirr,v1s , cohortēs|cohors|accpl,decl3 etiam|etiam| prius|prius| mīsissem|mitto|v1s,subjplpf,condirr , nec|nec| quisquam|quisquam|nom vulnerātus|vulnero|perf,pass,perfpass,nom esset|sum|esse,subjimpf,subjplpf,condirr . »','Grandfather: "That is so; but their commander was sensible. If I had been the commander, I would have sent the cohorts even earlier, and no one would have been wounded."'],
['Mārcus|marcus|nom , quī|qui|nom,rel gladium|gladius|acc ligneum|ligneus|adj,acc tenēbat|teneo|v3s,impf , clāmāvit|clamo|v3s,perf : « Sī|si|condirr ego|ego|nom,pers mīles|miles|nom,decl3 essem|sum|esse,subjimpf,condirr,v1s , Germānōs|germanus|accpl omnēs|omnis|adj,accpl,decl3 vincerem|vinco|v1s,subjimpf,condirr ! » Claudia|claudia|nom rīdet|rideo|v3s : « Sī|si|condirr tū|tu|nom,pers mīles|miles|nom,decl3 essēs|sum|esse,subjimpf,condirr,v2s , sub|sub|prepabl lectō|lectus|abl,prepabl latērēs|lateo|v2s,subjimpf,condirr , ut|ut| tum|tum| cum|cum| tonuit|tono|v3s,perf ! »','Marcus, who was holding a wooden sword, shouted: "If I were a soldier, I would defeat all the Germans!" Claudia laughs: "If you were a soldier, you would be hiding under the bed, like that time when it thundered!"'],
['Gāius|gaius|nom autem|autem| , quī|qui|nom,rel tacitus|tacitus|adj,nom cōgitāverat|cogito|v3s,plpf : « Sī|si|condirr Pūblius|publius|nom domī|domus|loc,domus mānsisset|maneo|v3s,subjplpf,condirr , numquam|numquam| vulnerātus|vulnero|perf,pass,perfpass,nom esset|sum|esse,subjimpf,subjplpf,condirr ; sed|sed|conj tum|tum| etiam|etiam| numquam|numquam| praemium|praemium|acc accēpisset|accipio|v3s,subjplpf,condirr . »','But Gaius, who had been thinking in silence: "If Publius had stayed at home, he would never have been wounded; but then he would also never have received a reward."'],
['Avus|avus|nom : « Mīlitia|militia|nom dūra|durus|adj,nom est|sum|esse ; quisquis|quisquis|nom,quisquis mīles|miles|nom,decl3 fierī|fio|inf vult|volo|volo,v3s , multōs|multus|adj,accpl labōrēs|labor|accpl,decl3 ferre|fero|inf dēbet|debeo|v3s : arma|arma|accpl portāre|porto|inf , castra|castra|accpl mūnīre|munio|inf , vāllum|vallum|acc et|et|conj fossam|fossa|acc facere|facio|inf . »','Grandfather: "Military service is hard; whoever wants to become a soldier must bear many labours: carry weapons, fortify camps, make ramparts and ditches."'],
['« Ego|ego|nom,pers ipse|ipse|nom , cum|cum|cumsubj iuvenis|iuvenis|nom,decl3 essem|sum|esse,subjimpf,cumsubj,v1s , decem|decem|num annōs|annus|accpl stipendia|stipendium|accpl fēcī|facio|v1s,perf ; sī|si|condirr tum|tum| in|in|inabl proeliō|proelium|inabl cecidissem|cado|v1s,subjplpf,condirr , vōs|vos|acc,pers numquam|numquam| vīdissem|video|v1s,subjplpf,condirr . »','"I myself, when I was young, served ten years in the army; if I had fallen in battle then, I would never have seen you."'],
['Claudia|claudia|nom avum|avus|acc amplectitur|amplector|dep,v3s : « Utinam|utinam|utinam Pūblius|publius|nom iam|iam| incolumis|incolumis|adj,nom,decl3 domī|domus|loc,domus esset|sum|esse,subjimpf,utinam ! Sī|si|condirr hīc|hic2| esset|sum|esse,subjimpf,condirr , eī|is|dat,isea omnēs|omnis|adj,accpl,decl3 nucēs|nux|accpl,decl3 meās|meus|adj,accpl darem|do|v1s,subjimpf,condirr . »','Claudia hugs Grandfather: "If only Publius were safe at home already! If he were here, I would give him all my nuts."']],
comp:[
['Quid accidisset, sī cohortēs nōn vēnissent?',['Pūblius periisset.','Germānī fūgissent.','Imperātor laudātus esset.'],'g:condirr'],
['Quid avus fēcisset, sī imperātor fuisset?',['Cohortēs prius mīsisset.','Ipse cum cohortibus aufūgisset.','Nihil omnīnō fēcisset.'],'g:subjplpf'],
['Quid Mārcus faceret, sī mīles esset?',['Germānōs omnēs vinceret.','Domī cum mātre manēret.','Medicus castrōrum fieret.'],'g:condirr'],
['Quid Gāius dīcit dē Pūbliō?',['Sī domī mānsisset, numquam vulnerātus esset.','Sī domī mānsisset, praemium accēpisset.','Sī mīles essem, Germānōs vincerem.'],'g:condirr'],
['Quid avus fēcit, cum iuvenis esset?',['Decem annōs stipendia fēcit.','In Graeciā multōs annōs habitāvit.','Pīrāta fuit et nāvēs cēpit.'],'g:cumsubj']],
form:[
['Sī cohortēs nōn vēnissent, Pūblius ___.',['periisset','periit','perībit'],'g:condirr','If the cohorts had not come, Publius would have died.'],
['Sī ego mīles ___, Germānōs vincerem.',['essem','sum','eram'],'g:condirr','If I were a soldier, I would defeat the Germans.'],
['Sī domī mānsisset, numquam vulnerātus ___.',['esset','est','erat'],'g:subjplpf','If he had stayed at home, he would never have been wounded.'],
['Cum iuvenis ___, stipendia fēcī.',['essem','eram','sum'],'g:cumsubj','When I was young, I served in the army.']],
prod:[
['Quid Aurēlia dīxit? (perīre)',[['periisset']],'Sī cohortēs nōn vēnissent, Pūblius periisset.','g:condirr','What did Aurelia say?'],
['Quid Mārcus faceret, sī mīles esset? (vincere)',[['vinceret'],['vincerem']],'Germānōs omnēs vinceret.','g:condirr','What would Marcus do if he were a soldier?'],
['Quid Claudia optat? (utinam, esse)',[['utinam'],['esset']],'Utinam Pūblius incolumis domī esset!','g:utinam','What does Claudia wish?']]},

{title:'Gāius rescrībit',svg:SVG33d,
sents:[
['Avus|avus|nom Gāiō|gaius|dat : « Tū|tu|nom,pers , quī|qui|nom,rel bene|bene| scrībis|scribo|v2s , Pūbliō|publius|dat rescrībitō|rescribo|imp,futimp ; et|et|conj scītō|scio|imp,futimp : mīlitēs|miles|nompl,decl3 , cum|cum| procul|procul| ā|ab|prepabl suīs|suus|adj,ablpl,suus sunt|sum|esse,v3p , epistulās|epistula|accpl libentissimē|libenter|adv legunt|lego|v3p . »','Grandfather to Gaius: "You, who write well, are to write back to Publius; and know this: soldiers, when they are far from their families, are most glad to read letters."'],
['Gāius|gaius|nom stilum|stilus|acc sūmit|sumo|v3s et|et|conj , cum|cum|cumsubj diū|diu| cōgitāvisset|cogito|v3s,subjplpf,cumsubj , haec|hic|accpl,hic scrībit|scribo|v3s : « Gāius|gaius|nom Pūbliō|publius|dat suō|suus|adj,dat,suus salūtem|salus|acc,decl3 dīcit|dico|v3s . Cum|cum|cumsubj epistulam|epistula|acc tuam|tuus|adj,acc lēgissēmus|lego|v1p,subjplpf,cumsubj , omnēs|omnis|nompl,decl3 et|et|conj gāvīsī|gaudeo|perf,perfpass,nompl,deptemp et|et|conj territī|terreo|perf,pass,perfpass,nompl sumus|sum|esse,v1p,perfpass . »','Gaius takes his stylus and, when he had thought for a long time, writes this: "Gaius sends greetings to his Publius. When we had read your letter, we were all both glad and frightened."'],
['« Māter|mater|nom,decl3 dīcit|dico|v3s : ‹ Sī|si| mē|ego|acc,pers amās|amo|v2s , hostēs|hostis|accpl,decl3 cavētō|caveo|imp,futimp , nec|nec| temere|temere| in|in|adacc proelium|proelium|acc,adacc ruitō|ruo|imp,futimp ! › Avus|avus|nom dīcit|dico|v3s : ‹ Fortis|fortis|adj,nom,decl3 estō|sum|esse,imp,esto , sed|sed|conj prūdēns|prudens|adj,nom,decl3 ; et|et|conj mementō|memini|imp,futimp,memini tē|tu|acc,pers,indst nōn|non|conj sōlum|solum| mīlitem|miles|acc,decl3,indst sed|sed|conj etiam|etiam| fīlium|filius|acc,indst esse|sum|inf,indst . › »','"Mother says: \'If you love me, beware of the enemy, and do not rush rashly into battle!\' Grandfather says: \'Be brave, but sensible; and remember that you are not only a soldier but also a son.\'"'],
['« Mārcus|marcus|nom rogat|rogo|v3s quot|quot| Germānōs|germanus|accpl occīderīs|occido|v2s,subjperf,indq,seq ; Claudia|claudia|nom autem|autem| rogat|rogo|v3s num|num2|indq bracchium|bracchium|nom tuum|tuus|adj,nom iam|iam| sānum|sanus|adj,nom sit|sum|esse,subjpr,indq , et|et|conj dīcit|dico|v3s sē|se|acc,pers,indst tibi|tu|dat,pers nucēs|nux|accpl,decl3,indst servāre|servo|inf,indst . »','"Marcus asks how many Germans you have killed; Claudia, however, asks whether your arm is healthy yet, and says she is keeping nuts for you."'],
['« Pater|pater|nom,decl3 in|in|inabl Graeciā|graecia|inabl est|sum|esse , ubi|ubi| mercēs|merx|accpl,decl3 bene|bene| vēndidit|vendo|v3s,perf ; sī|si|condirr nōs|nos|nom,pers cum|cum|prepabl eō|is|abl,isea,prepabl nāvigāvissēmus|navigo|v1p,subjplpf,condirr , pīrātās|pirata|accpl quoque|quoque| vīdissēmus|video|v1p,subjplpf,condirr ! Cum|cum| domum|domus|acc,domus redierit|redeo|v3s,futp , tē|tu|acc,pers vīsere|viso|inf volet|volo|volo,v3s,fut . »','"Father is in Greece, where he has sold his goods well; if we had sailed with him, we would have seen pirates too! When he has come home, he will want to visit you."'],
['« Valētō|valeo|imp,futimp , Pūblī|publius|voc , et|et|conj , cum|cum| stipendia|stipendium|accpl fēceris|facio|v2s,futp , ad|ad|adacc nōs|nos|acc,pers,adacc redītō|redeo|imp,futimp ! » Aurēlia|aurelia|nom epistulam|epistula|acc signat|signo|v3s et|et|conj nūntiō|nuntius|dat dat|do|v3s , ut|ut2|ut eam|is|acc,isea in|in|adacc Germāniam|germania|acc,adacc ferat|fero|v3s,subjpr,ut,seq .','"Farewell, Publius, and when you have finished your service, come back to us!" Aurelia seals the letter and gives it to the messenger to take to Germany.']],
comp:[
['Quid avus Gāium facere iubet?',['Pūbliō rescrībere.','Mīlitem fierī.','Germāniam vīsere.'],'g:futimp'],
['Quid Gāius fēcit, cum diū cōgitāvisset?',['Epistulam scrīpsit.','Dormīvit.','Ad castra iit.'],'g:subjplpf'],
['Quid māter Pūblium monet?',['Hostēs cavētō, nec temere in proelium ruitō.','Multōs Germānōs occīditō et vincitō.','Statim domum redītō, sī mē amās.'],'g:futimp'],
['Quid Mārcus rogat?',['Quot Germānōs Pūblius occīderit.','Num Pūblius nucēs edere velit.','Ubi castra Rōmāna sint.'],'g:subjperf'],
['Quid accidisset, sī līberī cum patre nāvigāvissent?',['Pīrātās quoque vīdissent.','In Germāniā essent.','Nihil.'],'g:condirr']],
form:[
['Tū Pūbliō ___.',['rescrībitō','rescrībis','rescrīpsistī'],'g:futimp','You are to write back to Publius.'],
['___ tē fīlium esse.',['Mementō','Meministī','Meminisse'],'g:futimp','Remember that you are a son.'],
['Cum epistulam tuam ___, gāvīsī sumus.',['lēgissēmus','lēgimus','legerēmus'],'g:subjplpf','When we had read your letter, we were glad.'],
['Sī cum eō nāvigāvissēmus, pīrātās ___.',['vīdissēmus','vīdimus','vidēbimus'],'g:condirr','If we had sailed with him, we would have seen pirates.']],
prod:[
['Quid avus Gāiō dīcit? (rescrībere, imperātīvus futūrī)',[['rescribito']],'Pūbliō rescrībitō.','g:futimp','What does Grandfather tell Gaius?'],
['Quid avus Pūblium monet? (meminisse)',[['memento']],'Mementō tē etiam fīlium esse.','g:futimp','What does Grandfather remind Publius?'],
['Quid accidisset, sī līberī cum patre nāvigāvissent? (vidēre)',[['vidissent'],['vidissemus']],'Pīrātās vīdissent.','g:condirr','What would have happened if the children had sailed with their father?']]}
]}
});

Object.assign(M.cards,{
cc:{t:'Pluperfect subjunctive; cum + subjunctive; unreal conditions; future imperative',h:`<p>The <b class="lat">coniūnctīvus plūsquamperfectī</b> = perfect infinitive + endings: <span class="lat">amāvisse-m, vīdisse-s, fuisse-t</span>; passive <span class="lat">vulnerātus esset</span>.</p>
<p><b class="lat">cum + coniūnctīvus</b> in a story: imperfect = "while/as" (<span class="lat">cum iter facerēmus</span>), pluperfect = "when/after" (<span class="lat">cum pīla mīsissēmus</span>).</p>
<table class="par lat"><tr><th>condiciō irrealis</th><th>sī…</th><th>main clause</th></tr><tr><td>now</td><td>sī mīles essem</td><td>pugnārem</td></tr><tr><td>past</td><td>sī nōn vēnissent</td><td>periisset</td></tr></table>
<p><b class="lat">Imperātīvus futūrī</b>: <b>-tō</b> (sg.), <b>-tōte</b> (pl.): <span class="lat">scītō, mementō, estō, cavētō, redītō</span>.</p>
<p>Distributives continue: <span class="lat">quīnī, sēnī, dēnī</span> "five, six, ten each".</p>`}});
Object.assign(M.ck,{subjplpf:'cc',cumsubj:'cc',condirr:'cc',futimp:'cc'});
M.pairs.push(
['If he had stayed at home, he would not have been wounded.','Sī domī mānsisset, vulnerātus nōn esset.','Sī domī mānserat, vulnerātus nōn est.','g:condirr','Unreal past: pluperfect subjunctive in both clauses.'],
['While we were marching, the enemy attacked.','Cum iter facerēmus, hostēs impetum fēcērunt.','Cum iter fēcimus, hostēs impetum faciēbant.','g:cumsubj','Narrative cum takes the subjunctive: imperfect for "while".'],
['Remember!','Mementō!','Meministī!','g:futimp','The imperative of meminisse is the future form mementō.']);
M.trans.push(
['Make it unreal (now): "Sī mīles sum, pugnō."','Sī mīles sum, pugnō.',['Sī mīles essem, pugnārem.'],'g:condirr'],
['Make it unreal (past): "Sī cohortēs nōn veniunt, Pūblius perit."','Sī cohortēs nōn veniunt, Pūblius perit.',['Sī cohortēs nōn vēnissent, Pūblius periisset.'],'g:subjplpf']);
})();
