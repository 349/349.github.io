/* Latina Viva: chapter XXV (Ulixēs et Cyclōps), Gaius reads a story from his new Greek book. Original retelling. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const SVG25a=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Evening in the farmhouse: Gaius reads aloud from a scroll by lamplight; the family listens; Ferox lies under the table">${sky('l25a','#3a2c3e','#6a4c5a')}<rect y="240" width="800" height="100" fill="#7a5a3a"/><rect x="300" y="200" width="220" height="16" fill="#5a3a22"/><rect x="320" y="216" width="10" height="50" fill="#5a3a22"/><rect x="490" y="216" width="10" height="50" fill="#5a3a22"/><ellipse cx="410" cy="190" rx="10" ry="6" fill="#ffcf5a"/>
${fig(410,95,.75,'#3d6fa0','#e0b48e','#3b2a20')}<rect x="430" y="150" width="40" height="26" fill="#efe2c0"/>${fig(220,130,.7,'#8e5a9a','#e0b48e','#3b2a20')}${fig(600,140,.62,'#c0392b','#e0b48e','#3b2a20')}${fig(680,150,.58,'#5a6a7a','#e0b48e','#3b2a20')}${fig(120,115,.8,'#8a6a4a','#c98f68','#e8e8e8')}${dog(410,300,.5)}</svg>`;
const SVG25b=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A huge one-eyed giant stands in a dark cave beside a fire, with sheep around him; small Greek sailors hide in a corner">${sky('l25b','#2a2420','#4a3a30')}<path d="M0 0 h800 v340 h-800z M80 340 q-40 -260 320 -300 q360 40 320 300z" fill="#3a2e26"/><path d="M380 300 l20 -40 l20 40z" fill="#ff8a3a"/>
<ellipse cx="560" cy="200" rx="70" ry="130" fill="#8a6a4a"/><circle cx="560" cy="90" r="40" fill="#c98f68"/><circle cx="560" cy="85" r="12" fill="#fff"/><circle cx="560" cy="85" r="6" fill="#222"/>${fig(150,220,.4,'#6a7a8a','#e0b48e','#3b2a20')}${fig(185,225,.38,'#7a6a5a','#e0b48e','#2b2018')}${fig(215,228,.36,'#5a6a4a','#e0b48e','#2b2018')}<ellipse cx="300" cy="300" rx="26" ry="16" fill="#eee"/><ellipse cx="680" cy="305" rx="26" ry="16" fill="#eee"/></svg>`;
const SVG25c=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Night in the cave: the giant lies asleep by a wine jar; Ulysses and his men lift a long glowing stake">${sky('l25c','#1a1614','#3a2e26')}<rect y="260" width="800" height="80" fill="#3a2e26"/><ellipse cx="540" cy="270" rx="200" ry="40" fill="#8a6a4a"/><circle cx="700" cy="250" r="36" fill="#c98f68"/><path d="M640 280 l-20 -40 h30z" fill="#6a3a2a"/>
<path d="M140 200 L430 160" stroke="#a0703a" stroke-width="10"/><circle cx="432" cy="160" r="9" fill="#ff7a2a"/>${fig(160,150,.5,'#6a7a8a','#e0b48e','#3b2a20')}${fig(240,145,.5,'#7a6a5a','#e0b48e','#2b2018')}${fig(320,140,.5,'#5a6a4a','#e0b48e','#2b2018')}</svg>`;
const SVG25d=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Morning at sea: a Greek ship rows away from the shore; the blind giant on a cliff hurls a great rock into the waves">${sky('l25d','#9fd0f0','#e8f4fb')}<rect y="230" width="800" height="110" fill="#3d7fbf"/><path d="M0 230 l0 -140 q120 -30 220 140z" fill="#8a7a5a"/><ellipse cx="120" cy="80" rx="34" ry="60" fill="#8a6a4a"/><circle cx="120" cy="20" r="22" fill="#c98f68"/><circle cx="300" cy="120" r="24" fill="#777"/>
<path d="M520 250 h200 l-30 30 h-140z" fill="#6a4a2a"/><rect x="616" y="150" width="6" height="100" fill="#3a2414"/><path d="M622 155 l50 40 h-50z" fill="#f4f1e8"/><path d="M560 240 q100 -20 160 0" stroke="#fff" stroke-width="3" fill="none"/></svg>`;

Object.assign(M.gr,{
deptemp:['Deponents in every tense','locūtus est, sequēbātur, proficīscētur, ingressī erant: passive forms, active sense, in all tenses.',4],
depimp:['Deponent imperative','sequere! (one person) sequiminī! (several); nōlī verērī!',4],
inf6:['The six infinitives','vocāre, vocārī; vocāvisse, vocātum esse; vocātūrum esse, vocātum īrī.',4],
coepi:['coepisse','began: coepit legere. Perfect forms only.',4]});
M.ln=Object.assign(M.ln||{},{deptemp:'Verba dēpōnentia omnibus temporibus',depimp:'Imperātīvus dēpōnentium',inf6:'Sex īnfīnītīvī',coepi:'coepisse'});

Object.assign(M.lex,{
brevi:['brevī','brevī tempore, mox','soon, shortly'],
valde:['valdē','multum, magnopere','very, greatly'],
prudenter:['prūdenter','modō prūdentī','wisely'],
angulus:['angulus, -ī m.','locus ubi duo parietēs conveniunt','corner'],
pro:['prō + abl.','ante; prō aliquō = in locō alicuius','in front of, on behalf of'],
effugio:['effugere','fugiendō ēvādere','to escape'],
interim:['interim','eōdem tempore','meanwhile'],
coepi:['coepisse (perf.)','incipere (sōlum tempora perfecta)','to have begun, began'],
cupidus:['cupidus, -a, -um + gen./inf.','quī aliquid valdē cupit','eager, desirous'],
auris:['auris, -is f.','eā audīmus','ear'],
ithaca:['Ithaca, -ae f.','īnsula Graeca, patria Ulixis','Ithaca'],
troia:['Trōia, -ae f.','urbs in Asiā quam Graecī expugnāvērunt','Troy'],
rex:['rēx, rēgis m.','vir quī populum regit','king'],
bellum:['bellum, -ī n.','pugna magna inter populōs','war'],
ignotus:['ignōtus, -a, -um','nōn nōtus','unknown'],
egredior:['ēgredior, ēgredī, ēgressum','exīre','to go out, disembark'],
ingredior:['ingredior, ingredī, ingressum','intrāre','to go in, enter'],
antrum:['antrum, -ī n.','spēlunca, locus cavus in monte','cave'],
apertus:['apertus, -a, -um','nōn clausus','open'],
agnus:['agnus, -ī m.','ovis parva et iuvenis','lamb'],
moror:['moror, morārī','manēre, tardē facere','to delay, stay'],
hortor:['hortor, hortārī','"fac!" dīcere, animum addere','to urge, encourage'],
interpello:['interpellāre','alium loquentem impedīre','to interrupt'],
callidus:['callidus, -a, -um','quī multa cōgitat et invenit','clever, cunning'],
cyclops:['Cyclōps, -ōpis m.','gigās quī ūnum oculum habet','Cyclops'],
monstrum:['mōnstrum, -ī n.','animal terribile et mīrum','monster'],
terribilis:['terribilis, -e','quī terret','terrifying'],
frons:['frōns, frontis f.','pars capitis super oculōs','forehead'],
ingens:['ingēns, -entis','valdē magnus','huge'],
ultimus:['ultimus, -a, -um','quī longissimē abest, postrēmus','farthest, last'],
exitus:['exitus, -ūs m.','locus quā exīmus','way out, exit'],
ignis:['ignis, -is m.','id quod ārdet et calet','fire'],
hospes:['hospes, -itis m.','advena quem aliquis domī accipit','guest, stranger'],
auxilium:['auxilium, -ī n.','id quod aliquis dat ut alium iuvet','help'],
deus:['deus, -ī m. (pl. deī, dī)','Iuppiter, Neptūnus, Mars…','god'],
neptunus:['Neptūnus, -ī m.','deus maris','Neptune'],
mors:['mors, mortis f.','fīnis vītae','death'],
morior:['morior, morī, mortuum','vītam fīnīre','to die'],
voro:['vorāre','avidē edere, tōtum dēvorāre','to devour'],
scelus:['scelus, -eris n.','factum valdē malum','crime'],
tendo:['tendere','extendere, porrigere','to stretch out'],
gladius:['gladius, -ī m.','ferrum quō mīlitēs pugnant','sword'],
interficio:['interficere','necāre, occīdere','to kill'],
neco:['necāre','interficere','to kill'],
maereo:['maerēre','trīstis esse, dolēre','to grieve, mourn'],
palus:['pālus, -ī m.','lignum longum et acūtum','stake'],
acuo:['acuere','acūtum facere','to sharpen'],
caecus:['caecus, -a, -um','quī vidēre nōn potest','blind'],
polliceor:['polliceor, pollicērī','prōmittere','to promise'],
calefacio:['calefacere','calidum facere','to heat'],
ardeo:['ārdēre','flammīs urī','to burn, glow'],
infigo:['īnfīgere','in rem fīgere, impellere','to drive in'],
clamor:['clāmor, -ōris m.','vōx magna clāmantis','shout'],
complures:['complūrēs, -a','nōn paucī, aliquot','several'],
vicinus:['vīcīnus, -a, -um','quī prope habitat','neighbouring'],
patior:['patior, patī, passum','dolōrem ferre, sinere','to suffer, endure'],
polyphemus:['Polyphēmus, -ī m.','Cyclōps, fīlius Neptūnī','Polyphemus'],
fortiter:['fortiter','modō fortī','bravely'],
removeo:['removēre','ab aliquō locō movēre','to remove'],
careo:['carēre + abl.','nōn habēre','to lack'],
venter:['venter, -tris m.','pars corporis in quā cibus est','belly'],
ligo:['ligāre','fūne vincīre','to tie'],
aries:['ariēs, -etis m.','ovis mās','ram'],
lateo:['latēre','cēlātum esse','to lie hidden'],
lana:['lāna, -ae f.','capillī ovis','wool'],
custodio:['custōdīre','servāre, dēfendere','to guard'],
lacrimo:['lacrimāre','lacrimās effundere','to weep'],
derideo:['dērīdēre','rīdēre et contemnere','to mock'],
dubito:['dubitāre','incertus esse, nōn audēre','to doubt, hesitate'],
iratus:['īrātus, -a, -um','plēnus īrae','angry'],
agito:['agitāre','hūc et illūc movēre','to toss, shake'],
precor:['precor, precārī','deōs ōrāre','to pray'],
erro:['errāre','hūc et illūc īre, viam nescīre','to wander'],
finio:['fīnīre','fīnem facere','to end'],
reliquus:['reliquus, -a, -um','quī restat','remaining, the rest'],
pergo:['pergere','prōcēdere, nōn dēsinere','to go on, continue'],
narratio:['nārrātiō, -ōnis f.','id quod nārrātur','story, narration'],
invitus:['invītus, -a, -um','nōlēns','unwilling'],
cubo:['cubāre','in lectō iacēre','to lie down, sleep'],
tego:['tegere','operīre, cēlāre','to cover'],
});

M.ch.push({id:'c25',title:'Ulixēs et Cyclōps',svg:SVG25a,sents:[['Ulixēs|ulixes|nom,decl3 et|et|conj Cyclōps|cyclops|nom,decl3 .','Ulysses and the Cyclops.']],comp:[],form:[],prod:[]});

Object.assign(M.rw,{
c25:{parts:[{title:'Gāius legere coepit',svg:SVG25a,
sents:[
['Autumnō|autumnus|abl,time familia|familia|nom iterum|iterum| rūs|rus|acc,rus ad|ad|adacc avum|avus|acc,adacc rediit|redeo|v3s,perf .','In autumn the family once more went back to Grandfather\'s farm.'],
['Post|post|adacc cēnam|cena|acc,adacc Gāius|gaius|nom librum|liber|acc Graecum|graecus|adj,acc , quem|qui|acc,rel pater|pater|nom,decl3 ē|ex|prepabl Graeciā|graecia|abl,prepabl attulerat|affero|v3s,plpf , aperuit|aperio|v3s,perf et|et|conj fābulam|fabula|acc dē|de|prepabl Ulixe|ulixes|abl,prepabl clārā|clarus|adj,abl vōce|vox|abl,ablmeans,decl3 legere|lego|inf coepit|coepi|v3s,perf,coepi .','After dinner Gaius opened the Greek book which his father had brought from Greece, and began to read a story about Ulysses in a clear voice.'],
['Omnēs|omnis|adj,nompl,decl3 eum|is|acc,isea audīre|audio|inf cupidī|cupidus|adj,nompl sunt|sum|esse,v3p ; etiam|etiam| Ferōx|ferox|nom , quī|qui|nom,rel sub|sub|prepabl mēnsā|mensa|abl,prepabl iacet|iaceo|v3s , aurēs|auris|accpl,decl3 movet|moveo|v3s .','Everyone is eager to hear him; even Ferox, who is lying under the table, moves his ears.'],
['« Ōlim|olim| Ulixēs|ulixes|nom,decl3 , rēx|rex|nom,decl3 Ithacae|ithaca|gen , post|post|adacc longum|longus|adj,acc bellum|bellum|acc,adacc cum|cum|prepabl sociīs|socius|ablpl,prepabl ā|ab|prepabl Trōiā|troia|abl,prepabl profectus|proficiscor|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass ; per|per| multa|multus|adj,accpl maria|mare|accpl,neut3 nāvigāre|navigo|inf coepit|coepi|v3s,perf,coepi , sed|sed|conj domum|domus|acc,domus redīre|redeo|inf nōn|non|conj potuit|possum|poss,perf,v3s . »','"Once upon a time Ulysses, king of Ithaca, set out from Troy with his comrades after a long war; he began to sail over many seas, but he could not get back home."'],
['« Brevī|brevi| tempore|tempus|abl,time,decl3 ad|ad|adacc īnsulam|insula|acc,adacc ignōtam|ignotus|adj,acc pervēnērunt|pervenio|v3p,perf , ubi|ubi| nāvēs|navis|accpl,decl3 in|in|inabl lītore|litus|inabl,neut3 relīquērunt|relinquo|v3p,perf ; tum|tum| Ulixēs|ulixes|nom,decl3 cum|cum|prepabl duodecim|duodecim|num sociīs|socius|ablpl,prepabl ē|ex|prepabl nāve|navis|abl,prepabl,decl3 ēgressus|egredior|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass . »','"Soon they reached an unknown island, where they left the ships on the shore; then Ulysses went ashore from the ship with twelve comrades."'],
['« ‹ Sequiminī|sequor|impl,dep,depimp mē|ego|acc,pers , sociī|socius|voc , › inquit|inquit|v3s , ‹ et|et|conj nōlīte|nolo|impl,noli verērī|vereor|inf,dep ! Volō|volo|v1s,volo hominēs|homo|accpl,decl3 vidēre|video|inf quī|qui|nompl,rel in|in|inabl hāc|hic|abl,hic,inabl īnsulā|insula|inabl habitant|habito|v3p . › »','"\'Follow me, comrades,\' he said, \'and don\'t be afraid! I want to see the people who live on this island.\'"'],
['« Sociī|socius|nompl ducem|dux|acc,decl3 secūtī|sequor|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass , etsī|etsi|etsi timidī|timidus|adj,nompl erant|sum|esse,impf,v3p ; mox|mox| antrum|antrum|acc ingēns|ingens|adj,acc,decl3 in|in|inabl monte|mons|inabl,decl3 cōnspicātī|conspicor|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass , quod|qui|nom,rel apertum|apertus|adj,nom erat|sum|esse,impf . »','"The comrades followed their leader, although they were frightened; soon they caught sight of a huge cave in the mountain, which was open."'],
['« In|in|adacc antrum|antrum|acc,adacc ingressī|ingredior|dep,perf,perfpass,nompl,deptemp , valdē|valde| mīrātī|miror|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass : ibi|ibi| multī|multus|adj,nompl cāseī|caseus|nompl , multae|multus|adj,nompl ovēs|ovis|nompl,decl3 et|et|conj agnī|agnus|nompl erant|sum|esse,impf,v3p , sed|sed|conj pāstor|pastor|nom,decl3 ipse|ipse|nom aberat|absum|v3s,impf . »','"Having gone into the cave, they were very amazed: there were many cheeses, many sheep and lambs, but the shepherd himself was away."'],
['« Sociī|socius|nompl Ulixem|ulixes|acc,decl3 hortābantur|hortor|dep,impf,v3p,deptemp : ‹ Cape|capio|imp cāseōs|caseus|accpl et|et|conj agnōs|agnus|accpl , Ulixēs|ulixes|voc , et|et|conj ad|ad|adacc nāvēs|navis|accpl,adacc,decl3 nōbīscum|nos|abl,pers redī|redeo|imp ! Nōlī|nolo|imp,noli hīc|hic2| morārī|moror|inf,dep ! › »','"The comrades kept urging Ulysses: \'Take the cheeses and lambs, Ulysses, and go back to the ships with us! Don\'t stay here!\'"'],
['« Sed|sed|conj Ulixēs|ulixes|nom,decl3 , quī|qui|nom,rel pāstōrem|pastor|acc,decl3 ipsum|ipse|acc vidēre|video|inf cupiēbat|cupio|v3s,impf , sociōs|socius|accpl nōn|non|conj audīvit|audio|v3s,perf : ‹ Hīc|hic2| manēbimus|maneo|v1p,fut , › inquit|inquit|v3s , ‹ et|et|conj dōnum|donum|acc ā|ab|prepabl pāstōre|pastor|abl,prepabl,decl3 exspectābimus|exspecto|v1p,fut . › »','"But Ulysses, who wanted to see the shepherd himself, did not listen to his comrades: \'We shall stay here,\' he said, \'and wait for a present from the shepherd.\'"'],
['Mārcus|marcus|nom Gāium|gaius|acc interpellat|interpello|v3s : « Quis|quis|quis erat|sum|esse,impf ille|ille|nom pāstor|pastor|nom,decl3 ? Num|num2| hominēs|homo|accpl,decl3 edēbat|edo|v3s,impf ? »','Marcus interrupts Gaius: "Who was that shepherd? He didn\'t eat people, did he?"'],
['Gāius|gaius|nom : « Nōlī|nolo|imp,noli mē|ego|acc,pers interpellāre|interpello|inf , Mārce|marcus|voc ! Mox|mox| audiēs|audio|v2s,fut . » Claudia|claudia|nom : « Ego|ego|nom,pers timeō|timeo|v1s ; Ulixēs|ulixes|nom,decl3 nōn|non|conj prūdenter|prudenter|adv agit|ago|v3s . »','Gaius: "Don\'t interrupt me, Marcus! You\'ll hear soon." Claudia: "I\'m scared; Ulysses isn\'t acting wisely."'],
['Aurēlia|aurelia|nom : « Nōlī|nolo|imp,noli timēre|timeo|inf , fīlia|filia|voc : Ulixēs|ulixes|nom,decl3 vir|vir|nom callidus|callidus|adj est|sum|esse ; sciō|scio|v1s eum|is|acc,isea,indst domum|domus|acc,domus tandem|tandem| reversūrum|reverto|futptc,acc,dep,futinf,inf6,indst esse|sum|inf,futinf,inf6,indst . »','Aurelia: "Don\'t be afraid, daughter: Ulysses is a clever man; I know that he will come home in the end."']],
comp:[
['Quid Gāius post cēnam facere coepit?',['Fābulam dē Ulixe legere coepit.','Cum Mārcō lūdere coepit.','Dormīre coepit.'],'g:coepi'],
['Unde Ulixēs profectus est?',['Ā Trōiā.','Ab Ithacā.','Ā Rōmā.'],'g:deptemp'],
['Quid sociī in antrō vīdērunt?',['Cāseōs, ovēs et agnōs.','Pāstōrem dormientem.','Aurum et argentum.'],'v:antrum'],
['Quid sociī Ulixī dīcēbant?',['"Cape cāseōs et redī!"','"Manē in antrō!"','"Vocā pāstōrem!"'],'g:deptemp'],
['Cūr Ulixēs in antrō manēre voluit?',['Pāstōrem ipsum vidēre cupiēbat.','Fessus erat et dormīre cupiēbat.','Nāvis frācta erat et tempestās saeviēbat.'],'g:volo']],
form:[
['Ulixēs ē nāve ēgressus ___.',['est','erat','erit'],'g:deptemp','Ulysses went ashore from the ship.'],
['" ___ mē, sociī! "',['Sequiminī','Sequimur','Sequuntur'],'g:depimp','"Follow me, comrades!"'],
['Gāius fābulam legere ___.',['coepit','coepērunt','coepistī'],'g:coepi','Gaius began to read the story.'],
['Sociī Ulixem ___.',['hortābantur','hortābātur','hortāmur'],'g:deptemp','The comrades kept urging Ulysses.']],
prod:[
['Quid sociī in antrō fēcērunt? (mīrārī)',[['mirati']],'Sociī in antrō mīrātī sunt.','g:deptemp','What did the comrades do in the cave?'],
['Dīc sociīs: "Follow me!"',[['sequimini']],'Sequiminī mē!','g:depimp','Tell the comrades: "Follow me!"'],
['Quid Gāius facere coepit?',[['coepit']],'Gāius fābulam legere coepit.','g:coepi','What did Gaius begin to do?']]},

{title:'Mōnstrum terribile',svg:SVG25b,
sents:[
['« Vesperī|vesperi| pāstor|pastor|nom,decl3 in|in|adacc antrum|antrum|acc,adacc rediit|redeo|v3s,perf : erat|sum|esse,impf Cyclōps|cyclops|nom,decl3 , mōnstrum|monstrum|nom terribile|terribilis|adj,nom,decl3 , quī|qui|nom,rel ūnum|unus|num,acc oculum|oculus|acc in|in|inabl mediā|medius|adj,abl fronte|frons|inabl,decl3 habēbat|habeo|v3s,impf . »','"In the evening the shepherd came back into the cave: he was a Cyclops, a terrifying monster, who had a single eye in the middle of his forehead."'],
['« Tam|tam| magnus|magnus|adj erat|sum|esse,impf quam|quam3| mōns|mons|nom,decl3 ; sociī|socius|nompl , quī|qui|nompl,rel eum|is|acc,isea procul|procul| cōnspicātī|conspicor|dep,perf,perfpass,nompl,deptemp erant|sum|esse,impf,plpf,perfpass , in|in|adacc ultimam|ultimus|adj,acc partem|pars|acc,adacc,decl3 antrī|antrum|gen sē|se|acc,pers cēlāverant|celo|v3p,plpf . »','"He was as big as a mountain; the comrades, who had caught sight of him from far off, had hidden themselves in the farthest part of the cave."'],
['« Cyclōps|cyclops|nom,decl3 ovēs|ovis|accpl,decl3 in|in|adacc antrum|antrum|acc,adacc ēgit|ago|v3s,perf et|et|conj saxō|saxum|abl,ablmeans ingentī|ingens|adj,abl,decl3 , quod|qui|acc,rel vīgintī|viginti|num hominēs|homo|nompl,decl3 movēre|moveo|inf nōn|non|conj poterant|possum|poss,impf,v3p , exitum|exitus|acc,decl4 clausit|claudo|v3s,perf . »','"The Cyclops drove the sheep into the cave and closed the way out with a huge rock, which twenty men could not move."'],
['« Tum|tum| ignem|ignis|acc,decl3 fēcit|facio|v3s,perf et|et|conj Graecōs|graecus|accpl in|in|inabl angulō|angulus|inabl cōnspicātus|conspicor|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass : ‹ Quī|qui|nompl estis|sum|esse,v2p , hospitēs|hospes|voc,decl3 ? Unde|unde| vēnistis|venio|v2p,perf ? › clāmāvit|clamo|v3s,perf vōce|vox|abl,ablmeans,decl3 terribilī|terribilis|adj,abl,decl3 . »','"Then he made a fire and caught sight of the Greeks in the corner: \'Who are you, strangers? Where have you come from?\' he shouted in a terrifying voice."'],
['« Ulixēs|ulixes|nom,decl3 , etsī|etsi|etsi ipse|ipse|nom quoque|quoque| timēbat|timeo|v3s,impf , prō|pro|prepabl sociīs|socius|ablpl,prepabl locūtus|loquor|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass : ‹ Graecī|graecus|nompl sumus|sum|esse,v1p ; ā|ab|prepabl Trōiā|troia|abl,prepabl profectī|proficiscor|dep,perf,perfpass,nompl,deptemp , viam|via|acc domum|domus|acc,domus āmīsimus|amitto|v1p,perf . › »','"Ulysses, although he too was afraid, spoke for his comrades: \'We are Greeks; we set out from Troy and have lost the way home.\'"'],
['« ‹ Ā|ab|prepabl tē|tu|abl,pers,prepabl auxilium|auxilium|acc petimus|peto|v1p ; deōs|deus|accpl verēre|vereor|imp,dep,depimp , quī|qui|nompl,rel hospitēs|hospes|accpl,decl3 dēfendunt|defendo|v3p ! › »','"\'We ask you for help; respect the gods, who protect strangers!\'"'],
['« Cyclōps|cyclops|nom,decl3 rīsit|rideo|v3s,perf : ‹ Ego|ego|nom,pers nec|nec|conj deōs|deus|accpl nec|nec|conj hominēs|homo|accpl,decl3 vereor|vereor|dep,v1s ; Neptūnus|neptunus|nom enim|enim| pater|pater|nom,decl3 meus|meus|adj est|sum|esse . › »','"The Cyclops laughed: \'I fear neither gods nor men; for Neptune is my father.\'"'],
['« Subitō|subito| duōs|duo|num,accpl sociōs|socius|accpl manibus|manus|ablpl,ablmeans,decl4 cēpit|capio|v3s,perf et|et|conj ad|ad|adacc saxum|saxum|acc,adacc iēcit|iacio|v3s,perf ; ita|ita| ambō|ambo|num,nompl mortuī|morior|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass , et|et|conj Cyclōps|cyclops|nom,decl3 eōs|is|accpl,isea vorāvit|voro|v3s,perf . »','"Suddenly he seized two comrades in his hands and threw them against the rock; so both died, and the Cyclops devoured them."'],
['« Graecī|graecus|nompl , quī|qui|nompl,rel tantum|tantus|adj,acc scelus|scelus|acc,neut3 numquam|numquam| vīderant|video|v3p,plpf , flēbant|fleo|v3p,impf et|et|conj manūs|manus|accpl,decl4 ad|ad|adacc caelum|caelum|acc,adacc tendēbant|tendo|v3p,impf , sed|sed|conj nihil|nihil|acc facere|facio|inf poterant|possum|poss,impf,v3p . »','"The Greeks, who had never seen such a crime, were weeping and stretching their hands towards the sky, but they could do nothing."'],
['« Ulixēs|ulixes|nom,decl3 gladium|gladius|acc iam|iam| tenēbat|teneo|v3s,impf et|et|conj Cyclōpem|cyclops|acc,decl3 dormientem|dormio|acc,ptcpres interficere|interficio|inf cōnābātur|conor|dep,impf,v3s,deptemp , sed|sed|conj subitō|subito| cōgitāvit|cogito|v3s,perf : ‹ Sī|si| eum|is|acc,isea nunc|nunc| necābō|neco|v1s,fut , nēmō|nemo|nom ex|ex|prepabl nōbīs|nos|abl,pers,prepabl ex|ex|prepabl antrō|antrum|abl,prepabl exīre|exeo|inf poterit|possum|poss,fut,v3s : saxum|saxum|acc enim|enim| movēre|moveo|inf nōn|non|conj possumus|possum|poss,v1p . › »','"Ulysses was already holding his sword and was trying to kill the sleeping Cyclops, but suddenly he thought: \'If I kill him now, none of us will be able to get out of the cave: for we cannot move the rock.\'"'],
['« Itaque|itaque| gladium|gladius|acc dēposuit|depono|v3s,perf et|et|conj tōtam|totus|adj,acc noctem|nox|acc,time,decl3 cum|cum|prepabl sociīs|socius|ablpl,prepabl maerēbat|maereo|v3s,impf . »','"So he put down his sword and spent the whole night grieving with his comrades."'],
['Claudia|claudia|nom oculōs|oculus|accpl manibus|manus|ablpl,ablmeans,decl4 tegit|tego|v3s : « Ō|o| fābulam|fabula|acc terribilem|terribilis|adj,acc,decl3 ! » Mārcus|marcus|nom autem|autem| : « Nōlī|nolo|imp,noli verērī|vereor|inf,dep , soror|soror|voc,decl3 ! Ulixēs|ulixes|nom,decl3 Cyclōpem|cyclops|acc,decl3 vincet|vinco|v3s,fut ; ego|ego|nom,pers putō|puto|v1s Ulixem|ulixes|acc,decl3,indst effugitūrum|effugio|futptc,acc,futinf,inf6,indst esse|sum|inf,futinf,inf6,indst . »','Claudia covers her eyes with her hands: "What a terrifying story!" But Marcus: "Don\'t be afraid, sister! Ulysses will beat the Cyclops; I think Ulysses will escape."']],
comp:[
['Quālis erat Cyclōps?',['Ingēns, cum ūnō oculō in fronte.','Parvus, cum duōbus oculīs in fronte.','Pulcher et benignus, sīcut hospes.'],'v:cyclops'],
['Quōmodo Cyclōps exitum clausit?',['Saxō ingentī.','Iānuā ligneā.','Fūnibus.'],'v:exitus'],
['Quid Ulixēs ā Cyclōpe petīvit?',['Auxilium.','Cāseum.','Nāvem.'],'v:auxilium'],
['Quis est pater Cyclōpis?',['Neptūnus.','Iuppiter.','Ulixēs.'],'v:neptunus'],
['Cūr Ulixēs Cyclōpem nōn necāvit?',['Saxum ab exitū movēre nōn poterant.','Gladium in nāve relīquerat.','Cyclōps nōn dormiēbat.'],'v:neco']],
form:[
['Ulixēs prō sociīs ___ est.',['locūtus','loquēns','loquī'],'g:deptemp','Ulysses spoke for his comrades.'],
['Sociī Cyclōpem procul cōnspicātī ___.',['erant','erat','eram'],'g:deptemp','The comrades had caught sight of the Cyclops from far off.'],
['" Deōs ___, Cyclōps! "',['verēre','verērī','verētur'],'g:depimp','"Respect the gods, Cyclops!"'],
['Putō Ulixem ___ esse.',['effugitūrum','effūgisse','effugere'],'g:inf6','I think Ulysses will escape.']],
prod:[
['Quid Ulixēs fēcit? (loquī)',[['locutus']],'Ulixēs prō sociīs locūtus est.','g:deptemp','What did Ulysses do?'],
['Quid factum est duōbus sociīs? (morī)',[['mortui']],'Duo sociī mortuī sunt.','g:deptemp','What happened to two of the comrades?'],
['Quid Mārcus putat?',[['effugiturum']],'Mārcus putat Ulixem effugitūrum esse.','g:inf6','What does Marcus think?']]},

{title:'Nēmō',svg:SVG25c,
sents:[
['« Māne|mane| Cyclōps|cyclops|nom,decl3 ignem|ignis|acc,decl3 iterum|iterum| fēcit|facio|v3s,perf , duōs|duo|num,accpl aliōs|alius|adj,accpl sociōs|socius|accpl vorāvit|voro|v3s,perf , deinde|deinde| cum|cum|prepabl ovibus|ovis|ablpl,prepabl,decl3 ēgressus|egredior|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass ; exitum|exitus|acc,decl4 autem|autem| saxō|saxum|abl,ablmeans iterum|iterum| clausit|claudo|v3s,perf . »','"In the morning the Cyclops made a fire again, devoured two more comrades, then went out with the sheep; but he closed the exit with the rock again."'],
['« Ulixēs|ulixes|nom,decl3 interim|interim| cōnsilium|consilium|acc cēpit|capio|v3s,perf : in|in|inabl antrō|antrum|inabl pālum|palus|acc longum|longus|adj,acc invēnerat|invenio|v3s,plpf , quem|qui|acc,rel cum|cum|prepabl sociīs|socius|ablpl,prepabl acuere|acuo|inf coepit|coepi|v3s,perf,coepi . »','"Meanwhile Ulysses made a plan: in the cave he had found a long stake, which he began to sharpen with his comrades."'],
['« ‹ Hōc|hic|abl,hic pālō|palus|abl,ablmeans , › inquit|inquit|v3s , ‹ Cyclōpem|cyclops|acc,decl3 caecum|caecus|adj,acc faciēmus|facio|v1p,fut ; ille|ille|nom caecus|caecus|adj nōs|nos|acc,pers vidēre|video|inf nōn|non|conj poterit|possum|poss,fut,v3s , et|et|conj nōs|nos|nom,pers ex|ex|prepabl antrō|antrum|abl,prepabl ēgrediēmur|egredior|dep,fut,v1p,deptemp . › »','"\'With this stake,\' he said, \'we shall make the Cyclops blind; blind, he will not be able to see us, and we shall get out of the cave.\'"'],
['« Vesperī|vesperi| Cyclōps|cyclops|nom,decl3 revertitur|reverto|dep,v3s ; Ulixēs|ulixes|nom,decl3 eī|is|dat,isea vīnum|vinum|acc dulce|dulcis|adj,acc,decl3 dat|do|v3s , quod|qui|acc,rel ā|ab|prepabl nāve|navis|abl,prepabl,decl3 sēcum|se|abl,pers attulerat|affero|v3s,plpf . »','"In the evening the Cyclops comes back; Ulysses gives him sweet wine, which he had brought with him from the ship."'],
['« Cyclōps|cyclops|nom,decl3 , quī|qui|nom,rel numquam|numquam| tāle|talis|adj,acc,decl3 vīnum|vinum|acc biberat|bibo|v3s,plpf , laetus|laetus|adj ‹ Dā|do|imp mihi|ego|dat,pers plūs|multus|comp,compirr ! › inquit|inquit|v3s , ‹ et|et|conj dīc|dico|imp mihi|ego|dat,pers nōmen|nomen|acc,neut3 tuum|tuus|adj,acc : dōnum|donum|acc tibi|tu|dat,pers polliceor|polliceor|dep,v1s . › »','"The Cyclops, who had never drunk such wine, said happily: \'Give me more! And tell me your name: I promise you a present.\'"'],
['« Ulixēs|ulixes|nom,decl3 respondit|respondeo|v3s,perf : ‹ Nōmen|nomen|nom,neut3 mihi|ego|dat,pers est|sum|esse Nēmō|nemo|nom . › Cyclōps|cyclops|nom,decl3 : ‹ Nēminem|nemo|acc post|post|adacc omnēs|omnis|accpl,adacc,decl3 edam|edo|v1s,fut : hoc|hic|acc,hic dōnum|donum|acc tibi|tu|dat,pers pollicitus|polliceor|dep,perf,perfpass,nom,deptemp sum|sum|esse,v1s,perfpass ! › »','"Ulysses replied: \'My name is Nobody.\' The Cyclops: \'I shall eat Nobody after all the others: that is the present I have promised you!\'"'],
['« Brevī|brevi| Cyclōps|cyclops|nom,decl3 vīnō|vinum|abl,ablmeans victus|vinco|perf,pass,perfpass,nom in|in|adacc terram|terra|acc,adacc cecidit|cado|v3s,perf et|et|conj dormīre|dormio|inf coepit|coepi|v3s,perf,coepi ; tum|tum| Ulixēs|ulixes|nom,decl3 sociōs|socius|accpl hortātus|hortor|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass : ‹ Nunc|nunc| pālum|palus|acc in|in|inabl igne|ignis|inabl,decl3 calefacite|calefacio|impl et|et|conj mē|ego|acc,pers sequiminī|sequor|impl,dep,depimp ! › »','"Soon, overcome by the wine, the Cyclops fell to the ground and began to sleep; then Ulysses urged on his comrades: \'Now heat the stake in the fire and follow me!\'"'],
['« Pālum|palus|acc ārdentem|ardeo|acc,ptcpres in|in|adacc oculum|oculus|acc,adacc Cyclōpis|cyclops|gen,decl3 īnfīxērunt|infigo|v3p,perf ; ille|ille|nom clāmōrem|clamor|acc,decl3 terribilem|terribilis|adj,acc,decl3 sustulit|tollo|v3s,perf , et|et|conj complūrēs|complures|adj,nompl,decl3 Cyclōpēs|cyclops|nompl,decl3 , quī|qui|nompl,rel in|in|inabl montibus|mons|ablpl,inabl,decl3 vīcīnīs|vicinus|adj,ablpl habitābant|habito|v3p,impf , ad|ad|adacc antrum|antrum|acc,adacc cucurrērunt|curro|v3p,perf . »','"They drove the glowing stake into the Cyclops\' eye; he let out a terrifying shout, and several Cyclopes who lived in the neighbouring mountains ran to the cave."'],
['« ‹ Quid|quis|quis pateris|patior|dep,v2s , Polyphēme|polyphemus|voc ? › clāmāvērunt|clamo|v3p,perf ; ‹ Quis|quis|quis tē|tu|acc,pers necāre|neco|inf cōnātur|conor|dep,v3s ? › »','"\'What are you suffering, Polyphemus?\' they shouted. \'Who is trying to kill you?\'"'],
['« Polyphēmus|polyphemus|nom ex|ex|prepabl antrō|antrum|abl,prepabl respondit|respondeo|v3s,perf : ‹ Nēmō|nemo|nom mē|ego|acc,pers necāre|neco|inf cōnātur|conor|dep,v3s , amīcī|amicus|voc ! Nēmō|nemo|nom mē|ego|acc,pers vulnerāvit|vulnero|v3s,perf ! › »','"Polyphemus answered from the cave: \'Nobody is trying to kill me, friends! Nobody has wounded me!\'"'],
['« Illī|ille|nompl autem|autem| putāvērunt|puto|v3p,perf eum|is|acc,isea,indst ā|ab|agent deō|deus|abl,agent pūnītum|punio|perf,pass,perfpass,acc,inf6,indst esse|sum|inf,perfpass,inf6,indst : ‹ Sī|si| nēmō|nemo|nom tē|tu|acc,pers vulnerāvit|vulnero|v3s,perf , nōs|nos|nom,pers tibi|tu|dat,pers auxilium|auxilium|acc ferre|fero|inf nōn|non|conj possumus|possum|poss,v1p ; patere|patior|imp,dep,depimp fortiter|fortiter|adv ! › Et|et|conj abiērunt|abeo|v3p,perf . »','"But they thought that he had been punished by a god: \'If nobody has wounded you, we cannot bring you help; bear it bravely!\' And they went away."'],
['Gāius|gaius|nom rīdet|rideo|v3s : « Callidus|callidus|adj erat|sum|esse,impf Ulixēs|ulixes|nom,decl3 ! Cyclōps|cyclops|nom,decl3 putābat|puto|v3s,impf sē|se|acc,pers,indst ab|ab|agent hominibus|homo|ablpl,agent,decl3 numquam|numquam| victum|vinco|supine,acc,futinf,inf6,indst īrī|eo|inf,pass,futinf,inf6,indst . »','Gaius laughs: "Ulysses was clever! The Cyclops thought that he would never be beaten by men."']],
comp:[
['Quid Ulixēs in antrō invēnerat?',['Pālum longum.','Gladium novum.','Fūnem.'],'g:plpf'],
['Quid Ulixēs Cyclōpī dedit?',['Vīnum dulce.','Cāseum.','Agnum.'],'v:vinum'],
['Quod nōmen sibi dedit Ulixēs?',['Nēmō.','Polyphēmus.','Neptūnus.'],'v:nemo'],
['Quid Cyclōps Ulixī pollicitus est?',['Nēminem post omnēs edere.','Eum ex antrō līberāre.','Eī vīnum dulce dare.'],'v:polliceor'],
['Cūr cēterī Cyclōpēs abiērunt?',['Putāvērunt Polyphēmum ā deō pūnītum esse.','Ulixem et sociōs eius valdē timēbant.','Dormīre volēbant, nam nox erat.'],'g:inf6']],
form:[
['Ulixēs sociōs hortātus ___.',['est','sunt','erat'],'g:deptemp','Ulysses urged on his comrades.'],
['Nōs ex antrō ___.',['ēgrediēmur','ēgredimur','ēgressī sumus'],'g:deptemp','We shall get out of the cave.'],
['Putāvērunt eum ā deō pūnītum ___.',['esse','īrī','fuisse'],'g:inf6','They thought he had been punished by a god.'],
['Cyclōps putābat sē numquam victum ___.',['īrī','esse','īre'],'g:inf6','The Cyclops thought he would never be beaten.'],
['" ___ fortiter, Polyphēme! "',['Patere','Patī','Patitur'],'g:depimp','"Bear it bravely, Polyphemus!"']],
prod:[
['Quid Cyclōps Ulixī prōmīsit? (pollicērī)',[['pollicitus']],'Cyclōps dōnum Ulixī pollicitus est.','g:deptemp','What did the Cyclops promise Ulysses?'],
['Quid putāvērunt cēterī Cyclōpēs?',[['punitum','esse']],'Putāvērunt eum ā deō pūnītum esse.','g:inf6','What did the other Cyclopes think?'],
['Quid sociī facere coepērunt?',[['coeperunt']],'Sociī pālum acuere coepērunt.','g:coepi','What did the comrades begin to do?']]},

{title:'Ex antrō',svg:SVG25d,
sents:[
['« Māne|mane| Polyphēmus|polyphemus|nom caecus|caecus|adj saxum|saxum|acc ab|ab|prepabl exitū|exitus|abl,prepabl,decl4 remōvit|removeo|v3s,perf et|et|conj ibi|ibi| sēdit|sedeo|v3s,perf ; manibus|manus|ablpl,ablmeans,decl4 ovēs|ovis|accpl,decl3 tangēbat|tango|v3s,impf , quae|qui|nompl,rel ex|ex|prepabl antrō|antrum|abl,prepabl ēgrediēbantur|egredior|dep,impf,v3p,deptemp , nam|nam| Graecōs|graecus|accpl capere|capio|inf volēbat|volo|v3s,impf,volo . »','"In the morning the blind Polyphemus moved the rock away from the exit and sat there; he felt with his hands the sheep that were going out of the cave, for he wanted to catch the Greeks."'],
['« Sed|sed|conj Ulixēs|ulixes|nom,decl3 , quī|qui|nom,rel numquam|numquam| cōnsiliō|consilium|abl carēbat|careo|v3s,impf , sociōs|socius|accpl sub|sub|prepabl ventribus|venter|ablpl,prepabl,decl3 ovium|ovis|gen,decl3 ligāverat|ligo|v3s,plpf ; ipse|ipse|nom sub|sub|prepabl maximō|magnus|adj,abl,sup ariete|aries|abl,prepabl,decl3 latēbat|lateo|v3s,impf , lānam|lana|acc eius|is|gen,isea manibus|manus|ablpl,ablmeans,decl4 amplexus|amplector|dep,perf,perfpass,nom,deptemp . »','"But Ulysses, who never lacked a plan, had tied his comrades under the bellies of the sheep; he himself lay hidden under the biggest ram, clasping its wool with his hands."'],
['« Ita|ita| omnēs|omnis|adj,nompl,decl3 ex|ex|prepabl antrō|antrum|abl,prepabl ēgressī|egredior|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass ; Cyclōps|cyclops|nom,decl3 autem|autem| arietem|aries|acc,decl3 tangēns|tango|nom,ptcpres : ‹ Cūr|cur| tam|tam| lentē|lente|adv ēgrederis|egredior|dep,v2s , ariēs|aries|voc,decl3 ? Num|num2| tū|tu|nom,pers quoque|quoque| dominum|dominus|acc tuum|tuus|adj,acc maerēs|maereo|v2s ? › »','"So they all got out of the cave; but the Cyclops, touching the ram, said: \'Why are you going out so slowly, ram? Surely you aren\'t grieving for your master too?\'"'],
['« Graecī|graecus|nompl ad|ad|adacc lītus|litus|acc,adacc,neut3 cucurrērunt|curro|v3p,perf et|et|conj ovēs|ovis|accpl,decl3 in|in|adacc nāvēs|navis|accpl,adacc,decl3 trāxērunt|traho|v3p,perf ; sociī|socius|nompl , quī|qui|nompl,rel nāvēs|navis|accpl,decl3 custōdiēbant|custodio|v3p,impf , gaudēbant|gaudeo|v3p,impf et|et|conj lacrimābant|lacrimo|v3p,impf , nam|nam| amīcōs|amicus|accpl,indst mortuōs|morior|dep,perf,perfpass,accpl,inf6,indst esse|sum|inf,perfpass,inf6,indst putāverant|puto|v3p,plpf . »','"The Greeks ran to the shore and dragged the sheep into the ships; the comrades who were guarding the ships were rejoicing and weeping, for they had thought that their friends were dead."'],
['« Ubi|ubi| nāvēs|navis|nompl,decl3 ā|ab|prepabl lītore|litus|abl,prepabl,neut3 profectae|proficiscor|dep,perf,perfpass,nompl,deptemp sunt|sum|esse,perfpass , Ulixēs|ulixes|nom,decl3 Cyclōpem|cyclops|acc,decl3 dērīdēre|derideo|inf nōn|non|conj dubitāvit|dubito|v3s,perf : ‹ Nōn|non|conj Nēmō|nemo|nom tē|tu|acc,pers vulnerāvit|vulnero|v3s,perf , sed|sed|conj Ulixēs|ulixes|nom,decl3 , rēx|rex|nom,decl3 Ithacae|ithaca|gen ! › »','"When the ships had set out from the shore, Ulysses did not hesitate to mock the Cyclops: \'It wasn\'t Nobody who wounded you, but Ulysses, king of Ithaca!\'"'],
['« Cyclōps|cyclops|nom,decl3 īrātus|iratus|adj ingēns|ingens|adj,acc,decl3 saxum|saxum|acc in|in|adacc mare|mare|acc,adacc,neut3 iēcit|iacio|v3s,perf , et|et|conj magnī|magnus|adj,nompl flūctūs|fluctus|nompl,decl4 nāvem|navis|acc,decl3 agitāvērunt|agito|v3p,perf . ‹ Ō|o| stulte|stultus|voc ! › clāmāvērunt|clamo|v3p,perf sociī|socius|nompl , ‹ Tacē|taceo|imp ! Nōlī|nolo|imp,noli eum|is|acc,isea iterum|iterum| vocāre|voco|inf ! › »','"The angry Cyclops threw a huge rock into the sea, and great waves tossed the ship. \'You fool!\' shouted the comrades. \'Be quiet! Don\'t call him again!\'"'],
['« Tum|tum| Polyphēmus|polyphemus|nom patrem|pater|acc,decl3 Neptūnum|neptunus|acc precātus|precor|dep,perf,perfpass,nom,deptemp est|sum|esse,perfpass : ‹ Pater|pater|voc,decl3 , Ulixem|ulixes|acc,decl3 pūnī|punio|imp ! Diū|diu| per|per| maria|mare|accpl,neut3 errāre|erro|inf dēbet|debeo|v3s ! › »','"Then Polyphemus prayed to his father Neptune: \'Father, punish Ulysses! He must wander over the seas for a long time!\'"'],
['Gāius|gaius|nom librum|liber|acc claudit|claudo|v3s : « Hīc|hic2| prīma|primus|adj,ordn pars|pars|nom,decl3 fābulae|fabula|gen fīnītur|finio|pass3 ; reliqua|reliquus|adj,accpl crās|cras| legam|lego|v1s,fut . »','Gaius closes the book: "Here the first part of the story ends; I shall read the rest tomorrow."'],
['Mārcus|marcus|nom : « Nōlī|nolo|imp,noli dēsinere|desino|inf ! Perge|pergo|imp legere|lego|inf , Gāī|gaius|voc ! Ulixēsne|ulixes|nom,decl3,ne domum|domus|acc,domus perveniet|pervenio|v3s,fut ? »','Marcus: "Don\'t stop! Go on reading, Gaius! Will Ulysses get home?"'],
['Avus|avus|nom , quī|qui|nom,rel tōtam|totus|adj,acc nārrātiōnem|narratio|acc,decl3 tacitus|tacitus|adj audīverat|audio|v3s,plpf , rīdet|rideo|v3s : « Ulixēs|ulixes|nom,decl3 post|post|adacc multōs|multus|adj,accpl annōs|annus|accpl,adacc domum|domus|acc,domus perventūrus|pervenio|futptc,nom est|sum|esse ; sed|sed|conj crās|cras| plūra|multus|comp,compirr,accpl audiētis|audio|v2p,fut . Nunc|nunc| dormītum|dormio|supine,acc īte|eo|impl ! »','Grandfather, who had listened to the whole story in silence, laughs: "Ulysses is going to get home after many years; but tomorrow you will hear more. Now off you go to sleep!"'],
['Līberī|liberi|nompl , etsī|etsi|etsi invītī|invitus|adj,nompl , surgunt|surgo|v3p et|et|conj cubitum|cubo|supine,acc eunt|eo|v3p ; Ferōx|ferox|nom eōs|is|accpl,isea sequitur|sequor|dep,v3s .','The children, although unwilling, get up and go to bed; Ferox follows them.']],
comp:[
['Cūr Polyphēmus ovēs manibus tangēbat?',['Graecōs capere volēbat.','Ovēs numerāre volēbat.','Frīgidus erat.'],'v:tango'],
['Quōmodo sociī ex antrō ēgressī sunt?',['Sub ventribus ovium ligātī.','Saxum ab exitū remōvērunt.','Cyclōpem dormientem necāvērunt.'],'g:deptemp'],
['Quid putāverant sociī quī nāvēs custōdiēbant?',['Amīcōs mortuōs esse.','Amīcōs domum redīsse.','Cyclōpem bonum esse.'],'g:inf6'],
['Quid Ulixēs ē nāve clāmāvit?',['Nōmen suum vērum.','Nōmen Neptūnī.','Nihil.'],'v:derideo'],
['Quid Polyphēmus precātus est?',['"Pater, Ulixem pūnī!"','"Pater, dā mihi oculum novum!"','"Pater, servā Ulixem!"'],'v:precor'],
['Quid līberī tandem faciunt?',['Cubitum eunt.','Fābulam legunt.','In hortō lūdunt.'],'g:supine']],
form:[
['Ovēs ex antrō ___.',['ēgrediēbantur','ēgrediēbātur','ēgredientur'],'g:deptemp','The sheep were going out of the cave.'],
['Cūr tam lentē ___, ariēs?',['ēgrederis','ēgreditur','ēgredī'],'g:deptemp','Why are you going out so slowly, ram?'],
['Sociī amīcōs mortuōs ___ putāverant.',['esse','īrī','fuisse'],'g:inf6','The comrades had thought their friends were dead.'],
['Polyphēmus Neptūnum precātus ___.',['est','erat','sunt'],'g:deptemp','Polyphemus prayed to Neptune.']],
prod:[
['Quid Ulixēs sub ariete fēcit? (amplectī)',[['amplexus']],'Ulixēs lānam arietis amplexus est.','g:deptemp','What did Ulysses do under the ram?'],
['Quid putāverant sociī?',[['mortuos','esse']],'Sociī amīcōs mortuōs esse putāverant.','g:inf6','What had the comrades thought?'],
['Dīc Gāiō: "Go on reading!"',[['perge']],'Perge legere, Gāī!','g:imp','Tell Gaius: "Go on reading!"']]}
]}
});

Object.assign(M.cards,{
dp:{t:'Deponent verbs in every tense; the six infinitives',h:`<p>A <b class="lat">verbum dēpōnēns</b> has passive forms but an active meaning, in every tense:</p>
<table class="par lat"><tr><th></th><th>loquī</th><th>sequī</th></tr><tr><td>praes.</td><td>loquitur</td><td>sequuntur</td></tr><tr><td>imperf.</td><td>loquēbātur</td><td>sequēbantur</td></tr><tr><td>fut.</td><td>loquētur</td><td>sequentur</td></tr><tr><td>perf.</td><td>locūtus est</td><td>secūtī sunt</td></tr><tr><td>plūsq.</td><td>locūtus erat</td><td>secūtī erant</td></tr><tr><td>imper.</td><td>loquere! loquiminī!</td><td>sequere! sequiminī!</td></tr></table>
<p>The <b class="lat">sex īnfīnītīvī</b>:</p>
<table class="par lat"><tr><th></th><th>āctīvum</th><th>passīvum</th></tr><tr><td>praes.</td><td>vincere</td><td>vincī</td></tr><tr><td>perf.</td><td>vīcisse</td><td>victum esse</td></tr><tr><td>fut.</td><td>victūrum esse</td><td>victum īrī</td></tr></table>
<p>A deponent has three: <span class="lat">loquī, locūtum esse, locūtūrum esse</span>.</p>
<p><b class="lat">coepisse</b> (began) has only perfect forms: <span class="lat">legere coepit</span>.</p>`}});
Object.assign(M.ck,{deptemp:'dp',depimp:'dp',inf6:'dp',coepi:'dp'});
M.pairs.push(
['Ulysses spoke.','Ulixēs locūtus est.','Ulixēs loquitur.','g:deptemp','locūtus est = spoke (perfect); loquitur = speaks.'],
['Follow me, comrades!','Sequiminī mē, sociī!','Sequimur mē, sociī!','g:depimp','sequiminī = follow! (to several); sequimur = we follow.'],
['They thought he had been punished.','Putāvērunt eum pūnītum esse.','Putāvērunt eum pūnītum īrī.','g:inf6','pūnītum esse = to have been punished; pūnītum īrī = to be going to be punished.']);
M.trans.push(
['Put it in the perfect: "the comrades follow".','Sociī sequuntur.',['Sociī secūtī sunt.'],'g:deptemp'],
['Make it a command to several: "you follow".','Sequiminī.',['Sequiminī!'],'g:depimp'],
['Future active infinitive: "I think he will escape".','Putō eum effugere.',['Putō eum effugitūrum esse.'],'g:inf6']);
})();
