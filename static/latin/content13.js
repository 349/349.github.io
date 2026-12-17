/* Latina Viva: chapter XXVII (Vindēmia), the grape harvest at Grandfather's farm. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG27a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Early morning at the farm: Grandfather gives orders to the overseer; farmhands with baskets and sickles wait in the yard">${sky('l27a','#f6d9a8','#fdf1dc')}<rect y="230" width="800" height="110" fill="#c9a86a"/><rect x="520" y="120" width="230" height="120" fill="#e8d5b0"/><path d="M510 124 l125 -60 l125 60z" fill="#a0522d"/>
${fig(170,110,.82,'#8a6a4a','#c98f68','#e8e8e8')}${fig(290,120,.78,'#6a5a3a','#b87a50','#2b2018')}${fig(400,150,.6,'#9a8a6a','#b87a50','#2b2018')}${fig(455,155,.58,'#7a6a4a','#b87a50','#1a1a1a')}<path d="M420 260 q16 -18 32 0" stroke="#555" stroke-width="5" fill="none"/><ellipse cx="350" cy="290" rx="24" ry="12" fill="#a06a3a"/></svg>`;
const SVG27b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the tool shed: Aurelia hands Marcus and Claudia small sickles; a big basket and a plough lean on the wall">${sky('l27b','#e7dcc8','#f6efe2')}<rect y="250" width="800" height="90" fill="#9a7a52"/><rect x="40" y="60" width="720" height="190" fill="#c8b08a"/><path d="M620 250 l60 -120 l14 6 l-50 114z" fill="#6a4a2a"/><ellipse cx="560" cy="235" rx="40" ry="22" fill="#a06a3a"/>
${fig(280,110,.8,'#8e5a9a','#e0b48e','#3b2a20')}${fig(400,150,.62,'#c0392b','#e0b48e','#3b2a20')}${fig(470,155,.6,'#3d6fa0','#e0b48e','#3b2a20')}<path d="M440 200 q14 -16 26 2" stroke="#666" stroke-width="4" fill="none"/></svg>`;
const SVG27c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The vineyard in hot sun: rows of vines heavy with dark grapes; workers cut bunches into baskets; Ferox eats a grape under a vine">${sky('l27c','#9fd0f0','#eef8ff')}<circle cx="700" cy="60" r="34" fill="#ffd84a"/><rect y="200" width="800" height="140" fill="#b9a060"/>
<path d="M0 220 h800 M0 270 h800" stroke="#5a7a3a" stroke-width="22"/><circle cx="120" cy="232" r="8" fill="#4a2a5a"/><circle cx="300" cy="230" r="8" fill="#4a2a5a"/><circle cx="520" cy="282" r="8" fill="#4a2a5a"/><circle cx="640" cy="232" r="8" fill="#4a2a5a"/>${fig(220,140,.6,'#9a8a6a','#b87a50','#2b2018')}${fig(430,150,.6,'#3d6fa0','#e0b48e','#3b2a20')}${fig(560,150,.58,'#c0392b','#e0b48e','#3b2a20')}${dog(360,315,.5)}</svg>`;
const SVG27d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening: workers tread grapes in a stone vat; red juice flows into jars; the family rests under a tree; Grandfather raises his hands in prayer">${sky('l27d','#e8a46a','#f7dcbc')}<rect y="240" width="800" height="100" fill="#a07a50"/><rect x="420" y="190" width="220" height="60" fill="#9a8a7a"/><path d="M640 230 h40 v20" stroke="#7a1a2a" stroke-width="8" fill="none"/><ellipse cx="700" cy="270" rx="22" ry="30" fill="#b06a3a"/>
${fig(470,120,.55,'#9a8a6a','#b87a50','#2b2018')}${fig(560,120,.55,'#7a6a4a','#b87a50','#1a1a1a')}<circle cx="160" cy="120" r="70" fill="#4a7a3a"/><rect x="152" y="160" width="16" height="90" fill="#5a3a22"/>${fig(250,120,.8,'#8a6a4a','#c98f68','#e8e8e8')}${fig(110,170,.55,'#3d6fa0','#e0b48e','#3b2a20')}${fig(60,175,.52,'#c0392b','#e0b48e','#3b2a20')}</svg>`;

Object.assign(M.gr,{
subjpr:['Present subjunctive','-et/-at forms: amet, videat, legat, audiat; sit, possit; deponent: loquātur, hortētur.',5],
indcmd:['Indirect command','imperat ut veniant, monet nē cadant: orders that they come, warns them not to fall.',5],
opusest:['opus est + abl.','falcibus nōbīs opus est: we need sickles.',5]});
M.gr.ut=['Purpose clauses (ut, nē)','in agrōs eunt ut ūvās legant: they go to the fields to pick grapes; nē = so as not to.',5];
M.ln=Object.assign(M.ln||{},{subjpr:'Coniūnctīvus praesentis',indcmd:'Imperium oblīquum (ut, nē)',opusest:'opus est',ut:'ut fīnāle (ut, nē)'});

Object.assign(M.lex,{
niteo:['nitēre','lūcēre','to shine'],
convoco:['convocāre','in ūnum locum vocāre','to call together'],
tectum:['tēctum, -ī n.','aedificium, domus parva','building, shed, roof'],
licet:['licet, licēre','permissum est','it is allowed'],
opera:['opera, -ae f.','labor, auxilium','work, help'],
libenter:['libenter','cum gaudiō, nōn invītus','gladly'],
rudis:['rudis, -e','quī nōndum didicit','inexperienced, raw'],
praeter:['praeter + acc.','nisi, extrā','except, besides'],
pilleus:['pilleus, -ī m.','tegumentum capitis','felt cap, hat'],
nimis:['nimis','plūs quam satis','too much'],
lagoena:['lagoena, -ae f.','vās ad aquam aut vīnum portandum','flask'],
propero:['properāre','festīnāre','to hurry'],
erubesco:['ērubēscere','ruber fierī (prae pudōre)','to blush'],
vexo:['vexāre','vehementer movēre, molestum esse','to trouble, torment'],
avide:['avidē','cum magnā cupiditāte','greedily'],
prohibeo:['prohibēre','nōn sinere','to prevent, keep from'],
detergeo:['dētergēre','tergendō removēre','to wipe off'],
consentio:['cōnsentīre','idem sentīre, "ita" dīcere','to agree'],
locus:['locus, -ī m.','spatium ubi aliquid est','place'],
sucus:['sūcus, -ī m.','liquor quī ex frūctibus fluit','juice'],
perdo:['perdere','āmittere, dēlēre','to lose, ruin'],
neve:['nēve','et nē','and not, nor'],
ut2:['ut + coniūnctīvus','ad hoc ut, ita ut','that, in order that'],
ne3:['nē + coniūnctīvus','ut nōn','that … not, lest'],
vindemia:['vindēmia, -ae f.','tempus ūvās legendī','grape harvest'],
vilicus:['vīlicus, -ī m.','servus quī vīllam rūsticam cūrat','farm overseer'],
colonus:['colōnus, -ī m.','agricola quī agrum alterīus colit','tenant farmer, farmhand'],
uva:['ūva, -ae f.','frūctus vītis, ex quō vīnum fit','grape'],
vitis:['vītis, -is f.','arbor parva in quā ūvae crēscunt','vine'],
vinea:['vīnea, -ae f.','ager vītibus plēnus','vineyard'],
maturus:['mātūrus, -a, -um','quī iam edī potest','ripe'],
immaturus:['immātūrus, -a, -um','nōn mātūrus','unripe'],
praedium:['praedium, -ī n.','ager cum vīllā','estate, farm'],
falx:['falx, falcis f.','ferrum curvum ad metendum','sickle, pruning hook'],
instrumentum:['īnstrūmentum, -ī n.','rēs quā aliquid facimus','tool'],
aratrum:['arātrum, -ī n.','īnstrūmentum quō ager arātur','plough'],
postulo:['postulāre','magnā vōce petere','to demand'],
persuadeo:['persuādēre + dat.','dīcendō efficere ut aliquis aliquid crēdat aut faciat','to persuade'],
caveo:['cavēre','sē servāre ā perīculō','to beware, take care'],
cura:['cūra, -ae f.','animus sollicitus, dīligentia','care, worry'],
neglegens:['neglegēns, -entis','quī nōn cūrat','careless'],
nequam:['nēquam (indēcl.)','improbus, malus','good-for-nothing'],
calor:['calor, -ōris m.','rēs calida, sōl aestīvus','heat'],
sitis:['sitis, -is f. (acc. -im)','cupiditās bibendī','thirst'],
siccus:['siccus, -a, -um','sine aquā','dry'],
gravidus:['gravidus, -a, -um','plēnus, gravis','heavy, laden'],
amoenus:['amoenus, -a, -um','pulcher, iūcundus (dē locō)','pleasant, lovely'],
fertilis:['fertilis, -e','quī multōs frūctūs fert','fertile'],
urbanus:['urbānus, -a, -um','ad urbem pertinēns','of the city'],
patientia:['patientia, -ae f.','animus patiēns','patience'],
premo:['premere','vī deorsum agere','to press'],
calco:['calcāre','pedibus premere','to tread'],
labrum:['lābrum, -ī n.','vās lapideum magnum','tub, vat'],
precor2:['precēs, -um f. pl.','verba quibus deī ōrantur','prayers'],
semen:['sēmen, -inis n.','id quod in agrum iacitur ut nova planta crēscat','seed'],
frigus:['frīgus, -oris n.','rēs frīgida, hiems','cold'],
pecus:['pecus, -oris n.','ovēs, bovēs, caprae','livestock, cattle'],
pabulum:['pābulum, -ī n.','cibus pecoris','fodder'],
regio:['regiō, -ōnis f.','pars terrae','region'],
copia:['cōpia, -ae f.','magnus numerus, multitūdō; pl. cōpiae = mīlitēs','plenty, supply; pl. troops, forces'],
sudor:['sūdor, -ōris m.','aqua quae ē corpore calentī exit','sweat'],
fons:['fōns, fontis m.','locus unde aqua ē terrā fluit','spring'],
quies:['quiēs, -ētis f.','tempus sine labōre','rest'],
fruges:['frūgēs, -um f. pl.','frūmentum et cēterī frūctūs agrōrum','crops'],
syrus:['Syrus, -ī m.','vīlicus avī','Syrus'],
});

M.ch.push({id:'c27',title:'Vindēmia',svg:SVG27a,sents:[['Vindēmia|vindemia|nom .','The grape harvest.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c27:{parts:[{title:'Avus imperat',svg:SVG27a,
sents:[
['Autumnus|autumnus|nom est|sum|esse ; in|in|inabl praediō|praedium|inabl avī|avus|gen ūvae|uva|nompl iam|iam| mātūrae|maturus|adj,nompl sunt|sum|esse,v3p , et|et|conj vītēs|vitis|nompl,decl3 ūvīs|uva|ablpl,ablmeans gravidae|gravidus|adj,nompl in|in|inabl sōle|sol|inabl,decl3 nitent|niteo|v3p .','It is autumn; on Grandfather\'s farm the grapes are already ripe, and the vines, heavy with grapes, shine in the sun.'],
['Prīmā|primus|adj,ordn,abl hōrā|hora|abl,time avus|avus|nom vīlicum|vilicus|acc suum|suus|adj,acc,suus , Syrum|syrus|acc , vocat|voco|v3s : « Hodiē|hodie| vindēmia|vindemia|nom incipit|incipio|v3s . Imperō|impero|v1s tibi|tu|dat,pers ut|ut2|indcmd omnēs|omnis|adj,accpl,decl3 colōnōs|colonus|accpl convocēs|convoco|v2s,subjpr,indcmd . »','At the first hour Grandfather calls his overseer, Syrus: "Today the grape harvest begins. I order you to call together all the farmhands."'],
['Syrus|syrus|nom statim|statim| colōnōs|colonus|accpl convocat|convoco|v3s ; avus|avus|nom eīs|is|dat,isea imperat|impero|v3s ut|ut2|indcmd falcēs|falx|accpl,decl3 et|et|conj corbēs|corbis|accpl,decl3 ē|ex|prepabl tēctō|tectum|abl,prepabl afferant|affero|v3p,subjpr,indcmd et|et|conj in|in|adacc vīneam|vinea|acc,adacc eant|eo|v3p,subjpr,indcmd .','Syrus calls the farmhands together at once; Grandfather orders them to bring sickles and baskets from the shed and to go into the vineyard.'],
['« Vōs|vos|acc,pers moneō|moneo|v1s , » inquit|inquit|v3s , « nē|ne3|indcmd ūvās|uva|accpl immātūrās|immaturus|adj,accpl carpātis|carpo|v2p,subjpr,indcmd , et|et|conj nē|ne3|indcmd ūvae|uva|nompl in|in|adacc terram|terra|acc,adacc cadant|cado|v3p,subjpr,indcmd . »','"I warn you," he says, "not to pick unripe grapes, and not to let the grapes fall to the ground."'],
['« Syrus|syrus|nom vōs|vos|acc,pers cūret|curo|v3s,subjpr ; eī|is|dat,isea pārēte|pareo|impl ! Hortor|hortor|dep,v1s vōs|vos|acc,pers ut|ut2|indcmd dīligenter|diligenter|adv labōrētis|laboro|v2p,subjpr,indcmd , nam|nam| imber|imber|nom,decl3 mox|mox| ventūrus|venio|futptc,nom est|sum|esse . »','"Let Syrus look after you; obey him! I urge you to work carefully, for rain is about to come."'],
['Colōnī|colonus|nompl in|in|adacc vīneam|vinea|acc,adacc exeunt|exeo|v3p ut|ut2|ut ūvās|uva|accpl legant|lego|v3p,subjpr,ut ; Syrus|syrus|nom eōs|is|accpl,isea sequitur|sequor|dep,v3s nē|ne3|ut quis|quis|nom,aliquis neglegēns|neglegens|adj,nom,decl3 sit|sum|esse,subjpr,ut .','The farmhands go out into the vineyard to pick the grapes; Syrus follows them so that no one is careless.'],
['Mārcus|marcus|nom et|et|conj Claudia|claudia|nom avum|avus|acc ōrant|oro|v3p ut|ut2|indcmd sibi|se|dat,pers quoque|quoque| liceat|licet|v3s,subjpr,indcmd in|in|inabl vīneā|vinea|inabl labōrāre|laboro|inf .','Marcus and Claudia beg Grandfather to let them work in the vineyard too.'],
['Avus|avus|nom rīdet|rideo|v3s : « Licet|licet|v3s , sed|sed|conj prius|prius| mātrem|mater|acc,decl3 rogāte|rogo|impl ut|ut2|indcmd vōbīs|vos|dat,pers falcēs|falx|accpl,decl3 parvās|parvus|adj,accpl det|do|v3s,subjpr,indcmd ; nēminī|nemo|dat enim|enim| sine|sine|prepabl falce|falx|abl,prepabl,decl3 ūvās|uva|accpl legere|lego|inf licet|licet|v3s . »','Grandfather laughs: "You may, but first ask your mother to give you small sickles; for no one may pick grapes without a sickle."'],
['Tum|tum| ad|ad|adacc Titum|titus|acc,adacc sē|se|acc,pers vertit|verto|v3s : « Tē|tu|acc,pers ōrō|oro|v1s , fīlī|filius|voc , ut|ut2|indcmd hodiē|hodie| mēcum|ego|abl,pers maneās|maneo|v2s,subjpr,indcmd ; nam|nam| negōtia|negotium|accpl multa|multus|adj,accpl habeō|habeo|v1s , et|et|conj tuā|tuus|adj,abl operā|opera|abl,opusest mihi|ego|dat,pers opus|opus|nom,opusest est|sum|esse,opusest . »','Then he turns to Titus: "I beg you, son, to stay with me today; for I have a lot of business, and I need your help."'],
['Titus|titus|nom , quī|qui|nom,rel ex|ex|prepabl Graeciā|graecia|abl,prepabl redierat|redeo|v3s,plpf et|et|conj negōtia|negotium|accpl urbāna|urbanus|adj,accpl relinquere|relinquo|inf volēbat|volo|v3s,impf,volo , libenter|libenter|adv pāret|pareo|v3s : « Dīc|dico|imp mihi|ego|dat,pers quid|quis|quis faciam|facio|v1s,subjpr , pater|pater|voc,decl3 . »','Titus, who had come back from Greece and wanted to leave his city business behind, gladly obeys: "Tell me what I should do, father."']],
comp:[
['Quid avus Syrō imperat?',['Ut omnēs colōnōs convocet.','Ut ūvās in urbe vēndat.','Ut ad Titum Rōmam eat.'],'g:indcmd'],
['Quid avus colōnōs monet?',['Nē ūvās immātūrās carpant.','Ut celeriter dormiant.','Nē vīnum bibant.'],'g:indcmd'],
['Cūr colōnī in vīneam exeunt?',['Ut ūvās legant.','Ut pecus pāscant.','Ut agrum arent.'],'g:ut'],
['Quid Mārcus et Claudia avum ōrant?',['Ut sibi in vīneā labōrāre liceat.','Ut sibi fābulam dē Ulixe nārret.','Ut sibi falcēs magnās det.'],'g:indcmd'],
['Cūr avus Titum ōrat ut maneat?',['Operā eius sibi opus est.','Titus aeger et fessus est.','Titus vindēmiam nōn amat.'],'g:opusest']],
form:[
['Imperō tibi ut colōnōs ___.',['convocēs','convocās','convocāre'],'g:subjpr','I order you to call the farmhands together.'],
['Moneō vōs nē ūvās immātūrās ___.',['carpātis','carpitis','carpite'],'g:indcmd','I warn you not to pick unripe grapes.'],
['Colōnī exeunt ut ūvās ___.',['legant','legunt','legent'],'g:ut','The farmhands go out to pick the grapes.'],
['Tuā operā mihi opus ___.',['est','sum','sunt'],'g:opusest','I need your help.']],
prod:[
['Quid avus colōnīs imperat? (afferre)',[['afferant']],'Imperat ut falcēs et corbēs afferant.','g:subjpr','What does Grandfather order the farmhands?'],
['Cūr colōnī in vīneam exeunt?',[['legant']],'Exeunt ut ūvās legant.','g:ut','Why do the farmhands go out into the vineyard?'],
['Quid avō opus est?',[['opera']],'Operā Titī eī opus est.','g:opusest','What does Grandfather need?']]},

{title:'Falcibus opus est',svg:SVG27b,
sents:[
['Mārcus|marcus|nom et|et|conj Claudia|claudia|nom ad|ad|adacc mātrem|mater|acc,adacc,decl3 currunt|curro|v3p : « Māter|mater|voc,decl3 , falcibus|falx|ablpl,opusest,decl3 nōbīs|nos|dat,pers opus|opus|nom,opusest est|sum|esse,opusest ! Avus|avus|nom dīcit|dico|v3s ut|ut2|indcmd tū|tu|nom,pers nōbīs|nos|dat,pers falcēs|falx|accpl,decl3 parvās|parvus|adj,accpl dēs|do|v2s,subjpr,indcmd . »','Marcus and Claudia run to their mother: "Mother, we need sickles! Grandfather says that you should give us small sickles."'],
['Aurēlia|aurelia|nom , quae|qui|nom,rel līberōs|liberi|accpl suōs|suus|adj,accpl,suus cūrat|curo|v3s , eōs|is|accpl,isea in|in|adacc tēctum|tectum|acc,adacc dūcit|duco|v3s , ubi|ubi| īnstrūmenta|instrumentum|nompl rūstica|rusticus|adj,nompl sunt|sum|esse,v3p : arātrum|aratrum|nom , falcēs|falx|nompl,decl3 , corbēs|corbis|nompl,decl3 .','Aurelia, who takes care of her children, leads them into the shed, where the farm tools are: a plough, sickles, baskets.'],
['« Hās|hic|accpl,hic falcēs|falx|accpl,decl3 parvās|parvus|adj,accpl vōbīs|vos|dat,pers dō|do|v1s , » inquit|inquit|v3s , « sed|sed|conj vōs|vos|acc,pers ōrō|oro|v1s ut|ut2|indcmd cautī|cautus|adj,nompl sītis|sum|esse,subjpr,indcmd . Cavēte|caveo|impl nē|ne3|indcmd manūs|manus|accpl,decl4 vestrās|vester|adj,accpl vulnerētis|vulnero|v2p,subjpr,indcmd ! »','"I\'m giving you these small sickles," she says, "but I beg you to be careful. Take care not to wound your hands!"'],
['Mārcus|marcus|nom : « Nōlī|nolo|imp,noli timēre|timeo|inf , māter|mater|voc,decl3 ; ego|ego|nom,pers nōn|non|conj sum|sum|esse,v1s puer|puer|nom rudis|rudis|adj,nom,decl3 ! » Aurēlia|aurelia|nom : « Ita|ita| spērō|spero|v1s ; tamen|tamen| sorōrem|soror|acc,decl3 tuam|tuus|adj,acc sequere|sequor|imp,dep , nē|ne3|ut errēs|erro|v2s,subjpr,ut . »','Marcus: "Don\'t be afraid, mother; I\'m not an inexperienced boy!" Aurelia: "So I hope; still, follow your sister so that you don\'t go wrong."'],
['Claudia|claudia|nom etiam|etiam| corbem|corbis|acc,decl3 capit|capio|v3s ut|ut2|ut ūvās|uva|accpl in|in|adacc eam|is|acc,isea,adacc pōnat|pono|v3s,subjpr,ut ; Mārcus|marcus|nom autem|autem| nihil|nihil|acc capit|capio|v3s praeter|praeter| falcem|falx|acc,decl3 .','Claudia also takes a basket to put the grapes in; Marcus, however, takes nothing except a sickle.'],
['Aurēlia|aurelia|nom : « Mārce|marcus|voc , corbe|corbis|abl,opusest,decl3 quoque|quoque| tibi|tu|dat,pers opus|opus|nom,opusest est|sum|esse,opusest ! Quid|quis|quis enim|enim| ūvīs|uva|ablpl,ablmeans tuīs|tuus|adj,ablpl faciēs|facio|v2s,fut ? Num|num2| eās|is|accpl,isea statim|statim| edēs|edo|v2s,fut ? »','Aurelia: "Marcus, you need a basket too! For what will you do with your grapes? Surely you won\'t eat them at once?"'],
['Mārcus|marcus|nom rīdet|rideo|v3s et|et|conj corbem|corbis|acc,decl3 sūmit|sumo|v3s . Deinde|deinde| Aurēlia|aurelia|nom eīs|is|dat,isea pilleōs|pilleus|accpl dat|do|v3s : « Pilleōs|pilleus|accpl gerite|gero|impl , nē|ne3|ut sōl|sol|nom,decl3 capita|caput|accpl,neut3 vestra|vester|adj,accpl nimis|nimis| calefaciat|calefacio|v3s,subjpr,ut . »','Marcus laughs and takes a basket. Then Aurelia gives them hats: "Wear hats, so that the sun doesn\'t heat your heads too much."'],
['« Et|et|conj aqua|aqua|abl,opusest vōbīs|vos|dat,pers opus|opus|nom,opusest erit|sum|esse,fut,v3s ; hanc|hic|acc,hic lagoenam|lagoena|acc sūmite|sumo|impl , ut|ut2|ut sitim|sitis|acc,decl3 exstinguere|exstinguo|inf possītis|possum|poss,v2p,subjpr,ut . In|in|inabl vīneā|vinea|inabl enim|enim| calor|calor|nom,decl3 magnus|magnus|adj est|sum|esse . »','"And you will need water; take this flask, so that you can quench your thirst. For in the vineyard the heat is great."'],
['Līberī|liberi|nompl grātiās|gratia|accpl agunt|ago|v3p et|et|conj in|in|adacc vīneam|vinea|acc,adacc currunt|curro|v3p ; Ferōx|ferox|nom eōs|is|accpl,isea sequitur|sequor|dep,v3s , nē|ne3|ut sōlus|solus|adj domī|domus|loc,domus maneat|maneo|v3s,subjpr,ut .','The children say thank you and run into the vineyard; Ferox follows them, so as not to stay at home alone.']],
comp:[
['Quibus rēbus līberīs opus est?',['Falcibus.','Gladiīs.','Librīs.'],'g:opusest'],
['Quid Aurēlia līberōs ōrat?',['Ut cautī sint.','Ut celeriter currant.','Ut domī maneant.'],'g:indcmd'],
['Cūr Claudia corbem capit?',['Ut ūvās in eam pōnat.','Ut in eā sedeat.','Ut Ferōcem portet.'],'g:ut'],
['Cūr līberī pilleōs gerunt?',['Nē sōl capita nimis calefaciat.','Nē imber eōs madefaciat.','Ut pulchrī sint.'],'g:ut'],
['Cūr Ferōx līberōs sequitur?',['Nē sōlus domī maneat.','Ut ūvās portet.','Ut lepores capiat.'],'g:ut']],
form:[
['Falcibus nōbīs opus ___!',['est','sunt','sumus'],'g:opusest','We need sickles!'],
['Vōs ōrō ut cautī ___.',['sītis','estis','esse'],'g:subjpr','I beg you to be careful.'],
['Cavēte nē manūs ___!',['vulnerētis','vulnerātis','vulnerāte'],'g:indcmd','Take care not to wound your hands!'],
['Sorōrem sequere, nē ___.',['errēs','errās','errā'],'g:ut','Follow your sister so that you don\'t go wrong.']],
prod:[
['Quid līberīs opus est? (falx)',[['falcibus']],'Falcibus eīs opus est.','g:opusest','What do the children need?'],
['Cūr Aurēlia eīs aquam dat?',[['possint']],'Ut sitim exstinguere possint.','g:ut','Why does Aurelia give them water?'],
['Quid Aurēlia monet? (nē … vulnerāre)',[['ne','vulnerent']],'Monet nē manūs vulnerent.','g:indcmd','What does Aurelia warn?']]},

{title:'In vīneā',svg:SVG27c,
sents:[
['In|in|inabl vīneā|vinea|inabl colōnī|colonus|nompl iam|iam| dīligenter|diligenter|adv labōrant|laboro|v3p : alius|alius|adj,nom ūvās|uva|accpl falce|falx|abl,ablmeans,decl3 carpit|carpo|v3s , alius|alius|adj,nom corbēs|corbis|accpl,decl3 plēnās|plenus|adj,accpl ad|ad|adacc vīllam|villa|acc,adacc portat|porto|v3s .','In the vineyard the farmhands are already working hard: one cuts grapes with a sickle, another carries the full baskets to the farmhouse.'],
['Syrus|syrus|nom inter|inter| vītēs|vitis|accpl,decl3 ambulat|ambulo|v3s et|et|conj clāmat|clamo|v3s : « Properāte|propero|impl , ut|ut2|ut ante|ante| imbrem|imber|acc,decl3 omnēs|omnis|adj,accpl,decl3 ūvās|uva|accpl in|in|adacc vīllam|villa|acc,adacc portēmus|porto|v1p,subjpr,ut ! Nēve|neve| ūvās|uva|accpl in|in|inabl terrā|terra|inabl relinquātis|relinquo|v2p,subjpr,indcmd ! »','Syrus walks among the vines and shouts: "Hurry, so that we carry all the grapes to the farmhouse before the rain! And don\'t leave grapes on the ground!"'],
['Claudia|claudia|nom ūvās|uva|accpl cum|cum|prepabl cūrā|cura|abl,prepabl carpit|carpo|v3s et|et|conj in|in|adacc corbem|corbis|acc,adacc,decl3 pōnit|pono|v3s ; Mārcus|marcus|nom autem|autem| , quī|qui|nom,rel sitī|sitis|abl,ablmeans,decl3 et|et|conj calōre|calor|abl,ablmeans,decl3 fessus|fessus|adj est|sum|esse , ūvās|uva|accpl dulcēs|dulcis|adj,accpl,decl3 edit|edo|v3s .','Claudia picks the grapes with care and puts them in the basket; but Marcus, who is tired from thirst and heat, eats the sweet grapes.'],
['Syrus|syrus|nom eum|is|acc,isea videt|video|v3s : « Ō|o| puerum|puer|acc nēquam|nequam| ! Avus|avus|nom tibi|tu|dat,pers imperat|impero|v3s ut|ut2|indcmd ūvās|uva|accpl in|in|adacc corbem|corbis|acc,adacc,decl3 pōnās|pono|v2s,subjpr,indcmd , nōn|non|conj in|in|adacc ōs|os|acc,adacc,neut3 ! »','Syrus sees him: "Oh, you good-for-nothing boy! Your grandfather orders you to put the grapes in the basket, not in your mouth!"'],
['Mārcus|marcus|nom ērubēscit|erubesco|v3s : « Ignōsce|ignosco|imp mihi|ego|dat,pers , Syre|syrus|voc ! Sitis|sitis|nom,decl3 mē|ego|acc,pers vexat|vexo|v3s ; aquā|aqua|abl,opusest mihi|ego|dat,pers opus|opus|nom,opusest est|sum|esse,opusest . »','Marcus blushes: "Forgive me, Syrus! Thirst is tormenting me; I need water."'],
['Syrus|syrus|nom rīdet|rideo|v3s et|et|conj Mārcō|marcus|dat aquam|aqua|acc dat|do|v3s : « Bibe|bibo|imp , sed|sed|conj deinde|deinde| labōrā|laboro|imp ! Nam|nam| sī|si| omnēs|omnis|adj,nompl,decl3 ūvās|uva|accpl edent|edo|v3p,fut , nūllum|nullus|adj,nom vīnum|vinum|nom erit|sum|esse,fut,v3s . »','Syrus laughs and gives Marcus water: "Drink, but then work! For if everyone eats the grapes, there will be no wine."'],
['Intereā|interea| Ferōx|ferox|nom sub|sub|prepabl vīte|vitis|abl,prepabl,decl3 iacet|iaceo|v3s et|et|conj ūvās|uva|accpl , quae|qui|nompl,rel in|in|adacc terram|terra|acc,adacc cecidērunt|cado|v3p,perf , avidē|avide|adv vorat|voro|v3s ; nēmō|nemo|nom eum|is|acc,isea prohibet|prohibeo|v3s nē|ne3|indcmd edat|edo|v3s,subjpr,indcmd .','Meanwhile Ferox lies under a vine and greedily devours the grapes that have fallen to the ground; nobody stops him from eating.'],
['Mediō|medius|adj,abl diē|dies|abl,time,decl5 sōl|sol|nom,decl3 ārdet|ardeo|v3s , et|et|conj terra|terra|nom sicca|siccus|adj est|sum|esse ; colōnī|colonus|nompl sūdōrem|sudor|acc,decl3 ā|ab|prepabl fronte|frons|abl,prepabl,decl3 dētergent|detergeo|v3p , sed|sed|conj Syrus|syrus|nom postulat|postulo|v3s ut|ut2|indcmd pergant|pergo|v3p,subjpr,indcmd .','At midday the sun blazes and the ground is dry; the farmhands wipe the sweat from their foreheads, but Syrus demands that they carry on.'],
['Tandem|tandem| ūnus|unus|num colōnus|colonus|nom , homō|homo|nom,decl3 audāx|audax|adj,decl3 , Syrō|syrus|dat persuādet|persuadeo|v3s ut|ut2|indcmd omnibus|omnis|dat,decl3 paulum|paulum| quiētis|quies|gen,decl3 det|do|v3s,subjpr,indcmd : « Dā|do|imp nōbīs|nos|dat,pers hōram|hora|acc ūnam|unus|num,acc , ut|ut2|ut in|in|inabl umbrā|umbra|inabl cibum|cibus|acc capiāmus|capio|v1p,subjpr,ut ! »','At last one farmhand, a bold man, persuades Syrus to give everyone a little rest: "Give us one hour, so that we can eat in the shade!"'],
['Syrus|syrus|nom cōnsentit|consentio|v3s , et|et|conj omnēs|omnis|adj,nompl,decl3 sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 cōnsīdunt|consido|v3p , ubi|ubi| fōns|fons|nom,decl3 frīgidus|frigidus|adj fluit|fluo|v3s ; locus|locus|nom amoenus|amoenus|adj est|sum|esse .','Syrus agrees, and they all sit down under a tree, where a cold spring flows; it is a lovely spot.']],
comp:[
['Quid Syrus colōnōs hortātur?',['Ut properent.','Ut dormiant.','Ut cantent.'],'g:ut'],
['Quid Mārcus facit, dum Claudia ūvās carpit?',['Ūvās dulcēs edit.','Corbem portat.','Cum Syrō loquitur.'],'v:edo'],
['Quid Syrus Mārcō dat?',['Aquam.','Vīnum.','Falcem.'],'v:aqua'],
['Quid colōnus audāx Syrō persuādet?',['Ut omnibus paulum quiētis det.','Ut Mārcum ob ūvās pūniat.','Ut colōnīs vīnum novum det.'],'g:indcmd'],
['Ubi colōnī cibum capiunt?',['Sub arbore, prope fontem.','In vīllā, prope labrum.','In sōle, inter vītēs.'],'v:fons']],
form:[
['Properāte, ut omnēs ūvās ___!',['portēmus','portāmus','portābimus'],'g:ut','Hurry, so that we carry all the grapes!'],
['Syrus postulat ut ___.',['pergant','pergunt','pergere'],'g:indcmd','Syrus demands that they carry on.'],
['Dā nōbīs hōram, ut cibum ___!',['capiāmus','capimus','capite'],'g:subjpr','Give us an hour, so that we can eat!'],
['Nēmō eum prohibet nē ___.',['edat','edit','edere'],'g:indcmd','Nobody stops him from eating.']],
prod:[
['Quid Syrus postulat? (pergere)',[['pergant']],'Postulat ut colōnī pergant.','g:indcmd','What does Syrus demand?'],
['Cūr colōnī hōram petunt?',[['capiant']],'Ut in umbrā cibum capiant.','g:ut','Why do the farmhands ask for an hour?'],
['Quālis est locus sub arbore?',[['amoenus']],'Locus amoenus est.','v:amoenus','What is the place under the tree like?']]},

{title:'Post labōrem',svg:SVG27d,
sents:[
['Vesperī|vesperi| omnēs|omnis|adj,nompl,decl3 ūvae|uva|nompl in|in|inabl vīllā|villa|inabl sunt|sum|esse,v3p ; colōnī|colonus|nompl eās|is|accpl,isea in|in|adacc lābrum|labrum|acc,adacc magnum|magnus|adj,acc pōnunt|pono|v3p et|et|conj pedibus|pes|ablpl,ablmeans,decl3 calcant|calco|v3p , ut|ut2|ut sūcus|sucus|nom ex|ex|prepabl ūvīs|uva|ablpl,prepabl fluat|fluo|v3s,subjpr,ut .','In the evening all the grapes are in the farmhouse; the farmhands put them into a big vat and tread them with their feet, so that the juice flows out of the grapes.'],
['Mārcus|marcus|nom avum|avus|acc ōrat|oro|v3s ut|ut2|indcmd sibi|se|dat,pers liceat|licet|v3s,subjpr,indcmd ūvās|uva|accpl calcāre|calco|inf ; avus|avus|nom permittit|permitto|v3s , sed|sed|conj imperat|impero|v3s ut|ut2|indcmd prius|prius| pedēs|pes|accpl,decl3 lavet|lavo|v3s,subjpr,indcmd .','Marcus begs Grandfather to let him tread the grapes; Grandfather allows it, but orders him to wash his feet first.'],
['Mārcus|marcus|nom in|in|adacc lābrum|labrum|acc,adacc ascendit|ascendo|v3s et|et|conj rīdēns|rideo|nom,ptcpres calcat|calco|v3s ; pedēs|pes|nompl,decl3 eius|is|gen,isea mox|mox| rubrī|ruber|adj,nompl sunt|sum|esse,v3p , tamquam|tamquam|haud pedēs|pes|nompl,decl3 mīlitis|miles|gen,decl3 vulnerātī|vulnero|perf,pass,perfpass,gen .','Marcus climbs into the vat and treads laughing; soon his feet are red, like the feet of a wounded soldier.'],
['Titus|titus|nom , quī|qui|nom,rel tōtum|totus|adj,acc diem|dies|acc,time,decl5 cum|cum|prepabl patre|pater|abl,prepabl,decl3 negōtia|negotium|accpl ēgit|ago|v3s,perf , dīcit|dico|v3s : « Hīc|hic2| vīta|vita|nom amoena|amoenus|adj est|sum|esse ; Ostiae|ostia|loc,town nūllum|nullus|adj,nom ōtium|otium|nom est|sum|esse , rūrī|rus|loc,rus labor|labor|nom,decl3 et|et|conj quiēs|quies|nom,decl3 . »','Titus, who has spent the whole day on business with his father, says: "Life is pleasant here; in Ostia there is no leisure, in the country there is work and rest."'],
['Avus|avus|nom : « Vērum|verus|adj,nom dīcis|dico|v2s , sed|sed|conj agricolae|agricola|dat patientiā|patientia|abl,opusest magnā|magnus|adj,abl opus|opus|nom,opusest est|sum|esse : nunc|nunc| calor|calor|nom,decl3 , nunc|nunc| frīgus|frigus|nom,neut3 , nunc|nunc| imber|imber|nom,decl3 frūgēs|fruges|accpl,decl3 eius|is|gen,isea perdit|perdo|v3s . »','Grandfather: "What you say is true, but a farmer needs great patience: now heat, now cold, now rain ruins his crops."'],
['Deinde|deinde| avus|avus|nom manūs|manus|accpl,decl4 ad|ad|adacc caelum|caelum|acc,adacc tollit|tollo|v3s et|et|conj deōs|deus|accpl precātur|precor|dep,v3s : « Ō|o| dī|deus|voc , vōs|vos|acc,pers ōrō|oro|v1s ut|ut2|indcmd hoc|hic|nom,hic vīnum|vinum|nom bonum|bonus|adj sit|sum|esse,subjpr,indcmd , et|et|conj ut|ut2|indcmd familiam|familia|acc meam|meus|adj,acc servētis|servo|v2p,subjpr,indcmd . »','Then Grandfather raises his hands to heaven and prays to the gods: "O gods, I pray you that this wine may be good, and that you keep my family safe."'],
['Claudia|claudia|nom , quae|qui|nom,rel tōtum|totus|adj,acc diem|dies|acc,time,decl5 dīligenter|diligenter|adv labōrāvit|laboro|v3s,perf , fessa|fessus|adj in|in|inabl umbrā|umbra|inabl iacet|iaceo|v3s : « Nōlī|nolo|imp,noli mē|ego|acc,pers excitāre|excito|inf , Mārce|marcus|voc ; volō|volo|v1s,volo dormīre|dormio|inf ut|ut2|ut crās|cras| iterum|iterum| labōrāre|laboro|inf possim|possum|poss,v1s,subjpr,ut . »','Claudia, who has worked hard all day, lies tired in the shade: "Don\'t wake me, Marcus; I want to sleep so that I can work again tomorrow."'],
['Mārcus|marcus|nom autem|autem| , pedibus|pes|ablpl,ablmeans,decl3 rubrīs|ruber|adj,ablpl , circum|circum| vīllam|villa|acc currit|curro|v3s et|et|conj clāmat|clamo|v3s : « Ego|ego|nom,pers vindēmiam|vindemia|acc amō|amo|v1s ! Avē|ave| , mī|meus|voc ave|avus|voc , ōrō|oro|v1s ut|ut2|indcmd cotīdiē|cotidie| vindēmia|vindemia|nom sit|sum|esse,subjpr,indcmd ! »','But Marcus, with red feet, runs round the farmhouse and shouts: "I love the grape harvest! Grandfather dear, I beg that there be a grape harvest every day!"'],
['Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p , et|et|conj avus|avus|nom respondet|respondeo|v3s : « Sī|si| cotīdiē|cotidie| vindēmia|vindemia|nom erit|sum|esse,fut,v3s , cotīdiē|cotidie| calcābis|calco|v2s,fut , et|et|conj pedēs|pes|nompl,decl3 tuī|tuus|adj,nompl numquam|numquam| albī|albus|adj,nompl erunt|sum|esse,fut,v3p ! »','Everyone laughs, and Grandfather answers: "If there is a grape harvest every day, you will tread every day, and your feet will never be white!"']],
comp:[
['Cūr colōnī ūvās pedibus calcant?',['Ut sūcus ex ūvīs fluat.','Ut pedēs lavent.','Ut lūdant.'],'g:ut'],
['Quid avus Mārcō imperat?',['Ut prius pedēs lavet.','Ut prius cēnam edat.','Ut Claudiam excitet.'],'g:indcmd'],
['Quid agricolae opus est, avō vidētur?',['Patientiā magnā.','Pecūniā multā.','Equīs multīs.'],'g:opusest'],
['Quid avus deōs ōrat?',['Ut vīnum bonum sit et familiam servent.','Ut imber veniat et agrī bibant.','Ut Mārcus taceat et labōret.'],'g:indcmd'],
['Cūr Claudia dormīre vult?',['Ut crās iterum labōrāre possit.','Quia aegra est et sitis eam vexat.','Quia ūvās nimis multās ēdit.'],'g:ut']],
form:[
['Colōnī ūvās calcant ut sūcus ___.',['fluat','fluit','fluet'],'g:ut','The farmhands tread the grapes so that the juice flows.'],
['Avus imperat ut prius pedēs ___.',['lavet','lavat','lavāre'],'g:indcmd','Grandfather orders him to wash his feet first.'],
['Agricolae patientiā opus ___.',['est','sunt','esse'],'g:opusest','A farmer needs patience.'],
['Ōrō ut hoc vīnum bonum ___.',['sit','est','esse'],'g:subjpr','I pray that this wine may be good.']],
prod:[
['Quid avus deōs ōrat? (esse)',[['sit']],'Ōrat ut vīnum bonum sit.','g:subjpr','What does Grandfather pray to the gods for?'],
['Cūr Claudia dormīre vult? (posse)',[['possit']],'Ut crās iterum labōrāre possit.','g:ut','Why does Claudia want to sleep?'],
['Quid agricolae opus est?',[['patientia']],'Agricolae patientiā magnā opus est.','g:opusest','What does a farmer need?']]}
]}
});

Object.assign(M.cards,{
cj:{t:'The present subjunctive; ut / nē; opus est',h:`<p>The <b class="lat">coniūnctīvus praesentis</b> is used for what is wanted, ordered or aimed at. Endings: -m, -s, -t, -mus, -tis, -nt (passive -r, -ris, -tur…).</p>
<table class="par lat"><tr><th>I</th><th>II</th><th>III</th><th>IV</th><th>esse</th></tr><tr><td>am<b>e</b>t</td><td>vide<b>a</b>t</td><td>leg<b>a</b>t</td><td>audi<b>a</b>t</td><td>sit</td></tr><tr><td>am<b>e</b>nt</td><td>vide<b>a</b>nt</td><td>leg<b>a</b>nt</td><td>audi<b>a</b>nt</td><td>sint</td></tr></table>
<p>Rule of thumb: 1st conjugation changes <b>a → e</b>; the others put in <b>a</b>. Deponent: <span class="lat">hortētur, loquātur</span>.</p>
<p><b>Indirect command</b>: <span class="lat">imperat / ōrat / monet / postulat / persuādet <b>ut</b> … ; nē</span> = not to. <b>Purpose</b>: <span class="lat">exeunt <b>ut</b> ūvās legant</span>; <span class="lat"><b>nē</b> errēs</span> = so that you don't go wrong.</p>
<p><b class="lat">opus est</b> + ablative of what is needed + dative of who needs it: <span class="lat">falcibus nōbīs opus est</span>.</p>`}});
Object.assign(M.ck,{subjpr:'cj',indcmd:'cj',ut:'cj',opusest:'cj'});
M.pairs.push(
['He orders them to pick grapes.','Imperat ut ūvās legant.','Imperat ut ūvās legunt.','g:subjpr','After ut of command the verb is subjunctive: legant.'],
['They go out to pick grapes.','Exeunt ut ūvās legant.','Exeunt et ūvās legunt.','g:ut','ut + subjunctive gives the purpose: in order to pick.'],
['We need sickles.','Falcibus nōbīs opus est.','Falcēs nōbīs opus est.','g:opusest','With opus est the thing needed is ablative: falcibus.']);
M.trans.push(
['Make it a command with imperat ut: "they work" (labōrant).','Imperat: labōrant.',['Imperat ut labōrent.'],'g:indcmd'],
['Make it a purpose clause: "so that he may see" (videt).','ut videt',['ut videat'],'g:ut'],
['Say "we need water" with opus est.','aqua, nōs',['Aquā nōbīs opus est.','Nōbīs aquā opus est.'],'g:opusest']);
})();
