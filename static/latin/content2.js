/* Latina Viva: chapters 8–12 (original story). */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky,house,rose}=A;
const sheep=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="22" rx="26" ry="4" fill="#000" opacity=".15"/><path d="M-14 8 v14 M10 8 v14" stroke="#3b2a20" stroke-width="5"/><ellipse cx="0" cy="0" rx="24" ry="15" fill="#f6f1e6"/><circle cx="-12" cy="-6" r="9" fill="#fff"/><circle cx="6" cy="-9" r="9" fill="#fff"/><ellipse cx="26" cy="-4" rx="9" ry="7" fill="#3b2a20"/></g>`;
const SVG8=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Lucius's shop: dresses hang on a rail and rings lie on the table while Aurelia and Claudia look">${sky('k8','#f3dcc4','#fbefe2')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="0" y="60" width="800" height="16" fill="#8c5a36"/>
<path d="M60 90 H740" stroke="#5a3a22" stroke-width="5"/>${[[110,'#2f6f8f'],[200,'#b2442d'],[290,'#e0a32a'],[380,'#7d8c5a'],[470,'#3d7fbf'],[560,'#c2588a']].map(([x,c])=>`<path d="M${x} 90 l-26 22 l8 100 h36 l8 -100z" fill="${c}"/><path d="M${x} 90 l26 22 l-8 100 h-18 z" fill="#000" opacity=".12"/>`).join('')}
<rect x="430" y="226" width="300" height="20" fill="#8c5a36"/><rect x="440" y="246" width="10" height="70" fill="#6e4127"/><rect x="710" y="246" width="10" height="70" fill="#6e4127"/>${[480,540,600,660].map((x,i)=>`<circle cx="${x}" cy="218" r="9" fill="none" stroke="#e0a32a" stroke-width="4"/><circle cx="${x}" cy="209" r="4" fill="${['#2f9fbf','#d23a34','#5cae4a','#8e4fbf'][i]}"/>`).join('')}
${fig(660,120,1.1,'#556b7d','#c98f68','#2b2018')}${fig(170,140,1.05,'#b2442d','#e0b48e','#4a2a18')}${fig(250,170,.8,'#f4ead9','#e0b48e','#6b3a1e')}</svg>`;
const SVG9=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A hill near Ostia: the shepherd's flock grazes, a wolf comes out of the forest, and the dogs chase it away">${sky('k9','#a8d4ec','#eef7f4')}<path d="M0 220 Q260 120 520 200 T800 190 V340 H0Z" fill="#8db15a"/><path d="M0 260 Q300 220 800 250 V340 H0Z" fill="#7aa04a"/>
<g>${[680,720,760,700,740].map((x,i)=>`<path d="M${x} ${210-i%2*14} l-22 50 h44z" fill="#3f6b2a"/><rect x="${x-3}" y="${258-i%2*14}" width="6" height="14" fill="#5a3a22"/>`).join('')}</g>
<g><rect x="240" y="120" width="12" height="80" fill="#6e4127"/><circle cx="246" cy="110" r="44" fill="#4f8a35"/><circle cx="226" cy="96" r="22" fill="#5f9c43"/></g>
${fig(180,150,1,'#8c6a4a','#b98258','#3b2a20')}${[[320,250],[370,262],[420,248],[350,290],[460,280],[400,300]].map(([x,y])=>sheep(x,y,.9)).join('')}
<g transform="translate(610 262)"><ellipse cx="0" cy="22" rx="36" ry="4" fill="#000" opacity=".15"/><path d="M-24 6 l-8 16 M-10 8 v16 M14 8 v16 M26 4 l8 16" stroke="#555" stroke-width="5"/><ellipse cx="0" cy="0" rx="32" ry="12" fill="#7d7d7d"/><path d="M28 -8 l22 -4 l-6 12z" fill="#7d7d7d"/><path d="M30 -10 l2 -12 l8 10z" fill="#555"/><path d="M-30 -2 q-16 4 -22 -8" stroke="#7d7d7d" stroke-width="6" fill="none"/></g>
${dog(520,290,.75)}</svg>`;
const SVG10=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Publius tells the children about animals: a bird flies over the garden and fish swim in the sea">${sky('k10','#9fcde8','#eaf5f6')}<path d="M440 210 Q620 196 800 206 V340 H440Z" fill="#2e6f8c"/><rect x="0" y="230" width="460" height="110" fill="#8db15a"/>
${[[520,260],[600,290],[700,270]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="20" ry="7" fill="#e0a32a"/><path d="M${x+18} ${y} l12 -8 v16z" fill="#c88a12"/>`).join('')}
<g transform="translate(470 90)"><path d="M-30 0 Q-14 -18 0 0 Q14 -18 30 0" stroke="#3b2a20" stroke-width="5" fill="none"/><circle cx="0" cy="2" r="5" fill="#3b2a20"/></g><g transform="translate(560 130) scale(.7)"><path d="M-30 0 Q-14 -18 0 0 Q14 -18 30 0" stroke="#3b2a20" stroke-width="5" fill="none"/></g>
${fig(150,120,1.1,'#7d8c5a','#d9a77f','#d8d8d8')}${fig(250,170,.8,'#e0a32a','#d39d76','#3b2a20')}${fig(320,174,.78,'#f4ead9','#e0b48e','#6b3a1e')}${dog(390,290,.7)}</svg>`;
const SVG11=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Publius lies ill in bed while the doctor examines him; Ferox lies at his feet">${sky('k11','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="560" y="70" width="140" height="100" fill="#9fcde8"/><path d="M630 70 v100 M560 120 h140" stroke="#8c5a36" stroke-width="6"/>
<rect x="160" y="200" width="380" height="40" rx="8" fill="#8c5a36"/><rect x="160" y="236" width="14" height="50" fill="#6e4127"/><rect x="526" y="236" width="14" height="50" fill="#6e4127"/><rect x="170" y="186" width="360" height="24" rx="10" fill="#f4ead9"/><rect x="260" y="172" width="270" height="34" rx="14" fill="#c9d6e2"/>
<circle cx="220" cy="176" r="20" fill="#d9a77f"/><path d="M200 170 Q220 150 240 170" fill="#d8d8d8"/>${fig(330,110,1.05,'#3d5a73','#c98f68','#2b2018')}${dog(470,176,.6)}<rect x="590" y="200" width="36" height="46" rx="6" fill="#6aa0c8" opacity=".85"/></svg>`;
const SVG12=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="At the harbour Gaius meets Sextus, a tall Roman soldier with a sword and a red shield; Ferox runs away">${sky('k12','#f3b27a','#fde3c2')}<path d="M0 210 Q200 198 400 206 T800 204 V340 H0Z" fill="#2e6f8c"/><rect x="0" y="236" width="800" height="104" fill="#c79f78"/>
<g transform="translate(330 70) scale(1.5)">${fig(0,0,1,'#b2302b','#c98f68','#2b2018')}<path d="M-14 -4 Q0 -22 14 -4" fill="#9aa3ad"/><path d="M0 -20 v-10" stroke="#d23a34" stroke-width="6"/></g>
<g><rect x="250" y="150" width="52" height="88" rx="10" fill="#b2302b"/><circle cx="276" cy="194" r="8" fill="#e0a32a"/><rect x="398" y="120" width="6" height="80" fill="#c9d1d8" transform="rotate(20 400 160)"/></g>
${fig(500,170,.85,'#e0a32a','#d39d76','#3b2a20')}${dog(660,290,.75)}</svg>`;

Object.assign(M.lex,{
lucius:['Lūcius, -ī m.','nōmen virī','Lucius (a name)',1],
tabernarius:['tabernārius, -ī m.','vir quī in tabernā vēndit','shopkeeper'],
qui:['quī, quae, quod','prōnōmen relātīvum','who, which, that'],
quantus:['quantus, -a, -um','quam magnus? quantī: quō pretiō?','how great; quantī: how much (price)'],
consto:['cōnstō, -āre','pretium habēre','cost'],
hic:['hic, haec, hoc','quī prope est','this'],
ille:['ille, illa, illud','quī procul est','that'],
decem:['decem','X','ten'],
viginti:['vīgintī','XX','twenty'],
denarius:['dēnārius, -ī m.','nummus argenteus','denarius (a silver coin)'],
mensa:['mēnsa, -ae f.','in mēnsā cibum pōnimus','table'],
nam:['nam','quod (causa)','for, because'],
gemma:['gemma, -ae f.','lapis pulcher','gem, jewel'],
inquit:['inquit','dīcit','says (with a quotation)'],
tam:['tam','ita, tantum','so, so much'],
quod:['quod (coniūnctiō)','quia','because'],
teneo:['teneō, -ēre','in manū habēre','hold'],
collis:['collis, -is m.','mōns parvus','hill'],
pastor:['pāstor, -ōris m.','vir quī ovēs cūrat','shepherd'],
ovis:['ovis, -is f.','animal album quod "bē" dīcit','sheep'],
pasco:['pāscō, pāscere','cibum dare animālibus','graze, feed'],
faustus:['Faustus, -ī m.','nōmen pāstōris','Faustus (a name)',1],
centum:['centum','C','a hundred'],
albus:['albus, -a, -um','colōre nivis','white'],
vox:['vōx, vōcis f.','quod audīmus ubi aliquis dīcit','voice'],
sub:['sub + abl.','īnfrā','under'],
arbor:['arbor, -oris f.','planta magna','tree'],
sedeo:['sedeō, -ēre','nōn stāre','sit'],
lupus:['lupus, -ī m.','bēstia ferōx quae ovēs capit','wolf'],
silva:['silva, -ae f.','multae arborēs','forest'],
latro:['lātrō, -āre','"baubau" dīcere','bark'],
grex:['grex, gregis m.','multae ovēs','flock, herd'],
fugo:['fugō, -āre','abīre cōgere','chase away'],
tutus:['tūtus, -a, -um','sine perīculō','safe'],
de:['dē + abl.','','about, concerning; down from'],
bestia:['bēstia, -ae f.','animal','animal, beast'],
avis:['avis, -is f.','animal quod ālās habet','bird'],
volare:['volō, -āre','per āerem īre','fly'],
possum:['possum, posse','facere posse','be able, can'],
nato:['natō, -āre','in aquā sē movēre','swim'],
neque:['neque … neque','nōn … et nōn','neither … nor'],
aqua:['aqua, -ae f.','in marī et in flūmine','water'],
spiro:['spīrō, -āre','āerem trahere','breathe'],
canto:['cantō, -āre','vōce carmen dare','sing'],
dico:['dīcō, dīcere','verba facere','say'],
ala:['āla, -ae f.','avis ālīs volat','wing'],
mare:['mare, maris n.','aqua magna','sea'],
vivo:['vīvō, vīvere','nōn mortuum esse','live'],
volo:['volō, velle','cupere','want'],
dormio:['dormiō, -īre','oculīs clausīs iacēre','sleep'],
aegrotus:['aegrōtus, -a, -um','nōn sānus','ill, sick'],
lectus:['lectus, -ī m.','in lectō dormīmus','bed'],
iaceo:['iaceō, -ēre','in lectō esse','lie (down)'],
medicus:['medicus, -ī m.','vir quī aegrōtōs cūrat','doctor'],
corpus:['corpus, -oris n.','caput, pectus, manūs, pedēs','body'],
caput:['caput, -itis n.','pars corporis summa','head'],
doleo:['doleō, -ēre','dolōrem habēre','hurt, be in pain'],
pectus:['pectus, -oris n.','pars corporis sub capite','chest'],
tango:['tangō, tangere','manū attingere','touch'],
puto:['putō, -āre','cōgitāre','think'],
graviter:['graviter','valdē, nōn leviter','seriously, heavily'],
sanus:['sānus, -a, -um','nōn aegrōtus','healthy'],
calidus:['calidus, -a, -um','nōn frīgidus','hot, warm'],
medicamentum:['medicāmentum, -ī n.','quod medicus dat','medicine'],
tristis:['trīstis, -e','nōn laetus','sad'],
pes:['pēs, pedis m.','quō ambulāmus','foot'],
sentio:['sentiō, -īre','corpore percipere','feel, perceive'],
iam:['iam','nunc; iam nōn: nōn amplius','now, already; iam nōn: no longer'],
risus:['rīsus, -ūs m.','"hahae!"','laughter'],
postridie:['postrīdiē','diē post','the next day'],
miles:['mīles, -itis m.','vir quī in exercitū est','soldier'],
romanus:['Rōmānus, -a, -um','Rōmae','Roman'],
sextus:['Sextus, -ī m.','nōmen mīlitis','Sextus (a name)',1],
exercitus:['exercitus, -ūs m.','multī mīlitēs','army'],
altus:['altus, -a, -um','nōn humilis','tall, high'],
fortis:['fortis, -e','validus, nōn timidus','strong, brave'],
quam2:['quam (after a comparative)','','than'],
dexter:['dexter, -tra, -trum','nōn sinister','right (hand)'],
sinister:['sinister, -tra, -trum','nōn dexter','left (hand)'],
gladius:['gladius, -ī m.','ferrum mīlitis','sword'],
scutum:['scūtum, -ī n.','quō mīles corpus tegit','shield'],
alius:['alius, -a, -ud','nōn īdem','other'],
impetus:['impetus, -ūs m.','cursus in hostēs','attack'],
metus:['metus, -ūs m.','timor','fear'],
fugio:['fugiō, fugere','celeriter abīre','flee, run away'],
iter:['iter, itineris n.','via quam facimus','journey, march'],
gallia:['Gallia, -ae f.','terra trāns Alpēs','Gaul',1],
ligneus:['ligneus, -a, -um','ex lignō factus','wooden'],
facio:['faciō, facere','agere; rem fabricāre','make, do'],
se:['sē','ipsum (ad subiectum)','himself, herself, themselves']
});
Object.assign(M.gr,{
hic:['hic and ille','This and that: hic ānulus, illa vestis.',2],
price:['Ablative of price','decem dēnāriīs cōnstat: costs ten denarii.',2],
decl3:['Third declension','pāstor, pāstōris; ovis, ovis; vōx, vōcis.',2],
inf:['Infinitive','-re: volāre, currere, audīre; esse.',2],
poss:['possum: can','potest, possunt + infinitive.',2],
neut3:['Third-declension neuters','corpus, caput, mare: nom. = acc., plural -a.',2],
decl4:['Fourth declension','exercitus, -ūs; manus, -ūs; portus, -ūs.',2],
comp:['Comparative','altior, fortior, maior … quam.',2]
});
M.prep.push('de','sub');
Object.assign(M.cards,{
rel:{t:'quī, quae, quod; hic and ille',h:`<p>The <b>relative pronoun</b> links a clause to a noun. It takes its gender and number from that noun, and its case from its job in its own clause.</p>
<table class="par lat"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th></tr><tr><td>nom.</td><td>quī</td><td>quae</td><td>quod</td></tr><tr><td>acc.</td><td>quem</td><td>quam</td><td>quod</td></tr><tr><td>abl.</td><td>quō</td><td>quā</td><td>quō</td></tr><tr><td>nom. pl.</td><td>quī</td><td>quae</td><td>quae</td></tr></table>
<p><span class="lat">vestem <b>quam</b> Lūcius tenet</span>: quam is feminine because of vestis, accusative because Lucius holds it.</p>
<p><b class="lat">hic, haec, hoc</b> = this (near); <b class="lat">ille, illa, illud</b> = that (further away). The <b>ablative of price</b>: <span class="lat">decem dēnāriīs cōnstat</span>, it costs ten denarii.</p>`},
d3:{t:'Third declension',h:`<p>Third-declension nouns have many nominatives, so learn the <b>genitive</b>: it gives the stem. <span class="lat">pastor, pastōr-is</span> · <span class="lat">vōx, vōc-is</span> · <span class="lat">corpus, corpor-is</span>.</p>
<div class="scroll"><table class="par lat"><tr><th></th><th>masc./fem.</th><th>plural</th><th>neuter</th><th>plural</th></tr><tr><td>nom.</td><td>pastor</td><td>pastōrēs</td><td>corpus</td><td>corpora</td></tr><tr><td>acc.</td><td>pastōrem</td><td>pastōrēs</td><td>corpus</td><td>corpora</td></tr><tr><td>gen.</td><td>pastōris</td><td>pastōrum</td><td>corporis</td><td>corporum</td></tr><tr><td>dat.</td><td>pastōrī</td><td>pastōribus</td><td>corporī</td><td>corporibus</td></tr><tr><td>abl.</td><td>pastōre</td><td>pastōribus</td><td>corpore</td><td>corporibus</td></tr></table></div>
<p class="small mut">Neuters never end in -m in the accusative: corpus, caput, mare.</p>`},
inf:{t:'Infinitive, possum, and indirect statement',h:`<p>The <b>infinitive</b> ends in -re: <span class="lat">volāre, vidēre, currere, audīre</span>; and <span class="lat">esse</span>. <b class="lat">possum</b> + infinitive = can: <span class="lat">avis volāre <b>potest</b>; bēstiae <b>possunt</b></span>.</p>
<p><b>Indirect statement</b>: after verbs of saying, thinking, hearing and feeling, Latin puts the subject in the accusative and the verb in the infinitive. <span class="lat">Pūblius dīcit <b>caput</b> suum <b>dolēre</b></span> = Publius says that his head hurts.</p>`},
d4:{t:'Fourth declension and the comparative',h:`<p>Fourth-declension nouns end in <b>-us, -ūs</b>: <span class="lat">exercitus, exercit-ūs</span>.</p>
<table class="par lat"><tr><th></th><th>sing.</th><th>plur.</th></tr><tr><td>nom.</td><td>exercitus</td><td>exercitūs</td></tr><tr><td>acc.</td><td>exercitum</td><td>exercitūs</td></tr><tr><td>gen.</td><td>exercitūs</td><td>exercituum</td></tr><tr><td>abl.</td><td>exercitū</td><td>exercitibus</td></tr></table>
<p>The <b>comparative</b> adds <b>-ior</b> to the stem, with <span class="lat">quam</span> = than: <span class="lat">alt<b>ior</b> quam Titus</span>. Irregular: <span class="lat">magnus → maior, parvus → minor</span>.</p>`}});
Object.assign(M.ck,{rel:'rel',hic:'rel',price:'rel',decl3:'d3',neut3:'d3',inf:'inf',poss:'inf',indst:'inf',decl4:'d4',comp:'d4'});
M.pairs.push(
['Claudia sees the ring which has a gem.','Claudia ānulum videt quī gemmam habet.','Claudia ānulum videt quem gemma habet.','g:rel','quī is the subject of its own clause.'],
['The shepherd\'s voice is loud.','Vōx pāstōris magna est.','Vōx pāstōrem magna est.','g:gen g:decl3','pastōris is the genitive of pastor.'],
['A bird can fly.','Avis volāre potest.','Avis volat et potest.','g:inf g:poss','potest + infinitive.'],
['Publius says that his head hurts.','Pūblius dīcit caput suum dolēre.','Pūblius dīcit: caput meum dolet.','g:indst','Accusative + infinitive after dīcit. (The other is direct speech with a word you have not met.)'],
['Sextus is taller than Titus.','Sextus altior est quam Titus.','Sextus altus est et Titus.','g:comp','altior … quam.']);
M.trans.push(
['Join the two sentences with quī.','Lūcius tabernārius est. Lūcius vestēs vēndit.',['Lūcius tabernārius est quī vestēs vēndit.'],'g:rel'],
['Make "the sheep" plural.','Pāstor ovem vocat.',['Pāstor ovēs vocat.'],'g:decl3 g:accpl'],
['Report it: "Pūblius dīcit …"','Avis in hortō cantat.',['Pūblius dīcit avem in hortō cantāre.'],'g:indst'],
['Use the comparative: the road to Gaul is longer.','Via in Galliam longa est.',['Via in Galliam longior est.'],'g:comp']);
M.ch.push(
{id:'c8',title:'Taberna',svg:SVG8,
sents:[
['Aurēlia|aurelia|nom cum|cum|prepabl fīliā|filia|abl,prepabl ad|ad|adacc tabernam|taberna|acc,adacc Lūciī|lucius|gen it|eo|v3s .','Aurelia goes with her daughter to Lucius\'s shop.'],
['Lūcius|lucius|nom tabernārius|tabernarius|nom est|sum|esse quī|qui|nom,rel vestēs|vestis|accpl et|et|conj ānulōs|anulus|accpl vēndit|vendo|v3s .','Lucius is a shopkeeper who sells clothes and rings.'],
['In|in|inabl tabernā|taberna|inabl sunt|sum|esse multae|multus|adj,nompl vestēs|vestis|nompl quae|qui|nompl,rel pulchrae|pulcher|adj,nompl sunt|sum|esse .','In the shop there are many clothes which are beautiful.'],
['Claudia|claudia|nom vestem|vestis|acc spectat|specto|v3s quam|qui|acc,rel Lūcius|lucius|nom in|in|inabl manū|manus|inabl,decl4 tenet|teneo|v3s .','Claudia looks at the dress which Lucius is holding in his hand.'],
['Aurēlia|aurelia|nom rogat|rogo|v3s : « Quantī|quantus|price cōnstat|consto|v3s haec|hic|nom,hic vestis|vestis|nom ? »','Aurelia asks: "How much does this dress cost?"'],
['Lūcius|lucius|nom respondet|respondeo|v3s : « Haec|hic|nom,hic vestis|vestis|nom decem|decem|num dēnāriīs|denarius|abl,ablpl,price cōnstat|consto|v3s . »','Lucius answers: "This dress costs ten denarii."'],
['« Illa|ille|nom,hic vestis|vestis|nom , quae|qui|nom,rel in|in|inabl mēnsā|mensa|inabl est|sum|esse , quīnque|quinque|num dēnāriīs|denarius|abl,ablpl,price cōnstat|consto|v3s . »','"That dress, which is on the table, costs five denarii."'],
['Aurēlia|aurelia|nom illam|ille|acc,hic vestem|vestis|acc emit|emo|v3s ; nam|nam| pecūnia|pecunia|nom eius|is|gen,isea nōn|non|conj magna|magnus|adj est|sum|esse .','Aurelia buys that dress; for her money is not much.'],
['Claudia|claudia|nom ānulum|anulus|acc videt|video|v3s quī|qui|nom,rel gemmam|gemma|acc habet|habeo|v3s .','Claudia sees a ring which has a gem.'],
['« Hic|hic|nom,hic ānulus|anulus|nom vīgintī|viginti|num dēnāriīs|denarius|abl,ablpl,price cōnstat|consto|v3s , » inquit|inquit|v3s Lūcius|lucius|nom .','"This ring costs twenty denarii," says Lucius.'],
['Ānulus|anulus|nom quem|qui|acc,rel Claudia|claudia|nom habet|habeo|v3s nōn|non|conj tam|tam| pulcher|pulcher|adj est|sum|esse .','The ring which Claudia has is not so beautiful.'],
['Sed|sed|conj Claudia|claudia|nom ānulum|anulus|acc suum|suus|adj,acc,suus amat|amo|v3s , quod|quod| dōnum|donum|nom patris|pater|gen,decl3 est|sum|esse .','But Claudia loves her own ring, because it is her father\'s present.']],
comp:[
['Quis est Lūcius?',['Tabernārius quī vestēs vēndit.','Pater Claudiae.','Nauta quī piscēs capit.'],'v:tabernarius g:rel'],
['Quantī cōnstat vestis quae in mēnsā est?',['Quīnque dēnāriīs.','Decem dēnāriīs.','Vīgintī dēnāriīs.'],'g:price v:consto'],
['Quam vestem Aurēlia emit?',['Illam quae in mēnsā est.','Hanc quam Lūcius tenet.','Nūllam.'],'g:hic g:rel'],
['Cūr Claudia ānulum suum amat?',['Quod dōnum patris est.','Quod vīgintī dēnāriīs cōnstat.','Quod gemmam habet.'],'v:quod v:donum g:gen']],
form:[
['Lūcius tabernārius est ___ vestēs vēndit.',['quī','quae','quod'],'g:rel','Lucius is a shopkeeper who sells clothes.'],
['Claudia vestem spectat ___ Lūcius tenet.',['quam','quae','quem'],'g:rel','Claudia looks at the dress which Lucius is holding.'],
['Haec vestis decem ___ cōnstat.',['dēnāriīs','dēnāriōs','dēnāriī'],'g:price','This dress costs ten denarii.'],
['___ ānulus vīgintī dēnāriīs cōnstat.',['Hic','Haec','Hoc'],'g:hic','This ring costs twenty denarii.'],
['Ānulus ___ Claudia habet nōn tam pulcher est.',['quem','quī','quod'],'g:rel','The ring which Claudia has is not so beautiful.']],
prod:[
['Quantī cōnstat ānulus quī gemmam habet?',[['viginti','denariis']],'Vīgintī dēnāriīs cōnstat.','g:price g:num','How much does the ring with the gem cost?'],
['Quid vēndit Lūcius?',[['vestes'],['ānulos']],'Vestēs et ānulōs vēndit.','g:accpl','What does Lucius sell?'],
['Quam vestem Aurēlia emit?',[['illam'],['mensa']],'Illam vestem emit, quae in mēnsā est.','g:hic g:rel','Which dress does Aurelia buy?']]},

{id:'c9',title:'Pāstor et ovēs',svg:SVG9,
sents:[
['Prope|prope| Ostiam|ostia|acc est|sum|esse collis|collis|nom,decl3 in|in|inabl quō|qui|inabl,rel pāstor|pastor|nom,decl3 ovēs|ovis|accpl,decl3 pāscit|pasco|v3s .','Near Ostia is a hill on which a shepherd grazes sheep.'],
['Pāstor|pastor|nom,decl3 Faustus|faustus|nom vocātur|voco|pass3 ; centum|centum|num ovēs|ovis|accpl,decl3 habet|habeo|v3s .','The shepherd is called Faustus; he has a hundred sheep.'],
['Ovis|ovis|nom,decl3 alba|albus|adj est|sum|esse ; ovēs|ovis|nompl,decl3 albae|albus|adj,nompl sunt|sum|esse .','A sheep is white; the sheep are white.'],
['Pāstor|pastor|nom,decl3 ovem|ovis|acc,decl3 vocat|voco|v3s ; pāstōrēs|pastor|nompl,decl3 ovēs|ovis|accpl,decl3 vocant|voco|v3p .','A shepherd calls a sheep; shepherds call sheep.'],
['Vōx|vox|nom,decl3 pāstōris|pastor|gen,decl3 magna|magnus|adj est|sum|esse : ovēs|ovis|nompl,decl3 vōcem|vox|acc,decl3 pāstōris|pastor|gen,decl3 audiunt|audio|v3p .','The shepherd\'s voice is loud: the sheep hear the shepherd\'s voice.'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom cum|cum|prepabl avō|avus|abl,prepabl ad|ad|adacc collem|collis|acc,adacc,decl3 ambulant|ambulo|v3p .','Gaius and Claudia walk to the hill with their grandfather.'],
['Sub|sub|prepabl arbore|arbor|abl,prepabl,decl3 magnā|magnus|adj,abl sedent|sedeo|v3p et|et|conj ovēs|ovis|accpl,decl3 spectant|specto|v3p .','Under a big tree they sit and watch the sheep.'],
['Subitō|subito| lupus|lupus|nom ē|ex|prepabl silvā|silva|abl,prepabl venit|venio|v3s !','Suddenly a wolf comes out of the forest!'],
['Lupus|lupus|nom ad|ad|adacc ovem|ovis|acc,adacc,decl3 parvam|parvus|adj,acc currit|curro|v3s .','The wolf runs toward a small sheep.'],
['Canis|canis|nom,decl3 pāstōris|pastor|gen,decl3 lātrat|latro|v3s ; Ferōx|ferox|nom quoque|quoque| lātrat|latro|v3s !','The shepherd\'s dog barks; Ferox barks too!'],
['Canēs|canis|nompl,decl3 lupum|lupus|acc ā|ab|prepabl grege|grex|abl,prepabl,decl3 fugant|fugo|v3p .','The dogs chase the wolf away from the flock.'],
['Pāstor|pastor|nom,decl3 canibus|canis|dat,decl3 grātiās|gratia|accpl agit|ago|v3s , et|et|conj ovēs|ovis|nompl,decl3 in|in|inabl colle|collis|inabl,decl3 tūtae|tutus|adj,nompl sunt|sum|esse .','The shepherd thanks the dogs, and the sheep are safe on the hill.']],
comp:[
['Quot ovēs habet pāstor?',['Centum.','Decem.','Vīgintī.'],'v:ovis v:centum g:num'],
['Audiuntne ovēs vōcem pāstōris?',['Audiunt.','Nōn audiunt.','Ovēs in silvā sunt.'],'v:vox g:gen'],
['Unde venit lupus?',['Ē silvā.','Ex oppidō.','Ā colle.'],'v:silva g:prepabl'],
['Quī lupum fugant?',['Canēs.','Ovēs.','Līberī.'],'v:fugo g:nompl'],
['Cui pāstor grātiās agit?',['Canibus.','Lupō.','Avō.'],'g:dat g:decl3']],
form:[
['Vōx ___ magna est.',['pāstōris','pāstor','pāstōrem'],'g:gen g:decl3','The shepherd\'s voice is loud.'],
['Ovēs ___ pāstōris audiunt.',['vōcem','vōx','vōcis'],'g:acc g:decl3','The sheep hear the shepherd\'s voice.'],
['Sub ___ magnā sedent.',['arbore','arborem','arbor'],'g:prepabl g:decl3','They sit under a big tree.'],
['Pāstor ___ grātiās agit.',['canibus','canēs','canum'],'g:dat g:decl3','The shepherd thanks the dogs.'],
['Ovēs in ___ tūtae sunt.',['colle','collem','collis'],'g:inabl g:decl3','The sheep are safe on the hill.']],
prod:[
['Quot ovēs habet pāstor?',[['centum']],'Centum ovēs habet.','g:num','How many sheep does the shepherd have?'],
['Quī lupum fugant?',[['canes']],'Canēs lupum fugant.','g:nompl g:decl3','Who chase the wolf away?'],
['Ubi sedent Gāius et Claudia?',[['sub','arbore']],'Sub arbore magnā sedent.','g:prepabl g:decl3','Where do Gaius and Claudia sit?']]},

{id:'c10',title:'Bēstiae',svg:SVG10,
sents:[
['Pūblius|publius|nom līberīs|liberi|dat dē|de|prepabl bēstiīs|bestia|abl,ablpl,prepabl nārrat|narro|v3s .','Publius tells the children about animals.'],
['« Avis|avis|nom,decl3 volāre|volare|inf potest|possum|poss ; piscis|piscis|nom,decl3 natāre|nato|inf potest|possum|poss . »','"A bird can fly; a fish can swim."'],
['« Homō|homo|nom,decl3 neque|neque| volāre|volare|inf neque|neque| sub|sub|prepabl aquā|aqua|abl,prepabl spīrāre|spiro|inf potest|possum|poss . »','"A human can neither fly nor breathe under water."'],
['« Sed|sed|conj homō|homo|nom,decl3 ambulāre|ambulo|inf , currere|curro|inf , cantāre|canto|inf potest|possum|poss . »','"But a human can walk, run and sing."'],
['Gāius|gaius|nom rogat|rogo|v3s : « Potestne|possum|poss,ne canis|canis|nom cantāre|canto|inf ? »','Gaius asks: "Can a dog sing?"'],
['Pūblius|publius|nom rīdet|rideo|v3s : « Canis|canis|nom cantāre|canto|inf nōn|non|conj potest|possum|poss , sed|sed|conj lātrāre|latro|inf potest|possum|poss . »','Publius laughs: "A dog cannot sing, but it can bark."'],
['Ferōx|ferox|nom lātrat|latro|v3s : nam|nam| vōcem|vox|acc,decl3 suam|suus|adj,acc,suus audīre|audio|inf amat|amo|v3s .','Ferox barks: for he loves to hear his own voice.'],
['« Bēstiae|bestia|nompl quae|qui|nompl,rel ālās|ala|accpl habent|habeo|v3p volāre|volare|inf possunt|possum|poss . »','"Animals which have wings can fly."'],
['Claudia|claudia|nom dīcit|dico|v3s avem|avis|acc,indst in|in|inabl hortō|hortus|inabl cantāre|canto|inf,indst .','Claudia says that a bird is singing in the garden.'],
['Gāius|gaius|nom audit|audio|v3s avem|avis|acc,indst cantāre|canto|inf,indst . Vōx|vox|nom,decl3 avis|avis|gen,decl3 pulchra|pulcher|adj est|sum|esse .','Gaius hears the bird singing. The bird\'s voice is beautiful.'],
['Pūblius|publius|nom dīcit|dico|v3s piscēs|piscis|accpl,indst in|in|inabl marī|mare|inabl,neut3 vīvere|vivo|inf,indst .','Publius says that fish live in the sea.'],
['Ferōx|ferox|nom in|in|inabl marī|mare|inabl,neut3 vīvere|vivo|inf nōn|non|conj vult|volo|v3s : in|in|inabl casā|casa|inabl dormīre|dormio|inf amat|amo|v3s !','Ferox does not want to live in the sea: he loves to sleep in the house!']],
comp:[
['Potestne avis volāre?',['Potest.','Nōn potest.','Avis natāre potest, nōn volāre.'],'g:poss g:inf'],
['Potestne homō sub aquā spīrāre?',['Nōn potest.','Potest.','Homō volāre potest.'],'v:spiro g:poss'],
['Potestne canis cantāre?',['Nōn potest; lātrāre potest.','Potest; cantat et lātrat.','Nōn potest cantāre, sed volāre potest.'],'v:canto v:latro g:poss'],
['Quid dīcit Claudia?',['Avem in hortō cantāre.','Piscēs in marī vīvere.','Canem cantāre posse.'],'g:indst v:dico'],
['Ubi Ferōx dormīre amat?',['In casā.','In marī.','In arbore.'],'v:dormio g:inf']],
form:[
['Piscis natāre ___.',['potest','possunt','posse'],'g:poss','A fish can swim.'],
['Bēstiae quae ālās habent volāre ___.',['possunt','potest','posse'],'g:poss g:v3p','Animals which have wings can fly.'],
['Homō ambulāre et ___ potest.',['currere','currit','currunt'],'g:inf','A human can walk and run.'],
['Claudia dīcit ___ in hortō cantāre.',['avem','avis','avī'],'g:indst','Claudia says that a bird is singing in the garden.'],
['Ferōx in casā ___ amat.',['dormīre','dormit','dormiunt'],'g:inf','Ferox loves to sleep in the house.']],
prod:[
['Potestne homō volāre?',[['non']],'Nōn potest; homō volāre nōn potest.','g:poss g:inf','Can a human fly?'],
['Potestne canis lātrāre?',[['potest']],'Potest; canis lātrāre potest.','g:poss','Can a dog bark?'],
['Ubi piscēs vīvunt?',[['in','mari']],'In marī vīvunt.','g:inabl g:neut3','Where do fish live?']]},

{id:'c11',title:'Medicus',svg:SVG11,
sents:[
['Pūblius|publius|nom aegrōtus|aegrotus|adj est|sum|esse ; in|in|inabl lectō|lectus|inabl iacet|iaceo|v3s .','Publius is ill; he lies in bed.'],
['Aurēlia|aurelia|nom medicum|medicus|acc vocat|voco|v3s . Medicus|medicus|nom venit|venio|v3s et|et|conj corpus|corpus|acc,neut3 Pūbliī|publius|gen spectat|specto|v3s .','Aurelia calls the doctor. The doctor comes and examines Publius\'s body.'],
['Pūblius|publius|nom dīcit|dico|v3s caput|caput|acc,neut3,indst suum|suus|adj,acc,suus dolēre|doleo|inf,indst .','Publius says that his head hurts.'],
['Medicus|medicus|nom caput|caput|acc,neut3 et|et|conj pectus|pectus|acc,neut3 tangit|tango|v3s .','The doctor touches his head and chest.'],
['Medicus|medicus|nom putat|puto|v3s Pūblium|publius|acc,indst nōn|non|conj graviter|graviter| aegrōtum|aegrotus|adj,acc,indst esse|sum|inf,indst .','The doctor thinks that Publius is not seriously ill.'],
['« Corpus|corpus|nom,neut3 sānum|sanus|adj est|sum|esse , » inquit|inquit|v3s medicus|medicus|nom , « sed|sed|conj caput|caput|nom,neut3 calidum|calidus|adj est|sum|esse . »','"The body is healthy," says the doctor, "but the head is hot."'],
['Medicus|medicus|nom Aurēliae|aurelia|dat medicāmentum|medicamentum|acc dat|do|v3s .','The doctor gives Aurelia some medicine.'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom audiunt|audio|v3p avum|avus|acc,indst aegrōtum|aegrotus|adj,acc,indst esse|sum|inf,indst ; trīstēs|tristis|adj,nompl sunt|sum|esse .','Gaius and Claudia hear that their grandfather is ill; they are sad.'],
['Ferōx|ferox|nom in|in|inabl lectō|lectus|inabl Pūbliī|publius|gen iacet|iaceo|v3s et|et|conj pedēs|pes|accpl,decl3 eius|is|gen,isea lambit|lambo|v3s .','Ferox lies on Publius\'s bed and licks his feet.'],
['Pūblius|publius|nom rīdet|rideo|v3s : nam|nam| sentit|sentio|v3s caput|caput|acc,neut3,indst iam|iam| nōn|non|conj dolēre|doleo|inf,indst .','Publius laughs: for he feels that his head no longer hurts.'],
['Medicus|medicus|nom dīcit|dico|v3s rīsum|risus|acc,indst,decl4 bonum|bonus|adj,acc,indst medicāmentum|medicamentum|acc,indst esse|sum|inf,indst .','The doctor says that laughter is good medicine.'],
['Postrīdiē|postridie| Pūblius|publius|nom sānus|sanus|adj est|sum|esse et|et|conj cum|cum|prepabl līberīs|liberi|abl,ablpl,prepabl in|in|inabl hortō|hortus|inabl ambulat|ambulo|v3s .','The next day Publius is healthy and walks in the garden with the children.']],
comp:[
['Cūr Pūblius in lectō iacet?',['Aegrōtus est.','Dormīre amat.','Medicus est.'],'v:aegrotus v:iaceo'],
['Quid dīcit Pūblius?',['Caput suum dolēre.','Pedēs suōs dolēre.','Sē sānum esse.'],'g:indst v:caput'],
['Quid putat medicus?',['Pūblium nōn graviter aegrōtum esse.','Pūblium graviter aegrōtum esse.','Ferōcem aegrōtum esse.'],'g:indst v:puto'],
['Quid Ferōx lambit?',['Pedēs Pūbliī.','Caput medicī.','Manūs Claudiae.'],'v:pes g:accpl'],
['Quid est bonum medicāmentum?',['Rīsus.','Aqua.','Cibus.'],'v:risus v:medicamentum']],
form:[
['Pūblius dīcit caput suum ___.',['dolēre','dolet','dolent'],'g:indst g:inf','Publius says that his head hurts.'],
['Medicus putat Pūblium nōn graviter aegrōtum ___.',['esse','est','sunt'],'g:indst','The doctor thinks that Publius is not seriously ill.'],
['Gāius audit ___ aegrōtum esse.',['avum','avus','avō'],'g:indst g:acc','Gaius hears that his grandfather is ill.'],
['Medicus caput et ___ tangit.',['pectus','pectorem','pectum'],'g:neut3','The doctor touches his head and chest.'],
['___ sānum est, sed caput calidum est.',['Corpus','Corporem','Corpum'],'g:neut3','The body is healthy, but the head is hot.']],
prod:[
['Quid dīcit Pūblius?',[['caput','dolere']],'Pūblius dīcit caput suum dolēre.','g:indst g:inf','What does Publius say?'],
['Quid audiunt līberī?',[['avum','esse']],'Audiunt avum aegrōtum esse.','g:indst','What do the children hear?'],
['Quid medicus dīcit?',[['risum','esse']],'Medicus dīcit rīsum bonum medicāmentum esse.','g:indst','What does the doctor say?']]},

{id:'c12',title:'Mīles',svg:SVG12,
sents:[
['In|in|inabl portū|portus|inabl,decl4 Gāius|gaius|nom mīlitem|miles|acc,decl3 Rōmānum|romanus|adj,acc videt|video|v3s .','In the harbour Gaius sees a Roman soldier.'],
['Mīles|miles|nom,decl3 Sextus|sextus|nom vocātur|voco|pass3 ; in|in|inabl exercitū|exercitus|inabl,decl4 Rōmānō|romanus|adj,inabl est|sum|esse .','The soldier is called Sextus; he is in the Roman army.'],
['Sextus|sextus|nom altior|altus|adj,comp est|sum|esse quam|quam2| Titus|titus|nom , et|et|conj fortior|fortis|adj,comp quam|quam2| nauta|nauta|nom .','Sextus is taller than Titus, and stronger than a sailor.'],
['In|in|inabl manū|manus|inabl,decl4 dextrā|dexter|adj,inabl gladium|gladius|acc tenet|teneo|v3s , in|in|inabl sinistrā|sinister|adj,inabl scūtum|scutum|acc .','In his right hand he holds a sword, in his left a shield.'],
['Gāius|gaius|nom rogat|rogo|v3s : « Estne|sum|esse,ne exercitus|exercitus|nom,decl4 Rōmānus|romanus|adj magnus|magnus|adj ? »','Gaius asks: "Is the Roman army big?"'],
['Sextus|sextus|nom respondet|respondeo|v3s : « Exercitus|exercitus|nom,decl4 Rōmānus|romanus|adj maior|magnus|adj,comp est|sum|esse quam|quam2| omnēs|omnis|nompl aliī|alius|adj,nompl . »','Sextus answers: "The Roman army is bigger than all the others."'],
['« Impetus|impetus|nom,decl4 exercitūs|exercitus|gen,decl4 Rōmānī|romanus|adj,gen ferōx|ferox|adj est|sum|esse . »','"The attack of the Roman army is fierce."'],
['Ferōx|ferox|nom gladium|gladius|acc mīlitis|miles|gen,decl3 videt|video|v3s et|et|conj metū|metus|abl,ablmeans,decl4 fugit|fugio|v3s .','Ferox sees the soldier\'s sword and runs away in fear.'],
['Gāius|gaius|nom rīdet|rideo|v3s : « Ferōx|ferox|nom minor|parvus|adj,comp est|sum|esse quam|quam2| nōmen|nomen|nom suum|suus|adj,nom,suus ! »','Gaius laughs: "Ferox is smaller than his name!"'],
['Sextus|sextus|nom Gāiō|gaius|dat dē|de|prepabl itinere|iter|abl,prepabl,decl3 longō|longus|adj,abl nārrat|narro|v3s .','Sextus tells Gaius about a long march.'],
['« Via|via|nom in|in| Galliam|gallia|acc longior|longus|adj,comp est|sum|esse quam|quam2| via|via|nom Ostiā|ostia|abl,town Rōmam|roma|acc,town . »','"The road into Gaul is longer than the road from Ostia to Rome."'],
['Vesperī|vesperi| Gāius|gaius|nom gladium|gladius|acc ligneum|ligneus|adj,acc facit|facio|v3s et|et|conj sē|se|acc,indst mīlitem|miles|acc,indst,decl3 esse|sum|inf,indst dīcit|dico|v3s .','In the evening Gaius makes a wooden sword and says that he is a soldier.']],
comp:[
['Quis est Sextus?',['Mīles Rōmānus.','Nauta.','Medicus.'],'v:miles'],
['Estne Sextus altior quam Titus?',['Est; altior est.','Nōn est; minor est.','Sextus nauta est.'],'g:comp g:ne'],
['Quid Sextus in manū dextrā tenet?',['Gladium.','Scūtum.','Piscem.'],'g:decl4 v:gladius'],
['Cūr Ferōx fugit?',['Metū: gladium videt.','Lupum videt.','Cibum nōn habet.'],'v:metus g:ablmeans'],
['Quae via longior est?',['Via in Galliam.','Via Ostiā Rōmam.','Via ad portum.'],'g:comp v:longus']],
form:[
['Sextus ___ est quam Titus.',['altior','altus','altum'],'g:comp','Sextus is taller than Titus.'],
['Sextus in ___ Rōmānō est.',['exercitū','exercitum','exercitus'],'g:decl4 g:inabl','Sextus is in the Roman army.'],
['Ferōx ___ fugit.',['metū','metum','metus'],'g:decl4 g:ablmeans','Ferox runs away in fear.'],
['Impetus ___ Rōmānī ferōx est.',['exercitūs','exercitū','exercitum'],'g:decl4 g:gen','The attack of the Roman army is fierce.'],
['Exercitus Rōmānus ___ est quam omnēs aliī.',['maior','magnior','magnus'],'g:comp','The Roman army is bigger than all the others.']],
prod:[
['Quis fortior est quam nauta?',[['sextus']],'Sextus fortior est quam nauta.','g:comp','Who is stronger than a sailor?'],
['Quid Sextus in manū sinistrā tenet?',[['scutum']],'Scūtum tenet.','g:acc v:scutum','What does Sextus hold in his left hand?'],
['Estne Ferōx maior quam nōmen suum?',[['non'],['minor']],'Nōn est; minor est quam nōmen suum.','g:comp g:ne','Is Ferox bigger than his name?']]});
})();
