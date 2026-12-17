/* Additions to LV_PLACE (placement-review.md). Run after place.js. */
(()=>{const L=window.LV_PLACE;if(!L)return;
const rm=(id,s)=>{const i=L.PG.findIndex(g=>g.id===id&&g.s===s);if(i>=0)L.PG.splice(i,1)};
const opt=(s,from,to)=>{const g=L.PG.find(g=>g.s===s);if(g){const i=g.o.indexOf(from);if(i>0)g.o[i]=to}};
/* B: fixes */
rm('ut','Tam fessus erat ut statim dormīret.');
L.PG.push({id:'ut',b:5,s:'Mīlitēs mīsit nē hostēs urbem caperent.',o:['He sent soldiers so that the enemy would not take the city.','He sent soldiers, and so the enemy did not take the city.','He sent soldiers when the enemy did not take the city.']});
rm('gerv','Carthāgō dēlenda est.');
L.PG.push({id:'gerv',b:5,s:'Haec epistula hodiē mittenda est.',o:['This letter must be sent today.','This letter was sent today.','This letter will send itself today.']});
rm('cum','Cum dīves esset, tamen nihil emēbat.');
L.PG.push({id:'cum',b:5,s:'Cum Gāius librum legeret, Dāvus intrāvit.',o:['While Gaius was reading the book, Davus came in.','Gaius read the book with Davus, who came in.','Because Davus came in, Gaius read the book.']});
opt('Liber quem legis meus est.','My book is reading you.','The book that I am reading is yours.');
opt('Nāvēs ventō moventur.','The ships move the wind.','The ships were moved by the wind.');
opt('Hic liber tibi legendus est.','This book is reading to you.','You have to give this book back.');
opt('Mīlitibus pugnandum est.','The soldiers are fighting for themselves.','The soldiers were fighting.');
opt('Dulce canēbat parva carmen puella.','The little song was singing sweetly to the girl.','The girl was singing a sweet little song.');
opt('Cum Rōmam vēnisset, senātum convocāvit.','He came to Rome with the senate.','He came to Rome while the senate was meeting.');
opt('Cum hostēs appropinquārent, mīlitēs portās clausērunt.','The soldiers shut the gates together with the enemy.','When the soldiers had shut the gates, the enemy approached.');
opt('Rōmulus urbem condidisse dīcitur.','It is said that the city founded Romulus.','Romulus is said to be founding the city.');
/* A: re-band and new slots */
L.PG.forEach(g=>{if(g.id==='dicitur')g.b=7;if(g.id==='oostmt')g.b=8});
L.PG.push(
{id:'indq',b:6,s:'Nēmō scit quid Gāius in epistulā scrīpserit.',o:['Nobody knows what Gaius wrote in the letter.','Nobody knows that Gaius wrote a letter.','Nobody knows what Gaius will write in the letter.']},
{id:'indq',b:6,s:'Rogāvit cūr mīlitēs portās clausissent.',o:['He asked why the soldiers had shut the gates.','He asked the soldiers to shut the gates.','He asked why the soldiers were shutting the gates.']},
{id:'indq',b:6,s:'Nesciēbam utrum frāter domī esset an forīs.',o:['I did not know whether my brother was at home or outside.','I knew that my brother was at home, not outside.','My brother did not know whether I was at home or outside.']},
{id:'relchar',b:6,s:'Sunt quī dīcant Rōmam ā Graecīs conditam esse.',o:['There are people who say that Rome was founded by Greeks.','Those who founded Rome say that they were Greeks.','They say that the Greeks founded Rome.']},
{id:'relchar',b:6,s:'Nēmō erat quī hostem nōn timēret.',o:['There was no one who did not fear the enemy.','No one feared the enemy.','There was no one whom the enemy did not fear.']},
{id:'relchar',b:6,s:'Nōn is sum quī mentiar.',o:['I am not the sort of man to lie.','I am not the one who lied.','He is not the man I am lying to.']},
{id:'cumconc',b:7,s:'Cum fortiter pugnāvissent, tamen victī sunt.',o:['Although they had fought bravely, they were still defeated.','When they had fought bravely, they defeated them.','Because they had fought bravely, they were not defeated.']},
{id:'cumconc',b:7,s:'Cum multa sciat, pauca dīcit.',o:['Although he knows many things, he says little.','Since he knows many things, he says a great deal.','When he knew many things, he said little.']},
{id:'cumconc',b:7,s:'Aelius, cum aeger esset, tamen in scholam vēnit.',o:['Although Aelius was ill, he still came to school.','When Aelius was ill, he did not come to school.','Aelius came to school because he was ill.']},
{id:'relpurp',b:7,s:'Lēgātōs mīsit quī pācem peterent.',o:['He sent envoys to ask for peace.','He sent the envoys who had asked for peace.','The envoys he sent asked him for peace.']},
{id:'relpurp',b:7,s:'Servum quaerō quī hanc epistulam ferat.',o:['I am looking for a slave to carry this letter.','I am looking for the slave who carried this letter.','The slave I am looking for is carrying this letter.']},
{id:'relpurp',b:7,s:'Hominēs ēlēgit quī urbem custōdīrent.',o:['He chose men to guard the city.','He chose the men who were guarding the city.','The men who guarded the city chose him.']},
{id:'gdvattr48',b:8,s:'Ad urbem capiendam vēnērunt.',o:['They came to capture the city.','They came to the captured city.','They came to the city, which had to be captured.']},
{id:'gdvattr48',b:8,s:'Lēgātī pācis petendae causā missī sunt.',o:['The envoys were sent to seek peace.','The envoys were sent because of the peace they had sought.','The envoys were sent away because they sought peace.']},
{id:'gdvattr48',b:8,s:'Cupidus erat novōrum librōrum legendōrum.',o:['He was eager to read new books.','He was eager for the new books he had read.','He was eager because new books had to be read.']},
{id:'infhist52',b:8,s:'Hostēs clāmāre, currere, tēla iacere.',o:['The enemy shouted, ran and hurled spears.','The enemy had to shout, run and hurl spears.','The enemy wanted to shout, run and hurl spears.']},
{id:'infhist52',b:8,s:'Tum omnēs fugere, nēmō resistere.',o:['Then everyone fled; no one resisted.','Then everyone wanted to flee, and no one to resist.','Then everyone ordered no one to resist.']},
{id:'infhist52',b:8,s:'Iugurtha mīlitēs hortārī, pecūniam pollicērī.',o:['Jugurtha kept urging the soldiers and promising money.','Jugurtha was urged by the soldiers and promised money.','Jugurtha wanted to urge the soldiers and promise money.']});
/* C: vocabulary */
const V=L.PV,drop=(b,la)=>{V[b]=V[b].filter(v=>v[0]!==la)};
const mv=(from,to,la)=>{const v=V[from].find(v=>v[0]===la);if(v){drop(from,la);V[to].push(v)}};
mv(3,2,'cīvis, -is m.');drop(2,'laetus, -a, -um');
['aequor, -oris n.','tellūs, -ūris f.','linquō, linquere','nītor, nītī','ferus, -a, -um'].forEach(x=>drop(4,x));
mv(5,4,'clādēs, -is f.');
V[4].push(['polliceor, -ērī','to promise','v',['to pollute','to polish','to be powerful']],['obses, -idis m.','hostage','n',['siege','obstacle','guest']],['praeda, -ae f.','booty, plunder','n',['meadow','price','prayer']],['fīnitimus, -a, -um','neighbouring','a',['final','limited','refined']]);
['carīna, -ae f.','torvus, -a, -um','vellō, vellere'].forEach(x=>drop(5,x));
V[5].push(['indūtiae, -ārum f. pl.','truce','n',['clothes','industry','inductions']],['vectīgal, -ālis n.','tax, revenue','n',['vehicle','vestige','vector']],['commeātus, -ūs m.','supplies (of an army)','n',['comet','comment','commerce']],['cōntiō, -ōnis f.','public meeting','n',['contention','caution','counting']]);
['fūcō, -āre','mussō, -āre','glaeba, -ae f.'].forEach(x=>drop(6,x));
V[6].push(['mancipium, -ī n.','formal ownership; slave','n',['handcuff','mansion','handle']],['stomachor, -ārī','to be annoyed','v',['to stomach','to store','to storm']],['fēnus, -oris n.','interest (on a loan)','n',['funeral','fennel','fence']]);
L.PVX.v.push('to promise','to be annoyed');L.PVX.n.push('truce','hostage');
/* D: names */
L.PR.forEach(p=>{p.t=p.t.replace(/Quīntus/g,'Rūfus');p.q.forEach(q=>q[0]=q[0].replace(/Quīntus/g,'Rūfus'))});
/* A2: reading level band 7 */
const P2=[
{level:'band 7',words:0,t:'Cum Hannibal Alpēs trānsīsset, Rōmānī, quī eum in Hispāniā exspectāverant, cōnsulem cum exercitū mīsērunt quī eum prohibēret. Ferunt ducem Poenum, cum mīlitēs frīgore et labōre cōnfectōs vidēret, eōs ita hortātum esse: sī Rōmam pervēnissent, magnam praedam sē eīs datūrum esse. Quibus verbīs incitātī, mīlitēs iter quam celerrimē perfēcērunt.',
q:[['Quem Rōmānī mīsērunt?',['Cōnsulem cum exercitū.','Lēgātōs quī pācem peterent.','Mīlitēs in Hispāniam.']],['Quid Hannibal mīlitibus prōmīsit?',['Magnam praedam.','Reditum in Hispāniam.','Pācem cum Rōmānīs.']],['Quōmodo mīlitēs iter perfēcērunt?',['Quam celerrimē.','Lentē et invītī.','Nāvibus.']]]},
{level:'band 7',words:0,t:'Senex quīdam, quī multōs annōs in forō causās ēgerat, discipulīs suīs dīcere solēbat ōrātōrem nōn verbīs sed rēbus vincere. Nam quī iūdicēs movēre vellet, eum prius rem tōtam cognōscere dēbēre; verba, quamvīs pulchra essent, nihil prōdesse, nisi causa ipsa bona esset. Cum autem discipulus quīdam rogāvisset quid faceret, sī causa mala esset, senex rīdēns respondit nūllam causam esse tam malam quīn bene dīcendō dēfendī posset.',
q:[['Quid senex dīcere solēbat?',['Ōrātōrem rēbus vincere.','Ōrātōrem verbīs pulchrīs vincere.','Iūdicēs numquam movērī.']],['Quid prius facere dēbet quī iūdicēs movēre vult?',['Rem tōtam cognōscere.','Verba pulchra quaerere.','Discipulōs interrogāre.']],['Quid senex dē causā malā respondit?',['Etiam malam causam bene dīcendō dēfendī posse.','Causam malam numquam dēfendendam esse.','Sē id nescīre.']]]}];
P2.forEach(p=>{p.words=p.t.split(/\s+/).filter(w=>/[a-zA-Zāēīōū]/.test(w)).length;L.PR.push(p)});
})();
