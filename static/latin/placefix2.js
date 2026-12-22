/* Placement pool fixes (proof/placement-recensio-fresh.md, part A–C). Run after placeadd.js. Each fix matches exact text and is skipped if not found. */
(()=>{const L=window.LV_PLACE;if(!L)return;
/* A. PV: distractors that are arguably right, and two-meaning glosses that give the answer away by length */
const pv=(la,gl,dist)=>{for(const b in L.PV){const v=L.PV[b].find(x=>x[0]===la);if(v){if(gl)v[1]=gl;if(dist)for(const [f,t] of dist){const i=v[3].indexOf(f);if(i>=0)v[3][i]=t}}}};
pv('rēx, rēgis m.',null,[['rule','rope']]);
pv('tempus, -oris n.',null,[['temple','temper']]);
pv('certus, -a, -um','certain',[['sifted','curved']]);
pv('fēlīx, -īcis',null,[['fertile','feline']]);
pv('fallō, fallere',null,[['to fail','to follow']]);
pv('squālidus, -a, -um',null,[['scaly','squeaky']]);
pv('hirsūtus, -a, -um',null,[['harsh','hurried']]);
pv('animus, -ī m.','mind');
pv('saevus, -a, -um','fierce');
pv('praeda, -ae f.','booty');
pv('tenāx, -ācis','clinging');
pv('commeātus, -ūs m.','supplies');
pv('latebra, -ae f.','hideout');
pv('lābēs, -is f.','stain');
pv('mancipium, -ī n.','slave');
pv('fēnus, -oris n.','interest (money)',[['funeral','funeral rites'],['fennel','fennel seed'],['fence','garden fence']]);
/* B. PG */
const opt=(s,from,to)=>{const g=L.PG.find(g=>g.s===s);if(g){const i=g.o.indexOf(from);if(i>0)g.o[i]=to}};
opt('Rōmam ībimus.','We are going to Rome.','We have gone to Rome.');
opt('Sunt quī dīcant Rōmam ā Graecīs conditam esse.','They say that the Greeks founded Rome.','Some Greeks say that they founded Rome themselves.');
opt('Sī hoc dīcās, errēs.','If you said this, you were wrong.','If you said this, then you were wrong.');
opt('Sī hoc dīcās, errēs.','You say this, so you are wrong.','You say this, and so you are wrong.');
opt('Sī vēnissēs, mē vīdissēs.','If you come, you will see me.','If you come here, you will see me.');
opt('Sī vēnissēs, mē vīdissēs.','When you came, you saw me.','When you came, you saw me there.');
opt('Hī librī ā Sibyllā scrīptī esse dīcuntur.','The Sibyl says that she wrote these books.','The Sibyl says that she herself wrote these books.');
opt('Hī librī ā Sibyllā scrīptī esse dīcuntur.','These books say that the Sibyl wrote them.','These books say that it was the Sibyl who wrote them.');
/* C. PR */
const P=s=>L.PR.find(p=>p.t.startsWith(s));const Q=(p,q)=>p&&p.q.find(x=>x[0]===q);
const setA=(p,q,ans)=>{const x=Q(p,q);if(x)x[1]=ans};
let p=P('Sextus in vīllā habitat.');
if(p){p.t=p.t.replace(/Sextus/g,'Pūblius');p.q.forEach(x=>x[0]=x[0].replace(/Sextus/g,'Pūblius'))}
p=P('Lūcia et Tertia in hortō sunt.');setA(p,'Quid māter dē cane dīcit?',['«Canis bonus est.»','«Canis malus est.»','«Canis abest.»']);
p=P('Rūfus agricola est.');setA(p,'Cūr līberī patrem amant?',['Fābulās bonās nārrat.','Pānem bonum facit.','Fessus domum redit.']);
p=P('Caesare in Galliam profectō,');setA(p,'Cūr hostēs fūgērunt?',['Adventū Rōmānōrum perterritī.','Caesar perīculum timēbat.','Flūmen nimis altum erat.']);
p=P('Mercātor quīdam, cum ex Graeciā redīret,');
setA(p,'Quid mercātor sociōs facere iussit?',['Lignum colligere et ignem facere.','Nāvem novam statim aedificāre.','Ad lītus natāre et clāmāre.']);
setA(p,'Quōmodo servātī sunt?',['Nautae alterius nāvis fūmum vīdērunt.','Tempestās subitō cessāvit et domum rediērunt.','Mercātor in Graeciam natāvit.']);
p=P('Rēx, cum audīvisset hostēs agrōs vāstāre,');
if(p){p.t=p.t.replace('lēgātōs ad eōs mīsit quī pācem peterent.','lēgātōs ad eōs mīsit; lēgātī pācem petīvērunt.');
 const x=Q(p,'Cūr rēx lēgātōs mīsit?');if(x){x[0]='Quid lēgātī petīvērunt?';x[1]=['Pācem.','Aurum.','Urbem.']}
 setA(p,'Quid cīvēs fēcērunt?',['Arma cēpērunt et portās dēfendērunt.','Urbem et aurum hostibus trādidērunt.','Ex urbe noctū clam fūgērunt.'])}
p=P('Cum Hannibal Alpēs trānsīsset,');if(p)p.t=p.t.replace('Cum Hannibal Alpēs trānsīsset,','Cum Hannibal Alpēs trānsīre coepisset,');
p=P('Senex quīdam, quī multōs annōs in forō');
setA(p,'Quid senex dē causā malā respondit?',['Etiam malam causam dēfendī posse.','Malam causam numquam dēfendendam esse.','Sē causās malās numquam ēgisse.']);
L.PR.forEach(p=>{p.words=p.t.split(/\s+/).filter(w=>/[a-zA-Zāēīōū]/.test(w)).length});
})();
