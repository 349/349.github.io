/* Latina Viva: chapter XX (Rūs), written at the fuller length. Original text. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG20a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="In the atrium Titus points to a painted map of the coast and the hills; the children listen excitedly; a calendar tablet on the wall shows the next month">${sky('l20a','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="60" y="50" width="330" height="170" fill="#e8dcc0" stroke="#8c5a36" stroke-width="6"/>
<path d="M70 200 q60 -30 120 -10 t190 -20" stroke="#3f7fa8" stroke-width="6" fill="none"/><path d="M200 150 l40 -60 l40 60z M260 150 l30 -40 l30 40z" fill="#7d8c5a"/><circle cx="120" cy="185" r="7" fill="#b3261e"/><rect x="270" y="120" width="18" height="14" fill="#b3261e"/><path d="M127 182 q70 -40 145 -55" stroke="#b3261e" stroke-dasharray="6 5" stroke-width="3" fill="none"/>
${fig(470,100,.95,'#8a6a4a','#c98f68','#2b2018')}<path d="M455 150 L392 130" stroke="#c98f68" stroke-width="7"/>${fig(580,160,.64,'#7d8c5a','#e0b48e','#3b2a20')}${fig(650,160,.62,'#c0392b','#e0b48e','#3b2a20')}${fig(720,175,.55,'#5a6a7a','#e0b48e','#3b2a20')}</svg>`;
const SVG20b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A farm in the hills: a small farmhouse, a field of grain, apple trees, sheep and a cow by a stream; a farmer with a hoe">${sky('l20b','#a9d3ef','#eef7fb')}<path d="M0 220 q200 -70 400 -20 t400 -30 v170 h-800z" fill="#8fb35a"/><path d="M0 260 q200 -30 800 10 v70 h-800z" fill="#7aa04a"/>
<rect x="520" y="150" width="140" height="80" fill="#e2c9a0"/><path d="M510 152 l80 -50 l80 50z" fill="#b3261e"/><rect x="575" y="190" width="28" height="40" fill="#6e4127"/>
${[80,120,160,200].map(x=>`<path d="M${x} 250 v-40" stroke="#d9b44a" stroke-width="6"/>`).join('')}${[300,360].map(x=>`<rect x="${x-4}" y="190" width="8" height="40" fill="#6e4127"/><circle cx="${x}" cy="180" r="26" fill="#4f7d32"/><circle cx="${x-8}" cy="178" r="5" fill="#d23b2a"/><circle cx="${x+10}" cy="186" r="5" fill="#d23b2a"/>`).join('')}
<ellipse cx="430" cy="285" rx="28" ry="16" fill="#f4f1e8"/><ellipse cx="470" cy="292" rx="24" ry="14" fill="#f4f1e8"/><rect x="690" y="262" width="70" height="34" rx="12" fill="#a06a3a"/><path d="M0 310 q300 -20 800 0" stroke="#3f7fa8" stroke-width="10" fill="none"/>${fig(250,160,.7,'#7a6a4a','#c98f68','#e8e8e8')}</svg>`;
const SVG20c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Marcus sits on the floor with his arms crossed, refusing; Aurelia bends towards him; Claudia packs a bag; Ferox wags his tail">${sky('l20c','#f3dcc4','#fbefe2')}<rect y="250" width="800" height="90" fill="#b98a62"/>
${fig(300,190,.55,'#5a6a7a','#e0b48e','#3b2a20')}<path d="M280 228 h40" stroke="#e0b48e" stroke-width="7"/>${fig(400,100,.9,'#8e5a9a','#e0b48e','#3b2a20')}<path d="M395 150 L330 185" stroke="#e0b48e" stroke-width="7"/>${fig(600,130,.7,'#c0392b','#e0b48e','#3b2a20')}<rect x="630" y="220" width="60" height="40" rx="6" fill="#a06a3a"/>${dog(160,300,.65)}</svg>`;
const SVG20d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Early morning: the family sets out in a mule cart on a road towards the hills; the sun rises; Ferox runs beside the cart">${sky('l20d','#f6c98a','#fdf0d8')}<circle cx="680" cy="120" r="40" fill="#f6d36a"/><path d="M0 230 q300 -60 800 -30 v140 h-800z" fill="#9ab86a"/><path d="M300 340 l120 -120 h40 l60 120z" fill="#c9a97a"/>
<rect x="330" y="230" width="140" height="40" fill="#8c5a36"/><circle cx="360" cy="280" r="18" fill="none" stroke="#4a2f1c" stroke-width="6"/><circle cx="440" cy="280" r="18" fill="none" stroke="#4a2f1c" stroke-width="6"/><rect x="480" y="226" width="70" height="34" rx="10" fill="#8a7a6a"/><path d="M548 230 l16 -18" stroke="#8a7a6a" stroke-width="8"/>
${fig(370,160,.5,'#8a6a4a','#c98f68','#2b2018')}${fig(410,165,.45,'#8e5a9a','#e0b48e','#3b2a20')}${fig(445,170,.4,'#c0392b','#e0b48e','#3b2a20')}${dog(250,320,.55)}</svg>`;

Object.assign(M.gr,{
fut:['Future tense','Will do: vocābō, vidēbis; dūcam, audiēs; erō. Passive: vocābor, dūcētur.',2],
volo:['volō, nōlō, mālō','I want, I do not want, I prefer: volō vīs vult, nōlō nōn vīs nōn vult, mālō māvīs māvult.',2],
noli:['nōlī / nōlīte + infīnītīvō','Do not…!: nōlī flēre! nōlīte clāmāre!',2],
rus:['rūs, rūrī, rūre','to the country, in the country, from the country: no preposition.',2],
nequidem:['nē … quidem','not even: nē Ferōx quidem.',2]});
M.ln=Object.assign(M.ln||{},{fut:'Tempus futūrum',volo:'volō, nōlō, mālō',noli:'nōlī, nōlīte + īnfīnītīvō',rus:'rūs, rūrī, rūre',nequidem:'nē … quidem'});

Object.assign(M.lex,{
cauda:['cauda, -ae f.','pars postrēma canis','tail'],
colo:['colere','agrum arāre et cūrāre','to farm, cultivate'],
fortasse:['fortasse','nōn certē','perhaps'],
proficiscor:['proficīscī','iter incipere','to set out'],
adiuvo:['adiuvāre','auxilium dare','to help'],
ambo:['ambō, -ae, -ō','duo simul','both'],
animal:['animal, -ālis n.','bēstia quae vīvit et movētur','animal'],
ardeo:['ārdēre','flammās habēre; calidissimus esse','to burn, blaze'],
ardens:['ārdēns, -entis','quī ārdet','burning, hot'],
fumus:['fūmus, -ī m.','quod ex igne surgit','smoke'],
labor:['labor, -ōris m.','opus dūrum','work, toil'],
meto:['metere','frūmentum falce secāre','to reap'],
mulgeo:['mulgēre','lac ex bove aut ove dūcere','to milk'],
pendeo:['pendēre','ab aliquā rē suprā terram tenērī','to hang'],
placidus:['placidus, -a, -um','quiētus, nōn ferōx','calm, gentle'],
recens:['recēns, -entis','novus','fresh'],
saluber:['salūber, -bris, -bre','quī salūtem dat','healthy'],
turba:['turba, -ae f.','multī hominēs ūnā','crowd'],
curo:['cūrāre','cūram habēre dē aliquō','to look after'],
deicio:['dēicere','dēorsum iacere','to throw down'],
ne2:['nē … quidem','nē etiam','not even'],
una:['ūnā','simul, cum aliīs','together'],
caseus:['cāseus, -ī m.','cibus ex lacte factus','cheese'],
pervenio:['pervenīre','ad locum venīre','to arrive, reach'],
rus:['rūs, rūris n.','agrī et vīllae procul ab urbe','the country(side)'],
cras:['crās','diē quī post hodiē venit','tomorrow'],
nolo:['nōlle','nōn velle','to be unwilling, not want'],
malo:['mālle','magis velle','to prefer'],
ager:['ager, agrī m.','terra ubi frūmentum crēscit','field'],
agricola:['agricola, -ae m.','quī agrum colit','farmer'],
frumentum:['frūmentum, -ī n.','ex eō pānis fit','grain'],
bos:['bōs, bovis m./f.','animal magnum quod lac dat et arātrum trahit','ox, cow'],
lac:['lac, lactis n.','pōtiō alba quam ovēs et bovēs dant','milk'],
pomum:['pōmum, -ī n.','frūctus arboris, ut mālum','fruit, apple'],
gallina:['gallīna, -ae f.','avis quae ōva parit','hen'],
ovum:['ōvum, -ī n.','ex eō pullus nāscitur','egg'],
colligo:['colligere','in ūnum locum legere','to gather'],
flumen:['flūmen, -inis n.','fluvius','river, stream'],
ripa:['rīpa, -ae f.','terra ad flūmen','river bank'],
spero:['spērāre','putāre rem bonam ventūram esse','to hope'],
promitto:['prōmittere','dīcere sē aliquid factūrum esse','to promise'],
proximus:['proximus, -a, -um','quī prope est; quī post hunc venit','nearest, next'],
quidem:['quidem','certē; nē … quidem: nē … etiam','indeed; not even'],
fleo:['flēre','lacrimās fundere','to weep'],
raeda:['raeda, -ae f.','plaustrum quō hominēs vehuntur','carriage, cart'],
mulus:['mūlus, -ī m.','animal quod onera portat, ut asinus','mule'],
iter:['iter, itineris n.','via quam facimus','journey'],
otium:['ōtium, -ī n.','tempus sine labōre','leisure'],
laboro:['labōrāre','opus facere','to work'],
lavo:['lavāre','aquā pūrum facere','to wash'],
nato:['natāre','in aquā movērī sine nāve','to swim'],
rusticus:['rūsticus, -a, -um','quī rūrī est','country, rural'],
ignotus:['ignōtus, -a, -um','quem nōn nōvimus','unknown'],
mane:['māne','prīmā hōrā diēī','early in the morning']});

M.ch.push({id:'c20',title:'Rūs',svg:SVG20a,sents:[['Rūs|rus|nom,rus .','The countryside.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c20:{parts:[{title:'Rūs ībimus',svg:SVG20a,
sents:[
['Vesperī|vesperi| Titus|titus|nom līberōs|liberi|accpl in|in|adacc ātrium|atrium|acc,adacc vocat|voco|v3s , quod|quod| eīs|is|dat,isea rem|res|acc,decl5 novam|novus|adj,acc nārrāre|narro|inf vult|volo|v3s,volo .','In the evening Titus calls the children into the atrium, because he wants to tell them some news.'],
['« Mēnse|mensis|abl,time,decl3 proximō|proximus|adj,abl nōn|non|conj Ostiae|ostia|loc,town erimus|sum|esse,fut,v1p , » inquit|inquit|v3s , « nam|nam| rūs|rus|acc,rus ad|ad|adacc avum|avus|acc,adacc vestrum|vester|adj,acc ībimus|eo|v1p,fut . »','"Next month we will not be at Ostia," he says, "for we will go to the country, to your grandfather."'],
['« Avus|avus|nom enim|enim| vīllam|villa|acc parvam|parvus|adj,acc in|in|inabl collibus|collis|ablpl,inabl,decl3 habet|habeo|v3s , ubi|ubi| agricola|agricola|nom eius|is|gen,isea agrōs|ager|accpl colit|colo|v3s , et|et|conj ibi|ibi| tōtum|totus|adj,acc mēnsem|mensis|acc,time,decl3 manēbimus|maneo|v1p,fut . »','"For Grandfather has a small farmhouse in the hills, where his farmer works the fields, and we will stay there for the whole month."'],
['Claudia|claudia|nom gaudet|gaudeo|v3s : « Ego|ego|nom,pers cotīdiē|cotidie| flōrēs|flos|accpl,decl3 in|in|inabl agrīs|ager|ablpl,inabl carpam|carpo|v1s,fut et|et|conj avō|avus|dat flōrēs|flos|accpl,decl3 dabō|do|v1s,fut ! »','Claudia is delighted: "Every day I will pick flowers in the fields and give flowers to Grandfather!"'],
['Gāius|gaius|nom : « Et|et|conj ego|ego|nom,pers in|in|inabl flūmine|flumen|inabl,decl3,neut3 natābō|nato|v1s,fut et|et|conj piscēs|piscis|accpl,decl3 manibus|manus|ablpl,ablmeans,decl4 capiam|capio|v1s,fut , ut|ut| pater|pater|nom,decl3 ōlim|olim| capiēbat|capio|v3s,impf . »','Gaius: "And I will swim in the river and catch fish with my hands, as Father once used to."'],
['Titus|titus|nom rīdet|rideo|v3s : « Piscēs|piscis|accpl,decl3 fortasse|fortasse| capiēs|capio|v2s,fut , Gāī|gaius|voc , sed|sed|conj nōn|non|conj manibus|manus|ablpl,ablmeans,decl4 ; rēte|rete|acc,neut3 tibi|tu|dat,pers dabō|do|v1s,fut . »','Titus laughs: "Perhaps you will catch fish, Gaius, but not with your hands; I will give you a net."'],
['« Quandō|quando| proficīscēmur|proficiscor|dep,fut,v1p , pater|pater|voc,decl3 ? » interrogat|interrogo|v3s Claudia|claudia|nom ; « et|et|conj quōmodo|quomodo| iter|iter|acc,neut3 faciēmus|facio|v1p,fut ? »','"When will we set out, father?" asks Claudia; "and how will we make the journey?"'],
['« Kalendīs|kalendae|abl,time Iūniīs|iunius|adj,abl,ablpl māne|mane| proficīscēmur|proficiscor|dep,fut,v1p , et|et|conj raedā|raeda|abl,ablmeans vehēmur|veho|pass12,fut,v1p ; mūlus|mulus|nom raedam|raeda|acc trahet|traho|v3s . »','"We will set out early on the first of June, and we will be carried in a cart; a mule will pull the cart."'],
['« Iter|iter|nom,neut3 longum|longus|adj erit|sum|esse,fut , nam|nam| vīlla|villa|nom avī|avus|gen trīgintā|triginta|num mīlia|milia|accpl passuum|passus|gen,decl4 ab|ab|prepabl urbe|urbs|abl,prepabl,decl3 abest|absum|v3s ; vesperī|vesperi| tamen|tamen| ibi|ibi| erimus|sum|esse,fut,v1p . »','"The journey will be long, for Grandfather\'s farm is thirty miles from the town; yet by evening we will be there."'],
['Gāius|gaius|nom : « Eritne|sum|esse,fut,ne Ferōx|ferox|nom quoque|quoque| nōbīscum|nos|abl,pers ? Nōn|non|conj enim|enim| sine|sine|prepabl eō|is|abl,isea,prepabl ībō|eo|v1s,fut ! »','Gaius: "Will Ferox be with us too? For I will not go without him!"'],
['« Erit|sum|esse,fut , » respondet|respondeo|v3s pater|pater|nom,decl3 , « sed|sed|conj in|in|inabl raedā|raeda|inabl nōn|non|conj sedēbit|sedeo|v3s,fut ; post|post| raedam|raeda|acc currēbit|curro|v3s,fut , ut|ut| canis|canis|nom,decl3 bonus|bonus|adj . »','"He will," answers Father, "but he will not sit in the cart; he will run behind the cart, like a good dog."'],
['Ferōx|ferox|nom , quī|qui|nom,rel nōmen|nomen|acc,neut3 suum|suus|adj,acc,suus audit|audio|v3s , caudam|cauda|acc movet|moveo|v3s et|et|conj laetus|laetus|adj lātrat|latro|v3s .','Ferox, who hears his name, wags his tail and barks happily.']],
comp:[
['Quō familia mēnse proximō ībit?',['Rūs, ad avum.','Rōmam.','In Graeciam.'],'g:rus g:fut'],
['Quid avus in collibus habet?',['Vīllam parvam.','Nāvem magnam.','Tabernam.'],'v:villa'],
['Quid Claudia cotīdiē faciet?',['Flōrēs carpet et avō dabit.','In flūmine natābit cum Gāiō.','Piscēs rētī capiet et edet.'],'g:fut'],
['Quōmodo Gāius piscēs capiet?',['Rētī, nōn manibus.','Manibus, ut pater.','Virgā et hāmō.'],'g:fut g:ablmeans'],
['Quandō familia proficīscētur?',['Kalendīs Iūniīs māne.','Īdibus Iūniīs vesperī.','Crās.'],'g:dies g:fut'],
['Ubi Ferōx erit, dum familia iter facit?',['Post raedam curret.','In raedā sedēbit.','Domī manēbit.'],'g:fut']],
form:[
['Mēnse proximō nōn Ostiae ___.',['erimus','erāmus','sumus'],'g:fut','Next month we will not be at Ostia.'],
['Rūs ad avum ___.',['ībimus','ībāmus','īmus'],'g:fut','We will go to the country, to Grandfather.'],
['Ego flōrēs avō ___.',['dabō','dabam','dabit'],'g:fut','I will give flowers to Grandfather.'],
['Ego piscēs manibus ___.',['capiam','capiō','capiēbam'],'g:fut','I will catch fish with my hands.'],
['Mūlus raedam ___.',['trahet','trahit','trahēbat'],'g:fut','A mule will pull the cart.']],
prod:[
['Quō familia ībit?',[['rus']],'Familia rūs ībit.','g:rus','Where will the family go?'],
['Quid Titus Gāiō dabit?',[['rete']],'Titus Gāiō rēte dabit.','g:fut g:dat','What will Titus give Gaius?'],
['Quis raedam trahet?',[['mulus']],'Mūlus raedam trahet.','g:fut','Who will pull the cart?']]},

{title:'Quid rūrī faciēmus?',svg:SVG20b,
sents:[
['Posteā|postea| avus|avus|nom līberīs|liberi|dat dē|de|prepabl vītā|vita|abl,prepabl rūsticā|rusticus|adj,abl nārrat|narro|v3s : « Rūrī|rus|loc,rus nōn|non|conj sōlum|solum| lūdētis|ludo|v2p,fut , sed|sed|conj etiam|etiam| labōrābitis|laboro|v2p,fut . »','Afterwards Grandfather tells the children about country life: "In the country you will not only play, but also work."'],
['« Prīmā|primus|adj,ordn,abl hōrā|hora|abl,time cum|cum|prepabl agricolā|agricola|abl,prepabl surgētis|surgo|v2p,fut ; tū|tu|nom,pers , Claudia|claudia|voc , ōva|ovum|accpl gallīnārum|gallina|gen colligēs|colligo|v2s,fut , et|et|conj tū|tu|nom,pers , Gāī|gaius|voc , bovem|bos|acc,decl3 ad|ad|adacc flūmen|flumen|acc,adacc,neut3 dūcēs|duco|v2s,fut . »','"At the first hour you will get up with the farmer; you, Claudia, will gather the hens\' eggs, and you, Gaius, will lead the cow to the river."'],
['« Bōs|bos|nom,decl3 ibi|ibi| aquam|aqua|acc bibet|bibo|v3s,fut , et|et|conj vesperī|vesperi| ā|ab|agent Claudiā|claudia|abl,agent mulgēbitur|mulgeo|pass3,fut ; ita|ita| lac|lac|acc,neut3 recēns|recens|adj,acc,decl3 cotīdiē|cotidie| habēbimus|habeo|v1p,fut . »','"The cow will drink water there, and in the evening it will be milked by Claudia; so we will have fresh milk every day."'],
['Claudia|claudia|nom : « Ego|ego|nom,pers bovem|bos|acc,decl3 mulgēbō|mulgeo|v1s,fut ? Sed|sed|conj bōs|bos|nom,decl3 animal|animal|nom,neut3 magnum|magnus|adj est|sum|esse ; nōnne|nonne| ā|ab|agent bove|bos|abl,agent,decl3 pulsābor|pulso|pass12,fut ? »','Claudia: "I will milk the cow? But a cow is a big animal; won\'t I be kicked by the cow?"'],
['Avus|avus|nom : « Nōn|non|conj pulsāberis|pulso|pass12,fut , sī|si| lentē|lente|adv et|et|conj dīligenter|diligenter|adv labōrābis|laboro|v2s,fut ; bōs|bos|nom,decl3 mea|meus|adj placida|placidus|adj est|sum|esse et|et|conj puellās|puella|accpl amat|amo|v3s . »','Grandfather: "You will not be kicked, if you work slowly and carefully; my cow is calm and loves girls."'],
['« Merīdiē|meridies|abl,time,decl5 , ubi|ubi| sōl|sol|nom,decl3 ārdēbit|ardeo|v3s,fut , sub|sub|prepabl arboribus|arbor|ablpl,prepabl,decl3 dormiēmus|dormio|v1p,fut , et|et|conj pōma|pomum|accpl quae|qui|accpl,rel in|in|inabl arboribus|arbor|ablpl,inabl,decl3 pendent|pendeo|v3p edēmus|edo|v1p,fut . »','"At midday, when the sun is blazing, we will sleep under the trees and eat the apples that hang on the trees."'],
['« Post|post| merīdiem|meridies|acc,decl5 frūmentum|frumentum|nom in|in|inabl agrō|ager|inabl metētur|meto|pass3,fut , et|et|conj vōs|vos|nom,pers agricolam|agricola|acc adiuvābitis|adiuvo|v2p,fut . Omnēs|omnis|adj,nompl,decl3 labōrābimus|laboro|v1p,fut ! »','"After midday the grain will be cut in the field, and you will help the farmer. Everyone will work!"'],
['Gāius|gaius|nom : « Et|et|conj quandō|quando| in|in|inabl flūmine|flumen|inabl,decl3,neut3 natābimus|nato|v1p,fut ? » Avus|avus|nom : « Vesperī|vesperi| , post|post| labōrem|labor|acc,decl3 ; tum|tum| omnēs|omnis|adj,nompl,decl3 in|in|inabl flūmine|flumen|inabl,decl3,neut3 natābimus|nato|v1p,fut . »','Gaius: "And when will we swim in the river?" Grandfather: "In the evening, after work; then we will all swim in the river."'],
['« Rūrī|rus|loc,rus vīta|vita|nom dūrior|durus|adj,comp erit|sum|esse,fut quam|quam2| Ostiae|ostia|loc,town , sed|sed|conj multō|multus|abl,abldeg salūbrior|saluber|adj,comp,decl3 : nūllus|nullus|adj fūmus|fumus|nom , nūllus|nullus|adj clāmor|clamor|nom,decl3 , nūlla|nullus|adj turba|turba|nom . »','"Life in the country will be harder than at Ostia, but much healthier: no smoke, no noise, no crowd."'],
['Claudia|claudia|nom : « Ego|ego|nom,pers quidem|quidem| labōrāre|laboro|inf volō|volo|v1s,volo , sed|sed|conj Gāius|gaius|nom piger|piger|adj est|sum|esse ; ille|ille|nom,hic sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 dormiet|dormio|v3s,fut , dum|dum| nōs|nos|nom,pers labōrābimus|laboro|v1p,fut ! »','Claudia: "I indeed want to work, but Gaius is lazy; he will sleep under a tree while we work!"'],
['Gāius|gaius|nom : « Nōn|non|conj dormiam|dormio|v1s,fut ! Ego|ego|nom,pers plūs|multus|comp,compirr labōrābō|laboro|v1s,fut quam|quam2| tū|tu|nom,pers , et|et|conj avus|avus|nom mē|ego|acc,pers laudābit|laudo|v3s,fut . »','Gaius: "I will not sleep! I will work more than you, and Grandfather will praise me."'],
['Avus|avus|nom rīdet|rideo|v3s : « Ambō|ambo|nom laudābiminī|laudo|pass12,fut,v2p , sī|si| bene|bene| labōrābitis|laboro|v2p,fut ; et|et|conj quī|qui|nom,rel optimē|bene|adv,sup,compirr labōrābit|laboro|v3s,fut , ā|ab|agent mē|ego|abl,pers,agent dōnum|donum|acc accipiet|accipio|v3s,fut . »','Grandfather laughs: "You will both be praised, if you work well; and whoever works best will receive a gift from me."']],
comp:[
['Quid līberī rūrī facient?',['Nōn sōlum lūdent, sed etiam labōrābunt.','Sōlum lūdent, numquam labōrābunt.','Sōlum dormient et legent.'],'g:fut'],
['Quid Claudia colliget?',['Ōva gallīnārum.','Pōma arborum.','Flōrēs agrōrum.'],'g:fut v:ovum'],
['Quō Gāius bovem dūcet?',['Ad flūmen.','In forum.','In vīllam.'],'g:fut'],
['Cūr Claudia timet?',['Bōs animal magnum est.','Bōs abest ab agrō.','Lac recēns nōn amat.'],'g:pass12'],
['Quid merīdiē facient?',['Sub arboribus dormient et pōma edent.','In flūmine natābunt et piscēs capient.','Frūmentum in agrō metent cum agricolā.'],'g:fut'],
['Cūr vīta rūrī salūbrior erit?',['Nūllus fūmus, nūllus clāmor, nūlla turba erit.','Plūs pecūniae et plūs cibī ibi erit.','Nēmō ibi labōrābit et omnēs dormient.'],'g:comp g:abldeg']],
form:[
['Tū, Claudia, ōva ___.',['colligēs','colligis','colligēbās'],'g:fut','You, Claudia, will gather the eggs.'],
['Tū, Gāī, bovem ad flūmen ___.',['dūcēs','dūcis','dūcam'],'g:fut','You, Gaius, will lead the cow to the river.'],
['Bōs vesperī ā Claudiā ___.',['mulgēbitur','mulgēbit','mulgētur'],'g:fut','In the evening the cow will be milked by Claudia.'],
['Nōn ___, sī dīligenter labōrābis.',['pulsāberis','pulsābis','pulsābor'],'g:fut','You will not be kicked if you work carefully.'],
['Ambō ___, sī bene labōrābitis.',['laudābiminī','laudābitis','laudābuntur'],'g:fut','You will both be praised if you work well.']],
prod:[
['Ubi līberī labōrābunt?',[['ruri']],'Līberī rūrī labōrābunt.','g:rus','Where will the children work?'],
['Quid merīdiē edent?',[['poma']],'Merīdiē pōma edent.','g:fut','What will they eat at midday?'],
['Quis dōnum accipiet?',[['optime']],'Quī optimē labōrābit, dōnum accipiet.','g:fut','Who will receive a gift?']]},

{title:'Volō, nōlō, mālō',svg:SVG20c,
sents:[
['Mārcus|marcus|nom autem|autem| rūs|rus|acc,rus īre|eo|inf nōn|non|conj vult|volo|v3s,volo ; in|in|inabl ātriō|atrium|inabl sedet|sedeo|v3s et|et|conj tacet|taceo|v3s .','But Marcus does not want to go to the country; he sits in the atrium and is silent.'],
['Māter|mater|nom,decl3 eum|is|acc,isea interrogat|interrogo|v3s : « Cūr|cur| tacēs|taceo|v2s , Mārce|marcus|voc ? Nōnne|nonne| nōbīscum|nos|abl,pers rūs|rus|acc,rus venīre|venio|inf vīs|volo|v2s,volo ? »','His mother asks him: "Why are you silent, Marcus? Don\'t you want to come to the country with us?"'],
['Mārcus|marcus|nom : « Nōlō|nolo|v1s,volo ! Rūrī|rus|loc,rus nūllī|nullus|adj,nompl amīcī|amicus|nompl mihi|ego|dat,pers erunt|sum|esse,fut,v3p ; Ostiae|ostia|loc,town manēre|maneo|inf mālō|malo|v1s,volo , apud|apud| Aulum|aulus|acc . »','Marcus: "I don\'t want to! In the country I will have no friends; I prefer to stay at Ostia, at Aulus\'s."'],
['« Aulus|aulus|nom enim|enim| quoque|quoque| hīc|hic| manēbit|maneo|v3s,fut , et|et|conj nōs|nos|nom,pers cotīdiē|cotidie| in|in|inabl viā|via|inabl lūdēmus|ludo|v1p,fut . Rūs|rus|nom,rus mihi|ego|dat,pers nōn|non|conj placet|placeo|v3s : ibi|ibi| nē|ne2| forum|forum|nom quidem|quidem| est|sum|esse ! »','"For Aulus will stay here too, and we will play in the street every day. I don\'t like the country: there isn\'t even a forum there!"'],
['Aurēlia|aurelia|nom : « Nōlī|nolo|imp,noli tam|tam| stultus|stultus|adj esse|sum|inf,noli , mī|meus|voc fīlī|filius|voc ! Sōlus|solus|adj hīc|hic| manēre|maneo|inf nōn|non|conj potes|possum|poss,v2s ; nē|ne2| Aulus|aulus|nom quidem|quidem| tē|tu|acc,pers cotīdiē|cotidie| cūrābit|curo|v3s,fut . »','Aurelia: "Don\'t be so silly, my son! You cannot stay here alone; not even Aulus will look after you every day."'],
['« Vultisne|volo|v2p,volo,ne vōs|vos|nom,pers , Gāī|gaius|voc et|et|conj Claudia|claudia|voc , sine|sine|prepabl frātre|frater|abl,prepabl,decl3 rūs|rus|acc,rus īre|eo|inf ? » « Nōlumus|nolo|v1p,volo ! » clāmant|clamo|v3p ambō|ambo|nom .','"Do you two, Gaius and Claudia, want to go to the country without your brother?" "We don\'t!" both shout.'],
['Claudia|claudia|nom : « Rūrī|rus|loc,rus tū|tu|nom,pers et|et|conj ego|ego|nom,pers et|et|conj Gāius|gaius|nom ūnā|una| lūdēmus|ludo|v1p,fut ; et|et|conj agricola|agricola|nom fīlium|filius|acc habet|habeo|v3s , quī|qui|nom,rel tēcum|tu|abl,pers lūdere|ludo|inf volet|volo|v3s,fut,volo . »','Claudia: "In the country you and I and Gaius will play together; and the farmer has a son who will want to play with you."'],
['Mārcus|marcus|nom : « Fīlius|filius|nom agricolae|agricola|gen mihi|ego|dat,pers ignōtus|ignotus|adj est|sum|esse . » Tum|tum| iterum|iterum| tacet|taceo|v3s .','Marcus: "The farmer\'s son is unknown to me." Then he is silent again.'],
['Tum|tum| avus|avus|nom : « Mārce|marcus|voc , utrum|utrum| Ostiae|ostia|loc,town in|in|inabl viā|via|inabl sōlus|solus|adj lūdere|ludo|inf māvīs|malo|v2s,volo , an|an| rūrī|rus|loc,rus equō|equus|abl meō|meus|adj,abl vehī|veho|inf,pass ? »','Then Grandfather: "Marcus, would you rather play alone in the street at Ostia, or ride my horse in the country?"'],
['« Equum|equus|acc ? » Mārcus|marcus|nom surgit|surgo|v3s ; « Habēsne|habeo|v2s,ne equum|equus|acc , ave|avus|voc ? Ego|ego|nom,pers equō|equus|abl vehī|veho|inf,pass volō|volo|v1s,volo ! Rūs|rus|acc,rus venīre|venio|inf mālō|malo|v1s,volo ! »','"A horse?" Marcus jumps up; "Do you have a horse, Grandfather? I want to ride the horse! I\'d rather come to the country!"'],
['Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p . Aurēlia|aurelia|nom : « Nōlīte|nolo|imp,impl,noli rīdēre|rideo|inf,noli , līberī|liberi|voc ; nunc|nunc| Mārcus|marcus|nom quoque|quoque| venīre|venio|inf vult|volo|v3s,volo , et|et|conj nēmō|nemo|nom domī|domus|loc,domus manēre|maneo|inf māvult|malo|v3s,volo . »','Everyone laughs. Aurelia: "Don\'t laugh, children; now Marcus wants to come too, and no one would rather stay at home."'],
['Avus|avus|nom : « Equus|equus|nom meus|meus|adj senex|senex|nom,decl3 est|sum|esse et|et|conj lentē|lente|adv ambulat|ambulo|v3s ; nē|ne2| Mārcus|marcus|nom quidem|quidem| ab|ab|agent eō|is|abl,isea,agent dēicī|deicio|inf,pass poterit|possum|poss,fut . »','Grandfather: "My horse is old and walks slowly; not even Marcus can be thrown off by him."']],
comp:[
['Cūr Mārcus rūs īre nōn vult?',['Rūrī nūllī amīcī eī erunt.','Avum et equum nōn amat.','Iter longum in raedā timet.'],'g:volo'],
['Quid Mārcus māvult?',['Ostiae manēre apud Aulum.','In flūmine natāre.','Rōmam īre.'],'g:volo'],
['Quid rūrī nē est quidem, ut Mārcus dīcit?',['Forum.','Flūmen.','Equus.'],'g:nequidem'],
['Volunt Gāius et Claudia sine Mārcō rūs īre?',['Nōlunt.','Volunt.','Mālunt.'],'g:volo'],
['Quid avus Mārcō prōmittit?',['Equō vehī.','Pecūniam.','Novum canem.'],'v:equus g:inf'],
['Quālis est equus avī?',['Senex et lentus.','Celer et ferōx.','Parvus et niger.'],'v:senex']],
form:[
['Mārcus rūs īre nōn ___.',['vult','volunt','vīs'],'g:volo','Marcus does not want to go to the country.'],
['Nōnne nōbīscum venīre ___?',['vīs','vult','volō'],'g:volo','Don\'t you want to come with us?'],
['Ostiae manēre ___.',['mālō','māvult','mālumus'],'g:volo','I prefer to stay at Ostia.'],
['___ tam stultus esse, mī fīlī!',['Nōlī','Nōlīte','Nōn'],'g:noli','Don\'t be so silly, my son!'],
['Nē Aulus ___ tē cūrābit.',['quidem','quoque','quam'],'g:nequidem','Not even Aulus will look after you.']],
prod:[
['Quid Mārcus vult, postquam dē equō audit?',[['volo','vehi'],['equo','vehi']],'Mārcus equō vehī vult.','g:volo','What does Marcus want, after he hears about the horse?'],
['Iubē Mārcum nōn flēre: "Nōlī …"',[['noli','flere']],'Nōlī flēre!','g:noli','Tell Marcus not to cry: "Nōlī …"'],
['Num rūrī forum est?',[['quidem']],'Rūrī nē forum quidem est.','g:nequidem','Is there a forum in the country?']]},

{title:'Iter',svg:SVG20d,
sents:[
['Kalendīs|kalendae|abl,time Iūniīs|iunius|adj,abl,ablpl prīmā|primus|adj,ordn,abl hōrā|hora|abl,time familia|familia|nom ē|ex|prepabl domō|domus|abl,domus,prepabl exit|exeo|v3s , et|et|conj omnēs|omnis|adj,nompl,decl3 in|in|adacc raedam|raeda|acc,adacc ascendunt|ascendo|v3p .','On the first of June at the first hour the family leaves the house, and everyone climbs into the cart.'],
['Avus|avus|nom mūlum|mulus|acc regit|rego|v3s , et|et|conj Ferōx|ferox|nom post|post| raedam|raeda|acc currit|curro|v3s , ut|ut| pater|pater|nom,decl3 dīcēbat|dico|v3s,impf .','Grandfather drives the mule, and Ferox runs behind the cart, as Father had said.'],
['« Quandō|quando| ad|ad|adacc vīllam|villa|acc,adacc perveniēmus|pervenio|v1p,fut ? » interrogat|interrogo|v3s Mārcus|marcus|nom , antequam|antequam| raeda|raeda|nom ūnum|unus|num,acc mīlle|mille|num passuum|passus|gen,decl4 prōcēdit|procedo|v3s .','"When will we arrive at the farm?" asks Marcus, before the cart has gone one mile.'],
['Avus|avus|nom : « Nōlī|nolo|imp,noli totiēs|totiens|numadv interrogāre|interrogo|inf,noli , Mārce|marcus|voc ! Merīdiē|meridies|abl,time,decl5 ad|ad|adacc flūmen|flumen|acc,adacc,neut3 veniēmus|venio|v1p,fut , ubi|ubi| cibum|cibus|acc sūmēmus|sumo|v1p,fut ; vesperī|vesperi| autem|autem| vīllam|villa|acc vidēbitis|video|v2p,fut . »','Grandfather: "Don\'t ask so often, Marcus! At midday we will come to the river, where we will have food; and in the evening you will see the farm."'],
['Via|via|nom longa|longus|adj et|et|conj dūra|durus|adj est|sum|esse , et|et|conj sōl|sol|nom,decl3 ārdentior|ardens|adj,comp,decl3 fit|fio|v3s ; mox|mox| Claudia|claudia|nom fessa|fessus|adj est|sum|esse , et|et|conj Gāius|gaius|nom in|in|inabl raedā|raeda|inabl dormit|dormio|v3s .','The road is long and hard, and the sun grows hotter; soon Claudia is tired, and Gaius sleeps in the cart.'],
['Merīdiē|meridies|abl,time,decl5 ad|ad|adacc flūmen|flumen|acc,adacc,neut3 perveniunt|pervenio|v3p ; ibi|ibi| sub|sub|prepabl arboribus|arbor|ablpl,prepabl,decl3 sedent|sedeo|v3p et|et|conj pānem|panis|acc,decl3 cum|cum|prepabl cāseō|caseus|abl,prepabl edunt|edo|v3p , dum|dum| mūlus|mulus|nom aquam|aqua|acc bibit|bibo|v3s .','At midday they reach the river; there they sit under the trees and eat bread with cheese, while the mule drinks water.'],
['Mārcus|marcus|nom : « Mālō|malo|v1s,volo hīc|hic| manēre|maneo|inf quam|quam2| in|in|inabl raedā|raeda|inabl sedēre|sedeo|inf ! Nōnne|nonne| in|in|inabl hōc|hic|abl,hic flūmine|flumen|inabl,decl3,neut3 natāre|nato|inf possumus|possum|poss,v1p ? »','Marcus: "I would rather stay here than sit in the cart! Can\'t we swim in this river?"'],
['Titus|titus|nom : « Nōn|non|conj hodiē|hodie| ; sī|si| nunc|nunc| natābitis|nato|v2p,fut , vesperī|vesperi| ad|ad|adacc vīllam|villa|acc,adacc nōn|non|conj perveniēmus|pervenio|v1p,fut . Crās|cras| , sī|si| voletis|volo|v2p,fut,volo , in|in|inabl flūmine|flumen|inabl,decl3,neut3 avī|avus|gen tōtum|totus|adj,acc diem|dies|acc,time,decl5 natābitis|nato|v2p,fut . »','Titus: "Not today; if you swim now, we will not reach the farm by evening. Tomorrow, if you want, you will swim in Grandfather\'s river all day."'],
['Tandem|tandem| , sōle|sol|abl,ablabs,decl3 occidente|occido|abl,ptcpres,ablabs , vīllam|villa|acc parvam|parvus|adj,acc in|in|inabl colle|collis|inabl,decl3 vident|video|v3p , et|et|conj agricola|agricola|nom cum|cum|prepabl uxōre|uxor|abl,prepabl,decl3 et|et|conj fīliō|filius|abl,prepabl ad|ad|adacc portam|porta|acc,adacc eōs|is|accpl,isea exspectat|exspecto|v3s .','At last, as the sun is setting, they see the small farmhouse on the hill, and the farmer with his wife and son is waiting for them at the gate.'],
['Fīlius|filius|nom agricolae|agricola|gen , quī|qui|nom,rel Rūfus|rufus|nom vocātur|voco|pass3 , statim|statim| ad|ad|adacc Mārcum|marcus|acc,adacc currit|curro|v3s : « Tūne|tu|nom,pers,ne Mārcus|marcus|nom es|sum|esse,v2s ? Crās|cras| tibi|tu|dat,pers equum|equus|acc avī|avus|gen et|et|conj flūmen|flumen|acc,neut3 et|et|conj silvam|silva|acc ostendam|ostendo|v1s,fut ! »','The farmer\'s son, who is called Rufus, at once runs up to Marcus: "Are you Marcus? Tomorrow I will show you Grandfather\'s horse and the river and the wood!"'],
['Nunc|nunc| Mārcus|marcus|nom nē|ne2| dē|de|prepabl Aulō|aulus|abl,prepabl quidem|quidem| cōgitat|cogito|v3s : laetus|laetus|adj est|sum|esse , et|et|conj rūrī|rus|loc,rus manēre|maneo|inf vult|volo|v3s,volo .','Now Marcus does not even think of Aulus: he is happy and wants to stay in the country.'],
['Avus|avus|nom Titō|titus|dat dīcit|dico|v3s : « Vidē|video|imp ! Nunc|nunc| Mārcus|marcus|nom rūs|rus|acc,rus māvult|malo|v3s,volo quam|quam2| urbem|urbs|acc,decl3 ! Fortasse|fortasse| nōn|non|conj iam|iam| Ostiam|ostia|acc,town redīre|redeo|inf volet|volo|v3s,fut,volo ! »','Grandfather says to Titus: "Look! Now Marcus prefers the country to the town! Perhaps he will not want to go back to Ostia any more!"']],
comp:[
['Quandō familia ē domō exit?',['Kalendīs Iūniīs prīmā hōrā.','Īdibus Iūniīs vesperī.','Nōnīs Iūniīs merīdiē.'],'g:dies g:domus'],
['Quis mūlum regit?',['Avus.','Titus.','Mārcus.'],'v:mulus'],
['Ubi merīdiē cibum sūmunt?',['Ad flūmen, sub arboribus.','In vīllā, cum agricolā.','In raedā, in viā longā.'],'g:fut'],
['Cūr hodiē natāre nōn possunt?',['Vesperī ad vīllam nōn pervenient.','Flūmen nimis frīgidum est.','Ferōx natāre nōn vult.'],'g:fut'],
['Quis eōs ad portam exspectat?',['Agricola cum uxōre et fīliō.','Pūblius cum frātre et sorōre.','Medicus cum servō suō.'],'v:agricola'],
['Quid Rūfus Mārcō ostendet?',['Equum, flūmen et silvam.','Bovem, gallīnās et hortum.','Vīllam, agrum et forum.'],'g:fut']],
form:[
['Quandō ad vīllam ___?',['perveniēmus','pervenīmus','perveniēbāmus'],'g:fut','When will we arrive at the farm?'],
['Vesperī vīllam ___.',['vidēbitis','vidētis','vidēbātis'],'g:fut','In the evening you will see the farm.'],
['Crās tibi flūmen ___.',['ostendam','ostendō','ostendēbam'],'g:fut','Tomorrow I will show you the river.'],
['___ hīc manēre quam in raedā sedēre.',['Mālō','Māvult','Nōlō'],'g:volo','I would rather stay here than sit in the cart.'],
['Nunc Mārcus rūs ___ quam urbem.',['māvult','mālō','māvīs'],'g:volo','Now Marcus prefers the country to the town.']],
prod:[
['Quō familia vesperī perveniet?',[['villam']],'Vesperī familia ad vīllam perveniet.','g:fut','Where will the family arrive in the evening?'],
['Quid Mārcus nunc māvult, rūs an urbem?',[['rus']],'Mārcus rūs māvult quam urbem.','g:volo','Which does Marcus prefer now, the country or the town?'],
['Quis Mārcō equum ostendet?',[['rufus']],'Rūfus Mārcō equum ostendet.','g:fut','Who will show Marcus the horse?']]}]}
});

Object.assign(M.cards,{
fu:{t:'The future: will do',h:`<p>The <b>tempus futūrum</b> has two patterns.</p>
<table class="par lat"><tr><th></th><th>1st, 2nd conj.</th><th>3rd, 4th conj.</th><th>esse</th></tr><tr><td>1 sg.</td><td>vocā<b>bō</b></td><td>dūc<b>am</b>, audi<b>am</b></td><td>er<b>ō</b></td></tr><tr><td>2 sg.</td><td>vocā<b>bis</b></td><td>dūc<b>ēs</b></td><td>er<b>is</b></td></tr><tr><td>3 sg.</td><td>vocā<b>bit</b></td><td>dūc<b>et</b></td><td>er<b>it</b></td></tr><tr><td>1 pl.</td><td>vocā<b>bimus</b></td><td>dūc<b>ēmus</b></td><td>er<b>imus</b></td></tr><tr><td>2 pl.</td><td>vocā<b>bitis</b></td><td>dūc<b>ētis</b></td><td>er<b>itis</b></td></tr><tr><td>3 pl.</td><td>vocā<b>bunt</b></td><td>dūc<b>ent</b></td><td>er<b>unt</b></td></tr></table>
<p><b>Passive:</b> vocā<b>bor</b>, vocā<b>beris</b>, vocā<b>bitur</b>, vocā<b>bimur</b>, vocā<b>biminī</b>, vocā<b>buntur</b> · dūc<b>ar</b>, dūc<b>ēris</b>, dūc<b>ētur</b>, dūc<b>ēmur</b>, dūc<b>ēminī</b>, dūc<b>entur</b>.</p>
<p>Careful: <span class="lat">dūcet</span> (will lead) vs <span class="lat">dūcit</span> (leads); <span class="lat">dūcam</span> is both "I will lead" and, later, a subjunctive.</p>`},
vo:{t:'volō, nōlō, mālō; nōlī; rūs; nē … quidem',h:`<table class="par lat"><tr><th></th><th>velle</th><th>nōlle</th><th>mālle</th></tr><tr><td>1 sg.</td><td>volō</td><td>nōlō</td><td>mālō</td></tr><tr><td>2 sg.</td><td>vīs</td><td>nōn vīs</td><td>māvīs</td></tr><tr><td>3 sg.</td><td>vult</td><td>nōn vult</td><td>māvult</td></tr><tr><td>1 pl.</td><td>volumus</td><td>nōlumus</td><td>mālumus</td></tr><tr><td>2 pl.</td><td>vultis</td><td>nōn vultis</td><td>māvultis</td></tr><tr><td>3 pl.</td><td>volunt</td><td>nōlunt</td><td>mālunt</td></tr></table>
<p><b>Don't!</b> <span class="lat">nōlī</span> (one person), <span class="lat">nōlīte</span> (several) + infinitive: <span class="lat">nōlī flēre!</span></p>
<p><b class="lat">rūs</b> works like <span class="lat">domus</span> and town names: <span class="lat">rūs</span> (to the country), <span class="lat">rūrī</span> (in the country), <span class="lat">rūre</span> (from the country).</p>
<p><b class="lat">nē … quidem</b> "not even" wraps the stressed word: <span class="lat">nē forum quidem</span>, not even a forum.</p>`}});
Object.assign(M.ck,{fut:'fu',volo:'vo',noli:'vo',rus:'vo',nequidem:'vo'});
M.pairs.push(
['Father will lead the cow.','Pater bovem dūcet.','Pater bovem dūcit.','g:fut','dūcet is future; dūcit is present.'],
['We will be carried in a cart.','Raedā vehēmur.','Raedā vehimur.','g:fut','vehēmur is future; vehimur is present.'],
['Don\'t laugh, children!','Nōlīte rīdēre, līberī!','Nōlī rīdēre, līberī!','g:noli','Several people: nōlīte; one person: nōlī.'],
['We will live in the country.','Rūrī habitābimus.','In rūre habitābimus.','g:rus','rūrī alone means "in the country".']);
M.trans.push(
['Put it in the future: "Gaius will swim".','Gāius in flūmine natat.',['Gāius in flūmine natābit.','In flūmine Gāius natābit.'],'g:fut'],
['Put it in the future: "we will see".','Vīllam vidēmus.',['Vīllam vidēbimus.'],'g:fut'],
['Tell Marcus not to shout.','Mārce, clāmā!',['Mārce, nōlī clāmāre!','Nōlī clāmāre, Mārce!'],'g:noli'],
['Say "not even Ferox".','Ferōx nōn natat.',['Nē Ferōx quidem natat.'],'g:nequidem']);
})();
