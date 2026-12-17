/* Latina Viva: chapters 13–17 (original story). */
(function(){
const M=window.LV_MORE,A=window.LV_ART;if(!M||!A)return;
const {fig,dog,sky}=A;
const sun=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f6c445"/><circle cx="${x}" cy="${y}" r="${r+10}" fill="#f6c445" opacity=".25"/>`;
const SVG13=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Publius shows Gaius and Claudia a painted calendar of twelve months on the wall; the sun is on one side and the moon on the other">${sky('k13','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>
<rect x="360" y="50" width="400" height="190" rx="6" fill="#f4ead9" stroke="#8c5a36" stroke-width="6"/>${[...Array(12)].map((_,i)=>`<rect x="${374+(i%6)*62}" y="${66+Math.floor(i/6)*84}" width="54" height="72" rx="4" fill="${['#9fcde8','#9fcde8','#8db15a','#8db15a','#8db15a','#f6c445','#f6c445','#f6c445','#e0a32a','#e0a32a','#b98a62','#9fcde8'][i]}" opacity=".7"/><text x="${401+(i%6)*62}" y="${110+Math.floor(i/6)*84}" text-anchor="middle" font-size="20" font-family="Georgia,serif" fill="#3b2a20">${['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][i]}</text>`).join('')}
${sun(300,70,22)}<path d="M60 60 a24 24 0 1 0 30 34 a20 20 0 1 1 -30 -34z" fill="#c9d6e2"/>
${fig(150,120,1.1,'#7d8c5a','#d9a77f','#d8d8d8')}${fig(240,168,.8,'#e0a32a','#d39d76','#3b2a20')}${fig(305,172,.78,'#f4ead9','#e0b48e','#6b3a1e')}${dog(700,290,.7)}</svg>`;
const SVG14=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Morning in the children's room: Gaius sleeps in bed, Ferox licks him, Claudia watches, and a white and a red tunic lie on a chair">${sky('k14','#fbe7c6','#fdf3e4')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="600" y="60" width="130" height="100" fill="#9fcde8"/>${sun(665,110,20)}<path d="M665 60 v100 M600 110 h130" stroke="#8c5a36" stroke-width="6"/>
<rect x="80" y="200" width="320" height="40" rx="8" fill="#8c5a36"/><rect x="80" y="236" width="14" height="50" fill="#6e4127"/><rect x="386" y="236" width="14" height="50" fill="#6e4127"/><rect x="90" y="186" width="300" height="24" rx="10" fill="#f4ead9"/><rect x="170" y="172" width="220" height="34" rx="14" fill="#7d8c5a"/><circle cx="140" cy="176" r="20" fill="#d39d76"/><path d="M120 170 Q140 150 160 170" fill="#3b2a20"/>
<rect x="470" y="200" width="110" height="14" fill="#8c5a36"/><rect x="476" y="214" width="10" height="72" fill="#6e4127"/><rect x="564" y="214" width="10" height="72" fill="#6e4127"/><rect x="566" y="130" width="10" height="84" fill="#6e4127"/><path d="M480 200 l10 -34 h30 l8 34z" fill="#f6f1e6"/><path d="M526 200 l8 -30 h28 l8 30z" fill="#b2302b"/>
${fig(640,140,1,'#f4ead9','#e0b48e','#6b3a1e')}${dog(230,168,.55)}</svg>`;
const SVG15=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A schoolroom: the teacher sits on a chair, pupils hold wax tablets, and Ferox stands at the door with Gaius's tablet in his mouth">${sky('k15','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/><rect x="660" y="90" width="100" height="160" fill="#6e4127"/><rect x="668" y="98" width="84" height="152" fill="#3b2a20"/>
<rect x="90" y="190" width="90" height="16" fill="#8c5a36"/><rect x="96" y="206" width="10" height="70" fill="#6e4127"/><rect x="164" y="206" width="10" height="70" fill="#6e4127"/>${fig(135,96,1.1,'#3d5a73','#c98f68','#8a8a8a')}
${[[300,'#e0a32a','#d39d76','#3b2a20'],[380,'#f4ead9','#e0b48e','#6b3a1e'],[460,'#7d8c5a','#c98f68','#2b2018'],[540,'#c2588a','#e0b48e','#4a2a18']].map(([x,t,s,h])=>fig(x,165,.75,t,s,h)+`<rect x="${x-16}" y="205" width="30" height="22" rx="3" fill="#8c5a36"/><rect x="${x-13}" y="208" width="24" height="16" fill="#3b2a20"/>`).join('')}
${dog(700,290,.7)}<rect x="722" y="268" width="26" height="18" rx="3" fill="#8c5a36"/></svg>`;
const SVG16=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A storm at sea: dark clouds and lightning, high waves toss Titus's small boat while he rows and holds Gaius; on the shore Sextus throws a rope">${sky('k16','#4a5560','#8a98a4')}<path d="M330 30 l-30 60 h24 l-26 60 l60 -80 h-26 l24 -40z" fill="#f6e27a"/>${[80,240,420,600].map(x=>`<ellipse cx="${x}" cy="40" rx="110" ry="34" fill="#39424b"/>`).join('')}
<path d="M0 200 Q50 160 100 200 T200 200 T300 200 T400 200 T500 200 V340 H0Z" fill="#2e5a6c"/><path d="M0 240 Q60 200 120 240 T240 240 T360 240 T480 240 V340 H0Z" fill="#264c5c"/>
<g transform="rotate(-10 260 200)"><path d="M170 190 H350 L330 226 H190Z" fill="#8c5a36"/>${fig(230,90,.85,'#3d7fbf','#c98f68','#2b2018')}${fig(290,120,.6,'#e0a32a','#d39d76','#3b2a20')}<path d="M210 170 l-60 60" stroke="#6e4127" stroke-width="6"/></g>
<path d="M500 230 Q620 220 800 226 V340 H500Z" fill="#c79f78"/>${fig(680,110,1.05,'#b2302b','#c98f68','#2b2018')}<path d="M660 160 Q500 120 350 190" stroke="#d8c39a" stroke-width="4" fill="none"/></svg>`;
const SVG17=`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" role="img" aria-label="The teacher writes sums in Roman numerals on the board while the pupils count; Aulus sleeps on his desk">${sky('k17','#efe2d3','#f8f0e7')}<rect y="250" width="800" height="90" fill="#b98a62"/>
<rect x="250" y="40" width="460" height="150" rx="6" fill="#2f3b33" stroke="#8c5a36" stroke-width="8"/><text x="480" y="95" text-anchor="middle" font-size="34" font-family="Georgia,serif" fill="#f4ead9">X + XX = XXX</text><text x="480" y="150" text-anchor="middle" font-size="34" font-family="Georgia,serif" fill="#f4ead9">D + D = M</text>
${fig(170,110,1.1,'#3d5a73','#c98f68','#8a8a8a')}${fig(330,180,.7,'#e0a32a','#d39d76','#3b2a20')}${fig(420,180,.7,'#f4ead9','#e0b48e','#6b3a1e')}
<rect x="540" y="236" width="120" height="14" fill="#8c5a36"/><rect x="548" y="250" width="10" height="40" fill="#6e4127"/><rect x="642" y="250" width="10" height="40" fill="#6e4127"/><circle cx="600" cy="222" r="15" fill="#c98f68"/><path d="M586 216 Q600 200 614 216" fill="#2b2018"/><text x="630" y="200" font-size="22" font-family="Georgia,serif" fill="#3b2a20">z z</text></svg>`;

Object.assign(M.lex,{
annus:['annus, -ī m.','duodecim mēnsēs','year'],
mensis:['mēnsis, -is m.','pars annī; trīgintā diēs','month'],
duodecim:['duodecim','XII','twelve'],
triginta:['trīgintā','XXX','thirty'],
sex:['sex','VI','six'],
primus:['prīmus, -a, -um','I (ōrdō)','first'],
secundus:['secundus, -a, -um','II (ōrdō)','second'],
tertius:['tertius, -a, -um','III (ōrdō)','third'],
septimus:['septimus, -a, -um','VII (ōrdō)','seventh'],
ianuarius:['Iānuārius, -ī m.','mēnsis prīmus','January',1],
februarius:['Februārius, -ī m.','mēnsis secundus','February',1],
martius:['Mārtius, -ī m.','mēnsis tertius','March',1],
hora:['hōra, -ae f.','pars diēī','hour'],
nox:['nox, noctis f.','nōn diēs','night'],
laboro:['labōrō, -āre','opus facere','work'],
hiems:['hiems, hiemis f.','tempus frīgidum annī','winter'],
aestas:['aestās, -ātis f.','tempus calidum annī','summer'],
brevis:['brevis, -e','nōn longus','short'],
quando:['quandō?','quō tempore?','when?'],
res:['rēs, reī f.','quod est','thing, matter'],
scio:['sciō, -īre','nōn ignōrāre','know'],
numero:['numerō, -āre','"ūnus, duo, trēs" dīcere','count'],
frigidus:['frīgidus, -a, -um','nōn calidus','cold'],
tempus:['tempus, -oris n.','hōrae, diēs, annī','time, season'],
totus:['tōtus, -a, -um','omnis, nūlla parte dēmptā','whole'],
sol:['sōl, sōlis m.','in caelō lūcet','sun'],
luceo:['lūceō, -ēre','lūcem dare','shine'],
autem:['autem','sed','however, but'],
frater:['frāter, -tris m.','fīlius eiusdem patris','brother'],
surgo:['surgō, surgere','ē lectō sē tollere','get up, rise'],
tunica:['tunica, -ae f.','vestis quam Rōmānī gerunt','tunic'],
sella:['sella, -ae f.','in sellā sedēmus','chair'],
alter:['alter, -era, -erum','ūnus ē duōbus','one/the other (of two)'],
ruber:['ruber, -bra, -brum','colōre sanguinis','red'],
cogito:['cōgitō, -āre','putāre','think, consider'],
uter:['uter, utra, utrum?','quis ē duōbus?','which (of two)?'],
uterque:['uterque, utraque, utrumque','et alter et alter','each of two, both'],
intro:['intrō, -āre','in locum īre','enter'],
cresco:['crēscō, crēscere','maior fierī','grow'],
itaque:['itaque','quam ob rem','and so, therefore'],
induo:['induō, induere','vestem in corpus pōnere','put on (clothes)'],
ludus:['lūdus, -ī m.','locus ubi puerī discunt','school'],
magister:['magister, -trī m.','vir quī docet','teacher'],
discipulus:['discipulus, -ī m.','puer quī discit','pupil'],
saluto:['salūtō, -āre','"salvē" dīcere','greet'],
salveo:['salvē! salvēte!','verba salūtantis','hello!'],
ego:['ego, mē','prōnōmen prīmae persōnae','I, me'],
tu:['tū, tē','prōnōmen secundae persōnae','you (one person)'],
nos:['nōs','ego et aliī','we, us'],
vos:['vōs','tū et aliī','you (more than one)'],
tabula:['tabula, -ae f.','in tabulā scrībimus','writing tablet'],
tuus:['tuus, -a, -um','tibi est','your (of one person)'],
cur:['cūr?','quam ob causam?','why?'],
interrogo:['interrogō, -āre','rogāre','ask, question'],
navigo:['nāvigō, -āre','nāve per mare īre','sail'],
sequor:['sequor, sequī','post aliquem īre','follow'],
rete:['rēte, -is n.','quō piscēs capimus','net'],
iacio:['iaciō, iacere','manū mittere','throw'],
loquor:['loquor, loquī','verba facere, dīcere','speak, talk'],
ventus:['ventus, -ī m.','āer quī movētur','wind'],
flo:['flō, -āre','ventus flat','blow'],
incipio:['incipiō, incipere','initium facere','begin'],
caelum:['caelum, -ī n.','suprā terram; ibi sōl est','sky'],
niger:['niger, -gra, -grum','nōn albus','black, dark'],
unda:['unda, -ae f.','aqua quae in marī movētur','wave'],
moveo:['moveō, -ēre','nōn in locō tenēre','move'],
tempestas:['tempestās, -ātis f.','ventus magnus et imber','storm'],
vereor:['vereor, verērī','timēre','fear, be afraid of'],
timeo:['timeō, -ēre','metum habēre','fear, be afraid'],
peto:['petō, petere','ad locum īre cupere','make for, seek'],
conor:['cōnor, cōnārī','facere temptāre','try'],
remigo:['rēmigō, -āre','rēmīs nāvem movēre','row'],
lente:['lentē','nōn celeriter','slowly'],
procedo:['prōcēdō, prōcēdere','prōrsus īre','go forward'],
conspicor:['cōnspicor, cōnspicārī','subitō vidēre','catch sight of'],
funis:['fūnis, -is m.','quō nāvem tenēmus','rope'],
mox:['mox','brevī tempore','soon'],
terra:['terra, -ae f.','nōn mare','land, earth'],
sto:['stō, -āre','nōn sedēre','stand'],
umidus:['ūmidus, -a, -um','aquā plēnus','wet'],
amplector:['amplector, amplectī','bracchiīs tenēre','embrace'],
doceo:['doceō, -ēre','magister discipulōs docet','teach'],
recte:['rēctē','sine errōre','correctly, right'],
laudo:['laudō, -āre','"bene!" dīcere','praise'],
tum:['tum','deinde','then'],
ducenti:['ducentī, -ae, -a','CC','two hundred'],
trecenti:['trecentī, -ae, -a','CCC','three hundred'],
quingenti:['quīngentī, -ae, -a','D','five hundred'],
mille:['mīlle','M','a thousand'],
aulus:['Aulus, -ī m.','amīcus Gāiī, fīlius Lūciī','Aulus (a name)',1],
marcus:['Mārcus, -ī m.','frāter minor Gāiī et Claudiae','Marcus (Gaius’ younger brother)',1],
etiam:['etiam','quoque','also, even']
});
Object.assign(M.gr,{
decl5:['Fifth declension','diēs, diēī; rēs, reī.',2],
ordn:['Ordinal numbers','prīmus, secundus, tertius … septimus.',2],
time:['Expressions of time','hōrā prīmā (when: abl.); sex hōrās (how long: acc.).',2],
ptcpres:['Present participle','dormiēns, dormientem: sleeping.',3],
uter:['uter, alter, neuter','which of two? one/the other; neither.',2],
v1s:['Verbs: I do (-ō, -m)','videō, habeō, sum.',2],
v2s:['Verbs: you do (-s)','vidēs, habēs, es.',2],
v1p:['Verbs: we do (-mus)','vidēmus, rīdēmus, sumus.',2],
v2p:['Verbs: you all do (-tis)','vidētis, rīdētis, estis.',2],
pers:['Personal pronouns','ego, mē; tū, tē; nōs; vōs.',2],
dep:['Deponent verbs','passive form, active meaning: loquitur, sequitur.',3],
pass12:['Passive: I, you, we','laudor, laudāris, laudāmur, laudāminī.',3],
sup:['Superlative','-issimus: calidissimus, longissimus.',2],
numbig:['Numbers to 1,000','centum, ducentī, trecentī, quīngentī, mīlle.',2]
});
M.ln=Object.assign(M.ln||{},{gen:'Genetīvus',gender:'Genera: masculīnum, fēminīnum, neutrum',num:'Numerī',que:'-que',voc:'Vocātīvus',imp:'Imperātīvus',impl:'Imperātīvus plūrālis',ablmeans:'Ablātīvus īnstrūmentī',ablpl:'Ablātīvus plūrālis',prepabl:'Praepositiōnēs cum ablātīvō',town:'Nōmina oppidōrum',loc:'Locātīvus',pass3:'Passīvum: persōna tertia',agent:'ā/ab + ablātīvō apud passīvum',isea:'is, ea, id',suus:'suus et eius',hic:'hic et ille',price:'Ablātīvus pretiī',decl3:'Dēclīnātiō tertia',inf:'Īnfīnītīvus',poss:'possum',neut3:'Neutra dēclīnātiōnis tertiae',decl4:'Dēclīnātiō quārta',comp:'Comparātīvus',decl5:'Dēclīnātiō quīnta',ordn:'Numerī ōrdinālēs',time:'Ablātīvus et accūsātīvus temporis',ptcpres:'Participium praesentis',uter:'uter, alter, neuter',v1s:'Persōna prīma singulāris',v2s:'Persōna secunda singulāris',v1p:'Persōna prīma plūrālis',v2p:'Persōna secunda plūrālis',pers:'Prōnōmina persōnālia',dep:'Verba dēpōnentia',pass12:'Passīvum: persōna prīma et secunda',numbig:'Numerī ūsque ad mīlle',sup:'Superlātīvus'});
M.vt=(M.vt||[]).concat(['v1s','v2s','v1p','v2p','dep','pass12']);
Object.assign(M.cards,{
d5:{t:'Fifth declension, ordinals, and time',h:`<p>Fifth-declension nouns end in <b>-ēs, -eī</b>: <span class="lat">diēs, diēī</span>; <span class="lat">rēs, reī</span>.</p>
<table class="par lat"><tr><th></th><th>sing.</th><th>plur.</th></tr><tr><td>nom.</td><td>diēs</td><td>diēs</td></tr><tr><td>acc.</td><td>diem</td><td>diēs</td></tr><tr><td>gen.</td><td>diēī</td><td>diērum</td></tr><tr><td>abl.</td><td>diē</td><td>diēbus</td></tr></table>
<p><b>Ordinals</b> are adjectives: <span class="lat">prīmus, secundus, tertius, quārtus, quīntus, sextus, septimus</span>.</p>
<p><b>Time when</b> goes in the ablative: <span class="lat">hōrā prīmā</span>, at the first hour; <span class="lat">hieme</span>, in winter. <b>How long</b> goes in the accusative: <span class="lat">sex hōrās</span>, for six hours; <span class="lat">tōtum diem</span>, all day.</p>
<p>The <b>superlative</b> adds <b>-issimus</b> to the stem: <span class="lat">calid<b>issimus</b></span>, hottest, very hot; <span class="lat">frīgid<b>issimus</b></span>, coldest.</p>`},
pp:{t:'Present participle; uter, alter, neuter',h:`<p>The <b>present participle</b> means "-ing" and declines like a 3rd-declension adjective: <span class="lat">dormiēns, dormientis</span>. It agrees with its noun.</p>
<table class="par lat"><tr><th>nom.</th><th>acc.</th><th>abl.</th></tr><tr><td>rīdēns</td><td>rīdentem</td><td>rīdente</td></tr><tr><td>veniēns</td><td>venientem</td><td>veniente</td></tr></table>
<p><span class="lat">Claudia frātrem <b>dormientem</b> videt</span>: the brother is sleeping. <span class="lat">Claudia <b>dormiēns</b> …</span> would make Claudia the sleeper.</p>
<p>For two things: <b class="lat">uter?</b> which of the two? · <b class="lat">alter … alter</b> one … the other · <b class="lat">neuter</b> neither · <b class="lat">uterque</b> both.</p>`},
pers:{t:'I, you, we: persons and pronouns',h:`<div class="scroll"><table class="par lat"><tr><th></th><th>-āre</th><th>-ēre</th><th>esse</th><th>pronoun</th></tr><tr><td>I</td><td>vocō</td><td>videō</td><td>sum</td><td>ego, mē</td></tr><tr><td>you</td><td>vocās</td><td>vidēs</td><td>es</td><td>tū, tē</td></tr><tr><td>he/she</td><td>vocat</td><td>videt</td><td>est</td><td>is, ea</td></tr><tr><td>we</td><td>vocāmus</td><td>vidēmus</td><td>sumus</td><td>nōs</td></tr><tr><td>you all</td><td>vocātis</td><td>vidētis</td><td>estis</td><td>vōs</td></tr><tr><td>they</td><td>vocant</td><td>vident</td><td>sunt</td><td>eī, eae</td></tr></table></div>
<p class="small mut">The ending already says who: ego and tū are added only for emphasis. Greeting: <span class="lat">salvē</span> (one), <span class="lat">salvēte</span> (several).</p>`},
dep:{t:'Deponent verbs and the ablative absolute',h:`<p><b>Deponent</b> verbs look passive but mean something active: <span class="lat">Gāius patrem <b>sequitur</b></span>, Gaius follows his father. Infinitive in <b>-ī</b>: <span class="lat">loquī, sequī, cōnārī, verērī</span>.</p>
<p>The <b>ablative absolute</b> is a noun and a participle in the ablative, set apart from the rest of the sentence. It gives the circumstances: <span class="lat"><b>sōle lūcente</b></span>, while the sun shines; <span class="lat"><b>ventō flante</b></span>, as the wind blows.</p>`},
p12:{t:'Passive in all persons; big numbers',h:`<table class="par lat"><tr><th></th><th>active</th><th>passive</th></tr><tr><td>I</td><td>laudō</td><td>laudor</td></tr><tr><td>you</td><td>laudās</td><td>laudāris</td></tr><tr><td>he/she</td><td>laudat</td><td>laudātur</td></tr><tr><td>we</td><td>laudāmus</td><td>laudāmur</td></tr><tr><td>you all</td><td>laudātis</td><td>laudāminī</td></tr><tr><td>they</td><td>laudant</td><td>laudantur</td></tr></table>
<p>Numbers: <span class="lat">C centum, CC ducentī, CCC trecentī, D quīngentī, M mīlle</span>. The hundreds are adjectives: <span class="lat">ducentī dēnāriī, ducentae ovēs</span>. <span class="lat">mīlle</span> does not change.</p>`}});
Object.assign(M.ck,{decl5:'d5',ordn:'d5',time:'d5',ptcpres:'pp',uter:'pp',v1s:'pers',v2s:'pers',v1p:'pers',v2p:'pers',pers:'pers',dep:'dep',ablabs:'dep',pass12:'p12',numbig:'p12',sup:'d5'});
M.pairs.push(
['A month has thirty days.','Mēnsis trīgintā diēs habet.','Mēnsis trīgintā diem habet.','g:decl5 g:accpl','diēs: accusative plural, the same as the nominative.'],
['Claudia sees her brother sleeping.','Claudia frātrem dormientem videt.','Claudia frātrem dormiēns videt.','g:ptcpres','The participle agrees with frātrem. dormiēns would make Claudia the one sleeping.'],
['I see you.','Ego tē videō.','Tū mē vidēs.','g:pers g:v1s','ego … videō is "I see"; tē is "you" as object.'],
['Gaius follows his father.','Gāius patrem sequitur.','Gāium pater sequitur.','g:dep','sequitur looks passive but is active: the subject does the following.'],
['You are called by the teacher.','Ā magistrō vocāris.','Ā magistrō vocāmur.','g:pass12','-ris means "you"; -mur means "we".']);
M.trans.push(
['Make it "I".','Gāius tabulam nōn habet.',['Tabulam nōn habeō.','Ego tabulam nōn habeō.'],'g:v1s'],
['Make it "we".','Ego nōn rīdeō.',['Nōs nōn rīdēmus.','Nōn rīdēmus.'],'g:v1p g:pers'],
['Join them with an ablative absolute: "while the sun shines".','Sōl lūcet. Titus nāvigat.',['Sōle lūcente Titus nāvigat.','Titus sōle lūcente nāvigat.'],'g:ablabs g:ptcpres'],
['Make it passive: "I am praised by the teacher".','Magister mē laudat.',['Ā magistrō laudor.','Ego ā magistrō laudor.'],'g:pass12'],
['Add "at the third hour" (ablative of time).','Titus ad mare it.',['Hōrā tertiā Titus ad mare it.','Tertiā hōrā Titus ad mare it.','Titus hōrā tertiā ad mare it.','Titus tertiā hōrā ad mare it.'],'g:time g:ordn']);
M.ch.push(
{id:'c13',title:'Annus',svg:SVG13,
sents:[
['Annus|annus|nom duodecim|duodecim|num mēnsēs|mensis|accpl,decl3 habet|habeo|v3s .','A year has twelve months.'],
['Mēnsis|mensis|nom,decl3 prīmus|primus|adj,ordn Iānuārius|ianuarius|nom est|sum|esse , secundus|secundus|adj,ordn Februārius|februarius|nom , tertius|tertius|adj,ordn Mārtius|martius|nom .','The first month is January, the second February, the third March.'],
['Ūnus|unus|num mēnsis|mensis|nom,decl3 trīgintā|triginta|num diēs|dies|accpl,decl5 habet|habeo|v3s .','One month has thirty days.'],
['Diēs|dies|nom,decl5 duodecim|duodecim|num hōrās|hora|accpl habet|habeo|v3s ; nox|nox|nom,decl3 quoque|quoque| duodecim|duodecim|num hōrās|hora|accpl habet|habeo|v3s .','A day has twelve hours; a night also has twelve hours.'],
['Prīmā|primus|adj,ordn,abl hōrā|hora|abl,time Titus|titus|nom ad|ad|adacc mare|mare|acc,adacc,neut3 it|eo|v3s .','At the first hour Titus goes to the sea.'],
['Titus|titus|nom sex|sex|num hōrās|hora|accpl,time in|in|inabl nāve|navis|inabl,decl3 labōrat|laboro|v3s .','Titus works in the boat for six hours.'],
['Hōrā|hora|abl,time septimā|septimus|adj,ordn,abl ad|ad|adacc casam|casa|acc,adacc redit|redeo|v3s .','At the seventh hour he returns to the house.'],
['Hieme|hiems|abl,time,decl3 diēs|dies|nompl,decl5 brevēs|brevis|adj,nompl sunt|sum|esse , aestāte|aestas|abl,time,decl3 longī|longus|adj,nompl .','In winter the days are short, in summer long.'],
['Hiems|hiems|nom,decl3 tempus|tempus|nom,neut3 annī|annus|gen frīgidissimum|frigidus|adj,sup est|sum|esse ; aestās|aestas|nom,decl3 calidissima|calidus|adj,sup est|sum|esse .','Winter is the coldest season of the year; summer is the hottest.'],
['Claudia|claudia|nom rogat|rogo|v3s : « Quandō|quando| est|sum|esse diēs|dies|nom,decl5 nātālis|natalis|adj Gāiī|gaius|gen ? »','Claudia asks: "When is Gaius\'s birthday?"'],
['Pūblius|publius|nom respondet|respondeo|v3s : « Diēs|dies|nom,decl5 nātālis|natalis|adj eius|is|gen,isea est|sum|esse diēs|dies|nom,decl5 tertius|tertius|adj,ordn mēnsis|mensis|gen,decl3 Mārtiī|martius|gen . »','Publius answers: "His birthday is the third day of March."'],
['Gāius|gaius|nom multās|multus|adj,accpl rēs|res|accpl,decl5 rogat|rogo|v3s ; avus|avus|nom omnēs|omnis|adj,accpl rēs|res|accpl,decl5 scit|scio|v3s .','Gaius asks many things; Grandfather knows all things.'],
['Ferōx|ferox|nom hōrās|hora|accpl nōn|non|conj numerat|numero|v3s : tōtum|totus|adj,acc diem|dies|acc,time,decl5 dormit|dormio|v3s !','Ferox does not count the hours: he sleeps all day!']],
comp:[
['Quot mēnsēs habet annus?',['Duodecim.','Decem.','Trīgintā.'],'v:mensis v:duodecim'],
['Quī mēnsis prīmus est?',['Iānuārius.','Mārtius.','Februārius.'],'g:ordn v:primus'],
['Quā hōrā Titus ad mare it?',['Prīmā hōrā.','Septimā hōrā.','Vesperī.'],'g:time g:ordn'],
['Quamdiū Titus in nāve labōrat?',['Sex hōrās.','Duodecim hōrās.','Tōtum diem.'],'g:time v:laboro'],
['Quandō diēs brevēs sunt?',['Hieme.','Aestāte.','Prīmā hōrā.'],'v:hiems g:time']],
form:[
['Mēnsis ___ Iānuārius est.',['prīmus','prīma','prīmum'],'g:ordn g:adj','The first month is January.'],
['Ūnus mēnsis trīgintā ___ habet.',['diēs','diem','diē'],'g:decl5 g:accpl','One month has thirty days.'],
['___ hōrā Titus ad mare it.',['Prīmā','Prīmam','Prīma'],'g:time g:ordn','At the first hour Titus goes to the sea.'],
['Titus sex ___ in nāve labōrat.',['hōrās','hōra','hōrārum'],'g:time','Titus works in the boat for six hours.'],
['Ferōx tōtum ___ dormit.',['diem','diēs','diē'],'g:time g:decl5','Ferōx sleeps all day.'],
['Hiems tempus annī ___ est.',['frīgidissimum','frīgidissima','frīgidior'],'g:sup g:neut3','Winter is the coldest season of the year.']],
prod:[
['Quot hōrās habet diēs?',[['duodecim']],'Diēs duodecim hōrās habet.','g:num g:decl5','How many hours does a day have?'],
['Quā hōrā Titus ad casam redit?',[['septima']],'Hōrā septimā ad casam redit.','g:time g:ordn','At what hour does Titus return to the house?'],
['Quamdiū Ferōx dormit?',[['totum','diem']],'Tōtum diem dormit.','g:time g:decl5','How long does Ferox sleep?']]},

{id:'c14',title:'Māne',svg:SVG14,
sents:[
['Māne|mane| sōl|sol|nom,decl3 lūcet|luceo|v3s ; Gāius|gaius|nom autem|autem| in|in|inabl lectō|lectus|inabl dormit|dormio|v3s .','In the morning the sun is shining; Gaius, however, is sleeping in bed.'],
['Claudia|claudia|nom frātrem|frater|acc,decl3 dormientem|dormio|acc,ptcpres videt|video|v3s .','Claudia sees her brother sleeping.'],
['Ferōx|ferox|nom ad|ad|adacc lectum|lectus|acc,adacc currit|curro|v3s et|et|conj puerum|puer|acc dormientem|dormio|acc,ptcpres lambit|lambo|v3s .','Ferox runs to the bed and licks the sleeping boy.'],
['Gāius|gaius|nom rīdēns|rideo|nom,ptcpres surgit|surgo|v3s .','Gaius gets up laughing.'],
['Duae|duo|num,nompl tunicae|tunica|nompl in|in|inabl sellā|sella|inabl sunt|sum|esse : altera|alter|adj,uter alba|albus|adj est|sum|esse , altera|alter|adj,uter rubra|ruber|adj .','Two tunics are on the chair: one is white, the other red.'],
['Gāius|gaius|nom cōgitat|cogito|v3s : « Utra|uter|nom,uter tunica|tunica|nom pulchrior|pulcher|adj,comp est|sum|esse ? »','Gaius thinks: "Which tunic is prettier?"'],
['Neutra|neuter|adj,uter tunica|tunica|nom eī|is|dat,isea placet|placeo|v3s : nam|nam| utraque|uterque|adj,uter parva|parvus|adj est|sum|esse .','Neither tunic pleases him: for each is small.'],
['Aurēlia|aurelia|nom intrāns|intro|nom,ptcpres dīcit|dico|v3s tunicās|tunica|accpl,indst Gāiō|gaius|dat parvās|parvus|adj,accpl,indst esse|sum|inf,indst , quod|quod| puer|puer|nom crēscit|cresco|v3s .','Aurelia, coming in, says that the tunics are small for Gaius, because the boy is growing.'],
['Itaque|itaque| Gāius|gaius|nom tunicam|tunica|acc patris|pater|gen,decl3 induit|induo|v3s , quae|qui|nom,rel longior|longus|adj,comp est|sum|esse quam|quam2| tunica|tunica|nom Claudiae|claudia|gen .','And so Gaius puts on his father\'s tunic, which is longer than Claudia\'s tunic.'],
['Titus|titus|nom , ex|ex|prepabl hortō|hortus|abl,prepabl veniēns|venio|nom,ptcpres , duo|duo|num,accpl māla|malum|accpl portat|porto|v3s : alterum|alter|adj,acc,uter magnum|magnus|adj,acc , alterum|alter|adj,acc,uter parvum|parvus|adj,acc .','Titus, coming from the garden, carries two apples: one big, the other small.'],
['« Uter|uter|nom,uter līberōrum|liberi|gen prīmus|primus|adj,ordn surgit|surgo|v3s ? » rogat|rogo|v3s Titus|titus|nom .','"Which of the children gets up first?" asks Titus.'],
['« Claudia|claudia|nom prīma|primus|adj,ordn surgit|surgo|v3s , » inquit|inquit|v3s Aurēlia|aurelia|nom . Itaque|itaque| Titus|titus|nom Claudiae|claudia|dat mālum|malum|acc magnum|magnus|adj,acc dat|do|v3s , Gāiō|gaius|dat parvum|parvus|adj,acc .','"Claudia gets up first," says Aurelia. So Titus gives Claudia the big apple, and Gaius the small one.']],
comp:[
['Quid facit Gāius māne?',['In lectō dormit.','Ad mare it.','Tunicam emit.'],'v:dormio v:mane'],
['Quem Claudia videt?',['Frātrem dormientem.','Patrem labōrantem.','Canem currentem.'],'g:ptcpres v:frater'],
['Quālēs sunt tunicae?',['Altera alba, altera rubra.','Utraque alba, neutra rubra.','Utraque rubra, neutra alba.'],'g:uter v:alter'],
['Cūr neutra tunica Gāiō placet?',['Quod utraque parva est.','Quod utraque rubra est.','Quod Ferōx eās habet.'],'g:uter v:neuter'],
['Uter līberōrum prīmus surgit?',['Claudia.','Gāius.','Neuter.'],'g:uter g:ordn']],
form:[
['Claudia frātrem ___ videt.',['dormientem','dormiēns','dormit'],'g:ptcpres','Claudia sees her brother sleeping.'],
['Gāius ___ surgit.',['rīdēns','rīdentem','rīdent'],'g:ptcpres','Gaius gets up laughing.'],
['Altera tunica alba est, ___ rubra.',['altera','alterum','alter'],'g:uter','One tunic is white, the other red.'],
['___ tunica eī placet.',['Neutra','Neuter','Neutrum'],'g:uter','Neither tunic pleases him.'],
['___ tunica pulchrior est?',['Utra','Uter','Utrum'],'g:uter g:comp','Which tunic is prettier?']],
prod:[
['Quem videt Claudia?',[['fratrem','dormientem']],'Frātrem dormientem videt.','g:ptcpres','Whom does Claudia see?'],
['Quālēs sunt duae tunicae?',[['alba','rubra']],'Altera alba est, altera rubra.','g:uter','What are the two tunics like?'],
['Quid Titus portat?',[['duo','mala']],'Duo māla portat.','g:num g:accpl','What does Titus carry?']]},

{id:'c15',title:'Magister et discipulī',svg:SVG15,
sents:[
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom ad|ad|adacc lūdum|ludus|acc,adacc eunt|eo|v3p .','Gaius and Claudia go to school.'],
['Magister|magister|nom discipulōs|discipulus|accpl salūtat|saluto|v3s : « Salvēte|salveo|impl , discipulī|discipulus|voc ! »','The teacher greets the pupils: "Hello, pupils!"'],
['Discipulī|discipulus|nompl respondent|respondeo|v3p : « Salvē|salveo|imp , magister|magister|voc ! »','The pupils answer: "Hello, teacher!"'],
['Magister|magister|nom : « Ego|ego|nom,pers magister|magister|nom sum|sum|v1s ; vōs|vos|nom,pers discipulī|discipulus|nompl estis|sum|v2p . »','The teacher: "I am the teacher; you are the pupils."'],
['« Gāī|gaius|voc , ubi|ubi| est|sum|esse tabula|tabula|nom tua|tuus|adj ? »','"Gaius, where is your tablet?"'],
['Gāius|gaius|nom : « Tabulam|tabula|acc nōn|non|conj habeō|habeo|v1s ; Ferōx|ferox|nom eam|is|acc,isea habet|habeo|v3s ! »','Gaius: "I don\'t have the tablet; Ferox has it!"'],
['Discipulī|discipulus|nompl rīdent|rideo|v3p . Magister|magister|nom īrātus|iratus|adj est|sum|esse : « Cūr|cur| rīdētis|rideo|v2p ? »','The pupils laugh. The teacher is angry: "Why are you laughing?"'],
['« Nōs|nos|nom,pers nōn|non|conj rīdēmus|rideo|v1p , magister|magister|voc ! » inquit|inquit|v3s Claudia|claudia|nom .','"We are not laughing, teacher!" says Claudia.'],
['Magister|magister|nom Claudiam|claudia|acc interrogat|interrogo|v3s : « Tū|tu|nom,pers , Claudia|claudia|voc , quid|quis|quis vidēs|video|v2s ? »','The teacher questions Claudia: "You, Claudia, what do you see?"'],
['Claudia|claudia|nom : « Ego|ego|nom,pers canem|canis|acc,decl3 videō|video|v1s quī|qui|nom,rel tabulam|tabula|acc Gāiī|gaius|gen tenet|teneo|v3s ! »','Claudia: "I see a dog which is holding Gaius\'s tablet!"'],
['Magister|magister|nom rīdet|rideo|v3s : « Ferōx|ferox|voc , tē|tu|acc,pers videō|video|v1s ! Venī|venio|imp ad|ad|adacc mē|ego|acc,adacc,pers ! »','The teacher laughs: "Ferox, I see you! Come to me!"'],
['Ferōx|ferox|nom ad|ad|adacc magistrum|magister|acc,adacc venit|venio|v3s et|et|conj tabulam|tabula|acc eī|is|dat,isea dat|do|v3s . « Bonus|bonus|adj canis|canis|nom,decl3 es|sum|v2s , » inquit|inquit|v3s magister|magister|nom .','Ferox comes to the teacher and gives him the tablet. "You are a good dog," says the teacher.']],
comp:[
['Quō eunt Gāius et Claudia?',['Ad lūdum.','Ad portum.','Ad forum.'],'v:ludus g:adacc'],
['Quid dīcit magister discipulīs?',['Salvēte, discipulī!','Salvē, magister!','Venī ad mē!'],'v:salveo g:impl'],
['Quis tabulam Gāiī habet?',['Ferōx.','Claudia.','Magister.'],'v:tabula'],
['Quid Claudia videt?',['Canem quī tabulam tenet.','Magistrum īrātum.','Avem in hortō.'],'g:v1s g:rel'],
['Quid dīcit magister Ferōcī?',['Bonus canis es.','Ego canis sum.','Nōn rīdēmus.'],'g:v2s']],
form:[
['Ego magister ___.',['sum','es','est'],'g:v1s','I am the teacher.'],
['Vōs discipulī ___.',['estis','sumus','sunt'],'g:v2p','You are the pupils.'],
['Tabulam nōn ___; Ferōx eam habet.',['habeō','habēs','habet'],'g:v1s','I don\'t have the tablet; Ferox has it.'],
['Nōs nōn ___, magister!',['rīdēmus','rīdētis','rīdent'],'g:v1p','We are not laughing, teacher!'],
['Claudia, quid ___?',['vidēs','videō','vident'],'g:v2s','Claudia, what do you see?'],
['Ferōx, ___ videō!',['tē','tū','tuus'],'g:pers','Ferox, I see you!']],
prod:[
['Quis es tū? (Respondē ut discipulus.)',[['discipulus','sum'],['discipula','sum']],'Ego discipulus sum.','g:v1s g:pers','Who are you? (Answer as a pupil.)'],
['Habēsne tabulam, Gāī? (Respondē ut Gāius.)',[['non','habeo']],'Tabulam nōn habeō.','g:v1s','Do you have the tablet, Gaius? (Answer as Gaius.)'],
['Quid magister Ferōcī dīcit?',[['canis','es']],'« Bonus canis es. »','g:v2s','What does the teacher say to Ferox?']]},

{id:'c16',title:'Tempestās',svg:SVG16,
sents:[
['Sōle|sol|abl,ablabs,decl3 lūcente|luceo|abl,ablabs,ptcpres Titus|titus|nom et|et|conj Gāius|gaius|nom in|in|inabl nāve|navis|inabl,decl3 nāvigant|navigo|v3p .','While the sun shines, Titus and Gaius sail in the boat.'],
['Gāius|gaius|nom patrem|pater|acc,decl3 sequitur|sequor|dep et|et|conj rēte|rete|acc,neut3 in|in| mare|mare|acc,neut3 iacit|iacio|v3s .','Gaius follows his father and throws the net into the sea.'],
['Titus|titus|nom cum|cum|prepabl fīliō|filius|abl,prepabl dē|de|prepabl piscibus|piscis|abl,ablpl,prepabl,decl3 loquitur|loquor|dep .','Titus talks with his son about fish.'],
['Subitō|subito| ventus|ventus|nom magnus|magnus|adj flāre|flo|inf incipit|incipio|v3s ; caelum|caelum|nom nigrum|niger|adj est|sum|esse .','Suddenly a strong wind begins to blow; the sky is black.'],
['Ventō|ventus|abl,ablabs flante|flo|abl,ablabs,ptcpres undae|unda|nompl magnae|magnus|adj,nompl nāvem|navis|acc,decl3 movent|moveo|v3p .','With the wind blowing, big waves toss the boat.'],
['Gāius|gaius|nom tempestātem|tempestas|acc,decl3 verētur|vereor|dep : « Pater|pater|voc , timeō|timeo|v1s ! »','Gaius is afraid of the storm: "Father, I\'m afraid!"'],
['Titus|titus|nom fīlium|filius|acc tenet|teneo|v3s et|et|conj portum|portus|acc,decl4 petere|peto|inf cōnātur|conor|dep .','Titus holds his son and tries to make for the harbour.'],
['Patre|pater|abl,ablabs,decl3 rēmigante|remigo|abl,ablabs,ptcpres nāvis|navis|nom,decl3 lentē|lente| prōcēdit|procedo|v3s .','With the father rowing, the boat slowly moves forward.'],
['In|in|inabl portū|portus|inabl,decl4 Sextus|sextus|nom mīles|miles|nom,decl3 nāvem|navis|acc,decl3 cōnspicātur|conspicor|dep .','In the harbour Sextus the soldier catches sight of the boat.'],
['Sextus|sextus|nom fūnem|funis|acc,decl3 in|in| nāvem|navis|acc,decl3 iacit|iacio|v3s ; Titus|titus|nom fūnem|funis|acc,decl3 capit|capio|v3s .','Sextus throws a rope into the boat; Titus catches the rope.'],
['Mox|mox| Titus|titus|nom et|et|conj Gāius|gaius|nom in|in|inabl terrā|terra|inabl stant|sto|v3p , tūtī|tutus|adj,nompl sed|sed|conj ūmidī|umidus|adj,nompl .','Soon Titus and Gaius stand on land, safe but wet.'],
['Aurēlia|aurelia|nom ad|ad|adacc portum|portus|acc,adacc,decl4 currit|curro|v3s ; fīlium|filius|acc amplectitur|amplector|dep et|et|conj Sextō|sextus|dat grātiās|gratia|accpl agit|ago|v3s .','Aurelia runs to the harbour; she embraces her son and thanks Sextus.'],
['Ferōx|ferox|nom , quī|qui|nom,rel tempestātem|tempestas|acc,decl3 nōn|non|conj verētur|vereor|dep , in|in|inabl casā|casa|inabl dormit|dormio|v3s .','Ferox, who is not afraid of the storm, sleeps in the house.']],
comp:[
['Quid faciunt Titus et Gāius sōle lūcente?',['In nāve nāvigant.','In lūdō sunt.','In lectō dormiunt.'],'g:ablabs v:navigo'],
['Dē quibus Titus cum fīliō loquitur?',['Dē piscibus.','Dē lupīs.','Dē mīlitibus.'],'g:dep v:loquor'],
['Quid Gāius verētur?',['Tempestātem.','Patrem.','Piscēs.'],'g:dep v:vereor'],
['Quis nāvem in portū cōnspicātur?',['Sextus.','Aurēlia.','Lūcius.'],'v:conspicor g:dep'],
['Quid Ferōx facit?',['In casā dormit.','Fūnem iacit.','Nāvem cōnspicātur.'],'v:dormio']],
form:[
['Gāius patrem ___.',['sequitur','sequuntur','sequī'],'g:dep','Gaius follows his father.'],
['Titus cum fīliō dē piscibus ___.',['loquitur','loquuntur','loquī'],'g:dep','Titus talks with his son about fish.'],
['Titus portum petere ___.',['cōnātur','cōnantur','cōnārī'],'g:dep','Titus tries to make for the harbour.'],
['Ventō ___ undae nāvem movent.',['flante','flantem','flāns'],'g:ablabs g:ptcpres','With the wind blowing, the waves toss the boat.'],
['Patre ___ nāvis lentē prōcēdit.',['rēmigante','rēmigantem','rēmigat'],'g:ablabs g:ptcpres','With the father rowing, the boat moves slowly forward.']],
prod:[
['Quid Gāius verētur?',[['tempestatem']],'Gāius tempestātem verētur.','g:dep g:acc','What is Gaius afraid of?'],
['Quid Titus facere cōnātur?',[['portum','petere']],'Titus portum petere cōnātur.','g:dep g:inf','What does Titus try to do?'],
['Quis Gāium amplectitur?',[['aurelia']],'Aurēlia fīlium amplectitur.','g:dep','Who embraces Gaius?']]},

{id:'c17',title:'Numerī',svg:SVG17,
sents:[
['In|in|inabl lūdō|ludus|inabl magister|magister|nom discipulōs|discipulus|accpl numerāre|numero|inf docet|doceo|v3s .','At school the teacher teaches the pupils to count.'],
['Magister|magister|nom : « Gāī|gaius|voc , quot|quot| sunt|sum|esse decem|decem|num et|et|conj vīgintī|viginti|num ? »','The teacher: "Gaius, how many are ten and twenty?"'],
['Gāius|gaius|nom : « Decem|decem|num et|et|conj vīgintī|viginti|num sunt|sum|esse trīgintā|triginta|num . »','Gaius: "Ten and twenty are thirty."'],
['« Rēctē|recte| ! » inquit|inquit|v3s magister|magister|nom . « Ā|ab|prepabl mē|ego|abl,agent,pers laudāris|laudo|pass12 , Gāī|gaius|voc . »','"Right!" says the teacher. "You are praised by me, Gaius."'],
['Gāius|gaius|nom laetus|laetus|adj est|sum|esse : « Ā|ab|prepabl magistrō|magister|abl,agent laudor|laudo|pass12 ! »','Gaius is happy: "I am praised by the teacher!"'],
['Tum|tum| magister|magister|nom Claudiam|claudia|acc interrogat|interrogo|v3s : « Quot|quot| sunt|sum|esse centum|centum|num dēnāriī|denarius|nompl et|et|conj ducentī|ducenti|num,nompl dēnāriī|denarius|nompl ? »','Then the teacher questions Claudia: "How many are a hundred denarii and two hundred denarii?"'],
['Claudia|claudia|nom : « Trecentī|trecenti|num,nompl dēnāriī|denarius|nompl sunt|sum|esse . »','Claudia: "They are three hundred denarii."'],
['« Quot|quot| sunt|sum|esse quīngentī|quingenti|num,nompl dēnāriī|denarius|nompl et|et|conj quīngentī|quingenti|num,nompl ? »','"How many are five hundred denarii and five hundred?"'],
['« Mīlle|mille|num dēnāriī|denarius|nompl sunt|sum|esse ! » respondet|respondeo|v3s Claudia|claudia|nom .','"They are a thousand denarii!" answers Claudia.'],
['Discipulī|discipulus|nompl : « Mīlle|mille|num dēnāriōs|denarius|accpl nōn|non|conj habēmus|habeo|v1p ! »','The pupils: "We don\'t have a thousand denarii!"'],
['Magister|magister|nom Aulum|aulus|acc interrogat|interrogo|v3s ; Aulus|aulus|nom nōn|non|conj respondet|respondeo|v3s , nam|nam| dormit|dormio|v3s .','The teacher questions Aulus; Aulus does not answer, for he is asleep.'],
['Magister|magister|nom clāmat|clamo|v3s : « Aule|aulus|voc , ā|ab|prepabl mē|ego|abl,agent,pers vocāris|voco|pass12 ! » Aulus|aulus|nom : « Cūr|cur| vocor|voco|pass12 ? Nōn|non|conj dormiō|dormio|v1s ! »','The teacher shouts: "Aulus, you are being called by me!" Aulus: "Why am I being called? I\'m not asleep!"'],
['Omnēs|omnis|adj,nompl rīdent|rideo|v3p ; etiam|etiam| magister|magister|nom rīdet|rideo|v3s .','Everyone laughs; even the teacher laughs.'],
['« Hodiē|hodie| omnēs|omnis|adj,nompl laudāminī|laudo|pass12 , discipulī|discipulus|voc . » « Laudāmur|laudo|pass12 ! » clāmant|clamo|v3p discipulī|discipulus|nompl .','"Today you are all praised, pupils." "We are praised!" shout the pupils.']],
comp:[
['Quid magister discipulōs docet?',['Numerāre.','Cantāre.','Nāvigāre.'],'v:numero g:inf'],
['Quot sunt decem et vīgintī?',['Trīgintā.','Quadrāgintā.','Vīgintī.'],'g:num v:triginta'],
['Quis ā magistrō prīmus laudātur?',['Gāius.','Aulus.','Ferōx.'],'g:pass12 v:laudo'],
['Quot sunt quīngentī dēnāriī et quīngentī?',['Mīlle.','Centum.','Quīngentī.'],'g:numbig v:mille'],
['Cūr Aulus nōn respondet?',['Dormit.','Īrātus est.','Tabulam nōn habet.'],'v:dormio']],
form:[
['Ā magistrō ___, Gāī.',['laudāris','laudor','laudātur'],'g:pass12','You are praised by the teacher, Gaius.'],
['Gāius: « Ā magistrō ___! »',['laudor','laudāris','laudāmur'],'g:pass12','Gaius: "I am praised by the teacher!"'],
['Aule, ā mē ___!',['vocāris','vocor','vocāminī'],'g:pass12','Aulus, you are being called by me!'],
['Hodiē omnēs ___, discipulī.',['laudāminī','laudāmur','laudantur'],'g:pass12','Today you are all praised, pupils.'],
['Centum dēnāriī et ducentī dēnāriī ___ dēnāriī sunt.',['trecentī','trecentōs','trecentīs'],'g:numbig','A hundred denarii and two hundred denarii are three hundred denarii.']],
prod:[
['Quot sunt decem et vīgintī?',[['triginta']],'Trīgintā sunt.','g:num','How many are ten and twenty?'],
['Quid dīcit Aulus?',[['cur','vocor'],['non','dormio']],'« Cūr vocor? Nōn dormiō! »','g:pass12 g:v1s','What does Aulus say?'],
['Habentne discipulī mīlle dēnāriōs?',[['non','habent']],'Nōn habent; mīlle dēnāriōs nōn habent.','g:numbig','Do the pupils have a thousand denarii?']]});
})();
