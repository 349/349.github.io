/* Latina Viva: more branch readings: Luke 15:11–24 (Vulgate, Weber text via Tesserae; spelling adhesit normalised to adhaesit),
   Horace Odes 1.11, Ovid Met. 4.71–80 (Tesserae corpus). Macrons added; intros and translations original. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A||!M.br)return;
const {fig,sky}=A;
const B=k=>M.br.find(b=>b.k===k);
const SVGlk=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A father runs along a road and embraces his ragged son; behind, a farmhouse where servants bring a robe">${sky('lblk','#f2c890','#fbecd6')}<rect y="240" width="800" height="100" fill="#a08a5a"/><path d="M0 300 Q400 230 800 280" stroke="#c8b088" stroke-width="30" fill="none"/><rect x="600" y="140" width="160" height="100" fill="#d8c8a8"/><path d="M590 140 l90 -50 90 50z" fill="#8a5a3a"/>
${fig(360,120,.6,'#d8d0c0','#c98f68','#e8e8e8')}${fig(420,125,.56,'#7a6a5a','#c98f68','#2b2018')}<path d="M372 150 l40 10" stroke="#c98f68" stroke-width="7"/>${fig(650,150,.45,'#8a7a5a','#a8724a','#2b2018')}<rect x="670" y="180" width="30" height="40" fill="#8e44ad"/></svg>`;
const SVGhor=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A winter sea beats on rocky cliffs; on a terrace a man pours wine through a strainer for a young woman">${sky('lbhor','#9aa8b8','#d8e0e8')}<path d="M0 240 Q100 220 200 245 T400 240 T600 245 T800 240 V340 H0Z" fill="#3a5a7a"/><path d="M520 240 L560 150 L640 130 L700 180 L800 160 V240Z" fill="#8a8070"/><rect x="40" y="200" width="300" height="20" fill="#d8d0c0"/>
${fig(120,110,.55,'#f4f0e6','#d8a878','#3b2a20')}${fig(250,115,.52,'#c0392b','#e0b48e','#6b3a20')}<path d="M150 150 l20 20" stroke="#5a1a3a" stroke-width="5"/></svg>`;

Object.assign(M.lex,{
parabola:['parabola, -ae f.','fābula brevis quae aliquid docet','parable'],
notus:['nōtus, -a, -um','quem multī nōvērunt','known, famous'],
lyricus:['lyricus, -a, -um','ad lyram cantātus','lyric'],
incertus:['incertus, -a, -um','nōn certus','uncertain'],
portio:['portiō, -ōnis f.','pars','share'],
substantia:['substantia, -ae f.','rēs familiāris, bona','property, estate'],
contingo:['contingō, contingere','tangere; obvenīre (alicui)','fall to (someone)'],
congrego:['congregō, congregāre','in ūnum colligere','gather together'],
peregre:['peregrē','in terrās aliēnās','abroad'],
longinquus:['longinquus, -a, -um','procul situs','far away'],
dissipo:['dissipō, dissipāre','perdere, hūc illūc spargere','squander'],
luxuriose:['luxuriōsē','sine modō, in voluptātibus','extravagantly'],
consummo:['cōnsummō, cōnsummāre','fīnīre, cōnsūmere','use up, finish'],
egeo:['egeō, egēre','rē necessāriā carēre','be in need'],
adhaereo:['adhaereō, adhaerēre (+dat.)','haerēre ad, sē iungere','attach oneself to'],
civis:['cīvis, -is m./f.','quī in cīvitāte habitat','citizen'],
porcus:['porcus, -ī m.','sūs domesticus','pig'],
impleo:['impleō, implēre','plēnum facere','fill'],
siliqua:['siliqua, -ae f.','frūctus vīlis quō porcī aluntur','carob pod'],
manduco:['mandūcō, mandūcāre','edere','eat, chew'],
mercennarius:['mercennārius, -ī m.','quī mercēde labōrat','hired man'],
abundo:['abundō, abundāre (+abl.)','plūs quam satis habēre','have plenty of'],
pecco:['peccō, peccāre','male agere, contrā lēgem Deī facere','sin'],
osculor:['ōsculor, ōsculārī','ōsculum dare','kiss'],
stola:['stola, -ae f.','vestis longa','robe'],
calceamentum:['calceāmentum, -ī n.','calceus','shoe'],
vitulus:['vitulus, -ī m.','bōs parvus','calf'],
sagino:['sagīnō, sagīnāre','cibō pinguem facere','fatten'],
epulor:['epulor, epulārī','cēnam magnam et laetam agere','feast'],
revivisco:['revīvīscō, revīvīscere, revīxī','iterum vīvere','come back to life'],
cito:['citō','celeriter','quickly'],
profero:['prōferō, prōferre','forās ferre','bring out'],
adduco:['addūcō, addūcere','dūcere ad','bring'],
prodigus:['prōdigus, -a, -um','quī pecūniam dissipat','wasteful'],
horatius:['Horātius, -ī m.','Q. Horātius Flaccus, poēta carminum','Horace'],
nefas:['nefās, indēcl.','id quod fierī nōn licet','wrong, forbidden'],
leuconoe:['Leuconoē, -ēs f.','nōmen puellae','Leuconoe'],
babylonius:['Babylōnius, -a, -um','Babylōnis; numerī Babylōniī = astrologia','Babylonian'],
tempto:['temptō, temptāre','experīrī','try'],
seu:['seu … seu','sīve … sīve','whether … or'],
plus:['plūs, plūris; pl. plūrēs, -a','comparātīvus adiectīvī multus','more'],
tribuo:['tribuō, tribuere','dare','grant'],
iuppiter:['Iuppiter, Iovis m.','rēx deōrum','Jupiter'],
oppono:['oppōnō, oppōnere','pōnere contrā','set against'],
debilito:['dēbilitō, dēbilitāre','dēbilem facere, frangere','weaken, wear down'],
pumex:['pūmex, -icis m.','saxum cavum (in lītore)','porous rock'],
tyrrhenus:['Tyrrhēnus, -a, -um','Tuscus','Tyrrhenian'],
sapio:['sapiō, sapere','sapientem esse','be wise'],
liquo:['liquō, liquāre','(vīnum) per saccum pūrum facere','strain (wine)'],
reseco:['resecō, resecāre','secandō brevius facere','cut back'],
invidus:['invidus, -a, -um','quī invidet','envious'],
aetas:['aetās, -ātis f.','tempus vītae','time, life'],
credulus:['crēdulus, -a, -um (+dat.)','quī facile crēdit','trusting'],
posterus:['posterus, -a, -um','quī post venit; posterus diēs = crās','following, next'],
hinc:['hinc','ab hōc locō; hinc … illinc = ex hāc parte … ex illā','from here, on this side'],
illinc:['illinc','ab illō locō','from there, on that side'],
vicis:['vicis (gen.), vicem f.','in vicēs = alter post alterum','turn'],
capto:['captō, captāre','capere cōnārī','try to catch'],
anhelitus:['anhēlitus, -ūs m.','spīritus quī ex ōre exit','breath'],
obsto:['obstō, obstāre (+dat.)','obstāre, impedīre','stand in the way'],
sino:['sinō, sinere','permittere','allow'],
nimium:['nimium','nimis; (n.) nimis multum','too much'],
pateo:['pateō, patēre','apertum esse','be open'],
ingratus:['ingrātus, -a, -um','quī grātiam nōn habet','ungrateful'],
transitus:['trānsitus, -ūs m.','via quā trānsītur','passage'],
diversus:['dīversus, -a, -um','alius, contrārius','opposite, separate'],
nequiquam:['nēquīquam','frūstrā','in vain'],
sedes:['sēdēs, -is f.','locus ubi aliquis sedet aut habitat','seat, place'],
});

const T=(l,e)=>[l,e];
B('vulgata').parts.push({title:'Fīlius prōdigus (Lūc. 15)',cap0:33,svg:SVGlk,
sents:[
T('Iēsus|iesus|nom saepe|saepe| per|per| parabolās|parabola|accpl docēbat|doceo|v3s,impf , id|is|nom,isea est|sum|esse fābulās|fabula|accpl brevēs|brevis|adj,accpl,decl3 ; haec|hic|nom,hic est|sum|esse nōtissima|notus|adj,sup,nom , dē|de|prepabl fīliō|filius|abl,prepabl prōdigō|prodigus|adj,abl :','Jesus often taught through parables, that is, short stories; this is the best known, about the prodigal son:'),
T('Ait|aio|aio autem|autem| : « Homō|homo|nom,decl3 quīdam|quidam|nom habuit|habeo|v3s,perf duōs|duo|adj,accpl fīliōs|filius|accpl ; et|et|conj dīxit|dico|v3s,perf adulēscentior|adulescens|adj,comp,nom,decl3 ex|ex|prepabl illīs|ille|ablpl,prepabl patrī|pater|dat,decl3 : ‹ Pater|pater|voc,decl3 , dā|do|imp mihi|ego|dat,pers portiōnem|portio|acc,decl3 substantiae|substantia|gen quae|qui|nom,rel mē|ego|acc,pers contingit|contingo|v3s . › Et|et|conj dīvīsit|divido|v3s,perf illīs|ille|dat substantiam|substantia|acc .','And he said: "A certain man had two sons; and the younger of them said to his father: ‹Father, give me the share of the property that falls to me.› And he divided his property between them.'),
T('Et|et|conj nōn|non| post|post|adacc multōs|multus|adj,accpl diēs|dies|accpl,adacc,decl5 , congregātīs|congrego|ppp,ablpl,ablabs omnibus|omnis|ablpl,ablabs,decl3 , adulēscentior|adulescens|adj,comp,nom,decl3 fīlius|filius|nom peregrē|peregre| profectus|proficiscor|dep,deptemp,perfpass,nom est|sum|esse,perfpass in|in|adacc regiōnem|regio|acc,adacc,decl3 longinquam|longinquus|adj,acc , et|et|conj ibi|ibi| dissipāvit|dissipo|v3s,perf substantiam|substantia|acc suam|suus|adj,acc,suus vīvendō|vivo|gerund,abl luxuriōsē|luxuriose| .','And not many days later, having gathered everything together, the younger son went abroad to a far country, and there he squandered his property by living extravagantly.'),
T('Et|et|conj postquam|postquam| omnia|omnis|accpl,decl3 cōnsummāsset|consummo|v3s,subjplpf , facta|facio|perf,pass,perfpass,nom est|sum|esse,perfpass famēs|fames|nom,decl5 valida|validus|adj,nom in|in|inabl regiōne|regio|inabl,decl3 illā|ille|abl , et|et|conj ipse|ipse|nom coepit|coepi|v3s,perf,coepi egēre|egeo|inf .','And after he had spent everything, a severe famine came in that country, and he began to be in need.'),
T('Et|et|conj abiit|abeo|v3s,perf et|et|conj adhaesit|adhaereo|v3s,perf ūnī|unus|adj,dat cīvium|civis|gen,decl3 regiōnis|regio|gen,decl3 illīus|ille|gen , et|et|conj mīsit|mitto|v3s,perf illum|ille|acc in|in|adacc vīllam|villa|acc,adacc suam|suus|adj,acc,suus ut|ut2|ut,seq pāsceret|pasco|v3s,subjimpf,ut,seq porcōs|porcus|accpl ; et|et|conj cupiēbat|cupio|v3s,impf implēre|impleo|inf ventrem|venter|acc,decl3 suum|suus|adj,acc,suus dē|de|prepabl siliquīs|siliqua|ablpl,prepabl quās|qui|accpl,rel porcī|porcus|nompl mandūcābant|manduco|v3p,impf , et|et|conj nēmō|nemo|nom illī|ille|dat dabat|do|v3s,impf .','And he went and attached himself to one of the citizens of that country, who sent him to his farm to feed pigs; and he longed to fill his belly with the pods that the pigs were eating, and no one gave him anything.'),
T('In|in|adacc sē|se|acc,pers autem|autem| reversus|reverto|ppp,nom dīxit|dico|v3s,perf : ‹ Quantī|quantus|adj,nompl mercennāriī|mercennarius|nompl patris|pater|gen,decl3 meī|meus|adj,gen abundant|abundo|v3p pānibus|panis|ablpl,ablmeans,decl3 , ego|ego|nom,pers autem|autem| hīc|hic2| famē|fames|abl,ablmeans,decl5 pereō|pereo|v1s ! Surgam|surgo|v1s,fut et|et|conj ībō|eo|v1s,fut ad|ad|adacc patrem|pater|acc,adacc,decl3 meum|meus|adj,acc et|et|conj dīcam|dico|v1s,fut illī|ille|dat : Pater|pater|voc,decl3 , peccāvī|pecco|v1s,perf in|in|adacc caelum|caelum|acc,adacc et|et|conj cōram|coram| tē|tu|abl,pers ; iam|iam| nōn|non| sum|sum|esse,v1s dignus|dignus|adj,nom vocārī|voco|inf,pass fīlius|filius|nom tuus|tuus|adj,nom ; fac|facio|imp mē|ego|acc,pers sīcut|sicut| ūnum|unus|adj,acc dē|de|prepabl mercennāriīs|mercennarius|ablpl,prepabl tuīs|tuus|adj,ablpl . ›','But coming to himself he said: ‹How many of my father\'s hired men have bread in plenty, and I am dying here of hunger! I will get up and go to my father and say to him: Father, I have sinned against heaven and before you; I am no longer worthy to be called your son; make me like one of your hired men.›'),
T('Et|et|conj surgēns|surgo|ptcpres,nom vēnit|venio|v3s,perf ad|ad|adacc patrem|pater|acc,adacc,decl3 suum|suus|adj,acc,suus . Cum|cum|cumsubj autem|autem| adhūc|adhuc| longē|longe| esset|sum|esse,subjimpf,cumsubj , vīdit|video|v3s,perf illum|ille|acc pater|pater|nom,decl3 ipsīus|ipse|gen , et|et|conj misericordiā|misericordia|abl,ablmeans mōtus|moveo|perf,pass,perfpass,nom est|sum|esse,perfpass , et|et|conj accurrēns|accurro|ptcpres,nom cecidit|cado|v3s,perf suprā|supra| collum|collum|acc eius|is|gen,isea et|et|conj ōsculātus|osculor|dep,deptemp,perfpass,nom est|sum|esse,perfpass illum|ille|acc .','And he got up and came to his father. But while he was still far off, his father saw him and was moved with pity, and running up he fell upon his neck and kissed him.'),
T('Dīxitque|dico|v3s,perf,que eī|is|dat,isea fīlius|filius|nom : ‹ Pater|pater|voc,decl3 , peccāvī|pecco|v1s,perf in|in|adacc caelum|caelum|acc,adacc et|et|conj cōram|coram| tē|tu|abl,pers ; iam|iam| nōn|non| sum|sum|esse,v1s dignus|dignus|adj,nom vocārī|voco|inf,pass fīlius|filius|nom tuus|tuus|adj,nom . ›','And the son said to him: ‹Father, I have sinned against heaven and before you; I am no longer worthy to be called your son.›'),
T('Dīxit|dico|v3s,perf autem|autem| pater|pater|nom,decl3 ad|ad|adacc servōs|servus|accpl,adacc suōs|suus|adj,accpl,suus : ‹ Citō|cito| prōferte|profero|impl stolam|stola|acc prīmam|primus|adj,acc,ordn et|et|conj induite|induo|impl illum|ille|acc , et|et|conj date|do|impl ānulum|anulus|acc in|in|adacc manum|manus|acc,adacc,decl4 eius|is|gen,isea et|et|conj calceāmenta|calceamentum|accpl in|in|adacc pedēs|pes|accpl,adacc,decl3 ;','But the father said to his servants: ‹Quickly, bring out the best robe and put it on him, and put a ring on his hand and shoes on his feet;'),
T('et|et|conj addūcite|adduco|impl vitulum|vitulus|acc sagīnātum|sagino|ppp,acc et|et|conj occīdite|occido|impl , et|et|conj mandūcēmus|manduco|v1p,subjpr et|et|conj epulēmur|epulor|dep,v1p,subjpr , quia|quia| hic|hic|nom,hic fīlius|filius|nom meus|meus|adj,nom mortuus|mortuus|adj,nom erat|sum|esse,impf et|et|conj revīxit|revivisco|v3s,perf , perierat|pereo|v3s,plpf et|et|conj inventus|invenio|perf,pass,perfpass,nom est|sum|esse,perfpass . › Et|et|conj coepērunt|coepi|v3p,perf,coepi epulārī|epulor|dep,inf . »','and bring the fattened calf and kill it, and let us eat and feast, because this son of mine was dead and has come back to life, he was lost and has been found.› And they began to feast."')],
comp:[
['Quid adulēscentior fīlius ā patre petīvit?',['Portiōnem substantiae.','Equum novum et servōs.','Uxōrem et domum.'],'v:substantia'],
['Quōmodo fīlius substantiam dissipāvit?',['Vīvendō luxuriōsē.','Agrōs emendō.','Pauperibus dandō.'],'g:gerund'],
['Quid fēcit fīlius in vīllā cīvis?',['Porcōs pāscēbat.','Vīnum bibēbat.','Librōs legēbat.'],'v:porcus'],
['Quid fēcit pater cum fīlium procul vīdisset?',['Accurrit et eum ōsculātus est.','Iānuam clausit.','Servōs vocāvit ut eum pellerent.'],'v:osculor'],
['Cūr pater epulārī voluit?',['Fīlius mortuus erat et revīxit, perierat et inventus est.','Diēs nātālis patris erat et amīcī vēnerant.','Fīlius maior ex agrō redierat et cēnam petēbat.'],'v:revivisco']],
form:[
['Dissipāvit substantiam suam ___ luxuriōsē.',['vīvendō','vīvere','vīvēns'],'g:gerund','He squandered his property by living extravagantly.'],
['Cum adhūc longē ___, vīdit illum pater.',['esset','erat','fuit'],'g:cumsubj','While he was still far off, his father saw him.'],
['Mīsit illum in vīllam ut ___ porcōs.',['pāsceret','pāscit','pāscat'],'g:seq','He sent him to the farm to feed pigs.'],
['Mandūcēmus et ___!',['epulēmur','epulāmur','epulābimur'],'g:subjpr','Let us eat and feast!']],
prod:[
['Quid dīxit fīlius patrī? (peccāvī)',[['peccavi']],'Pater, peccāvī in caelum et cōram tē.','v:pecco','What did the son say to his father?'],
['Quid iussit pater servōs? (prōferte stolam)',[['proferte'],['stolam']],'Citō prōferte stolam prīmam!','g:impl','What did the father order the servants?']]});

B('carmina3').parts.push({title:'Carpe diem (Horātius)',cap0:34,svg:SVGhor,
sents:[
T('Horātius|horatius|nom , amīcus|amicus|nom Vergiliī|vergilius|gen , carmina|carmen|accpl,neut3 lyrica|lyricus|adj,accpl scrīpsit|scribo|v3s,perf ; in|in|inabl hōc|hic|abl,hic carmine|carmen|abl,neut3 puellam|puella|acc monet|moneo|v3s nē|ne3|indcmd dē|de|prepabl futūrō|futurus|adj,abl,prepabl quaerat|quaero|v3s,subjpr,indcmd . " Quaesierīs " = " quaesīverīs " , " temptārīs " = " temptāverīs " .','Horace, a friend of Vergil, wrote lyric poems; in this poem he warns a girl not to ask about the future. Quaesierīs = quaesīverīs, temptārīs = temptāverīs.'),
T('Tū|tu|nom,pers nē|ne3| quaesierīs|quaero|v2s,subjperf , scīre|scio|inf nefās|nefas| , quem|quis|acc,quis mihi|ego|dat,pers , quem|quis|acc,quis tibi|tu|dat,pers / fīnem|finis|acc,decl3 dī|deus|nompl dederint|do|v3p,subjperf,indq , Leuconoē|leuconoe|voc , nec|neque| Babylōniōs|babylonius|adj,accpl / temptārīs|tempto|v2s,subjperf numerōs|numerus|accpl .','Do not ask (it is wrong to know) what end the gods have given to me, what to you, Leuconoe, and do not try Babylonian calculations.'),
T('Ut|ut| melius|bonus|adj,comp,nom,decl3 , quidquid|quisquis|nom,quisquis erit|sum|esse,fut , patī|patior|dep,inf ! / Seu|seu| plūris|plus|accpl,decl3 hiemēs|hiems|accpl,decl3 seu|seu| tribuit|tribuo|v3s,perf Iuppiter|iuppiter|nom,decl3 ultimam|ultimus|adj,acc , / quae|qui|nom,rel nunc|nunc| oppositīs|oppono|ppp,ablpl dēbilitat|debilito|v3s pūmicibus|pumex|ablpl,ablmeans,decl3 mare|mare|acc,neut3 / Tyrrhēnum|tyrrhenus|adj,acc ,','How much better to endure whatever will be! Whether Jupiter has granted more winters, or this as the last, which now wears out the Tyrrhenian sea on the rocks set against it,'),
T('sapiās|sapio|v2s,subjpr , vīna|vinum|accpl liquēs|liquo|v2s,subjpr et|et|conj spatiō|spatium|abl brevī|brevis|adj,abl,decl3 / spem|spes|acc,decl5 longam|longus|adj,acc resecēs|reseco|v2s,subjpr . Dum|dum| loquimur|loquor|dep,v1p , fūgerit|fugio|v3s,futp invida|invidus|adj,nom / aetās|aetas|nom,decl3 : carpe|carpo|imp diem|dies|acc,decl5 , quam|quam| minimum|minimus|adj,acc crēdula|credulus|adj,nom posterō|posterus|adj,dat .','be wise, strain the wine, and in a short space cut back long hope. While we speak, envious time will have fled: pluck the day, trusting as little as possible in the next.'),
T('Ultima|ultimus|adj,nom verba|verbum|nompl " carpe diem " hodiē|hodie| quoque|quoque| ab|ab|prepabl omnibus|omnis|ablpl,decl3,prepabl dīcuntur|dico|pass3,v3p ; sed|sed|conj Horātius|horatius|nom nōn|non| " fac|facio|imp quod|qui|acc,rel vīs|volo|volo,v2s " dīcit|dico|v3s , sed|sed|conj " hodiē|hodie| sapiēns|sapiens|adj,nom,decl3 vīve|vivo|imp , nam|nam| crās|cras| incertum|incertus|adj,nom est|sum|esse " .','The last words, carpe diem, are still said by everyone today; but Horace does not say "do what you like", but "live wisely today, for tomorrow is uncertain".')],
comp:[
['Quid Horātius puellam monet?',['Nē dē futūrō quaerat.','Ut multum pecūniae quaerat.','Ut Babylōnem eat.'],'g:indcmd'],
['Quid est "numerī Babylōniī"?',['Astrologia, ars futūra quaerendī.','Pecūnia quā Babylōniī ūtēbantur.','Versūs quōs poētae Babylōniī scrīpsērunt.'],'v:babylonius'],
['Quid facit nunc hiems?',['Mare Tyrrhēnum in pūmicibus dēbilitat.','Nāvēs nautārum in portū tūtās servat.','Nihil facit, nam sōl clārē lūcet.'],'v:debilito'],
['Quid fit, dum loquimur?',['Aetās fūgerit.','Puella dormit.','Iuppiter rīdet.'],'g:futp']],
form:[
['Tū nē ___, scīre nefās.',['quaesierīs','quaeris','quaere'],'g:subjperf','Do not ask (it is wrong to know).'],
['Quem fīnem dī ___.',['dederint','dedērunt','dant'],'g:indq','What end the gods have given.'],
['Dum loquimur, ___ invida aetās.',['fūgerit','fugit','fugiet'],'g:futp','While we speak, envious time will have fled.'],
['___ diem!',['Carpe','Carpis','Carpit'],'g:imp','Pluck the day!']],
prod:[
['Quid Horātius iubet? (carpe diem)',[['carpe'],['diem']],'Carpe diem, quam minimum crēdula posterō.','v:carpo','What does Horace tell her to do?'],
['Quid melius est? (patī)',[['pati']],'Ut melius, quidquid erit, patī!','v:patior','What is better?']]});

B('carmina2').parts.push({title:'Pariēs invidus (Ovidius)',cap0:34,svg:`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At night, a young man and a young woman on either side of a wall kiss the wall at the crack">${sky('lbo2','#1c2440','#3a4a6a')}<rect y="250" width="800" height="90" fill="#4a3a30"/><rect x="380" y="60" width="40" height="190" fill="#8a6a4a"/><path d="M400 90 l-3 30 4 30 -3 30" stroke="#1a1a1a" stroke-width="2" fill="none"/>${fig(320,120,.55,'#3d6fa0','#e0b48e','#3b2a20')}${fig(480,125,.52,'#c0392b','#e0b48e','#6b3a20')}<circle cx="700" cy="60" r="22" fill="#f0f0d0"/></svg>`,
sents:[
T('Saepe|saepe| , ubi|ubi| cōnstiterant|consisto|v3p,plpf hinc|hinc| Thisbē|thisbe|nom , Pȳramus|pyramus|nom illinc|illinc| , / inque|in|adacc,que vicēs|vicis|accpl,adacc fuerat|sum|esse,plpf captātus|capto|ppp,nom anhēlitus|anhelitus|nom,decl4 ōris|os|gen,neut3 ,','Often, when they had taken their places, Thisbe on this side, Pyramus on that, and each in turn had caught the other\'s breath,'),
T('« Invide|invidus|adj,voc » dīcēbant|dico|v3p,impf « pariēs|paries|voc,decl3 , quid|quis|acc,quis amantibus|amans|dat,decl3 obstās|obsto|v2s ? / Quantum|quantus|adj,nom erat|sum|esse,impf , ut|ut2|ut,seq sinerēs|sino|v2s,subjimpf,ut,seq tōtō|totus|adj,abl nōs|nos|acc,pers corpore|corpus|abl,neut3 iungī|iungo|inf,pass , / aut|aut| hoc|hic|nom,hic sī|si| nimium|nimium| est|sum|esse , vel|vel| ad|ad|adacc ōscula|osculum|accpl,adacc danda|do|gerv,pass,accpl patērēs|pateo|v2s,subjimpf,ut,seq ?','"Envious wall," they used to say, "why do you stand in the way of lovers? How much would it have been to let us be joined with our whole bodies, or, if that is too much, at least to open for kisses to be given?'),
T('Nec|neque| sumus|sum|esse,v1p ingrātī|ingratus|adj,nompl : tibi|tu|dat,pers nōs|nos|acc,pers,indst dēbēre|debeo|inf,indst fatēmur|fateor|dep,v1p , / quod|quod| datus|do|perf,pass,perfpass,nom est|sum|esse,perfpass verbīs|verbum|dat ad|ad|adacc amīcās|amicus|adj,accpl,adacc trānsitus|transitus|nom,decl4 aurēs|auris|accpl,adacc,decl3 . »','And we are not ungrateful: we admit that we owe it to you that a passage has been given for words to reach loving ears."'),
T('Tālia|talis|adj,accpl,decl3 dīversā|diversus|adj,abl nēquīquam|nequiquam| sēde|sedes|abl,decl3 locūtī|loquor|dep,deptemp,ppp,nompl / sub|sub|adacc noctem|nox|acc,decl3 dīxēre|dico|v3p,perf « valē|valeo|imp » partīque|pars|dat,decl3,que dedēre|do|v3p,perf / ōscula|osculum|accpl quisque|quisque|nom suae|suus|adj,dat,suus nōn|non| pervenientia|pervenio|ptcpres,accpl contrā|contra| .','Having said such things in vain from their separate places, at nightfall they said "farewell", and each gave kisses to his own side of the wall, kisses that did not reach the other side.')],
comp:[
['Ubi stābant amantēs?',['Hinc Thisbē, illinc Pȳramus, ad parietem.','In eādem domō, in ātriō parentum.','In viā ante portam urbis.'],'v:hinc'],
['Quid amantēs parietī dīcēbant?',['"Invide pariēs, quid amantibus obstās?"','"Grātiās tibi nūllās agimus, pariēs."','"Cadē, pariēs, nam tē omnēs ōdimus!"'],'v:invidus'],
['Cūr amantēs nōn sunt ingrātī?',['Quia per rīmam verba trānsīre possunt.','Quia pariēs tandem cecidit.','Quia patrēs eōs tandem iūvērunt.'],'v:ingratus'],
['Quid fēcērunt sub noctem?',['"Valē" dīxērunt et ōscula parietī dedērunt.','Domō fūgērunt et ad urbem iērunt.','Tacuērunt et sine ōsculō dormīvērunt.'],'v:osculum']],
form:[
['Ubi ___ hinc Thisbē, Pȳramus illinc.',['cōnstiterant','cōnstitērunt','cōnsistunt'],'g:plpf','When they had taken their places, Thisbe here, Pyramus there.'],
['Vel ad ōscula ___ patērēs.',['danda','dandō','dare'],'g:gerv','At least to open for kisses to be given.'],
['Tibi nōs dēbēre ___.',['fatēmur','fatēmus','fatentur'],'g:dep','We admit that we owe it to you.'],
['Sub noctem ___ "valē".',['dīxēre','dīxisse','dīcere'],'g:perf','At nightfall they said "farewell".']],
prod:[
['Quōmodo amantēs parietem appellant? (invide pariēs)',[['invide'],['paries']],'Invide pariēs!','v:invidus','What do the lovers call the wall?'],
['Quid dīxērunt sub noctem? (valē)',[['vale']],'Dīxēre "valē".','v:valeo','What did they say at nightfall?']]});
})();
