/* =============================================================================
   Officium Parvum Beatae Mariae Virginis — client-side engine.
   Consumes /data/bvm_office.json (the Little Office, from Divinum Officium,
   Commune/C12*, Rubrics 1960), and optionally /data/bvm_chant.json and
   /data/bvm_i18n.json. Renders with the main Office's shared renderers
   (window.OfficeKit, exported by office.js) so the look, the said/sung modes and
   the chant engine are the same as /officium/. If OfficeKit is missing, a small
   self-contained said-mode renderer is used instead, so the page never breaks.
   Plain ES5 (no build step).
   ============================================================================ */
(function () {
  "use strict";

  var K = null;                // window.OfficeKit, resolved at start()
  var BVM = null;              // bvm_office.json
  var BI18N = {};              // bvm_i18n.json
  var RAW = {};                // raw site data as fetched by OfficeKit.loadData (or our fallback)
  var LANG = "en", ROLE = "lay", MODE = "sung";

  var HOUR_ORDER = ["matutinum", "laudes", "prima", "tertia", "sexta", "nona", "vesperae", "completorium"];
  var HOURS = {
    matutinum: { lat: "Ad Matutinum", en: "Matins" },
    laudes: { lat: "Ad Laudes", en: "Lauds" },
    prima: { lat: "Ad Primam", en: "Prime" },
    tertia: { lat: "Ad Tertiam", en: "Terce" },
    sexta: { lat: "Ad Sextam", en: "Sext" },
    nona: { lat: "Ad Nonam", en: "None" },
    vesperae: { lat: "Ad Vesperas", en: "Vespers" },
    completorium: { lat: "Ad Completorium", en: "Compline" }
  };
  // The season's colour tints the headings and drop caps (body.lit-<colour> in main.css).
  var SEASON_COLOR = { per_annum: "green", adventus: "violet", nativitas: "white", septuagesima: "violet", paschale: "white" };
  var SEASONS = {
    per_annum: { lat: "Per annum", en: "Through the year" },
    adventus: { lat: "Tempore Adventus", en: "Advent" },
    nativitas: { lat: "Tempore Nativitatis", en: "Christmas to the Purification" },
    septuagesima: { lat: "Tempore Septuagesimæ", en: "Septuagesima to Easter" },
    paschale: { lat: "Tempore Paschali", en: "Paschaltide" }
  };
  // bvm_chant.json gives some antiphons a 'gabc_pasch' form with the T.P. Alleluia joined
  // on. bvm_office.json (Divinum Officium, C12) adds no Paschal Alleluias to the texts,
  // so the plain melody is used by default to keep the notation and the text in step.
  // Set to true to sing the Paschal form in Paschaltide.
  var PASCH_CHANT = false;
  var NOCTURN = ["I", "I", "II", "III", "I", "II", "III"];   // Sun..Sat
  var NOCT_DAYS = { I: "Sunday, Monday, Thursday", II: "Tuesday, Friday", III: "Wednesday, Saturday" };

  /* ---------- small utilities ---------- */
  function A(x) { return Array.isArray(x) ? x : (x && typeof x === "object" ? Object.keys(x).map(function (k) { return x[k]; }) : (x == null ? [] : [x])); }
  function has(arr, v) { arr = A(arr); for (var i = 0; i < arr.length; i++) if (String(arr[i]) === String(v)) return true; return false; }
  function merge(a, b) { var o = {}, k; a = a || {}; b = b || {}; for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) o[k] = a[k]; for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) o[k] = b[k]; return o; }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fmtISO(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function dateOnly(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  function stripAcc(s) {
    s = String(s);
    if (s.normalize) s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return s;
  }
  // Same normalisation as office.js normAnt(): the chant index keys.
  function normAnt(s) {
    return stripAcc(String(s).replace(/<[^>]+>/g, "").toLowerCase())
      .replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function dataBase() {
    var base = String(window.DATA_BASE || "/data/").replace(/["'\s]/g, "") || "/data/";
    try { base = new URL(base, location.href).pathname; } catch (e) {}
    if (base.charAt(base.length - 1) !== "/") base += "/";
    return base;
  }
  function fetchJSON(name, cb) {
    if (!window.fetch) { cb(null); return; }
    var url = dataBase() + name + (window.DATA_VER ? "?v=" + window.DATA_VER : "");
    var p;
    try { p = fetch(url); } catch (e) { cb(null); return; }
    p.then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { cb(j); }, function () { cb(null); });
  }

  /* ---------- i18n ---------- */
  function T(s) {
    if (s == null || LANG === "en") return s;
    if (K && K.T) { var t = K.T(s); if (t !== s) return t; }
    var e = BI18N[s]; return (e && e[LANG]) || s;
  }
  function Tlabel(s) {
    if (s == null || LANG === "en") return s;
    if (T(s) !== s) return T(s);
    var seps = [" — ", " · ", " & ", ": "];
    for (var i = 0; i < seps.length; i++) {
      if (s.indexOf(seps[i]) >= 0) return s.split(seps[i]).map(function (p) { return T(p); }).join(seps[i]);
    }
    return s;
  }

  /* ---------- calendar: season, alleluia, Te Deum, nocturn ---------- */
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100,
        d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
        g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
        i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7,
        m = Math.floor((a + 11 * h + 22 * l) / 451),
        mo = Math.floor((h + l - 7 * m + 114) / 31),
        da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da);
  }
  function adventSunday(y) {
    var x = new Date(y, 11, 25), dow = x.getDay(), back = dow === 0 ? 7 : dow;
    return addDays(addDays(x, -back), -21);
  }
  // The season of the Little Office for a calendar day (morning Hours):
  //   adventus      First Sunday of Advent .. 24 Dec
  //   nativitas     25 Dec .. 2 Feb (Purification) inclusive
  //   septuagesima  Septuagesima Sunday .. Holy Saturday (unless still before 3 Feb)
  //   paschale      Easter Sunday .. Saturday after Pentecost
  //   per_annum     the rest
  // The Annunciation (25 March; under the 1960 rubrics moved to the Monday after Low
  // Sunday when it falls from Palm Sunday to Low Sunday, and to the Monday when on a
  // Sunday of Lent). Divinum Officium says the Advent form of the Little Office on it.
  function annunciation(Y) {
    var d = new Date(Y, 2, 25), E = easter(Y);
    if (d.getTime() >= addDays(E, -7).getTime() && d.getTime() <= addDays(E, 7).getTime()) return addDays(E, 8);
    if (d.getDay() === 0) return new Date(Y, 2, 26);
    return d;
  }
  function seasonOf(d) {
    d = dateOnly(d);
    var Y = d.getFullYear(), t = d.getTime();
    if (t >= adventSunday(Y).getTime() && t <= new Date(Y, 11, 24).getTime()) return "adventus";
    if (t >= new Date(Y, 11, 25).getTime() || t <= new Date(Y, 1, 2).getTime()) return "nativitas";
    if (t === annunciation(Y).getTime()) return "adventus";
    var E = easter(Y);
    if (t >= addDays(E, -63).getTime() && t < E.getTime()) return "septuagesima";
    if (t >= E.getTime() && t <= addDays(E, 55).getTime()) return "paschale";
    return "per_annum";
  }
  // Alleluia is not said from Septuagesima Sunday to Holy Saturday.
  function penitential(d) {
    d = dateOnly(d);
    var E = easter(d.getFullYear()), t = d.getTime();
    return t >= addDays(E, -63).getTime() && t < E.getTime();
  }
  // The seasonal Marian antiphon at Compline (keys as office.js li.marian):
  //   alma          Compline of the Saturday before Advent I .. 1 February
  //   ave_regina    Compline of 2 February .. Holy Saturday
  //   regina_caeli  Easter Sunday .. Friday after Pentecost
  //   salve         otherwise (from Compline of the Saturday after Pentecost)
  function marianOf(d) {
    d = dateOnly(d);
    var Y = d.getFullYear(), t = d.getTime(), E = easter(Y);
    if (t >= addDays(adventSunday(Y), -1).getTime() || t < new Date(Y, 1, 2).getTime()) return "alma";
    if (t < E.getTime()) return "ave_regina";
    if (t <= addDays(E, 54).getTime()) return "regina_caeli";
    return "salve";
  }
  // Vespers and Compline already take the following day's form when Advent or
  // Christmastide begins with First Vespers, or when Paschaltide ends after None of the
  // Saturday after Pentecost. The Alleluia ceases from Compline of the Saturday before
  // Septuagesima.
  function eveHour(hk) { return hk === "vesperae" || hk === "completorium"; }
  function hourCtx(d, hk) {
    var s = seasonOf(d), pen = penitential(d), shifted = false;
    var tm = addDays(d, 1);
    if (eveHour(hk)) {
      var s2 = seasonOf(tm);
      if (s2 !== s && s !== "nativitas" &&
          (s2 === "adventus" || s2 === "nativitas" || (s2 === "per_annum" && s === "paschale"))) { s = s2; shifted = true; }
    }
    if (hk === "completorium" && penitential(tm) && !pen) { pen = true; shifted = true; }
    var wd = dateOnly(d).getDay();
    return {
      season: s, weekday: wd, role: ROLE, alleluia: !pen, paschal: s === "paschale",
      te_deum: s !== "adventus" && !pen, nocturn: NOCTURN[wd], shifted: shifted, hour: hk,
      marian: marianOf(d)
    };
  }
  // Does an item's `when` match the context?
  function matches(w, c) {
    if (!w) return true;
    if (w.seasons != null && !has(w.seasons, c.season)) return false;
    if (w.not_seasons != null && has(w.not_seasons, c.season)) return false;
    if (w.weekdays != null && !has(w.weekdays, c.weekday)) return false;
    if (w.role != null && w.role !== c.role) return false;
    if (w.te_deum != null && !!w.te_deum !== c.te_deum) return false;
    if (w.alleluia != null && !!w.alleluia !== c.alleluia) return false;
    if (w.paschal != null && !!w.paschal !== c.paschal) return false;
    if (w.marian != null && !has(w.marian, c.marian)) return false;
    if (w.nocturn != null && String(w.nocturn) !== c.nocturn && !has(w.nocturn, c.nocturn)) return false;
    return true;
  }

  /* ---------- fallback renderers (used only when OfficeKit is absent) ---------- */
  var F = {
    el: function (tag, cls, html) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (html != null) e.innerHTML = html;
      return e;
    },
    esc: function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); },
    rubricate: function (html) {
      var s = String(html == null ? "" : html);
      s = s.replace(/✠/g, '<span class="off-cross" aria-hidden="true">✠</span>');
      s = s.replace(/\(([^)]*)\)/g, '<span class="rub">($1)</span>');
      s = s.replace(/\s\*(?=\s|<|$)/g, '&nbsp;<span class="off-med">*</span>');
      s = s.replace(/([^>\n])\s+(?=[VR]\.\s)/g, "$1<br>");
      var prevV = false;
      return s.split(/<br>/).map(function (ln) {
        if (/^\s*V\.\s/.test(ln)) { prevV = true; return ln.replace(/^(\s*)V\.\s/, '$1<span class="rub-vr">℣</span> '); }
        if (/^\s*R\.\s/.test(ln)) {
          var b = prevV; prevV = false;
          ln = ln.replace(/^(\s*)R\.\s/, '$1<span class="rub-vr">℟</span> ');
          return b ? ln.replace(/(<span class="rub-vr">℟<\/span>\s*)([\s\S]+)$/, '$1<strong class="off-resp">$2</strong>') : ln;
        }
        prevV = false; return ln;
      }).join("<br>");
    },
    // Bold the cadence accent (last marked accent of each hemistich).
    hemi: function (s) {
      s = F.esc(String(s).replace(/\s*[†‡]\s*/g, " ‡ "));
      var m = s.match(/^([\s\S]*)([áéíóúýǽÁÉÍÓÚÝǼ])([^áéíóúýǽÁÉÍÓÚÝǼ]*)$/);
      if (m) s = m[1] + '<strong class="off-accent">' + m[2] + "</strong>" + m[3];
      return s.replace(/‡/g, '<span class="off-med">‡</span>');
    },
    pointedHtml: function (v) {
      var parts = String(v).split(/\s*\*\s*/);
      if (parts.length < 2) return '<span class="off-stich">' + F.hemi(parts[0] || "") + "</span>";
      var out = '<span class="off-stich">' + F.hemi(parts[0]) + '&nbsp;<span class="off-med">*</span></span>';
      for (var i = 1; i < parts.length; i++) out += '<span class="off-stich off-stich2">' + F.hemi(parts[i]) + "</span>";
      return out;
    },
    antLine: function (text) { return F.el("p", "off-ant", '<span class="off-ant-label">Ant.</span> ' + text); },
    gloria: ["Glória Patri, et Fílio, * et Spirítui Sancto.", "Sicut erat in princípio, et nunc, et semper, * et in sǽcula sæculórum. Amen."],
    verses: function (vv, glo, startN) {
      var body = F.el("div", "off-verses off-verses--pointed");
      A(vv).forEach(function (v, i) {
        var n = startN && startN.length ? startN[i] : i + 1;
        body.appendChild(F.el("p", "off-pverse", '<span class="off-vn">' + n + "</span>" + F.pointedHtml(v)));
      });
      if (glo) F.gloria.forEach(function (g) { body.appendChild(F.el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + F.pointedHtml(g))); });
      return body;
    },
    renderPsalm: function (spec, antHtml, gloria) {
      var m = String(spec).match(/^\s*(\d+)\s*(?:\(\s*'?(\d+[a-z]?)'?\s*[-–]\s*'?(\d+[a-z]?)'?\s*\))?\s*$/i);
      var num = m ? +m[1] : parseInt(spec, 10);
      var vv = A((RAW.POINTED || {})[num]), labels = A((RAW.LABELS || {})[num]);
      if (m && m[2] && vv.length) {
        var lo = parseInt(m[2], 10), hi = parseInt(m[3], 10), keep = [], kl = [];
        vv.forEach(function (v, i) {
          var lab = labels[i] != null ? labels[i] : String(i + 1), n = parseInt(lab, 10);
          var loOk = n > lo || (n === lo && (!/[a-z]$/i.test(m[2]) || String(lab) >= m[2]));
          var hiOk = n < hi || (n === hi && (!/[a-z]$/i.test(m[3]) || String(lab) <= m[3]));
          if (loOk && hiOk) { keep.push(v); kl.push(lab); }
        });
        vv = keep; labels = kl;
      }
      var wrap = F.el("div", "off-psalm");
      wrap.appendChild(F.el("p", "off-psalm__title", "Psalmus " + num + (m && m[2] ? ' <span class="off-pointed">' + m[2] + "–" + m[3] + "</span>" : "") +
        ' <a class="off-psalm__link" href="' + (window.PSALTER_BASE || "/psalmi/") + num + '/">' + T("full") + " &rsaquo;</a>"));
      if (antHtml) wrap.appendChild(F.antLine(antHtml));
      if (!vv.length) { wrap.appendChild(F.el("p", "muted", T("(psalm text not loaded)"))); return wrap; }
      wrap.appendChild(F.verses(vv, gloria !== false, labels.length ? labels : null));
      return wrap;
    },
    renderCanticle: function (name, ref, verses, noGloria) {
      var wrap = F.el("div", "off-psalm");
      wrap.appendChild(F.el("p", "off-psalm__title", "Cánticum " + name + (ref ? " · " + ref : "")));
      if (!A(verses).length) { wrap.appendChild(F.el("p", "muted", T("(canticle text to be added)"))); return wrap; }
      wrap.appendChild(F.verses(verses, !noGloria));
      return wrap;
    }
  };

  /* ---------- renderer bindings (OfficeKit when present) ---------- */
  function el(tag, cls, html) { return (K ? K.el : F.el)(tag, cls, html); }
  function esc(s) { return (K ? K.esc : F.esc)(s); }
  function rub(h) { return (K ? K.rubricate : F.rubricate)(h); }
  function pointed(v) { return (K ? K.pointedHtml : F.pointedHtml)(v); }
  function sung() { return !!K && MODE !== "said"; }
  function chantOf(text) { return (K && K.chantFor && text) ? K.chantFor(text) : null; }
  function modeOf(text) { var c = chantOf(text); return c ? c.mode : undefined; }
  function diffOf(text) { var c = chantOf(text); return c && c.diff && c.diff.length ? c.diff : null; }
  function block(label, html, cls) {
    var b = el("div", "off-block" + (cls ? " " + cls : ""));
    if (label) b.appendChild(el("p", "off-label", label));
    if (html) b.appendChild(el("div", "off-text", html));
    return b;
  }
  function direction(text) { return el("p", "off-direction", T(text)); }
  // Antiphon text with its intonation asterisk set in gold.
  // (A literal U+00A0, not "&nbsp;", so the kit's chant lookup, which strips tags, still
  // sees plain words.)
  function antHtml(text) { return String(text).replace(/\s+\*\s*/, '\u00a0<span class="off-med">*</span> '); }
  function antLine(text) {
    if (K) return K.antLine(antHtml(text));
    return F.antLine(antHtml(text));
  }
  // V./R. lines -> one string; on a lay recitation "Dominus vobiscum" becomes "Domine, exaudi".
  function roleLines(lines) {
    lines = A(lines).map(function (l) { return String(l); });
    if (ROLE !== "lay") return lines;
    var out = [];
    for (var i = 0; i < lines.length; i++) {
      if (/^V\.\s*D[óo]minus vob[íi]scum/i.test(lines[i]) && i + 1 < lines.length && /^R\.\s*Et cum sp[íi]ritu tuo/i.test(lines[i + 1])) {
        out.push("V. Dómine, exáudi oratiónem meam."); out.push("R. Et clamor meus ad te véniat."); i++;
      } else out.push(lines[i]);
    }
    return out;
  }
  function versicle(lines) {
    var txt = roleLines(lines).join("<br>");
    if (K && K.versicleBlock) return K.versicleBlock(txt);
    return block(null, F.rubricate(txt));
  }
  function secreto(label, text) {
    var b = el("div", "off-block off-secreto");
    b.appendChild(el("p", "off-secreto-label", (label ? esc(label) + " · " : "") + "dicitur secreto · " + T("said silently")));
    b.appendChild(el("div", "off-text", text));
    return b;
  }

  // Latin heading -> English gloss (translated through T), for the section headers.
  var HEAD_EN = [
    [/^invitator/, "Invitatory"], [/^hymnus/, "Hymn"], [/^psalm/, "Psalms"], [/^nocturn/, "Nocturn"],
    [/^lectio/, "Lessons"], [/^capitul/, "Little Chapter"], [/^responsorium breve/, "Short Responsory"],
    [/^respons/, "Responsory"], [/^oratio/, "Collect"], [/^conclusio/, "Conclusion"], [/^benedictio/, "Blessing"],
    [/^canticum zachari|^benedictus/, "Benedictus"], [/^canticum b|^magnificat/, "Magnificat"],
    [/^canticum simeon|^nunc dimittis/, "Nunc dimittis"], [/^te deum|^hymnus ambros/, "Te Deum"],
    [/^antiphona finalis|^antiphona b|^antiphona beat/, "Final Antiphon of Our Lady"],
    [/^incipit|^introductio/, "Opening"], [/^versus|^versicul/, "Versicle"], [/^commemorat/, "Commemoration"],
    [/^confiteor/, "Confiteor"], [/^absolutio/, "Absolution"]
  ];
  function headEn(lat) {
    var n = stripAcc(String(lat)).toLowerCase().replace(/æ/g, "ae").trim();
    for (var i = 0; i < HEAD_EN.length; i++) if (HEAD_EN[i][0].test(n)) return HEAD_EN[i][1];
    return null;
  }
  function section(lat, en) {
    return el("h3", "off-section", "<span>" + lat + "</span>" + (en ? '<span class="en">' + Tlabel(en) + "</span>" : ""));
  }

  var TE_DEUM = [
    "Te Deum laudámus: * te Dóminum confitémur.", "Te ætérnum Patrem * omnis terra venerátur.",
    "Tibi omnes Ángeli, * tibi Cæli et univérsæ Potestátes:", "Tibi Chérubim et Séraphim * incessábili voce proclámant:",
    "Sanctus, Sanctus, Sanctus * Dóminus Deus Sábaoth.", "Pleni sunt cæli et terra * maiestátis glóriæ tuæ.",
    "Te gloriósus * Apostolórum chorus,", "Te Prophetárum * laudábilis númerus,",
    "Te Mártyrum candidátus * laudat exércitus.", "Te per orbem terrárum * sancta confitétur Ecclésia,",
    "Patrem * imménsæ maiestátis;", "Venerándum tuum verum * et únicum Fílium;",
    "Sanctum quoque * Paráclitum Spíritum.", "Tu Rex glóriæ, * Christe.",
    "Tu Patris * sempitérnus es Fílius.", "Tu, ad liberándum susceptúrus hóminem: * non horruísti Vírginis úterum.",
    "Tu, devícto mortis acúleo, * aperuísti credéntibus regna cælórum.", "Tu ad déxteram Dei sedes, * in glória Patris.",
    "Iudex créderis * esse ventúrus.", "Te ergo quǽsumus, tuis fámulis súbveni, * quos pretióso sánguine redemísti.",
    "Ætérna fac cum sanctis tuis * in glória numerári.", "Salvum fac pópulum tuum, Dómine, * et bénedic hereditáti tuæ.",
    "Et rege eos, * et extólle illos usque in ætérnum.", "Per síngulos dies * benedícimus te.",
    "Et laudámus nomen tuum in sǽculum, * et in sǽculum sǽculi.", "Dignáre, Dómine, die isto * sine peccáto nos custodíre.",
    "Miserére nostri, Dómine, * miserére nostri.", "Fiat misericórdia tua, Dómine, super nos, * quemádmodum sperávimus in te.",
    "In te, Dómine, sperávi: * non confúndar in ætérnum."
  ];
  var CANT_REF = { "Benedictus": "Luc. 1, 68-79", "Magnificat": "Luc. 1, 46-55", "Nunc dimittis": "Luc. 2, 29-32", "Trium Puerorum": "Dan. 3, 57-88, 56" };
  function canticleVerses(name) {
    var C = RAW.CANTICLES || {};
    if (C[name]) return A(C[name]);
    var n = stripAcc(name).toLowerCase();
    for (var k in C) if (stripAcc(k).toLowerCase() === n) return A(C[k]);
    if (/^nunc dimittis/.test(n)) {
      var nd = A(((RAW.ORDINARY || {}).compline || {}).nunc_dimittis);
      if (nd.length && /^Gl[óo]ria Patri/i.test(String(nd[nd.length - 1]))) nd = nd.slice(0, -1);
      return nd;
    }
    if (/^te deum/.test(n)) return TE_DEUM;
    return [];
  }
  function cleanVerse(v) { return String(v).replace(/^\s*[vr]\.\s+/i, "").replace(/^\s*\d+[a-z]?\s+(?=\S)/, ""); }

  /* ---------- item renderers ---------- */
  // st carries the antiphon that governs a run of psalms (its mode sets the tone).
  function renderItem(it, c, st) {
    var t = it.type, wrap;
    switch (t) {
      case "heading": {
        var lat = it.text || "";
        if (/nocturn/i.test(stripAcc(lat))) {
          return el("h3", "off-section", "<span>" + esc(lat) + "</span>" + '<span class="en">' + T("Nocturn") + " " + c.nocturn + "</span>");
        }
        return section(lat, it.en || headEn(lat));
      }
      case "rubric":
        return direction(it.text || "");
      case "prayer": {
        var ptxt = rub(String(it.text || "").replace(/\n/g, "<br>"));
        if (it.secreto) return secreto(it.label, ptxt);
        return block(it.label ? esc(it.label) : null, ptxt);
      }
      case "versicle":
        return versicle(it.lines || (it.text ? [it.text] : []));
      case "invitatory":
        return renderInvitatory(it, c);
      case "hymn":
        return renderHymn(it);
      case "psalm": {
        wrap = el("div", "off-psalms off-psalms--bvm");
        if (it.ant_before) { st.ant = it.ant_before; wrap.appendChild(antLine(it.ant_before)); }
        var gov = st.ant || it.ant_after || null;
        var spec = String(it.num) + (it.from != null && it.from !== "" ? "(" + it.from + "-" + (it.to != null && it.to !== "" ? it.to : it.from) + ")" : "");
        wrap.appendChild(K ? K.renderPsalm(spec, null, it.gloria !== false, modeOf(gov), diffOf(gov))
                           : F.renderPsalm(spec, null, it.gloria !== false));
        if (it.ant_after) { wrap.appendChild(antLine(it.ant_after)); st.ant = null; }
        return wrap;
      }
      case "canticle":
        return renderCanticleItem(it, st);
      case "chapter":
        return block(it.ref ? "Capitulum — " + esc(it.ref) : "Capitulum",
          rub(String(it.text || "").replace(/\n/g, "<br>") + "<br>" + (it.response || "R. Deo grátias.")));
      case "resp_brevis": {
        var rtxt = A(it.lines).join("<br>");
        if (K && K.respBlock) return K.respBlock(rtxt);
        return block(null, rub(rtxt));
      }
      case "oratio": {
        var parts = roleLines(it.lines);
        if (it.oremus !== false) parts.push("Orémus.");
        if (it.text) parts.push(String(it.text).replace(/\n/g, "<br>"));
        if (it.conclusion) parts.push(it.conclusion);
        return block(null, rub(parts.join("<br>")));
      }
      case "lesson":
        return renderLesson(it);
      case "responsory": {
        var GL = "V. Glória Patri, et Fílio, * et Spirítui Sancto.";
        var ls = A(it.lines).map(function (l) { return l === "&Gloria" ? GL : l; });
        wrap = el("div", "off-block off-responsory");
        wrap.appendChild(el("p", "off-label", "Responsórium" + (it.n ? " " + it.n : "")));
        // Sung: the prolix responsory's own melody when bvm_chant.json has it (kit respBlock).
        if (sung() && K.respBlock) wrap.appendChild(K.respBlock(ls.join("<br>")));
        else wrap.appendChild(el("div", "off-text", rub(ls.join("<br>"))));
        return wrap;
      }
      case "marian_antiphon":
        return renderMarian(it);
      default:
        if (it.lines) return block(it.label || null, rub(A(it.lines).join("<br>")));
        if (it.text) return block(it.label || null, rub(it.text));
        return null;
    }
  }

  function renderHymn(it) {
    var stanzas = A(it.stanzas).map(function (s) {
      return A(s).map(function (l) { return String(l).replace(/^\s*[vr]\.\s+/i, ""); }).join("<br>");
    });
    if (!stanzas.length && it.text) stanzas = String(it.text).split(/\n\s*\n|_/).map(function (s) { return s.trim().replace(/\n/g, "<br>"); });
    var html = stanzas.filter(Boolean).join("<br><br>");
    var wrap = el("div", "off-hymn-bvm");
    // The title is shown only when it is not simply the first line.
    var first = normAnt(String(stanzas[0] || "").split("<br>")[0]);
    if (it.title && first.indexOf(normAnt(it.title)) !== 0) wrap.appendChild(el("p", "off-label", esc(it.title)));
    if (K && K.hymnBlock) wrap.appendChild(K.hymnBlock(html));
    else wrap.appendChild(block(null, '<div class="off-hymn">' + html + "</div>"));
    return wrap;
  }

  function renderCanticleItem(it, st) {
    var name = it.name || "";
    var isTD = /^te deum/i.test(name);
    var verses = A(it.verses).length ? A(it.verses).map(cleanVerse) : canticleVerses(name);
    var wrap = el("div", "off-canticle");
    if (it.ant_before) { st.ant = it.ant_before; wrap.appendChild(antLine(it.ant_before)); }
    var gov = st.ant || it.ant_after || null;
    if (isTD) {
      // The Te Deum has its own melody; like /officium/, it is shown as pointed text.
      var td = el("div", "off-psalm");
      td.appendChild(el("p", "off-psalm__title", "Hymnus Ambrosiánus · Te Deum"));
      var tb = el("div", "off-verses off-verses--pointed");
      verses.forEach(function (v) { tb.appendChild(el("p", "off-pverse", pointed(v))); });
      td.appendChild(tb);
      wrap.appendChild(td);
    } else {
      var noG = it.gloria === false || /^trium puer/i.test(name);
      var ref = it.ref || CANT_REF[name] || "";
      wrap.appendChild(K ? K.renderCanticle(name, ref, verses, noG, modeOf(gov), diffOf(gov))
                         : F.renderCanticle(name, ref, verses, noG));
    }
    if (it.ant_after) { wrap.appendChild(antLine(it.ant_after)); st.ant = null; }
    return wrap;
  }

  // Invitatory: Ps 94 in its invitatory form, the antiphon repeated between strophes.
  function renderInvitatory(it, c) {
    var ant = it.ant || "";
    var full = ant.replace(/\s*\*\s*/, " ");
    var half = it.ant_half || (ant.indexOf("*") >= 0 ? ant.split("*").slice(1).join(" ").trim() : full);
    var wrap = el("div", "off-psalms off-invitatory");
    var secs = A(it.text);
    if (!secs.length) {
      // No invitatory-form text in the data: the pointed Ps 94 under the antiphon.
      wrap.appendChild(antLine(ant));
      var ps = String(it.psalm || "94");
      wrap.appendChild(K ? K.renderPsalm(ps, null, true, modeOf(ant), diffOf(ant)) : F.renderPsalm(ps, null, true));
      wrap.appendChild(antLine(full));
      return wrap;
    }
    wrap.appendChild(el("p", "off-psalm__title", "Psalmus " + esc(it.psalm || "94") +
      ' <a class="off-psalm__link" href="' + (window.PSALTER_BASE || "/psalmi/") + (parseInt(it.psalm, 10) || 94) + '/">' + T("full") + " &rsaquo;</a>"));
    function verseLines(s) {
      (Array.isArray(s) ? s : String(s).split(/\n/)).forEach(function (ln) {
        ln = String(ln).trim(); if (!ln) return;
        var v = cleanVerse(ln).replace(/\s*\/:\s*\(?genuflectitur\)?\s*:\/\s*/i, " ").replace(/\s[+=^_]\s/g, " ").replace(/\s+/g, " ");
        wrap.appendChild(el("p", "off-pverse", pointed(v)));
      });
    }
    if (A(it.pattern).length) {
      // Data pattern: "A" full antiphon, "B" its second half, "G" Gloria Patri,
      // a number = that strophe of the psalm (1-based).
      var nA = 0;
      A(it.pattern).forEach(function (p) {
        if (p === "A") { wrap.appendChild(antLine(nA++ < 2 ? ant : full)); }
        else if (p === "B") wrap.appendChild(antLine(half));
        else if (p === "G") F.gloria.forEach(function (g) { wrap.appendChild(el("p", "off-pverse off-gloria", pointed(g))); });
        else if (secs[(parseInt(p, 10) || 0) - 1] != null) verseLines(secs[parseInt(p, 10) - 1]);
      });
      return wrap;
    }
    var first = true;
    secs.forEach(function (s) {
      var lines = Array.isArray(s) ? s : String(s).split(/\n/);
      lines.forEach(function (ln) {
        ln = String(ln).trim();
        if (!ln) return;
        if (ln === "$ant" || /^Ant\.?\s*$/i.test(ln)) { wrap.appendChild(antLine(first ? ant : full)); first = false; return; }
        if (ln === "$ant2") { wrap.appendChild(antLine(half)); return; }
        if (/^Ant\.\s+/i.test(ln)) { wrap.appendChild(antLine(ln.replace(/^Ant\.\s+/i, ""))); return; }
        if (ln === "&Gloria" || /^&Gloria/.test(ln)) {
          F.gloria.forEach(function (g) { wrap.appendChild(el("p", "off-pverse off-gloria", pointed(g))); });
          return;
        }
        var genu = /\/:\s*\(?genuflectitur\)?\s*:\//i.test(ln);
        var v = cleanVerse(ln).replace(/\s*\/:\s*\(?genuflectitur\)?\s*:\/\s*/i, " ").replace(/\s[+=^_]\s/g, " ").replace(/\s+/g, " ");
        var p = el("p", "off-pverse", pointed(v));
        if (genu) p.appendChild(el("span", "rub", " (" + T("all kneel") + ")"));
        wrap.appendChild(p);
      });
    });
    return wrap;
  }

  function renderLesson(it) {
    var frag = el("div", "off-lesson-bvm");
    if (it.benedictio) {
      var bt = String(it.benedictio);
      frag.appendChild(block("Benedictio", rub(bt + (/R\.\s/.test(bt) ? "" : " R. Amen."))));
    }
    var b = el("div", "off-block off-lesson");
    b.appendChild(el("p", "off-label", "Léctio" + (it.n ? " " + it.n : "")));
    if (it.ref) b.appendChild(el("p", "off-lesson__ref rub", esc(it.ref)));
    A(it.text).forEach(function (para) {
      String(para).split(/\n+/).forEach(function (p) {
        p = p.trim(); if (!p) return;
        var m = p.match(/^(\d+)\s+([\s\S]*)$/);
        b.appendChild(el("p", "off-lesson__text", m ? '<span class="off-vn">' + m[1] + "</span> " + esc(m[2]) : esc(p)));
      });
    });
    var ta = it.tu_autem;
    if (ta) b.appendChild(el("p", "off-versicle-line", rub(/^\s*V\./.test(ta) ? ta : "V. " + ta)));
    frag.appendChild(b);
    return frag;
  }

  function renderMarian(it) {
    var wrap = el("div", "off-marian");
    var ant = it.ant || it.text || "";
    var title = it.title || String(ant).split(/[,.:;]/)[0];
    wrap.appendChild(el("p", "off-label", esc(title)));
    var c = sung() ? chantOf(ant) : null;
    if (c && c.gabc) wrap.appendChild(antLine(ant));
    else wrap.appendChild(block(null, '<div class="off-hymn">' + (A(it.ant_lines).length ? A(it.ant_lines).join("<br>") : String(ant).replace(/\n/g, "<br>")) + "</div>"));
    if (it.versicle) wrap.appendChild(versicle(it.versicle));
    if (it.oratio) {
      var o = String(it.oratio).replace(/\n/g, "<br>");
      wrap.appendChild(block(null, rub((it.oremus === false || /^Or[ée]mus/.test(o) ? "" : "Orémus.<br>") + o)));
    }
    if (it.conclusion) wrap.appendChild(versicle(it.conclusion));
    return wrap;
  }

  /* ---------- chant data: fold bvm_chant.json into the kit's indexes ---------- */
  // Accepts either a flat {key: entry} map or sections ({antiphons:{}, hymns:{}, ...}).
  // Antiphon entries are {mode, gabc, diff}; hymn and responsory entries {m, g}.
  // Exsurge 0.0.0 throws (asynchronously, while compiling the score) on a scandicus
  // flexus — three rising notes and a fall in one neume ("hijh", "ijwkj"); the rest of
  // the score is then mis-drawn. Break such a neume before the falling note ("hij/h"),
  // which this Exsurge draws as a scandicus followed by a punctum.
  function fixScandicusFlexus(g) {
    return String(g || "").replace(/\(([^)]*)\)/g, function (all, inner) {
      if (!/[a-m].*[a-m].*[a-m].*[a-m]/i.test(inner)) return all;
      var out = "", prev = null, rises = 0, i = 0;
      while (i < inner.length) {
        var ch = inner.charAt(i);
        if (/[a-mA-M]/.test(ch)) {
          var p = ch.toLowerCase();
          if (prev !== null && p < prev && rises >= 2) { out += "/"; rises = 0; }
          else if (prev !== null && p > prev) rises++;
          else rises = 0;
          prev = p;
          out += ch;
          i++;
          // a capital (inclinatum) or an explicit separator ends the ascent
          if (ch !== p) rises = 0;
        } else {
          if (ch === "/" || ch === " " || ch === "!") { rises = 0; prev = null; }
          out += ch; i++;
        }
      }
      return "(" + out + ")";
    });
  }
  function splitChant(bc, paschal) {
    var out = { ant: {}, hymn: {}, resp: {} };
    function kind(name, inherit) {
      name = String(name || "").toLowerCase();
      if (/hymn/.test(name)) return "hymn";
      if (/resp/.test(name)) return "resp";
      if (/ant|marian|invit|cant/.test(name)) return "ant";
      return inherit;
    }
    function walk(o, sec, depth) {
      if (!o || typeof o !== "object" || depth > 3) return;
      Object.keys(o).forEach(function (k) {
        if (k.charAt(0) === "_") return;
        var v = o[k];
        if (!v || typeof v !== "object") return;
        if (v.gabc || v.g) {
          var s = sec || (v.gabc ? "ant" : "hymn");
          var key = v.key ? normAnt(v.key) : normAnt(k);
          if (s === "ant") out.ant[key] = { mode: v.mode || v.m, gabc: fixScandicusFlexus((paschal && v.gabc_pasch) || v.gabc || v.g), diff: v.diff };
          else out[s][key] = { m: v.m || v.mode, g: fixScandicusFlexus(v.g || v.gabc) };
        } else walk(v, kind(k, sec), depth + 1);
      });
    }
    walk(bc, null, 0);
    return out;
  }
  // The site's four Compline Marian antiphons, indexed by incipit, so that the
  // Little Office's final antiphon finds its melody through the kit's chantFor().
  function marianIdx(d) {
    var out = {}, MC = d.MARIANC || {}, M = (d.ORDINARY || {}).marian || {};
    var inc = { salve: "salve regina", alma: "alma redemptoris mater", ave_regina: "ave regina caelorum", regina_caeli: "regina caeli laetare" };
    Object.keys(inc).forEach(function (k) {
      var mc = MC[k]; if (!mc || !mc.g) return;
      var key = inc[k];
      if (M[k] && M[k].text) key = normAnt(M[k].text).split(" ").slice(0, 3).join(" ");
      out[key] = { mode: mc.m, gabc: mc.g };
    });
    return out;
  }

  // Final antiphons in bvm_office.json carry the office.js marian key: index the site's
  // melody under the item's own incipit too.
  function marianFromData(d) {
    var out = {}, MC = d.MARIANC || {};
    HOUR_ORDER.forEach(function (hk) {
      var h = BVM && BVM.hours && BVM.hours[hk];
      A(h && h.items).forEach(function (it) {
        if (!it || it.type !== "marian_antiphon" || !it.key || !MC[it.key] || !MC[it.key].g) return;
        var key = normAnt(it.ant || "").split(" ").slice(0, 3).join(" ");
        if (key) out[key] = { mode: MC[it.key].m, gabc: MC[it.key].g };
      });
    });
    return out;
  }

  /* ---------- the page ---------- */
  function currentHourKey(d) {
    var h = d.getHours();
    if (h < 4) return "matutinum";
    if (h < 7) return "laudes";
    if (h < 9) return "prima";
    if (h < 11) return "tertia";
    if (h < 14) return "sexta";
    if (h < 16) return "nona";
    if (h < 20) return "vesperae";
    return "completorium";
  }
  // Today, or ?date=YYYY-MM-DD.
  function startDate() {
    var qm = location.search.match(/date=(\d{4})-(\d{2})-(\d{2})/);
    return qm ? new Date(+qm[1], +qm[2] - 1, +qm[3]) : dateOnly(new Date());
  }
  function seasonLat(k) { var s = BVM && BVM.seasons && BVM.seasons[k]; return (s && s.label) || SEASONS[k].lat; }

  function init() {
    var root = document.getElementById("bvm-app");
    if (!root) return;
    var dateEl = document.getElementById("bvm-date");
    var navEl = document.getElementById("bvm-hours");
    var viewEl = document.getElementById("bvm-view");

    var current = startDate();
    var qm = location.search.match(/date=(\d{4})-(\d{2})-(\d{2})/);
    var hm = location.search.match(/hour=([a-z]+)/);
    var activeHour = (hm && HOURS[hm[1]]) ? hm[1] : currentHourKey(new Date());
    var li = null;
    try { if (K && K.liturgical) li = K.liturgical(current); } catch (e) { li = null; }

    function localDate() {
      try { return new Intl.DateTimeFormat(LANG === "en" ? "en-US" : LANG, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(current); }
      catch (e) { return fmtISO(current); }
    }
    function renderBanner() {
      var c0 = hourCtx(current, "laudes");
      var col = SEASON_COLOR[c0.season] || "white";
      if (K.setLitColor) K.setLitColor(col);
      var noct = NOCTURN[current.getDay()];
      dateEl.innerHTML =
        '<div class="office-date__pill office-color--' + col + '">' + T(col) + "</div>" +
        '<div><div class="office-date__lat">Officium Parvum B.M.V. · ' + esc(seasonLat(c0.season)) +
        (li && li.title ? ' <span class="muted">· ' + esc(li.title) + "</span>" : "") + "</div>" +
        '<div class="office-date__en">' + localDate() + " &mdash; " + T(SEASONS[c0.season].en) +
        (c0.alleluia ? "" : " · " + T("without Alleluia")) + " · " +
        T("Matins") + ": Nocturnus " + noct + " (" + Tlabel(NOCT_DAYS[noct]) + ")" + "</div></div>";
    }
    renderBanner();

    function go(iso) {
      var q = "?date=" + iso + "&hour=" + activeHour;
      location.href = location.pathname + q;
    }
    var pick = el("div", "office-datepick");
    pick.innerHTML =
      '<button class="office-datenav" data-nav="-1" title="' + T("Previous day") + '" aria-label="' + T("Previous day") + '">&lsaquo;</button>' +
      '<input type="date" class="office-dateinput" value="' + fmtISO(current) + '">' +
      '<button class="office-datenav" data-nav="1" title="' + T("Next day") + '" aria-label="' + T("Next day") + '">&rsaquo;</button>' +
      '<button class="office-datenav office-datenav--today" data-nav="today">' + T("Today") + "</button>";
    pick.querySelector(".office-dateinput").onchange = function () { if (this.value) go(this.value); };
    Array.prototype.forEach.call(pick.querySelectorAll(".office-datenav"), function (b) {
      b.onclick = function () {
        var nav = b.getAttribute("data-nav");
        if (nav === "today") { location.href = location.pathname; return; }
        go(fmtISO(addDays(current, parseInt(nav, 10))));
      };
    });
    if (navEl && navEl.parentNode) navEl.parentNode.insertBefore(pick, navEl);

    function setHourInUrl() {
      try {
        if (!window.history || !history.replaceState) return;
        var q = (qm ? "date=" + fmtISO(current) + "&" : "") + "hour=" + activeHour;
        history.replaceState(null, "", location.pathname + "?" + q);
      } catch (e) {}
    }
    navEl.innerHTML = "";
    HOUR_ORDER.forEach(function (k) {
      var ready = BVM && BVM.hours && BVM.hours[k] && A(BVM.hours[k].items).length;
      var a = el("button", "office-hour-btn" + (k === activeHour ? " is-active" : "") + (ready ? " is-ready" : ""), T(HOURS[k].en));
      a.setAttribute("data-hour", k);
      a.onclick = function () {
        activeHour = k;
        Array.prototype.forEach.call(navEl.children, function (x) { x.classList.remove("is-active"); });
        a.classList.add("is-active");
        setHourInUrl();
        renderHour(true);
      };
      navEl.appendChild(a);
    });

    var roleEl = el("div", "office-roles");
    function paintRoles() {
      roleEl.innerHTML =
        '<span class="office-roles__label">' + T("Led by") + "</span>" +
        '<button class="office-role-btn' + (ROLE === "priest" ? " is-active" : "") + '" data-role="priest">' + T("A priest or deacon") + "</button>" +
        '<button class="office-role-btn' + (ROLE === "lay" ? " is-active" : "") + '" data-role="lay">' + T("No ordained minister") + "</button>";
      Array.prototype.forEach.call(roleEl.querySelectorAll("button"), function (b) {
        b.onclick = function () {
          ROLE = b.getAttribute("data-role") === "priest" ? "priest" : "lay";
          lsSet("officeRole", ROLE);
          if (K && K.setRole) K.setRole(ROLE);
          paintRoles(); renderHour(false);
        };
      });
    }
    paintRoles();
    viewEl.parentNode.insertBefore(roleEl, viewEl);

    var modeEl = el("div", "office-roles");
    var MODES = [["said", "Said · pointed text"], ["sung", "Sung · first verse set"], ["sungfull", "Sung · every verse set"]];
    function paintMode() {
      modeEl.innerHTML =
        '<span class="office-roles__label">' + T("Mode") + "</span>" +
        MODES.map(function (m) {
          return '<button class="office-role-btn' + (MODE === m[0] ? " is-active" : "") + '" data-mode="' + m[0] + '">' + Tlabel(m[1]) + "</button>";
        }).join("") +
        (K ? "" : ' <span class="muted">' + T("(notation unavailable; showing pointed text)") + "</span>");
      Array.prototype.forEach.call(modeEl.querySelectorAll("button"), function (b) {
        b.onclick = function () {
          MODE = b.getAttribute("data-mode");
          if (K && K.setMode) K.setMode(MODE); else lsSet("officeMode", MODE);
          paintMode(); renderHour(false);
        };
      });
    }
    paintMode();
    viewEl.parentNode.insertBefore(modeEl, viewEl);

    var langEl = el("div", "office-roles");
    var LANG_NAMES = { en: "English", de: "Deutsch", fr: "Français" };
    langEl.innerHTML = '<span class="office-roles__label">' + T("Language") + "</span>" +
      ["en", "de", "fr"].map(function (l) {
        return '<button class="office-role-btn' + (LANG === l ? " is-active" : "") + '" data-lang="' + l + '">' + LANG_NAMES[l] + "</button>";
      }).join("");
    Array.prototype.forEach.call(langEl.querySelectorAll("button"), function (b) {
      b.onclick = function () {
        var l = b.getAttribute("data-lang");
        if (l === LANG) return;
        lsSet("officeLang", l);
        location.reload();
      };
    });
    viewEl.parentNode.insertBefore(langEl, viewEl);

    function renderHour(scroll) {
      var w = Math.max(280, Math.min(viewEl.clientWidth || 660, 680)) - 6;
      if (K && K.setChantWidth) K.setChantWidth(w);
      viewEl.innerHTML = "";
      var c = hourCtx(current, activeHour);
      var hour = BVM && BVM.hours && BVM.hours[activeHour];
      var view = el("div", "office-hour");
      view.appendChild(el("h2", "office-hour__title", esc((hour && hour.title) || HOURS[activeHour].lat) +
        " <span class='muted'>· " + T(HOURS[activeHour].en) + "</span>"));
      if (c.shifted) view.appendChild(direction("This Hour already belongs to the following day: its season begins at First Vespers."));
      if (activeHour === "matutinum") view.appendChild(el("p", "off-hour-note", "Nocturnus " + c.nocturn + " · " + Tlabel(NOCT_DAYS[c.nocturn])));
      var items = hour ? A(hour.items) : [];
      if (!items.length) view.appendChild(el("p", "office-todo", T("This Hour is not yet in the data.")));
      var st = { ant: null };
      items.forEach(function (it) {
        if (!it || !matches(it.when, c)) return;
        try {
          var n = renderItem(it, c, st);
          if (n) view.appendChild(n);
        } catch (err) {
          view.appendChild(el("p", "office-todo", T("This part failed to render:") + " " + esc(it.type || "?") + " — " + esc(err && err.message ? err.message : String(err))));
          if (window.console) console.error("bvm item", it, err);
        }
      });
      viewEl.appendChild(view);
      if (scroll && viewEl.scrollIntoView) { try { viewEl.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }
    }
    var rzTimer, lastW = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(rzTimer);
      rzTimer = setTimeout(function () { if (sung()) renderHour(false); }, 200);
    });
    renderHour(false);
  }

  function fail(msg) {
    var v = document.getElementById("bvm-view") || document.getElementById("bvm-app");
    if (v) v.innerHTML = '<p class="office-todo">' + msg + "</p>";
  }
  function safeInit() {
    try { init(); }
    catch (e) {
      fail("The Little Office failed to load: " + esc(e && e.message ? e.message : String(e)));
      if (window.console) console.error("bvm init error", e);
    }
  }

  function start() {
    if (!document.getElementById("bvm-app")) return;
    K = window.OfficeKit || null;
    var v0 = document.getElementById("bvm-view");
    if (v0) v0.innerHTML = '<p class="muted">Fetching the Office…</p>';
    LANG = lsGet("officeLang") || "en";
    var m0 = lsGet("officeMode");
    MODE = (m0 === "said" || m0 === "sung" || m0 === "sungfull") ? m0 : "sung";
    ROLE = lsGet("officeRole") === "priest" ? "priest" : "lay";
    if (K) {
      try { var s = K.getState(); if (s.LANG) LANG = s.LANG; if (s.OFFICE_MODE) MODE = s.OFFICE_MODE; } catch (e) {}
      if (K.setRole) K.setRole(ROLE);
    }

    var left = 4, site = {}, bchant = null;
    function done() {
      if (--left > 0) return;
      if (!BVM || !BVM.hours) { fail("The Little Office data did not load (bvm_office.json)."); return; }
      RAW = site || {};
      if (!K) BI18N = merge(site.I18N, BI18N);
      if (K) {
        var ch = splitChant(bchant, PASCH_CHANT && seasonOf(startDate()) === "paschale");
        var d = merge(site, {});
        d.I18N = merge(site.I18N, BI18N);
        d.CHANT = merge(merge(merge(site.CHANT, marianIdx(site)), marianFromData(site)), ch.ant);
        d.HYMNC = merge(site.HYMNC, ch.hymn);
        d.RESPC = merge(site.RESPC, ch.resp);
        try { K.buildData(d); } catch (e) { if (window.console) console.error("OfficeKit.buildData", e); }
      }
      safeInit();
    }
    fetchJSON("bvm_office.json", function (j) { BVM = j; done(); });
    fetchJSON("bvm_chant.json", function (j) { bchant = j; done(); });
    fetchJSON("bvm_i18n.json", function (j) { BI18N = j || {}; done(); });
    if (K && K.loadData) {
      K.loadData(function (d) { site = d || {}; done(); });
    } else {
      // Fallback: only what the said-mode renderer needs.
      var need = { I18N: "i18n.json", POINTED: "psalter_pointed.json", LABELS: "psalter_labels.json", CANTICLES: "canticles.json", ORDINARY: "office_ordinary.json" };
      var ks = Object.keys(need), n = ks.length;
      ks.forEach(function (k) { fetchJSON(need[k], function (j) { site[k] = j; if (--n === 0) done(); }); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
