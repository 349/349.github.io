/* Latina Viva: Catullus 3 (Tesserae catullus.carmina) and Psalm 1 (Vulgate, Weber, via Tesserae). Macrons added; intros and translations original. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A||!M.br)return;
const {fig,sky}=A;
const B=k=>M.br.find(b=>b.k===k);
const SVGcat=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A young woman with reddened eyes holds an empty hand out; a small sparrow lies still on a cushion">${sky('lbct','#e8d0c8','#f8ecea')}<rect y="240" width="800" height="100" fill="#8a6a5a"/><rect x="420" y="200" width="140" height="24" rx="10" fill="#c0392b"/><ellipse cx="490" cy="196" rx="22" ry="10" fill="#8a6a4a"/><circle cx="508" cy="192" r="6" fill="#8a6a4a"/>${fig(320,110,.62,'#8e44ad','#e0b48e','#3b2a20')}</svg>`;
const SVGps1=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A green tree planted by streams of water bears fruit; on the other side, dust blows away in the wind">${sky('lbps1','#cfe6f2','#f6fbff')}<rect y="240" width="800" height="100" fill="#8a9a4a"/><path d="M0 290 Q200 270 400 300" stroke="#4a8ab0" stroke-width="16" fill="none"/><rect x="190" y="130" width="20" height="120" fill="#6a4a2a"/><circle cx="200" cy="110" r="70" fill="#3d7a3d"/>${[170,220,240].map((x,i)=>`<circle cx="${x}" cy="${100+i*15}" r="7" fill="#c0392b"/>`).join('')}${[520,560,600,640,680,720].map((x,i)=>`<circle cx="${x}" cy="${200-i*12}" r="${4-i*.4}" fill="#b0a080"/>`).join('')}</svg>`;

Object.assign(M.lex,{
lugeo:['lūgeō, lūgēre','dolēre, flēre (dē mortuō)','mourn'],
usque:['usque','semper, sine fīne; usque ad = ad ipsum','continually; all the way'],
venus:['Venus, -eris f.','dea amōris; Venerēs (pl.) = amōrēs, grātiae','Venus; the Graces of love'],
cupido:['Cupīdō, -inis m.','deus amōris, fīlius Veneris','Cupid'],
venustus:['venustus, -a, -um','pulcher, lepidus','charming'],
deliciae:['dēliciae, -ārum f.','id quod aliquem dēlectat','darling, delight'],
mellitus:['mellītus, -a, -um','dulcis ut mel','honey-sweet'],
circumsilio:['circumsiliō, circumsilīre','circum salīre','hop about'],
pipio:['pīpiō, pīpiāre','(dē avibus) cantāre','chirp'],
tenebricosus:['tenebricōsus, -a, -um','plēnus tenebrārum','dark, gloomy'],
nego:['negō, negāre','dīcere nōn','deny, say … not'],
orcus:['Orcus, -ī m.','deus mortuōrum; locus mortuōrum','Orcus, the underworld'],
bellus:['bellus, -a, -um','pulcher, lepidus','pretty'],
misellus:['misellus, -a, -um','miser et parvus','poor little'],
turgidulus:['turgidulus, -a, -um','paulum tumidus','a little swollen'],
ocellus:['ocellus, -ī m.','oculus parvus (cum amōre)','little eye'],
hendecasyllabus:['hendecasyllabus, -ī m.','versus ūndecim syllabārum','hendecasyllable'],
impius:['impius, -a, -um','nōn pius, scelestus','wicked'],
cathedra:['cathedra, -ae f.','sella','chair, seat'],
pestilentia:['pestilentia, -ae f.','morbus quī multōs necat; (in Psalmō I) hominēs quī aliōs corrumpunt','plague; (Psalm 1) scoffers'],
meditor:['meditor, meditārī','cōgitāre, sēcum dīcere','meditate'],
planto:['plantō, plantāre','in terrā pōnere ut crēscat','plant'],
secus:['secus + acc.','iūxtā, prope','beside'],
decursus:['dēcursus, -ūs m.','cursus aquae dēscendentis','stream'],
defluo:['dēfluō, dēfluere','dēorsum fluere, cadere','fall off, wither'],
quicumque:['quīcumque, quaecumque, quodcumque','omnis quī','whoever, whatever'],
prospero:['prosperō, prosperāre','fēlīciter ēvenīre facere','make prosper'],
proicio:['prōiciō, prōicere','prō sē iacere, abicere','throw away'],
ideo:['ideō','itaque, propter id','therefore'],
resurgo:['resurgō, resurgere','iterum surgere','rise again, stand'],
iudicium:['iūdicium, -ī n.','sententia iūdicis','judgement'],
iustus:['iūstus, -a, -um','quī iūs servat, bonus','just, righteous'],
});

const T=(l,e)=>[l,e];
B('carmina1').parts.push({title:'Passer mortuus (Catullus)',cap0:34,svg:SVGcat,
sents:[
T('Catullus|catullus|nom , dē|de|prepabl quō|qui|abl,rel avus|avus|nom Gāiō|gaius|dat nārrāvit|narro|v3s,perf , passerem|passer|acc,decl3 puellae|puella|gen suae|suus|adj,gen,suus mortuum|mortuus|adj,acc hīs|hic|ablpl,hic hendecasyllabīs|hendecasyllabus|ablpl,ablmeans flēvit|fleo|v3s,perf :','Catullus, about whom Grandfather told Gaius, mourned his girl\'s dead sparrow in these hendecasyllables:'),
T('Lūgēte|lugeo|impl , ō|o| Venerēs|venus|voc,decl3 Cupīdinēsque|cupido|voc,decl3,que , / et|et|conj quantum|quantus|adj,nom est|sum|esse hominum|homo|gen,decl3,partgen venustiōrum|venustus|adj,comp,gen ! / Passer|passer|nom,decl3 mortuus|morior|dep,deptemp,perfpass,nom est|sum|esse,perfpass meae|meus|adj,gen puellae|puella|gen ,','Mourn, you Venuses and Cupids, and all the more charming people there are! My girl\'s sparrow is dead,'),
T('passer|passer|nom,decl3 , dēliciae|deliciae|nompl meae|meus|adj,gen puellae|puella|gen , / quem|qui|acc,rel plūs|plus| illa|ille|nom oculīs|oculus|ablpl,abldeg suīs|suus|adj,ablpl,suus amābat|amo|v3s,impf ;','the sparrow, my girl\'s darling, whom she loved more than her own eyes;'),
T('nam|nam| mellītus|mellitus|adj,nom erat|sum|esse,impf , suamque|suus|adj,acc,suus,que nōrat|nosco|v3s,plpf / ipsa|ipse|acc tam|tam| bene|bene| quam|quam3| puella|puella|nom mātrem|mater|acc,decl3 , / nec|neque| sēsē|se|acc,pers ā|ab|prepabl gremiō|gremium|abl,prepabl illius|ille|gen movēbat|moveo|v3s,impf , / sed|sed|conj circumsiliēns|circumsilio|ptcpres,nom modo|modo| hūc|huc| modo|modo| illūc|illuc| / ad|ad|adacc sōlam|solus|adj,acc,adacc dominam|domina|acc,adacc usque|usque| pīpiābat|pipio|v3s,impf .','for he was honey-sweet, and knew his mistress as well as a girl knows her mother, and he did not move from her lap, but hopping about now here, now there, he kept chirping to his mistress alone.'),
T('Quī|qui|nom,rel nunc|nunc| it|eo|v3s per|per| iter|iter|acc,neut3 tenebricōsum|tenebricosus|adj,acc / illūc|illuc| unde|unde| negant|nego|v3p redīre|redeo|inf,indst quemquam|quisquam|acc,quisquam,indst .','And now he goes along the dark road to that place from which they say no one returns.'),
T('At|at| vōbīs|vos|dat,pers male|male| sit|sum|esse,subjpr , malae|malus|adj,voc tenebrae|tenebrae|voc / Orcī|orcus|gen , quae|qui|nompl,rel omnia|omnis|accpl,decl3 bella|bellus|adj,accpl dēvorātis|devoro|v2p ; / tam|tam| bellum|bellus|adj,acc mihi|ego|dat,pers passerem|passer|acc,decl3 abstulistis|aufero|v2p,perf .','But curses on you, evil darkness of Orcus, who devour all pretty things; such a pretty sparrow you have taken from me.'),
T('Ō|o| factum|facio|ppp,nom male|male| ! Ō|o| miselle|misellus|adj,voc passer|passer|voc,decl3 ! / Tuā|tuus|adj,abl nunc|nunc| operā|opera|abl,ablmeans meae|meus|adj,gen puellae|puella|gen / flendō|fleo|gerund,abl turgidulī|turgidulus|adj,nompl rubent|rubeo|v3p ocellī|ocellus|nompl .','Oh, the wicked deed! Oh, poor little sparrow! Because of you my girl\'s eyes are now red and a little swollen from weeping.'),
T('Nōnne|nonne| Claudia|claudia|nom quoque|quoque| sīc|sic| flēbat|fleo|v3s,impf ? Sed|sed|conj Catullus|catullus|nom , quī|qui|nom,rel puellam|puella|acc suam|suus|adj,acc,suus amābat|amo|v3s,impf , passerem|passer|acc,decl3 cum|cum|prepabl rīsū|risus|abl,prepabl,decl4 et|et|conj lacrimīs|lacrima|ablpl,prepabl simul|simul| laudat|laudo|v3s : vidē|video|imp verba|verbum|accpl parva|parvus|adj,accpl " misellus " , " turgidulus " , " ocellus " .','Didn\'t Claudia weep like this too? But Catullus, who loved his girl, praises the sparrow with a smile and tears at the same time: look at the little words misellus, turgidulus, ocellus.')],
comp:[
['Quis mortuus est?',['Passer puellae.','Canis Catullī.','Pater puellae.'],'v:passer'],
['Quōmodo puella passerem amābat?',['Plūs oculīs suīs.','Nōn multum.','Minus quam canem.'],'g:abldeg'],
['Quō it passer nunc?',['Per iter tenebricōsum illūc unde nēmō redit.','In gremium dominae, ubi semper sedēbat.','Circum puellam, modo hūc modo illūc.'],'v:tenebricosus'],
['Cūr ocellī puellae rubent?',['Flendō.','Quia sōl lūcet.','Quia dormīre nōn potest.'],'g:gerund']],
form:[
['Passer mortuus ___ meae puellae.',['est','erat','sit'],'g:deptemp','My girl\'s sparrow is dead.'],
['Quem plūs illa ___ suīs amābat.',['oculīs','oculōs','oculōrum'],'g:abldeg','Whom she loved more than her own eyes.'],
['Unde negant redīre ___.',['quemquam','quisquam','aliquem'],'g:quisquam','From where they say no one returns.'],
['___ turgidulī rubent ocellī.',['Flendō','Flēre','Flēns'],'g:gerund','From weeping, the little eyes are red and swollen.']],
prod:[
['Quid dīcit poēta prīmō? (lūgēte)',[['lugete']],'Lūgēte, ō Venerēs Cupīdinēsque!','v:lugeo','What does the poet say first?'],
['Quid fēcērunt tenebrae Orcī? (abstulistis)',[['passerem'],['abstulistis']],'Tam bellum mihi passerem abstulistis.','v:aufero','What did the darkness of Orcus do?']]});

B('psalmi').parts.push({title:'Beātus vir (Psalmus I)',cap0:30,svg:SVGps1,
sents:[
T('Prīmus|primus|adj,nom,ordn psalmus|psalmus|nom duās|duo|adj,accpl viās|via|accpl comparat|comparo|v3s : viam|via|acc iūstōrum|iustus|adj,gen et|et|conj viam|via|acc impiōrum|impius|adj,gen .','The first psalm compares two ways: the way of the righteous and the way of the wicked.'),
T('Beātus|beatus|adj,nom vir|vir|nom quī|qui|nom,rel nōn|non| abiit|abeo|v3s,perf in|in|inabl cōnsiliō|consilium|inabl impiōrum|impius|adj,gen , et|et|conj in|in|inabl viā|via|inabl peccātōrum|peccator|gen,decl3 nōn|non| stetit|sto|v3s,perf , et|et|conj in|in|inabl cathedrā|cathedra|inabl pestilentiae|pestilentia|gen nōn|non| sēdit|sedeo|v3s,perf ;','Happy the man who has not walked in the counsel of the wicked, nor stood in the way of sinners, nor sat in the seat of the scoffers;'),
T('sed|sed|conj in|in|inabl lēge|lex|inabl,decl3 Dominī|dominus|gen voluntās|voluntas|nom,decl3 eius|is|gen,isea , et|et|conj in|in|inabl lēge|lex|inabl,decl3 eius|is|gen,isea meditābitur|meditor|dep,v3s,fut diē|dies|abl,time,decl5 ac|atque|conj nocte|nox|abl,time,decl3 .','but his delight is in the law of the Lord, and on his law he will meditate day and night.'),
T('Et|et|conj erit|sum|esse,fut tamquam|tamquam| lignum|lignum|nom quod|qui|nom,rel plantātum|planto|perf,pass,perfpass,nom est|sum|esse,perfpass secus|secus| dēcursūs|decursus|accpl,decl4 aquārum|aqua|gen , quod|qui|nom,rel frūctum|fructus|acc,decl4 suum|suus|adj,acc,suus dabit|do|v3s,fut in|in|inabl tempore|tempus|inabl,neut3 suō|suus|adj,abl,suus ,','And he will be like a tree that is planted beside streams of water, which will give its fruit in its season,'),
T('et|et|conj folium|folium|nom eius|is|gen,isea nōn|non| dēfluet|defluo|v3s,fut ; et|et|conj omnia|omnis|nompl,decl3 quaecumque|quicumque|accpl faciet|facio|v3s,fut prosperābuntur|prospero|pass3,fut .','and its leaf will not wither; and everything he does will prosper.'),
T('Nōn|non| sīc|sic| impiī|impius|adj,nompl , nōn|non| sīc|sic| , sed|sed|conj tamquam|tamquam| pulvis|pulvis|nom,decl3 quem|qui|acc,rel prōicit|proicio|v3s ventus|ventus|nom ā|ab|prepabl faciē|facies|abl,prepabl,decl5 terrae|terra|gen .','Not so the wicked, not so, but they are like dust that the wind throws from the face of the earth.'),
T('Ideō|ideo| nōn|non| resurgent|resurgo|v3p,fut impiī|impius|adj,nompl in|in|inabl iūdiciō|iudicium|inabl , neque|neque| peccātōrēs|peccator|nompl,decl3 in|in|inabl cōnsiliō|consilium|inabl iūstōrum|iustus|adj,gen ; / quoniam|quoniam| nōvit|nosco|v3s,perf Dominus|dominus|nom viam|via|acc iūstōrum|iustus|adj,gen , et|et|conj iter|iter|nom,neut3 impiōrum|impius|adj,gen peribit|pereo|v3s,fut .','Therefore the wicked will not stand in the judgement, nor sinners in the council of the righteous; for the Lord knows the way of the righteous, and the road of the wicked will perish.')],
comp:[
['Quid comparat prīmus psalmus?',['Viam iūstōrum et viam impiōrum.','Diem Dominī et noctem impiōrum.','Lēgem Dominī et lēgem rēgum.'],'v:iustus'],
['Ubi est voluntās virī beātī?',['In lēge Dominī.','In pecūniā.','In cōnsiliō impiōrum.'],'v:lex'],
['Cui similis est vir beātus?',['Lignō plantātō secus dēcursūs aquārum.','Pulverī quem ventus ā faciē terrae prōicit.','Flūminī quod in mare magnum fluit.'],'v:lignum'],
['Cui similēs sunt impiī?',['Pulverī quem prōicit ventus.','Arborī altae prope aquās.','Flūminī quod in mare fluit.'],'v:pulvis']],
form:[
['In lēge eius ___ diē ac nocte.',['meditābitur','meditātur','meditābātur'],'g:fut','On his law he will meditate day and night.'],
['Folium eius nōn ___.',['dēfluet','dēfluit','dēfluat'],'g:fut','Its leaf will not wither.'],
['Omnia quaecumque faciet ___.',['prosperābuntur','prosperant','prosperābunt'],'g:pass3','Everything he does will prosper.'],
['Beātus vir quī nōn ___ in cōnsiliō impiōrum.',['abiit','abit','abībit'],'g:perf','Happy the man who has not walked in the counsel of the wicked.']],
prod:[
['Quōmodo incipit psalmus? (beātus vir)',[['beatus'],['vir']],'Beātus vir quī nōn abiit in cōnsiliō impiōrum.','v:beatus','How does the psalm begin?'],
['Quid fiet itinerī impiōrum? (peribit)',[['peribit']],'Iter impiōrum peribit.','v:pereo','What will happen to the road of the wicked?']]});
})();
