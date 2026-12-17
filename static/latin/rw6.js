/* Latina Viva: chapters VI–VIII, third sections (filling the structure inventory). Original text. */
(function(){
const M=window.LV_MORE;if(!M)return;
Object.assign(M.lex,{
quam3:['tam … quam','eōdem modō, aequē','as … as'],
solum:['nōn sōlum … sed etiam','nōn ūnum, sed etiam alterum','not only … but also'],
sibi:['sibi (datīvus: sē)','eī ipsī','(to/for) himself, herself, themselves'],
celo:['cēlō, -āre','abdere, ut nēmō videat','hide'],
praetereo:['praetereō, -īre','prope et ultrā īre','go past'],
relinquo:['relinquō, relinquere','nōn sēcum sūmere, ibi pōnere et abīre','leave (behind)'],
servo:['servō, -āre','tenēre, nōn dare','keep'],
syra:['Syra, -ae f.','nōmen ancillae','Syra (a maid)',1]
});
const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c6',{title:'Rōmā Ostiam',
sents:[
['Vesperī|vesperi| Titus|titus|nom et|et|conj Gāius|gaius|nom Rōmā|roma|abl,town Ostiam|ostia|acc,town redeunt|redeo|v3p .','In the evening Titus and Gaius return from Rome to Ostia.'],
['Plaustrum|plaustrum|nom vacuum|vacuus|adj nōn|non|conj ab|ab|agent asinō|asinus|abl,agent , sed|sed|conj ab|ab|agent equō|equus|abl,agent Rūfī|rufus|gen trahitur|traho|pass3 , quia|quia| asinus|asinus|nom fessus|fessus|adj est|sum|esse .','The empty cart is pulled not by the donkey but by Rufus\'s horse, because the donkey is tired.'],
['Asinus|asinus|nom nōn|non|conj trahit|traho|v3s , sed|sed|conj post|post| plaustrum|plaustrum|acc lentē|lente| ambulat|ambulo|v3s .','The donkey does not pull, but walks slowly behind the cart.'],
['Via|via|nom ab|ab|prepabl urbe|urbs|abl,prepabl,decl3 Rōmā|roma|abl ad|ad|adacc oppidum|oppidum|acc,adacc Ostiam|ostia|acc longa|longus|adj est|sum|esse ; in|in|inabl viā|via|inabl multī|multus|adj,nompl hominēs|homo|nompl,decl3 videntur|video|pass3 .','The road from the city of Rome to the town of Ostia is long; on the road many people are seen.'],
['Gāius|gaius|nom patrem|pater|acc,decl3 rogat|rogo|v3s : « Unde|unde| veniunt|venio|v3p hominēs|homo|nompl,decl3 ? Quō|quo| eunt|eo|v3p ? »','Gaius asks his father: "Where do the people come from? Where are they going?"'],
['Titus|titus|nom respondet|respondeo|v3s : « Multī|multus|adj,nompl hominēs|homo|nompl,decl3 Ostiā|ostia|abl,town veniunt|venio|v3p et|et|conj Rōmam|roma|acc,town eunt|eo|v3p ; multī|multus|adj,nompl Rōmā|roma|abl,town Ostiam|ostia|acc,town redeunt|redeo|v3p . »','Titus answers: "Many people come from Ostia and go to Rome; many go back from Rome to Ostia."'],
['« Unde|unde| venit|venio|v3s vir|vir|nom cum|cum|prepabl equō|equus|abl,prepabl magnō|magnus|adj,abl ? » « Vir|vir|nom Rōmā|roma|abl,town venit|venio|v3s et|et|conj Ostiam|ostia|acc,town it|eo|v3s . »','"Where does the man with the big horse come from?" "The man comes from Rome and is going to Ostia."'],
['« Quō|quo| it|eo|v3s fēmina|femina|nom cum|cum|prepabl ancillīs|ancilla|abl,ablpl,prepabl ? » « Fēmina|femina|nom ad|ad|adacc portum|portus|acc,adacc,decl4 it|eo|v3s , ubi|ubi| nāvis|navis|nom,decl3 magna|magnus|adj est|sum|esse . »','"Where is the woman with the maids going?" "The woman is going to the harbour, where there is a big ship."'],
['Gāius|gaius|nom : « Estne|sum|esse,ne via|via|nom ab|ab|prepabl Ostiā|ostia|abl,prepabl ad|ad|adacc Rōmam|roma|acc,adacc tam|tam| longa|longus|adj quam|quam3| via|via|nom ā|ab|prepabl Rōmā|roma|abl,prepabl ad|ad|adacc Ostiam|ostia|acc,adacc ? »','Gaius: "Is the road from Ostia to Rome as long as the road from Rome to Ostia?"'],
['Titus|titus|nom rīdet|rideo|v3s : « Est|sum|esse ! Ūna|unus|num via|via|nom est|sum|esse , Gāī|gaius|voc ! »','Titus laughs: "It is! It is one road, Gaius!"'],
['Sed|sed|conj vesperī|vesperi| Gāius|gaius|nom nōn|non|conj tam|tam| laetus|laetus|adj est|sum|esse quam|quam3| māne|mane| , quia|quia| fessus|fessus|adj est|sum|esse .','But in the evening Gaius is not as cheerful as in the morning, because he is tired.'],
['Titus|titus|nom fīlium|filius|acc in|in|inabl plaustrō|plaustrum|inabl pōnit|pono|v3s : nunc|nunc| Gāius|gaius|nom nōn|non|conj ambulat|ambulo|v3s , sed|sed|conj ab|ab|agent equō|equus|abl,agent vehitur|veho|pass3 .','Titus puts his son in the cart: now Gaius does not walk, but is carried by the horse.'],
['Prope|prope| viam|via|acc sunt|sum|esse hortī|hortus|nompl et|et|conj vīllae|villa|nompl ; in|in|inabl hortīs|hortus|inabl,ablpl rosae|rosa|nompl et|et|conj līlia|lilium|nompl videntur|video|pass3 .','Near the road there are gardens and villas; in the gardens roses and lilies are seen.'],
['Subitō|subito| Gāius|gaius|nom in|in|inabl viā|via|inabl virum|vir|acc malum|malus|adj,acc videt|video|v3s : inimīcus|inimicus|nom Titī|titus|gen est|sum|esse !','Suddenly Gaius sees a bad man on the road: it is Titus\'s enemy!'],
['« Unde|unde| venit|venio|v3s inimīcus|inimicus|nom , pater|pater|voc,decl3 ? Quō|quo| it|eo|v3s ? »','"Where is the enemy coming from, father? Where is he going?"'],
['Titus|titus|nom respondet|respondeo|v3s : « Rōmā|roma|abl,town venit|venio|v3s et|et|conj Ostiam|ostia|acc,town it|eo|v3s , nōn|non|conj ad|ad|adacc portum|portus|acc,adacc,decl4 , sed|sed|conj ad|ad|adacc tabernam|taberna|acc,adacc . »','Titus answers: "He is coming from Rome and going to Ostia, not to the harbour but to a shop."'],
['Inimīcus|inimicus|nom Titum|titus|acc videt|video|v3s , sed|sed|conj nihil|nihil| dīcit|dico|v3s et|et|conj ambulat|ambulo|v3s .','The enemy sees Titus, but says nothing and walks on.'],
['Gāius|gaius|nom rogat|rogo|v3s : « Cūr|cur| inimīcus|inimicus|nom nōn|non|conj ab|ab|agent equō|equus|abl,agent , sed|sed|conj ab|ab|agent asinō|asinus|abl,agent vehitur|veho|pass3 ? »','Gaius asks: "Why is the enemy carried not by a horse but by a donkey?"'],
['Titus|titus|nom rīdet|rideo|v3s : « Asinus|asinus|nom eius|is|gen,isea tam|tam| parvus|parvus|adj est|sum|esse quam|quam3| canis|canis|nom,decl3 ! Ecce|ecce| , ab|ab|agent asinō|asinus|abl,agent parvō|parvus|adj,abl vir|vir|nom magnus|magnus|adj portātur|porto|pass3 ! »','Titus laughs: "His donkey is as small as a dog! Look, a big man is carried by a small donkey!"'],
['Gāius|gaius|nom quoque|quoque| rīdet|rideo|v3s . Iam|iam| Ostia|ostia|nom vidētur|video|pass3 : ecce|ecce| portus|portus|nom,decl4 , ecce|ecce| nāvēs|navis|nompl,decl3 !','Gaius laughs too. Now Ostia comes into view: there is the harbour, there are the ships!'],
['Claudia|claudia|nom et|et|conj Aurēlia|aurelia|nom ante|ante| casam|casa|acc stant|sto|v3p ; Ferōx|ferox|nom ex|ex|prepabl casā|casa|abl,prepabl ad|ad|adacc plaustrum|plaustrum|acc,adacc currit|curro|v3s .','Claudia and Aurelia stand in front of the house; Ferox runs out of the house to the cart.'],
['Claudia|claudia|nom clāmat|clamo|v3s : « Gāī|gaius|voc ! Suntne|sum|esse,ne Rōmae|roma|loc multa|multus|adj,nompl templa|templum|nompl ? »','Claudia shouts: "Gaius! Are there many temples in Rome?"'],
['« Multa|multus|adj,nompl templa|templum|nompl sunt|sum|esse , et|et|conj multī|multus|adj,nompl equī|equus|nompl et|et|conj plaustra|plaustrum|nompl : Rōma|roma|nom nōn|non|conj tam|tam| parva|parvus|adj est|sum|esse quam|quam3| Ostia|ostia|nom ! »','"There are many temples, and many horses and carts: Rome is not as small as Ostia!"'],
['Titus|titus|nom et|et|conj Gāius|gaius|nom in|in|inabl casam|casa|acc intrant|intro|v3p ; plaustrum|plaustrum|nom ā|ab|agent Titō|titus|abl,agent in|in|inabl hortō|hortus|inabl pōnitur|pono|pass3 .','Titus and Gaius go into the house; the cart is put in the garden by Titus.']],
comp:[
['Unde Titus et Gāius vesperī redeunt?',['Rōmā.','Ostiā.','Ā portū.'],'g:town'],
['Cūr plaustrum ab equō trahitur?',['Quia asinus fessus est.','Quia equus parvus est.','Quia Rūfus in plaustrō est.'],'g:pass3 g:agent'],
['Quō it inimīcus Titī?',['Ostiam, ad tabernam.','Rōmam, ad forum.','Ad portum, ad nāvem.'],'g:town g:adacc'],
['Estne asinus inimīcī magnus?',['Nōn est: tam parvus est quam canis.','Est: tam magnus est quam equus.','Inimīcus asinum nōn habet.'],'v:tam'],
['Quid Claudia rogat?',['Suntne Rōmae multa templa?','Ubi est Ferōx?','Cūr Gāius fessus est?'],'g:loc']],
form:[
['Titus et Gāius Rōmā ___ redeunt.',['Ostiam','Ostiā','Ostiae'],'g:town','Titus and Gaius return from Rome to Ostia.'],
['Plaustrum ab equō ___.',['trahitur','trahit','trahunt'],'g:pass3','The cart is pulled by the horse.'],
['Gāius ab ___ vehitur.',['equō','equus','equum'],'g:agent','Gaius is carried by the horse.'],
['Asinus tam parvus est ___ canis.',['quam','quod','quia'],'v:tam','The donkey is as small as a dog.'],
['Suntne ___ multa templa?',['Rōmae','Rōmam','Rōma'],'g:loc','Are there many temples in Rome?']],
prod:[
['Unde venit inimīcus?',[['roma']],'Rōmā venit.','g:town','Where does the enemy come from?'],
['Quō it inimīcus?',[['ostiam']],'Ostiam it, ad tabernam.','g:town','Where is the enemy going?']]});

P('c7',{title:'Avus et Ferōx',
sents:[
['Vesperī|vesperi| Pūblius|publius|nom , avus|avus|nom Claudiae|claudia|gen , in|in|inabl hortō|hortus|inabl sedet|sedeo|v3s et|et|conj neptī|neptis|dat,decl3 fābulam|fabula|acc nārrat|narro|v3s .','In the evening Publius, Claudia\'s grandfather, sits in the garden and tells his granddaughter a story.'],
['Claudia|claudia|nom avō|avus|dat ānulum|anulus|acc suum|suus|adj,acc,suus mōnstrat|monstro|v3s : « Ecce|ecce| ānulus|anulus|nom , dōnum|donum|nom patris|pater|gen,decl3 ! »','Claudia shows her grandfather her ring: "Look, the ring, a present from father!"'],
['Pūblius|publius|nom ānulum|anulus|acc spectat|specto|v3s : « Nōnne|nonne| ānulus|anulus|nom pulcher|pulcher|adj est|sum|esse ? Nōnne|nonne| puellae|puella|dat placet|placeo|v3s ? »','Publius looks at the ring: "Isn\'t the ring beautiful? Doesn\'t the girl like it?" (literally: doesn\'t it please the girl?)'],
['Claudia|claudia|nom rīdet|rideo|v3s : « Ānulus|anulus|nom nōn|non|conj sōlum|solum| puellae|puella|dat , sed|sed|conj etiam|etiam| canī|canis|dat,decl3 placet|placeo|v3s ! »','Claudia laughs: "The ring pleases not only the girl but also the dog!"'],
['Claudia|claudia|nom avō|avus|dat fābulam|fabula|acc dē|de| Ferōce|ferox|abl,decl3 et|et|conj ānulō|anulus|abl nārrat|narro|v3s : Ferōx|ferox|nom ānulum|anulus|acc capit|capio|v3s et|et|conj sibi|sibi|dat servat|servo|v3s .','Claudia tells her grandfather the story about Ferox and the ring: Ferox takes the ring and keeps it for himself.'],
['Ferōx|ferox|nom ānulum|anulus|acc nōn|non|conj Claudiae|claudia|dat , sed|sed|conj sibi|sibi|dat capit|capio|v3s ; sē|se|acc sub|sub| rosīs|rosa|abl,ablpl cēlat|celo|v3s .','Ferox takes the ring not for Claudia but for himself; he hides himself under the roses.'],
['Avus|avus|nom rīdet|rideo|v3s : « Ferōx|ferox|nom nōn|non|conj sōlum|solum| ferōx|ferox|adj , sed|sed|conj etiam|etiam| improbus|improbus|adj est|sum|esse ! »','Grandfather laughs: "Ferox is not only fierce, but also naughty!"'],
['Ferōx|ferox|nom ad|ad|adacc avum|avus|acc,adacc currit|curro|v3s et|et|conj sē|se|acc ad|ad|adacc pedēs|pes|accpl,decl3 eius|is|gen,isea pōnit|pono|v3s .','Ferox runs to the grandfather and lays himself down at his feet.'],
['Pūblius|publius|nom canī|canis|dat,decl3 cibum|cibus|acc dat|do|v3s ; Ferōx|ferox|nom cibum|cibus|acc sibi|sibi|dat sūmit|sumo|v3s et|et|conj edit|edo|v3s .','Publius gives the dog food; Ferox takes the food for himself and eats.'],
['« Nōnne|nonne| canis|canis|nom,decl3 bonus|bonus|adj est|sum|esse ? » rogat|rogo|v3s Claudia|claudia|nom . « Est|sum|esse , sed|sed|conj neque|neque| ānulum|anulus|acc neque|neque| mālum|malum|acc in|in|inabl mēnsā|mensa|inabl relinquit|relinquo|v3s ! »','"Isn\'t the dog good?" Claudia asks. "He is, but he leaves neither a ring nor an apple on the table!"'],
['Tum|tum| Aurēlia|aurelia|nom ex|ex|prepabl casā|casa|abl,prepabl venit|venio|v3s et|et|conj Pūbliō|publius|dat pōculum|poculum|acc aquae|aqua|gen dat|do|v3s .','Then Aurelia comes out of the house and gives Publius a cup of water.'],
['Pūblius|publius|nom Aurēliae|aurelia|dat grātiās|gratia|accpl agit|ago|v3s et|et|conj Claudiae|claudia|dat ōsculum|osculum|acc dat|do|v3s .','Publius thanks Aurelia and gives Claudia a kiss.'],
['Gāius|gaius|nom quoque|quoque| venit|venio|v3s ; avō|avus|dat nōn|non|conj sōlum|solum| mālum|malum|acc , sed|sed|conj etiam|etiam| rosam|rosa|acc dat|do|v3s .','Gaius comes too; he gives his grandfather not only an apple but also a rose.'],
['Avus|avus|nom : « Nōnne|nonne| Gāius|gaius|nom quoque|quoque| mālum|malum|acc habet|habeo|v3s ? » Sed|sed|conj Gāius|gaius|nom nūllum|nullus|adj,acc mālum|malum|acc habet|habeo|v3s : Ferōx|ferox|nom mālum|malum|acc eius|is|gen,isea sibi|sibi|dat capit|capio|v3s !','Grandfather: "Doesn\'t Gaius have an apple too?" But Gaius has no apple: Ferox takes his apple for himself!'],
['Omnēs|omnis|adj,nompl,decl3 rīdent|rideo|v3p ; Ferōx|ferox|nom neque|neque| rīdet|rideo|v3s neque|neque| dormit|dormio|v3s , sed|sed|conj mālum|malum|acc edit|edo|v3s .','Everyone laughs; Ferox neither laughs nor sleeps, but eats the apple.']],
comp:[
['Cui Claudia ānulum mōnstrat?',['Avō.','Mātrī.','Gāiō.'],'g:dat'],
['Cui ānulus placet?',['Nōn sōlum Claudiae, sed etiam Ferōcī.','Sōlum Gāiō, nōn Claudiae.','Neque Claudiae neque Ferōcī.'],'g:dat v:solum'],
['Cui Ferōx ānulum capit?',['Sibi.','Claudiae.','Avō.'],'v:sibi'],
['Quid Aurēlia Pūbliō dat?',['Pōculum aquae.','Rosam.','Mālum.'],'g:dat'],
['Quid Gāius avō dat?',['Nōn sōlum mālum, sed etiam rosam.','Nōn sōlum rosam, sed etiam ānulum.','Neque mālum neque rosam, sed librum.'],'v:solum']],
form:[
['Claudia ___ ānulum mōnstrat.',['avō','avus','avum'],'g:dat','Claudia shows the ring to her grandfather.'],
['Ferōx ānulum ___ capit.',['sibi','sē','suus'],'v:sibi','Ferox takes the ring for himself.'],
['Pūblius ___ cibum dat.',['canī','canis','canem'],'g:dat g:decl3','Publius gives the dog food.'],
['___ ānulus pulcher est?',['Nōnne','Num','Quot'],'v:nonne','The ring is beautiful, isn\'t it?'],
['Ferōx ___ rīdet neque dormit.',['neque','nōn','sed'],'v:neque','Ferox neither laughs nor sleeps.']],
prod:[
['Quid Gāius avō dat?',[['malum','rosam']],'Nōn sōlum mālum, sed etiam rosam avō dat.','g:dat v:solum','What does Gaius give his grandfather?'],
['Cui Ferōx mālum capit?',[['sibi']],'Ferōx mālum sibi capit.','v:sibi','For whom does Ferox take the apple?']]});

P('c8',{title:'Quī, quae, quod',
sents:[
['Postrīdiē|postridie| Lūcius|lucius|nom tabernārius|tabernarius|nom ante|ante| tabernam|taberna|acc stat|sto|v3s et|et|conj fēminās|femina|accpl spectat|specto|v3s , quae|qui|nompl,rel praetereunt|praetereo|v3p .','The next day Lucius the shopkeeper stands in front of his shop and watches the women who pass by.'],
['Fēmina|femina|nom , quam|qui|acc,rel Lūcius|lucius|nom videt|video|v3s , Aurēlia|aurelia|nom est|sum|esse , cuius|qui|gen,rel fīlia|filia|nom ānulum|anulus|acc pulchrum|pulcher|adj,acc habet|habeo|v3s .','The woman whom Lucius sees is Aurelia, whose daughter has a beautiful ring.'],
['Cum|cum|prepabl Aurēliā|aurelia|abl,prepabl est|sum|esse ancilla|ancilla|nom , cui|qui|dat,rel nōmen|nomen|nom,decl3 Syra|syra|nom est|sum|esse .','With Aurelia is a maid whose name is Syra.'],
['Lūcius|lucius|nom : « Salvē|salveo|imp , Aurēlia|aurelia|voc ! Hae|hic|nompl,hic vestēs|vestis|nompl,decl3 , quae|qui|nompl,rel in|in|inabl mēnsā|mensa|inabl sunt|sum|esse , novae|novus|adj,nompl sunt|sum|esse . »','Lucius: "Hello, Aurelia! These clothes, which are on the table, are new."'],
['Aurēlia|aurelia|nom : « Quantī|quantus|price cōnstat|consto|v3s haec|hic|nom,hic tunica|tunica|nom , quae|qui|nom,rel tam|tam| alba|albus|adj est|sum|esse ? »','Aurelia: "How much does this tunic, which is so white, cost?"'],
['Lūcius|lucius|nom tunicam|tunica|acc manū|manus|abl,ablmeans,decl4 tenet|teneo|v3s : « Haec|hic|nom,hic tunica|tunica|nom octō|octo|num dēnāriīs|denarius|abl,ablpl,price cōnstat|consto|v3s ; illa|ille|nom,hic , quae|qui|nom,rel in|in|inabl sellā|sella|inabl est|sum|esse , quattuor|quattuor|num . »','Lucius holds a tunic in his hand: "This tunic costs eight denarii; that one, which is on the chair, four."'],
['Aurēlia|aurelia|nom illam|ille|acc,hic tunicam|tunica|acc emit|emo|v3s , nōn|non|conj hanc|hic|acc,hic : nam|nam| pecūnia|pecunia|nom , quam|qui|acc,rel in|in|inabl sacculō|sacculus|inabl habet|habeo|v3s , nōn|non|conj tanta|tantus|adj est|sum|esse quantum|quantus|adj pretium|pretium|nom huius|hic|gen,hic tunicae|tunica|gen .','Aurelia buys that tunic, not this one: for the money she has in her purse is not as much as the price of this tunic.'],
['Tum|tum| vir|vir|nom tabernam|taberna|acc intrat|intro|v3s , quem|qui|acc,rel Aurēlia|aurelia|nom nōn|non|conj amat|amo|v3s : is|is|nom,isea est|sum|esse inimīcus|inimicus|nom Titī|titus|gen .','Then a man comes into the shop whom Aurelia does not like: he is Titus\'s enemy.'],
['Inimīcus|inimicus|nom gemmās|gemma|accpl spectat|specto|v3s , quās|qui|accpl,rel Lūcius|lucius|nom in|in|inabl mēnsā|mensa|inabl pōnit|pono|v3s , et|et|conj rogat|rogo|v3s : « Quantī|quantus|price cōnstant|consto|v3p hae|hic|nompl,hic gemmae|gemma|nompl ? »','The enemy looks at the gems which Lucius puts on the table, and asks: "How much do these gems cost?"'],
['« Gemmae|gemma|nompl , quārum|qui|gen,rel pretium|pretium|nom magnum|magnus|adj est|sum|esse , centum|centum|num sēstertiīs|sestertius|abl,ablpl,price cōnstant|consto|v3p ; aliae|alius|adj,nompl , quae|qui|nompl,rel parvae|parvus|adj,nompl sunt|sum|esse , vīgintī|viginti|num . »','"The gems whose price is high cost a hundred sesterces; others, which are small, twenty."'],
['Inimīcus|inimicus|nom gemmās|gemma|accpl , quārum|qui|gen,rel pretium|pretium|nom magnum|magnus|adj est|sum|esse , sūmit|sumo|v3s et|et|conj clāmat|clamo|v3s : « Pecūnia|pecunia|nom mea|meus|adj tanta|tantus|adj est|sum|esse quanta|quantus|adj pecūnia|pecunia|nom Lūciī|lucius|gen ! »','The enemy takes the gems whose price is high and shouts: "My money is as great as Lucius\'s money!"'],
['Sed|sed|conj sacculus|sacculus|nom , quem|qui|acc,rel inimīcus|inimicus|nom aperit|aperio|v3s , vacuus|vacuus|adj est|sum|esse : nūllī|nullus|adj,nompl nummī|nummus|nompl in|in|inabl eō|is|inabl,isea sunt|sum|esse !','But the purse which the enemy opens is empty: there are no coins in it!'],
['Lūcius|lucius|nom rīdet|rideo|v3s ; Aurēlia|aurelia|nom quoque|quoque| rīdet|rideo|v3s et|et|conj cum|cum|prepabl Syrā|syra|abl,prepabl , quae|qui|nom,rel tunicam|tunica|acc portat|porto|v3s , ad|ad|adacc casam|casa|acc,adacc redit|redeo|v3s .','Lucius laughs; Aurelia laughs too and goes back home with Syra, who carries the tunic.'],
['Domī|domi| Claudia|claudia|nom rogat|rogo|v3s : « Cuius|quis|gen est|sum|esse haec|hic|nom,hic tunica|tunica|nom ? Estne|sum|esse,ne Claudiae|claudia|gen ? » Aurēlia|aurelia|nom rīdet|rideo|v3s : « Nōn|non|conj Claudiae|claudia|gen , sed|sed|conj Aurēliae|aurelia|gen est|sum|esse ! »','At home Claudia asks: "Whose is this tunic? Is it Claudia\'s?" Aurelia laughs: "It is not Claudia\'s, but Aurelia\'s!"']],
comp:[
['Quem Lūcius ante tabernam videt?',['Aurēliam.','Claudiam.','Titum.'],'g:rel'],
['Quantī cōnstat tunica quam Lūcius manū tenet?',['Octō dēnāriīs.','Quattuor dēnāriīs.','Centum sēstertiīs.'],'g:price'],
['Cūr Aurēlia illam tunicam emit, nōn hanc?',['Quia pecūnia eius nōn tanta est quantum pretium huius tunicae.','Quia haec tunica nōn tam alba est quam illa tunica.','Quia Syra illam tunicam amat et hanc nōn amat.'],'v:tantus'],
['Quid in sacculō inimīcī est?',['Nihil: sacculus vacuus est.','Centum sēstertiī et gemmae multae.','Gemmae et ānulus aureus.'],'g:rel'],
['Cuius est tunica nova?',['Aurēliae.','Claudiae.','Syrae.'],'g:gen']],
form:[
['Fēmina, ___ Lūcius videt, Aurēlia est.',['quam','quae','cuius'],'g:rel','The woman whom Lucius sees is Aurelia.'],
['Aurēlia, ___ fīlia ānulum habet.',['cuius','quae','quam'],'g:rel g:gen','Aurelia, whose daughter has a ring.'],
['Ancilla, ___ nōmen Syra est.',['cui','quae','quem'],'g:rel g:dat','A maid whose name (literally: to whom the name) is Syra.'],
['Pecūnia mea tanta est ___ tua.',['quanta','quam','quod'],'v:tantus','My money is as much as yours.'],
['Emō ___ tunicam, nōn hanc.',['illam','ille','illa'],'g:hic','I am buying that tunic, not this one.']],
prod:[
['Quem Aurēlia nōn amat?',[['inimicum']],'Aurēlia inimīcum Titī nōn amat.','g:rel','Whom does Aurelia not like?'],
['Cuius est haec tunica?',[['aureliae'],['mea']],'Haec tunica Aurēliae est.','g:gen','Whose is this tunic?']]});
})();
