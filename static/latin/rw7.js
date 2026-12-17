/* Latina Viva: chapters IX–XI, third sections (filling the structure inventory). Original text. */
(function(){
const M=window.LV_MORE;if(!M)return;
Object.assign(M.lex,{
atque:['atque','et (ac ante cōnsonantem)','and (also)']
});
const P=(id,part)=>{const r=M.rw[id];if(r&&r.parts)r.parts.push(part)};

P('c9',{title:'Dum pāstor numerat',
sents:[
['Vesperī|vesperi| Faustus|faustus|nom pāstor|pastor|nom,decl3 ovēs|ovis|accpl,decl3 ad|ad|adacc vīllam|villa|acc,adacc dūcit|duco|v3s , dum|dum| sōl|sol|nom,decl3 in|in|inabl caelō|caelum|inabl lūcet|luceo|v3s .','In the evening Faustus the shepherd leads the sheep to the farmhouse, while the sun is shining in the sky.'],
['Canis|canis|nom,decl3 pāstōris|pastor|gen,decl3 ante|ante| gregem|grex|acc,decl3 currit|curro|v3s ; pāstor|pastor|nom,decl3 ipse|ipse|nom post|post| gregem|grex|acc,decl3 ambulat|ambulo|v3s .','The shepherd\'s dog runs in front of the flock; the shepherd himself walks behind the flock.'],
['Multae|multus|adj,nompl ovēs|ovis|nompl,decl3 albae|albus|adj,nompl sunt|sum|esse , paucae|paucus|adj,nompl nigrae|niger|adj,nompl : color|color|nom,decl3 ovium|ovis|gen,decl3 nōn|non|conj ūnus|unus|num est|sum|esse .','Many sheep are white, a few black: the colour of the sheep is not just one.'],
['Faustus|faustus|nom ovēs|ovis|accpl,decl3 numerat|numero|v3s : « Ūna|unus|num , duae|duo|num , trēs|tres|num … centum|centum|num ! » Nūlla|nullus|adj ovis|ovis|nom,decl3 abest|absum|v3s .','Faustus counts the sheep: "One, two, three … a hundred!" No sheep is missing.'],
['Dum|dum| pāstor|pastor|nom,decl3 numerat|numero|v3s , Gāius|gaius|nom et|et|conj Claudia|claudia|nom cum|cum|prepabl avō|avus|abl,prepabl ad|ad|adacc collem|collis|acc,adacc,decl3 veniunt|venio|v3p .','While the shepherd is counting, Gaius and Claudia come to the hill with their grandfather.'],
['Pūblius|publius|nom pāstōrī|pastor|dat,decl3 pānem|panis|acc,decl3 et|et|conj māla|malum|accpl dat|do|v3s ; pāstor|pastor|nom,decl3 avō|avus|dat grātiās|gratia|accpl agit|ago|v3s .','Publius gives the shepherd bread and apples; the shepherd thanks the grandfather.'],
['Claudia|claudia|nom rogat|rogo|v3s : « Ubi|ubi| est|sum|esse lupus|lupus|nom , quem|qui|acc,rel canēs|canis|nompl,decl3 ā|ab|prepabl grege|grex|abl,prepabl,decl3 fugant|fugo|v3p ? »','Claudia asks: "Where is the wolf that the dogs chase away from the flock?"'],
['Pāstor|pastor|nom,decl3 respondet|respondeo|v3s : « Lupus|lupus|nom in|in|inabl silvā|silva|inabl est|sum|esse , sed|sed|conj nōn|non|conj semper|semper| in|in|inabl silvā|silva|inabl manet|maneo|v3s : vesperī|vesperi| ad|ad|adacc gregem|grex|acc,adacc,decl3 venit|venio|v3s . »','The shepherd answers: "The wolf is in the forest, but it does not always stay in the forest: in the evening it comes to the flock."'],
['« Lupus|lupus|nom dentēs|dens|accpl,decl3 ovibus|ovis|dat,decl3 ostendit|ostendo|v3s , et|et|conj ovēs|ovis|nompl,decl3 vōcem|vox|acc,decl3 lupī|lupus|gen audiunt|audio|v3p et|et|conj timent|timeo|v3p . »','"The wolf shows its teeth to the sheep, and the sheep hear the wolf\'s voice and are afraid."'],
['« Sed|sed|conj canēs|canis|nompl,decl3 pāstōrum|pastor|gen,decl3 magnī|magnus|adj,nompl sunt|sum|esse ; canēs|canis|nompl,decl3 lupōs|lupus|accpl ā|ab|prepabl gregibus|grex|abl,ablpl,prepabl,decl3 fugant|fugo|v3p . »','"But the shepherds\' dogs are big; the dogs chase the wolves away from the flocks."'],
['Gāius|gaius|nom ipse|ipse|nom ad|ad|adacc silvam|silva|acc,adacc it|eo|v3s , sed|sed|conj lupum|lupus|acc nōn|non|conj videt|video|v3s : in|in|inabl silvā|silva|inabl sunt|sum|esse multae|multus|adj,nompl arborēs|arbor|nompl,decl3 et|et|conj magna|magnus|adj umbra|umbra|nom .','Gaius himself goes to the forest, but he does not see the wolf: in the forest there are many trees and deep shade.'],
['Dum|dum| Gāius|gaius|nom in|in|inabl silvā|silva|inabl est|sum|esse , Ferōx|ferox|nom ante|ante| eum|is|acc,isea currit|curro|v3s et|et|conj lātrat|latro|v3s .','While Gaius is in the forest, Ferox runs in front of him and barks.'],
['Subitō|subito| Ferōx|ferox|nom nōn|non|conj lupum|lupus|acc , sed|sed|conj avem|avis|acc,decl3 videt|video|v3s : avis|avis|nom,decl3 in|in|inabl arbore|arbor|inabl,decl3 sedet|sedeo|v3s .','Suddenly Ferox sees not a wolf but a bird: the bird is sitting in a tree.'],
['Gāius|gaius|nom rīdet|rideo|v3s et|et|conj ad|ad|adacc avum|avus|acc,adacc redit|redeo|v3s : « Lupus|lupus|nom nōn|non|conj adest|adsum|v3s ; Ferōx|ferox|nom ipse|ipse|nom lupus|lupus|nom est|sum|esse ! »','Gaius laughs and goes back to his grandfather: "The wolf is not here; Ferox himself is the wolf!"'],
['Avus|avus|nom : « Canēs|canis|nompl,decl3 et|et|conj lupī|lupus|nompl dentēs|dens|accpl,decl3 magnōs|magnus|adj,accpl habent|habeo|v3p ; sed|sed|conj canis|canis|nom,decl3 hominibus|homo|dat,decl3 pāret|pareo|v3s , lupus|lupus|nom nēminī|nemo|dat . »','Grandfather: "Dogs and wolves have big teeth; but a dog obeys people, a wolf obeys nobody."'],
['Tum|tum| pāstor|pastor|nom,decl3 ovēs|ovis|accpl,decl3 in|in|inabl vīllam|villa|acc dūcit|duco|v3s , dum|dum| canis|canis|nom,decl3 ante|ante| portam|porta|acc stat|sto|v3s .','Then the shepherd leads the sheep into the farmhouse, while the dog stands in front of the gate.'],
['Gāius|gaius|nom et|et|conj Claudia|claudia|nom cum|cum|prepabl avō|avus|abl,prepabl Ostiam|ostia|acc,town redeunt|redeo|v3p ; Ferōx|ferox|nom ipse|ipse|nom eōs|is|accpl,isea dūcit|duco|v3s .','Gaius and Claudia go back to Ostia with their grandfather; Ferox himself leads them.'],
['Domī|domi| Claudia|claudia|nom mātrī|mater|dat,decl3 dē|de| ovibus|ovis|abl,ablpl,decl3 et|et|conj lupō|lupus|abl nārrat|narro|v3s : « Color|color|nom,decl3 ovium|ovis|gen,decl3 albus|albus|adj est|sum|esse , color|color|nom,decl3 lupōrum|lupus|gen niger|niger|adj ! »','At home Claudia tells her mother about the sheep and the wolf: "The colour of the sheep is white, the colour of wolves black!"'],
['Aurēlia|aurelia|nom rīdet|rideo|v3s : « Nēmō|nemo|nom lupum|lupus|acc timet|timeo|v3s , dum|dum| Ferōx|ferox|nom in|in|inabl casā|casa|inabl est|sum|esse ! »','Aurelia laughs: "Nobody is afraid of the wolf while Ferox is in the house!"']],
comp:[
['Quis post gregem ambulat?',['Pāstor ipse.','Canis pāstōris.','Lupus.'],'v:ipse'],
['Quid faciunt Gāius et Claudia, dum pāstor numerat?',['Ad collem veniunt.','In silvā dormiunt.','Ovēs numerant.'],'v:dum'],
['Quid Ferōx in silvā videt?',['Avem in arbore.','Lupum.','Ovem nigram.'],'g:acc'],
['Cui canis pāret?',['Hominibus.','Lupō.','Nēminī.'],'g:dat g:decl3'],
['Quis color ovium est?',['Albus, et paucārum niger.','Niger, et paucārum albus.','Ruber, et paucārum albus.'],'g:gen g:decl3']],
form:[
['Pāstor ___ post gregem ambulat.',['ipse','ipsa','ipsum'],'v:ipse','The shepherd himself walks behind the flock.'],
['Color ___ albus est.',['ovium','ovēs','ovibus'],'g:gen g:decl3','The colour of the sheep is white.'],
['Canēs lupōs ā ___ fugant.',['gregibus','gregēs','gregum'],'g:prepabl g:decl3','The dogs chase the wolves away from the flocks.'],
['Canis ___ pāret.',['hominibus','hominēs','hominum'],'g:dat g:decl3','A dog obeys people.'],
['___ pāstor numerat, līberī veniunt.',['Dum','Quia','Ubi'],'v:dum','While the shepherd is counting, the children come.']],
prod:[
['Quid Gāius dīcit dē Ferōce?',[['ferox','lupus']],'Ferōx ipse lupus est!','v:ipse','What does Gaius say about Ferox?'],
['Cui canis pāret, cui lupus?',[['hominibus','nemini']],'Canis hominibus pāret, lupus nēminī.','g:dat','Whom does a dog obey, whom a wolf?']]});

P('c10',{title:'Vōx in nocte',
sents:[
['Vesperī|vesperi| Pūblius|publius|nom cum|cum|prepabl līberīs|liberi|abl,ablpl,prepabl in|in|inabl hortō|hortus|inabl sedet|sedeo|v3s ; sōl|sol|nom,decl3 iam|iam| vidērī|video|inf,pass nōn|non|conj potest|possum|poss .','In the evening Publius sits in the garden with the children; the sun can no longer be seen.'],
['Avēs|avis|nompl,decl3 , quae|qui|nompl,rel in|in|inabl arboribus|arbor|inabl,ablpl,decl3 sunt|sum|esse , vidērī|video|inf,pass nōn|non|conj possunt|possum|poss , sed|sed|conj vōcēs|vox|nompl,decl3 avium|avis|gen,decl3 audīrī|audio|inf,pass possunt|possum|poss .','The birds in the trees cannot be seen, but the voices of the birds can be heard.'],
['Gāius|gaius|nom : « Cūr|cur| avēs|avis|nompl,decl3 vidērī|video|inf,pass nōn|non|conj possunt|possum|poss ? » Avus|avus|nom : « Quia|quia| in|in|inabl umbrā|umbra|inabl sunt|sum|esse ; sed|sed|conj vōx|vox|nom,decl3 avis|avis|gen,decl3 bene|bene| audītur|audio|pass3 . »','Gaius: "Why can\'t the birds be seen?" Grandfather: "Because they are in the shade; but a bird\'s voice is heard well."'],
['Tum|tum| vōx|vox|nom,decl3 hominis|homo|gen,decl3 audītur|audio|pass3 : « Tite|titus|voc ! Venī|venio|imp ad|ad|adacc portum|portus|acc,adacc,decl4 ! »','Then a man\'s voice is heard: "Titus! Come to the harbour!"'],
['Claudia|claudia|nom vōcem|vox|acc,decl3 hominis|homo|gen,decl3 audit|audio|v3s , sed|sed|conj hominem|homo|acc,decl3 ipsum|ipse|acc vidēre|video|inf nōn|non|conj potest|possum|poss .','Claudia hears the man\'s voice, but cannot see the man himself.'],
['« Cuius|quis|gen vōx|vox|nom,decl3 est|sum|esse ? » rogat|rogo|v3s Claudia|claudia|nom . Avus|avus|nom : « Vōx|vox|nom,decl3 Rūfī|rufus|gen est|sum|esse , quī|qui|nom,rel Titum|titus|acc vocat|voco|v3s . »','"Whose voice is it?" Claudia asks. Grandfather: "It is the voice of Rufus, who is calling Titus."'],
['Mox|mox| Rūfus|rufus|nom in|in|inabl hortum|hortus|acc intrat|intro|v3s ; Ferōx|ferox|nom pedem|pes|acc,decl3 eius|is|gen,isea lambit|lambo|v3s .','Soon Rufus comes into the garden; Ferox licks his foot.'],
['Rūfus|rufus|nom : « Ubi|ubi| est|sum|esse Titus|titus|nom ? Hodiē|hodie| in|in|inabl marī|mare|inabl,neut3 multī|multus|adj,nompl piscēs|piscis|nompl,decl3 capī|capio|inf,pass possunt|possum|poss ! »','Rufus: "Where is Titus? Today many fish can be caught in the sea!"'],
['Titus|titus|nom ex|ex|prepabl casā|casa|abl,prepabl venit|venio|v3s : « Piscēs|piscis|nompl,decl3 vesperī|vesperi| capī|capio|inf,pass nōn|non|conj possunt|possum|poss ! Nox|nox|nom,decl3 est|sum|esse ; nihil|nihil| vidērī|video|inf,pass potest|possum|poss ! »','Titus comes out of the house: "Fish cannot be caught in the evening! It is night; nothing can be seen!"'],
['Rūfus|rufus|nom rīdet|rideo|v3s : « Piscēs|piscis|nompl,decl3 nōn|non|conj videntur|video|pass3 , sed|sed|conj capiuntur|capio|pass3 ! »','Rufus laughs: "Fish are not seen, but they are caught!"'],
['Titus|titus|nom et|et|conj Rūfus|rufus|nom ad|ad|adacc portum|portus|acc,adacc,decl4 eunt|eo|v3p ; mox|mox| vōcēs|vox|nompl,decl3 eōrum|is|gen,isea audīrī|audio|inf,pass nōn|non|conj possunt|possum|poss .','Titus and Rufus go to the harbour; soon their voices can no longer be heard.'],
['Gāius|gaius|nom : « Pater|pater|nom,decl3 vidērī|video|inf,pass nōn|non|conj potest|possum|poss , neque|neque| vōx|vox|nom,decl3 eius|is|gen,isea audīrī|audio|inf,pass potest|possum|poss ! »','Gaius: "Father cannot be seen, nor can his voice be heard!"'],
['Avus|avus|nom : « Titus|titus|nom piscātor|piscator|nom,decl3 bonus|bonus|adj est|sum|esse : piscēs|piscis|nompl,decl3 ab|ab|agent eō|is|abl,agent,isea capiuntur|capio|pass3 , nōn|non|conj Titus|titus|nom ā|ab|agent piscibus|piscis|abl,ablpl,agent,decl3 ! »','Grandfather: "Titus is a good fisherman: fish are caught by him, not Titus by the fish!"'],
['Līberī|liberi|nompl rīdent|rideo|v3p et|et|conj in|in|inabl casam|casa|acc eunt|eo|v3p . Māne|mane| Titus|titus|nom redit|redeo|v3s : in|in|inabl nāve|navis|inabl,decl3 sunt|sum|esse multī|multus|adj,nompl piscēs|piscis|nompl,decl3 , quī|qui|nompl,rel vēndī|vendo|inf,pass possunt|possum|poss .','The children laugh and go into the house. In the morning Titus comes back: in the boat there are many fish, which can be sold.'],
['Claudia|claudia|nom piscēs|piscis|accpl,decl3 numerat|numero|v3s : « Centum|centum|num piscēs|piscis|nompl,decl3 ! Omnēs|omnis|adj,nompl,decl3 in|in|inabl forō|forum|inabl vēndī|vendo|inf,pass et|et|conj emī|emo|inf,pass possunt|possum|poss ! »','Claudia counts the fish: "A hundred fish! They can all be sold and bought in the forum!"'],
['Ferōx|ferox|nom piscem|piscis|acc,decl3 parvum|parvus|adj,acc capit|capio|v3s : is|is|nom,isea piscis|piscis|nom,decl3 nōn|non|conj vēndī|vendo|inf,pass , sed|sed|conj edī|edo|inf,pass potest|possum|poss !','Ferox grabs a small fish: that fish cannot be sold, but it can be eaten!']],
comp:[
['Cūr avēs vidērī nōn possunt?',['Quia in umbrā sunt.','Quia avēs nōn sunt in hortō.','Quia Gāius dormit.'],'g:pass g:poss'],
['Cuius vōx audītur?',['Rūfī.','Titī.','Aurēliae.'],'g:pass3'],
['Quid Rūfus dīcit?',['Hodiē multī piscēs capī possunt.','Nox est; nihil vidērī potest.','Piscēs vēndī nōn possunt.'],'g:pass g:poss'],
['Ā quō piscēs capiuntur?',['Ā Titō.','Ā Ferōce.','Ā līberīs.'],'g:agent'],
['Quid fit dē piscibus māne?',['In forō vēndī et emī possunt.','Ā Ferōce omnēs eduntur.','In mare redeunt.'],'g:pass']],
form:[
['Sōl iam ___ nōn potest.',['vidērī','vidēre','videt'],'g:pass g:poss','The sun can no longer be seen.'],
['Vōcēs avium ___ possunt.',['audīrī','audīre','audiunt'],'g:pass','The voices of the birds can be heard.'],
['Hodiē multī piscēs ___ possunt.',['capī','capere','capiunt'],'g:pass','Today many fish can be caught.'],
['Claudia vōcem ___ audit.',['hominis','homō','hominem'],'g:gen g:decl3','Claudia hears the man\'s voice.'],
['Ferōx ___ Rūfī lambit.',['pedem','pēs','pedis'],'g:acc g:decl3','Ferox licks Rufus\'s foot.']],
prod:[
['Quid vesperī vidērī nōn potest?',[['sol'],['aves'],['nihil']],'Sōl vidērī nōn potest.','g:pass g:poss','What cannot be seen in the evening?'],
['Quid fit dē piscibus in forō?',[['vēndi'],['emi']],'Piscēs in forō vēndī et emī possunt.','g:pass','What happens to the fish in the forum?']]});

P('c11',{title:'Quid medicus dīcit?',
sents:[
['Postrīdiē|postridie| Aulus|aulus|nom , amīcus|amicus|nom Gāiī|gaius|gen , ad|ad|adacc casam|casa|acc,adacc Titī|titus|gen venit|venio|v3s atque|atque| Gāium|gaius|acc vocat|voco|v3s .','The next day Aulus, a friend of Gaius, comes to Titus\'s house and calls Gaius.'],
['Aurēlia|aurelia|nom dīcit|dico|v3s Gāium|gaius|acc,indst aegrōtum|aegrotus|adj,acc,indst esse|sum|inf,indst nec|nec| ex|ex|prepabl casā|casa|abl,prepabl exīre|exeo|inf posse|possum|inf,indst .','Aurelia says that Gaius is ill and cannot go out of the house.'],
['Aulus|aulus|nom putat|puto|v3s Gāium|gaius|acc,indst nōn|non|conj graviter|graviter| aegrōtum|aegrotus|adj,acc,indst esse|sum|inf,indst .','Aulus thinks that Gaius is not seriously ill.'],
['Aulus|aulus|nom in|in|inabl cubiculum|cubiculum|acc intrat|intro|v3s atque|atque| Gāium|gaius|acc videt|video|v3s , quī|qui|nom,rel in|in|inabl lectō|lectus|inabl iacet|iaceo|v3s .','Aulus goes into the bedroom and sees Gaius, who is lying in bed.'],
['Gāius|gaius|nom dīcit|dico|v3s pedem|pes|acc,indst,decl3 suum|suus|adj,acc,suus dolēre|doleo|inf,indst nec|nec| sē|se|acc,indst ambulāre|ambulo|inf posse|possum|inf,indst .','Gaius says that his foot hurts and that he cannot walk.'],
['Aulus|aulus|nom pedem|pes|acc,decl3 Gāiī|gaius|gen spectat|specto|v3s : « Vulnus|vulnus|nom,neut3 nōn|non|conj magnum|magnus|adj est|sum|esse ! »','Aulus looks at Gaius\'s foot: "The wound is not big!"'],
['Tum|tum| medicus|medicus|nom venit|venio|v3s atque|atque| vulnus|vulnus|acc,neut3 aspicit|aspicio|v3s .','Then the doctor comes and looks at the wound.'],
['Medicus|medicus|nom dīcit|dico|v3s vulnus|vulnus|acc,neut3,indst nōn|non|conj grave|gravis|adj,neut3 esse|sum|inf,indst et|et|conj pedem|pes|acc,indst,decl3 iam|iam| sānum|sanus|adj,acc,indst esse|sum|inf,indst .','The doctor says that the wound is not serious and that the foot is already healthy.'],
['Medicus|medicus|nom Gāiō|gaius|dat dē|de| sanguine|sanguis|abl,decl3 et|et|conj dē|de| corpore|corpus|abl,neut3 nārrat|narro|v3s : « Sanguis|sanguis|nom,decl3 per|per| corpus|corpus|acc,neut3 fluit|fluo|v3s ; ē|ex|prepabl vulnere|vulnus|abl,prepabl,neut3 sanguis|sanguis|nom,decl3 nōn|non|conj iam|iam| fluit|fluo|v3s . »','The doctor tells Gaius about blood and about the body: "Blood flows through the body; blood is no longer flowing from the wound."'],
['Gāius|gaius|nom audit|audio|v3s medicum|medicus|acc,indst dīcere|dico|inf,indst sē|se|acc,indst mox|mox| ambulāre|ambulo|inf et|et|conj currere|curro|inf posse|possum|inf,indst .','Gaius hears the doctor say that he can soon walk and run.'],
['Gāius|gaius|nom gaudet|gaudeo|v3s atque|atque| cum|cum|prepabl Aulō|aulus|abl,prepabl in|in|inabl hortum|hortus|acc exit|exeo|v3s .','Gaius is glad and goes out into the garden with Aulus.'],
['Aulus|aulus|nom Claudiae|claudia|dat dīcit|dico|v3s Gāium|gaius|acc,indst nōn|non|conj aegrōtum|aegrotus|adj,acc,indst , sed|sed|conj stultum|stultus|adj,acc,indst esse|sum|inf,indst !','Aulus tells Claudia that Gaius is not ill, but silly!'],
['Claudia|claudia|nom rīdet|rideo|v3s atque|atque| dīcit|dico|v3s puerōs|puer|accpl,indst semper|semper| stultōs|stultus|adj,accpl,indst esse|sum|inf,indst .','Claudia laughs and says that boys are always silly.'],
['Ferōx|ferox|nom quoque|quoque| in|in|inabl hortum|hortus|acc currit|curro|v3s ; nec|nec| lupōs|lupus|accpl nec|nec| hominēs|homo|accpl,decl3 timet|timeo|v3s , sed|sed|conj avēs|avis|accpl,decl3 fugat|fugo|v3s .','Ferox runs into the garden too; he fears neither wolves nor people, but chases the birds.'],
['Vesperī|vesperi| Pūblius|publius|nom dē|de| corpore|corpus|abl,neut3 hūmānō|humanus|adj,abl nārrat|narro|v3s : corpus|corpus|nom,neut3 caput|caput|acc,neut3 , pectus|pectus|acc,neut3 , bracchia|bracchium|accpl , pedēs|pes|accpl,decl3 habet|habeo|v3s ; in|in|inabl pectore|pectus|inabl,neut3 est|sum|esse cor|cor|nom,neut3 .','In the evening Publius talks about the human body: the body has a head, a chest, arms and feet; in the chest is the heart.'],
['Gāius|gaius|nom dīcit|dico|v3s cor|cor|acc,neut3,indst suum|suus|adj,acc,suus laetum|laetus|adj,acc,indst esse|sum|inf,indst , quia|quia| pēs|pes|nom,decl3 nōn|non|conj iam|iam| dolet|doleo|v3s .','Gaius says that his heart is happy, because his foot no longer hurts.']],
comp:[
['Quid Aurēlia Aulō dīcit?',['Gāium aegrōtum esse nec exīre posse.','Gāium in hortō esse cum Claudiā.','Gāium sānum esse et cum Aulō exīre.'],'g:indst'],
['Quid medicus dīcit dē vulnere?',['Vulnus nōn grave esse.','Vulnus magnum esse.','Pedem dolēre.'],'g:indst'],
['Quid Gāius audit?',['Sē mox ambulāre et currere posse.','Sē nec ambulāre nec currere posse.','Vulnus magnum et grave esse.'],'g:indst g:inf'],
['Quid Claudia dīcit dē puerīs?',['Puerōs semper stultōs esse.','Puerōs aegrōtōs esse.','Puerōs bonōs esse.'],'g:indst'],
['Quid Ferōx timet?',['Nec lupōs nec hominēs.','Et lupōs et hominēs.','Avēs et medicum.'],'v:nec']],
form:[
['Aurēlia dīcit Gāium aegrōtum ___.',['esse','est','sunt'],'g:indst','Aurelia says that Gaius is ill.'],
['Gāius dīcit pedem suum ___.',['dolēre','dolet','dolent'],'g:indst g:inf','Gaius says that his foot hurts.'],
['Medicus dīcit ___ nōn grave esse.',['vulnus','vulneris','vulnere'],'g:indst g:neut3','The doctor says that the wound is not serious.'],
['Medicus ___ sanguine nārrat.',['dē','ad','ex'],'g:prepabl','The doctor talks about blood.'],
['Ferōx ___ lupōs nec hominēs timet.',['nec','et','nōn'],'v:nec','Ferox fears neither wolves nor people.']],
prod:[
['Quid medicus dīcit dē pede Gāiī?',[['pedem','sanum','esse']],'Medicus dīcit pedem iam sānum esse.','g:indst','What does the doctor say about Gaius\'s foot?'],
['Quid Aulus dīcit dē Gāiō?',[['gaium','stultum','esse']],'Aulus dīcit Gāium nōn aegrōtum, sed stultum esse.','g:indst','What does Aulus say about Gaius?']]});
})();
