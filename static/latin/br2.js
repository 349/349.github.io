/* Latina Viva: branch readings with real texts: church prayers, Vulgate, Psalms.
   Prayers in their liturgical form; Bible text from the Vulgate (Weber edition, via the Tesserae corpus); macrons added. Intros and translations original. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,sky}=A;
M.br=M.br||[];
const SVGe=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Inside an old basilica: rows of columns, a round apse with a mosaic of a gold cross; a few people stand in prayer">${sky('lbe','#c8b898','#e8dcc0')}<rect y="250" width="800" height="90" fill="#9a8a70"/><path d="M300 250 V120 A100 100 0 0 1 500 120 V250Z" fill="#2a3a6a"/><path d="M400 90 v90 M370 120 h60" stroke="#e6b422" stroke-width="10"/>${[60,140,220,580,660,740].map(x=>`<rect x="${x}" y="80" width="22" height="170" fill="#e8e0d0"/>`).join('')}
${fig(330,170,.4,'#5a6a7a','#e0b48e','#3b2a20')}${fig(400,175,.38,'#8e44ad','#e0b48e','#6b3a20')}${fig(470,170,.4,'#8a7a5a','#c98f68','#2b2018')}</svg>`;
const SVGv=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Light breaking into darkness: a dark sky with a bright dawn on the horizon over still water">${sky('lbv','#0a0f24','#2a3a6a')}<ellipse cx="400" cy="250" rx="420" ry="90" fill="#f4d03f" opacity=".35"/><ellipse cx="400" cy="250" rx="200" ry="40" fill="#fff6c0" opacity=".7"/><rect y="250" width="800" height="90" fill="#1c2a4a"/><path d="M0 252 H800" stroke="#fff6c0" stroke-width="3" opacity=".8"/></svg>`;
const SVGp=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A shepherd with a staff leads sheep through a green valley beside quiet water">${sky('lbp','#cfe6f2','#f6fbff')}<path d="M0 220 Q200 150 400 210 T800 200 V340 H0Z" fill="#6a9a4a"/><path d="M0 290 Q300 260 800 300 V340 H0Z" fill="#4a8ab0"/>${[420,470,520,560,610].map((x,i)=>`<ellipse cx="${x}" cy="${245+i%2*8}" rx="22" ry="14" fill="#f0ece0"/><circle cx="${x+20}" cy="${238+i%2*8}" r="7" fill="#3b2a20"/>`).join('')}
${fig(330,130,.6,'#8a7a5a','#c98f68','#2b2018')}<path d="M360 140 v110" stroke="#5a3a22" stroke-width="5"/><path d="M360 140 q0 -20 16 -14" stroke="#5a3a22" stroke-width="5" fill="none"/></svg>`;

Object.assign(M.lex,{
petitio:['petītiō, -ōnis f.','id quod petitur','request, petition'],
opto:['optō, optāre','cupere, velle (ut aliquid fīat)','wish'],
sanctus:['sānctus, -a, -um','sacer, deō dignus','holy'],
spiritus:['spīritus, -ūs m.','āēr quem dūcimus; anima; Spīritus Sānctus','breath, spirit'],
biblia:['Biblia, -ōrum n.','librī sacrī Iūdaeōrum et Chrīstiānōrum','the Bible'],
genesis:['Genesis, -is f.','prīmus liber Bibliōrum','Genesis'],
origo:['orīgō, -inis f.','initium, prīncipium','origin'],
sacer:['sacer, -cra, -crum','deō datus, sānctus','sacred'],
hebraeus:['Hebraeus, -a, -um','ex populō Isrāēl','Hebrew'],
vicesimus:['vīcēsimus, -a, -um','XX (ōrdinālis)','twentieth'],
anima:['anima, -ae f.','spīritus, vīta hominis','soul, life'],
sanctifico:['sānctificō, sānctificāre','sānctum facere, ut sānctum colere','hallow'],
regnum:['rēgnum, -ī n.','imperium rēgis; terra quam rēx regit','kingdom'],
voluntas:['voluntās, -ātis f.','id quod aliquis vult','will'],
cotidianus:['cotīdiānus (quotīdiānus), -a, -um','quī cotīdiē est','daily'],
debitum:['dēbitum, -ī n.','id quod dēbētur; culpa','debt; trespass'],
debitor:['dēbitor, -ōris m.','quī dēbet','debtor'],
induco:['indūcō, indūcere','dūcere in','lead into'],
tentatio:['tentātiō, -ōnis f.','perīculum peccandī','temptation'],
amen:['āmēn','(Hebraicē) ita sit, vērē','amen'],
ave:['avē','salvē','hail'],
maria:['Marīa, -ae f.','māter Iēsū','Mary'],
benedico:['benedīcō, benedīcere','bene dīcere dē aliquō; laudāre','bless'],
mulier:['mulier, -eris f.','fēmina','woman'],
fructus:['frūctus, -ūs m.','id quod arbor aut ager dat','fruit'],
venter:['venter, -tris m.','pars corporis inter pectus et crūra','womb, belly'],
iesus:['Iēsus, -ū m.','Iēsūs Chrīstus','Jesus'],
peccator:['peccātor, -ōris m.','quī peccat','sinner'],
gloria:['glōria, -ae f.','laus magna, honor','glory'],
principium:['prīncipium, -ī n.','initium','beginning'],
saeculum:['saeculum, -ī n.','tempus longum, aetās; in saecula saeculōrum = in aeternum','age, generation'],
christianus:['Chrīstiānus, -a, -um','quī Chrīstum colit','Christian'],
evangelium:['ēvangelium, -ī n.','nūntius bonus; liber dē vītā Iēsū','gospel'],
matthaeus:['Matthaeus, -ī m.','ūnus ex quattuor ēvangelistīs','Matthew'],
lucas:['Lūcās, -ae m.','ūnus ex quattuor ēvangelistīs','Luke'],
iohannes:['Iōhannēs, -is m.','(1) Iōhannēs Baptista; (2) ēvangelista','John'],
angelus:['angelus, -ī m.','nūntius Deī','angel'],
verbum2:['Verbum, -ī n.','(apud Iōhannem) Fīlius Deī','the Word'],
comprehendo:['comprehendō (conprehendō), comprehendere','capere; intellegere','grasp, overcome'],
creo:['creō, creāre','ex nihilō facere','create'],
inanis:['inānis, -e','vacuus, sine rē','empty'],
vacuus:['vacuus, -a, -um','in quō nihil est','void, empty'],
abyssus:['abyssus, -ī f.','profundum sine fundō','the deep'],
divido:['dīvidō, dīvidere','in partēs sēparāre','divide'],
appello:['appellō, appellāre','nōmināre, vocāre','call, name'],
vespere:['vespere','vesperī','in the evening'],
alleluia:['allēlūia','(Hebraicē) laudāte Dominum','alleluia'],
gens:['gēns, gentis f.','populus, nātiō','nation'],
confirmo:['cōnfirmō, cōnfirmāre','firmum facere','establish, strengthen'],
misericordia:['misericordia, -ae f.','animus quī miserīs ignōscit et adest','mercy'],
veritas:['vēritās, -ātis f.','id quod vērum est','truth'],
psalmus:['psalmus, -ī m.','carmen sacrum Hebraeōrum','psalm'],
rego:['regō, regere','dūcere, imperāre (ut rēx)','rule, guide'],
pascua:['pāscua, -ae f.','locus ubi pecus pāscitur','pasture'],
colloco:['collocō (conlocō), collocāre','in locō pōnere','place, settle'],
refectio:['refectiō, -ōnis f.','id quod vīrēs reficit','refreshment'],
educo:['ēducō, ēducāre','alere, nūtrīre','bring up, nourish'],
converto:['convertō, convertere','vertere; restituere','turn back, restore'],
deduco:['dēdūcō, dēdūcere','dūcere (dē locō in locum)','lead'],
semita:['sēmita, -ae f.','via angusta','path'],
iustitia:['iūstitia, -ae f.','virtūs hominis iūstī','justice, righteousness'],
propter:['propter + acc.','ob','because of'],
ambulo:['ambulō, ambulāre','pedibus īre','walk'],
umbra:['umbra, -ae f.','locus obscūrus ubi sōl nōn lūcet','shadow'],
virga:['virga, -ae f.','baculum tenue','rod'],
baculus:['baculus, -ī m.','lignum quod in manū portātur ad ambulandum','staff'],
conspectus:['cōnspectus, -ūs m.','id quod vidētur; in cōnspectū = ante oculōs','sight'],
adversus:['adversus + acc.','contrā','against, facing'],
tribulo:['trībulō, trībulāre','vexāre, opprimere','trouble, afflict'],
impinguo:['inpinguō, inpinguāre','pinguem facere; unguere','anoint'],
oleum:['oleum, -ī n.','sūcus olīvārum','oil'],
calix:['calix, -icis m.','pōculum','cup'],
inebrio:['inēbriō, inēbriāre','ēbrium facere','make drunk'],
praeclarus:['praeclārus, -a, -um','valdē clārus, optimus','splendid'],
subsequor:['subsequor, subsequī','sequī','follow'],
inhabito:['inhabitō, inhabitāre','habitāre in','dwell in'],
longitudo:['longitūdō, -inis f.','id quod longum est','length'],
iucundus2:['iūcundus, -a, -um','dulcis, quī dēlectat','pleasant'],
});

M.br.push({k:'ecclesia',n:'In ecclēsiā',parts:[
{title:'Pater noster',cap0:27,svg:SVGe,
sents:[
['Haec|hic|nom,hic est|sum|esse ōrātiō|oratio|nom,decl3 quam|qui|acc,rel Chrīstiānī|christianus|adj,nompl cotīdiē|cotidie| dīcunt|dico|v3p ; eam|is|acc,isea Iēsus|iesus|nom ipse|ipse|nom discipulōs|discipulus|accpl suōs|suus|adj,accpl,suus docuit|doceo|v3s,perf , ut|ut| in|in|inabl ēvangeliō|evangelium|inabl Matthaeī|matthaeus|gen legitur|lego|pass3 .','This is the prayer which Christians say every day; Jesus himself taught it to his disciples, as we read in the Gospel of Matthew.'],
['Pater|pater|voc,decl3 noster|noster|adj,voc , quī|qui|nom,rel es|sum|esse,v2s in|in|inabl caelīs|caelum|ablpl , sānctificētur|sanctifico|pass3,subjpr nōmen|nomen|nom,neut3 tuum|tuus|adj,nom ;','Our Father, who art in heaven, hallowed be thy name;'],
['adveniat|advenio|v3s,subjpr rēgnum|regnum|nom tuum|tuus|adj,nom ; fīat|fio|v3s,subjpr voluntās|voluntas|nom,decl3 tua|tuus|adj,nom , sīcut|sicut| in|in|inabl caelō|caelum|inabl et|et|conj in|in|inabl terrā|terra|inabl .','thy kingdom come; thy will be done, on earth as it is in heaven.'],
['Pānem|panis|acc,decl3 nostrum|noster|adj,acc cotīdiānum|cotidianus|adj,acc dā|do|imp nōbīs|nos|dat,pers hodiē|hodie| ;','Give us this day our daily bread;'],
['et|et|conj dīmitte|dimitto|imp nōbīs|nos|dat,pers dēbita|debitum|accpl nostra|noster|adj,accpl , sīcut|sicut| et|et|conj nōs|nos|nom,pers dīmittimus|dimitto|v1p dēbitōribus|debitor|dat,decl3 nostrīs|noster|adj,dat ;','and forgive us our trespasses, as we forgive those who trespass against us;'],
['et|et|conj nē|ne3| nōs|nos|acc,pers indūcās|induco|v2s,subjpr in|in|adacc tentātiōnem|tentatio|acc,adacc,decl3 , sed|sed|conj līberā|libero|imp nōs|nos|acc,pers ā|ab|prepabl malō|malus|adj,abl,prepabl . Āmēn|amen| .','and lead us not into temptation, but deliver us from evil. Amen.'],
['In|in|inabl hāc|hic|abl,hic ōrātiōne|oratio|inabl,decl3 sunt|sum|esse,v3p septem|septem|num petītiōnēs|petitio|nompl,decl3 : trēs|tres|adj,nompl,decl3 prīmae|primus|adj,nompl,ordn dē|de|prepabl Deō|deus|abl,prepabl , quattuor|quattuor|num cēterae|ceteri|nompl dē|de|prepabl nōbīs|nos|abl,pers,prepabl ; et|et|conj verba|verbum|nompl " sānctificētur " , " adveniat " , " fīat " coniūnctīvī|coniunctivus|gen sunt|sum|esse,v3p , quī|qui|nom,rel optantis|opto|ptcpres,gen est|sum|esse .','In this prayer there are seven petitions: the first three about God, the other four about us; and the words sānctificētur, adveniat, fīat are subjunctives, the mood of someone wishing.']],
comp:[
['Quis hanc ōrātiōnem discipulōs docuit?',['Iēsus ipse.','Matthaeus.','Angelus.'],'v:iesus'],
['Quid petimus "cotīdiānum"?',['Pānem.','Vīnum.','Pecūniam.'],'v:cotidianus'],
['Quibus nōs dīmittimus?',['Dēbitōribus nostrīs.','Inimīcīs Rōmae.','Servīs fugitīvīs.'],'v:debitor'],
['Ā quō nōs līberārī petimus?',['Ā malō.','Ā pīrātīs.','Ā magistrō.'],'v:libero'],
['Quot petītiōnēs sunt in hāc ōrātiōne?',['Septem.','Trēs.','Decem.'],'v:petitio']],
form:[
['___ nōmen tuum.',['Sānctificētur','Sānctificātur','Sānctificābitur'],'g:subjpr','Hallowed be thy name.'],
['___ rēgnum tuum.',['Adveniat','Advenit','Advēnit'],'g:subjpr','Thy kingdom come.'],
['Et nē nōs ___ in tentātiōnem.',['indūcās','indūcis','indūc'],'g:subjpr','And lead us not into temptation.'],
['Pānem nostrum cotīdiānum ___ nōbīs hodiē.',['dā','dās','det'],'g:imp','Give us this day our daily bread.']],
prod:[
['Quōmodo ōrātiō incipit? (Pater noster)',[['pater'],['noster']],'Pater noster, quī es in caelīs.','v:pater','How does the prayer begin?'],
['Quid petimus dē voluntāte Deī? (fīat)',[['fiat'],['voluntas']],'Fīat voluntās tua.','g:subjpr','What do we ask about God\'s will?'],
['Quid petimus in fīne? (līberā)',[['libera'],['malo']],'Līberā nōs ā malō.','g:imp','What do we ask at the end?']]},
{title:'Avē Marīa et Glōria',cap0:27,svg:SVGe,
sents:[
['Prīma|primus|adj,nom,ordn pars|pars|nom,decl3 huius|hic|gen,hic ōrātiōnis|oratio|gen,decl3 ex|ex|prepabl ēvangeliō|evangelium|abl,prepabl Lūcae|lucas|gen sūmpta|sumo|perf,pass,perfpass,nom est|sum|esse,perfpass : sīc|sic| enim|enim| angelus|angelus|nom Marīam|maria|acc salūtāvit|saluto|v3s,perf .','The first part of this prayer is taken from the Gospel of Luke: for this is how the angel greeted Mary.'],
['Avē|ave| Marīa|maria|voc , grātiā|gratia|abl,ablmeans plēna|plenus|adj,voc , Dominus|dominus|nom tēcum|tu|abl,pers ;','Hail Mary, full of grace, the Lord is with thee;'],
['benedicta|benedico|ppp,nom tū|tu|nom,pers in|in|inabl mulieribus|mulier|ablpl,decl3 , et|et|conj benedictus|benedico|ppp,nom frūctus|fructus|nom,decl4 ventris|venter|gen,decl3 tuī|tuus|adj,gen , Iēsus|iesus|nom .','blessed art thou among women, and blessed is the fruit of thy womb, Jesus.'],
['Sāncta|sanctus|adj,voc Marīa|maria|voc , Māter|mater|voc,decl3 Deī|deus|gen , ōrā|oro|imp prō|pro|prepabl nōbīs|nos|abl,pers,prepabl peccātōribus|peccator|abl,prepabl,decl3 , nunc|nunc| et|et|conj in|in|inabl hōrā|hora|inabl mortis|mors|gen,decl3 nostrae|noster|adj,gen . Āmēn|amen| .','Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.'],
['Glōria|gloria|nom Patrī|pater|dat,decl3 , et|et|conj Fīliō|filius|dat , et|et|conj Spīrituī|spiritus|dat,decl4 Sānctō|sanctus|adj,dat .','Glory be to the Father, and to the Son, and to the Holy Spirit.'],
['Sīcut|sicut| erat|sum|esse,impf in|in|inabl prīncipiō|principium|inabl , et|et|conj nunc|nunc| , et|et|conj semper|semper| , et|et|conj in|in|adacc saecula|saeculum|accpl,adacc saeculōrum|saeculum|gen . Āmēn|amen| .','As it was in the beginning, is now, and ever shall be, world without end. Amen.']],
comp:[
['Unde sūmpta est prīma pars "Avē Marīa"?',['Ex ēvangeliō Lūcae.','Ex librō Caesaris.','Ex Psalmīs.'],'v:lucas'],
['Quis Marīam sīc salūtāvit?',['Angelus.','Iōhannēs.','Pater eius.'],'v:angelus'],
['Prō quibus Marīa ōrāre rogātur?',['Prō nōbīs peccātōribus.','Prō mīlitibus et rēgibus.','Prō angelīs in caelō.'],'v:peccator'],
['Cui glōria datur?',['Patrī, Fīliō, Spīrituī Sānctō.','Marīae et angelō Gabriēlī.','Rēgī, populō et senātuī.'],'v:gloria']],
form:[
['Avē Marīa, grātiā ___.',['plēna','plēnam','plēnae'],'g:voc','Hail Mary, full of grace.'],
['Glōria ___, et Fīliō.',['Patrī','Pater','Patrem'],'g:dat','Glory be to the Father, and to the Son.'],
['Ōrā prō nōbīs ___.',['peccātōribus','peccātōrēs','peccātōrum'],'g:prepabl','Pray for us sinners.'],
['Sīcut ___ in prīncipiō.',['erat','est','erit'],'g:impf','As it was in the beginning.']],
prod:[
['Salūtā Marīam ut angelus. (avē)',[['ave'],['maria']],'Avē Marīa, grātiā plēna.','v:ave','Greet Mary as the angel did.'],
['Quid est "world without end"? (in saecula)',[['saecula'],['saeculorum']],'In saecula saeculōrum.','v:saeculum','How is "world without end" said?'],
['Quōmodo incipit "Glōria"? (Glōria Patrī)',[['gloria'],['patri']],'Glōria Patrī, et Fīliō, et Spīrituī Sānctō.','g:dat','How does the Gloria begin?']]}]});

M.br.push({k:'vulgata',n:'Vulgāta',parts:[
{title:'In prīncipiō erat Verbum',cap0:21,svg:SVGv,
sents:[
['Ēvangelium|evangelium|nom Iōhannis|iohannes|gen,decl3 nōn|non| ā|ab|prepabl Iēsū|iesus|abl,prepabl nātō|nascor|perf,abl incipit|incipio|v3s , sed|sed|conj ā|ab|prepabl prīncipiō|principium|abl,prepabl omnium|omnis|gen,decl3 rērum|res|gen,decl5 :','The Gospel of John does not begin with the birth of Jesus, but with the beginning of all things:'],
['In|in|inabl prīncipiō|principium|inabl erat|sum|esse,impf Verbum|verbum2|nom , et|et|conj Verbum|verbum2|nom erat|sum|esse,impf apud|apud| Deum|deus|acc , et|et|conj Deus|deus|nom erat|sum|esse,impf Verbum|verbum2|nom .','In the beginning was the Word, and the Word was with God, and the Word was God.'],
['Hoc|hic|nom,hic erat|sum|esse,impf in|in|inabl prīncipiō|principium|inabl apud|apud| Deum|deus|acc .','He was in the beginning with God.'],
['Omnia|omnis|nompl,decl3 per|per| ipsum|ipse|acc facta|facio|perf,pass,perfpass,nompl sunt|sum|esse,v3p,perfpass , et|et|conj sine|sine|prepabl ipsō|ipse|abl,prepabl factum|facio|perf,pass,perfpass,nom est|sum|esse,perfpass nihil|nihil|nom quod|qui|nom,rel factum|facio|perf,pass,perfpass,nom est|sum|esse,perfpass .','All things were made through him, and without him nothing was made that was made.'],
['In|in|inabl ipsō|ipse|abl vīta|vita|nom erat|sum|esse,impf , et|et|conj vīta|vita|nom erat|sum|esse,impf lūx|lux|nom,decl3 hominum|homo|gen,decl3 ;','In him was life, and the life was the light of men;'],
['et|et|conj lūx|lux|nom,decl3 in|in|inabl tenebrīs|tenebrae|ablpl lūcet|luceo|v3s , et|et|conj tenebrae|tenebrae|nompl eam|is|acc,isea nōn|non| conprehendērunt|comprehendo|v3p,perf .','and the light shines in the darkness, and the darkness has not overcome it.'],
['Fuit|sum|esse,perf homō|homo|nom,decl3 missus|mitto|perf,pass,perfpass,nom ā|ab|prepabl Deō|deus|abl,prepabl , cui|qui|dat,rel nōmen|nomen|nom,neut3 erat|sum|esse,impf Iōhannēs|iohannes|nom .','There was a man sent from God, whose name was John.']],
comp:[
['Ā quō incipit ēvangelium Iōhannis?',['Ā prīncipiō omnium rērum.','Ā Iēsū nātō in Bethlehem.','Ā Iōhanne ā Deō missō.'],'v:principium'],
['Quid erat in prīncipiō?',['Verbum.','Lūx sōla.','Terra.'],'v:verbum2'],
['Quid erat lūx hominum?',['Vīta.','Sōl.','Ignis.'],'v:lux'],
['Quid tenebrae nōn conprehendērunt?',['Lūcem.','Verbum Iōhannis.','Hominēs.'],'v:comprehendo'],
['Quod nōmen erat hominī missō ā Deō?',['Iōhannēs.','Lūcās.','Matthaeus.'],'v:iohannes']],
form:[
['In prīncipiō ___ Verbum.',['erat','est','fuit'],'g:impf','In the beginning was the Word.'],
['Omnia per ipsum facta ___.',['sunt','est','erant'],'g:perfpass','All things were made through him.'],
['Lūx in ___ lūcet.',['tenebrīs','tenebrās','tenebrae'],'g:inabl','The light shines in the darkness.'],
['Fuit homō, ___ nōmen erat Iōhannēs.',['cui','quī','quem'],'g:rel','There was a man whose name was John.']],
prod:[
['Quōmodo incipit ēvangelium Iōhannis? (in prīncipiō)',[['principio'],['verbum']],'In prīncipiō erat Verbum.','v:principium','How does John\'s Gospel begin?'],
['Ubi lūx lūcet? (in tenebrīs)',[['tenebris']],'Lūx in tenebrīs lūcet.','v:tenebrae','Where does the light shine?'],
['Quid per ipsum factum est? (omnia)',[['omnia'],['facta']],'Omnia per ipsum facta sunt.','g:perfpass','What was made through him?']]},
{title:'Fīat lūx',cap0:28,svg:SVGv,
sents:[
['Prīmus|primus|adj,nom,ordn liber|liber|nom Bibliōrum|biblia|gen , quī|qui|nom,rel Genesis|genesis|nom,decl3 appellātur|appello|pass3 , dē|de|prepabl orīgine|origo|abl,prepabl,decl3 mundī|mundus|gen nārrat|narro|v3s :','The first book of the Bible, which is called Genesis, tells of the origin of the world:'],
['In|in|inabl prīncipiō|principium|inabl creāvit|creo|v3s,perf Deus|deus|nom caelum|caelum|acc et|et|conj terram|terra|acc .','In the beginning God created the heaven and the earth.'],
['Terra|terra|nom autem|autem| erat|sum|esse,impf inānis|inanis|adj,nom,decl3 et|et|conj vacua|vacuus|adj,nom , et|et|conj tenebrae|tenebrae|nompl super|super|adacc faciem|facies|acc,decl5,adacc abyssī|abyssus|gen , et|et|conj spīritus|spiritus|nom,decl4 Deī|deus|gen ferēbātur|fero|pass3,impf super|super|adacc aquās|aqua|accpl,adacc .','And the earth was without form and void, and darkness was upon the face of the deep, and the Spirit of God moved upon the waters.'],
['Dīxitque|dico|v3s,perf,que Deus|deus|nom : « Fīat|fio|v3s,subjpr lūx|lux|nom,decl3 . » Et|et|conj facta|facio|perf,pass,perfpass,nom est|sum|esse,perfpass lūx|lux|nom,decl3 .','And God said: "Let there be light." And there was light.'],
['Et|et|conj vīdit|video|v3s,perf Deus|deus|nom lūcem|lux|acc,decl3 quod|quod| esset|sum|esse,subjimpf bona|bonus|adj,nom , et|et|conj dīvīsit|divido|v3s,perf lūcem|lux|acc,decl3 ac|atque|conj tenebrās|tenebrae|accpl .','And God saw the light, that it was good, and he divided the light from the darkness.'],
['Appellāvitque|appello|v3s,perf,que lūcem|lux|acc,decl3 diem|dies|acc,decl5 et|et|conj tenebrās|tenebrae|accpl noctem|nox|acc,decl3 ; factumque|facio|perf,pass,perfpass,nom,que est|sum|esse,perfpass vespere|vespere| et|et|conj māne|mane| , diēs|dies|nom,decl5 ūnus|unus|adj,nom .','And he called the light Day, and the darkness Night; and there was evening and morning, the first day.']],
comp:[
['Quid Deus in prīncipiō creāvit?',['Caelum et terram.','Sōlem et lūnam.','Hominēs et animālia.'],'v:creo'],
['Quālis erat terra?',['Inānis et vacua.','Plēna hominum.','Calida et sicca.'],'v:inanis'],
['Quid dīxit Deus?',['"Fīat lūx."','"Fīat nox."','"Fīat terra."'],'g:subjpr'],
['Quōmodo Deus lūcem appellāvit?',['Diem.','Noctem.','Sōlem.'],'v:appello'],
['Quid Deus vīdit dē lūce?',['Eam bonam esse.','Eam nimis clāram esse.','Eam malam esse.'],'g:subjimpf']],
form:[
['In prīncipiō ___ Deus caelum et terram.',['creāvit','creat','creābat'],'g:perf','In the beginning God created the heaven and the earth.'],
['"___ lūx."',['Fīat','Fit','Factum est'],'g:subjpr','"Let there be light."'],
['Spīritus Deī ___ super aquās.',['ferēbātur','ferēbat','fert'],'g:impf','The Spirit of God moved upon the waters.'],
['Dīvīsit lūcem ac ___.',['tenebrās','tenebrae','tenebrīs'],'g:accpl','He divided the light from the darkness.']],
prod:[
['Quid dīxit Deus? (fīat)',[['fiat'],['lux']],'Fīat lūx.','g:subjpr','What did God say?'],
['Quid Deus creāvit? (caelum, terram)',[['caelum'],['terram']],'Caelum et terram creāvit.','v:creo','What did God create?'],
['Quōmodo appellāvit tenebrās? (noctem)',[['noctem']],'Tenebrās noctem appellāvit.','v:appello','What did he call the darkness?']]}]});

M.br.push({k:'psalmi',n:'Psalmī',parts:[
{title:'Laudāte Dominum',cap0:21,svg:SVGp,
sents:[
['Psalmī|psalmus|nompl carmina|carmen|nompl,neut3 sacra|sacer|adj,nompl Hebraeōrum|hebraeus|gen sunt|sum|esse,v3p ; in|in|inabl eīs|is|ablpl,isea saepe|saepe| eadem|idem|nompl rēs|res|nom,decl5 bis|bis| dīcitur|dico|pass3 , aliīs|alius|adj,ablpl verbīs|verbum|ablpl,ablmeans .','The Psalms are the sacred songs of the Hebrews; in them the same thing is often said twice, in other words.'],
['Psalmus|psalmus|nom brevissimus|brevis|adj,sup,nom omnium|omnis|gen,decl3 est|sum|esse hic|hic|nom,hic :','The shortest psalm of all is this one:'],
['Allēlūia|alleluia| . Laudāte|laudo|impl Dominum|dominus|acc , omnēs|omnis|voc,decl3 gentēs|gens|voc,decl3 ; laudāte|laudo|impl eum|is|acc,isea , omnēs|omnis|voc,decl3 populī|populus|voc ;','Alleluia. Praise the Lord, all nations; praise him, all peoples;'],
['quoniam|quoniam| cōnfirmāta|confirmo|perf,pass,perfpass,nom est|sum|esse,perfpass super|super|adacc nōs|nos|acc,pers misericordia|misericordia|nom eius|is|gen,isea , et|et|conj vēritās|veritas|nom,decl3 Dominī|dominus|gen manet|maneo|v3s in|in|adacc saeculum|saeculum|acc,adacc .','for his mercy has been established over us, and the truth of the Lord remains for ever.'],
['Vidēsne|video|v2s,ne ? " Omnēs gentēs " et " omnēs populī " idem|idem|nom significant|significo|v3p ; " misericordia " et " vēritās " duae|duo|adj,nompl partēs|pars|nompl,decl3 ūnīus|unus|adj,gen laudis|laus|gen,decl3 sunt|sum|esse,v3p .','Do you see? "All nations" and "all peoples" mean the same thing; "mercy" and "truth" are two parts of one praise.'],
['Alius|alius|adj,nom psalmus|psalmus|nom sīc|sic| incipit|incipio|v3s : « Ecce|ecce| quam|quam| bonum|bonus|adj,nom et|et|conj quam|quam| iūcundum|iucundus2|adj,nom habitāre|habito|inf frātrēs|frater|accpl,decl3 in|in|adacc ūnum|unus|adj,acc ! »','Another psalm begins like this: "Behold how good and how pleasant it is for brothers to dwell together in unity!"']],
comp:[
['Quid sunt psalmī?',['Carmina sacra Hebraeōrum.','Lēgēs Rōmānōrum.','Epistulae Caesaris.'],'v:psalmus'],
['Quōs psalmus iubet Dominum laudāre?',['Omnēs gentēs et omnēs populōs.','Sōlōs sacerdōtēs et Hebraeōs.','Frātrēs sōlōs, quī ūnā habitant.'],'v:gens'],
['Cūr Dominus laudandus est?',['Misericordia eius cōnfirmāta est super nōs.','Rēx est omnium gentium quae in terrā sunt.','Multum aurī et argentī in templō habet.'],'v:misericordia'],
['Quid est bonum et iūcundum?',['Habitāre frātrēs in ūnum.','Pugnāre in bellō prō patriā.','Nāvigāre in marī magnō.'],'v:iucundus2']],
form:[
['___ Dominum, omnēs gentēs.',['Laudāte','Laudat','Laudāre'],'g:impl','Praise the Lord, all nations.'],
['Cōnfirmāta ___ super nōs misericordia eius.',['est','sunt','es'],'g:perfpass','His mercy has been established over us.'],
['Vēritās Dominī ___ in saeculum.',['manet','manent','manē'],'g:v3s','The truth of the Lord remains for ever.']],
prod:[
['Quid iubet psalmus? (laudāte)',[['laudate'],['dominum']],'Laudāte Dominum, omnēs gentēs.','g:impl','What does the psalm command?'],
['Quid manet in saeculum? (vēritās)',[['veritas']],'Vēritās Dominī manet in saeculum.','v:veritas','What remains for ever?']]},
{title:'Dominus reget mē',cap0:30,svg:SVGp,
sents:[
['Psalmus|psalmus|nom vīcēsimus|vicesimus|adj,nom,ordn secundus|secundus|adj,nom,ordn ( apud nōs vīcēsimus tertius ) Dominum|dominus|acc ut|ut| pāstōrem|pastor|acc,decl3 bonum|bonus|adj,acc canit|cano|v3s , quī|qui|nom,rel ovēs|ovis|accpl,decl3 suās|suus|adj,accpl,suus dūcit|duco|v3s et|et|conj dēfendit|defendo|v3s :','Psalm 22 (in our numbering 23) sings of the Lord as a good shepherd, who leads and protects his sheep:'],
['Dominus|dominus|nom reget|rego|v3s,fut mē|ego|acc,pers , et|et|conj nihil|nihil|nom mihi|ego|dat,pers deerit|desum|v3s,fut ;','The Lord will be my shepherd, and I shall want for nothing;'],
['in|in|inabl locō|locus|inabl pāscuae|pascua|gen ibi|ibi| mē|ego|acc,pers conlocāvit|colloco|v3s,perf ; super|super|adacc aquam|aqua|acc,adacc refectiōnis|refectio|gen,decl3 ēducāvit|educo|v3s,perf mē|ego|acc,pers ;','in a place of pasture there he has set me; beside the water of refreshment he has brought me up;'],
['animam|anima|acc meam|meus|adj,acc convertit|converto|v3s,perf ; dēdūxit|deduco|v3s,perf mē|ego|acc,pers super|super|adacc sēmitās|semita|accpl,adacc iūstitiae|iustitia|gen propter|propter| nōmen|nomen|acc,neut3 suum|suus|adj,acc,suus .','he has restored my soul; he has led me along the paths of justice for his name\'s sake.'],
['Nam|nam| et|et|conj sī|si| ambulāverō|ambulo|v1s,futp in|in|inabl mediō|medius|adj,abl umbrae|umbra|gen mortis|mors|gen,decl3 , nōn|non| timēbō|timeo|v1s,fut mala|malus|adj,accpl , quoniam|quoniam| tū|tu|nom,pers mēcum|ego|abl,pers es|sum|esse,v2s ;','For even if I walk in the midst of the shadow of death, I shall fear no evil, for you are with me;'],
['virga|virga|nom tua|tuus|adj,nom et|et|conj baculus|baculus|nom tuus|tuus|adj,nom , ipsa|ipse|nompl mē|ego|acc,pers cōnsōlāta|consolor|dep,deptemp,ppp,nompl sunt|sum|esse,v3p,perfpass .','your rod and your staff, they have comforted me.'],
['Parāstī|paro|v2s,perf in|in|inabl cōnspectū|conspectus|inabl,decl4 meō|meus|adj,abl mēnsam|mensa|acc adversus|adversus| eōs|is|accpl,isea quī|qui|nompl,rel trībulant|tribulo|v3p mē|ego|acc,pers ; inpinguāstī|impinguo|v2s,perf in|in|inabl oleō|oleum|inabl caput|caput|acc,neut3 meum|meus|adj,acc , et|et|conj calix|calix|nom,decl3 meus|meus|adj,nom inēbriāns|inebrio|ptcpres,nom quam|quam| praeclārus|praeclarus|adj,nom est|sum|esse !','You have prepared a table before me against those who trouble me; you have anointed my head with oil, and my cup, overflowing, how splendid it is!'],
['Et|et|conj misericordia|misericordia|nom tua|tuus|adj,nom subsequitur|subsequor|dep,v3s mē|ego|acc,pers omnibus|omnis|ablpl,decl3 diēbus|dies|ablpl,decl5 vītae|vita|gen meae|meus|adj,gen , et|et|conj ut|ut2|ut inhabitem|inhabito|v1s,subjpr,ut in|in|inabl domō|domus|inabl,decl4 Dominī|dominus|gen in|in|adacc longitūdinem|longitudo|acc,adacc,decl3 diērum|dies|gen,decl5 .','And your mercy follows me all the days of my life, so that I may dwell in the house of the Lord for length of days.']],
comp:[
['Quōmodo hic psalmus Dominum canit?',['Ut pāstōrem bonum.','Ut rēgem bellī.','Ut nautam.'],'v:pastor'],
['Quid psalmista nōn timēbit?',['Mala, etiam in umbrā mortis.','Nihil timet nisi lupōs.','Tenebrās sōlās.'],'g:futp'],
['Quae rēs psalmistam cōnsōlāta sunt?',['Virga et baculus Dominī.','Aurum et argentum rēgis.','Amīcī et frātrēs eius.'],'v:baculus'],
['Ubi vult psalmista inhabitāre?',['In domō Dominī.','In oppidō magnō.','In pāscuīs.'],'v:inhabito']],
form:[
['Dominus reget mē, et nihil mihi ___.',['deerit','deest','dēfuit'],'g:fut','The Lord will be my shepherd, and I shall want for nothing.'],
['Sī ___ in mediō umbrae mortis, nōn timēbō.',['ambulāverō','ambulō','ambulābam'],'g:futp','If I walk in the midst of the shadow of death, I shall not fear.'],
['Virga tua et baculus tuus ipsa mē ___ sunt.',['cōnsōlāta','cōnsōlātī','cōnsōlātae'],'g:deptemp','Your rod and your staff have comforted me.'],
['Ut ___ in domō Dominī.',['inhabitem','inhabitō','inhabitābō'],'g:ut','So that I may dwell in the house of the Lord.']],
prod:[
['Quid dīcit psalmista dē Dominō? (reget)',[['reget']],'Dominus reget mē, et nihil mihi deerit.','g:fut','What does the psalmist say about the Lord?'],
['Cūr nōn timēbit? (tū mēcum es)',[['mecum'],['es']],'Quoniam tū mēcum es.','v:quoniam','Why will he not fear?']]}]});
})();
