/* Latina Viva: chapters XV–XVII, third sections (filling the structure inventory). Original text. */
(function(){
const M=window.LV_MORE;if(!M)return;
Object.assign(M.lex,{
ibi:['ibi','in eō locō','there'],
occido:['occidō, occidere','(sōl) cadere, sub terrā īre','set (of the sun)'],
paro:['parō, -āre','facere ut parātum sit','prepare'],
patiens:['patiēns, -entis','quī placidē exspectat','patient'],
permitto:['permittō, permittere','sinere, nōn vetāre','allow'],
pila:['pila, -ae f.','rēs rotunda quā puerī lūdunt','ball'],
rapio:['rapiō, rapere','subitō et vī capere','snatch'],
reddo:['reddō, reddere','rūrsus dare','give back'],
rego:['regō, regere','dūcere, gubernāre','steer, rule'],
tollo:['tollō, tollere','sūrsum movēre','raise, lift'],
antequam:['antequam','ante quam (tempus)','before'],
priusquam:['priusquam','antequam','before'],
sive:['sīve … sīve','vel … vel','whether … or'],
quot2:['tot … quot','tam multī … quam multī','as many … as']
});
const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c15',{title:'Mēcum venī!',
sents:[
['Post|post| lūdum|ludus|acc Aulus|aulus|nom Gāiō|gaius|dat dīcit|dico|v3s : « Venī|venio|imp mēcum|ego|abl,pers ad|ad|adacc forum|forum|acc,adacc ! Ibi|ibi| multī|multus|adj,nompl puerī|puer|nompl lūdunt|ludo|v3p . »','After school Aulus says to Gaius: "Come with me to the forum! Many boys play there."'],
['Gāius|gaius|nom : « Tēcum|tu|abl,pers venīre|venio|inf nōn|non|conj possum|possum|poss,v1s , nisi|nisi| māter|mater|nom,decl3 mihi|ego|dat,pers permittit|permitto|v3s . »','Gaius: "I cannot come with you unless mother lets me."'],
['Iūlia|iulia|nom : « Sī|si| Claudia|claudia|nom nōbīscum|nos|abl,pers venit|venio|v3s , māter|mater|nom,decl3 tua|tuus|adj nōn|non|conj īrāta|iratus|adj est|sum|esse . »','Julia: "If Claudia comes with us, your mother is not angry."'],
['Claudia|claudia|nom : « Vōbīscum|vos|abl,pers veniō|venio|v1s , sed|sed|conj antequam|antequam| ad|ad|adacc forum|forum|acc,adacc īmus|eo|v1p , mātrem|mater|acc,decl3 rogō|rogo|v1s . »','Claudia: "I am coming with you, but before we go to the forum, I am asking mother."'],
['Puerī|puer|nompl et|et|conj puellae|puella|nompl domum|domus|acc currunt|curro|v3p ; antequam|antequam| intrant|intro|v3p , Ferōx|ferox|nom eōs|is|accpl,isea salūtat|saluto|v3s .','The boys and girls run home; before they go in, Ferox greets them.'],
['Claudia|claudia|nom : « Māter|mater|voc,decl3 , sī|si| permittis|permitto|v2s , cum|cum|prepabl Aulō|aulus|abl,prepabl et|et|conj Iūliā|iulia|abl,prepabl ad|ad|adacc forum|forum|acc,adacc īmus|eo|v1p . »','Claudia: "Mother, if you allow it, we are going to the forum with Aulus and Julia."'],
['Aurēlia|aurelia|nom : « Sī|si| Ferōcem|ferox|acc,decl3 vōbīscum|vos|abl,pers dūcitis|duco|v2p , īte|eo|impl ! Sed|sed|conj priusquam|priusquam| sōl|sol|nom,decl3 occidit|occido|v3s , redīte|redeo|impl ! »','Aurelia: "If you take Ferox with you, go! But come back before the sun sets!"'],
['Gāius|gaius|nom : « Ferōcem|ferox|acc,decl3 nōbīscum|nos|abl,pers dūcimus|duco|v1p ; sine|sine| eō|is|abl,isea nōn|non|conj īmus|eo|v1p ! »','Gaius: "We are taking Ferox with us; we are not going without him!"'],
['In|in|inabl forō|forum|inabl multī|multus|adj,nompl puerī|puer|nompl pilā|pila|abl,ablmeans lūdunt|ludo|v3p ; Aulus|aulus|nom clāmat|clamo|v3s : « Lūdite|ludo|impl nōbīscum|nos|abl,pers , sī|si| vultis|volo|v2p ! »','In the forum many boys are playing with a ball; Aulus shouts: "Play with us, if you want!"'],
['Gāius|gaius|nom pilam|pila|acc capit|capio|v3s , sed|sed|conj Ferōx|ferox|nom pilam|pila|acc ē|ex|prepabl manū|manus|abl,prepabl,decl4 eius|is|gen,isea rapit|rapio|v3s !','Gaius catches the ball, but Ferox snatches the ball out of his hand!'],
['Puerī|puer|nompl clāmant|clamo|v3p : « Nisi|nisi| canis|canis|nom,decl3 tuus|tuus|adj pilam|pila|acc reddit|reddo|v3s , tēcum|tu|abl,pers nōn|non|conj lūdimus|ludo|v1p ! »','The boys shout: "Unless your dog gives the ball back, we are not playing with you!"'],
['Gāius|gaius|nom : « Ferōx|ferox|voc , redde|reddo|imp pilam|pila|acc ! Sī|si| pilam|pila|acc reddis|reddo|v2s , tibi|tu|dat,pers pānem|panis|acc,decl3 dō|do|v1s . »','Gaius: "Ferox, give the ball back! If you give the ball back, I give you bread."'],
['Ferōx|ferox|nom pilam|pila|acc reddit|reddo|v3s , et|et|conj puerī|puer|nompl rīdent|rideo|v3p : « Canis|canis|nom,decl3 tuus|tuus|adj nōbīscum|nos|abl,pers lūdere|ludo|inf potest|possum|poss ! »','Ferox gives the ball back, and the boys laugh: "Your dog can play with us!"'],
['Antequam|antequam| sōl|sol|nom,decl3 occidit|occido|v3s , Gāius|gaius|nom et|et|conj Claudia|claudia|nom domum|domus|acc redeunt|redeo|v3p ; Ferōx|ferox|nom pilam|pila|acc sēcum|se|abl portat|porto|v3s !','Before the sun sets, Gaius and Claudia go back home; Ferox carries the ball with him!']],
comp:[
['Quid Aulus Gāiō dīcit?',['«Venī mēcum ad forum!»','«Venī mēcum ad lūdum!»','«Manē domī!»'],'g:pers'],
['Cūr Gāius nōn statim venit?',['Quia nōn venit, nisi māter permittit.','Quia fessus est et dormīre vult.','Quia Ferōx dormit et eum exspectat.'],'v:nisi'],
['Quid Claudia facit, antequam ad forum eunt?',['Mātrem rogat.','Pilam capit.','Ferōcem lavat.'],'v:antequam'],
['Quid Aurēlia dīcit?',['Redīte, priusquam sōl occidit!','Manēte domī, dum pater venit!','Nōlīte Ferōcem in viam dūcere!'],'v:priusquam'],
['Quid Ferōx domum sēcum portat?',['Pilam.','Pānem.','Tabulam.'],'v:se']],
form:[
['Venī ___ ad forum!',['mēcum','mē','mihi'],'g:pers','Come with me to the forum!'],
['___ māter permittit, venīre nōn possum.',['Nisi','Sī','Antequam'],'v:nisi','Unless mother allows it, I cannot come.'],
['Claudia ___ venit.',['vōbīscum','vōs','vōbīs'],'g:pers','Claudia comes with you.'],
['___ sōl occidit, domum redeunt.',['Antequam','Nisi','Quia'],'v:antequam','Before the sun sets, they go back home.'],
['Sī pilam ___, tibi pānem dō.',['reddis','reddit','reddō'],'g:v2s','If you give the ball back, I give you bread.']],
prod:[
['Quis cum Gāiō ad forum it?',[['claudia'],['marcus'],['ferox']],'Claudia, Aulus, Iūlia et Ferōx cum Gāiō eunt.','g:prepabl','Who goes to the forum with Gaius?'],
['Quandō līberī redīre dēbent?',[['antequam','sol'],['priusquam','sol']],'Antequam sōl occidit.','v:antequam','When must the children come back?']]});

P('c16',{title:'Sīve ventus flat sīve nōn',
sents:[
['Titus|titus|nom cotīdiē|cotidie| in|in|inabl mare|mare|acc,neut3 nāvigat|navigo|v3s , sīve|sive| sōl|sol|nom,decl3 lūcet|luceo|v3s sīve|sive| imber|imber|nom,decl3 ē|ex|prepabl caelō|caelum|abl,prepabl cadit|cado|v3s .','Every day Titus sails out to sea, whether the sun is shining or rain is falling from the sky.'],
['Hodiē|hodie| Gāius|gaius|nom patrem|pater|acc,decl3 sequitur|sequor|dep ; dum|dum| pater|pater|nom,decl3 rēte|rete|acc,neut3 parat|paro|v3s , fīlius|filius|nom caelum|caelum|acc intuētur|intueor|dep .','Today Gaius follows his father; while his father prepares the net, the son gazes at the sky.'],
['Gāius|gaius|nom : « Pater|pater|voc,decl3 , nūbēs|nubes|nompl,decl3 nigrae|niger|adj,nompl sunt|sum|esse ; nōnne|nonne| tempestās|tempestas|nom,decl3 fit|fio|v3s ? » Titus|titus|nom : « Sīve|sive| tempestās|tempestas|nom,decl3 fit|fio|v3s sīve|sive| nōn|non|conj , piscēs|piscis|accpl,decl3 capere|capio|inf cōnāmur|conor|dep,v1p . »','Gaius: "Father, the clouds are black; isn\'t a storm coming on?" Titus: "Whether a storm comes or not, we try to catch fish."'],
['Ventō|ventus|abl,ablabs flante|flo|abl,ablabs,ptcpres , nāvis|navis|nom,decl3 ā|ab|prepabl lītore|litus|abl,prepabl,neut3 prōcēdit|procedo|v3s ; Titus|titus|nom , ipse|ipse|nom gubernātor|gubernator|nom,decl3 , nāvem|navis|acc,decl3 regit|rego|v3s .','With the wind blowing, the boat moves away from the shore; Titus himself, as helmsman, steers the boat.'],
['Dum|dum| Titus|titus|nom rēte|rete|acc,neut3 iacit|iacio|v3s , Gāius|gaius|nom loquitur|loquor|dep : « Quid|quis| fit|fio|v3s , sī|si| piscēs|piscis|nompl,decl3 nōn|non|conj veniunt|venio|v3p ? »','While Titus casts the net, Gaius speaks: "What happens if the fish don\'t come?"'],
['Titus|titus|nom rīdet|rideo|v3s : « Piscātōrēs|piscator|nompl,decl3 patientēs|patiens|adj,nompl,decl3 fīunt|fio|v3p : exspectāmus|exspecto|v1p , dum|dum| piscēs|piscis|nompl,decl3 veniunt|venio|v3p . »','Titus laughs: "Fishermen become patient: we wait until the fish come."'],
['Mox|mox| rēte|rete|nom,neut3 piscibus|piscis|abl,ablpl,ablmeans,decl3 plēnum|plenus|adj fit|fio|v3s ; Gāius|gaius|nom laetātur|laetor|dep .','Soon the net becomes full of fish; Gaius is glad.'],
['Subitō|subito| Gāius|gaius|nom nāvem|navis|acc,decl3 aliam|alius|adj,acc cōnspicātur|conspicor|dep : in|in|inabl eā|is|inabl,isea est|sum|esse Rūfus|rufus|nom , quī|qui|nom,rel manum|manus|acc,decl4 tollit|tollo|v3s .','Suddenly Gaius catches sight of another boat: in it is Rufus, who raises his hand.'],
['Rūfus|rufus|nom clāmat|clamo|v3s : « Ventus|ventus|nom crēscit|cresco|v3s ! Sīve|sive| piscēs|piscis|accpl,decl3 habētis|habeo|v2p sīve|sive| nōn|non|conj , ad|ad|adacc portum|portus|acc,adacc,decl4 redīte|redeo|impl ! »','Rufus shouts: "The wind is rising! Whether you have fish or not, go back to the harbour!"'],
['Titus|titus|nom nōn|non|conj verētur|vereor|dep , sed|sed|conj prūdēns|prudens|adj,decl3 est|sum|esse : vēlō|velum|abl,ablmeans ventum|ventus|acc capit|capio|v3s et|et|conj portum|portus|acc,decl4 petit|peto|v3s .','Titus is not afraid, but he is sensible: he catches the wind with the sail and makes for the harbour.'],
['Nāve|navis|abl,ablabs,decl3 in|in|inabl portum|portus|acc,decl4 intrante|intro|abl,ablabs,ptcpres , Aurēlia|aurelia|nom in|in|inabl lītore|litus|inabl,neut3 stat|sto|v3s et|et|conj fīlium|filius|acc amplectitur|amplector|dep .','As the boat enters the harbour, Aurelia stands on the shore and embraces her son.'],
['Gāius|gaius|nom : « Hodiē|hodie| nōn|non|conj vereor|vereor|dep,v1s ! Nauta|nauta|nom fīō|fio|v1s ! » Aurēlia|aurelia|nom rīdet|rideo|v3s : « Sīve|sive| nauta|nauta|nom fīs|fio|v2s sīve|sive| piscātor|piscator|nom,decl3 , fīlius|filius|nom meus|meus|adj es|sum|esse ! »','Gaius: "Today I\'m not afraid! I\'m becoming a sailor!" Aurelia laughs: "Whether you become a sailor or a fisherman, you are my son!"']],
comp:[
['Quandō Titus nāvigat?',['Cotīdiē, sīve sōl lūcet sīve imber cadit.','Sōlum sī sōl lūcet et mare tranquillum est.','Numquam hieme, sed saepe aestāte.'],'v:sive'],
['Quid Gāius facit, dum pater rēte parat?',['Caelum intuētur.','Piscēs numerat.','Dormit.'],'v:dum g:dep'],
['Quid piscātōrēs fīunt?',['Patientēs.','Īrātī.','Fessī.'],'v:fio'],
['Quid Rūfus clāmat?',['Ad portum redīte!','Piscēs capite!','Ventus cessat!'],'g:impl'],
['Quid facit Aurēlia, nāve in portum intrante?',['Fīlium amplectitur.','Rēte in mare iacit.','In casā dormit.'],'g:ablabs g:dep']],
form:[
['___ sōl lūcet sīve imber cadit, Titus nāvigat.',['Sīve','Sī','Dum'],'v:sive','Whether the sun shines or rain falls, Titus sails.'],
['Gāius caelum ___.',['intuētur','intuet','intuentur'],'g:dep','Gaius gazes at the sky.'],
['Mox rēte piscibus plēnum ___.',['fit','fīunt','facit'],'v:fio','Soon the net becomes full of fish.'],
['Ventō ___, nāvis prōcēdit.',['flante','flāns','flantem'],'g:ablabs g:ptcpres','With the wind blowing, the boat moves forward.'],
['Exspectāmus, ___ piscēs veniunt.',['dum','sīve','nisi'],'v:dum','We wait until the fish come.']],
prod:[
['Quid fit, sī piscēs nōn veniunt?',[['exspectamus'],['patientes']],'Piscātōrēs exspectant, dum piscēs veniunt.','v:dum','What happens if the fish don\'t come?'],
['Quis Gāium amplectitur?',[['aurelia'],['mater']],'Aurēlia fīlium amplectitur.','g:dep','Who embraces Gaius?']]});

P('c17',{title:'Tot tabulae quot discipulī',
sents:[
['In|in|inabl lūdō|ludus|inabl sunt|sum|esse tot|tot| tabulae|tabula|nompl quot|quot2| discipulī|discipulus|nompl : quisque|quisque|nom discipulus|discipulus|nom suam|suus|adj,acc,suus tabulam|tabula|acc habet|habeo|v3s .','In the school there are as many tablets as pupils: each pupil has his own tablet.'],
['Magister|magister|nom : « Hodiē|hodie| ā|ab|agent mē|ego|abl,agent,pers interrogāminī|interrogo|pass12 , discipulī|discipulus|voc ; quisque|quisque|nom bene|bene| respondēre|respondeo|inf dēbet|debeo|v3s . »','The teacher: "Today you are being questioned by me, pupils; each one must answer well."'],
['« Gāī|gaius|voc , quot|quot| sunt|sum|esse ducentī|ducenti|num et|et|conj trecentī|trecenti|num ? » Gāius|gaius|nom : « Quīngentī|quingenti|num sunt|sum|esse . » « Rēctē|recte| ! Laudāris|laudo|pass12 , Gāī|gaius|voc . »','"Gaius, how many are two hundred and three hundred?" Gaius: "They are five hundred." "Right! You are praised, Gaius."'],
['Aulus|aulus|nom , quamquam|quamquam| piger|piger|adj est|sum|esse , hodiē|hodie| quoque|quoque| laudārī|laudo|inf,pass vult|volo|v3s .','Aulus, although he is lazy, also wants to be praised today.'],
['« Magister|magister|voc , cūr|cur| ego|ego|nom,pers numquam|numquam| interrogor|interrogo|pass12 ? Ego|ego|nom,pers quoque|quoque| numerāre|numero|inf possum|possum|poss,v1s ! »','"Teacher, why am I never questioned? I can count too!"'],
['« Bene|bene| ! Aule|aulus|voc , quot|quot| sunt|sum|esse quīngentī|quingenti|num et|et|conj quīngentī|quingenti|num ? » Aulus|aulus|nom : « Mīlle|mille|num ! »','"Good! Aulus, how many are five hundred and five hundred?" Aulus: "A thousand!"'],
['Magister|magister|nom gaudet|gaudeo|v3s : « Quamquam|quamquam| saepe|saepe| reprehenderis|reprehendo|pass12 , hodiē|hodie| laudāris|laudo|pass12 ! »','The teacher is pleased: "Although you are often scolded, today you are praised!"'],
['Tum|tum| magister|magister|nom cuique|quisque|dat discipulō|discipulus|dat numerum|numerus|acc dat|do|v3s : tot|tot| numerī|numerus|nompl sunt|sum|esse quot|quot2| discipulī|discipulus|nompl .','Then the teacher gives each pupil a number: there are as many numbers as pupils.'],
['« Quisque|quisque|nom numerum|numerus|acc suum|suus|adj,acc,suus in|in|inabl tabulā|tabula|inabl scrībit|scribo|v3s et|et|conj magistrō|magister|dat ostendit|ostendo|v3s . »','"Each writes his number on his tablet and shows it to the teacher."'],
['Claudia|claudia|nom scrībit|scribo|v3s ‹ M › , Iūlia|iulia|nom ‹ D › , Gāius|gaius|nom ‹ C › ; Aulus|aulus|nom nihil|nihil| scrībit|scribo|v3s , quamquam|quamquam| tabulam|tabula|acc habet|habeo|v3s .','Claudia writes "M", Julia "D", Gaius "C"; Aulus writes nothing, although he has a tablet.'],
['« Cūr|cur| nihil|nihil| scrībis|scribo|v2s , Aule|aulus|voc ? » « Quia|quia| numerus|numerus|nom meus|meus|adj ‹ nihil|nihil| › est|sum|esse ! »','"Why are you writing nothing, Aulus?" "Because my number is \'nothing\'!"'],
['Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p ; magister|magister|nom quoque|quoque| rīdet|rideo|v3s : « Tot|tot| rīsūs|risus|nompl,decl4 audiuntur|audio|pass3 quot|quot2| discipulī|discipulus|nompl adsunt|adsum|v3p ! »','Everyone laughs; the teacher laughs too: "As many laughs are heard as there are pupils present!"'],
['Post|post| lūdum|ludus|acc discipulī|discipulus|nompl clāmant|clamo|v3p : « Hodiē|hodie| omnēs|omnis|adj,nompl,decl3 laudāmur|laudo|pass12 , etiam|etiam| Aulus|aulus|nom ! »','After school the pupils shout: "Today we are all praised, even Aulus!"']],
comp:[
['Quot tabulae in lūdō sunt?',['Tot quot discipulī.','Plūrēs quam discipulī.','Paucae: Aulus nūllam habet.'],'v:quot2'],
['Quid quisque discipulus habet?',['Suam tabulam.','Suum librum.','Nihil.'],'v:quisque'],
['Cūr Gāius laudātur?',['Quia rēctē respondet.','Quia piger est.','Quia nihil scrībit.'],'g:pass12'],
['Quid Aulus vult, quamquam piger est?',['Laudārī.','Dormīre.','Domum īre.'],'v:quamquam'],
['Quid Aulus in tabulā scrībit?',['Nihil.','M.','Mīlle.'],'g:acc']],
form:[
['Hodiē ā mē ___, discipulī.',['interrogāminī','interrogātis','interrogantur'],'g:pass12','Today you are being questioned by me, pupils.'],
['Rēctē! ___, Gāī.',['Laudāris','Laudās','Laudātur'],'g:pass12','Right! You are praised, Gaius.'],
['Magister ___ discipulō numerum dat.',['cuique','quisque','quemque'],'v:quisque g:dat','The teacher gives each pupil a number.'],
['Tot numerī sunt ___ discipulī.',['quot','quam','quod'],'v:quot2','There are as many numbers as pupils.'],
['___ piger est, Aulus laudārī vult.',['Quamquam','Quia','Sī'],'v:quamquam','Although he is lazy, Aulus wants to be praised.']],
prod:[
['Quot sunt quīngentī et quīngentī?',[['mille']],'Quīngentī et quīngentī sunt mīlle.','g:numbig','How many are 500 and 500?'],
['Quid discipulī clāmant?',[['laudamur']],'Hodiē omnēs laudāmur!','g:pass12','What do the pupils shout?']]});
})();
