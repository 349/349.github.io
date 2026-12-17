/* Latina Viva: branch reading Carmina II: Ovid, Metamorphoses 4.55–70 (Pyramus and Thisbe).
   Text from the Tesserae corpus (ovid.metamorphoses.part.4), macrons added. Intro, word-order version and translation original. */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,sky}=A;
M.br=M.br||[];
const SVGo=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Two houses side by side in Babylon share one wall; through a thin crack in the wall a young man and a young woman whisper to each other">${sky('lbo','#e8c898','#f8ecd8')}<rect y="250" width="800" height="90" fill="#b09070"/><rect x="120" y="80" width="560" height="170" fill="#c8a070"/><rect x="392" y="80" width="16" height="170" fill="#a07a50"/><path d="M400 110 l-3 30 4 30 -3 30" stroke="#3a2a1a" stroke-width="2" fill="none"/><path d="M120 80 L400 40 L680 80Z" fill="#8a5a3a"/>
${fig(330,120,.55,'#3d6fa0','#e0b48e','#3b2a20')}${fig(470,125,.52,'#c0392b','#e0b48e','#6b3a20')}</svg>`;

Object.assign(M.lex,{
ovidius:['Ovidius, -ī m.','P. Ovidius Nāsō, poēta Rōmānus','Ovid'],
metamorphoses:['Metamorphōsēs, -eōn f.','carmen Ovidiī dē fōrmīs mūtātīs','the Metamorphoses'],
mutatio:['mūtātiō, -ōnis f.','cum rēs mūtātur','change'],
babylon:['Babylōn, -ōnis f.','urbs magna Asiae ad Euphrātem','Babylon'],
pyramus:['Pȳramus, -ī m.','iuvenis Babylōnius','Pyramus'],
thisbe:['Thisbē, -ēs f.','puella Babylōnia','Thisbe'],
praefero:['praeferō, praeferre (+dat.)','ante alterum pōnere, magis amāre','prefer, rank above'],
contiguus:['contiguus, -a, -um','quī tangit, proximus','adjoining'],
coctilis:['coctilis, -e','igne coctus (dē laterīs)','of baked brick'],
cingo:['cingō, cingere','circumdare','surround'],
semiramis:['Semīramis, -idis f.','rēgīna Assyriōrum quae Babylōnem mūrīs cīnxit','Semiramis'],
notitia:['nōtitia, -ae f.','cum aliquis nōtus fit','acquaintance'],
gradus:['gradus, -ūs m.','passus; prīmī gradūs = initium','step'],
vicinia:['vīcīnia, -ae f.','cum aliquī prope habitant','neighbourhood'],
amor:['amor, -ōris m.','animus amāns','love'],
taeda:['taeda, -ae f.','fax nūptiālis; mātrimōnium','wedding torch; marriage'],
ius:['iūs, iūris n.','lēx, id quod iūstum est','law, right'],
coeo:['coeō, coīre','in ūnum īre; mātrimōnium inīre','come together, marry'],
veto:['vetō, vetāre','nōn sinere','forbid'],
aequum:['aequum, -ī n.','ex aequō = pariter','fairness; ex aequō: equally'],
mens:['mēns, mentis f.','animus','mind'],
conscius:['cōnscius, -ī m.','quī rem sēcrētam scit','confidant, witness'],
nutus:['nūtus, -ūs m.','signum capite factum','nod'],
aestuo:['aestuō, aestuāre','ārdēre, calēre','blaze, seethe'],
findo:['findō, findere','scindere','split'],
tenuis:['tenuis, -e','angustus, nōn crassus','thin'],
rima:['rīma, -ae f.','fissūra angusta','crack'],
paries:['pariēs, -etis m.','mūrus domūs','wall (of a house)'],
communis:['commūnis, -e','quī duōbus aut multīs est','shared'],
vitium:['vitium, -ī n.','id quod nōn rēctum est; dēfectus','flaw'],
amans:['amāns, -antis m./f.','quī amat','lover'],
murmur:['murmur, -uris n.','sonus lēnis','murmur'],
blanditiae:['blanditiae, -ārum f.','verba dulcia','sweet words'],
minimus:['minimus, -a, -um','superlātīvus adiectīvī parvus','smallest, faintest'],
});

const T=(l,e)=>[l,e];
M.br.push({k:'carmina2',n:'Carmina II',parts:[
{title:'Pȳramus et Thisbē (Ovidius)',cap0:34,svg:SVGo,
sents:[
T('Ovidius|ovidius|nom in|in|inabl Metamorphōsibus|metamorphoses|ablpl,decl3 multās|multus|adj,accpl fābulās|fabula|accpl dē|de|prepabl fōrmīs|forma|ablpl,prepabl mūtātīs|muto|ppp,ablpl nārrat|narro|v3s ; haec|hic|nom,hic dē|de|prepabl duōbus|duo|adj,ablpl,prepabl amantibus|amans|ablpl,prepabl,decl3 Babylōniīs|babylon|ablpl est|sum|esse . In|in|inabl hīs|hic|ablpl,hic versibus|versus|ablpl,decl4 " tenuēre " , " vetuēre " , " potuēre " idem|idem|nom sunt|sum|esse,v3p quod|qui|nom,rel " tenuērunt " , " vetuērunt " , " potuērunt " .','In the Metamorphoses Ovid tells many stories about changed shapes; this one is about two lovers of Babylon. In these lines tenuēre, vetuēre, potuēre are the same as tenuērunt, vetuērunt, potuērunt.'),
T('Pȳramus|pyramus|nom et|et|conj Thisbē|thisbe|nom , iuvenum|iuvenis|gen,decl3 pulcherrimus|pulcher|adj,sup,nom alter|alter|adj,nom , / altera|alter|adj,nom , quās|qui|accpl,rel Oriēns|oriens|nom,decl3 habuit|habeo|v3s,perf , praelāta|praefero|ppp,nom puellīs|puella|dat , / contiguās|contiguus|adj,accpl tenuēre|teneo|v3p,perf domōs|domus|accpl,decl4 , ubi|ubi| dīcitur|dico|pass3 altam|altus|adj,acc / coctilibus|coctilis|adj,ablpl,decl3 mūrīs|murus|ablpl,ablmeans cīnxisse|cingo|inf,perfinf Semīramis|semiramis|nom,decl3 urbem|urbs|acc,decl3 .','Pyramus and Thisbe, he the most handsome of young men, she preferred above all the girls the East possessed, lived in adjoining houses, where Semiramis is said to have surrounded her high city with walls of brick.'),
T('Nōtitiam|notitia|acc prīmōsque|primus|adj,accpl,que gradūs|gradus|accpl,decl4 vīcīnia|vicinia|nom fēcit|facio|v3s,perf : / tempore|tempus|abl,neut3 crēvit|cresco|v3s,perf amor|amor|nom,decl3 .','Being neighbours brought acquaintance and the first steps: with time love grew.'),
T('Taedae|taeda|gen quoque|quoque| iūre|ius|abl,neut3 coīssent|coeo|v3p,subjplpf , / sed|sed|conj vetuēre|veto|v3p,perf patrēs|pater|nompl,decl3 . Quod|qui|acc,rel nōn|non| potuēre|possum|poss,v3p,perf vetāre|veto|inf , / ex|ex|prepabl aequō|aequum|abl,prepabl captīs|capio|ppp,ablpl,ablabs ārdēbant|ardeo|v3p,impf mentibus|mens|ablpl,ablabs,decl3 ambō|ambo|nompl .','They would also have married by the law of the wedding torch, but their fathers forbade it. What they could not forbid: both burned equally, their hearts captured.'),
T('Cōnscius|conscius|nom omnis|omnis|adj,nom,decl3 abest|absum|esse ; nūtū|nutus|abl,ablmeans,decl4 signīsque|signum|ablpl,ablmeans,que loquuntur|loquor|dep,v3p , / quōque|qui|abl,que magis|magis| tegitur|tego|pass3 , tēctus|tego|ppp,nom magis|magis| aestuat|aestuo|v3s ignis|ignis|nom,decl3 .','There is no one who knows; they speak by nods and signs, and the more the fire is covered, the more, covered, it blazes.'),
T('Fissus|findo|ppp,nom erat|sum|esse,impf tenuī|tenuis|adj,abl,decl3 rīmā|rima|abl,ablmeans , quam|qui|acc,rel dūxerat|duco|v3s,plpf ōlim|olim| , / cum|cum|cumsubj fieret|fio|v3s,subjimpf,cumsubj , pariēs|paries|nom,decl3 domuī|domus|dat,decl4 commūnis|communis|adj,nom,decl3 utrīque|uterque|dat .','The wall shared by both houses had been split by a thin crack, which it had developed long ago, when it was being built.'),
T('Id|is|acc,isea vitium|vitium|acc nūllī|nullus|adj,dat per|per| saecula|saeculum|accpl longa|longus|adj,accpl notātum|noto|ppp,acc / ( quid|quis|acc,quis nōn|non| sentit|sentio|v3s amor|amor|nom,decl3 ? ) prīmī|primus|adj,nompl,ordn vīdistis|video|v2p,perf amantēs|amans|voc,decl3 , / et|et|conj vōcis|vox|gen,decl3 fēcistis|facio|v2p,perf iter|iter|acc,neut3 ; tūtaeque|tutus|adj,nompl,que per|per| illud|ille|acc / murmure|murmur|abl,ablmeans,neut3 blanditiae|blanditiae|nompl minimō|minimus|adj,abl trānsīre|transeo|inf solēbant|soleo|v3p,impf .','That flaw, noticed by no one through long ages (what does love not sense?), you lovers saw first, and made it a path for your voices; and through it your sweet words used to pass safely in the faintest murmur.'),
T('Ōrdō|ordo2|nom,decl3 verbōrum|verbum|gen prīmae|primus|adj,gen,ordn sententiae|sententia|gen : « Pȳramus|pyramus|nom , pulcherrimus|pulcher|adj,sup,nom iuvenum|iuvenis|gen,decl3 , et|et|conj Thisbē|thisbe|nom , praelāta|praefero|ppp,nom puellīs|puella|dat quās|qui|accpl,rel Oriēns|oriens|nom,decl3 habuit|habeo|v3s,perf , domōs|domus|accpl,decl4 contiguās|contiguus|adj,accpl tenuērunt|teneo|v3p,perf in|in|inabl urbe|urbs|inabl,decl3 quam|qui|acc,rel Semīramis|semiramis|nom,decl3 mūrīs|murus|ablpl,ablmeans cīnxisse|cingo|inf,perfinf dīcitur|dico|pass3 . »','The word order of the first sentence: "Pyramus, the most handsome of young men, and Thisbe, preferred above the girls the East possessed, lived in adjoining houses in the city which Semiramis is said to have surrounded with walls."')],
comp:[
['Ubi habitābant Pȳramus et Thisbē?',['In domibus contiguīs Babylōne.','Rōmae, in monte Palātīnō.','In īnsulā, prope mare.'],'v:contiguus'],
['Quid patrēs vetuērunt?',['Mātrimōnium.','Lūdōs.','Iter.'],'v:veto'],
['Quōmodo amantēs loquuntur?',['Nūtū signīsque.','Epistulīs.','Magnā vōce.'],'v:nutus'],
['Quid in pariete erat?',['Rīma tenuis.','Fenestra magna.','Ianua.'],'v:rima'],
['Quis vitium parietis prīmus vīdit?',['Amantēs.','Patrēs.','Semīramis.'],'v:amans']],
form:[
['Contiguās ___ domōs (= tenuērunt).',['tenuēre','tenēre','tenuisse'],'g:perf','They lived in adjoining houses.'],
['Taedae quoque iūre ___, sed vetuēre patrēs.',['coīssent','coīrent','coībunt'],'g:subjplpf','They would have married, but their fathers forbade it.'],
['Ubi Semīramis urbem mūrīs ___ dīcitur.',['cīnxisse','cingere','cīnxit'],'g:perfinf','Where Semiramis is said to have surrounded the city with walls.'],
['Quōque magis tegitur, ___ magis aestuat ignis.',['tēctus','tegēns','tegere'],'g:ppp','The more the fire is covered, the more, covered, it blazes.']],
prod:[
['Quid crēvit tempore? (amor)',[['amor']],'Tempore crēvit amor.','v:amor','What grew with time?'],
['Quōmodo trānsībant blanditiae? (murmure minimō)',[['murmure'],['minimo']],'Murmure minimō trānsībant.','v:murmur','How did the sweet words pass through?']]}]});
})();
