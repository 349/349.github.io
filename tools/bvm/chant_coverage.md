# Little Office of the BVM: chant coverage

Texts come from Divinum Officium `Commune/C12*.txt`, read with Rubrics 1960 (C12 inherits from C11 and C10; C12A uses Sancti/03-25 and Tempora/Adv1-0; C12N uses Sancti/01-01). The melodies come from GregoBase, read from the snapshot at github.com/bbloomf/gregobase-backup (2026-10-28), because gregobase.selapa.net is blocked by this sandbox's proxy. Output: `data/bvm_chant.json` (an identical copy is at `static/data/bvm_chant.json`). The `_note` in that file explains the file's shape and how its keys are built.

**Totals:** 38 antiphons, 4 hymns, 6 Matins responsories, 4 Marian antiphons. **30 fetched**, **9 already in the site files**, **13 not found.**

How the hours use the antiphons: Prime takes Lauds antiphon 1, Terce antiphon 2, Sext antiphon 3 and None antiphon 5, in every season. The Compline psalms have no antiphon under Rubrics 1960. In Paschaltide, Regina caeli replaces the Magnificat, Benedictus and Nunc dimittis antiphons. The Matins nocturn is chosen by weekday: Sun/Mon/Thu sing Nocturn I, Tue/Fri Nocturn II, and Wed/Sat Nocturn III. Advent Matins follows the C12A list.

## Antiphons
| Text incipit | Hour / season | Status | Mode | Key(s) | Source / note |
|---|---|---|---|---|---|
| Ave María, grátia plena, Dóminus tecum. | Matins invitatory (all seasons) | existing site file (data/chant.json) | 8 | `ave maria` | — |
| Benedícta tu in muliéribus, et benedíctus … | Matins Noct. I ant 1 (Sun/Mon/Thu) | fetched (GregoBase 12807) | 4 | `benedicta tu in mulieribus et` | Liber antiphonarius, 1960, p. 221; diff ihijhf |
| Sicut myrrha elécta, odórem dedísti suavitátis, … | Matins Noct. I ant 2 (Sun/Mon/Thu) | not found | — | — | Only in Nocturnale Romanum (Sandhofe/Hartker, 2002) GregoBase 14127 - modern edition, not used |
| Ante torum hujus Vírginis frequentáte nobis … | Matins Noct. I ant 3 (Sun/Mon/Thu) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14128 / 16947 - not used |
| Spécie tua et pulchritúdine tua inténde, … | Matins Noct. II ant 1 (Tue/Fri) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14129 / 16950 - not used |
| Adjuvábit eam Deus vultu suo: Deus … | Matins Noct. II ant 2 (Tue/Fri) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14130 - not used |
| Sicut lætántium ómnium nostrum habitátio est … | Matins Noct. II ant 3 (Tue/Fri) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14131 - not used |
| Gaude, María Virgo: cunctas hǽreses sola … | Matins Noct. III ant 1 (Wed/Sat) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14132 - not used |
| Dignáre me laudáre te, Virgo sacráta: … | Matins Noct. III ant 2 (Wed/Sat) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14133 - not used |
| Post partum, Virgo, invioláta permansísti: Dei … | Matins Noct. III ant 3 (Wed/Sat) | not found | — | — | Only in Nocturnale Romanum (2002) GregoBase 14142 - not used |
| Ángelus Dómini nuntiávit Maríæ, et concépit … | Matins (Advent, C12A Ant Matutinum 9) | not found | — | — | All Roman/monastic sources (AR 1912 4671, Liber antiph. 1960 13074, AM 1934 3327) end "... de Spiritu Sancto, alleluia", which the DO text lacks; Nocturnale 14134 (2002) not used |
| Assúmpta est María in cælum: gaudent … | Lauds ant 1 / Prime (per annum, Septuag., Pasch.) | fetched (GregoBase 3290) | 7 | `assumpta est maria in c` / `assumpta est maria in caelum` | Antiphonale Romanum, 1912, p. 690; diff iijihg |
| María Virgo assúmpta est ad æthéreum … | Lauds ant 2 / Terce | fetched (GregoBase 3294) | 8 | `maria virgo assumpta est ad` | Antiphonale Romanum, 1912, p. 690; diff jjijhg |
| In odórem unguentórum tuórum cúrrimus: adolescéntulæ … | Lauds ant 3 / Sext | fetched (GregoBase 3295) | 4 | `in odorem unguentorum tuorum currimus` | Antiphonale Romanum, 1912, p. 690; diff ihijhf |
| Benedícta fília tu a Dómino: quia … | Lauds ant 4 | fetched (GregoBase 3296) | 7 | `benedicta filia tu a domino` | Antiphonale Romanum, 1912, p. 690; diff iijihi |
| Pulchra es, et decóra, fília Jerúsalem: … | Lauds ant 5 / None | fetched (GregoBase 3297) | 1 | `pulchra es et decora filia` | Antiphonale Romanum, 1912, p. 691; diff hhgfgg |
| Dum esset Rex in accúbitu suo, … | Vespers ant 1 (per annum) | fetched (GregoBase 3280) | 3 | `dum esset rex in accubitu` | Antiphonale Romanum, Vatican, 1912, p. [77] (Officium parvum B.M.V.); diff jjjhji |
| Læva ejus sub cápite meo, et … | Vespers ant 2 | fetched (GregoBase 3281) | 4 | `l va eius sub capite` / `l va ejus sub capite` / `laeva eius sub capite meo` / `laeva ejus sub capite meo` | Antiphonale Romanum, 1912, p. [77]; diff ihijhf |
| Nigra sum, sed formósa, fíliæ Jerúsalem; … | Vespers ant 3 | fetched (GregoBase 3282) | 3 | `nigra sum sed formosa fili` / `nigra sum sed formosa filiae` | Antiphonale Romanum, 1912, p. [78]; diff jjjhji |
| Jam hiems tránsiit, imber ábiit et … | Vespers ant 4 | fetched (GregoBase 3283) | 8 | `iam hiems transiit imber abiit` / `jam hiems transiit imber abiit` | Antiphonale Romanum, 1912, p. [78]; diff jjijhg |
| Speciósa facta es et suávis in … | Vespers ant 5 | fetched (GregoBase 3284) | 4 | `speciosa facta es et suavis` | Antiphonale Romanum, 1912, p. [79]; diff ihijhf |
| Beáta Mater et intácta Virgo, gloriósa … | Vespers Magnificat (per annum, Septuag.) | fetched (GregoBase 3286) | 2 | `beata mater et intacta virgo` | Antiphonale Romanum, 1912, p. [87]; diff hhhgef |
| Beáta Dei Génetrix, María, Virgo perpétua, … | Lauds Benedictus (per annum, Septuag.) | fetched (GregoBase 3292) | 8 | `beata dei genetrix maria virgo` / `beata dei genitrix maria virgo` | Antiphonale Romanum, 1912, p. [88]; diff jjijhg |
| Sub tuum præsídium confúgimus, sancta Dei … | Compline Nunc dimittis (per annum, Septuag.) | fetched (GregoBase 3289) | 7 | `sub tuum pr sidium confugimus` / `sub tuum praesidium confugimus sancta` | Antiphonale Romanum, Vatican, 1912, p. [91] (Officium parvum B.M.V.; same melody as GregoBase 18957); diff iijihg |
| Regína cæli, lætáre, allelúja; quia quem … | Magnificat / Benedictus / Nunc dimittis (Paschaltide) | fetched (GregoBase 18964) | 1 | `regina c li l tare` / `regina caeli laetare alleluia quia` / `regina caeli laetare alleluja quia` | Antiphonale Romanum, 1912, p. [89]; diff hhgfgd |
| Missus est Gábriel Angelus ad Maríam … | Lauds & Vespers ant 1 / Prime (Advent) | fetched (GregoBase 2503) | 8 | `missus est gabriel angelus ad` | The Liber Usualis, 1961, p. 1416 & Liber antiphonarius, 1960, p. 668; diff jjijhg |
| Ave, María, grátia plena; Dóminus tecum: … | Lauds & Vespers ant 2 / Terce (Advent) | fetched (GregoBase 1953) | 1 | `ave maria gratia plena dominus tecum benedicta` | The Liber Usualis, 1961, p. 1416 & Liber antiphonarius, 1960, p. 668; diff hhgfgg |
| Ne tímeas, María, invenísti grátiam apud … | Lauds & Vespers ant 3 / Sext (Advent) | fetched (GregoBase 2627) | 8 | `ne timeas maria invenisti gratiam` | The Liber Usualis, 1961, p. 1417 & Liber antiphonarius, 1960, p. 668; diff jjijhg |
| Dabit ei Dóminus sedem David, patris … | Lauds & Vespers ant 4 (Advent) | fetched (GregoBase 2088) | 1 | `dabit ei dominus sedem david` | The Liber Usualis, 1961, p. 1417 & Liber antiphonarius, 1960, p. 669; diff hhgfgg |
| Ecce ancílla Dómini: fiat mihi secúndum … | Lauds & Vespers ant 5 / None (Advent) | fetched (GregoBase 1948) | 8 | `ecce ancilla domini fiat mihi` | The Liber Usualis, 1961, p. 1417 & Liber antiphonarius, 1960, p. 669; diff jjhjkj |
| Spíritus Sanctus in te descéndet, María: … | Magnificat / Benedictus / Nunc dimittis (Advent) | existing site file (data/chant.json) | 8 | `spiritus sanctus in te descendet` | — |
| O admirábile commércium: Creátor géneris humáni, … | Lauds & Vespers ant 1 / Prime (Christmastide) | fetched (GregoBase 2008) | 6 | `o admirabile commercium creator generis` | The Liber Usualis, 1961, p. 442 & Liber antiphonarius, 1960, p. 294; diff hhfggf |
| Quando natus es ineffabíliter ex Vírgine, … | Lauds & Vespers ant 2 / Terce (Christmastide) | fetched (GregoBase 2973) | 3 | `quando natus es ineffabiliter ex` | The Liber Usualis, 1961, p. 443 & Liber antiphonarius, 1960, p. 294; diff jjjhhg |
| Rubum, quem víderat Móyses incombústum, conservátam … | Lauds & Vespers ant 3 / Sext (Christmastide) | fetched (GregoBase 1903) | 4 | `rubum quem viderat moyses incombustum` | The Liber Usualis, 1961, p. 443 & Liber antiphonarius, 1960, p. 295; diff hghige |
| Germinávit radix Jesse, orta est stella … | Lauds & Vespers ant 4 (Christmastide) | fetched (GregoBase 2195) | 1 | `germinavit radix iesse orta est` / `germinavit radix jesse orta est` | The Liber Usualis, 1961, p. 443 & Liber antiphonarius, 1960, p. 295; diff hhgfgg |
| Ecce María génuit nobis Salvatórem, quem … | Lauds & Vespers ant 5 / None (Christmastide) | fetched (GregoBase 2234) | 2 | `ecce maria genuit nobis salvatorem` | The Liber Usualis, 1961, p. 444; diff hhhgef |
| Mirábile mystérium declarátur hódie: innovántur natúræ, … | Lauds Benedictus (Christmastide) | existing site file (data/chant.json) | 8 | `mirabile mysterium` | — |
| Magnum hereditátis mystérium: templum Dei factus … | Vespers Magnificat / Compline Nunc dimittis (Christmastide) | existing site file (data/chant.json) | 2 | `magnum hereditatis` | — |

## Hymns
| Text incipit | Hour / season | Status | Mode | Key(s) | Source / note |
|---|---|---|---|---|---|
| Quem terra, pontus, sídera | Matins hymn | fetched (GregoBase 19341) | 2 | `quem terra pontus sidera` | GregoBase 19341 (no book given; transcription of the Officium parvum hymn tone "tonus O gloriosa", note-for-note the Antiphonale Romanum 1912 tone of GregoBase 3288/3291) |
| O gloriósa vírginum | Lauds hymn | existing site file (data/hymn_chant.json) | 2 | `o gloriosa virginum` | Same AR 1912 Officium-parvum tone (mode 2) as GregoBase 3291 |
| Ave maris stella | Vespers hymn | fetched (GregoBase 3285) | 1 | `ave maris stella` | Antiphonale Romanum, Vatican, 1912 - Officium parvum B.M.V. tone (GregoBase 3285; = Liber antiphonarius 1960 p. [126], GregoBase 14959) |
| Meménto, rerum Cónditor | Little hours & Compline hymn (Christmas-tone doxology) | fetched (GregoBase 3288) | 2 | `memento rerum conditor` | Antiphonale Romanum, Vatican, 1912, Officium parvum B.M.V. (GregoBase 3288; = AR 1912 p. [91] GregoBase 3324, which reads "Sancto Spiritu" for DO "almo Spiritu") |

## Matins responsories (prolix)
| Text incipit | Hour / season | Status | Mode | Key(s) | Source / note |
|---|---|---|---|---|---|
| Sancta et immaculáta virgínitas, quibus te … | Matins resp. 1 (per annum, Christmastide, Septuagesima, Paschaltide) | fetched (GregoBase 3189) | 2 | `sancta et immaculata virginitas` | The Liber Usualis, 1961, p. 384 & Cantus selecti, 1957, p. 117*; Gloria Patri section removed (DO has none for this responsory) |
| Beáta es, Virgo María, quæ Dóminum … | Matins resp. 2 (per annum, Christmastide, Septuagesima, Paschaltide) | fetched (GregoBase 4040) | 1 | `beata es virgo maria` | Cantus selecti, 1957, p. 279*; Gloria Patri section removed (DO has none for this responsory) |
| Felix namque es (Matins resp. 3) | Matins | not found | — | — | only Dominican (Gillet 1933/1936) and Nocturnale Romanum 2002 settings on GregoBase - not used |
| Advent resp. 1 Missus est Gabriel Angelus | Matins | not found | — | — | only Dominican 1933 (9975), Hartker MS facsimile (9334) and Nocturnale 2002 - not used |
| Advent resp. 2 Ave Maria... Spiritus Sanctus | Matins | not found | — | — | only Hartker MS facsimile (9335) and Nocturnale 2002 - not used |
| Advent resp. 3 Suscipe verbum | Matins | not found | — | — | only Hartker MS facsimile (9386) and Nocturnale 2002 - not used |

## Seasonal Marian antiphons (Compline)
| Text incipit | Hour / season | Status | Mode | Key(s) | Source / note |
|---|---|---|---|---|---|
| Alma Redemptoris Mater | Compline final antiphon (Advent – Purification) | existing site file (data/marian_chant.json `alma`) | 5 | — | — |
| Ave Regina caelorum | Compline final antiphon (Purification – Holy Thursday) | existing site file (data/marian_chant.json `ave_regina`) | 6 | — | — |
| Regina caeli | Compline final antiphon (Paschaltide) | existing site file (data/marian_chant.json `regina_caeli`) | 6 | — | — |
| Salve Regina | Compline final antiphon (Trinity – Advent) | existing site file (data/marian_chant.json `salve`) | 5 | — | — |

## Caveats
- **Paschal alleluia.** Where the source has a "T. P. Alleluia" ending (Vespers 1-5 per annum and the Annunciation/Advent set), `gabc` holds the plain form and `gabc_pasch` holds the form with the alleluia sung on. *Ecce Maria genuit* always carries its alleluia, as in DO; its post-Septuagesima variant was dropped.
- **Matins nocturn antiphons.** For 8 of the 9 (and the Advent *Angelus Domini*), the only GregoBase settings that match the text come from the 2002 Nocturnale Romanum (Sandhofe, after Hartker). That is a modern edition, so they were left out and these antiphons render as text. The IDs are listed above in case the owner decides that edition is acceptable. *Angelus Domini* in AR 1912 (4671), the Liber antiphonarius (13074) and AM 1934 (3327) ends "…, alleluia", which the DO Little Office text lacks.
- **Invitatory.** No Roman-edition invitatory melody exists for *Ave Maria, gratia plena, Dominus tecum*. The merged lookup falls through to the site's `ave maria` antiphon (mode 8, same text), so Ps 94 is sung in tone 8.
- **Quem terra (19341).** The GregoBase entry names no source book. It is the Officium-parvum hymn tone (*tonus O gloriosa*, mode 2), note for note the AR 1912 tone of *Memento rerum Conditor* (3288) and *O gloriosa* (3291), here set to the Quem terra text.
- ***Memento rerum Conditor*** uses the Vatican transcription 3288. Its doxology reads "Cum Patre et almo Spiritu", as in DO's Doxologies:Nat. AR p. [91] (3324) reads "Sancto Spiritu".
- ***Beata Dei Genetrix*** is spelled *Genitrix* in the score. Both key spellings are emitted.
- **diff vs clef.** Some mode-4 antiphons are notated in c3 while the engine's tone 4 is in c4, so `diff` letters are relative to the antiphon's own clef (same as chant.json). office.js does not currently use `diff` when drawing tones.
- Responsories 1 and 2 had their Gloria Patri section cut, because DO gives them none in the Little Office. The site's `respChant`/`respBlock` (written for brief responsories) can render them, but they are long scores.
