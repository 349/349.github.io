/* Latina Viva: chapter XXIII (Lucerna frācta), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG23a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Indoors at night: a clay lamp lies broken on the floor in three pieces, oil spilled; Gaius stands over it, head down; Marcus points at him">${sky('l23a','#2c2440','#4a3a5a')}<rect y="250" width="800" height="90" fill="#7a5a3a"/><rect x="300" y="170" width="220" height="14" fill="#8c5a36"/><rect x="315" y="184" width="10" height="70" fill="#6e4127"/><rect x="495" y="184" width="10" height="70" fill="#6e4127"/>
<path d="M380 280 l24 -8 l6 12z" fill="#c9884a"/><path d="M418 286 l20 -10 l8 14z" fill="#c9884a"/><path d="M450 278 l18 2 l-6 12z" fill="#c9884a"/><ellipse cx="420" cy="296" rx="50" ry="6" fill="#d8b66a" opacity=".6"/>
${fig(250,140,.75,'#7d8c5a','#e0b48e','#3b2a20')}${fig(600,150,.65,'#5a6a7a','#e0b48e','#3b2a20')}<path d="M585 190 L520 200" stroke="#e0b48e" stroke-width="6"/></svg>`;
const SVG23b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Grandfather sits holding the broken pieces of the lamp and speaks gently to Gaius; Claudia and Marcus listen">${sky('l23b','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>${fig(330,120,.85,'#8a6a4a','#c98f68','#e8e8e8')}<path d="M330 205 l20 -6 l4 10z M356 208 l18 -8 l6 12z" fill="#c9884a"/>${fig(470,150,.66,'#7d8c5a','#e0b48e','#3b2a20')}${fig(600,160,.62,'#c0392b','#e0b48e','#3b2a20')}${fig(680,175,.55,'#5a6a7a','#e0b48e','#3b2a20')}</svg>`;
const SVG23c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A messenger on a dusty horse arrives at the farm gate holding up a sealed letter; Titus walks out to meet him">${sky('l23c','#bfe0f2','#eef7fb')}<path d="M0 240 q400 -30 800 0 v100 h-800z" fill="#9ab86a"/><ellipse cx="560" cy="220" rx="80" ry="30" fill="#5a3a22"/><path d="M630 210 q30 -20 40 -50" stroke="#5a3a22" stroke-width="20" fill="none" stroke-linecap="round"/>${[510,540,580,610].map(x=>`<rect x="${x}" y="240" width="9" height="40" fill="#4a2f1c"/>`).join('')}
${fig(560,110,.55,'#6a5a7a','#c98f68','#2b2018')}<rect x="590" y="110" width="30" height="20" fill="#efe0b8"/><circle cx="605" cy="120" r="5" fill="#b3261e"/>${fig(300,110,.85,'#8a6a4a','#c98f68','#2b2018')}<path d="M440 280 q40 -10 80 0" stroke="#d9c4a0" stroke-width="10" fill="none" opacity=".7"/></svg>`;

Object.assign(M.gr,{
ppp:['Perfect participle as adjective','lucerna frācta (a broken lamp), ōstium apertum (an open door).',3],
futptc:['Future participle','-ūrus: ventūrus (about to come), moritūrus.',4],
futinf:['Future infinitive','-ūrum esse: dīcit sē ventūrum esse; passive -tum īrī: eum pūnītum īrī.',4],
pudet:['pudet, paenitet','pudet mē (+ gen.): I am ashamed (of); paenitet mē: I regret.',4],
quisnam:['quisnam?','who ever? who on earth?: quisnam vēnit?',3],
ob:['ob + accūsātīvō','because of: ob eam rem, quam ob rem?',3]});
M.ln=Object.assign(M.ln||{},{ppp:'Participium perfectī ut adiectīvum',futptc:'Participium futūrī',futinf:'Īnfīnītīvus futūrī',pudet:'pudet, paenitet',quisnam:'quisnam',ob:'ob + accūsātīvō'});

Object.assign(M.lex,{
armarium:['armārium, -ī n.','arca in quā librī aut vestēs servantur','cupboard'],
carus:['cārus, -a, -um','quem amāmus','dear'],
conficio:['cōnficere','ad fīnem facere','to finish'],
consilium:['cōnsilium, -ī n.','quod animō statuimus','plan, intention'],
effundo:['effundere','ex vāse fundere','to pour out, spill'],
exstinguo:['exstinguere','ignem aut lūmen fīnīre','to put out'],
lumen:['lūmen, -inis n.','lūx; lucerna','light'],
mentior:['mentīrī','nōn vērum dīcere','to lie'],
mitto:['mittere','īre iubēre','to send'],
ostiensis:['Ostiēnsis, -e','ex Ostiā','of Ostia'],
parens:['parēns, -entis m./f.','pater aut māter','parent'],
pavimentum:['pavīmentum, -ī n.','solum domūs','floor'],
reficio:['reficere','iterum facere, novum facere','to repair'],
socius:['socius, -ī m.','comes, amīcus in bellō aut in itinere','companion, comrade; ally; partner'],
sonus:['sonus, -ī m.','quod audītur','sound, noise'],
susurro:['susurrāre','tenuī vōce dīcere','to whisper'],
tego:['tegere','operīre','to cover'],
tenebrae:['tenebrae, -ārum f.','nox sine lūmine','darkness'],
vultus:['vultus, -ūs m.','faciēs','face, expression'],
lucerna:['lucerna, -ae f.','lūmen ex oleō, quod nocte ārdet','oil lamp'],
frango:['frangere','in partēs dīvidere vī','to break'],
oleum:['oleum, -ī n.','liquor ex olīvīs','oil'],
fragmentum:['fragmentum, -ī n.','pars reī frāctae','fragment, piece'],
pudet:['pudet, pudēre','mē pudet: turpe mihi vidētur quod fēcī','it shames (me)'],
paenitet:['paenitet, paenitēre','mē paenitet: doleō quod fēcī','it makes (me) regret'],
ob:['ob','propter','because of'],
quisnam:['quisnam, quaenam, quidnam','quis tandem?','who ever?; which (of them)?'],
punio:['pūnīre','poenam dare eī quī male fēcit','to punish'],
poena:['poena, -ae f.','quod datur eī quī male fēcit','punishment'],
ignosco:['ignōscere','poenam nōn dare; nōn iam īrātus esse','to forgive'],
fateor:['fatērī','vērum dīcere dē sē','to confess'],
culpa:['culpa, -ae f.','quod male factum est','fault, blame'],
casus:['cāsus, -ūs m.','quod sine cōnsiliō accidit','accident, chance'],
accido:['accidere','fierī sine cōnsiliō','to happen'],
nuntius:['nūntius, -ī m.','quī nūntium aut epistulam fert','messenger'],
pulvis:['pulvis, -eris m.','terra sicca et minūta','dust'],
negotium:['negōtium, -ī n.','opus mercātōris aut alius reī','business'],
reverto:['revertī','redīre','to return'],
moneo:['monēre','dīcere quid faciendum sit','to warn, advise'],
fictilis:['fictilis, -e','ex lutō factus','made of clay'],
tristis:['trīstis, -e','nōn laetus','sad'],
vetus:['vetus, -eris','quī multōs annōs habet','old']});

M.ch.push({id:'c23',title:'Lucerna frācta',svg:SVG23a,sents:[['Lucerna|lucerna|nom frācta|frango|ppp,nom .','The broken lamp.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c23:{parts:[{title:'Lucerna frācta',svg:SVG23a,
sents:[
['Nocte|nox|abl,time,decl3 , dum|dum| cēterī|ceteri|adj,nompl in|in|inabl hortō|hortus|inabl sedent|sedeo|v3p et|et|conj stellās|stella|accpl spectant|specto|v3p , Gāius|gaius|nom sōlus|solus|adj in|in|inabl ātrium|atrium|acc,adacc intrat|intro|v3s , quod|quod| librum|liber|acc avī|avus|gen legere|lego|inf vult|volo|v3s,volo .','At night, while the others sit in the garden and watch the stars, Gaius goes into the atrium alone, because he wants to read Grandfather\'s book.'],
['In|in|inabl mēnsā|mensa|inabl lucerna|lucerna|nom vetus|vetus|adj,decl3 ārdet|ardeo|v3s , quam|qui|acc,rel avus|avus|nom ā|ab|prepabl patre|pater|abl,prepabl,decl3 suō|suus|adj,abl,suus accēpit|accipio|v3s,perf ; lucerna|lucerna|nom fictilis|fictilis|adj,decl3 est|sum|esse , sed|sed|conj avō|avus|dat cārissima|carus|adj,sup .','On the table burns an old lamp, which Grandfather received from his father; the lamp is made of clay, but very dear to Grandfather.'],
['Gāius|gaius|nom librum|liber|acc ē|ex|prepabl armāriō|armarium|abl,prepabl sūmit|sumo|v3s , sed|sed|conj dum|dum| librum|liber|acc trahit|traho|v3s , bracchiō|bracchium|abl,ablmeans lucernam|lucerna|acc tangit|tango|v3s , et|et|conj lucerna|lucerna|nom in|in|adacc pavīmentum|pavimentum|acc,adacc cadit|cado|v3s .','Gaius takes the book out of the cupboard, but while he pulls the book, he touches the lamp with his arm, and the lamp falls onto the floor.'],
['Ecce|ecce| lucerna|lucerna|nom frācta|frango|ppp,nom in|in|inabl pavīmentō|pavimentum|inabl iacet|iaceo|v3s : tria|tres|num,nompl fragmenta|fragmentum|nompl et|et|conj oleum|oleum|nom effūsum|effundo|ppp,nom ; lūmen|lumen|nom,neut3 exstīnctum|exstinguo|ppp,nom est|sum|esse .','Look, the broken lamp lies on the floor: three pieces and spilt oil; the light is out.'],
['Gāius|gaius|nom in|in|inabl tenebrīs|tenebrae|ablpl,inabl stat|sto|v3s et|et|conj nihil|nihil| dīcit|dico|v3s ; eum|is|acc,isea pudet|pudet|pudet factī|facio|ppp,gen suī|suus|adj,gen,suus , et|et|conj timet|timeo|v3s .','Gaius stands in the darkness and says nothing; he is ashamed of what he has done, and afraid.'],
['Mārcus|marcus|nom , quī|qui|nom,rel sonum|sonus|acc audīvit|audio|v3s,perf , cum|cum|prepabl lūmine|lumen|abl,prepabl,neut3 accurrit|accurro|v3s et|et|conj fragmenta|fragmentum|accpl videt|video|v3s .','Marcus, who heard the noise, runs up with a light and sees the pieces.'],
['« Ō|o| Gāī|gaius|voc ! Lucernam|lucerna|acc avī|avus|gen frēgistī|frango|v2s,perf ! Lucernam|lucerna|acc frāctam|frango|ppp,acc nēmō|nemo|nom reficere|reficio|inf potest|possum|poss ! »','"Oh Gaius! You\'ve broken Grandfather\'s lamp! Nobody can repair a broken lamp!"'],
['Gāius|gaius|nom : « Tacē|taceo|imp , Mārce|marcus|voc ! Nōn|non|conj cōnsiliō|consilium|abl,ablmeans , sed|sed|conj cāsū|casus|abl,ablmeans,decl4 eam|is|acc,isea frēgī|frango|v1s,perf . Ob|ob|ob eam|is|acc,isea rem|res|acc,decl5 nōn|non|conj sum|sum|esse,v1s malus|malus|adj . »','Gaius: "Quiet, Marcus! I broke it not on purpose but by accident. That doesn\'t make me a bad boy."'],
['Mārcus|marcus|nom : « Sed|sed|conj avus|avus|nom īrātus|iratus|adj erit|sum|esse,fut ! Lucernam|lucerna|acc illam|ille|acc,hic plūs|multus|comp,compirr quam|quam2| omnēs|omnis|accpl,decl3 rēs|res|accpl,decl5 suās|suus|adj,accpl,suus amat|amo|v3s . »','Marcus: "But Grandfather will be angry! He loves that lamp more than all his things."'],
['Gāius|gaius|nom fragmenta|fragmentum|accpl ē|ex|prepabl pavīmentō|pavimentum|abl,prepabl tollit|tollo|v3s et|et|conj in|in|inabl mēnsā|mensa|inabl pōnit|pono|v3s ; manūs|manus|nompl,decl4 eius|is|gen,isea oleō|oleum|abl,ablmeans sordidae|sordidus|adj,nompl sunt|sum|esse , et|et|conj oculī|oculus|nompl lacrimīs|lacrima|ablpl,ablmeans plēnī|plenus|adj,nompl .','Gaius picks the pieces up off the floor and puts them on the table; his hands are dirty with oil, and his eyes full of tears.'],
['Mārcus|marcus|nom , quī|qui|nom,rel frātrem|frater|acc,decl3 flentem|fleo|acc,ptcpres videt|video|v3s , iam|iam| nōn|non|conj rīdet|rideo|v3s : « Nōlī|nolo|imp,noli flēre|fleo|inf,noli , Gāī|gaius|voc ; avō|avus|dat omnia|omnis|accpl,decl3 fatēre|fateor|imp,dep , et|et|conj ille|ille|nom,hic tibi|tu|dat,pers ignōscet|ignosco|v3s,fut . »','Marcus, who sees his brother crying, no longer laughs: "Don\'t cry, Gaius; confess everything to Grandfather, and he will forgive you."']],
comp:[
['Cūr Gāius in ātrium intrat?',['Librum avī legere vult.','Lucernam frangere vult.','Dormīre vult.'],'g:volo'],
['Quālis est lucerna?',['Vetus et fictilis, sed avō cārissima.','Nova et aurea, sed avō nōn cāra.','Magna et ferrea, et pretiī magnī.'],'v:lucerna'],
['Quōmodo lucerna cecidit?',['Gāius eam bracchiō tetigit.','Ferōx eam dēiēcit.','Ventus eam iactāvit.'],'g:perf'],
['Quid in pavīmentō iacet?',['Lucerna frācta et oleum effūsum.','Liber apertus et stilus frāctus.','Fragmenta mēnsae et pōculum.'],'g:ppp'],
['Cūr Gāius nihil dīcit?',['Eum pudet factī suī.','Mārcum dormientem audit.','Librum avī legere vult.'],'g:pudet'],
['Quid Mārcus Gāiō suādet?',['Avō omnia fatērī.','Fugere.','Lucernam cēlāre.'],'g:noli']],
form:[
['Ecce lucerna ___ in pavīmentō iacet.',['frācta','frangit','frēgit'],'g:ppp','Look, the broken lamp lies on the floor.'],
['Lucernam ___ nēmō reficere potest.',['frāctam','frācta','frāctum'],'g:ppp','Nobody can repair a broken lamp.'],
['Eum ___ factī suī.',['pudet','pudēre','pudent'],'g:pudet','He is ashamed of what he has done.'],
['___ eam rem nōn sum malus.',['Ob','Ab','Cum'],'g:ob','Because of that I am not bad.'],
['Lūmen ___ est.',['exstīnctum','exstinguit','exstīnxit'],'g:ppp','The light is out.']],
prod:[
['Quid Gāius frēgit?',[['lucernam']],'Gāius lucernam avī frēgit.','g:perf','What did Gaius break?'],
['Cōnsiliōne an cāsū Gāius lucernam frēgit?',[['casu']],'Gāius lucernam cāsū frēgit.','v:casus','Did Gaius break the lamp on purpose or by accident?'],
['Quid Gāium pudet?',[['facti']],'Gāium pudet factī suī.','g:pudet','What is Gaius ashamed of?']]},

{title:'Quid futūrum est?',svg:SVG23b,
sents:[
['Gāius|gaius|nom , fragmenta|fragmentum|accpl in|in|inabl manibus|manus|ablpl,inabl,decl4 tenēns|teneo|nom,ptcpres , in|in|adacc hortum|hortus|acc,adacc exit|exeo|v3s , ubi|ubi| avus|avus|nom cum|cum|prepabl parentibus|parens|ablpl,prepabl,decl3 sedet|sedeo|v3s ; Mārcus|marcus|nom post|post| eum|is|acc,isea venit|venio|v3s , rem|res|acc,decl5 spectātūrus|specto|futptc,nom .','Gaius, holding the pieces in his hands, goes out into the garden, where Grandfather is sitting with the parents; Marcus comes behind him, meaning to watch what happens.'],
['Claudia|claudia|nom , quae|qui|nom,rel fragmenta|fragmentum|accpl videt|video|v3s , susurrat|susurro|v3s : « Quid|quis|quis futūrum|sum|futptc,nom est|sum|esse ? Avus|avus|nom Gāium|gaius|acc pūnītūrus|punio|futptc,nom est|sum|esse ! »','Claudia, who sees the pieces, whispers: "What is going to happen? Grandfather is going to punish Gaius!"'],
['Mārcus|marcus|nom , quī|qui|nom,rel semper|semper| plūs|multus|comp,compirr quam|quam2| scit|scio|v3s dīcit|dico|v3s , respondet|respondeo|v3s : « Ego|ego|nom,pers putō|puto|v1s Gāium|gaius|acc,indst virgā|virga|abl,ablmeans pūnītum|punio|supine,acc,futinf,indst īrī|eo|inf,pass,futinf,indst ; avus|avus|nom enim|enim| ōlim|olim| magister|magister|nom fuit|sum|esse,perf . »','Marcus, who always says more than he knows, answers: "I think that Gaius will be punished with the rod; for Grandfather was once a teacher."'],
['Gāius|gaius|nom ante|ante| avum|avus|acc cōnsistit|consisto|v3s et|et|conj fragmenta|fragmentum|accpl ostendit|ostendo|v3s : « Ave|avus|voc , mē|ego|acc,pers pudet|pudet|pudet ; lucernam|lucerna|acc tuam|tuus|adj,acc cāsū|casus|abl,ablmeans,decl4 frēgī|frango|v1s,perf . Mē|ego|acc,pers paenitet|paenitet|pudet , et|et|conj poenam|poena|acc acceptūrus|accipio|futptc,nom sum|sum|esse,v1s . »','Gaius stops in front of Grandfather and shows him the pieces: "Grandfather, I am ashamed; I broke your lamp by accident. I am sorry, and I am ready to take my punishment."'],
['Avus|avus|nom diū|diu| fragmenta|fragmentum|accpl spectat|specto|v3s ; tum|tum| Gāium|gaius|acc intuētur|intueor|dep et|et|conj lentē|lente|adv loquitur|loquor|dep .','For a long time Grandfather looks at the pieces; then he looks at Gaius and speaks slowly.'],
['« Lucerna|lucerna|nom frācta|frango|ppp,nom est|sum|esse , et|et|conj ego|ego|nom,pers eam|is|acc,isea dēsīderābō|desidero|v1s,fut . Sed|sed|conj tū|tu|nom,pers culpam|culpa|acc tuam|tuus|adj,acc fassus|fateor|dep,perf,perfpass,nom es|sum|esse,v2s,perfpass , neque|neque|conj fūgistī|fugio|v2s,perf neque|neque|conj mentītus|mentior|dep,perf,perfpass,nom es|sum|esse,v2s,perfpass . »','"The lamp is broken, and I will miss it. But you have confessed your fault, and you neither ran away nor lied."'],
['« Puer|puer|nom quī|qui|nom,rel vērum|verus|adj,acc fatētur|fateor|dep plūs|multus|comp,compirr valet|valeo|v3s quam|quam2| lucerna|lucerna|nom . Nōn|non|conj tē|tu|acc,pers pūniam|punio|v1s,fut ; tibi|tu|dat,pers ignōscō|ignosco|v1s . »','"A boy who tells the truth is worth more than a lamp. I will not punish you; I forgive you."'],
['Mārcus|marcus|nom mīrātur|miror|dep : « Sed|sed|conj ego|ego|nom,pers dīxī|dico|v1s,perf eum|is|acc,indst,isea pūnītum|punio|supine,acc,futinf,indst īrī|eo|inf,pass,futinf,indst ! »','Marcus is amazed: "But I said that he would be punished!"'],
['Avus|avus|nom rīdet|rideo|v3s : « Tū|tu|nom,pers , Mārce|marcus|voc , semper|semper| dīcis|dico|v2s tē|tu|acc,indst,pers omnia|omnis|accpl,indst,decl3 scīre|scio|inf,indst ! »','Grandfather laughs: "You, Marcus, always say that you know everything!"'],
['Tum|tum| Titus|titus|nom : « Crās|cras| ad|ad|adacc oppidum|oppidum|acc,adacc proximum|proximus|adj,acc ībō|eo|v1s,fut , et|et|conj tē|tu|acc,pers , Gāī|gaius|voc , mēcum|ego|abl,pers dūcam|duco|v1s,fut ; novam|novus|adj,acc lucernam|lucerna|acc avō|avus|dat ēmptūrī|emo|futptc,nompl sumus|sum|esse,v1p . »','Then Titus: "Tomorrow I will go to the nearest town, and I will take you, Gaius, with me; we are going to buy a new lamp for Grandfather."'],
['Gāius|gaius|nom : « Prōmittō|promitto|v1s mē|ego|acc,indst,pers pecūniam|pecunia|acc meam|meus|adj,acc,indst datūrum|do|inf,futinf,acc,indst esse|sum|inf,futinf,indst ! » Et|et|conj laetus|laetus|adj avum|avus|acc amplectitur|amplector|dep .','Gaius: "I promise that I will give my own money!" And happily he hugs Grandfather.']],
comp:[
['Quid Claudia putat avum factūrum esse?',['Gāium pūnītūrum esse.','Gāiō ignōtūrum esse.','Lucernam refectūrum esse.'],'g:futinf g:futptc'],
['Quid Mārcus dīcit?',['Gāium virgā pūnītum īrī.','Gāium fugitūrum esse.','Avum nihil dictūrum esse.'],'g:futinf'],
['Quid Gāius fatētur?',['Sē lucernam cāsū frēgisse.','Sē nihil fēcisse.','Mārcum lucernam frēgisse.'],'g:perfinf'],
['Cūr avus Gāium nōn pūniet?',['Gāius culpam suam fassus est nec mentītus est.','Lucerna vīlis erat et avō nōn cāra.','Avus Gāium nōn vīdit, nec quisquam nārrāvit.'],'g:perfpass'],
['Quid Titus crās factūrus est?',['Cum Gāiō novam lucernam ēmptum ībit.','Cum Gāiō Rōmam redībit et mercēs vēndet.','Cum Mārcō piscātum ībit ad flūmen.'],'g:futptc'],
['Quid Gāius prōmittit?',['Sē pecūniam suam datūrum esse.','Sē numquam iterum lēctūrum esse.','Sē fugitūrum esse.'],'g:futinf']],
form:[
['Avus Gāium ___ est!',['pūnītūrus','pūnītus','pūniēns'],'g:futptc','Grandfather is going to punish Gaius!'],
['Putō Gāium pūnītum ___.',['īrī','esse','īre'],'g:futinf','I think that Gaius will be punished.'],
['Poenam ___ sum.',['acceptūrus','acceptus','accipiēns'],'g:futptc','I am ready to take my punishment.'],
['Prōmittō mē pecūniam ___ esse.',['datūrum','datum','dare'],'g:futinf','I promise that I will give money.'],
['Mē ___: lucernam frēgī.',['paenitet','paenitēre','paenitent'],'g:pudet','I am sorry: I broke the lamp.']],
prod:[
['Quid Titus et Gāius ēmptūrī sunt?',[['lucernam']],'Novam lucernam ēmptūrī sunt.','g:futptc','What are Titus and Gaius going to buy?'],
['Pūnietne avus Gāium?',[['non']],'Avus Gāium nōn pūniet; eī ignōscit.','g:fut','Will Grandfather punish Gaius?'],
['Quid Gāius prōmittit? (dare)',[['daturum','esse']],'Gāius prōmittit sē pecūniam datūrum esse.','g:futinf','What does Gaius promise? (give)']]},

{title:'Quisnam venit?',svg:SVG23c,
sents:[
['Postrīdiē|postridie| , antequam|antequam| Titus|titus|nom et|et|conj Gāius|gaius|nom profectī|proficiscor|dep,perf,perfpass,nompl sunt|sum|esse,perfpass , Ferōx|ferox|nom subitō|subito| lātrat|latro|v3s , et|et|conj pulvis|pulvis|nom,decl3 in|in|inabl viā|via|inabl surgit|surgo|v3s .','The next day, before Titus and Gaius set out, Ferox suddenly barks, and dust rises on the road.'],
['« Quisnam|quisnam|quisnam venit|venio|v3s ? » interrogat|interrogo|v3s Aurēlia|aurelia|nom ; « eques|eques|nom,decl3 est|sum|esse , et|et|conj celeriter|celeriter|adv equitat|equito|v3s ! » Mox|mox| eques|eques|nom,decl3 ad|ad|adacc portam|porta|acc,adacc adest|adsum|v3s .','"Who ever is coming?" asks Aurelia; "it\'s a horseman, and he is riding fast!" Soon the horseman is at the gate.'],
['Nūntius|nuntius|nom est|sum|esse , pulvere|pulvis|abl,ablmeans,decl3 tēctus|tego|ppp,nom ; epistulam|epistula|acc signātam|signo|ppp,acc manū|manus|abl,ablmeans,decl4 tenet|teneo|v3s et|et|conj interrogat|interrogo|v3s : « Ubi|ubi| est|sum|esse Titus|titus|nom , mercātor|mercator|nom,decl3 Ostiēnsis|ostiensis|adj,decl3 ? »','It is a messenger, covered with dust; he holds a sealed letter in his hand and asks: "Where is Titus, the merchant from Ostia?"'],
['Titus|titus|nom accēdit|accedo|v3s : « Ego|ego|nom,pers sum|sum|esse,v1s Titus|titus|nom . Quisnam|quisnam|quisnam mē|ego|acc,pers quaerit|quaero|v3s ? »','Titus comes up: "I am Titus. Who on earth is looking for me?"'],
['« Lūcius|lucius|nom , socius|socius|nom tuus|tuus|adj , mē|ego|acc,pers mīsit|mitto|v3s,perf . Hanc|hic|acc,hic epistulam|epistula|acc tibi|tu|dat,pers datūrus|do|futptc,nom ab|ab|prepabl urbe|urbs|abl,prepabl,decl3 ad|ad|adacc tē|tu|acc,pers,adacc equitāvī|equito|v1s,perf . »','"Lucius, your partner, sent me. I rode from the town to you in order to give you this letter."'],
['Titus|titus|nom epistulam|epistula|acc aperit|aperio|v3s et|et|conj legit|lego|v3s ; vultus|vultus|nom,decl4 eius|is|gen,isea trīstis|tristis|adj,decl3 fit|fio|v3s .','Titus opens the letter and reads it; his face becomes sad.'],
['« Quid|quis|quis scrībit|scribo|v3s Lūcius|lucius|nom ? » interrogat|interrogo|v3s Aurēlia|aurelia|nom . Titus|titus|nom : « Scrībit|scribo|v3s nāvem|navis|acc,indst,decl3 nostram|noster|adj,acc,indst brevī|brevis|abl,time,decl3 ex|ex|prepabl Graeciā|graecia|abl,prepabl ventūram|venio|inf,futinf,acc,indst esse|sum|inf,futinf,indst , plēnam|plenus|adj,acc,indst mercium|merx|gen,decl3 . »','"What does Lucius write?" asks Aurelia. Titus: "He writes that our ship will come soon from Greece, full of goods."'],
['« Ob|ob|ob eam|is|acc,isea rem|res|acc,decl5 Ostiae|ostia|loc,town adesse|adsum|inf dēbeō|debeo|v1s ; mercēs|merx|nompl,decl3 sine|sine|prepabl mē|ego|abl,pers,prepabl vēndī|vendo|inf,pass nōn|non|conj possunt|possum|poss . Nōn|non|conj diū|diu| rūrī|rus|loc,rus mānsūrus|maneo|futptc,nom sum|sum|esse,v1s . »','"Because of that I must be at Ostia; the goods cannot be sold without me. I am not going to stay long in the country."'],
['Līberī|liberi|nompl trīstēs|tristis|adj,nompl,decl3 sunt|sum|esse ; Mārcus|marcus|nom maximē|magnus|adv,sup,compirr , quī|qui|nom,rel cotīdiē|cotidie| cum|cum|prepabl Rūfō|rufus|abl,prepabl equitātūrus|equito|futptc,nom erat|sum|esse,impf .','The children are sad; Marcus most of all, who was going to ride with Rufus every day.'],
['Titus|titus|nom autem|autem| : « Nōlīte|nolo|imp,impl,noli trīstēs|tristis|adj,nompl,decl3 esse|sum|inf,noli ! Ego|ego|nom,pers sōlus|solus|adj Ostiam|ostia|acc,town redībō|redeo|v1s,fut ; vōs|vos|nom,pers cum|cum|prepabl mātre|mater|abl,prepabl,decl3 et|et|conj avō|avus|abl,prepabl hīc|hic| manēbitis|maneo|v2p,fut , dum|dum| ego|ego|nom,pers negōtium|negotium|acc cōnficiō|conficio|v1s . »','But Titus says: "Don\'t be sad! I will go back to Ostia alone; you will stay here with your mother and Grandfather while I finish the business."'],
['« Post|post| decem|decem|num diēs|dies|accpl,decl5 reversūrus|reverto|futptc,nom,dep sum|sum|esse,v1s ; et|et|conj tum|tum| , sī|si| bonī|bonus|adj,nompl eritis|sum|esse,fut,v2p , dōna|donum|accpl ē|ex|prepabl Graeciā|graecia|abl,prepabl vōbīs|vos|dat,pers afferam|affero|v1s,fut . »','"I am going to come back after ten days; and then, if you are good, I will bring you presents from Greece."'],
['Prius|prius| tamen|tamen| Titus|titus|nom cum|cum|prepabl Gāiō|gaius|abl,prepabl ad|ad|adacc oppidum|oppidum|acc,adacc proximum|proximus|adj,acc it|eo|v3s , ubi|ubi| novam|novus|adj,acc lucernam|lucerna|acc emunt|emo|v3p ; Gāius|gaius|nom eam|is|acc,isea avō|avus|dat dat|do|v3s , et|et|conj avus|avus|nom , lucernam|lucerna|acc novam|novus|adj,acc spectāns|specto|nom,ptcpres , rīdet|rideo|v3s .','But first Titus goes with Gaius to the nearest town, where they buy a new lamp; Gaius gives it to Grandfather, and Grandfather, looking at the new lamp, smiles.']],
comp:[
['Quis ad portam venit?',['Nūntius, pulvere tēctus.','Viātor cum sarcinā.','Rūfus.'],'g:ppp g:quisnam'],
['Quis nūntium mīsit?',['Lūcius, socius Titī.','Pūblius, amīcus avī.','Agricola, pater Rūfī.'],'g:perf'],
['Quid Lūcius scrībit?',['Nāvem ex Graeciā ventūram esse.','Nāvem in marī frāctam esse.','Mercēs iam vēnditās esse.'],'g:futinf'],
['Cūr Titus Ostiam redīre dēbet?',['Mercēs sine eō vēndī nōn possunt.','Aurēlia aegrōta est et eum vocat.','Domus eius ārdet et servī fūgērunt.'],'g:ob'],
['Quandō Titus reversūrus est?',['Post decem diēs.','Crās.','Mēnse proximō.'],'g:futptc'],
['Quid Gāius avō dat?',['Novam lucernam.','Epistulam.','Pecūniam.'],'g:dat']],
form:[
['___ venit?',['Quisnam','Quīnam','Quidnam'],'g:quisnam','Who ever is coming?'],
['Nūntius pulvere ___ est.',['tēctus','tegit','tēxit'],'g:ppp','The messenger is covered with dust.'],
['Scrībit nāvem ex Graeciā ___ esse.',['ventūram','ventūrus','venīre'],'g:futinf','He writes that the ship will come from Greece.'],
['Nōn diū rūrī ___ sum.',['mānsūrus','mānsus','manēns'],'g:futptc','I am not going to stay long in the country.'],
['Post decem diēs ___ sum.',['reversūrus','reversus','revertēns'],'g:futptc','I am going to come back after ten days.']],
prod:[
['Quō Titus redībit?',[['ostiam']],'Titus Ostiam redībit.','g:fut g:town','Where will Titus go back to?'],
['Quid nūntius manū tenet?',[['epistulam']],'Nūntius epistulam signātam tenet.','g:ppp','What does the messenger hold?'],
['Quis cum Rūfō equitātūrus erat?',[['marcus']],'Mārcus cum Rūfō equitātūrus erat.','g:futptc','Who was going to ride with Rufus?']]}]}
});

Object.assign(M.cards,{
fp:{t:'Participles and infinitives: past, present, future',h:`<table class="par lat"><tr><th></th><th>participium</th><th>īnfīnītīvus āctīvus</th><th>īnfīnītīvus passīvus</th></tr><tr><td>praesēns</td><td>vocā<b>ns</b>, -antis</td><td>vocā<b>re</b></td><td>vocā<b>rī</b></td></tr><tr><td>perfectum</td><td>vocāt<b>us</b>, -a, -um</td><td>vocāv<b>isse</b></td><td>vocāt<b>um esse</b></td></tr><tr><td>futūrum</td><td>vocāt<b>ūrus</b>, -a, -um</td><td>vocāt<b>ūrum esse</b></td><td>vocāt<b>um īrī</b></td></tr></table>
<p>The future participle means "about to, going to, intending to": <span class="lat">poenam acceptūrus sum</span>, I am ready to take my punishment.</p>
<p>The perfect participle is often a plain adjective: <span class="lat">lucerna frācta</span>, a broken lamp; <span class="lat">epistula signāta</span>, a sealed letter.</p>
<p><b class="lat">pudet, paenitet</b> take the person in the accusative and the cause in the genitive: <span class="lat">eum pudet factī suī</span>. <b class="lat">ob</b> + acc. = because of. <b class="lat">quisnam?</b> who ever?</p>`}});
Object.assign(M.ck,{ppp:'fp',futptc:'fp',futinf:'fp',pudet:'fp',ob:'fp',quisnam:'fp'});
M.pairs.push(
['A broken lamp lies there.','Lucerna frācta iacet.','Lucerna frangēns iacet.','g:ppp','frācta = broken (perfect passive); frangēns = breaking.'],
['He is going to punish him.','Eum pūnītūrus est.','Eum pūnītus est.','g:futptc','-ūrus is the future participle; pūnītus est means "he was punished".'],
['She writes that the ship will come.','Scrībit nāvem ventūram esse.','Scrībit nāvem venīre.','g:futinf','ventūram esse is future; venīre would mean the ship is coming now.']);
M.trans.push(
['Say "about to buy".','Titus lucernam emit.',['Titus lucernam ēmptūrus est.'],'g:futptc'],
['Make it future: "he says he will come".','Dīcit sē venīre.',['Dīcit sē ventūrum esse.'],'g:futinf']);
})();
