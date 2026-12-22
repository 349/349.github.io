/* Latina Viva: chapter XXIX (Nāvigāre necesse est), Titus must sail again; grandfather tells the tale of Polycrates' ring; the sailors keep faith. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG29a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Titus sits sadly in the garden of the farm; Aurelia comes to him, worried; grandfather approaches with a stick">${sky('l29a','#cfe6f2','#f6fbff')}<rect y="240" width="800" height="100" fill="#7aa25a"/><circle cx="150" cy="130" r="70" fill="#4a7a3a"/><rect x="142" y="170" width="16" height="80" fill="#5a3a22"/><rect x="300" y="215" width="120" height="12" fill="#8a6a4a"/>
${fig(350,120,.75,'#8a6a4a','#c98f68','#2b2018')}${fig(470,110,.75,'#8e5a9a','#e0b48e','#3b2a20')}${fig(640,105,.78,'#d8d0c0','#c98f68','#e8e8e8')}<path d="M676 150 l14 120" stroke="#5a3a22" stroke-width="5"/>${dog(250,300,.5)}</svg>`;
const SVG29b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The tyrant Polycrates on a ship in the open sea throws a gold ring with a gem into the water; his island and palace behind">${sky('l29b','#9fd0ef','#eaf6ff')}<rect y="220" width="800" height="120" fill="#2f6fa8"/><path d="M0 220 q120 -80 260 0z" fill="#8a9a6a"/><rect x="90" y="170" width="80" height="40" fill="#e8e0d0"/><path d="M85 170 l45 -25 l45 25z" fill="#c0392b"/>
<path d="M380 240 h280 l-34 44 h-212z" fill="#6a4a2a"/><rect x="510" y="110" width="7" height="130" fill="#3a2414"/><path d="M517 116 l80 50 h-80z" fill="#f1e7d0"/>${fig(450,140,.6,'#7a2a6a','#c98f68','#2b2018')}<circle cx="380" cy="170" r="9" fill="none" stroke="#e8c040" stroke-width="4"/><circle cx="380" cy="161" r="4" fill="#3ac07a"/></svg>`;
const SVG29c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the palace kitchen cooks cut open a huge fish and find the ring; a fisherman stands by proudly; the tyrant watches">${sky('l29c','#4a3a30','#7a5a44')}<rect y="250" width="800" height="90" fill="#8a6a4a"/><rect x="250" y="215" width="320" height="16" fill="#5a3a22"/>
<ellipse cx="410" cy="200" rx="120" ry="28" fill="#8aa0b0"/><path d="M530 200 l50 -30 v60z" fill="#8aa0b0"/><circle cx="330" cy="194" r="5" fill="#222"/><circle cx="430" cy="200" r="8" fill="none" stroke="#e8c040" stroke-width="3"/>
${fig(220,120,.6,'#5a6a7a','#c98f68','#3b2a20')}${fig(610,110,.66,'#7a2a6a','#c98f68','#2b2018')}${fig(700,130,.55,'#d8d0c0','#e0b48e','#3b2a20')}</svg>`;
const SVG29d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sailors arrive at the farm gate to thank Titus; the helmsman shakes his hand; Gaius writes in his little book; Marcus pulls a face at a fish">${sky('l29d','#bfe3f5','#f4fbff')}<rect y="240" width="800" height="100" fill="#a07a50"/><rect x="60" y="120" width="20" height="130" fill="#b0a080"/><rect x="200" y="120" width="20" height="130" fill="#b0a080"/>
${fig(120,120,.62,'#5a6a4a','#c98f68','#2b2018')}${fig(170,125,.58,'#6a7a8a','#c98f68','#2b2018')}${fig(300,115,.66,'#8a6a4a','#c98f68','#2b2018')}${fig(250,118,.66,'#4a5a6a','#c98f68','#e8e8e8')}${fig(480,150,.55,'#3d6fa0','#e0b48e','#3b2a20')}<rect x="500" y="200" width="40" height="26" fill="#d8c070"/>${fig(620,160,.5,'#5a6a7a','#e0b48e','#3b2a20')}<ellipse cx="680" cy="230" rx="30" ry="10" fill="#8aa0b0"/></svg>`;

Object.assign(M.gr,{
fear:['Clauses of fearing (timeō nē)','timeō nē cadās: I am afraid that you may fall; past: timēbam nē caderēs (sequence of tenses).',5],
necesse:['necesse est + infinitive','nāvigāre necesse est: it is necessary to sail; mihi necesse est īre: I must go.',5]});
M.ln=Object.assign(M.ln||{},{fear:'Verba timendī',necesse:'necesse est'});

Object.assign(M.lex,{
causa:['causa, -ae f.','id propter quod aliquid fit','cause, reason'],
pereo:['pereō, perīre, -iisse','mortem obīre; āmittī','perish, be lost'],
incido:['incidō, incidere, -cidisse (in + acc.)','cadere in; subitō venīre in','fall into, run into'],
nuper:['nūper','paucīs diēbus ante','recently'],
alo:['alō, alere, -uisse, altum','cibum dare','feed, nourish'],
poeta:['poēta, -ae m.','quī carmina facit','poet'],
altum:['altum, -ī n.','mare procul ā terrā','the open sea'],
credo:['crēdō, crēdere, -didisse (+ dat.)','putāre vērum esse; fidem habēre','believe, trust'],
afficio:['afficiō, afficere, -fēcisse, -fectum','facere ut aliquis aliquid sentiat (dolōre, gaudiō)','affect, strike (with)'],
misere:['miserē','modō miserō','miserably'],
fortuna:['fortūna, -ae f.','id quod hominibus accidit, bonum aut malum; dea quae hoc dat','fortune, luck'],
felicitas:['fēlīcitās, -ātis f.','rēs fēlīx, fortūna bona','good fortune, happiness'],
invidia:['invidia, -ae f.','dolor quod alius fēlīx est','envy'],
invideo:['invideō, invidēre, -vīdisse (+ dat.)','dolēre quod alius fēlīx est','envy, begrudge'],
tyrannus:['tyrannus, -ī m.','vir quī sōlus cīvitātī imperat, nōn lēge rēx','tyrant, sole ruler'],
iactura:['iactūra, -ae f.','rēs āmissae (ut mercēs in mare iactae)','loss'],
lucrum:['lucrum, -ī n.','pecūnia quam mercātor accipit plūs quam dedit','profit'],
tristitia:['trīstitia, -ae f.','animus trīstis','sadness'],
divitiae:['dīvitiae, -ārum f. pl.','multa pecūnia, multae rēs pretiōsae','riches'],
fundus:['fundus, -ī m.','ager cum vīllā','farm, estate'],
fides:['fidēs, -eī f.','id quod facit ut hominēs aliīs crēdant; prōmissum servātum','faith, loyalty'],
beneficium:['beneficium, -ī n.','rēs bona quae aliī datur','kindness, favour'],
maleficium:['maleficium, -ī n.','rēs mala quae aliī fit','wrongdoing'],
fidicen:['fidicen, -inis m.','quī fidibus (citharā) canit','lyre player'],
carmen:['carmen, -inis n.','verba quae canuntur','song, poem'],
cantus:['cantus, -ūs m.','id quod canitur','singing, song'],
delphinus:['delphīnus, -ī m.','animal maris quod piscī simile est','dolphin'],
dorsum:['dorsum, -ī n.','pars posterior corporis','back'],
necesse:['necesse, indēcl.','quod fierī dēbet (necesse est)','necessary'],
potius:['potius','magis (quam aliud)','rather'],
calamitas:['calamitās, -ātis f.','rēs mala et magna','disaster'],
faveo:['faveō, favēre, fāvisse (+ dat.)','bonum velle, adiuvāre','favour, support'],
perterritus:['perterritus, -a, -um','valdē territus','terrified'],
regia:['rēgia, -ae f.','domus rēgis','palace'],
evenio:['ēveniō, ēvenīre, -vēnisse','accidere, fierī','turn out, happen'],
abicio:['abiciō, abicere, -iēcisse, -iectum','procul iacere','throw away'],
minuo:['minuō, minuere, -uisse, -ūtum','minōrem facere','lessen'],
conscendo:['cōnscendō, cōnscendere, -scendisse','in nāvem ascendere','go on board'],
coquus:['coquus, -ī m.','quī cibum parat','cook'],
quidam:['quīdam, quaedam, quoddam','ūnus (nōn nōminātus)','a certain'],
nimis:['nimis','plūs quam satis','too much'],
devoro:['dēvorāre','avidē edere','swallow, devour'],
reduco:['redūcō, redūcere, -dūxisse, -ductum','dūcere unde vēnit','bring back'],
samus:['Samus, -ī f.','īnsula Graeca prope Asiam','Samos'],
polycrates:['Polycratēs, -is m.','tyrannus Samī','Polycrates'],
amasis:['Amāsis, -is m.','rēx Aegyptī','Amasis'],
amicitia:['amīcitia, -ae f.','amor inter amīcōs','friendship'],
dolus:['dolus, -ī m.','ars mala quā alius dēcipitur','trick'],
});

M.ch.push({id:'c29',title:'Nāvigāre necesse est',svg:SVG29a,sents:[['Nāvigāre|navigo|inf necesse|necesse|necesse est|sum|esse .','It is necessary to sail.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c29:{parts:[{title:'Timor Aurēliae',svg:SVG29a,
sents:[
['Paucīs|paucus|adj,ablpl diēbus|dies|ablpl,time,decl5 post|post| Titus|titus|nom , quī|qui|nom,rel magnam|magnus|adj,acc iactūram|iactura|acc fēcerat|facio|v3s,plpf , trīstis|tristis|adj,nom,decl3 in|in|inabl hortō|hortus|inabl sedēbat|sedeo|v3s,impf ; tanta|tantus|adj,nom enim|enim| erat|sum|esse,impf eius|is|gen,isea trīstitia|tristitia|nom ut|ut2|result neque|neque| edere|edo|inf neque|neque| dormīre|dormio|inf vellet|volo|volo,v3s,subjimpf,result .','A few days later Titus, who had suffered a great loss, was sitting sadly in the garden; his sadness was so great that he wanted neither to eat nor to sleep.'],
['Aurēlia|aurelia|nom ad|ad|adacc eum|is|acc,isea,adacc accēdit|accedo|v3s et|et|conj eum|is|acc,isea ōrat|oro|v3s ut|ut2|indcmd,seq causam|causa|acc trīstitiae|tristitia|gen sibi|se|dat,pers dīcat|dico|v3s,subjpr,indcmd,seq .','Aurelia comes up to him and begs him to tell her the cause of his sadness.'],
['Titus|titus|nom : « Mercēs|merx|nompl,decl3 quās|qui|accpl,rel in|in|adacc mare|mare|acc,adacc,neut3 iēcimus|iacio|v1p,perf magnī|magnus|adj,gen pretiī|pretium|gen erant|sum|esse,impf,v3p , et|et|conj tōtum|totus|adj,nom lucrum|lucrum|nom huius|hic|gen,hic annī|annus|gen periit|pereo|v3s,perf . Nisi|nisi| iterum|iterum| in|in|adacc Graeciam|graecia|acc,adacc nāvigābō|navigo|v1s,fut , pecūniam|pecunia|acc nōn|non|conj habēbimus|habeo|v1p,fut . »','Titus: "The goods that we threw into the sea were of great value, and this year\'s whole profit is lost. Unless I sail to Greece again, we shall have no money."'],
['Aurēlia|aurelia|nom perterrita|perterritus|adj,nom : « Timeō|timeo|v1s nē|ne3|fear iterum|iterum| in|in|adacc tempestātem|tempestas|acc,adacc,decl3 incidās|incido|v2s,subjpr,fear,seq ! Nūper|nuper| tam|tam| prope|prope| mortem|mors|acc,decl3 fuistī|sum|esse,perf,v2s ut|ut2|result nōs|nos|nom,pers omnēs|omnis|adj,nompl,decl3 dē|de|prepabl vītā|vita|abl,prepabl tuā|tuus|adj,abl dēspērārēmus|despero|v1p,subjimpf,result . »','Aurelia, terrified: "I am afraid that you may run into a storm again! Recently you were so close to death that all of us despaired of your life."'],
['Titus|titus|nom : « Ego|ego|nom,pers quoque|quoque| timeō|timeo|v1s , uxor|uxor|voc,decl3 ; sed|sed|conj nāvigāre|navigo|inf necesse|necesse|necesse est|sum|esse . Mercātor|mercator|nom,decl3 quī|qui|nom,rel nāvigāre|navigo|inf nōn|non|conj audet|audeo|v3s mox|mox| pauper|pauper|adj,nom,decl3 fit|fio|v3s . »','Titus: "I am afraid too, wife; but it is necessary to sail. A merchant who does not dare to sail soon becomes poor."'],
['« Nōnne|nonne| fundus|fundus|nom noster|noster|adj,nom satis|satis| frūmentī|frumentum|gen et|et|conj vīnī|vinum|gen nōbīs|nos|dat,pers dat|do|v3s ? » inquit|inquit| Aurēlia|aurelia|nom . « Vīta|vita|nom tua|tuus|adj,nom mihi|ego|dat,pers cārior|carus|adj,comp est|sum|esse quam|quam2| omnēs|omnis|adj,nompl,decl3 dīvitiae|divitiae|nompl . »','"Doesn\'t our farm give us enough grain and wine?" says Aurelia. "Your life is dearer to me than all riches."'],
['Titus|titus|nom : « Fundus|fundus|nom nōs|nos|acc,pers alit|alo|v3s , sed|sed|conj nōn|non|conj satis|satis| est|sum|esse . Domus|domus|nom,decl4 , servī|servus|nompl , vestēs|vestis|nompl,decl3 līberōrum|liberi|gen : haec|hic|nompl,hic omnia|omnis|nompl,decl3 pecūniā|pecunia|abl,ablmeans emuntur|emo|pass3,v3p . Mihi|ego|dat,pers necesse|necesse|necesse est|sum|esse lucrum|lucrum|acc quaerere|quaero|inf . »','Titus: "The farm feeds us, but it is not enough. The house, the slaves, the children\'s clothes: all these are bought with money. I have to look for profit."'],
['Interim|interim| avus|avus|nom , quī|qui|nom,rel omnia|omnis|accpl,decl3 audīverat|audio|v3s,plpf , ad|ad|adacc eōs|is|accpl,isea,adacc venit|venio|v3s : « Nōlī|nolo|imp,noli timēre|timeo|inf , Aurēlia|aurelia|voc , nē|ne3|fear Neptūnus|neptunus|nom fīlium|filius|acc meum|meus|adj,acc perdat|perdo|v3s,subjpr,fear ; timē|timeo|imp potius|potius| nē|ne3|fear fortūna|fortuna|nom eī|is|dat,isea nimis|nimis| faveat|faveo|v3s,subjpr,fear ! »','Meanwhile Grandfather, who had heard everything, comes up to them: "Don\'t be afraid, Aurelia, that Neptune will destroy my son; be afraid rather that fortune may favour him too much!"'],
['Līberī|liberi|nompl mīrantur|miror|dep,v3p : « Cūr|cur| fortūnam|fortuna|acc bonam|bonus|adj,acc timēre|timeo|inf necesse|necesse|necesse est|sum|esse ? » Avus|avus|nom sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 cōnsīdit|consido|v3s , ut|ut2|ut fābulam|fabula|acc nārret|narro|v3s,subjpr,ut,seq dē|de|prepabl tyrannō|tyrannus|abl,prepabl quem|qui|acc,rel fortūna|fortuna|nom nimis|nimis| amāvit|amo|v3s,perf .','The children are amazed: "Why is it necessary to fear good fortune?" Grandfather sits down under the tree to tell a story about a tyrant whom fortune loved too much.']],
comp:[
['Cūr Titus neque edere neque dormīre volēbat?',['Tanta erat eius trīstitia.','Aeger erat et caput eī dolēbat.','Cibus malus erat et lectus dūrus.'],'g:result'],
['Quid Aurēlia Titum ōrat?',['Ut causam trīstitiae sibi dīcat.','Ut sēcum in urbem Rōmam eat.','Ut fundum avī statim vēndat.'],'g:indcmd'],
['Quid Aurēlia timet?',['Nē Titus iterum in tempestātem incidat.','Nē fundus avī frūmentum nōn det.','Nē līberī in vīllā aegrōtent.'],'g:fear'],
['Cūr Titō necesse est nāvigāre?',['Sine lucrō pecūniam nōn habēbunt.','Neptūnō in Graeciā sacrificāre vult.','Avus eum in Siciliam īre iubet.'],'g:necesse'],
['Quid avus timendum esse dīcit?',['Fortūnam quae nimis favet.','Neptūnum et tempestātēs maris.','Pīrātās quī in marī nāvigant.'],'v:fortuna']],
form:[
['Timeō nē iterum in tempestātem ___.',['incidās','incidis','incīderēs'],'g:fear','I am afraid that you may run into a storm again.'],
['Tam prope mortem fuistī ut omnēs ___.',['dēspērārēmus','dēspērēmus','dēspērābāmus'],'g:seq','You were so close to death that we all despaired.'],
['Aurēlia eum ōrat ut causam sibi ___.',['dīcat','dīceret','dīcit'],'g:seq','Aurelia begs him to tell her the reason.'],
['Timē potius nē fortūna eī nimis ___.',['faveat','favet','favēret'],'g:fear','Be afraid rather that fortune may favour him too much.']],
prod:[
['Quid Aurēlia timet? (incidere)',[['incidat']],'Timet nē Titus in tempestātem incidat.','g:fear','What is Aurelia afraid of?'],
['Quid Titō necesse est? (nāvigāre)',[['necesse'],['navigare']],'Eī necesse est nāvigāre.','g:necesse','What must Titus do?'],
['Cūr avus sub arbore cōnsīdit? (nārrāre)',[['nārret']],'Ut fābulam nārret.','g:ut','Why does Grandfather sit down under the tree?']]},

{title:'Ānulus Polycratis',svg:SVG29b,
sents:[
['« Ōlim|olim| in|in|inabl īnsulā|insula|inabl Samō|samus|inabl tyrannus|tyrannus|nom erat|sum|esse,impf , nōmine|nomen|abl,neut3 Polycratēs|polycrates|nom,decl3 , cuius|qui|gen,rel fēlīcitās|felicitas|nom,decl3 tanta|tantus|adj,nom erat|sum|esse,impf ut|ut2|result omnia|omnis|nompl,decl3 quae|qui|accpl,rel incipiēbat|incipio|v3s,impf bene|bene| ēvenīrent|evenio|v3p,subjimpf,result . »','"Once on the island of Samos there was a tyrant named Polycrates, whose good fortune was so great that everything he began turned out well."'],
['« Nāvēs|navis|nompl,decl3 eius|is|gen,isea tot|tot| erant|sum|esse,impf,v3p ut|ut2|result nēmō|nemo|nom in|in|inabl illō|ille|adj,abl marī|mare|inabl,neut3 cum|cum|prepabl eō|is|abl,isea,prepabl pugnāre|pugno|inf audēret|audeo|v3s,subjimpf,result ; urbēs|urbs|accpl,decl3 et|et|conj īnsulās|insula|accpl multās|multus|adj,accpl cēpit|capio|v3s,perf , et|et|conj dīvitiae|divitiae|nompl eius|is|gen,isea cotīdiē|cotidie| crēscēbant|cresco|v3p,impf . »','"His ships were so many that no one in that sea dared to fight against him; he took many cities and islands, and his riches grew every day."'],
['« In|in|inabl rēgiā|regia|inabl eius|is|gen,isea fidicinēs|fidicen|nompl,decl3 et|et|conj poētae|poeta|nompl canēbant|cano|v3p,impf ; carmina|carmen|nompl,neut3 eōrum|is|gen,isea tam|tam| dulcia|dulcis|adj,nompl,decl3 erant|sum|esse,impf,v3p ut|ut2|result hospitēs|hospes|nompl,decl3 domum|domus|acc,domus redīre|redeo|inf nōllent|nolo|volo,v3p,subjimpf,result . »','"In his palace lyre players and poets sang; their songs were so sweet that guests did not want to go home."'],
['« Amīcus|amicus|nom Polycratis|polycrates|gen,decl3 erat|sum|esse,impf Amāsis|amasis|nom,decl3 , rēx|rex|nom,decl3 Aegyptī|aegyptus|gen , vir|vir|nom sapiēns|sapiens|adj,nom,decl3 . Is|is|nom,isea , ubi|ubi| dē|de|prepabl tantā|tantus|adj,abl fēlīcitāte|felicitas|abl,prepabl,decl3 amīcī|amicus|gen audīvit|audio|v3s,perf , sollicitus|sollicitus|adj,nom factus|facio|perf,pass,perfpass,nom est|sum|esse,perfpass et|et|conj epistulam|epistula|acc ad|ad|adacc eum|is|acc,isea,adacc mīsit|mitto|v3s,perf . »','"A friend of Polycrates was Amasis, king of Egypt, a wise man. When he heard about his friend\'s great good fortune, he became anxious and sent him a letter."'],
['« In|in|inabl epistulā|epistula|inabl scrīptum|scribo|perf,pass,perfpass,nom erat|sum|esse,plpf : ‹ Gaudeō|gaudeo|v1s quod|quod| tibi|tu|dat,pers omnia|omnis|nompl,decl3 bene|bene| ēveniunt|evenio|v3p ; sed|sed|conj timeō|timeo|v1s nē|ne3|fear dī|deus|nompl tibi|tu|dat,pers invideant|invideo|v3p,subjpr,fear . Deī|deus|nompl enim|enim| hominēs|homo|accpl,decl3 nimis|nimis| fēlīcēs|felix|adj,accpl,decl3 nōn|non|conj amant|amo|v3p ; magna|magnus|adj,nom est|sum|esse invidia|invidia|nom deōrum|deus|gen . › »','"In the letter was written: \'I am glad that everything turns out well for you; but I am afraid that the gods may envy you. For the gods do not love men who are too fortunate; great is the envy of the gods.\'"'],
['« ‹ Itaque|itaque| tē|tu|acc,pers moneō|moneo|v1s ut|ut2|indcmd,seq id|is|acc,isea quod|qui|acc,rel tibi|tu|dat,pers cārissimum|carus|adj,nom est|sum|esse abiciās|abicio|v2s,subjpr,indcmd,seq , nē|ne3|ut fortūna|fortuna|nom tua|tuus|adj,nom tōta|totus|adj,nom in|in|adacc calamitātem|calamitas|acc,adacc,decl3 vertātur|verto|pass3,subjpr,ut,seq . › »','"\'So I advise you to throw away what is dearest to you, so that your whole fortune may not be turned into disaster.\'"'],
['« Polycratēs|polycrates|nom,decl3 , epistulā|epistula|abl,ablabs lēctā|lego|perf,pass,perfpass,abl,ablabs , diū|diu| tacēbat|taceo|v3s,impf ; tandem|tandem| ānulum|anulus|acc suum|suus|adj,acc,suus aureum|aureus|adj,acc abicere|abicio|inf cōnstituit|constituo|v3s,perf , in|in|inabl quō|qui|abl,rel gemma|gemma|nom pulcherrima|pulcher|adj,nom erat|sum|esse,impf . »','"Polycrates, after reading the letter, was silent for a long time; at last he decided to throw away his gold ring, in which there was a very beautiful gem."'],
['« Nāvem|navis|acc,decl3 cōnscendit|conscendo|v3s,perf et|et|conj , ubi|ubi| in|in|adacc altum|altum|acc,adacc vectus|veho|perf,pass,perfpass,nom est|sum|esse,perfpass , ānulum|anulus|acc in|in|adacc mare|mare|acc,adacc,neut3 iēcit|iacio|v3s,perf , ut|ut2|ut fortūnam|fortuna|acc suam|suus|adj,acc,suus minueret|minuo|v3s,subjimpf,ut,seq . Deinde|deinde| domum|domus|acc,domus rediit|redeo|v3s,perf , tam|tam| trīstis|tristis|adj,nom,decl3 ut|ut2|result lacrimās|lacrima|accpl tenēre|teneo|inf nōn|non|conj posset|possum|poss,v3s,subjimpf,result . »','"He went on board a ship and, when he had been carried out to the open sea, threw the ring into the water to lessen his good fortune. Then he went home, so sad that he could not hold back his tears."']],
comp:[
['Quanta erat fēlīcitās Polycratis?',['Tanta ut omnia bene ēvenīrent.','Parva, nam pauper erat et miser.','Nūlla, quia omnia male ēveniēbant.'],'g:result'],
['Cūr nēmō cum Polycrate pugnāre audēbat?',['Nāvēs eius tot erant.','Amāsis eum dēfendēbat.','Īnsula eius longē aberat.'],'g:result'],
['Quid Amāsis timēbat?',['Nē dī Polycratī invidērent.','Nē Polycratēs Aegyptum caperet.','Nē ānulus perīret.'],'g:fear'],
['Quid Amāsis Polycratem monuit?',['Ut rem sibi cārissimam abiceret.','Ut nāvēs plūrēs aedificāret.','Ut in Aegyptum venīret.'],'g:indcmd'],
['Cūr Polycratēs ānulum in mare iēcit?',['Ut fortūnam suam minueret.','Quia ānulus malus erat.','Ut Neptūnō sacrificāret.'],'g:ut']],
form:[
['Timeō nē dī tibi ___.',['invideant','invidērent','invident'],'g:fear','I am afraid that the gods may envy you.'],
['Tē moneō ut ānulum ___.',['abiciās','abicerēs','abicis'],'g:seq','I advise you to throw away the ring.'],
['Fēlīcitās tanta erat ut omnia bene ___.',['ēvenīrent','ēveniant','ēveniēbant'],'g:result','His fortune was so great that everything turned out well.'],
['Ānulum iēcit ut fortūnam suam ___.',['minueret','minuat','minuit'],'g:seq','He threw the ring to lessen his good fortune.']],
prod:[
['Quid Amāsis timet? (invidēre)',[['invideant']],'Timet nē dī Polycratī invideant.','g:fear','What is Amasis afraid of?'],
['Quam dulcia erant carmina? (nōlle)',[['nollent']],'Tam dulcia ut hospitēs domum redīre nōllent.','g:result','How sweet were the songs?'],
['Cūr Polycratēs ānulum abiēcit? (minuere)',[['minueret']],'Ut fortūnam suam minueret.','g:ut','Why did Polycrates throw the ring away?']]},

{title:'Piscātor et piscis',svg:SVG29c,
sents:[
['« Paucīs|paucus|adj,ablpl diēbus|dies|ablpl,time,decl5 post|post| piscātor|piscator|nom,decl3 quīdam|quidam|adj,nom piscem|piscis|acc,decl3 tam|tam| magnum|magnus|adj,acc cēpit|capio|v3s,perf ut|ut2|result eum|is|acc,isea nōn|non|conj in|in|inabl forō|forum|inabl vēnderet|vendo|v3s,subjimpf,result , sed|sed|conj tyrannō|tyrannus|dat dōnō|donum|dat daret|do|v3s,subjimpf,result . »','"A few days later a certain fisherman caught a fish so big that he did not sell it in the market but gave it to the tyrant as a gift."'],
['« Ad|ad|adacc rēgiam|regia|acc,adacc vēnit|venio|v3s,perf et|et|conj Polycratem|polycrates|acc,decl3 ōrāvit|oro|v3s,perf ut|ut2|indcmd,seq dōnum|donum|acc acciperet|accipio|v3s,subjimpf,indcmd,seq : ‹ Ō|o| rēx|rex|voc,decl3 , hic|hic|nom,hic piscis|piscis|nom,decl3 tam|tam| pulcher|pulcher|adj,nom est|sum|esse ut|ut2|result eum|is|acc,isea tibi|tu|dat,pers dare|do|inf velim|volo|volo,v1s,subjpr,result . › »','"He came to the palace and begged Polycrates to accept the gift: \'O king, this fish is so fine that I want to give it to you.\'"'],
['« Polycratēs|polycrates|nom,decl3 piscātōrem|piscator|acc,decl3 laudāvit|laudo|v3s,perf et|et|conj eum|is|acc,isea ad|ad|adacc cēnam|cena|acc,adacc vocāvit|voco|v3s,perf . Coquī|coquus|nompl autem|autem| , ubi|ubi| piscem|piscis|acc,decl3 secuērunt|seco|v3p,perf , in|in|inabl ventre|venter|inabl,decl3 eius|is|gen,isea ānulum|anulus|acc aureum|aureus|adj,acc invēnērunt|invenio|v3p,perf ! »','"Polycrates praised the fisherman and invited him to dinner. But the cooks, when they cut open the fish, found the gold ring in its belly!"'],
['« Laetī|laetus|adj,nompl ad|ad|adacc dominum|dominus|acc,adacc currunt|curro|v3p et|et|conj ānulum|anulus|acc eī|is|dat,isea ostendunt|ostendo|v3p . Tantum|tantus|adj,nom erat|sum|esse,impf gaudium|gaudium|nom tyrannī|tyrannus|gen ut|ut2|result deōs|deus|accpl,indst sibi|se|dat,pers favēre|faveo|inf,indst crēderet|credo|v3s,subjimpf,result . »','"Joyfully they run to their master and show him the ring. The tyrant\'s joy was so great that he believed the gods favoured him."'],
['« Statim|statim| epistulam|epistula|acc ad|ad|adacc Amāsim|amasis|acc,adacc,decl3 mīsit|mitto|v3s,perf , ut|ut2|ut eī|is|dat,isea omnia|omnis|accpl,decl3 nārrāret|narro|v3s,subjimpf,ut,seq . Amāsis|amasis|nom,decl3 autem|autem| , epistulā|epistula|abl,ablabs lēctā|lego|perf,pass,perfpass,abl,ablabs , nōn|non|conj gaudēbat|gaudeo|v3s,impf sed|sed|conj valdē|valde| timēbat|timeo|v3s,impf . »','"At once he sent a letter to Amasis to tell him everything. But Amasis, after reading the letter, did not rejoice but was very afraid."'],
['« ‹ Nēmō|nemo|nom › inquit|inquit| ‹ fortūnam|fortuna|acc suam|suus|adj,acc,suus fugere|fugio|inf potest|possum|poss,v3s . Timeō|timeo|v1s nē|ne3|fear Polycratēs|polycrates|nom,decl3 magnā|magnus|adj,abl calamitāte|calamitas|abl,ablmeans,decl3 pereat|pereo|v3s,subjpr,fear . Itaque|itaque| amīcitiam|amicitia|acc eius|is|gen,isea relinquō|relinquo|v1s , nē|ne3|ut mors|mors|nom,decl3 amīcī|amicus|gen mē|ego|acc,pers quoque|quoque| dolōre|dolor|abl,ablmeans,decl3 afficiat|afficio|v3s,subjpr,ut,seq . › »','"\'No one,\' he said, \'can escape his fortune. I am afraid that Polycrates may perish in a great disaster. So I am giving up his friendship, so that my friend\'s death may not strike me too with grief.\'"'],
['« Nūntium|nuntius|acc Samum|samus|acc mīsit|mitto|v3s,perf , ut|ut2|ut amīcitiam|amicitia|acc fīnīret|finio|v3s,subjimpf,ut,seq . Nec|nec| multō|multus|abl post|post| Polycratēs|polycrates|nom,decl3 ab|ab|prepabl hoste|hostis|abl,prepabl,decl3 dolō|dolus|abl,ablmeans captus|capio|perf,pass,perfpass,nom est|sum|esse,perfpass et|et|conj miserē|misere| periit|pereo|v3s,perf . »','"He sent a messenger to Samos to end the friendship. Not long afterwards Polycrates was caught by an enemy by a trick and died miserably."'],
['Avus|avus|nom fīnit|finio|v3s : « Fortūna|fortuna|nom eius|is|gen,isea , quae|qui|nom,rel tam|tam| diū|diu| bona|bonus|adj,nom fuerat|sum|esse,plpf , tandem|tandem| in|in|adacc calamitātem|calamitas|acc,adacc,decl3 versa|verto|perf,pass,perfpass,nom est|sum|esse,perfpass . Itaque|itaque| timeō|timeo|v1s nē|ne3|fear quis|quis|nom,aliquis nimis|nimis| fēlīx|felix|adj,nom,decl3 sit|sum|esse,subjpr,fear ; fortūna|fortuna|nom enim|enim| numquam|numquam| manet|maneo|v3s . »','Grandfather finishes: "His fortune, which had been good for so long, was at last turned into disaster. So I fear for anyone who is too fortunate; for fortune never stays."']],
comp:[
['Cūr piscātor piscem nōn vēndidit?',['Tam magnus erat ut eum tyrannō daret.','Nēmō eum in forō emere voluit.','Piscis iam mortuus et malus erat.'],'g:result'],
['Quid coquī in ventre piscis invēnērunt?',['Ānulum aureum Polycratis.','Epistulam Amāsis rēgis.','Gemmam pretiōsam et novam.'],'v:anulus'],
['Quid Polycratēs crēdēbat?',['Deōs sibi favēre.','Deōs sibi invidēre.','Piscātōrem fūrem esse.'],'g:indst'],
['Quid Amāsis timēbat?',['Nē Polycratēs magnā calamitāte perīret.','Nē piscātor ānulum in forō vēnderet.','Nē Polycratēs sibi bellum īnferret.'],'g:fear'],
['Cūr Amāsis amīcitiam relīquit?',['Nē mors amīcī sē quoque dolōre afficeret.','Quia Polycratem numquam amāverat.','Quia ānulum Polycratis cupiēbat.'],'g:ut']],
form:[
['Piscātor eum ōrāvit ut dōnum ___.',['acciperet','accipiat','accēpit'],'g:seq','The fisherman begged him to accept the gift.'],
['Tantum erat gaudium ut deōs sibi favēre ___.',['crēderet','crēdat','crēdēbat'],'g:result','His joy was so great that he believed the gods favoured him.'],
['Timeō nē Polycratēs ___.',['pereat','perīret','perit'],'g:fear','I am afraid that Polycrates may perish.'],
['Timeō nē quis nimis fēlīx ___.',['sit','esset','est'],'g:fear','I am afraid that someone may be too fortunate.']],
prod:[
['Quid piscātor Polycratem ōrāvit? (accipere)',[['acciperet']],'Ōrāvit ut dōnum acciperet.','g:indcmd','What did the fisherman beg Polycrates?'],
['Quid Amāsis timet? (perīre)',[['pereat']],'Timet nē Polycratēs pereat.','g:fear','What is Amasis afraid of?'],
['Cūr Polycratēs epistulam mīsit? (nārrāre)',[['nārraret']],'Ut Amāsī omnia nārrāret.','g:ut','Why did Polycrates send a letter?']]},

{title:'Fidēs nautārum',svg:SVG29d,
sents:[
['Mārcus|marcus|nom : « Sed|sed|conj pater|pater|nom,decl3 noster|noster|adj,nom nōn|non|conj nimis|nimis| fēlīx|felix|adj,nom,decl3 est|sum|esse ; iactūram|iactura|acc fēcit|facio|v3s,perf ! Itaque|itaque| fortūna|fortuna|nom eī|is|dat,isea nōn|non|conj invidet|invideo|v3s . » Omnēs|omnis|nompl,decl3 rīdent|rideo|v3p , etiam|etiam| Titus|titus|nom .','Marcus: "But our father isn\'t too fortunate; he has had a loss! So fortune doesn\'t envy him." Everyone laughs, even Titus.'],
['Titus|titus|nom : « Mārcus|marcus|nom vērum|verus|adj,acc dīcit|dico|v3s . Nec|nec| mihi|ego|dat,pers necesse|necesse|necesse est|sum|esse ānulum|anulus|acc in|in|adacc mare|mare|acc,adacc,neut3 iacere|iacio|inf : mare|mare|nom,neut3 iam|iam| mercēs|merx|accpl,decl3 meās|meus|adj,accpl cēpit|capio|v3s,perf ! »','Titus: "Marcus is telling the truth. Nor do I need to throw a ring into the sea: the sea has already taken my goods!"'],
['Postrīdiē|postridie| nautae|nauta|nompl quī|qui|nompl,rel cum|cum|prepabl Titō|titus|abl,prepabl in|in|inabl fretō|fretum|inabl fuerant|sum|esse,plpf,v3p ad|ad|adacc vīllam|villa|acc,adacc vēnērunt|venio|v3p,perf , ut|ut2|ut eī|is|dat,isea grātiās|gratia|accpl agerent|ago|v3p,subjimpf,ut,seq .','The next day the sailors who had been with Titus in the strait came to the farmhouse to thank him.'],
['Gubernātor|gubernator|nom,decl3 : « Domine|dominus|voc , magnum|magnus|adj,acc beneficium|beneficium|acc nōbīs|nos|dat,pers dedistī|do|v2s,perf , quod|quod| vītam|vita|acc nostram|noster|adj,acc cāriōrem|carus|adj,acc,comp quam|quam2| mercēs|merx|accpl,decl3 habuistī|habeo|v2s,perf . Prōmittimus|promitto|v1p nōs|nos|acc,pers,indst fidem|fides|acc,decl5 tibi|tu|dat,pers semper|semper| servātūrōs|servo|futptc,accpl,indst esse|sum|inf,futinf,indst . »','The helmsman: "Master, you did us a great kindness, because you held our lives dearer than the goods. We promise that we shall always keep faith with you."'],
['« Tē|tu|acc,pers ōrāmus|oro|v1p ut|ut2|indcmd,seq nōs|nos|acc,pers iterum|iterum| in|in|adacc nāvem|navis|acc,adacc,decl3 tuam|tuus|adj,acc accipiās|accipio|v2s,subjpr,indcmd,seq ; nūllus|nullus|adj,nom nauta|nauta|nom tam|tam| timidus|timidus|adj,nom est|sum|esse ut|ut2|result tēcum|tu|abl,pers nāvigāre|navigo|inf nōlit|nolo|volo,v3s,subjpr,result . »','"We beg you to take us on your ship again; no sailor is so timid that he would not want to sail with you."'],
['Titus|titus|nom laetus|laetus|adj,nom : « Fidēs|fides|nom,decl5 vestra|vester|adj,nom mihi|ego|dat,pers cārior|carus|adj,comp est|sum|esse quam|quam2| aurum|aurum|nom . Mēnse|mensis|abl,time,decl3 proximō|proximus|adj,abl in|in|adacc Graeciam|graecia|acc,adacc nāvigābimus|navigo|v1p,fut , nē|ne3|ut tōtus|totus|adj,nom annus|annus|nom sine|sine|prepabl lucrō|lucrum|abl,prepabl sit|sum|esse,subjpr,ut,seq . »','Titus, glad: "Your loyalty is dearer to me than gold. Next month we shall sail to Greece, so that the whole year may not be without profit."'],
['Aurēlia|aurelia|nom : « Sī|si| necesse|necesse|necesse est|sum|esse , ī|eo|imp ; sed|sed|conj prius|prius| Neptūnō|neptunus|dat sacrificā|sacrifico|imp , ut|ut2|ut tē|tu|acc,pers salvum|salvus|adj,acc domum|domus|acc,domus redūcat|reduco|v3s,subjpr,ut,seq . Et|et|conj timē|timeo|imp nē|ne3|fear fortūna|fortuna|nom tibi|tu|dat,pers nimis|nimis| faveat|faveo|v3s,subjpr,fear ! »','Aurelia: "If it is necessary, go; but first sacrifice to Neptune, so that he may bring you home safe. And be afraid that fortune may favour you too much!"'],
['Gāius|gaius|nom in|in|inabl libellō|libellus|inabl scrībit|scribo|v3s : « Pater|pater|nom,decl3 dīcit|dico|v3s : nāvigāre|navigo|inf necesse|necesse|necesse est|sum|esse . Avus|avus|nom dīcit|dico|v3s : timē|timeo|imp nē|ne3|fear fortūna|fortuna|nom tibi|tu|dat,pers nimis|nimis| faveat|faveo|v3s,subjpr,fear . Mārcus|marcus|nom dīcit|dico|v3s : piscem|piscis|acc,decl3 numquam|numquam| edam|edo|v1s,fut , nē|ne3|ut ānulum|anulus|acc dēvorem|devoro|v1s,subjpr,ut ! »','Gaius writes in his little book: "Father says: it is necessary to sail. Grandfather says: be afraid that fortune may favour you too much. Marcus says: I shall never eat fish, so as not to swallow a ring!"']],
comp:[
['Cūr fortūna Titō nōn invidet, ut Mārcus putat?',['Iactūram fēcit.','Nimis fēlīx est.','Ānulum nōn habet.'],'v:iactura'],
['Cūr nautae ad vīllam vēnērunt?',['Ut Titō grātiās agerent.','Ut pecūniam peterent.','Ut piscēs vēnderent.'],'g:ut'],
['Quid nautae prōmittunt?',['Sē fidem semper servātūrōs esse.','Sē numquam iterum nāvigātūrōs esse.','Sē Neptūnō sacrificātūrōs esse.'],'g:futinf'],
['Cūr Titus mēnse proximō nāvigābit?',['Nē tōtus annus sine lucrō sit.','Ut Polycratem videat.','Quia Aurēlia eum iubet.'],'g:ut'],
['Cūr Mārcus piscem numquam edet?',['Nē ānulum dēvoret.','Quia piscēs nōn amat.','Quia avus vetat.'],'g:ut']],
form:[
['Tē ōrāmus ut nōs iterum in nāvem ___.',['accipiās','accipiēs','acciperēs'],'g:seq','We beg you to take us on your ship again.'],
['Nūllus nauta tam timidus est ut tēcum nāvigāre ___.',['nōlit','nōllet','nōn vult'],'g:result','No sailor is so timid as not to want to sail with you.'],
['Nautae vēnērunt ut grātiās ___.',['agerent','agant','ēgērunt'],'g:seq','The sailors came to thank him.'],
['Nāvigāre ___ est.',['necesse','necessārium','necessitās'],'g:necesse','It is necessary to sail.']],
prod:[
['Quid nautae Titum ōrant? (accipere)',[['accipiat']],'Ōrant ut sē iterum in nāvem accipiat.','g:indcmd','What do the sailors beg Titus?'],
['Quid Aurēlia Titum timēre iubet? (favēre)',[['faveat']],'Nē fortūna eī nimis faveat.','g:fear','What does Aurelia tell Titus to fear?'],
['Cūr Titus Neptūnō sacrificat? (redūcere)',[['reducat']],'Ut Neptūnus eum salvum domum redūcat.','g:ut','Why does Titus sacrifice to Neptune?']]}
]}
});

Object.assign(M.cards,{
cf:{t:'Clauses of fearing; necesse est',h:`<p>After <span class="lat">timeō, metuō, vereor</span> a clause with <b class="lat">nē</b> + subjunctive says what you fear <i>may happen</i>:</p>
<p class="lat">Timeō nē cadās. Timēbam nē caderēs.</p>
<p>Careful: <span class="lat">nē</span> here is translated "that", not "lest not". The tense follows the <b>sequence of tenses</b>: present main verb → present subjunctive; past → imperfect subjunctive.</p>
<p><b class="lat">necesse est</b> + infinitive: <span class="lat">nāvigāre necesse est</span> "it is necessary to sail"; with a dative of the person: <span class="lat">mihi necesse est īre</span> "I must go".</p>`}});
Object.assign(M.ck,{fear:'cf',necesse:'cf'});
M.pairs.push(
['I am afraid that he may fall.','Timeō nē cadat.','Timeō ut cadat.','g:fear','After a verb of fearing, nē means "that…(may)".'],
['I was afraid that you might perish.','Timēbam nē perīrēs.','Timēbam nē pereās.','g:seq','After a past main verb, use the imperfect subjunctive.']);
M.trans.push(
['Put the main verb in the past: "timeō nē pereat".','Timeō nē pereat.',['Timēbam nē perīret.'],'g:seq'],
['Join as a fear clause: "Timeō. Fortūna tibi nimis favet."','Timeō. Fortūna tibi nimis favet.',['Timeō nē fortūna tibi nimis faveat.'],'g:fear']);
})();
