/* =============================================================================
   Divine Office — client-side engine (1962 Roman Breviary, Gallican psalter).
   Consumes: window.PSALTER (from data/psalter.json), window.ORDINARY
   (data/office_ordinary.json), window.SCHEME (data/ferial_psalter.json).
   Computes the liturgical day and assembles the Hours dynamically.
   ============================================================================ */
(function () {
  "use strict";

  // Immediate proof-of-execution: if this inline script runs at all, the
  // "Loading…" fallback becomes "Office script running…" right away.
  try {
    var _mk = document.getElementById("office-view");
    if (_mk) _mk.innerHTML = '<p class="muted">Office script running…</p>';
  } catch (_e) {}

  // Catch-all: surface any uncaught error on the page so it's diagnosable.
  window.onerror = function (msg, src, line) {
    // Exsurge's own deferred layout pass can throw on an odd neume after we have already
    // laid the score out synchronously; that is harmless and must not blank the Hour.
    // (Loaded cross-origin from the CDN, its errors reach us only as "Script error.")
    if ((src && /exsurge/i.test(src)) || /^Script error/i.test(String(msg))) return true;
    var a = document.getElementById("office-view") || document.getElementById("office-app");
    if (a) a.innerHTML = '<p class="office-todo">Office JS error: ' + msg + ' (line ' + line + ')</p>';
    return false;
  };

  // Hugo may serialize the psalter data file as either an array or an
  // index-keyed object; accept both.
  // Hugo/jsonify serializes some arrays as index-keyed objects ({"0":..,"1":..}).
  // Recursively convert those back into real arrays so array methods work everywhere.
  function dearray(x) {
    if (Array.isArray(x)) return x.map(dearray);
    if (x && typeof x === "object") {
      var keys = Object.keys(x);
      var seq = keys.length > 0 && keys.every(function (k, i) { return k === String(i); });
      if (seq) return keys.map(function (k) { return dearray(x[k]); });
      var o = {}; keys.forEach(function (k) { o[k] = dearray(x[k]); }); return o;
    }
    return x;
  }
  // Coerce any value to a real array (belt-and-suspenders at every array site).
  function A(x) { return Array.isArray(x) ? x : (x && typeof x === "object" ? Object.keys(x).map(function (k) { return x[k]; }) : []); }

  // Sanitize the psalm-link base (same double-quote hazard as DATA_BASE).
  window.PSALTER_BASE = String(window.PSALTER_BASE || "/psalmi/").replace(/["'\s]/g, "") || "/psalmi/";

  // The Office data (psalter text, pointing, ordinary, ferial scheme) is fetched
  // as separate JSON files rather than inlined. Inlining ~420 KB of JSON into the
  // page was fragile; fetch + JSON.parse handles the large payloads cleanly.
  var PSALTER = [], PT = {}, LABELS = {}, ORD = {}, SCHEME = {}, PS = {}, VESP = {}, LAUD = {}, CANT = {}, LITTLE = {}, SANCT = {}, TEMPORAL = {}, HYMNS = {}, SUNDAY_G = {}, SANCT_O = {}, SANCT_G = {}, COMMONS = {}, CHANT_IDX = {}, FESTAL = {}, LITTLEHR = {}, PRECES = {}, FIRSTVESP = {}, COMM = {}, MARIANC = {}, HYMNC = {}, RESPC = {}, MOVPROP = {}, I18N = {}, MATINS = {}, MFEAST = {}, TANT = {}, MINORP = {}, LVP = {}, CMEM = {};
  // Ferial psalm-antiphon data per Hour (each: weekday → [{n|cant, d?, a}]).
  var FERIAL = {};
  function buildData(d) {
    d = d || {};
    PSALTER = A(dearray(d.PSALTER != null ? d.PSALTER : window.PSALTER));
    PT = dearray(d.POINTED != null ? d.POINTED : window.POINTED) || {};
    LABELS = dearray(d.LABELS != null ? d.LABELS : window.LABELS) || {};
    ORD = dearray(d.ORDINARY != null ? d.ORDINARY : window.ORDINARY) || {};
    SCHEME = dearray(d.SCHEME != null ? d.SCHEME : window.SCHEME) || {};
    VESP = dearray(d.VESPERS != null ? d.VESPERS : window.VESPERS) || {};
    LAUD = dearray(d.LAUDS != null ? d.LAUDS : window.LAUDS) || {};
    CANT = dearray(d.CANTICLES != null ? d.CANTICLES : window.CANTICLES) || {};
    LITTLE = dearray(d.HOURS != null ? d.HOURS : window.HOURS_ANT) || {};
    SANCT = dearray(d.SANCTORAL != null ? d.SANCTORAL : window.SANCTORAL) || {};
    TEMPORAL = dearray(d.TEMPORAL != null ? d.TEMPORAL : window.TEMPORAL) || {};
    HYMNS = dearray(d.HYMNS != null ? d.HYMNS : window.HYMNS) || {};
    SUNDAY_G = dearray(d.SUNDAYGOSPEL != null ? d.SUNDAYGOSPEL : window.SUNDAYGOSPEL) || {};
    SANCT_O = dearray(d.SANCTCOLLECTS != null ? d.SANCTCOLLECTS : window.SANCTCOLLECTS) || {};
    SANCT_G = dearray(d.SANCTGOSPEL != null ? d.SANCTGOSPEL : window.SANCTGOSPEL) || {};
    COMMONS = dearray(d.COMMONS != null ? d.COMMONS : window.COMMONS) || {};
    CHANT_IDX = dearray(d.CHANT != null ? d.CHANT : window.CHANT) || {};
    FESTAL = dearray(d.FESTAL != null ? d.FESTAL : window.FESTAL) || {};
    LITTLEHR = dearray(d.LITTLEHR != null ? d.LITTLEHR : window.LITTLEHR) || {};
    PRECES = dearray(d.PRECES != null ? d.PRECES : window.PRECES) || {};
    FIRSTVESP = dearray(d.FIRSTVESP != null ? d.FIRSTVESP : window.FIRSTVESP) || {};
    COMM = dearray(d.COMM != null ? d.COMM : window.COMM) || {};
    MARIANC = dearray(d.MARIANC != null ? d.MARIANC : window.MARIANC) || {};
    HYMNC = dearray(d.HYMNC != null ? d.HYMNC : window.HYMNC) || {};
    RESPC = dearray(d.RESPC != null ? d.RESPC : window.RESPC) || {};
    MOVPROP = dearray(d.MOVPROP != null ? d.MOVPROP : window.MOVPROP) || {};
    I18N = dearray(d.I18N != null ? d.I18N : window.I18N) || {};
    MATINS = dearray(d.MATINS != null ? d.MATINS : window.MATINS) || {};
    MFEAST = dearray(d.MFEAST) || {};
    TANT = dearray(d.TANT) || {};
    MINORP = dearray(d.MINORP) || {};
    LVP = dearray(d.LVP) || {};
    CMEM = dearray(d.CMEM) || {};
    FERIAL = { vesperae: VESP, laudes: LAUD };
    PS = {};
    PSALTER.forEach(function (p) { if (p && p.n != null) PS[p.n] = p.verses; });
  }
  var DIAG = [];
  function loadData(cb) {
    var base = String(window.DATA_BASE || "/data/").replace(/["'\s]/g, "");
    if (!base) base = "/data/";
    // Force a same-origin, root-relative path so an absolute (possibly http://)
    // base can't trigger a mixed-content block on the https page.
    try { base = new URL(base, location.href).pathname; } catch (e) {}
    if (base.charAt(base.length - 1) !== "/") base += "/";
    var names = { PSALTER: "psalter.json", POINTED: "psalter_pointed.json", LABELS: "psalter_labels.json", ORDINARY: "office_ordinary.json", SCHEME: "ferial_psalter.json", VESPERS: "ferial_vespers.json", LAUDS: "ferial_lauds.json", CANTICLES: "canticles.json", HOURS: "ferial_hours.json", SANCTORAL: "sanctoral.json", TEMPORAL: "temporal.json", HYMNS: "ferial_hymns.json", SUNDAYGOSPEL: "sunday_gospel.json", SANCTCOLLECTS: "sanctoral_collects.json", SANCTGOSPEL: "sanctoral_gospel.json", COMMONS: "commons.json", CHANT: "chant.json", FESTAL: "festal_psalms.json", LITTLEHR: "little_hours.json", PRECES: "preces.json", FIRSTVESP: "first_vespers.json", COMM: "commemorations.json", MARIANC: "marian_chant.json", HYMNC: "hymn_chant.json", RESPC: "resp_chant.json", MOVPROP: "movable_propers.json", I18N: "i18n.json", MATINS: "matins_ferial.json", MFEAST: "matins_feasts.json", TANT: "tempora_ants.json", MINORP: "minor_propers.json", LVP: "lv_propers.json", CMEM: "commem.json" };
    var keys = Object.keys(names), left = keys.length, out = {};
    if (!window.fetch) { DIAG.push("no window.fetch"); cb(out); return; }
    var ver = window.DATA_VER ? "?v=" + window.DATA_VER : "";
    keys.forEach(function (k) {
      var url = base + names[k] + ver;
      fetch(url)
        .then(function (r) {
          DIAG.push(k + ": HTTP " + r.status + " (" + url + ")");
          return r.ok ? r.json() : null;
        })
        .then(function (j) { out[k] = j; }, function (err) {
          DIAG.push(k + ": FAILED " + (err && err.message ? err.message : err) + " (" + url + ")");
          out[k] = null;
        })
        .then(function () { if (--left === 0) cb(out); });
    });
  }

  /* ---------- calendar ---------- */
  function dateOnly(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function fmtISO(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }

  // Gregorian Easter (Meeus/Butcher).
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
  // Advent Sunday of civil year y (4th Sunday before Christmas).
  function adventSunday(y) {
    var x = new Date(y, 11, 25), dow = x.getDay(), toPrevSun = dow === 0 ? 7 : dow;
    return addDays(addDays(x, -toPrevSun), -21);
  }

  var WD_LAT = ["Dominica", "Feria II", "Feria III", "Feria IV", "Feria V", "Feria VI", "Sabbato"];
  var WD_EN  = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var WD_KEY = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

  function liturgical(d) {
    d = dateOnly(d);
    var Y = d.getFullYear();
    var adv = adventSunday(Y), advPrev = adventSunday(Y - 1);
    var xmasYear, E;
    if (d >= adv) { xmasYear = Y; E = easter(Y + 1); }
    else { xmasYear = Y - 1; E = easter(Y); }
    var advStart = d >= adv ? adv : advPrev;
    var christmas = new Date(xmasYear, 11, 25);
    var epiphany = new Date(xmasYear + 1, 0, 6);
    var septua = addDays(E, -63), ash = addDays(E, -46), passion = addDays(E, -14), pent = addDays(E, 49);

    var season, seasonEn, color;
    if (d >= advStart && d < christmas) { season = "Adventus"; seasonEn = "Advent"; color = "violet"; }
    else if (d >= christmas && d < epiphany) { season = "Tempus Nativitatis"; seasonEn = "Christmastide"; color = "white"; }
    else if (d >= epiphany && d < septua) { season = "Post Epiphaniam"; seasonEn = "Time after Epiphany"; color = "green"; }
    else if (d >= septua && d < ash) { season = "Septuagesima"; seasonEn = "Septuagesima"; color = "violet"; }
    else if (d >= ash && d < passion) { season = "Quadragesima"; seasonEn = "Lent"; color = "violet"; }
    else if (d >= passion && d < E) { season = "Tempus Passionis"; seasonEn = "Passiontide"; color = "violet"; }
    else if (d >= E && d < pent) { season = "Tempus Paschale"; seasonEn = "Eastertide"; color = "white"; }
    else { season = "Post Pentecosten"; seasonEn = "Time after Pentecost"; color = "green"; }

    var paschal = d >= E && d < pent;

    // Seasonal Marian antiphon at Compline (approximate boundaries).
    var feb2 = new Date(xmasYear + 1, 1, 2);
    var marian;
    if (paschal) marian = "regina_caeli";
    else if (d >= advStart && d <= feb2) marian = "alma";
    else if (d > feb2 && d < E) marian = "ave_regina";
    else marian = "salve";

    // Count the Sunday/week within the season (e.g. "Dominica VI post Pentecosten").
    var dow = d.getDay();
    var curSun = addDays(d, -dow);                 // Sunday that begins this week
    function wk(a) { return Math.round((curSun - a) / 6048e5); }
    function roman(n) {
      if (n <= 0) return "";
      var t = [["XL", 40], ["X", 10], ["IX", 9], ["V", 5], ["IV", 4], ["I", 1]], s = "";
      t.forEach(function (p) { while (n >= p[1]) { s += p[0]; n -= p[1]; } });
      return s;
    }
    var week = 0, weekPhrase = "";
    if (season === "Adventus") { week = wk(advStart) + 1; weekPhrase = "Adventus"; }
    else if (season === "Post Epiphaniam") { week = wk(addDays(epiphany, ((7 - epiphany.getDay()) % 7) || 7)) + 1; weekPhrase = "post Epiphaniam"; }
    else if (season === "Septuagesima") { week = wk(septua) + 1; weekPhrase = "Septuagesimae"; }
    else if (season === "Quadragesima") { week = wk(addDays(ash, 4)) + 1; weekPhrase = "Quadragesimae"; }
    else if (season === "Tempus Passionis") { week = wk(passion) + 1; weekPhrase = "Passionis"; }
    else if (season === "Tempus Paschale") { week = wk(E); weekPhrase = "post Pascha"; }
    else if (season === "Post Pentecosten") { week = wk(pent); weekPhrase = "post Pentecosten"; }
    var wr = roman(week);
    var title = dow === 0
      ? "Dominica" + (wr ? " " + wr : "") + (weekPhrase ? " " + weekPhrase : (season ? " · " + season : ""))
      : WD_LAT[dow] + " · " + (wr ? "hebd. " + wr + " " + weekPhrase : season);

    // Principal movable feasts (computed from Easter). The fixed sanctoral (feasts
    // on set calendar dates) is a separate data layer, ingested next.
    var octLast = new Date(d.getFullYear(), 9, 31);
    var christKing = addDays(octLast, -octLast.getDay());
    // Holy Name of Jesus: the Sunday falling 2–5 Jan; if none, 2 Jan.
    var yy = d.getFullYear(), holyName = null;
    for (var hn = 2; hn <= 5; hn++) { var hnd = new Date(yy, 0, hn); if (hnd.getDay() === 0) { holyName = hnd; break; } }
    if (!holyName) holyName = new Date(yy, 0, 2);
    // Holy Family: the Sunday within the octave of the Epiphany (first Sunday after 6 Jan).
    var epiph6 = new Date(yy, 0, 6);
    var holyFamily = addDays(epiph6, ((7 - epiph6.getDay()) % 7) || 7);
    var movable = [
      [addDays(E, -7), "Dominica in Palmis", "Palm Sunday", "violet"],
      [addDays(E, -3), "Feria V in Cena Dómini", "Maundy Thursday", "white"],
      [addDays(E, -2), "Feria VI in Passióne Dómini", "Good Friday", "black"],
      [addDays(E, -1), "Sábbato Sancto", "Holy Saturday", "violet"],
      [E, "Dominica Resurrectiónis", "Easter Sunday", "white"],
      [addDays(E, 39), "Ascénsio Dómini", "Ascension", "white"],
      [pent, "Dominica Pentecóstes", "Pentecost", "red"],
      [addDays(E, 56), "Sanctíssima Trínitas", "Trinity Sunday", "white", "trinity"],
      [addDays(E, 60), "Corpus Christi", "Corpus Christi", "white", "corpus"],
      [addDays(E, 68), "Sacratíssimum Cor Iesu", "Sacred Heart", "white", "sacredheart"],
      [christKing, "D. N. Iesu Christi Regis", "Christ the King", "white", "christking"],
      [holyName, "Ss.mi Nóminis Iesu", "Holy Name of Jesus", "white", "holyname", 2],
      [holyFamily, "S. Famíliæ Iesu, Maríæ, Ioseph", "Holy Family", "white", "holyfamily", 2]
    ];
    var feast = null, feastEn = null, feastRank = null, tempFeast = false;
    // Fixed sanctoral (simplified precedence: I class always takes the day; II class
    // yields to a Sunday, on which it would be commemorated).
    var mmdd = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    // Transfer of impeded I-class feasts (Rubrics 1960): St Joseph (19 Mar) and the
    // Annunciation (25 Mar) give way to Holy Week and the Easter octave, going to the first
    // free days after Low Sunday (the Annunciation first), and to a Sunday of Lent or
    // Passiontide, going to the Monday.
    var tr = (function () {
      var out = {}, blocked = {}, next = addDays(E, 8);
      [["03-25", 25], ["03-19", 19]].forEach(function (f) {
        var fd = new Date(yy, 2, f[1]);
        if (fd >= addDays(E, -7) && fd <= addDays(E, 7)) { blocked[f[0]] = 1; out[next.getTime()] = f[0]; next = addDays(next, 1); }
        else if (fd.getDay() === 0 && fd >= ash && fd < E) { blocked[f[0]] = 1; out[addDays(fd, 1).getTime()] = f[0]; }
      });
      // All Souls (2 Nov) falling on a Sunday is kept on Monday 3 Nov.
      var asd = new Date(yy, 10, 2);
      if (asd.getDay() === 0) { blocked["11-02"] = 1; out[addDays(asd, 1).getTime()] = "11-02"; }
      return { on: out, blocked: blocked };
    })();
    var s = SANCT[mmdd];
    if (tr.blocked[mmdd]) s = null;
    if (tr.on[d.getTime()]) { mmdd = tr.on[d.getTime()]; s = SANCT[mmdd]; }
    var feastCollect = null;
    var feastKey = null;
    var feastCommon = null;
    // I class always takes the day; II and III class yield to a Sunday (on which they
    // would be commemorated) but take an ordinary weekday.
    // Rubrics 1960 table of precedence (simplified): Holy Week and the Easter octave admit no
    // feast (an I-class feast is transferred); the II-class privileged days — Ash Wednesday to
    // Holy Saturday's ferias, 17–23 December, the Ember days — outrank III-class feasts, which
    // are then only commemorated.
    var holyWeekOct = (d >= addDays(E, -7) && d <= addDays(E, 7)) || (d >= addDays(E, 49) && d <= addDays(E, 55));  // + the Pentecost octave
    var lentFeria = d >= ash && d < E;
    var dec1723 = d.getMonth() === 11 && ((d.getDate() > 16 && d.getDate() < 24) || d.getDate() >= 29);  // + days within the Christmas octave
    var emberD = (function () {
      if (dow !== 3 && dow !== 5 && dow !== 6) return false;
      var wk = function (base) { var x = addDays(base, 0); return d > x && d <= addDays(x, 7); };
      var adv3 = addDays(advStart, 14), lent1 = addDays(ash, 4);
      var sep1 = new Date(d.getFullYear(), 8, 1), s3 = addDays(sep1, ((7 - sep1.getDay()) % 7) + 14);
      return wk(adv3) || wk(lent1) || wk(s3);
    })();
    var privileged = lentFeria || dec1723 || emberD;
    if (s && s.n && !holyWeekOct && (s.r === 1 || (s.r === 2 && dow !== 0) || (s.r === 3 && dow !== 0 && !privileged))) { feast = s.n; feastRank = s.r; color = s.c || color; feastCollect = (SANCT_O && SANCT_O[mmdd]) || null; feastKey = mmdd; feastCommon = s.co || null; }
    // Eastertide: Apostles and Martyrs take their Paschal Common (Commune C1p/C2p/C3p).
    if (feastCommon && paschal && COMMONS[feastCommon + "_p"]) feastCommon += "_p";
    // Principal movable feasts override the fixed sanctoral.
    for (var fi = 0; fi < movable.length; fi++) {
      if (movable[fi][0].getTime() === d.getTime()) {
        feast = movable[fi][1]; feastEn = movable[fi][2]; color = movable[fi][3]; feastRank = movable[fi][5] || 1;
        // The movable day replaces the date's sanctoral entirely (its collect, antiphons, Common).
        feastKey = null; feastCollect = null; feastCommon = null;
        if (fi <= 3) tempFeast = true;        // Palm Sunday and the Triduum: days of the Tempora
        var mvk = movable[fi][4];
        if (mvk && MOVPROP[mvk]) { feastKey = mvk; feastCollect = MOVPROP[mvk].o || null; }
        break;
      }
    }
    if (feast) { title = feast; wr = ""; }

    // Per-day collect key: on a feria the collect is that of the preceding Sunday.
    // Post-Pentecost is complete (I-XXIV); weeks past 24 (resumed Sundays) clamp to XXIV.
    // Seasons whose ferias take the preceding Sunday's collect. Lent/Passiontide are
    // omitted — their ferias have daily proper collects (a separate layer, to come).
    var collectKey = null;
    if (season === "Post Pentecosten" && week >= 1) collectKey = "pent-" + Math.min(week, 24);
    else if (season === "Adventus" && week >= 1) collectKey = "adv-" + Math.min(week, 4);
    else if (season === "Post Epiphaniam" && week >= 1) collectKey = "epi-" + Math.min(week, 6);
    else if (season === "Septuagesima" && week >= 1) collectKey = "quadp-" + Math.min(week, 3);
    else if (season === "Tempus Paschale" && week >= 1) collectKey = "pasc-" + Math.min(week, 6);
    // Lent/Passiontide ferias have their own proper daily collect (week + weekday).
    else if (season === "Quadragesima") collectKey = "lent-" + week + "-" + dow;
    else if (season === "Tempus Passionis") collectKey = "pass-" + week + "-" + dow;
    else if (season === "Tempus Nativitatis") collectKey = "nat-" + (dow === 0 ? "sun" : "fer");

    // Per-Sunday key for the proper gospel-canticle antiphons (Sundays only).
    var sundayKey = null;
    if (dow === 0 && week >= 1) {
      if (season === "Post Pentecosten") sundayKey = "pent-" + Math.min(week, 24);
      else if (season === "Adventus") sundayKey = "adv-" + Math.min(week, 4);
      else if (season === "Post Epiphaniam") sundayKey = "epi-" + Math.min(week, 6);
      else if (season === "Septuagesima") sundayKey = "quadp-" + Math.min(week, 3);
      else if (season === "Tempus Paschale") sundayKey = "pasc-" + Math.min(week, 6);
      else if (season === "Quadragesima") sundayKey = "quad-" + Math.min(week, 4);
      else if (season === "Tempus Passionis") sundayKey = "pass-" + Math.min(week, 2);
    }

    return {
      collectKey: collectKey, sundayKey: sundayKey, feastCollect: feastCollect, feastKey: feastKey, feastCommon: feastCommon, tempFeast: tempFeast,
      feast: feast, feastEn: feastEn, feastRank: feastRank,
      date: d, iso: fmtISO(d),
      englishDate: WD_EN[dow] + ", " + MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(),
      weekdayIndex: dow, weekdayLat: WD_LAT[dow], weekdayEn: WD_EN[dow], weekdayKey: WD_KEY[dow],
      season: season, seasonEn: seasonEn, color: color, paschal: paschal, marian: marian,
      title: title, week: week, weekRoman: wr,
      isSunday: dow === 0
    };
  }

  /* ---------- rendering helpers ---------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // Rubrication: set directions, citations, and the versicle/response markers in
  // red — the traditional way of distinguishing what is *done/indicated* from the
  // words actually said or sung. Input is trusted HTML from our own data files.
  var PASCHAL_NOW = false;
  // Rubrics: in Eastertide "allelúia" is added to an antiphon that lacks it (not to Hæc dies).
  function paschalAnt(t) {
    if (!PASCHAL_NOW || !t || /allel[uú][ij]a/i.test(t) || /^Hæc dies/.test(t)) return t;
    return String(t).replace(/[.,;:!?]?\s*$/, ", allelúia.");
  }
  function rubricate(html) {
    if (html == null) return "";
    var s = String(html);
    // "(Allelúia.)" in the sources is said only in Eastertide.
    s = s.replace(/\s*\((Allel[uú][ij]a[^)]*)\)/g, function (m, a) { return PASCHAL_NOW ? " " + a : ""; });
    // Sign-of-the-cross glyph.
    s = s.replace(/✠/g, '<span class="off-cross" aria-hidden="true">✠</span>');
    // Parenthetical directions/citations and rubric lead-words.
    s = s.replace(/\(([^)]*)\)/g, '<span class="rub">($1)</span>');
    s = s.replace(/\b(Benedictio|Absolutio|Oremus|Lectio brevis)\b/g, '<span class="rub">$1</span>');
    // Mediant/repetenda asterisk in gold, glued to the preceding word so it never wraps alone.
    s = s.replace(/\s\*(?=\s|<|$)/g, '&nbsp;<span class="off-med">*</span>');
    // Give every versicle/response its own line for readability.
    s = s.replace(/([^>\n])\s+(?=[VR]\.\s)/g, "$1<br>");
    // Line by line: style ℣/℟; bold what all say together — a response that answers
    // a versicle, or that repeats the previous response (the responsory repetendum).
    // The opening intonation, said once by the cantor alone, stays unbolded.
    var out = [], prevV = false, prevR = null;
    s.split(/<br>/).forEach(function (ln) {
      if (/^\s*V\.\s/.test(ln)) {
        ln = ln.replace(/^(\s*)V\.\s/, '$1<span class="rub-vr">℣</span> ');
        prevV = true; prevR = null;
      } else if (/^\s*R\.\s/.test(ln)) {
        var rawR = ln.replace(/^\s*R\.\s*/, "").replace(/<[^>]*>/g, "")
                     .replace(/&nbsp;|&hellip;/g, " ").replace(/\s+/g, " ").trim();
        var bold = prevV || (prevR !== null && rawR === prevR);
        ln = ln.replace(/^(\s*)R\.\s/, '$1<span class="rub-vr">℟</span> ');
        if (bold) ln = ln.replace(/(<span class="rub-vr">℟<\/span>\s*)([\s\S]+)$/, '$1<strong class="off-resp">$2</strong>');
        prevV = false; prevR = rawR;
      } else {
        ln = ln.replace(/\bV\.(?=\s|<|$)/g, '<span class="rub-vr">℣</span>')
               .replace(/\bR\.(?=\s|<|$)/g, '<span class="rub-vr">℟</span>');
        if (ln.replace(/<[^>]*>/g, "").trim()) { prevV = false; prevR = null; }
      }
      out.push(ln);
    });
    return out.join("<br>");
  }

  // Priest vs. non-priest recitation. When a priest (or deacon) presides,
  // "Dominus vobiscum / Et cum spiritu tuo" is used; laypeople and private
  // recitation substitute "Domine, exaudi orationem meam / Et clamor meus...".
  // Remembered per reader, and shared with the Little Office page (assets/js/bvm.js).
  var ROLE = (function () { try { return localStorage.getItem("officeRole") === "priest" ? "priest" : "lay"; } catch (e) { return "lay"; } })();
  // One three-way reading mode, remembered per reader:
  //   said     — pointed text throughout, no notation
  //   sung     — the tone set over the first verse, the rest as pointed text (default,
  //              the way a printed psalter prints it)
  //   sungfull — every verse set to the tone
  // No verse is ever hidden in any of the three. SUNG and NOTATION are derived from it so
  // the render paths below stay simple.
  var OFFICE_MODE = (function () {
    try {
      var m = localStorage.getItem("officeMode");
      if (m === "said" || m === "sung" || m === "sungfull") return m;
      if (localStorage.getItem("officeNotation") === "full") return "sungfull";   // migrate the old pair
    } catch (e) {}
    return "sung";
  })();
  var SUNG = OFFICE_MODE !== "said";
  var NOTATION = OFFICE_MODE === "sungfull" ? "full" : "incipit";
  // UI language for the English scaffolding (rubric directions, section labels, banners).
  // The Latin liturgical text is never translated. en | de | fr.
  var LANG = (function () { try { return localStorage.getItem("officeLang") || "en"; } catch (e) { return "en"; } })();
  // Translate a whole English UI string via the i18n map (falls back to English).
  function T(s) { if (s == null || LANG === "en") return s; var e = I18N[s]; return (e && e[LANG]) || s; }
  // Translate a composite label ("Hymn — Te lucis…", "Collect · Conclusion"): look up the
  // whole string, else translate each segment around " — ", " · ", " & " (Latin parts, having
  // no entry, pass through unchanged).
  function Tlabel(s) {
    if (s == null || LANG === "en") return s;
    if (I18N[s]) return I18N[s][LANG] || s;
    var seps = [" — ", " · ", " & "];
    for (var i = 0; i < seps.length; i++) {
      if (s.indexOf(seps[i]) >= 0) return s.split(seps[i]).map(function (p) { return T(p); }).join(seps[i]);
    }
    return T(s);
  }
  // Choose the Hour whose traditional time of day is closest to now.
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
  var CHANT_W = 660;  // available px width for chant flow (set from the view width)
  function roleize(html) {
    if (ROLE !== "lay") return html;
    return String(html)
      .replace(/V\.\s*Dominus vobiscum\.\s*R\.\s*Et cum spiritu tuo\./gi,
               "V. Domine, exaudi orationem meam. R. Et clamor meus ad te veniat.")
      .replace(/V\.\s*Dóminus vobíscum\.\s*R\.\s*Et cum spíritu tuo\./gi,
               "V. Dómine, exáudi oratiónem meam. R. Et clamor meus ad te véniat.");
  }
  // A structural section heading (Latin + English) within an Hour.
  function section(lat, en) {
    return el("h3", "off-section", "<span>" + lat + "</span>" + (en ? '<span class="en">' + Tlabel(en) + "</span>" : ""));
  }
  // A red italic direction: tells the person what to do; never said aloud.
  function direction(text) { return el("p", "off-direction", T(text)); }
  // An antiphon line: the "Ant." marker set apart from the antiphon text itself.
  // GregoBase scores write the incipit's opening syllable/word in UPPERCASE (e.g.
  // "EC(h')ce(h)…" for Ecce). Exsurge's drop cap consumes only the first letter, so the
  // rest of that syllable is left shouting ("C-"). Lowercase every all-caps lyric word
  // (length ≥ 2 — single capitals like the EUOUAE "E u o u a e" differentia are left
  // alone), then restore the single leading capital for the drop cap. Only the lyric text
  // (outside parentheses) is touched; note codes inside (…) are untouched.
  function normalizeGabcCase(g) {
    g = String(g);
    var res = "", buf = "", inParen = false, capped = false;
    function flush() {
      var t = buf.replace(/[A-Za-zÀ-ÿœŒǽǼ']+/g, function (w) {
        return (w.length >= 2 && !/[a-zà-ÿ]/.test(w)) ? w.toLowerCase() : w;
      });
      if (!capped) {
        var mm = t.match(/[A-Za-zÀ-ÿœŒǽǼ]/);
        if (mm) { var idx = t.indexOf(mm[0]); t = t.slice(0, idx) + t.charAt(idx).toUpperCase() + t.slice(idx + 1); capped = true; }
      }
      res += t; buf = "";
    }
    for (var i = 0; i < g.length; i++) {
      var c = g.charAt(i);
      if (c === "(") { flush(); inParen = true; res += c; }
      else if (c === ")") { inParen = false; res += c; }
      else if (inParen) res += c;
      else buf += c;
    }
    flush();
    return res;
  }
  function prepAntGabc(g) {
    g = String(g); var i = g.indexOf("%%"); if (i >= 0) g = g.slice(i + 2);
    // Safety net: the data is pre-sanitised, but strip tags/annotations and (critically)
    // any empty neumes "()", which throw Exsurge into a synchronous freeze.
    // Also strip GABC 1.x position hints [oh:h], [uh:l], [ll:1], [alt:…] etc.: this pinned
    // Exsurge (0.0.0, 2016) predates them and mis-parses the note-letters inside the brackets
    // as PHANTOM NOTES — an extra note that also shoves the following syllables off their own
    // notes. Removing the hints (Exsurge can't use them) keeps the real rhythmic marks (' ictus,
    // _ episema, . mora) intact. ~21% of our GregoBase antiphons carry these hints.
    g = g.replace(/<[^>]*>/g, "").replace(/\{[^}]*\}/g, "")
      .replace(/\[[^\]]*\]/g, "")
      .replace(/[\r\n]+/g, " ").replace(/\(\s*\)/g, "").replace(/\s+/g, " ").trim()
      // Some GregoBase scores carry the rubric "Ant." as a lyric word right after the clef;
      // drop it so it isn't sung as a drop-cap "A" + "nt." ahead of the real incipit.
      .replace(/(\([cf][0-9]\)\s*)Ant\.?\s*/i, "$1");
    // Forced line breaks (z, Z, z0) and a custos after the final bar leave an empty
    // trailing staff in Exsurge's own layout; let it break lines itself.
    g = g.replace(/\(\s*[zZ][0-9+-]?\s*\)/g, "").replace(/\(::[a-m][+]?\)/g, "(::)").replace(/\(::\s+\)/g, "(::)");
    g = sanitizeNeumes(g);
    // Sanitising can empty a neume group; "()" is the one construct that freezes Exsurge
    // outright, so sweep again after.
    g = g.replace(/\(\s*\)/g, "").replace(/\s+/g, " ").trim();
    return normalizeGabcCase(g);
  }
  // Exsurge 0.0.0 cannot parse a few GABC constructs and throws while loading the score,
  // which loses the melody entirely (the antiphon falls back to plain text). Audited against
  // our whole chant corpus: the oriscus modifier, the accidentals (flat/natural/sharp) and
  // the cavum are the offenders. Drop just those marks and keep the notes, so the melody
  // still draws — an oriscus renders as its plain note, and an accidental's note reverts to
  // the natural degree. Everything Exsurge does understand (' ictus, _ episema, . mora,
  // ~ liquescent, v virga, w quilisma, s stropha) is left untouched.
  function sanitizeNeumes(g) {
    return String(g).replace(/\(([^)]*)\)/g, function (_, inner) {
      inner = inner
        .replace(/\|.*$/, "")                 // NABC (St Gall neumes after "|") — not implemented
        .replace(/([a-mA-M])o/g, "$1")        // oriscus  -> plain note
        .replace(/[a-mA-M][xy#]/g, "")        // flat / natural / sharp -> drop the accidental
        .replace(/([a-mA-M])r/g, "$1");       // cavum    -> plain note
      return "(" + inner + ")";
    });
  }
  /* ---------- intonation player (Web Audio, no external service) ----------
     Plays the opening of a chant from its GABC: a psalm tone's first hemistich, or an
     antiphon / hymn / responsory incipit up to the asterisk or the first half/full bar.
     Pitches come from the GABC letters relative to the clef; the whole phrase is then
     moved by octaves into a comfortable middle range (chant pitch is relative). */
  var AUDIO = null, PLAYING = null;
  function gabcPhrase(gabc) {
    var g = String(gabc), h = g.indexOf("%%"); if (h >= 0) g = g.slice(h + 2);
    g = g.replace(/<[^>]*>/g, "").replace(/\{[^}]*\}/g, "").replace(/\[[^\]]*\]/g, "").replace(/\|[^)]*/g, "");
    var doIdx = 9, out = [], re = /([^()]*)\(([^)]*)\)/g, m, flats = {};
    var SC = [0, 2, 4, 5, 7, 9, 11];
    while ((m = re.exec(g))) {
      var txt = m[1], nn = m[2].trim();
      var cl = nn.match(/^([cf])b?([1-4])$/);
      if (cl) { var line = [3, 5, 7, 9][+cl[2] - 1]; doIdx = cl[1] === "c" ? line : line - 3; continue; }
      if (out.length && /\*/.test(txt)) break;                       // antiphon incipit ends at *
      if (!/[a-mA-M]/.test(nn)) {                                     // a bar or custos, no note
        if (/[;:]/.test(nn)) { if (out.length >= 3) break; flats = {}; } // half/full bar ends it
        continue;
      }
      var notes = [];
      for (var i = 0; i < nn.length; i++) {
        var c = nn[i], L = c.toLowerCase();
        if (L < "a" || L > "m") continue;
        var nx = nn[i + 1];
        if (nx === "x") { flats[L] = true; i++; continue; }           // flat sign, not a note
        if (nx === "y" || nx === "#") { delete flats[L]; i++; continue; }
        var deg = L.charCodeAt(0) - 97 - doIdx, oct = Math.floor(deg / 7), k = ((deg % 7) + 7) % 7;
        var midi = 60 + SC[k] + 12 * oct - (flats[L] ? 1 : 0), dur = 1;
        for (var j = i + 1; j < nn.length && /[._'~vVwso<>0-9]/.test(nn[j]); j++) { if (nn[j] === ".") dur = 2; if (nn[j] === "_") dur = 1.5; }
        notes.push({ m: midi, d: dur });
      }
      if (!notes.length) continue;
      var each = notes.length > 1 ? 0.72 : 1;                        // notes of a neume move faster
      notes.forEach(function (n) { out.push({ m: n.m, d: n.d * each }); });
    }
    if (!out.length) return out;
    out[out.length - 1].d = Math.max(out[out.length - 1].d, 2);
    var avg = out.reduce(function (a, n) { return a + n.m; }, 0) / out.length, sh = 0;
    while (avg + sh > 66) sh -= 12;
    while (avg + sh < 54) sh += 12;
    out.forEach(function (n) { n.m += sh; });
    return out;
  }
  function stopChantAudio() {
    if (!PLAYING) return;
    try { PLAYING.gain.gain.cancelScheduledValues(0); PLAYING.gain.gain.setTargetAtTime(0, AUDIO.currentTime, 0.03); } catch (e) {}
    var p = PLAYING; PLAYING = null;
    setTimeout(function () { try { p.gain.disconnect(); } catch (e) {} }, 200);
    if (p.btn) { p.btn.classList.remove("is-playing"); p.btn.innerHTML = playLabel(PLAY_ICON, p.btn); p.btn.setAttribute("aria-pressed", "false"); }
    clearTimeout(p.timer);
  }
  function playGabc(gabc, btn) {
    var notes = gabcPhrase(gabc);
    if (!notes.length) return 0;
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return 0;
    if (!AUDIO) AUDIO = new AC();
    if (AUDIO.state === "suspended" && AUDIO.resume) AUDIO.resume();
    stopChantAudio();
    var beat = 0.42, t = AUDIO.currentTime + 0.06;
    var master = AUDIO.createGain(); master.gain.value = 0.22;
    var lp = AUDIO.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1800;
    lp.connect(master); master.connect(AUDIO.destination);
    notes.forEach(function (n) {
      var f = 440 * Math.pow(2, (n.m - 69) / 12), d = n.d * beat;
      [["triangle", 1], ["sine", 0.5], ["sine", 0.12]].forEach(function (v, vi) {
        var o = AUDIO.createOscillator(), g = AUDIO.createGain();
        o.type = v[0]; o.frequency.value = f * (vi === 2 ? 2 : 1);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v[1], t + 0.04);
        g.gain.setValueAtTime(v[1], t + Math.max(0.05, d - 0.06));
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.02);
        o.connect(g); g.connect(lp); o.start(t); o.stop(t + d + 0.05);
      });
      t += d;
    });
    PLAYING = { gain: master, btn: btn };
    if (btn) { btn.classList.add("is-playing"); btn.innerHTML = playLabel(STOP_ICON, btn); btn.setAttribute("aria-pressed", "true"); }
    var mine = PLAYING;
    mine.timer = setTimeout(function () { if (PLAYING === mine) stopChantAudio(); }, (t - AUDIO.currentTime) * 1000 + 150);
    return notes.length;
  }
  var PLAY_ICON = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';
  var STOP_ICON = '<svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><rect x="3.5" y="3.5" width="9" height="9" fill="currentColor"/></svg>';
  // A small ▶ button that plays the intonation of `getGabc()` (built only when pressed).
  // The day's liturgical colour tints the page's headings, drop caps and accents
  // (CSS: body.lit-<colour>); the staves and rubrics stay red.
  function setLitColor(c) {
    var b = document.body; if (!b) return;
    b.className = b.className.replace(/\blit-[a-z]+\b/g, "").trim();
    if (c) b.classList.add("lit-" + c);
  }
  // ▶ plus a short visible word, so the button reads as "intone" and not as decoration.
  function playLabel(icon, b) {
    var on = b && b.classList.contains("is-playing");
    return icon + '<span class="off-play__lab">' + T(on ? "Stop" : "Intone") + "</span>";
  }
  function playButton(getGabc, label) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "off-play";
    b.innerHTML = playLabel(PLAY_ICON, b);
    var lab = T(label || "Play intonation");
    b.title = lab; b.setAttribute("aria-label", lab); b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function (ev) {
      ev.preventDefault(); ev.stopPropagation();
      if (PLAYING && PLAYING.btn === b) { stopChantAudio(); return; }
      var g = null; try { g = getGabc(); } catch (e) {}
      if (g) playGabc(g, b);
    });
    return b;
  }
  // GABC for a psalm/canticle intonation: verse 1's first hemistich in the given tone.
  function toneIntonationGabc(verse, mode) {
    var tone = tone2ForMode(mode);
    return "(" + tone.clef + ") " + verseGABC2(verse, tone, true);
  }
  var NO_ALL = false;   // set per Hour: Septuagesima–Holy Saturday drop the Alleluia from antiphons
  function antLine(text) {
    if (NO_ALL) text = dropAlleluia(text);
    if (text) text = String(text).replace(/\s\*\s/g, " ");   // stray chant asterisks from the sources
    if (text) text = String(text).replace(/\s*\((Allel[uú][ij]a[^)]*)\)/g, function (m, x) { return PASCHAL_NOW ? " " + x : ""; });
    text = paschalAnt(text);
    var c0 = CHANT_IDX ? chantFor(text) : null;
    var pb = (c0 && c0.gabc) ? playButton(function () { return c0.gabc; }, "Play the antiphon's intonation") : null;
    // In sung mode, if we have the antiphon's own Gregorian melody (GregoBase), draw it.
    if (SUNG && CHANT_IDX) {
      var c = c0;
      if (c && c.gabc) {
        var wrap = el("div", "off-ant");
        var lab = el("span", "off-ant-label", "Ant.");
        if (pb) lab.appendChild(pb);
        wrap.appendChild(lab);
        var cont = el("div", "off-exsurge off-ant-chant");
        cont.innerHTML = '<span class="muted">…</span>';
        wrap.appendChild(cont);
        renderExsurge(cont, prepAntGabc(c.gabc), CHANT_W);
        return wrap;
      }
    }
    var pa = el("p", "off-ant", '<span class="off-ant-label">Ant.</span> ' + text);
    if (pb) pa.firstChild.appendChild(pb);
    return pa;
  }
  // The psalm tone for a psalm/canticle governed by an antiphon = that antiphon's mode.
  function modeOf(antText) { var c = antText && chantFor(antText); return c ? c.mode : undefined; }
  // The exact ending (differentia), parsed from the antiphon's own EUOUAE, when available.
  function diffOf(antText) { var c = antText && chantFor(antText); return c && c.diff && c.diff.length ? c.diff : null; }
  function toneWith(mode, diff) {
    var T = toneForMode(mode);
    return diff ? { intonation: T.intonation, tenor: T.tenor, tenor2: T.tenor2, mediant: T.mediant, termination: diff } : T;
  }
  // The doxology, pointed as two verses, with the seasonal Alleluia appended.
  function gloriaBlock(li) {
    var wrap = el("div", "off-verses off-verses--pointed");
    var gv = GLORIA2.slice();
    gv[gv.length - 1] += " " + alleluiaTag(li);
    gv.forEach(function (g) { wrap.appendChild(el("p", "off-pverse off-gloria", pointedHtml(g))); });
    return wrap;
  }
  // Wrap the first letter of a text as a decorative initial (drop cap).
  function dropCap(s) {
    var m = String(s).match(/^(\s*)([A-Za-zÆŒÁÉÍÓÚÝ])([\s\S]*)$/);
    return m ? m[1] + '<span class="off-dropcap">' + m[2] + "</span>" + m[3] : String(s);
  }
  // Hymn: in sung mode render its GregoBase melody (chant) if we have it; else the text.
  function normIncipitHy(h) {
    return String(h).split("<br>")[0].replace(/<[^>]+>/g, " ").toLowerCase()
      .replace(/æ/g, "ae").replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function hymnChant(h) {
    var k = normIncipitHy(h);
    if (HYMNC[k] && HYMNC[k].g) return HYMNC[k];
    var best = null;
    for (var kk in HYMNC) { if (kk.length > 6 && k.indexOf(kk + " ") === 0 && (!best || kk.length > best.length)) best = kk; }
    return best ? HYMNC[best] : null;
  }
  // Count stanzas a hymn's GABC covers (stanza markers "2." "3." … before a note/word).
  function chantStanzaCount(g) {
    var m = String(g).match(/[\s)]\d{1,2}\.[\s(]/g);
    return (m ? m.length : 0) + 1;
  }
  function hymnBlock(h) {
    var hc = hymnChant(h);
    var hb = (hc && hc.g) ? playButton(function () { return hc.g; }, "Play the hymn's first line") : null;
    var c = SUNG ? hc : null;
    if (c && c.g) {
      // GregoBase usually gives only the first stanza's melody; sing that, then show
      // the remaining stanzas as text (they are sung to the same melody).
      var wrap = el("div", "off-hymn-wrap");
      if (hb) { var hr = el("div", "off-play-row"); hr.appendChild(hb); wrap.appendChild(hr); }
      var cont = el("div", "off-exsurge off-hymn-chant");
      cont.innerHTML = '<span class="muted">…</span>';
      wrap.appendChild(cont);
      renderExsurge(cont, prepAntGabc(c.g), CHANT_W);
      var stanzas = String(h).split(/<br>\s*<br>/);
      var rest = stanzas.slice(chantStanzaCount(c.g)).filter(function (s) { return s.replace(/<[^>]*>/g, "").trim(); });
      if (rest.length) wrap.appendChild(block(null, '<div class="off-hymn off-hymn-rest">' + rest.join("<br><br>") + "</div>"));
      return wrap;
    }
    var hblk = block(null, '<div class="off-hymn">' + dropCap(h) + "</div>");
    if (hb) { var hr2 = el("div", "off-play-row"); hr2.appendChild(hb); hblk.insertBefore(hr2, hblk.firstChild); }
    return hblk;
  }
  // Brief responsory: in sung mode render its GregoBase melody (chant) if we have it.
  function normIncipitResp(t) {
    return String(t).split("<br>")[0].replace(/<[^>]+>/g, " ").replace(/R\.?\s*br\.?/gi, " ")
      .replace(/^\s*[RVrv]\.\s*/, " ").replace(/\*.*$/, " ").toLowerCase()
      .replace(/æ/g, "ae").replace(/œ/g, "oe").normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  }
  function respChant(t) {
    var k = normIncipitResp(t), best = null;
    for (var kk in RESPC) { if (kk.length > 6 && (k === kk || k.indexOf(kk + " ") === 0) && (!best || kk.length > best.length)) best = kk; }
    return best ? RESPC[best] : null;
  }
  function respBlock(t) {
    var rc = respChant(t);
    var rb = (rc && rc.g) ? playButton(function () { return rc.g; }, "Play the responsory's intonation") : null;
    var c = SUNG ? rc : null;
    if (c && c.g) {
      var cont = el("div", "off-exsurge off-resp-chant");
      cont.innerHTML = '<span class="muted">…</span>';
      renderExsurge(cont, prepAntGabc(c.g), CHANT_W);
      if (!rb) return cont;
      var rw = el("div", "off-resp-wrap"), rr = el("div", "off-play-row");
      rr.appendChild(rb); rw.appendChild(rr); rw.appendChild(cont);
      return rw;
    }
    var rblk = block(null, rubricate(t));
    if (rb) { var rr2 = el("div", "off-play-row"); rr2.appendChild(rb); rblk.insertBefore(rr2, rblk.firstChild); }
    return rblk;
  }
  // Ferial versicle tone (Tonus versiculorum, Liber Usualis p. 263): the line is sung on
  // the reciting note; the LAST accent drops a step, the closing syllable returns. This is
  // exactly the ferial "Deus in adjutórium" shape — e.g. inténde → tén(g)de(h). c3 clef.
  function versicleLineGABC(text) {
    var syls = toneSyls(String(text).replace(/[✠]/g, ""));
    var n = syls.length; if (!n) return "";
    var la = -1; for (var i = n - 1; i >= 0; i--) if (syls[i].acc) { la = i; break; }
    var out = "";
    for (i = 0; i < n; i++) {
      var note = (i === la) ? "g" : "h";
      if (i === n - 1) note += ".";           // mora vocis on the final syllable
      out += (i > 0 && syls[i].ws ? " " : "") + syls[i].t.replace(/[()]/g, "") + "(" + note + ")";
    }
    return "(c3) " + out + " (::)";
  }
  // A versicle/response block: in sung mode each line is set to the ferial versicle tone
  // (its ℣/℟ — and any ✠ — kept beside the staff); in said mode, the rubricated text.
  function versicleBlock(text) {
    var v1m = String(text).replace(/<br\s*\/?>/gi, "\n").match(/(?:^|\n|\s)V\.\s*([^\n]*?)(?=\s+R\.\s|\n|$)/);
    var vb = v1m && v1m[1] ? playButton(function () { return versicleLineGABC(v1m[1]); }, "Play the versicle") : null;
    if (!SUNG) {
      var sb = block(null, rubricate(text));
      if (vb) { var sr = el("div", "off-play-row"); sr.appendChild(vb); sb.insertBefore(sr, sb.firstChild); }
      return sb;
    }
    var lines = String(text).replace(/<br\s*\/?>/gi, "\n").replace(/\s+(?=[VR]\.\s)/g, "\n")
      .split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean);
    var wrap = el("div", "off-versicle");
    if (vb) { var vr = el("div", "off-play-row"); vr.appendChild(vb); wrap.appendChild(vr); }
    lines.forEach(function (ln) {
      var m = ln.match(/^([VR])\.\s*(.*)$/);
      var marker = m ? (m[1] === "V" ? "℣" : "℟") : null;
      var bodyRaw = m ? m[2] : ln;
      var cross = /✠/.test(bodyRaw) ? '<span class="off-cross" aria-hidden="true">✠</span> ' : "";
      var row = el("div", "off-vers-row");
      row.appendChild(el("span", "off-vers-marker", (marker ? '<span class="rub-vr">' + marker + "</span> " : "") + cross));
      var cont = el("div", "off-exsurge off-vers-chant");
      cont.innerHTML = '<span class="muted">…</span>';
      row.appendChild(cont);
      renderExsurge(cont, versicleLineGABC(bodyRaw), CHANT_W, true);
      wrap.appendChild(row);
    });
    return wrap;
  }
  // Prayers said silently: a "secreto" marker plus the text in a quiet style.
  function secretoBlock(html) {
    var b = el("div", "off-block off-secreto");
    b.appendChild(el("p", "off-secreto-label", "dicitur secreto · said silently"));
    b.appendChild(el("div", "off-text", html));
    return b;
  }

  // --- Gregorian notation via Exsurge (GABC -> SVG). Fails silently to text. ---
  function renderChant(gabc, container, width) {
    try {
      if (typeof exsurge === "undefined" || !exsurge.Gabc) return false;
      var ctxt = new exsurge.ChantContext();
      var mappings = exsurge.Gabc.createMappingsFromSource(ctxt, gabc);
      var score = new exsurge.ChantScore(ctxt, mappings, false);
      score.performLayoutAsync(ctxt, function () {
        try {
          score.layoutChantLines(ctxt, width || 520, function () {
            try { container.innerHTML = score.createSvg(ctxt); }
            catch (e) { var p = container.parentNode; if (p) p.parentNode && p.parentNode.removeChild(p); }
          });
        } catch (e) {}
      });
      return true;
    } catch (e) { return false; }
  }
  function chantBlock(gabc, label) {
    var c = el("div", "off-chant");
    if (!renderChant(gabc, c, 520)) return null;
    var b = el("div", "off-block");
    if (label) b.appendChild(el("p", "off-label", label));
    b.appendChild(c);
    return b;
  }
  // Provisional psalm-tone example (Tone VIII, ending G) shown as the traditional
  // E-u-o-u-a-e cadence. Real per-mode tones + antiphon melodies come next.
  var TONE_DEMO = "(c4) E(h) u(h) o(h) u(g) a(h) e.(g) (::)";

  function pointMarks(v) {
    // style the mediant (*) and flex (‡) marks in pointed text
    return esc(v).replace(/\s\*/g, ' <span class="off-med">*</span>')
                 .replace(/‡/g, '<span class="off-med">‡</span>');
  }
  // Escape a hemistich, bold its cadence accent, and style any flex (‡) inline.
  // The cadence accent — the last marked accent of the hemistich, the syllable on
  // which the psalm tone's accented cadence note falls — is set in bold so the text
  // is singable at a glance (the pointing convention used by printed antiphonaries
  // and by Breviarium Gregorianum). Only that one syllable is bolded; preparatory
  // syllables are left plain, which keeps the rule exact rather than tone-guessing.
  var ACCENT_CH = "áéíóúýǽÁÉÍÓÚÝǼ";
  var WORD_RE = /[A-Za-zÀ-ÿœŒǽǼ'’]+/g;
  function lastAccentIndex(s) {
    for (var i = s.length - 1; i >= 0; i--) { if (ACCENT_CH.indexOf(s.charAt(i)) >= 0) return i; }
    return -1;
  }
  function boldCadence(s) {
    var words = [], m;
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(s))) words.push({ t: m[0], a: m.index });
    if (!words.length) return esc(s);
    // The cadence accent is the hemistich's final tonic accent: scan words from the end
    // and take the last that is either marked-accented or polysyllabic (unstressed
    // monosyllables — me, nos, est, in — are skipped, being preparatory to the cadence).
    var target = null;
    for (var i = words.length - 1; i >= 0; i--) {
      var sy = syllabify(words[i].t), marked = lastAccentIndex(words[i].t) >= 0;
      if (marked || sy.length >= 2) { target = { w: words[i], sylls: sy, marked: marked }; break; }
    }
    if (!target) { var lw = words[words.length - 1]; target = { w: lw, sylls: syllabify(lw.t), marked: false }; }
    var w = target.w, sylls = target.sylls, si;
    if (target.marked) {
      // The syllable carrying the marked accent.
      var accRel = lastAccentIndex(w.t), pos0 = 0; si = sylls.length - 1;
      for (var k = 0; k < sylls.length; k++) { var l = sylls[k].length; if (accRel >= pos0 && accRel < pos0 + l) { si = k; break; } pos0 += l; }
    } else {
      // Unmarked word: default to penultimate stress (the regular Latin case).
      si = sylls.length >= 2 ? sylls.length - 2 : 0;
    }
    var pos = 0; for (var j = 0; j < si; j++) pos += sylls[j].length;
    var sa = w.a + pos, sb = sa + sylls[si].length - 1;
    return esc(s.slice(0, sa)) + '<strong class="off-accent">' + esc(s.slice(sa, sb + 1)) +
           "</strong>" + esc(s.slice(sb + 1));
  }
  function pointFlex(s) { return boldCadence(String(s)).replace(/\s*‡/g, '&nbsp;<span class="off-med">‡</span>'); }
  // Render a pointed verse as hemistichs: split at the mediant (*), the first half
  // ending with the gold asterisk (glued on with a non-breaking space so it never
  // wraps alone), the later half on its own indented line.
  function pointedHtml(v) {
    var parts = String(v).split(/\s*\*\s*/);
    if (parts.length < 2) return '<span class="off-stich">' + pointFlex(parts[0] || "") + "</span>";
    var out = '<span class="off-stich">' + pointFlex(parts[0]) + '&nbsp;<span class="off-med">*</span></span>';
    for (var i = 1; i < parts.length; i++) {
      out += '<span class="off-stich off-stich2">' + pointFlex(parts[i]) + "</span>";
    }
    return out;
  }
  // The doxology is two verses, each pointed at its own mediant.
  var GLORIA2 = [
    "Glória Patri, et Fílio, * et Spirítui Sancto.",
    "Sicut erat in princípio, et nunc, et semper, * et in sæcula sæculórum. Amen."
  ];
  // Office of the Dead: Requiem æternam takes the place of the Gloria Patri.
  var GLORIA2_STD = GLORIA2.slice();
  var REQUIEM2 = ["Réquiem ætérnam * dona eis, Dómine.", "Et lux perpétua * lúceat eis."];
  var DEFUNCT = false;
  function isDefunct(li) { return !!(li && li.feastKey === "11-02" && !li.firstVespers); }

  /* ---------- psalm-tone engine (said ⇄ sung) ---------- */
  // Sets a pointed verse to a Gregorian psalm tone as GABC, which Exsurge renders
  // to notation. The accents already in the text place the recitation; the tone's
  // cadence formulas fall on the closing syllables. Tones are provisional (a clean
  // Tone VIII shape) — accent-exact cadences and all eight tones come next.
  // Vowels include the accented ligature ǽ and the diaeresis ë (Israël, poëta): leaving ǽ
  // out made "sǽculum" split as "sǽcu-lum" — the accented syllable swallowed the next one.
  var VOWELS = "aeiouyáéíóúýæœǽëïü";
  function isVowelCh(c) { return !!c && VOWELS.indexOf(c.toLowerCase()) >= 0; }
  function isAccentCh(c) { return !!c && "áéíóúýǽ".indexOf(c.toLowerCase()) >= 0; }
  // Monosyllables whose vowels look like two nuclei (diphthongs ui / eu).
  var MONO_SYL = { cui: 1, huic: 1, hui: 1, seu: 1, neu: 1, heu: 1, ceu: 1, cuius: 0 };
  function syllabify(word) {
    var w = word;
    if (w.length < 2) return [w];
    var bare = w.toLowerCase().replace(/[^a-záéíóúýæœǽëïü]/g, "");
    if (MONO_SYL[bare] === 1) return [w];
    var nuclei = [];
    for (var i = 0; i < w.length; i++) {
      if (isVowelCh(w[i])) {
        var lc = w[i].toLowerCase(), pl = i > 0 ? w[i - 1].toLowerCase() : "";
        // 'u' after 'q' belongs to the consonant (qu-) and is never its own syllable
        // ("qui", "quam", "quæ") — otherwise it splits as "qu-i". Likewise the u of
        // "ngu" before a vowel ("sanguis", "lingua", "unguéntum").
        if (lc === "u" && pl === "q") continue;
        if (lc === "u" && pl === "g" && i > 1 && w[i - 2].toLowerCase() === "n" && isVowelCh(w[i + 1])) continue;
        // Consonantal i/j (semivowel): word-initial before a vowel ("Iesus", "Ierúsalem")
        // or between two vowels ("eius", "maior", "allelúia") — carries no syllable of its
        // own, so it must not be counted as a nucleus (was splitting "e-i-us", "I-e-rú-sa-lem").
        if (/[ij]/i.test(w[i]) && !isAccentCh(w[i])) {
          var pv = i > 0 ? w[i - 1] : "", nx = i + 1 < w.length ? w[i + 1] : "";
          if ((i === 0 && isVowelCh(nx)) || (isVowelCh(pv) && isVowelCh(nx))) continue;
        }
        var start = i, pair = w.substr(i, 2).toLowerCase();
        // Diphthongs: ae/oe (unaccented spelling) and au — including an accented first
        // element, "láudate", "cláusit", "áures" (was "lá-u-da-te").
        if (["ae", "oe", "au", "áu"].indexOf(pair) >= 0 && (pair === "áu" || !isAccentCh(w[i]))) i++;
        nuclei.push([start, i]);
      }
    }
    if (nuclei.length <= 1) return [w];
    var cuts = [];
    for (var n = 0; n < nuclei.length - 1; n++) {
      var endV = nuclei[n][1], nextV = nuclei[n + 1][0];
      var cons = w.substring(endV + 1, nextV), cut;
      var cl = cons.toLowerCase();
      if (cons.length === 0) cut = nextV;
      // qu / (n)gu before a vowel act as one consonant: "a-qua", "san-guis", "lin-gua".
      else if (/[qg]u$/.test(cl)) cut = nextV - 2;
      else if (cons.length === 1) cut = nextV - 1;
      else {
        var l2 = cons.slice(-2).toLowerCase();
        cut = (/^[bcdgpt][lr]$/.test(l2) || ["ph", "ch", "th", "gn"].indexOf(l2) >= 0) ? nextV - 2 : nextV - 1;
      }
      cuts.push(cut);
    }
    var parts = [], prev = 0;
    cuts.forEach(function (ci) { parts.push(w.substring(prev, ci)); prev = ci; });
    parts.push(w.substring(prev));
    return parts.filter(function (s) { return s.length; });
  }
  // The eight Gregorian psalm tones (+ tonus peregrinus), c4 clef, do = "h".
  // The reciting note (tenor) is the mode's; a representative intonation/mediant/
  // termination is used. The tone is chosen from the antiphon's mode (GregoBase data).
  var PTONES = {
    1: { intonation: ["e", "f"], tenor: "f", mediant: ["g", "f"], termination: ["f", "e", "d"] },
    2: { intonation: ["c", "d"], tenor: "d", mediant: ["e", "d"], termination: ["d", "c", "b"] },
    3: { intonation: ["g", "h"], tenor: "h", mediant: ["i", "h"], termination: ["h", "g", "h"] },
    4: { intonation: ["e", "f"], tenor: "f", mediant: ["f", "e"], termination: ["e", "d", "e"] },
    5: { intonation: ["f", "h"], tenor: "h", mediant: ["i", "h"], termination: ["h", "g", "f"] },
    6: { intonation: ["d", "f"], tenor: "f", mediant: ["g", "f"], termination: ["f", "e", "d"] },
    7: { intonation: ["h", "i"], tenor: "i", mediant: ["j", "i"], termination: ["i", "h", "g"] },
    8: { intonation: ["g", "h"], tenor: "h", mediant: ["g", "h"], termination: ["h", "g", "g"] },
    peregrinus: { intonation: ["e", "f"], tenor: "f", tenor2: "e", mediant: ["g", "f"], termination: ["e", "d", "c"] }
  };
  function toneForMode(m) { return PTONES[m] || PTONES[8]; }
  var ROMAN8 = { 1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI", 7: "VII", 8: "VIII", peregrinus: "Per." };
  function romanTone(m) { return ROMAN8[m] || "VIII"; }

  /* ---------- authentic psalm tones (Liber Usualis, via the jgabc tone data) ----------
     Each tone gives its clef, intonation (initium, sung only on the first verse of a
     psalm), reciting note (tenor), and the mediant + termination cadences. A cadence is
     an accent-anchored template: `prep` notes fall on the fixed syllables just before the
     first cadential accent; each `acc` group places its note(s) on an accented syllable,
     with `post` notes on the syllables that follow it (the tenor recites elastically over
     any extra syllables). Ported from Benjamin Bloomfield's jgabc Psalm Tone Tool
     (github.com/bbloomf/jgabc), whose tones follow the Antiphonale/Liber Usualis. Complex
     ornamental neumes (ixi, gvFED) are simplified to plain steps so Exsurge renders them. */
  var PT2 = {
    1: { clef: "c4", inton: ["f", "gh"], tenor: "h", flex: "g",
         med:  { prep: [],        acc: [ { n: ["i"], post: [] }, { n: ["g"], post: ["h"] } ] },
         term: { prep: ["g", "f"], acc: [ { n: ["gh"], post: ["gfed"] } ] } },
    2: { clef: "f3", inton: ["e", "f"], tenor: "h", flex: "g",
         med:  { prep: [],        acc: [ { n: ["i"], post: ["h"] } ] },
         term: { prep: ["g"],     acc: [ { n: ["e"], post: ["f"] } ] } },
    3: { clef: "c4", inton: ["g", "hj"], tenor: "j", flex: "i",
         med:  { prep: [],        acc: [ { n: ["k"], post: [] }, { n: ["ih"], post: ["j"] } ] },
         term: { prep: ["h"],     acc: [ { n: ["j"], post: ["i"] } ] } },
    4: { clef: "c4", inton: ["h", "gh"], tenor: "h", flex: "g",
         med:  { prep: ["g", "h"], acc: [ { n: ["i"], post: ["h"] } ] },
         term: { prep: [],        acc: [ { n: ["h"], post: ["g"] } ] } },
    5: { clef: "c3", inton: ["d", "f"], tenor: "h", flex: "g",
         med:  { prep: [],        acc: [ { n: ["i"], post: ["h"] } ] },
         term: { prep: [],        acc: [ { n: ["i"], post: [] }, { n: ["h"], post: ["f"] } ] } },
    6: { clef: "c4", inton: ["f", "gh"], tenor: "h", flex: "g",
         med:  { prep: [],        acc: [ { n: ["i"], post: [] }, { n: ["g"], post: ["h"] } ] },
         term: { prep: ["f", "gh"], acc: [ { n: ["g"], post: ["f"] } ] } },
    7: { clef: "c3", inton: ["hg", "hi"], tenor: "i", flex: "h",
         med:  { prep: [],        acc: [ { n: ["k"], post: [] }, { n: ["i"], post: ["j"] } ] },
         term: { prep: [],        acc: [ { n: ["j"], post: [] }, { n: ["h"], post: ["gf"] } ] } },
    8: { clef: "c4", inton: ["g", "h"], tenor: "j", flex: "i",
         med:  { prep: [],        acc: [ { n: ["k"], post: ["j"] } ] },
         term: { prep: ["i", "j"], acc: [ { n: ["h"], post: ["g"] } ] } }
  };
  function tone2ForMode(m) { return PT2[m] || PT2[8]; }
  var ACC_RE = /[áéíóúýǽÁÉÍÓÚÝǼ]/;
  // Split a hemistich into syllables, flagging the accented one and each word's first syllable.
  function toneSyls(text) {
    var words = String(text).replace(/[*‡†]/g, "").trim().split(/\s+/).filter(Boolean), out = [];
    words.forEach(function (w) {
      var sy = syllabify(w), ai = -1;
      for (var i = 0; i < sy.length; i++) { if (ACC_RE.test(sy[i])) { ai = i; break; } }
      if (ai < 0 && sy.length > 1) ai = sy.length - 2; // no marked accent: Latin penult default
      sy.forEach(function (s, i) { out.push({ t: s, acc: i === ai, ws: i === 0 }); });
    });
    return out;
  }
  // Build the GABC for one hemistich set to a cadence (mediant or termination).
  function hemiGABC2(text, cad, tone, useInton) {
    var syls = toneSyls(text), n = syls.length;
    if (!n) return "";
    var note = [], i, iStart = 0;
    for (i = 0; i < n; i++) note[i] = tone.tenor;
    if (useInton) for (i = 0; i < tone.inton.length && i < n; i++) { note[i] = tone.inton[i]; iStart = i + 1; }
    var accIdx = []; for (i = 0; i < n; i++) if (syls[i].acc) accIdx.push(i);
    var need = cad.acc.length, used = accIdx.slice(-need);
    if (need > 0 && used.length === need) {
      for (var g = 0; g < need; g++) {
        var si = used[g], end = (g < need - 1) ? used[g + 1] : n, post = cad.acc[g].post;
        note[si] = cad.acc[g].n.join("");
        var trail = []; for (var x = si + 1; x < end; x++) trail.push(x);
        if (post.length) {
          if (!trail.length) { note[si] += post.join(""); }
          else {
            var p = post.length - 1;
            for (var y = trail.length - 1; y >= 0 && p >= 0; y--) { note[trail[y]] = post[p]; p--; }
            if (p >= 0) note[trail[0]] = post.slice(0, p + 1).join("") + note[trail[0]];
          }
        }
      }
      var firstAcc = used[0];
      for (var q = 0; q < cad.prep.length; q++) {
        var idx = firstAcc - cad.prep.length + q;
        if (idx >= iStart && idx < n) note[idx] = cad.prep[q];
      }
    }
    var out = "";
    for (i = 0; i < n; i++) {
      var syl = syls[i].t.replace(/[()]/g, "");
      out += (i > 0 && syls[i].ws ? " " : "") + syl + "(" + note[i] + ")";
    }
    return out;
  }
  // One verse (two hemistichs) → GABC; mediant on the first, termination on the second.
  // The flex (‡): recite on the tenor, then drop to the tone's flex note on the syllables
  // after the last accent (on the final syllable itself for a monosyllable or oxytone).
  // It used to be ignored — the flex part was simply recited into the mediant.
  function flexGABC2(text, tone, useInton) {
    var syls = toneSyls(text), n = syls.length;
    if (!n) return "";
    var note = [], i, iStart = 0;
    for (i = 0; i < n; i++) note[i] = tone.tenor;
    if (useInton) for (i = 0; i < tone.inton.length && i < n; i++) { note[i] = tone.inton[i]; iStart = i + 1; }
    var last = -1; for (i = 0; i < n; i++) if (syls[i].acc) last = i;
    var from = (last >= 0 && last < n - 1) ? last + 1 : n - 1;
    for (i = Math.max(from, iStart); i < n; i++) note[i] = tone.flex || tone.tenor;
    var out = "";
    for (i = 0; i < n; i++) out += (i > 0 && syls[i].ws ? " " : "") + syls[i].t.replace(/[()]/g, "") + "(" + note[i] + ")";
    return out;
  }
  function verseGABC2(v, tone, useInton) {
    var h = String(v).split(/\s*\*\s*/);
    var fx = String(h[0]).split(/\s*[‡†]\s*/);
    if (fx.length > 1 && fx[0].trim() && fx.slice(1).join(" ").trim()) {
      var fl = flexGABC2(fx[0], tone, useInton);
      var med = hemiGABC2(fx.slice(1).join(" "), tone.med, tone, false);
      return fl + " (,) " + med + " *(;) " + hemiGABC2(h.slice(1).join(" ") || "eúouae", tone.term, tone, false);
    }
    var first = hemiGABC2(h[0], tone.med, tone, useInton);
    var second = hemiGABC2(h.slice(1).join(" ") || "eúouae", tone.term, tone, false);
    return first + " *(;) " + second;
  }
  // Whole psalm/canticle → a single GABC score in the tone's own clef.
  function gabcForPsalm2(verses, mode, repeatInton) {
    var tone = tone2ForMode(mode);
    var body = A(verses).map(function (v, i) {
      return verseGABC2(v, tone, repeatInton || i === 0) + (i < verses.length - 1 ? " (:) " : " (::)");
    }).join(" ");
    return "(" + tone.clef + ") " + body;
  }
  // Normalise antiphon text the same way the GregoBase index keys were built.
  function normAnt(s) {
    return String(s).replace(/<[^>]+>/g, "").toLowerCase().normalize("NFD")
      .replace(/[̀-ͯ]/g, "").replace(/[^a-z ]/g, " ").replace(/\s+/g, " ").trim();
  }
  // Longest-prefix match of an antiphon against the GregoBase chant index → {mode, gabc}.
  function chantFor(text) {
    if (!CHANT_IDX) return null;
    var w = normAnt(text).split(" ");
    for (var n = Math.min(w.length, 9); n >= 2; n--) {
      var k = w.slice(0, n).join(" ");
      if (CHANT_IDX[k]) return CHANT_IDX[k];
    }
    return null;
  }
  // Build GABC (Gregorio/Exsurge notation) for a pointed hemistich: the intonation
  // and cadence syllables carry the tone's notes; the middle recites on the tenor.
  function gabcHemi(text, opts, T) {
    T = T || PTONES[8];
    var tenor = opts.tenor2 && T.tenor2 ? T.tenor2 : T.tenor;
    var words = String(text).replace(/[*‡]/g, "").trim().split(/\s+/).filter(Boolean), syls = [];
    words.forEach(function (w) { syllabify(w).forEach(function (s, si) { syls.push({ t: s, ws: si === 0 }); }); });
    var N = syls.length; if (!N) return "";
    var inC = opts.intone ? Math.min(T.intonation.length, N) : 0;
    var caC = Math.min((opts.final ? T.termination : T.mediant).length, N - inC);
    var reEnd = N - caC;
    var cad = opts.final ? T.termination : T.mediant;
    // Recitation words stay whole on a single reciting note (one note per word, no
    // per-syllable chopping); only the intonation and cadence are notated by syllable.
    var toks = [], i = 0;
    while (i < N) {
      if (i < inC) { toks.push({ t: syls[i].t, ws: syls[i].ws, n: T.intonation[i] }); i++; }
      else if (i >= reEnd) { toks.push({ t: syls[i].t, ws: syls[i].ws, n: cad[i - reEnd] }); i++; }
      else { var t = syls[i].t, ws = syls[i].ws, j = i + 1; while (j < reEnd && !syls[j].ws) { t += syls[j].t; j++; } toks.push({ t: t, ws: ws, n: tenor }); i = j; }
    }
    return toks.map(function (tk, k) { return (k > 0 && tk.ws ? " " : "") + tk.t.replace(/[()]/g, "") + "(" + tk.n + ")"; }).join("");
  }
  function gabcVerse(v, intone, T) {
    var h = String(v).split(/\s*\*\s*/);
    return gabcHemi(h[0], { intone: intone }, T) + " *(;) " + gabcHemi(h.slice(1).join(" "), { final: true, tenor2: true }, T);
  }
  function gabcForPsalm(verses, T) {
    T = T || PTONES[8];
    return "(c4) " + verses.map(function (v, i) { return gabcVerse(v, i === 0, T) + (i < verses.length - 1 ? " (:) " : " (::)"); }).join("");
  }
  // Render a pointed psalm/canticle as ONE continuous chant score: a single drop cap,
  // verses separated by bar lines, wrapping across as many staves as the width needs.
  // (Earlier we rendered a staff per verse — each got its own drop cap — because this
  // Exsurge build left every notation unlaid-out, which broke line wrapping AND lyric
  // baselines. With notations now laid out explicitly (see renderExsurge), layoutChantLines
  // wraps correctly, so the whole psalm is one score.)
  function renderPsalmChant(container, verses, mode, repeatInton) {
    container.innerHTML = "";
    var vv = A(verses).filter(function (v) { return String(v).trim(); });
    if (!vv.length) return;
    var line = el("div", "off-chant-verse");
    container.appendChild(line);
    renderExsurge(line, gabcForPsalm2(vv, mode, repeatInton), CHANT_W);
  }
  // Render GABC with Exsurge into a container (async; recolored for dark mode via CSS).
  function whenExsurge(cb) {
    if (window.exsurge && window.exsurge.Gabc) return cb();
    var n = 0, t = setInterval(function () { if (window.exsurge && window.exsurge.Gabc) { clearInterval(t); cb(); } else if (++n > 160) clearInterval(t); }, 60);
  }
  // Exsurge drops the hyphen between two syllables of a word whenever their lyrics happen
  // to touch at layout time; line justification then spreads the notes apart and leaves
  // "con fir má-ta" with gaps but no hyphens — the word reads as several. Always draw the
  // connector inside a word (Exsurge leaves room for it, so nothing overlaps).
  function patchExsurgeHyphens() {
    var L = window.exsurge && window.exsurge.Lyric;
    if (!L || !L.prototype || L.prototype.__alwaysHyphen) return;
    var orig = L.prototype.setNeedsConnector;
    L.prototype.setNeedsConnector = function (needs) {
      return orig.call(this, needs === true || (this.allowsConnector && this.allowsConnector()));
    };
    L.prototype.__alwaysHyphen = true;
  }
  function renderExsurge(container, gabc, width, noDropCap) {
    whenExsurge(function () {
      try {
        patchExsurgeHyphens();
        var ctxt = new exsurge.ChantContext();
        var score = exsurge.Gabc.loadChantScore(ctxt, gabc, !noDropCap);
        // NB: in this pinned Exsurge (0.0.0) build, performLayout / layoutChantLines do
        // NOT invoke their completion callbacks, and the finalisation those callbacks would
        // do (computing score.bounds) never runs — so createDrawable emits width/height="NaN"
        // and no viewBox. We run the layout synchronously, then derive real dimensions from
        // the drawn content's bounding box (measured in a temporary attached holder).
        score.performLayout(ctxt, function () {});
        // score.performLayout does NOT cascade layout to the individual notations in this
        // build, so every note's glyph visualizer is left unbuilt and its bounds stay NaN.
        // That NaN then poisons line height → lyricVerticalOffset → every syllable gets
        // translate(x, NaN) (text piles up, notes bunch to the right). Lay each notation out
        // explicitly first; then line justification and lyric baselines compute correctly.
        (score.notations || []).forEach(function (nt) {
          try { if (nt && nt.performLayout) nt.performLayout(ctxt); } catch (e) {}
        });
        score.layoutChantLines(ctxt, Math.max(280, width || 640), function () {});
        var svg = score.createDrawable(ctxt);
        var holder = document.createElement("div");
        // position:fixed + zero box so measuring never extends the scrollable area (a prior
        // left:-9999px holder could add horizontal overflow / nudge scroll on mobile).
        holder.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none";
        document.body.appendChild(holder);
        holder.innerHTML = svg;
        var el = holder.querySelector("svg");
        try {
          var b = el.getBBox(), pad = 2;
          var vx = Math.floor(b.x - pad), vy = Math.floor(b.y - pad);
          var vw = Math.ceil(b.width + pad * 2), vh = Math.ceil(b.height + pad * 2);
          if (isFinite(vw) && isFinite(vh) && vw > 0 && vh > 0) {
            el.setAttribute("viewBox", vx + " " + vy + " " + vw + " " + vh);
            el.setAttribute("width", vw);
            el.setAttribute("height", vh);
          }
        } catch (e) {}
        container.innerHTML = el ? el.outerHTML : svg;
        holder.parentNode && holder.parentNode.removeChild(holder);
      } catch (e) { container.innerHTML = '<p class="muted">' + T("(chant could not render)") + '</p>'; }
    });
  }

  // A psalm spec is either a number (the whole psalm) or a portion the way the Hours
  // actually pray them — "118(1-16)", "18(2-'7b')", "54(17-24)". Portions are sliced by
  // LITURGICAL VERSE LABEL, not by array index: most psalms split a verse into a/b lines
  // (Ps 18 runs 5, 6a, 6b, 7b, 8 …), so index arithmetic would silently mis-slice them.
  // psalter_labels.json carries one label per pointed verse, in the same order.
  function psalmSpec(spec) {
    var m = String(spec).match(/^\s*(\d+)\s*(?:\(\s*'?(\d+[a-z]?)'?\s*[-–]\s*'?(\d+[a-z]?)'?\s*\))?\s*$/i);
    if (!m) return { num: parseInt(spec, 10) || 0, from: "", to: "" };
    return { num: +m[1], from: m[2] || "", to: m[3] || "" };
  }
  // "7b" -> [7, "b"] so labels sort in liturgical order.
  function labelKey(l) {
    var m = String(l).match(/^(\d+)([a-z]?)$/i);
    return m ? [+m[1], (m[2] || "").toLowerCase()] : [parseInt(l, 10) || 0, ""];
  }
  function cmpKey(a, b) { return a[0] !== b[0] ? a[0] - b[0] : (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0); }
  // Indices of the verses of psalm `num` falling within the label range from…to (inclusive).
  // An endpoint given without a letter is open at that end of the verse: "2-7" takes 7a and 7b.
  function portionRange(num, from, to) {
    var labels = A(LABELS && LABELS[num]);
    var lo = labelKey(from), hi = labelKey(to);
    if (!hi[1]) hi = [hi[0], "\uffff"];
    if (!labels.length) return null;           // no label data — caller falls back
    var first = -1, last = -1;
    labels.forEach(function (l, i) {
      var k = labelKey(l);
      if (cmpKey(k, lo) >= 0 && cmpKey(k, hi) <= 0) { if (first < 0) first = i; last = i; }
    });
    return first < 0 ? null : { first: first, last: last };
  }
  function renderPsalm(spec, antiphonHtml, gloria, mode, diff) {
    var sp = psalmSpec(spec), num = sp.num;
    var pointed = A(PT[num]);              // accented, mediant-marked (verified) verses
    var isPointed = pointed.length > 0;
    var verses = isPointed ? pointed : A(PS[num]);  // fall back to plain text
    var vlabels = A(LABELS && LABELS[num]);
    if (sp.from) {
      var rg = isPointed ? portionRange(num, sp.from, sp.to) : null;
      if (rg) { verses = verses.slice(rg.first, rg.last + 1); vlabels = vlabels.slice(rg.first, rg.last + 1); }
      else {   // plain-text fallback: the plain psalter is versified 1:1 with the Vulgate
        var f = labelKey(sp.from)[0], t = labelKey(sp.to)[0];
        verses = verses.slice(f - 1, t); vlabels = [];
      }
    }
    // Displayed verse number: the real liturgical label when we have one.
    function vnum(i) { return vlabels.length ? vlabels[i] : (sp.from ? labelKey(sp.from)[0] + i : i + 1); }
    var wrap = el("div", "off-psalm");
    wrap.appendChild(el("p", "off-psalm__title", "Psalmus " + num +
      (sp.from ? ' <span class="off-pointed">' + sp.from + "–" + sp.to + '</span>' : '') +
      (isPointed ? ' <span class="off-pointed">' + T("pointed") + '</span>' : '') +
      ' <a class="off-psalm__link" href="' + (window.PSALTER_BASE || "/psalmi/") + num + '/">' + T("full") + ' &rsaquo;</a>'));
    if (isPointed && verses.length) {
      var v1 = verses[0];
      wrap.firstChild.appendChild(playButton(function () { return toneIntonationGabc(v1, mode); }, "Play the psalm-tone intonation"));
    }
    if (antiphonHtml) wrap.appendChild(antLine(antiphonHtml));
    if (!verses.length) { wrap.appendChild(el("p", "muted", T("(psalm text not loaded)"))); return wrap; }

    var glo = (gloria !== false) ? GLORIA2 : [];
    // Sung mode: render the psalm to Gregorian notation (Exsurge), dark-recolored.
    // Every verse is shown — either wholly set to the tone, or (NOTATION === "incipit")
    // with the first verse set and the remainder as pointed text beneath it, the way a
    // psalter prints the tone once and points the rest.
    if (SUNG && isPointed) {
      wrap.appendChild(el("p", "off-tone-label", "Tonus " + romanTone(mode)));
      var cont = el("div", "off-exsurge");
      cont.innerHTML = '<p class="muted">' + T("Setting the tone…") + '</p>';
      wrap.appendChild(cont);
      if (NOTATION === "incipit" && verses.length) {
        renderPsalmChant(cont, verses.slice(0, 1), mode);
        var rest = el("div", "off-verses off-verses--pointed off-chant-rest");
        verses.slice(1).forEach(function (v, i) {
          rest.appendChild(el("p", "off-pverse",
            '<span class="off-vn">' + vnum(i + 1) + "</span>" + pointedHtml(v)));
        });
        glo.forEach(function (g) {
          rest.appendChild(el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + pointedHtml(g)));
        });
        wrap.appendChild(rest);
      } else {
        renderPsalmChant(cont, verses.concat(glo), mode);
      }
      return wrap;
    }

    var body = el("div", "off-verses" + (isPointed ? " off-verses--pointed" : ""));
    verses.forEach(function (v, i) {
      if (isPointed) {
        body.appendChild(el("p", "off-pverse",
          '<span class="off-vn">' + vnum(i) + "</span>" + pointedHtml(v)));
      } else {
        body.appendChild(el("p", "psalm-verse",
          '<span class="v-num">' + vnum(i) + '</span><span class="v-text">' + esc(v) + "</span>"));
      }
    });
    glo.forEach(function (g) {
      body.appendChild(isPointed
        ? el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + pointedHtml(g))
        : el("p", "psalm-verse off-gloria", '<span class="v-num"></span><span class="v-text">' + esc(g) + "</span>"));
    });
    wrap.appendChild(body);
    return wrap;
  }

  // Render an OT canticle (ad-hoc pointed verse array) in said or sung mode.
  function renderCanticle(name, ref, verses, noGloria, mode, diff) {
    var wrap = el("div", "off-psalm");
    wrap.appendChild(el("p", "off-psalm__title", "Cánticum " + name + (ref ? " · " + ref : "")));
    var vv = A(verses);
    if (!vv.length) { wrap.appendChild(el("p", "muted", "(canticle text to be added)")); return wrap; }
    if (/\*/.test(vv[0])) {
      var cv1 = vv[0];
      wrap.firstChild.appendChild(playButton(function () { return toneIntonationGabc(cv1, mode); }, "Play the psalm-tone intonation"));
    }
    if (SUNG) {
      var cont = el("div", "off-exsurge");
      cont.innerHTML = '<p class="muted">' + T("Setting the tone…") + '</p>';
      wrap.appendChild(cont);
      var cglo = noGloria ? [] : GLORIA2;
      if (NOTATION === "incipit" && vv.length) {
        renderPsalmChant(cont, vv.slice(0, 1), mode, true);
        var crest = el("div", "off-verses off-verses--pointed off-chant-rest");
        vv.slice(1).forEach(function (v, i) {
          crest.appendChild(el("p", "off-pverse", '<span class="off-vn">' + (i + 2) + "</span>" + pointedHtml(v)));
        });
        cglo.forEach(function (g) {
          crest.appendChild(el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + pointedHtml(g)));
        });
        wrap.appendChild(crest);
      } else {
        renderPsalmChant(cont, vv.concat(cglo), mode, true);
      }
    } else {
      var body = el("div", "off-verses off-verses--pointed");
      vv.forEach(function (v, i) { body.appendChild(el("p", "off-pverse", '<span class="off-vn">' + (i + 1) + "</span>" + pointedHtml(v))); });
      if (!noGloria) GLORIA2.forEach(function (g) { body.appendChild(el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + pointedHtml(g))); });
      wrap.appendChild(body);
    }
    return wrap;
  }
  function block(label, html) {
    var b = el("div", "off-block");
    if (label) b.appendChild(el("p", "off-label", label));
    if (html) b.appendChild(el("div", "off-text", html));
    return b;
  }
  // Little chapter at Lauds/Vespers: per annum has a distinct Sunday/ferial Lauds
  // chapter and one Vespers chapter; the penitential and Paschal seasons each have one.
  // Lauds/Vespers proper of a feast or great temporal day: {chap, hymn, vers} for this Hour
  // (II Vespers, or I Vespers when li.firstVespers), from lv_propers.json, else null.
  /* ---------- Saturday of Our Lady (Sancta Maria in Sabbato; DO Commune C10) ----------
     A free Saturday per annum, of Septuagesima or of Eastertide: Lauds and the Little Hours
     take the chapters, hymn, versicles and collect of Our Lady; psalms and antiphons stay of
     the feria. Saturday Vespers remain First Vespers of Sunday. */
  var BVMSAT = {
    vers: "V. Benedícta tu in muliéribus.<br>R. Et benedíctus fructus ventris tui.",
    bened: "Beáta Dei Génetrix, María, * Virgo perpétua, templum Dómini, sacrárium Spíritus Sancti, sola sine exémplo placuísti Dómino nostro Iesu Christo: ora pro pópulo, intérveni pro clero, intercéde pro devóto femíneo sexu.",
    pasch: "Regína cæli, * lætáre, allelúia; quia quem meruísti portáre, allelúia; resurréxit, sicut dixit, allelúia: ora pro nobis Deum, allelúia.",
    oratio: "Concéde nos fámulos tuos, quǽsumus, Dómine Deus, perpétua mentis et córporis sanitáte gaudére: et, gloriósa beátæ Maríæ semper Vírginis intercessióne, a præsénti liberári tristítia, et ætérna pérfrui lætítia."
  };
  function isBvmSat(li) {
    if (!li || li.feast || li.weekdayIndex !== 6 || li.firstVespers) return false;
    var tk = temporalLessonKeys(li.date);
    return /^(Epi\d|Quadp[12]|Pasc[1-5]|Pent\d\d)/.test(tk.key) && tk.md !== "093-6";
  }
  // Eastertide form of a Little-Hours brief responsory and versicle.
  function paschalizeMinor(e) {
    if (!e || !e.resp || /Allelúia, allelúia/.test(e.resp)) return e;
    var L = String(e.resp).split("<br>"), m = L[0].match(/^R\.br\.\s*(.*?)\s*\*\s*(.*)$/);
    if (!m) return e;
    var b2 = /^(Deus|Dómin|Christ|Iesu|Spírit|María|Virgo)/.test(m[2]) ? m[2] : m[2].charAt(0).toLowerCase() + m[2].slice(1);
    var whole = (m[1] + " " + b2).replace(/[.,;:]\s*$/, ""), head = whole + ", * Allelúia, allelúia.";
    var v = L.filter(function (x) { return /^V\./.test(x); })[0] || "";
    var out = ["R.br. " + head, "R. " + head, v, "R. Allelúia, allelúia.", "R. " + head].join("<br>");
    var vers = String(e.vers || "").split("<br>").map(function (x) { return /allelúia\.?$/.test(x) ? x : x.replace(/[.,;:]?\s*$/, ", allelúia."); }).join("<br>");
    return { chap: e.chap, resp: out, vers: vers };
  }
  /* ---------- Prime: seasonal versicle of the brief responsory, and the short lesson ----------
     (DO Psalterium/Special/Prima Special; 1960: the lesson is always of the season.) */
  function primeSeason(li) {
    var k = tKeyOf(li.date), m = li.date.getMonth(), d = li.date.getDate(), dow = li.weekdayIndex;
    if (li.season === "Adventus") return "Adv";
    if ((m === 11 && d >= 25) || (m === 0 && d <= 5)) return "Nat";
    if (m === 0 && d >= 6 && d <= 13) return "Epi";
    if (/^Pasc6/.test(k) || (/^Pasc5/.test(k) && dow > 3)) return "Asc";
    if (/^Pasc[0-5]/.test(k)) return "Pasch";
    if (/^Pasc7/.test(k)) return "Pent";
    if (/^Quad[56]/.test(k)) return "Quad5";
    if (/^Quad\d/.test(k) || /^Quadp3-[3-6]/.test(k)) return "Quad";
    return "";
  }
  var PRIME_LB = {
    pa: ["2 Thess. 3, 5", "Dóminus autem dírigat corda et córpora nostra in caritáte Dei et patiéntia Christi."],
    Adv: ["Is. 33, 2", "Dómine, miserére nostri: te enim exspectávimus: esto brácchium nostrum in mane, et salus nostra in témpore tribulatiónis."],
    Nat: ["Hebr. 1, 11-12", "Ipsi períbunt, tu autem permanébis; et omnes sicut vestiméntum veteráscent: et velut amíctum mutábis eos, et mutabúntur: tu autem idem ipse es, et anni tui non defícient."],
    Epi: ["Is. 60, 6", "Omnes de Saba vénient, aurum et thus deferéntes, et laudem Dómino annuntiántes."],
    Asc: ["Act. 1, 11", "Viri Galilǽi, quid statis aspiciéntes in cælum? Hic Iesus, qui assúmptus est a vobis in cælum, sic véniet, quemádmodum vidístis eum eúntem in cælum."],
    Quad: ["Is. 55, 6", "Quǽrite Dóminum dum inveníri potest: invocáte eum, dum prope est."],
    Quad5: ["Is. 50, 6-7", "Fáciem meam non avérti ab increpántibus, et conspuéntibus in me. Dóminus Deus auxiliátor meus, et ídeo non sum confúsus."],
    Pasch: ["Col. 3, 1-2", "Si consurrexístis cum Christo, quæ sursum sunt quǽrite, ubi Christus est in déxtera Dei sedens: quæ sursum sunt sápite, non quæ super terram."],
    Pent: ["Act. 2, 11", "Iudǽi quoque, et Prosélyti, Cretes, et Arabes: audívimus eos loquéntes nostris linguis magnália Dei."]
  };
  var PRIME_RV = { Adv: "Qui ventúrus es in mundum.", Nat: "Qui natus es de María Vírgine.", Epi: "Qui apparuísti hódie.",
    Pasch: "Qui surrexísti a mórtuis.", Asc: "Qui scandis super sídera.", Pent: "Qui sedes ad déxteram Patris." };
  var PRIME_DOX = {"01-06":"Epi","01-07":"Epi","01-08":"Epi","01-09":"Epi","01-10":"Epi","01-11":"Epi","01-12":"Epi","01-13":"Epi","02-02":"Nat","02-11":"Nat","03-25":"Nat","05-31":"Nat","07-02":"Nat","07-16":"Nat","08-05":"Nat","08-06":"Epi","08-15":"Nat","08-22":"Nat","09-08":"Nat","09-12":"Nat","09-24":"Nat","10-07":"Nat","10-11":"Nat","11-21":"Nat","12-08":"Nat","12-25":"Nat"};
  function primeResp(li, hy) {
    var resp = hy.responsory || "", vers = hy.versicle || "";
    var key = primeSeason(li);
    var dx = li.feast && li.feastKey ? PRIME_DOX[li.feastKey] : null;           // the feast's Doxology= rule
    if (dx) key = dx;
    else if (/^bvm/.test(li.feastCommon || "") || isBvmSat(li)) key = "Nat";     // Common / Saturday of Our Lady
    var mo = li.date.getMonth(), da = li.date.getDate();
    if (mo === 11 && da > 8 && da < 16 && da !== 12) key = "Adv";
    if (key === "Nat" && li.isSunday && li.color === "green") key = "";
    var v = PRIME_RV[key];
    if (v) resp = resp.replace(/V\. Qui sedes ad déxteram Patris\./, "V. " + v);
    if (li.season === "Tempus Passionis") resp = resp.split("<br>").filter(function (x) { return !/Glória Patri/.test(x); }).join("<br>");
    if (li.paschal) {
      var pz = paschalizeMinor({ resp: resp.split("<br>").filter(function (x) { return !/Glória Patri/.test(x); }).join("<br>"), vers: vers });
      return { resp: brGloria(pz.resp, li), vers: pz.vers };
    }
    return { resp: resp, vers: vers };
  }
  var SEVEN_SORROWS = { n: "Septem Dolórum B. Maríæ Vírginis",
    a: "Cum vidísset Iesus * matrem stantem iuxta crucem, et discípulum quem diligébat, dicit matri suæ: Múlier, ecce fílius tuus. Deínde dicit discípulo: Ecce Mater tua.",
    v: "V. Ora pro nobis, Virgo dolorosíssima.<br>R. Ut digni efficiámur promissiónibus Christi.",
    o: "Deus, in cuius passióne, secúndum Simeónis prophetíam, dulcíssimam ánimam gloriósæ Vírginis et Matris Maríæ dolóris gládius pertransívit: concéde, propítius; ut qui transfixiónem eius et passiónem venerándo recólimus, gloriósis méritis et précibus ómnium Sanctórum cruci fidéliter astántium intercedéntibus, passiónis tuæ efféctum felícem consequámur:",
    qv: true };
  function impededCommem(li, hourKey) {
    // A feast kept on a weekday of Advent, Lent or Passiontide, or on a September Ember day,
    // commemorates the feria; an I-class feast on a Sunday of Advent or Lent, the Sunday.
    if (li.feast && !li.firstVespers && !li.tempFeast) {
      var fk = tKeyOf(li.date), fd = (TANT.days || {})[fk] || {}, md = temporalLessonKeys(li.date).md || "";
      var lent = li.season === "Quadragesima" || li.season === "Tempus Passionis", adv = li.season === "Adventus";
      var sepEmber = /^09\d-[356]$/.test(md);
      if (/^Quad6/.test(fk)) return null;
      if (li.isSunday ? (li.feastRank === 1 && (lent || adv)) : (lent || adv || sepEmber)) {
        if (hourKey === "vesperae" && li.weekdayIndex === 6) return null;
        var fli = Object.assign({}, li, { feast: null, feastKey: null, feastCommon: null, feastRank: null, feastEn: null, color: "violet" });
        var fo = (!li.isSunday && fd.o2) || null;
        if (!fo && li.collectKey && TEMPORAL.collects) {
          var fck = li.collectKey.split("-"), fcg = TEMPORAL.collects[fck[0]];
          if (fcg) fo = fcg[fck.slice(1).join("-")];
        }
        if (sepEmber && (TANT.days || {})[md] && TANT.days[md].o2) fo = TANT.days[md].o2;
        if (!fo) return null;
        return { n: T(li.isSunday ? "the Sunday" : sepEmber ? "the Ember day" : adv ? "the Advent feria" : li.season === "Tempus Passionis" ? "the feria of Passiontide" : "the Lenten feria"),
          a: temporalGospelAnt(fli, hourKey === "laudes" ? "Benedictus" : "Magnificat"), v: versicleFor(fli, hourKey), o: fo };
      }
      return null;
    }
    if (li.feast || li.firstVespers || isTriduum(li) || easterOct(li)) return null;
    if (hourKey === "vesperae" && sundayFirstVespers(li)) return null;   // Saturday evening: of the Sunday
    var k = tKeyOf(li.date);
    if (k === "Quad5-5") return SEVEN_SORROWS;
    if (/^Quad6/.test(k) || /^Pasc7/.test(k)) return null;               // Holy Week, Pentecost octave
    var mmdd = li.iso.slice(5), s = SANCT[mmdd], c = CMEM[mmdd], o = SANCT_O && SANCT_O[mmdd];
    if (!s || !s.n || !o || !c) return null;
    if (!((s.r === 3 && !li.isSunday) || (s.r === 2 && li.isSunday))) return null;
    var L = hourKey === "laudes";
    return { n: s.n, a: L ? c.a2 : (c.a3 || c.a2), v: L ? c.v2 : (c.v3 || c.v2), o: o };
  }
  function lvProper(li, hourKey) {
    if (hourKey === "laudes" && isBvmSat(li) && LVP._bvm && LVP._bvm.laudes) {
      return { chap: LVP._bvm.laudes.chap, hymn: LVP._bvm.laudes.hymn, vers: BVMSAT.vers };
    }
    if (hourKey !== "laudes" && hourKey !== "vesperae") return null;
    var k = tKeyOf(li.firstVespers ? addDays(li.date, 1) : li.date), m = li.date.getMonth(), dd = li.date.getDate();
    var e = null, fk = li.feastKey;
    var vig = /^In Vigilia/.test(li.feast || "");
    if (li.feast && fk) e = vig ? LVP[fk] : ((/_p$/.test(li.feastCommon || "") && LVP[fk + "_p"]) || LVP[fk]);
    if (!e && li.feast && /^Pasc5-4$/.test(k)) e = LVP["Pasc5-4"];
    if (!e && /^Pasc7-\d$/.test(k) && (li.feast || !li.firstVespers)) e = LVP["Pasc7-0"];
    if (!e && !li.feast) {
      // Days of Christmastide without a feast take the Lauds/Vespers of Christmas (26–31 Dec),
      // the Circumcision (2–5 Jan) or the Epiphany (7–12 Jan).
      if (m === 11 && dd >= 26) e = LVP["12-25"];
      else if (m === 0 && dd >= 2 && dd <= 5) e = LVP["01-01"];
      else if (m === 0 && dd >= 7 && dd <= 12) e = LVP["01-06"];
    }
    if (!e && li.feast && li.feastCommon && !vig) e = LVP["_" + li.feastCommon];
    if (!e) return null;
    if (hourKey === "laudes") return e.laudes || null;
    if (!li.firstVespers) return e.vesperae || null;
    // I Vespers: what differs from II Vespers is stored in vesp1.
    var v2 = e.vesperae || {}, v1 = e.vesp1 || {};
    return { chap: v1.chap || v2.chap, hymn: v1.hymn || v2.hymn, vers: v1.vers || v2.vers };
  }
  function chapterFor(li, hourKey) {
    var lvp = lvProper(li, hourKey);
    if (lvp && lvp.chap) return lvp.chap;
    if (li.tempFeast && !isTriduum(li)) li = Object.assign({}, li, { feast: null });
    if (/^In Vigilia/.test(li.feast || "")) li = Object.assign({}, li, { feast: null, color: /^Post /.test(li.season) ? "green" : li.color });   // a vigil: of the feria   // Palm Sunday: of the season
    // A feast uses its Common's chapter (or none, if it has no mapped Common).
    if (li.feast) {
      if (li.feastCommon && COMMONS[li.feastCommon] && COMMONS[li.feastCommon].chap) return COMMONS[li.feastCommon].chap;
      return null;
    }
    var C = TEMPORAL.chapters; if (!C) return null;
    var isL = hourKey === "laudes";
    if (li.color === "green" || li.season === "Septuagesima") {
      if (!C.pa) return null;
      return isL ? (li.isSunday ? C.pa.laudesSun : C.pa.laudesFer) : C.pa.vespera;
    }
    var sk = li.season === "Adventus" ? "adv" : li.season === "Quadragesima" ? "quad" :
      li.season === "Tempus Passionis" ? "quad5" : li.season === "Tempus Paschale" ? "pasch" : null;
    if (sk && C[sk]) return isL ? C[sk].laudes : C[sk].vespera;
    return null;
  }
  // Brief versicle after the hymn at Lauds/Vespers (temporal; feasts use the Common, to come).
  function versicleFor(li, hourKey) {
    var v = versicleFor0(li, hourKey);
    if (!v || !li.paschal) return v;
    return String(v).split("<br>").map(function (x) { return /allel[uú][ij]a\.?\)?\s*$/i.test(x) ? x : x.replace(/[.,;:!?]?\s*$/, ", allelúia."); }).join("<br>");
  }
  function versicleFor0(li, hourKey) {
    var lvp = lvProper(li, hourKey);
    if (lvp && lvp.vers) return lvp.vers;
    if (li.tempFeast && !isTriduum(li)) li = Object.assign({}, li, { feast: null });
    if (/^In Vigilia/.test(li.feast || "")) li = Object.assign({}, li, { feast: null, color: /^Post /.test(li.season) ? "green" : li.color });   // a vigil: of the feria
    var V = TEMPORAL.versicles; if (!V || li.feast) return null;
    var isL = hourKey === "laudes";
    if (li.color === "green" || li.season === "Septuagesima") {
      if (!V.pa) return null;
      return isL ? (li.isSunday ? V.pa.laudesSun : V.pa.laudesFer) : (li.isSunday ? V.pa.vesperaSun : V.pa.vesperaFer);
    }
    var sk = li.season === "Adventus" ? "adv" : li.season === "Quadragesima" ? "quad" :
      li.season === "Tempus Passionis" ? "quad5" : li.season === "Tempus Paschale" ? "pasch" : null;
    if (sk && V[sk]) return isL ? V[sk].laudes : V[sk].vespera;
    return null;
  }
  // Season key for the Little Hours brief responsory data.
  function lhSeason(li) {
    if (li.season === "Adventus") return "adv";
    if (li.season === "Quadragesima" || li.season === "Tempus Passionis") return "quad";
    if (li.season === "Tempus Paschale") return "pasch";
    return "pa";
  }
  // First Vespers: under Rubrics 1960 proper to I-class feasts (and I-class Sundays) only;
  // II-class feasts have Second Vespers alone. Celebrated on the eve when it outranks the day.
  // Vigils have no First Vespers (Rubrics 1960).
  function hasFirstVespers(t) { return !!(t.feast && t.feastRank === 1 && !/^In Vigilia/.test(t.feast) && t.feastKey !== "11-02"); }
  function firstVespersFor(li) {
    if (!li || !li.date) return null;
    var t = liturgical(addDays(li.date, 1));
    // Palm Sunday's First Vespers are the Sunday's (temporal path); the Triduum has none.
    if (t.tempFeast) return null;
    if (!hasFirstVespers(t)) return null;
    var priv = li.season === "Adventus" || li.season === "Quadragesima" || li.season === "Tempus Passionis";
    var dignity = li.feast ? li.feastRank : (li.weekdayIndex === 0 ? (priv ? 1 : 2) : 4);
    // Vespers of the Vigil of Christmas are First Vespers of the Nativity.
    if (li.date.getMonth() === 11 && li.date.getDate() === 24) dignity = 2;
    return (t.feastRank < dignity) ? t : null;
  }
  function fvLi(li, t) {
    var o = {}; for (var k in li) o[k] = li[k];
    o.feast = t.feast; o.feastEn = t.feastEn; o.feastRank = t.feastRank;
    o.feastCommon = t.feastCommon; o.feastCollect = t.feastCollect;
    o.feastKey = t.feastKey; o.color = t.color; o.firstVespers = true;
    return o;
  }
  // Ferial preces: at Lauds & Vespers on ferias (no feast) of Advent, Lent, Passiontide.
  function precesApply(li, hourKey) {
    if (hourKey !== "laudes" && hourKey !== "vesperae") return false;
    if (li.feast || li.weekdayIndex === 0) return false;
    // Saturday evening is already First Vespers of the Sunday.
    if (hourKey === "vesperae" && li.weekdayIndex === 6) return false;
    // Rubrics 1960: only on Wednesdays and Fridays of Advent, Lent and Passiontide, and on
    // the Ember days (Advent, Lent, September; not those of Pentecost week).
    var k = tKeyOf(li.date);
    var ember = /^(Adv3|Quad1)-[356]$/.test(k) || emberSept(li.date);
    var pen = li.season === "Adventus" || li.season === "Quadragesima" || li.season === "Tempus Passionis";
    return ember || (pen && (li.weekdayIndex === 3 || li.weekdayIndex === 5));
  }
  // "Alleluia" is said all year EXCEPT Septuagesima through Holy Saturday.
  function alleluiaTag(li) {
    var pen = li.season === "Septuagesima" || li.season === "Quadragesima" || li.season === "Tempus Passionis";
    return pen ? "Laus tibi, Dómine, Rex ætérnæ glóriæ." : "Allelúia.";
  }

  /* ---------- Compline (fully assembled) ---------- */
  function buildCompline(li) {
    var c = ORD.compline || {};
    var view = el("div", "office-hour");
    view.appendChild(el("h2", "office-hour__title", "Completorium <span class='muted'>· Compline</span>"));

    view.appendChild(el("p", "off-hour-note", "The Church's night prayer, said before sleep."));

    // — Introduction —
    view.appendChild(section("Introductio", "Opening"));
    view.appendChild(direction("The reader asks a blessing; if a priest presides, he gives it."));
    if (c.opening) view.appendChild(block(null, rubricate(c.opening)));

    // — Examination & Confiteor —
    view.appendChild(section("Confíteor", "Examination of Conscience"));
    view.appendChild(direction("A short examination of conscience is made in silence; then the Confiteor is said."));
    view.appendChild(secretoBlock("Pater noster, qui es in cælis, sanctificétur nomen tuum: advéniat regnum tuum: fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum cotidiánum da nobis hódie: et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris: et ne nos indúcas in tentatiónem: sed líbera nos a malo. Amen."));
    if (c.examen) {
      var exRest = c.examen.split("<br>").slice(1).join("<br>");
      if (exRest) view.appendChild(block(null, rubricate(exRest)));
    }

    // — Opening versicles —
    view.appendChild(section("Versus", "Opening Versicles"));
    view.appendChild(direction("At ✠ Deus, in adiutórium, all make the sign of the cross."));
    view.appendChild(versicleBlock(
      "V. Convérte nos, Deus, salutáris noster.<br>R. Et avérte iram tuam a nobis.<br>" +
      "V. ✠ Deus, in adiutórium meum inténde.<br>R. Dómine, ad adiuvándum me festína."));
    view.appendChild(gloriaBlock(li));

    // — Psalmody —
    view.appendChild(section("Psalmódia", "Psalms"));
    view.appendChild(direction("The psalms are sung under a single antiphon, repeated at the end."));
    var ant = li.paschal ? "Alleluia, alleluia, alleluia."
      : ((c.antiphons && c.antiphons[li.weekdayKey]) || c.antiphon || "Miserere mihi, Domine, et exaudi orationem meam.");
    var psSection = el("div", "off-psalms");
    var cm = modeOf(ant), cd = diffOf(ant);
    psSection.appendChild(antLine(ant));
    // Compline psalms follow the weekly cycle (Pius X), not a fixed set.
    var psalms = A(SCHEME.completorium && SCHEME.completorium[li.weekdayKey]);
    if (!psalms.length) psalms = [4, 90, 133];
    psalms.forEach(function (n) { psSection.appendChild(renderPsalm(n, null, true, cm, cd)); });
    psSection.appendChild(el("p", "off-ant", "Ant. " + ant));
    view.appendChild(psSection);

    // — Hymn —
    view.appendChild(section("Hymnus", "Hymn — Te lucis ante términum"));
    if (c.hymn) view.appendChild(hymnBlock(c.hymn));

    // — Little chapter —
    view.appendChild(section("Capítulum", "Little Chapter — Ier. 14, 9"));
    if (c.chapter) view.appendChild(block(null, rubricate(c.chapter + "<br>R. Deo gratias.")));

    // — Short responsory —
    view.appendChild(section("Responsórium breve", "Short Responsory"));
    view.appendChild(direction("The cantor intones the response; all repeat it. Responses said by all are in bold."));
    if (c.responsory) view.appendChild(respBlock(c.responsory));

    // — Nunc dimittis —
    view.appendChild(section("Canticum Simeónis", "Nunc dimittis — Luc. 2"));
    view.appendChild(direction("Said standing; the sign of the cross is made at the opening words."));
    if (c.nunc_dimittis) {
      var nd = el("div", "off-canticle");
      var ndAnt = li.paschal ? (c.nunc_ant + " Alleluia.") : c.nunc_ant;
      var ndMode = modeOf(ndAnt), ndDiff = diffOf(ndAnt);
      nd.appendChild(antLine(ndAnt));
      var ndv = A(c.nunc_dimittis);
      // The stored final line is the doxology; render the Gloria as its two verses.
      if (ndv.length && /^Gloria Patri/i.test(String(ndv[ndv.length - 1]))) ndv = ndv.slice(0, -1);
      if (SUNG) {
        // Sung to its psalm tone (from the antiphon's mode), like the other canticles.
        nd.appendChild(el("p", "off-tone-label", "Tonus " + romanTone(ndMode)));
        var ndc = el("div", "off-exsurge");
        ndc.innerHTML = '<p class="muted">' + T("Setting the tone…") + '</p>';
        nd.appendChild(ndc);
        renderPsalmChant(ndc, ndv.concat(GLORIA2), ndMode, true);
      } else {
        var body = el("div", "off-verses off-verses--pointed");
        ndv.forEach(function (v, i) {
          var cross = i === 0 ? '<span class="off-cross" aria-hidden="true">✠</span> ' : "";
          body.appendChild(el("p", "off-pverse", '<span class="off-vn">' + (i + 1) + "</span>" + cross + pointedHtml(v)));
        });
        GLORIA2.forEach(function (g) {
          body.appendChild(el("p", "off-pverse off-gloria", '<span class="off-vn"></span>' + pointedHtml(g)));
        });
        nd.appendChild(body);
      }
      nd.appendChild(antLine(ndAnt));
      view.appendChild(nd);
    }

    // — Collect —
    view.appendChild(section("Oratio", "Collect"));
    view.appendChild(direction(ROLE === "lay"
      ? "Said without a priest: “Dominus vobiscum” is replaced by “Domine, exaudi orationem meam.”"
      : "The priest sings “Dominus vobiscum”; all answer “Et cum spiritu tuo.”"));
    if (c.collect) view.appendChild(block(null, rubricate(roleize(c.collect))));

    // — Blessing —
    view.appendChild(section("Benedíctio", "Blessing"));
    view.appendChild(direction(ROLE === "lay"
      ? "Said by all, each signing himself with the sign of the cross."
      : "The priest gives the blessing, making the sign of the cross over those present."));
    if (c.blessing) view.appendChild(block(null, rubricate(
      c.blessing.replace(/Dominus, Pater/, "Dominus, ✠ Pater"))));

    // — Marian antiphon —
    var m = (ORD.marian || {})[li.marian];
    if (m) {
      view.appendChild(section("Antíphona finális B.M.V.", m.title));
      view.appendChild(direction("The seasonal antiphon of the Blessed Virgin Mary concludes the day."));
      var mc = MARIANC[li.marian];
      if (SUNG && mc && mc.g) {
        var mcont = el("div", "off-exsurge");
        mcont.innerHTML = '<span class="muted">…</span>';
        view.appendChild(mcont);
        renderExsurge(mcont, prepAntGabc(mc.g), CHANT_W);
      } else {
        view.appendChild(block(null, '<div class="off-hymn">' + dropCap(m.text) + "</div>"));
      }
    }

    return view;
  }

  /* ---------- Matins lessons (Scripture occurring, homilies, legends) ----------
     Data: /data/lect_<group>.json, keyed by the Divinum Officium Tempora file name
     ("Pent05-3", "Adv1-0", "Nat07", month files "081-2") and lect_sancti.json keyed
     MM-DD. Each entry: {l:{n:{t?,ref?,x:[para…]}}, r:{n:[line…]}}. Loaded lazily the
     first time Matins is opened, from the same ?v= URL the Horae app precaches. */
  var LECT = {}, LECT_PENDING = {};
  function lectLoad(group, cb) {
    if (LECT[group] !== undefined) { cb(LECT[group]); return; }
    if (LECT_PENDING[group]) { LECT_PENDING[group].push(cb); return; }
    LECT_PENDING[group] = [cb];
    var base = String(window.DATA_BASE || "/data/").replace(/["'\s]/g, "") || "/data/";
    try { base = new URL(base, location.href).pathname; } catch (e) {}
    if (base.charAt(base.length - 1) !== "/") base += "/";
    var url = base + "lect_" + group + ".json" + (window.DATA_VER ? "?v=" + window.DATA_VER : "");
    var done = function (j) {
      LECT[group] = j || null;
      var q = LECT_PENDING[group]; delete LECT_PENDING[group];
      q.forEach(function (f) { try { f(LECT[group]); } catch (e) { if (window.console) console.error(e); } });
    };
    if (!window.fetch) { done(null); return; }
    fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(done, function () { done(null); });
  }
  // Port of Divinum Officium's getweek(): the Tempora week name for a date.
  function doYday(d) { return 1 + Math.round((dateOnly(d) - new Date(d.getFullYear(), 0, 1)) / 864e5); }   // 1-based, as in DO
  function doWeek(d) {
    d = dateOnly(d);
    var Y = d.getFullYear(), t = doYday(d), day = d.getDate(), month = d.getMonth() + 1;
    var adv1 = doYday(adventSunday(Y)), xmas = doYday(new Date(Y, 11, 25));
    if (t >= adv1) {
      if (t < xmas) return "Adv" + (1 + Math.floor((t - adv1) / 7));
      return "Nat" + day;
    }
    var jan6 = new Date(Y, 0, 6), ordtime = 6 + 7 - jan6.getDay();
    if (month === 1 && t < ordtime) return "Nat" + String(day).padStart(2, "0");
    var E = doYday(easter(Y));
    if (t < E - 63) return "Epi" + (Math.floor((t - ordtime) / 7) + 1);
    if (t < E - 56) return "Quadp1";
    if (t < E - 49) return "Quadp2";
    if (t < E - 42) return "Quadp3";
    if (t < E) return "Quad" + (1 + Math.floor((t - (E - 42)) / 7));
    if (t < E + 56) return "Pasc" + Math.floor((t - E) / 7);
    var n = Math.floor((t - (E + 49)) / 7);
    if (n < 23) return "Pent" + String(n).padStart(2, "0");
    var wdist = Math.floor((adv1 - t + 6) / 7);
    if (wdist < 2) return "Pent24";
    if (n === 23) return "Pent23";
    return "Epi" + (8 - wdist);
  }
  // Port of monthday() with the 1960 ("modern") rule: from August to Advent the
  // Scripture follows the month — "081-2" = 1st week of August, Tuesday.
  function doMonthday(d) {
    d = dateOnly(d);
    var Y = d.getFullYear(), month = d.getMonth() + 1;
    if (month < 7) return "";
    var t = doYday(d), lit = 0, firsts = [];
    for (var m = 8; m <= 12; m++) {
      var f1 = new Date(Y, m - 1, 1), fo = doYday(f1), dw = f1.getDay();
      var fs = fo - dw; if (dw) fs += 7;           // 1960: first Sunday on or after the 1st
      firsts.push(fs);
      if (t >= fs) lit = m; else break;
    }
    if (!lit) return "";
    var adv = doYday(adventSunday(Y));
    if (lit > 10 && t >= adv) return "";
    var week = Math.floor((t - firsts[lit - 8]) / 7);
    if (lit === 10 && week >= 2 && new Date(Y, 9, 1 + ((7 - new Date(Y, 9, 1).getDay()) % 7)).getDate() >= 4) week++;
    if (lit === 11) { week = 4 - Math.floor((adv - t - 1) / 7); if (week === 1) week = 0; }
    return String(lit).padStart(2, "0") + (week + 1) + "-" + d.getDay();
  }
  function lectGroup(key) {
    var m = /^(Adv|Nat|Epi|Quadp|Quad|Pasc|Pent)/.exec(key);
    return m ? m[1].toLowerCase() : "mens";
  }
  // The day's temporal Matins lessons: the Tempora file, overlaid in Aug–Nov by the
  // month's Scripture (only for the Pentecost weeks from VI on and the resumed
  // Epiphany weeks, as Divinum Officium does).
  function temporalLessonKeys(d) {
    var w = doWeek(d), key = /^Nat/.test(w) ? w : w + "-" + d.getDay();
    // The Sunday within the Christmas octave has its own office (Nat1-0).
    if (d.getMonth() === 11 && d.getDate() >= 26 && d.getDay() === 0) key = "Nat1-0";
    var md = "";
    if (/^(Pent|Epi)/.test(w) && !/^Pent0[1-5]/.test(w)) md = doMonthday(d);
    return { key: key, md: md };
  }
  function mergeLect(a, b) {   // b's lessons/responsories override a's, number by number
    var o = { l: {}, r: {} };
    [a, b].forEach(function (s) {
      if (!s) return;
      Object.keys(s.l || {}).forEach(function (k) { o.l[k] = s.l[k]; });
      Object.keys(s.r || {}).forEach(function (k) { o.r[k] = s.r[k]; });
    });
    return o;
  }
  function joinLessons(a, b) {
    if (!a) return b; if (!b) return a;
    var ref = a.ref || b.ref;
    if (a.ref && b.ref) {
      var ma = /^(.*?)\s*(\d+):(\d+)-(\d+)$/.exec(a.ref), mb = /^(.*?)\s*(\d+):(\d+)-(\d+)$/.exec(b.ref);
      if (ma && mb && ma[1] === mb[1] && ma[2] === mb[2] && +mb[3] === +ma[4] + 1) ref = ma[1] + " " + ma[2] + ":" + ma[3] + "-" + mb[4];
      else ref = a.ref + "; " + b.ref;
    }
    return { t: a.t, ref: ref, x: A(a.x).concat(A(b.x)) };
  }
  // I-class Sundays keep three nocturns and nine lessons under the 1960 rubrics;
  // the other Sundays have one nocturn of three (Scripture, Scripture, homily).
  function isNineLessonSunday(key) {
    return /^(Adv\d|Quad\d|Pent01)-0$/.test(key);
  }
  // Absolution and the three blessings for a three-lesson Matins, by weekday
  // (Mon/Thu the first nocturn's set, Tue/Fri the second, Wed/Sat the third).
  var ABSOLUTIONES = [
    "Exáudi, Dómine Iesu Christe, preces servórum tuórum, et miserére nobis: Qui cum Patre et Spíritu Sancto vivis et regnas in sǽcula sæculórum.",
    "Ipsíus píetas et misericórdia nos ádiuvet, qui cum Patre et Spíritu Sancto vivit et regnat in sǽcula sæculórum.",
    "A vínculis peccatórum nostrórum absólvat nos omnípotens et miséricors Dóminus."
  ];
  var BENEDICTIONES = [
    ["Benedictióne perpétua benedícat nos Pater ætérnus.", "Unigénitus Dei Fílius nos benedícere et adiuváre dignétur.", "Spíritus Sancti grátia illúminet sensus et corda nostra."],
    ["Deus Pater omnípotens sit nobis propítius et clemens.", "Christus perpétuæ det nobis gáudia vitæ.", "Ignem sui amóris accéndat Deus in córdibus nostris."],
    ["Ille nos benedícat, qui sine fine vivit et regnat.", "Divínum auxílium máneat semper nobíscum.", "Ad societátem cívium supernórum perdúcat nos Rex Angelórum."]
  ];
  var PATER_SECRETO = "Pater noster, qui es in cælis, sanctificétur nomen tuum: advéniat regnum tuum: fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum cotidiánum da nobis hódie: et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris:";
  var BEN_EVANG = "Evangélica léctio sit nobis salus et protéctio.";
  var BEN_EVANG9 = "Per evangélica dicta, deleántur nostra delícta.";
  var BEN_FEAST = "Cuius festum cólimus, ipse intercédat pro nobis ad Dóminum.";
  var GLORIA_RESP = "V. Glória Patri, et Fílio, * et Spirítui Sancto.";

  function lessonEl(n, L, noTuAutem) {
    var b = el("div", "off-block off-lesson");
    b.appendChild(el("p", "off-label", "Léctio " + n));
    if (L.t) b.appendChild(el("p", "off-lesson__title", esc(L.t)));
    if (L.ref) b.appendChild(el("p", "off-lesson__ref rub", esc(L.ref)));
    A(L.x).forEach(function (p) {
      if (p.charAt(0) === "!") b.appendChild(el("p", "off-lesson__ref rub", esc(p.slice(1))));
      else if (/^(Homilía|Sermo|Ex |Léctio sancti Evangélii)/.test(p) && p.length < 140) b.appendChild(el("p", "off-lesson__title", esc(p)));
      else b.appendChild(el("p", "off-lesson__text", esc(p)));
    });
    if (!noTuAutem) b.appendChild(el("p", "off-versicle-line", '<span class="rub-vr">℣</span>. Tu autem, Dómine, miserére nobis. <span class="rub-vr">℟</span>. Deo grátias.'));
    return b;
  }
  function responsoryEl(n, lines, withGloria) {
    if (!lines || !lines.length) return null;
    var hasG = lines.indexOf("&Gloria") >= 0;
    if (DEFUNCT && lines.length > 2 && lines[lines.length - 1] === lines[lines.length - 2]) {
      lines = lines.slice(0, -1).concat(["V. Réquiem ætérnam dona eis, Dómine: et lux perpétua lúceat eis."], lines.slice(-1));
    }
    var out = [];
    lines.forEach(function (ln, i) {
      if (ln === "&Gloria") { out.push(GLORIA_RESP); return; }
      out.push(ln);
    });
    if (withGloria && !hasG) {
      // Gloria before the final repetendum (the part after the asterisk).
      var star = lines.filter(function (l) { return /^\*/.test(l); })[0];
      if (star) { out.push(GLORIA_RESP); out.push("R. " + star.replace(/^\*\s*/, "")); }
    }
    // The repetendum (after the asterisk) continues the opening respond on the same line.
    var joined = [];
    out.forEach(function (l) {
      if (/^\*/.test(l) && joined.length) joined[joined.length - 1] += " " + l;
      else joined.push(l);
    });
    var html = joined.join("<br>");
    var wrap = el("div", "off-block off-responsory");
    wrap.appendChild(el("p", "off-label", "Responsórium " + n));
    wrap.appendChild(el("div", "off-text", rubricate(html)));
    return wrap;
  }
  // Fill the lessons section of Matins. Returns the container; content arrives async.
  function matinsLessons(li, plan, psalmsFn) {
    var box = el("div", "off-lessons");
    box.appendChild(el("p", "muted", T("Loading the lessons…")));
    var tk = temporalLessonKeys(li.date);
    var needS = plan.kind === "feast9" || plan.kind === "feast3" || plan.kind === "bvmsat";
    // Sunday in the Christmas octave: its first-nocturn Scripture comes from Christmas
    // (26-28 Dec) or from the day's own Christmastide file (29-31 Dec).
    var natFrom = tk.key === "Nat1-0" ? (li.date.getDate() <= 28 ? "sancti:12-25" : "nat:Nat" + li.date.getDate()) : "";
    var groups = [lectGroup(tk.key)];
    if (natFrom) groups.push(natFrom.split(":")[0]);
    if (tk.md) groups.push("mens");
    if (needS) groups.push("sancti");
    var got = 0;
    groups.forEach(function (g) { lectLoad(g, function () { if (++got === groups.length) fill(); }); });
    function fill() {
      box.innerHTML = "";
      var T0 = (LECT[lectGroup(tk.key)] || {})[tk.key];
      var M0 = tk.md ? (LECT.mens || {})[tk.md] : null;
      var tem = mergeLect(T0, M0);
      if (natFrom) {
        var nf = (LECT[natFrom.split(":")[0]] || {})[natFrom.split(":")[1]];
        if (nf) [1, 2, 3].forEach(function (i) { if (!tem.l[i] && nf.l && nf.l[i]) tem.l[i] = nf.l[i]; });
      }
      var S0 = needS ? (LECT.sancti || {})[plan.mmdd] : null;
      var wd = li.weekdayIndex || 0, set = (wd + 2) % 3;   // Mon→0 … Sun→? (Sunday uses set 0)
      if (wd === 0) set = 0;
      var seq = [];   // [{n, L, R, ben, gloria}]
      if (plan.kind === "feast9" && S0) {
        // A feast without its own first-nocturn lessons (e.g. the Circumcision) reads them
        // from the day's temporal office.
        for (var i = 1; i <= 9; i++) seq.push({ L: S0.l[i] || tem.l[i], R: i < 9 ? ((S0.r || {})[i] || tem.r[i]) : (plan.defunct ? LIBERA_ME : null), noct: Math.ceil(i / 3) });
      } else if (plan.kind === "sunday9" || (plan.kind === "auto" && plan.nine && tem.l[9])) {
        for (var j = 1; j <= 9; j++) seq.push({ L: tem.l[j], R: (j < 9 || plan.tri) ? tem.r[j] : null, noct: Math.ceil(j / 3) });
      } else if (plan.kind === "sunday3") {
        seq.push({ L: tem.l[1], R: tem.r[1] });
        seq.push({ L: joinLessons(tem.l[2], tem.l[3]), R: tem.r[3] || tem.r[2] });
        seq.push({ L: tem.l[7], R: null, evang: true });
      } else if (plan.kind === "bvmsat" && S0) {
        seq.push({ L: tem.l[1], R: tem.r[1], ben: S0.ben && S0.ben[0] });
        seq.push({ L: joinLessons(tem.l[2], tem.l[3]), R: tem.r[3] || tem.r[2], ben: S0.ben && S0.ben[1] });
        seq.push({ L: S0.l["M" + String(li.date.getMonth() + 1).padStart(2, "0")], R: null, ben: S0.ben && S0.ben[2] });
      } else if (plan.kind === "feast3" && S0) {
        seq.push({ L: tem.l[1], R: (S0.r && S0.r[1]) || tem.r[1] });
        seq.push({ L: joinLessons(tem.l[2], tem.l[3]), R: (S0.r && S0.r[3]) || tem.r[3] || tem.r[2] });
        seq.push({ L: S0.l[3], R: null, saint: true });
      } else {
        for (var k = 1; k <= 3; k++) seq.push({ L: tem.l[k], R: tem.r[k] });
      }
      seq = seq.filter(function (s) { return s.L; });
      if (!seq.length) {
        box.appendChild(el("p", "off-direction muted", T("The lessons for this day are not in the data yet.")));
        return;
      }
      var nine = seq.length > 3;
      seq.forEach(function (s, idx) {
        var n = idx + 1, noct = nine ? Math.ceil(n / 3) : 1, inN = nine ? (n - 1) % 3 : idx;
        if (nine && inN === 0) {
          box.appendChild(el("p", "off-label off-nocturn", "Nocturnus " + ["I", "II", "III"][noct - 1]));
          if (psalmsFn) box.appendChild(psalmsFn(noct - 1));
          box.appendChild(secretoBlock(PATER_SECRETO));
          if (!plan.tri) {
            box.appendChild(versicleBlock("V. Et ne nos indúcas in tentatiónem.<br>R. Sed líbera nos a malo."));
            box.appendChild(block("Absolutio", rubricate(ABSOLUTIONES[noct - 1] + " <span class='rub-vr'>℟</span>. Amen.")));
          }
        }
        var ben;
        if (nine) ben = (noct === 3 && inN === 0) ? BEN_EVANG : (noct === 3 && inN === 2 ? BEN_EVANG9 : BENEDICTIONES[noct - 1][inN]);
        else if (s.ben) ben = s.ben;
        else if (s.evang) ben = BEN_EVANG;
        else if (s.saint) ben = BEN_FEAST;
        else ben = BENEDICTIONES[set][inN];
        if (!plan.tri) {
          box.appendChild(versicleBlock("V. Iube, Dómine, benedícere."));
          box.appendChild(block("Benedictio", rubricate(ben + " <span class='rub-vr'>℟</span>. Amen.")));
        }
        box.appendChild(lessonEl(n, s.L, plan.tri));
        var last = idx === seq.length - 1;
        if (s.R && !(last && plan.teDeum)) {
          var r = responsoryEl(n, s.R, false);
          if (r) box.appendChild(r);
        }
      });
    }
    return box;
  }
  // What kind of Matins today is, for the lessons.
  function matinsPlan(li) {
    var tk = temporalLessonKeys(li.date);
    var mmdd = String(li.date.getMonth() + 1).padStart(2, "0") + "-" + String(li.date.getDate()).padStart(2, "0");
    var sanctFeast = li.feast && li.feastKey && /^\d\d-\d\d$/.test(li.feastKey);   // (a transferred feast keeps its own key)
    if (sanctFeast) mmdd = li.feastKey;
    var mf = MFEAST[tk.key];
    var p;
    if (/^Quad6-[456]$/.test(tk.key)) p = { kind: "sunday9", nine: true, teDeum: false, tri: true };            // Triduum (Tenebrae)
    else if (isDefunct(li)) p = { kind: "feast9", mmdd: "11-02", nine: true, teDeum: false, tri: true, defunct: true };   // Office of the Dead
    else if (sanctFeast && (li.feastRank === 1 || li.feastRank === 2)) p = { kind: "feast9", mmdd: mmdd, nine: true, teDeum: true };
    else if (sanctFeast && li.feastRank === 3) p = { kind: "feast3", mmdd: mmdd, teDeum: true };
    else if (/^Pasc[07]-\d$/.test(tk.key)) p = { kind: "feria", teDeum: true };                    // Easter & Pentecost octaves
    else if (li.feast && !sanctFeast && li.feastKey && MFEAST[li.feastKey]) p = { kind: "feast9", mmdd: li.feastKey, nine: true, teDeum: true };   // Christ the King, Holy Name
    else if (!li.feast && li.weekdayIndex === 6 && /^(Epi\d|Quadp[12]|Pasc[1-5]|Pent\d\d)/.test(tk.key) && tk.md !== "093-6")
      p = { kind: "bvmsat", mmdd: "bvmsat", teDeum: true };                                     // Saturday of Our Lady
    else if (li.feast) {                                                                       // movable feasts
      var n9 = !!(mf && mf.ps && mf.ps.length === 9) || (li.isSunday && isNineLessonSunday(tk.key));
      p = { kind: "auto", nine: n9, teDeum: true };
    }
    else if (li.isSunday) p = isNineLessonSunday(tk.key) ? { kind: "sunday9", nine: true, teDeum: true } : { kind: "sunday3", teDeum: true };
    else p = { kind: "feria", teDeum: false };
    return p;
  }


  /* ---------- Matins (Matutinum) — invitatory, hymn, one nocturn, lessons ---------- */
  // The Te Deum (said at the end of Matins on Sundays and feasts, not on ordinary ferias).
  var TE_DEUM = [
    "Te Deum laudámus: * te Dóminum confitémur.",
    "Te ætérnum Patrem * omnis terra venerátur.",
    "Tibi omnes Ángeli, * tibi Cæli et univérsæ Potestátes:",
    "Tibi Chérubim et Séraphim * incessábili voce proclámant:",
    "Sanctus, Sanctus, Sanctus * Dóminus Deus Sábaoth.",
    "Pleni sunt cæli et terra * maiestátis glóriæ tuæ.",
    "Te gloriósus * Apostolórum chorus,",
    "Te Prophetárum * laudábilis númerus,",
    "Te Mártyrum candidátus * laudat exércitus.",
    "Te per orbem terrárum * sancta confitétur Ecclésia,",
    "Patrem * imménsæ maiestátis;",
    "Venerándum tuum verum * et únicum Fílium;",
    "Sanctum quoque * Paráclitum Spíritum.",
    "Tu Rex glóriæ, * Christe.",
    "Tu Patris * sempitérnus es Fílius.",
    "Tu, ad liberándum susceptúrus hóminem: * non horruísti Vírginis úterum.",
    "Tu, devícto mortis acúleo, * aperuísti credéntibus regna cælórum.",
    "Tu ad déxteram Dei sedes, * in glória Patris.",
    "Iudex créderis * esse ventúrus.",
    "Te ergo quǽsumus, tuis fámulis súbveni, * quos pretióso sánguine redemísti.",
    "Ætérna fac cum sanctis tuis * in glória numerári.",
    "Salvum fac pópulum tuum, Dómine, * et bénedic hereditáti tuæ.",
    "Et rege eos, * et extólle illos usque in ætérnum.",
    "Per síngulos dies * benedícimus te.",
    "Et laudámus nomen tuum in sǽculum, * et in sǽculum sǽculi.",
    "Dignáre, Dómine, die isto * sine peccáto nos custodíre.",
    "Miserére nostri, Dómine, * miserére nostri.",
    "Fiat misericórdia tua, Dómine, super nos, * quemádmodum sperávimus in te.",
    "In te, Dómine, sperávi: * non confúndar in ætérnum."
  ];
  var MATINS_BEN = [
    "Benedictióne perpétua benedícat nos Pater ætérnus.",
    "Unigénitus Dei Fílius nos benedícere et adiuváre dignétur.",
    "Spíritus Sancti grátia illúminet sensus et corda nostra."
  ];
  // Antiphon text without the intonation asterisk (for the repeat after each psalm).
  function antPlain(a) { return paschalAnt(String(a).replace(/\s*\*\s*/, " ").replace(/\s*\((Allel[uú][ij]a[^)]*)\)/g, function (m, x) { return PASCHAL_NOW ? " " + x : ""; }).trim()); }
  // Render a nocturn psalm from its spec — a whole psalm ("29") or a portion ("17(2-16b)").
  // Render a nocturn psalm from its spec — a whole psalm ("29") or a portion ("17(2-16b)").
  // opts.open / opts.close (default true) say whether the antiphon is said before / after
  // it — false when one antiphon covers the whole nocturn (Paschaltide). opts.tone is the
  // antiphon that sets the psalm tone when this psalm has none of its own.
  function renderNocturnPsalm(spec, ant, opts) {
    opts = opts || {};
    var toneAnt = ant || opts.tone || "";
    var wrap = renderPsalm(String(spec).replace(/'/g, ""), opts.open === false ? null : ant, true, modeOf(toneAnt), diffOf(toneAnt));
    if (opts.close !== false && ant) wrap.appendChild(el("p", "off-ant", "Ant. " + antPlain(ant)));
    return wrap;
  }
  // Proper Matins (invitatory, hymn, nocturn antiphons + psalms, versicles) for feasts,
  // from matins_feasts.json: keyed MM-DD for the sanctoral, Tempora file name for the
  // movable feasts and the great Sundays. III-class feasts have only inv + hymn (their
  // psalms are of the feria).
  function matinsProper(li, plan) {
    if (plan.mmdd && MFEAST[plan.mmdd]) return MFEAST[plan.mmdd];
    var tk = temporalLessonKeys(li.date).key;
    if ((li.feast || li.isSunday || /^Pasc[07]-/.test(tk) || /^Quad6-[456]$/.test(tk)) && MFEAST[tk]) return MFEAST[tk];
    if (/^Pasc[07]-\d$/.test(tk)) return MFEAST[tk.replace(/-\d$/, "-0")] || null;   // octave days repeat the Sunday's
    return null;
  }
  // The invitatory and hymn of the season or weekday, when the day has no proper ones.
  function seasonalMatins(li) {
    var SE = MFEAST._season; if (!SE) return {};
    var k = temporalLessonKeys(li.date).key, dow = li.weekdayIndex || 0, m;
    if ((m = /^Adv(\d)/.exec(k))) return { inv: +m[1] >= 3 ? SE.inv_adv3 : SE.inv_adv, hymn: SE.hymn_adv };
    if (/^(Quad[1-4]|Quadp3-[3-6])/.test(k)) return { inv: SE.inv_quad, hymn: SE.hymn_quad };
    if (/^Quad[56]/.test(k)) return { inv: SE.inv_quad5, hymn: SE.hymn_quad5 };
    if (/^Pasc5-[4-6]$|^Pasc6/.test(k) && MFEAST["Pasc5-4"]) return MFEAST["Pasc5-4"];   // Ascensiontide
    if (/^Pasc[1-5]/.test(k)) return { inv: SE.inv_pasch, hymn: SE.hymn_pasch };
    if (/^Nat/.test(k) && (li.date.getMonth() === 11 || li.date.getDate() <= 5) && MFEAST["12-25"]) return MFEAST["12-25"];
    if (/^Nat/.test(k)) return {};
    var hymn = SE.hymn && SE.hymn[dow];
    if (dow === 0) {
      // "Nocte surgentes" in summer (the Pentecost weeks before October's first Sunday),
      // "Primo die" otherwise.
      var oct1 = new Date(li.date.getFullYear(), 9, 1), firstOctSun = addDays(oct1, (7 - oct1.getDay()) % 7);
      var summer = /^Pent/.test(k) && li.date < firstOctSun;
      hymn = summer ? SE.hymn[0] : SE.hymn_sun2;
    }
    return { inv: SE.inv && SE.inv[dow], hymn: hymn };
  }
  function buildMatins(li) {
    var wd = (li.weekdayIndex || 0) + 1;               // MATINS is keyed 1=Sun … 7=Sat
    var md = MATINS[wd] || MATINS[String(wd)];
    var view = el("div", "office-hour");
    view.appendChild(el("h2", "office-hour__title", "Matutínum <span class='muted'>· " + T("Matins") + "</span>"));
    view.appendChild(el("p", "off-hour-note", T("The night Office of readings — the first and longest Hour.")));
    if (!md) { view.appendChild(el("p", "office-todo", T("Matins is not yet assembled for this day."))); return view; }
    var plan = matinsPlan(li);
    var mp = matinsProper(li, plan);
    var sm = (mp && (mp.inv || mp.noinv)) ? {} : seasonalMatins(li);
    var inv = (mp && mp.inv) || sm.inv || md.inv;
    var hymn = (mp && mp.hymn) || (mp && mp.noinv ? null : (sm.hymn || md.hymn));
    if (plan.defunct) hymn = null;
    var psalms = (mp && mp.ps) ? mp.ps : A(md.psalms);
    var properPs = !!(mp && mp.ps);
    // Psalter Matins of the season: Advent Sunday antiphons, the nocturn versicles, and in
    // Paschaltide one antiphon over the whole nocturn.
    var PSM = MFEAST._psm || {}, tkey = temporalLessonKeys(li.date).key, dow = li.weekdayIndex || 0;
    var sname = /^Adv/.test(tkey) ? "Adv" : /^Quad[56]/.test(tkey) ? "Quad5" : /^Quad\d/.test(tkey) ? "Quad" : /^Pasc[1-6]/.test(tkey) ? "Pasch" : "";
    var asc = /^Pasc6|^Pasc5-[4-6]$/.test(tkey);
    var versList = properPs ? A(mp.vers) : A(((PSM.day || [])[dow] || {}).vers);
    var oneAnt = null;
    if (!properPs) {
      if (dow === 0 && sname === "Adv" && PSM.adv0) { psalms = PSM.adv0.ps; versList = A(PSM.adv0.vers); }
      else if (sname && PSM.vers && PSM.vers[sname] && dow === 0) versList = [1, 2, 3].map(function (i) { return PSM.vers[sname][i]; });
      if (sname === "Pasch" && (!li.feast || plan.kind === "feast3")) oneAnt = (dow === 0 && !/^Pasc6/.test(tkey) && PSM.pasch0) ? PSM.pasch0[0] : "Allelúia, * allelúia, allelúia.";
    }
    // The versicle after a single nocturn: the season's for the weekday, else the psalter's third.
    var vn = dow === 0 ? 1 : (dow > 3 ? dow - 3 : dow);
    var singleVers = null;
    if (!properPs) {
      if (asc && MFEAST["Pasc5-4"] && MFEAST["Pasc5-4"].vers) singleVers = MFEAST["Pasc5-4"].vers[vn - 1];
      else if (sname && PSM.vers && PSM.vers[sname]) singleVers = PSM.vers[sname][vn];
      else singleVers = versList[2] || null;
    }
    var nocturns = psalms.length === 9 && plan.nine && (properPs || plan.kind === "sunday9");
    if (li.feast && !properPs) view.appendChild(direction(T("On this feast the invitatory and hymn are proper; the psalms and antiphons are of the feria.")));
    if (plan.kind === "bvmsat") view.appendChild(direction(T("Saturday of Our Lady: the invitatory, hymn, blessings and third lesson are of the Blessed Virgin; the psalms are of the Saturday.")));

    // — Incipit —
    view.appendChild(section("Incipit", "Opening"));
    if (plan.defunct) {
      view.appendChild(direction(T("Office of the Dead: Matins begins at once with the invitatory, without Domine labia mea or Deus in adiutorium. There is no hymn; each psalm ends with Requiem aeternam instead of Gloria Patri; the lessons have no absolution or blessings, and the Te Deum is omitted.")));
    } else if (plan.tri) {
      view.appendChild(direction(T("In the Sacred Triduum Matins begins at once with the first antiphon, without Domine labia mea or Deus in adiutorium; the Gloria Patri, the blessings and the Te Deum are omitted.")));
    } else {
      view.appendChild(versicleBlock("V. Dómine, lábia ✠ mea apéries.<br>R. Et os meum annuntiábit laudem tuam."));
      view.appendChild(versicleBlock("V. ✠ Deus, in adiutórium meum inténde.<br>R. Dómine, ad adiuvándum me festína."));
      view.appendChild(gloriaBlock(li));
    }

    // — Invitatory (Ps 94, Venite) —
    if (mp && mp.noinv) {
      view.appendChild(direction(T("Today there is no invitatory and no hymn: Matins begins at once with the first antiphon. Psalm 94 is said in the third nocturn.")));
    } else {
      view.appendChild(section("Invitatórium", "Invitatory — Ps 94"));
      view.appendChild(direction("The invitatory antiphon is intoned and repeated after each strophe of the Venite."));
      var invPs = el("div", "off-psalms");
      invPs.appendChild(renderPsalm(94, inv, true, modeOf(inv), diffOf(inv)));
      invPs.appendChild(el("p", "off-ant", "Ant. " + antPlain(inv)));
      view.appendChild(invPs);
    }

    // — Hymn —
    if (hymn) {
      view.appendChild(section("Hymnus", "Hymn — " + hymn.split("\n")[0].replace(/,\s*$/, "")));
      view.appendChild(hymnBlock(hymn.replace(/\n/g, "<br>").replace(/(<br>\s*){2,}/g, "<br><br>")));
    } else if (!(mp && mp.noinv) && mp) {
      view.appendChild(direction(T("The hymn is omitted today.")));
    }

    function versOf(n) {
      var v = versList[n];
      return v ? versicleBlock("V. " + v.v + "<br>R. " + v.r) : null;
    }
    function psalmItems(list, box) {
      list.forEach(function (p, i) {
        if (oneAnt) box.appendChild(renderNocturnPsalm(p[1], i === 0 ? oneAnt : null, { tone: oneAnt }));
        else box.appendChild(renderNocturnPsalm(p[1], p[0]));
      });
      if (oneAnt) box.appendChild(el("p", "off-ant", "Ant. " + antPlain(oneAnt)));
    }
    function nocturnPsalms(n) {   // n = 0, 1, 2
      var box = el("div", "off-psalms");
      psalmItems(psalms.slice(n * 3, n * 3 + 3), box);
      var v = versOf(n); if (v) box.appendChild(v);
      return box;
    }

    if (!nocturns) {
      // — One nocturn: the psalms, then the lessons —
      view.appendChild(section("Nocturnus", psalms.length === 3 ? "Nocturn — 3 psalms with antiphons" : "Nocturn — 9 psalms with antiphons"));
      var noct = el("div", "off-psalms");
      psalmItems(psalms, noct);
      view.appendChild(noct);
      var v1 = properPs ? versOf(versList.length ? versList.length - 1 : 0) : (singleVers ? versicleBlock("V. " + singleVers.v + "<br>R. " + singleVers.r) : null);
      if (v1) view.appendChild(v1);
      else if (md.versicle && !properPs) view.appendChild(versicleBlock("V. " + md.versicle.v + "<br>R. " + md.versicle.r));
    }

    // — Lessons —
    view.appendChild(section("Lectiónes", nocturns ? "Three nocturns — psalms and lessons" : "Lessons"));
    view.appendChild(direction(plan.tri ? "The Pater noster is said silently; the lessons follow without absolution or blessings." : "The Pater noster is said silently; then the absolution and, before each lesson, a blessing."));
    if (!plan.nine) {
      view.appendChild(secretoBlock(PATER_SECRETO));
      view.appendChild(versicleBlock("V. Et ne nos indúcas in tentatiónem.<br>R. Sed líbera nos a malo."));
      var absN = li.weekdayIndex === 0 ? 0 : ((li.weekdayIndex + 2) % 3);
      var absT = plan.kind === "bvmsat" ? "Précibus et méritis beátæ Maríæ semper Vírginis et ómnium Sanctórum, perdúcat nos Dóminus ad regna cælórum." : ABSOLUTIONES[absN];
      view.appendChild(block("Absolutio", rubricate(absT + " <span class='rub-vr'>℟</span>. Amen.")));
    }
    view.appendChild(matinsLessons(li, plan, nocturns ? nocturnPsalms : null));

    // — Te Deum (Sundays, feasts, the Easter and Pentecost octaves) —
    if (plan.teDeum) {
      view.appendChild(section("Hymnus Ambrosiánus", "Te Deum"));
      // The Te Deum has its own proper melody (not a psalm tone), so it is shown as
      // pointed text rather than forced onto the psalm-tone renderer.
      var tdWrap = el("div", "off-psalm");
      var tb = el("div", "off-verses off-verses--pointed");
      TE_DEUM.forEach(function (v) { tb.appendChild(el("p", "off-pverse", pointedHtml(v))); });
      tdWrap.appendChild(tb);
      view.appendChild(tdWrap);
    } else {
      if (!plan.tri) view.appendChild(direction("On ferias the Te Deum is omitted; Matins concludes and Lauds follows."));
    }
    view.appendChild(direction("Matins is joined to Lauds; the versicle, collect and conclusion are said there."));
    return view;
  }

  /* ---------- generic Hour (from ferial scheme, lights up as data is filled) ---------- */
  /* ---------- temporal antiphons (Tempora, Rubrics 1960; data from Divinum Officium) ----------
     tempora_ants.json: per Tempora day the gospel-canticle antiphons (b/m, m1 = First
     Vespers), proper psalm antiphons (Sundays of Advent, Septuagesima, Lent, Holy Week),
     the Lauds II scheme of the penitential days, the 17–23 Dec Lauds antiphons, the seasonal
     Little-Hours sets and the O antiphons. */
  var LAUDES2_CANT = { "220": ["Benedictus es", "Dan. 3, 52-57"], "221": ["Isaiæ (12)", "Is. 12, 1-6"],
    "222": ["Ezechiæ", "Is. 38, 10-20"], "223": ["Annæ", "1 Reg. 2, 1-10"], "224": ["Moysis", "Exod. 15, 1-19"],
    "225": ["Habacuc", "Hab. 3, 2-19"], "226": ["Moysis (Deut.)", "Deut. 32, 1-18"] };
  var NO_GLORIA_CANT = { "Trium Puerorum": 1, "Benedictus es": 1 };
  // Proper Lauds/Vespers psalm antiphons apply on these temporal days (the other Tempora
  // files that carry [Ant Laudes] are feasts, which have their own festal psalmody).
  var PROPER_LAUDES = /^(Adv\d-0|Quadp\d-0|Quad\d-0|Quad6-[1-6])$/;
  function tKeyOf(d) { return temporalLessonKeys(d).key; }
  function tDay(d) { return (TANT.days || {})[tKeyOf(d)] || null; }
  function isO(d) { return d.getMonth() === 11 && d.getDate() > 16 && d.getDate() < 24; }
  function emberSept(d) { return /^093-[356]$/.test(String(doMonthday(d) || "")); }
  // Lauds II (1960): Advent ferias, Septuagesima to Holy Saturday, Ember days outside Eastertide.
  function isTemporalDay(li) { return !li.feast || !!li.tempFeast; }
  function laudesScheme(li) {
    if (!isTemporalDay(li)) return 1;
    var k = tKeyOf(li.date);
    return ((/^Adv/.test(k) && li.weekdayIndex !== 0) || /^Quad/.test(k) || emberSept(li.date)) ? 2 : 1;
  }
  function properLaudes(li) {
    if (!isTemporalDay(li)) return null;
    var k = tKeyOf(li.date), e = (TANT.days || {})[k];
    return (e && e.laudes && PROPER_LAUDES.test(k)) ? e : null;
  }
  function psEntry(p, a) {
    p = String(p || "");
    var m = p.match(/^(\d+)/), n = m ? +m[1] : 0;
    if (LAUDES2_CANT[n]) return { cant: LAUDES2_CANT[n][0], ref: LAUDES2_CANT[n][1], a: a };
    return { n: n, a: a };
  }
  // The day's Lauds psalmody as [{n | cant, ref, a}] — scheme I/II plus proper antiphons.
  function laudesPsalmody(li, fer) {
    var pe = properLaudes(li), list;
    if (laudesScheme(li) === 2 && TANT.laudes2 && TANT.laudes2[li.weekdayIndex]) {
      list = A(TANT.laudes2[li.weekdayIndex]).map(function (x) { return psEntry(x.p, x.a); });
    } else {
      list = A(fer).map(function (x) { var o = {}; for (var k in x) o[k] = x[k]; return o; });
    }
    if (pe) {
      list.forEach(function (x, i) { if (pe.laudes[i]) x.a = pe.laudes[i]; });
      A(pe.lp).forEach(function (p, i) { if (p && list[i]) { var a = list[i].a, ne = psEntry(p, a); list[i] = ne; } });
    } else if (isO(li.date) && li.weekdayIndex > 0 && isTemporalDay(li) && TANT.laudes3 && TANT.laudes3[li.weekdayIndex]) {
      var l3 = TANT.laudes3[li.weekdayIndex];
      list.forEach(function (x, i) { if (l3[i]) x.a = l3[i]; });
    }
    return list;
  }
  // Saturday evening is First Vespers of the Sunday (Rubrics 1960), unless a feast intervenes.
  function sundayFirstVespers(li) {
    if (li.weekdayIndex !== 6 || li.feast || li.firstVespers) return null;
    var tm = addDays(li.date, 1), lt = liturgical(tm);
    if (lt.feast && !lt.tempFeast) return null;
    var k = tKeyOf(tm), e = (TANT.days || {})[k] || null, md = temporalLessonKeys(tm).md;
    var em = md ? (TANT.days || {})[md] : null;
    return { li: lt, key: k, e: e, m1: (em && em.m1) || (e && e.m1) || null };
  }
  // Proper psalm antiphons at Vespers (five), or null for the psalter's own.
  function vesperAnts(li) {
    if (li.feast) return null;
    if (li.weekdayIndex === 0) {
      var k = tKeyOf(li.date), e = (TANT.days || {})[k];
      if (e && PROPER_LAUDES.test(k)) return e.vesp3 || e.vesp || null;
      return null;
    }
    var sv = sundayFirstVespers(li);
    return (sv && sv.e && PROPER_LAUDES.test(sv.key) && sv.e.vesp) ? sv.e.vesp : null;
  }
  // Easter Sunday and its octave, the Ascension, Pentecost and its octave: the Sunday psalms
  // under the day's own antiphons (the octave days take the Sunday's). Vespers' fifth psalm
  // is 116 for the Ascension and First Vespers of Pentecost, else 113.
  function temporalFestal(li, hourKey) {
    var k = tKeyOf(li.firstVespers ? addDays(li.date, 1) : li.date), base = null;
    if (/^Pasc0-\d$/.test(k) && !li.firstVespers) base = "Pasc0-0";
    else if (k === "Pasc5-4") base = k;
    else if (/^Pasc7-\d$/.test(k) && (!li.firstVespers || k === "Pasc7-0")) base = "Pasc7-0";
    var e = base ? (TANT.days || {})[base] : null;
    if (!e) return null;
    var v5 = (base === "Pasc5-4" || li.firstVespers) ? 116 : 113;
    return { lAnts: e.laudes, lPs: [92, 99, 62, "cant", 148],
             vAnts: li.firstVespers ? e.vesp : (e.vesp3 || e.vesp), vPs: [109, 110, 111, 112, v5] };
  }
  // Temporal gospel-canticle antiphon (Benedictus at Lauds / Magnificat at Vespers), or null.
  function temporalGospelAnt(li, gospel) {
    var greatTemporal = /^(Easter Sunday|Ascension|Pentecost)$/.test(li.feastEn || "");
    if ((!isTemporalDay(li) && !greatTemporal) || li.firstVespers) return null;
    var dd = li.date.getDate(), O = TANT.oant || {};
    if (isO(li.date)) {
      if (gospel === "Magnificat" && O[dd]) return O[dd];
      if (gospel === "Benedictus" && (dd === 21 || dd === 23) && O[dd + "L"]) return O[dd + "L"];
    }
    if (gospel === "Magnificat") { var sv = sundayFirstVespers(li); if (sv && sv.m1) return sv.m1; }
    var f = gospel === "Benedictus" ? "b" : "m", md = temporalLessonKeys(li.date).md;
    var em = md ? (TANT.days || {})[md] : null;      // e.g. the September Ember days (093-3)
    if (em && em[f] && !li.isSunday) return em[f];
    var e = tDay(li.date);
    if (e && e[f]) return e[f];
    // Ferias of Advent, Lent and Eastertide without their own: the Sunday's.
    if (!li.isSunday && /^(Adv|Quad\d|Pasc)/.test(tKeyOf(li.date))) {
      var sk = tKeyOf(li.date).replace(/-\d$/, "-0"), se = (TANT.days || {})[sk];
      if (se && se[f]) return se[f];
    }
    return null;
  }
  // Little Hours antiphon: the Sunday's Lauds antiphons ("Antiphonas horas"), else the
  // seasonal set (Advent week / 17–23 Dec / Lent / Passiontide / Eastertide), else null.
  var LH_IDX = { prima: 0, tertia: 1, sexta: 2, nona: 4 };
  // Septuagesima to Holy Saturday the Alleluia is not said: drop it from psalter antiphons
  // that carry it ("Allelúia, deduc me, Dómine … allelúia, allelúia" → "Deduc me, Dómine …").
  // Saturday Vespers before Septuagesima still has it (as in Divinum Officium).
  function noAlleluiaTime(li, hourKey) {
    var w = doWeek(li.date);
    if (!/^(Quadp|Quad\d)/.test(w)) return false;
    if (/^Quad6/.test(w) && li.weekdayIndex === 6 && hourKey === "vesperae") return false;
    return true;
  }
  function dropAlleluia(t) {
    if (!t || !/allel[uú][ij]a/i.test(t)) return t;
    var x = String(t).replace(/[,.;:]?\s*allel[uú][ij]a[,.;:!]?/gi, " ").replace(/\s+([,.;:])/g, "$1")
      .replace(/^[\s,.;:]+/, "").replace(/[\s,;:]+$/, "").replace(/\s+/g, " ").trim();
    if (!x) return t;
    x = x.charAt(0).toUpperCase() + x.slice(1);
    return /[.!?]$/.test(x) ? x : x + ".";
  }
  function littleHourAnt(li, hourKey) {
    if (!isTemporalDay(li) || !(hourKey in LH_IDX)) return null;
    var i = LH_IDX[hourKey], k = tKeyOf(li.date), e = (TANT.days || {})[k], M = TANT.minor || {};
    if (e && e.ah && e.laudes && PROPER_LAUDES.test(k)) return e.laudes[i] || null;
    var w = doWeek(li.date), set = null;
    if (/^Adv\d/.test(w)) set = (isO(li.date) && li.weekdayIndex > 0) ? M["Adv4" + (li.weekdayIndex + 1)] : M[w];
    else if (/^Quad[56]/.test(w)) set = M.Quad5;
    else if (/^Quad\d/.test(w)) set = M.Quad;
    else if (/^Pasc[0-7]/.test(w)) set = M.Pasch;
    return (set && set[i]) || null;
  }
  // Easter Sunday and its octave: no hymn; "Hæc dies" stands in place of the chapter at every
  // Hour but Compline, and the Little Hours have no antiphon (DO Pasc0-0 [Rule]).
  function easterOct(li) { return /^Pasc0-\d$/.test(tKeyOf(li.date)); }
  var HAEC_DIES = "Hæc dies, quam fecit Dóminus: exsultémus, et lætémur in ea.";
  // I- and II-class feasts (not vigils), and the days within the octaves of Christmas and
  // Pentecost: the Little Hours take the Sunday psalms (Prime with Ps 53 for 117) under the
  // Lauds antiphons 1, 2, 3 and 5. Returns the Lauds antiphons, or null for the ferial scheme.
  function festalMinorAnts(li) {
    var oct = /^Pasc7-\d$/.test(tKeyOf(li.date)) || (!li.feast && li.date.getMonth() === 11 && li.date.getDate() >= 29);
    if (!oct && !(li.feast && li.feastRank <= 2 && !/^In Vigilia/.test(li.feast))) return null;
    if (li.date.getMonth() === 11 && li.date.getDate() >= 29 && !li.feast) return (FESTAL["12-25"] || {}).lAnts || null;
    var o = (li.feastKey && FESTAL[li.feastKey]) || null;
    if (o && o.lAnts) return o.lAnts;
    var t = temporalFestal(li, "laudes");
    if (t && t.lAnts) return t.lAnts;
    o = (li.feastCommon && FESTAL[li.feastCommon]) || null;
    return (o && o.lAnts) || null;
  }

  // Terce/Sext/None of a feast (or the Ascension, Pentecost and its octave, the Christmas
  // octave): {chap:{ref,text}, resp, vers} from minor_propers.json, else null.
  function brGloria(resp, li) {
    if (!resp || /Glória Patri/.test(resp) || li.season === "Tempus Passionis") return resp;
    var parts = String(resp).split("<br>");
    if (parts.length < 4) return resp;
    parts.splice(parts.length - 1, 0, GLORIA_RESP);
    return parts.join("<br>");
  }
  function feastMinor(li, hourKey) {
    if (!/^(tertia|sexta|nona)$/.test(hourKey)) return null;
    var k = tKeyOf(li.date), e = null;
    if (/^Pasc7-\d$/.test(k)) e = MINORP["Pasc7-0"];
    else if (k === "Pasc5-4") e = MINORP["Pasc5-4"];
    else if (!li.feast && li.date.getMonth() === 11 && li.date.getDate() >= 29) e = MINORP["12-25"];
    else if (li.feast && !/^In Vigilia/.test(li.feast)) e = /_p$/.test(li.feastCommon || "")
      ? ((li.feastKey && MINORP[li.feastKey + "_p"]) || MINORP["_" + li.feastCommon] || (li.feastKey && MINORP[li.feastKey]) || null)
      : ((li.feastKey && MINORP[li.feastKey]) || (li.feastCommon && MINORP["_" + li.feastCommon]) || null);
    else if (isBvmSat(li)) e = MINORP._bvm || null;
    // Sundays after Epiphany and Pentecost, and of Septuagesima: the Sunday set.
    else if (!li.feast && li.weekdayIndex === 0 && (li.color === "green" || li.season === "Septuagesima")) e = MINORP._dominica;
    var r = (e && e[hourKey]) || null;
    // A feast whose Little Hours are simply its Common's (e.g. SS. Soter and Caius, Common of
    // Martyrs) takes that Common's Paschal set in Eastertide.
    if (r && li.paschal && li.feast) {
      ["apostles", "martyr", "martyrs"].some(function (c) {
        var a = MINORP["_" + c], b = MINORP["_" + c + "_p"];
        if (a && b && a[hourKey] && b[hourKey] && JSON.stringify(a[hourKey].resp) === JSON.stringify(r.resp)) { r = b[hourKey]; return true; }
        return false;
      });
    }
    // Eastertide: the brief responsory takes its Paschal form (Allelúia, allelúia) and the
    // versicle an Alleluia, unless the proper text already has them.
    return (r && li.paschal) ? paschalizeMinor(r) : r;
  }

  // ---- The Sacred Triduum (Holy Thursday – Holy Saturday), Hours other than Matins ----
  // Rubrics 1955/1960: every Hour begins absolutely (no Pater/Ave, no Deus in adiutorium);
  // no hymn, chapter, responsory or (except a versicle at Lauds/Vespers) versicle; the psalms
  // end without Gloria Patri; the Little Hours and Compline have no antiphons. Each Hour
  // closes, kneeling, with "Christus factus est", the Pater noster in silence, and the
  // collect, whose conclusion is said silently. (Psalm 50 is no longer added.)
  function isTriduum(li) { return /^Quad6-[456]$/.test(tKeyOf(li.date)); }
  var TRIDUUM = {
    christus: [
      "Christus factus est pro nobis obédiens usque ad mortem.",
      "Christus factus est pro nobis obédiens usque ad mortem, mortem autem crucis.",
      "Christus factus est pro nobis obédiens usque ad mortem, mortem autem crucis: propter quod et Deus exaltávit illum, et dedit illi nomen, quod est super omne nomen."
    ],
    respice: "Réspice, quǽsumus, Dómine, super hanc famíliam tuam, pro qua Dóminus noster Iesus Christus non dubitávit mánibus tradi nocéntium, et crucis subíre torméntum:",
    respiceEnd: "Qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.",
    concede: "Concéde, quǽsumus, omnípotens Deus: ut, qui Fílii tui resurrectiónem devóta exspectatióne prævenímus; eiúsdem resurrectiónis glóriam consequámur.",
    concedeEnd: "Per eúndem Dóminum nostrum Iesum Christum Fílium tuum, qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.",
    visita: "Vísita, quǽsumus, Dómine, habitatiónem istam, et omnes insídias inimíci ab ea longe repélle: Angeli tui sancti hábitent in ea, qui nos in pace custódiant; et benedíctio tua sit super nos semper.",
    visitaEnd: "Per Dóminum nostrum Iesum Christum Fílium tuum, qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.",
    // Versicle before the Benedictus (Lauds) / Magnificat (Good Friday's Vespers).
    vers: {
      "Quad6-4": { laudes: "V. Homo pacis meæ, in quo sperávi.<br>R. Qui edébat panes meos, ampliávit advérsum me supplantatiónem." },
      "Quad6-5": { laudes: "V. Collocávit me in obscúris.<br>R. Sicut mórtuos sǽculi.", vesperae: "V. Collocávit me in obscúris.<br>R. Sicut mórtuos sǽculi." },
      "Quad6-6": { laudes: "V. Caro mea requiéscet in spe.<br>R. Et non dabis Sanctum tuum vidére corruptiónem." }
    }
  };
  var PATER_TXT = "Pater noster, qui es in cælis, sanctificétur nomen tuum: advéniat regnum tuum: fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum cotidiánum da nobis hódie: et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris: et ne nos indúcas in tentatiónem: sed líbera nos a malo. Amen.";
  function buildTriduumHour(hourKey, li) {
    var meta = HOURS[hourKey], k = tKeyOf(li.date), day = (TANT.days || {})[k] || {};
    var di = Math.max(0, Math.min(2, li.weekdayIndex - 4));   // Thu 0, Fri 1, Sat 2
    var view = el("div", "office-hour");
    view.appendChild(el("h2", "office-hour__title", meta.lat + " <span class='muted'>· " + T(meta.en) + "</span>"));
    view.appendChild(direction(T("The Sacred Triduum: the Hour begins at once with the psalms, and the psalms end without Gloria Patri.")));
    var c = ORD.compline || {};
    if (hourKey === "completorium") {
      if (di === 2) view.appendChild(direction(T("Compline is said only by those who do not attend the Easter Vigil.")));
      view.appendChild(section("Confíteor", "Confession"));
      if (c.examen) {
        var exRest = c.examen.split("<br>").slice(1).join("<br>");
        if (exRest) view.appendChild(block(null, rubricate(exRest)));
      }
    }
    view.appendChild(section("Psalmódia", hourKey === "laudes" || hourKey === "vesperae" ? "Psalms — proper" : "Psalms — of Sunday, without antiphon"));
    var sec = el("div", "off-psalms");
    if (hourKey === "laudes" || hourKey === "vesperae") {
      var list;
      if (hourKey === "laudes") list = laudesPsalmody(li, A((FERIAL.laudes || {})[li.weekdayKey]));
      else list = [115, 119, 139, 140, 141].map(function (n, i) { return { n: n, a: (day.vesp || [])[i] }; });
      list.forEach(function (e) {
        var em = modeOf(e.a), ed = diffOf(e.a);
        if (e.a) sec.appendChild(antLine(e.a));
        if (e.cant) sec.appendChild(renderCanticle(e.cant, e.ref, CANT[e.cant], true, em, ed));
        else sec.appendChild(renderPsalm(e.d ? e.n + "(" + e.d + ")" : e.n, null, false, em, ed));
        if (e.a) sec.appendChild(antLine(e.a));
      });
    } else {
      var ps = hourKey === "completorium" ? [4, 90, 133] : A((SCHEME[hourKey] || {}).sun);
      if (hourKey === "prima") ps = ps.map(function (n) { return String(n) === "117" ? "53" : n; });
      ps.forEach(function (n) { sec.appendChild(renderPsalm(n, null, false)); });
    }
    view.appendChild(sec);
    if (hourKey === "completorium" && c.nunc_dimittis) {
      var ndv = A(c.nunc_dimittis);
      if (ndv.length && /^Gloria Patri/i.test(String(ndv[ndv.length - 1]))) ndv = ndv.slice(0, -1);
      view.appendChild(section("Canticum Simeónis", "Nunc dimittis — Luc. 2"));
      view.appendChild(renderCanticle("Simeónis", "Luc. 2, 29-32", ndv, true));
    }
    var gospel = hourKey === "laudes" ? "Benedictus" : hourKey === "vesperae" ? "Magnificat" : null;
    if (gospel) {
      var vv = (TRIDUUM.vers[k] || {})[hourKey];
      if (vv) view.appendChild(versicleBlock(vv));
      var gAnt = day[gospel === "Benedictus" ? "b" : "m"];
      view.appendChild(section(gospel === "Benedictus" ? "Canticum Zacharíæ" : "Canticum B. Maríæ Vírginis",
        gospel === "Benedictus" ? "Benedictus — Luc. 1" : "Magnificat — Luc. 1"));
      if (gAnt) view.appendChild(antLine(gAnt));
      view.appendChild(renderCanticle(gospel, gospel === "Benedictus" ? "Luc. 1, 68-79" : "Luc. 1, 46-55", A(CANT[gospel]).filter(function (v) { return !/^(Gloria Patri|Sicut erat)/i.test(String(v)); }), true, modeOf(gAnt), diffOf(gAnt)));
      if (gAnt) view.appendChild(antLine(gAnt));
    }
    view.appendChild(section("Oratio", "Conclusion — kneeling"));
    view.appendChild(direction(T("All kneel.")));
    if (!(hourKey === "completorium" && di === 2)) view.appendChild(versicleBlock("V. " + TRIDUUM.christus[di]));
    view.appendChild(secretoBlock(PATER_TXT));
    var col = hourKey === "completorium" ? [TRIDUUM.visita, TRIDUUM.visitaEnd]
      : di === 2 ? [TRIDUUM.concede, TRIDUUM.concedeEnd] : [TRIDUUM.respice, TRIDUUM.respiceEnd];
    view.appendChild(direction(T("The collect is said without Oremus; its conclusion is said in silence.")));
    view.appendChild(block(null, rubricate(col[0])));
    view.appendChild(secretoBlock(col[1]));
    view.appendChild(direction(T("The Hour ends in silence: no Benedicamus Domino, no antiphon of Our Lady.")));
    return view;
  }

  /* ---------- Office of the Dead (All Souls, 2 Nov; Rubrics 1960; from DO Sancti/11-02 + Commune C9) ---------- */
  var LIBERA_ME = ["R. Líbera me, Dómine, de morte ætérna in die illa treménda:", "* Quando cæli movéndi sunt et terra: * Dum véneris iudicáre sǽculum per ignem.",
    "V. Tremens factus sum ego, et tímeo, dum discússio vénerit, atque ventúra ira.",
    "R. Quando cæli movéndi sunt et terra.", "V. Dies illa, dies iræ, calamitátis et misériæ, dies magna et amára valde.",
    "R. Dum véneris iudicáre sǽculum per ignem.", "V. Réquiem ætérnam dona eis, Dómine: et lux perpétua lúceat eis.",
    "R. Líbera me, Dómine, de morte ætérna in die illa treménda: quando cæli movéndi sunt et terra: dum véneris iudicáre sǽculum per ignem."];
  var DEF = {
    laudes: [["Exsultábunt Dómino * ossa humiliáta.", 50], ["Exáudi, Dómine, * oratiónem meam: ad te omnis caro véniet.", 64],
      ["Me suscépit * déxtera tua, Dómine.", 62], ["A porta ínferi * érue, Dómine, ánimam meam.", "222"], ["Omnis spíritus * laudet Dóminum.", 150]],
    vesperae: [["Placébo Dómino * in regióne vivórum.", 114], ["Heu mihi, Dómine, * quia incolátus meus prolongátus est.", 119],
      ["Dóminus custódit te ab omni malo: * custódiat ánimam tuam Dóminus.", 120], ["Si iniquitátes * observáveris, Dómine: Dómine, quis sustinébit?", 129],
      ["Ópera * mánuum tuárum, Dómine, ne despícias.", 137]],
    prima: [87, 27, 31], tertia: ["37(1-11)", "37(12-23)", 55], sexta: [69, 84, 85],
    nona: ["101(1-13)", "101(14-23)", "101(24-29)"], completorium: [122, 141, 142],
    vers: "V. Audívi vocem de cælo dicéntem mihi.<br>R. Beáti mórtui qui in Dómino moriúntur.",
    bened: "Ego sum * resurréctio et vita: qui credit in me, étiam si mórtuus fúerit, vivet; et omnis qui vivit et credit in me, non moriétur in ætérnum.",
    magn: "Omne * quod dat mihi Pater, ad me véniet: et eum qui venit ad me, non eíciam foras.",
    fidelium: "Fidélium, Deus, ómnium Cónditor et Redémptor, animábus famulórum famularúmque tuárum remissiónem cunctórum tríbue peccatórum: ut indulgéntiam, quam semper optavérunt, piis supplicatiónibus consequántur: Qui vivis et regnas cum Deo Patre, in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. <span class='rub-vr'>℟</span>. Amen.",
    supplices: "Súpplices, Dómine, pro animábus ómnium famulórum famularúmque tuárum preces effúndimus: ut, quidquid conversatióne contraxérunt humána, clemens indúlgeas, et pœnis eórum finem benígnus impónas. Per Dóminum nostrum Iesum Christum, Fílium tuum: qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. <span class='rub-vr'>℟</span>. Amen.",
    veniae: "Deus, véniæ largítor et humánæ salútis amátor: quǽsumus cleméntiam tuam; ut ánimas ómnium fidélium qui ex hoc sǽculo transiérunt, beáta María semper Vírgine intercedénte cum ómnibus Sanctis tuis, ad perpétuæ beatitúdinis consórtium perveníre concédas. Per Christum Dóminum nostrum. <span class='rub-vr'>℟</span>. Amen.",
    propitiare: "Propitiáre, quǽsumus, Dómine, animábus ómnium famulórum famularúmque tuárum, pro quibus maiestátem tuam supplíciter exorámus: ut, per hæc piæ deprecatiónis offícia, perveníre mereántur ad réquiem sempitérnam. Per Dóminum nostrum Iesum Christum, Fílium tuum: qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. <span class='rub-vr'>℟</span>. Amen."
  };
  function buildDefunctHour(hourKey, li) {
    var meta = HOURS[hourKey];
    var view = el("div", "office-hour");
    view.appendChild(el("h2", "office-hour__title", meta.lat + " <span class='muted'>· " + T(meta.en) + "</span>"));
    view.appendChild(direction(T("Office of the Dead: the Hour begins at once with the psalms, without Deus in adiutorium or hymn; each psalm ends with Requiem aeternam instead of Gloria Patri.")));
    var c = ORD.compline || {};
    if (hourKey === "completorium") {
      view.appendChild(section("Confíteor", "Confession"));
      view.appendChild(direction(T("Compline begins at once with the Confiteor; there is no blessing, short lesson or examination.")));
      if (c.examen) {
        var exRest = c.examen.split("<br>").slice(1).join("<br>");
        if (exRest) view.appendChild(block(null, rubricate(exRest)));
      }
    }
    var major = hourKey === "laudes" || hourKey === "vesperae";
    view.appendChild(section("Psalmódia", major ? "Psalms — of the Office of the Dead" : "Psalms — of the Office of the Dead, without antiphon"));
    var sec = el("div", "off-psalms");
    if (major) {
      DEF[hourKey].forEach(function (e) {
        var a = e[0], n = e[1], am = modeOf(a), ad = diffOf(a);
        sec.appendChild(antLine(a));
        if (LAUDES2_CANT[String(n)] && String(n) === "222") sec.appendChild(renderCanticle(LAUDES2_CANT["222"][0], LAUDES2_CANT["222"][1], CANT[LAUDES2_CANT["222"][0]], false, am, ad));
        else sec.appendChild(renderPsalm(n, null, true, am, ad));
        sec.appendChild(antLine(a));
      });
    } else {
      DEF[hourKey].forEach(function (n) { sec.appendChild(renderPsalm(n, null, true)); });
    }
    view.appendChild(sec);
    if (hourKey === "completorium" && c.nunc_dimittis) {
      var ndv = A(c.nunc_dimittis).filter(function (v) { return !/^(Gl[oó]ria Patri|Sicut erat)/i.test(String(v)); });
      view.appendChild(section("Canticum Simeónis", "Nunc dimittis — Luc. 2"));
      view.appendChild(renderCanticle("Simeónis", "Luc. 2, 29-32", ndv, false));
    }
    if (major) {
      var gospel = hourKey === "laudes" ? "Benedictus" : "Magnificat", gAnt = hourKey === "laudes" ? DEF.bened : DEF.magn;
      view.appendChild(versicleBlock(DEF.vers));
      view.appendChild(section(gospel === "Benedictus" ? "Canticum Zacharíæ" : "Canticum B. Maríæ Vírginis",
        gospel === "Benedictus" ? "Benedictus — Luc. 1" : "Magnificat — Luc. 1"));
      view.appendChild(antLine(gAnt));
      view.appendChild(renderCanticle(gospel, gospel === "Benedictus" ? "Luc. 1, 68-79" : "Luc. 1, 46-55",
        A(CANT[gospel]).filter(function (v) { return !/^(Gl[oó]ria Patri|Sicut erat)/i.test(String(v)); }), false, modeOf(gAnt), diffOf(gAnt)));
      view.appendChild(antLine(gAnt));
    }
    view.appendChild(section("Preces", "Prayers for the dead"));
    view.appendChild(secretoBlock(PATER_SECRETO));
    view.appendChild(versicleBlock("V. Et ne nos indúcas in tentatiónem.<br>R. Sed líbera nos a malo."));
    view.appendChild(versicleBlock("V. A porta ínferi.<br>R. Erue, Dómine, ánimas eórum.<br>V. Requiéscant in pace.<br>R. Amen.<br>" +
      "V. Dómine, exáudi oratiónem meam.<br>R. Et clamor meus ad te véniat." +
      (ROLE === "priest" ? "<br>V. Dóminus vobíscum.<br>R. Et cum spíritu tuo." : "")));
    view.appendChild(section("Oratio", "Collect"));
    var orem = "<span class='rub-vr'>℣</span>. Orémus.<br>";
    if (hourKey === "prima") {
      view.appendChild(block(null, rubricate(orem + DEF.supplices)));
      view.appendChild(direction(T("Where the Martyrology is read, it follows here.")));
      view.appendChild(versicleBlock("V. In memória ætérna erunt iusti.<br>R. Ab auditióne mala non timébunt."));
      view.appendChild(block(null, rubricate(orem + DEF.veniae)));
    } else if (hourKey === "completorium") {
      view.appendChild(block(null, rubricate(orem + DEF.propitiare)));
    } else {
      view.appendChild(block(null, rubricate(orem + DEF.fidelium)));
    }
    view.appendChild(section("Conclusio", "Conclusion"));
    view.appendChild(versicleBlock("V. Réquiem ætérnam dona eis, Dómine.<br>R. Et lux perpétua lúceat eis.<br>V. Requiéscant in pace.<br>R. Amen."));
    view.appendChild(direction(T(hourKey === "completorium" ? "Compline ends here: no blessing and no antiphon of Our Lady." : "The Hour ends here: no Benedicamus Domino and no Fidelium animæ.")));
    return view;
  }

  function buildGenericHour(hourKey, li) {
    // First Vespers of a feast falls on the preceding evening — swap in the feast's office.
    if (hourKey === "vesperae") { var _fv = firstVespersFor(li); if (_fv) li = fvLi(li, _fv); }
    var meta = HOURS[hourKey];
    var view = el("div", "office-hour");
    view.appendChild(el("h2", "office-hour__title", meta.lat + " <span class='muted'>· " + T(meta.en) + "</span>"));
    if (li.firstVespers) view.appendChild(direction(T("First Vespers of tomorrow's feast:") + " " + li.feast + ". " + T("Its proper collect and Magnificat antiphon are shown; where the feast has no Common, the ferial psalms are used.")));
    var scheme = SCHEME[hourKey];
    var psalms = A(scheme ? (scheme[li.weekdayKey] || scheme.all) : null);
    if (psalms.length) {
      view.appendChild(section("Introductio", "Opening"));
      view.appendChild(direction("The Pater noster and Ave Maria are said silently; then the versicle aloud."));
      view.appendChild(secretoBlock(
        "Pater noster, qui es in cælis, sanctificétur nomen tuum: advéniat regnum tuum: fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum cotidiánum da nobis hódie: et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris: et ne nos indúcas in tentatiónem: sed líbera nos a malo. Amen.<br>" +
        "Ave María, grátia plena, Dóminus tecum: benedícta tu in muliéribus, et benedíctus fructus ventris tui Iesus. Sancta María, Mater Dei, ora pro nobis peccatóribus, nunc et in hora mortis nostræ. Amen."));
      view.appendChild(versicleBlock(
        "V. ✠ Deus, in adiutórium meum inténde.<br>R. Dómine, ad adiuvándum me festína."));
      view.appendChild(gloriaBlock(li));
      var hy = (ORD.hours || {})[hourKey];
      if (hy && hy.hymn && !easterOct(li)) {
        view.appendChild(section("Hymnus", "Hymn — " + hy.hymnName));
        view.appendChild(hymnBlock(hy.hymn));
      }
      // On a feast, use the festal psalm scheme + the Common's psalm antiphons.
      // Festal psalmody: keyed by the feast's Common, or by the feast key itself for the
      // movable feasts of the Lord (Trinity, Corpus Christi, Sacred Heart, Christ the King).
      // The feast's own antiphons (by MM-DD) win over its Common's; Second Vespers take the
      // feast's [Ant Vespera 3] where it has one.
      // 29–31 Dec are days within the Christmas octave: Lauds and Vespers as on Christmas Day.
      var octXmas = !li.feast && li.date.getMonth() === 11 && li.date.getDate() >= 29;
      var fpP = ((li.feast || octXmas) && (hourKey === "laudes" || hourKey === "vesperae")) ? (FESTAL[octXmas ? "12-25" : li.feastKey] || null) : null;
      if (!fpP && (hourKey === "laudes" || hourKey === "vesperae")) fpP = temporalFestal(li, hourKey);
      var fpC = (li.feast && (hourKey === "laudes" || hourKey === "vesperae")) ? (FESTAL[li.feastCommon] || null) : null;
      var fp = fpP || fpC;
      var fpAnts = null, fpPs = null;
      if (fp) {
        var pick = function (o) {
          if (!o) return null;
          if (hourKey === "laudes") return o.lAnts ? [o.lAnts, o.lPs] : null;
          if (!li.firstVespers && o.v3Ants) return [o.v3Ants, o.v3Ps];
          return o.vAnts ? [o.vAnts, o.vPs] : null;
        };
        var gotP = pick(fpP), got = gotP || pick(fpC);
        if (got) { fpAnts = got[0]; fpPs = got[1]; }
        var pickedP = gotP ? gotP[0] : null;
      }
      var useFestal = fpAnts && fpAnts.length && fpPs && fpPs.length;
      view.appendChild(section("Psalmódia", useFestal ? ("Psalms — festal, " + (fpP && fpAnts === pickedP ? "proper" : (li.feastCommon ? "of the Common" : "proper"))) : "Psalms — 1960 ferial cycle, " + li.weekdayLat));
      var sec = el("div", "off-psalms");
      var fer = A((FERIAL[hourKey] || {})[li.weekdayKey]);
      if (useFestal) {
        // Festal Lauds/Vespers: the Sunday psalms (or proper) under the Common's antiphons.
        fpPs.forEach(function (pn, i) {
          var a = fpAnts[i], am = modeOf(a), ad = diffOf(a);
          sec.appendChild(antLine(a));
          if (pn === "cant") sec.appendChild(renderCanticle("Trium Puerorum", "Dan. 3, 57-88", CANT["Trium Puerorum"], true, am, ad));
          else sec.appendChild(renderPsalm(pn, null, true, am, ad));
        });
      } else if (fer.length) {
        // Ferial Lauds/Vespers: each psalm has its own proper antiphon (validated vs DO).
        var seen = {};
        if (hourKey === "laudes") fer = laudesPsalmody(li, fer);
        else if (hourKey === "vesperae") {
          var va = vesperAnts(li);
          if (va) fer = fer.map(function (x, i) { var o = {}; for (var k in x) o[k] = x[k]; if (va[i]) o.a = va[i]; return o; });
        }
        if (noAlleluiaTime(li, hourKey)) fer = fer.map(function (x) { var o = {}; for (var k in x) o[k] = x[k]; o.a = dropAlleluia(o.a); return o; });
        fer.forEach(function (e) {
          var em = modeOf(e.a), ed = diffOf(e.a);
          if (e.a) sec.appendChild(antLine(e.a));
          if (e.cant) {
            sec.appendChild(renderCanticle(e.cant, e.ref, CANT[e.cant], !!NO_GLORIA_CANT[e.cant], em, ed));
          } else if (e.d) {
            // A divided psalm (Ps 135, 138, 143, 144): each division is prayed as its own
            // portion under its own antiphon, with its own Gloria. (Previously the first
            // division rendered the whole psalm and the later ones only a bare title.)
            sec.appendChild(renderPsalm(e.n + "(" + e.d + ")", null, true, em, ed));
          } else {
            sec.appendChild(renderPsalm(e.n, null, true, em, ed));
            seen[e.n] = true;
          }
        });
      } else {
        // Little Hours: a single ferial antiphon over the Hour's psalms.
        var lAnt = littleHourAnt(li, hourKey) || (LITTLE[hourKey] || {})[li.weekdayKey] ||
          (hourKey === "prima" && TANT.prima ? TANT.prima[li.weekdayKey] : null);
        var fma = festalMinorAnts(li);
        if (easterOct(li)) {
          // Easter week: the Sunday psalms, without antiphon.
          lAnt = null;
          psalms = A((SCHEME[hourKey] || {}).sun);
          if (hourKey === "prima") psalms = psalms.map(function (n) { return String(n) === "117" ? "53" : n; });
        } else if (fma && fma[LH_IDX[hourKey]]) {
          lAnt = fma[LH_IDX[hourKey]];
          psalms = A((SCHEME[hourKey] || {}).sun);
          if (hourKey === "prima") psalms = psalms.map(function (n) { return String(n) === "117" ? "53" : n; });
        }
        if (noAlleluiaTime(li, hourKey)) lAnt = dropAlleluia(lAnt);
        // Sunday Prime on a Lauds-II Sunday (Septuagesima to Lent): Ps 117, now at Lauds, gives way to Ps 53.
        if (hourKey === "prima" && li.weekdayIndex === 0 && laudesScheme(li) === 2) psalms = psalms.map(function (n) { return String(n) === "117" ? "53" : n; });
        var lm = modeOf(lAnt), ld = diffOf(lAnt);
        if (lAnt) sec.appendChild(antLine(lAnt));
        // Pass the raw spec: the Little Hours pray portions ("118(1-16)"), which renderPsalm parses.
        psalms.forEach(function (n) { sec.appendChild(renderPsalm(n, null, true, lm, ld)); });
        if (lAnt) sec.appendChild(antLine(lAnt));
      }
      view.appendChild(sec);
      // Athanasian Creed (Symbolum "Quicúmque") at Prime — under Rubrics 1960 only on Trinity Sunday
      // (the First Sunday after Pentecost), said after the psalmody before the little chapter.
      if (hourKey === "prima" && li.collectKey === "pent-1" && li.weekdayIndex === 0 && hy && hy.athanasian) {
        view.appendChild(section("Symbolum Athanasianum", "Athanasian Creed"));
        view.appendChild(direction("Said only today, the feast of the Most Holy Trinity."));
        view.appendChild(block(null, rubricate(hy.athanasian)));
      }
      view.appendChild(section("Capítulum · Responsórium breve", "Little chapter · responsory"));
      var lvChap = (hourKey === "laudes" || hourKey === "vesperae") ? chapterFor(li, hourKey) : null;
      var haec = easterOct(li);
      if (haec) {
        view.appendChild(direction(T("In Easter week the antiphon Hæc dies is said in place of the chapter, and the hymn is omitted.")));
        view.appendChild(antLine(HAEC_DIES));
      } else if (hourKey === "prima" && hy && hy.chapter) {
        // Prime: fixed chapter (Regi sæculórum) + short responsory (Christe Fili Dei vivi) + versicle.
        view.appendChild(block(hy.chapterRef ? "Capitulum — " + hy.chapterRef : null, rubricate(hy.chapter + "<br>R. Deo grátias.")));
        var pr = primeResp(li, hy);
        if (pr.resp) view.appendChild(respBlock(pr.resp));
        if (pr.vers) view.appendChild(versicleBlock(pr.vers));
      } else if (hy && hy.chapter && feastMinor(li, hourKey)) {
        // A feast's Little Hour: its own (or its Common's) chapter, brief responsory, versicle.
        var fmn = feastMinor(li, hourKey);
        view.appendChild(block(fmn.chap.ref ? "Capitulum — " + fmn.chap.ref : null, rubricate(fmn.chap.text + "<br>R. Deo grátias.")));
        view.appendChild(respBlock(brGloria(fmn.resp, li)));
        view.appendChild(versicleBlock(fmn.vers));
      } else if (hy && hy.chapter && (!li.feast || /^In Vigilia/.test(li.feast) || (li.tempFeast && !isTriduum(li)))) {
        // Little Hour (Terce/Sext/None) on a non-feast day: chapter (seasonal when we have
        // it, else per annum), brief responsory, versicle.
        var lhr = LITTLEHR[hourKey] && LITTLEHR[hourKey][lhSeason(li)];
        var lhChap = lhr && lhr.chap;
        if (lhChap) view.appendChild(block(lhChap.ref ? "Capitulum — " + lhChap.ref : null, rubricate(lhChap.text + "<br>R. Deo grátias.")));
        else view.appendChild(block(hy.chapterRef ? "Capitulum — " + hy.chapterRef : null, rubricate(hy.chapter + "<br>R. Deo grátias.")));
        if (lhr && lhr.resp) view.appendChild(respBlock(brGloria(lhr.resp, li)));
        if (lhr && lhr.vers) view.appendChild(versicleBlock(lhr.vers));
        else if (hy.versicle) view.appendChild(versicleBlock(hy.versicle));
      } else if (lvChap && lvChap.text) {
        // Little chapter at Lauds/Vespers, temporal (per annum or seasonal).
        view.appendChild(block(lvChap.ref ? "Capitulum — " + lvChap.ref : null, rubricate(lvChap.text + "<br>R. Deo grátias.")));
      } else {
        view.appendChild(direction("The little chapter and brief responsory for this Hour are proper — they change with the day and season, and are being wired in from the propers next."));
      }
      // Ferial hymn (Lauds/Vespers, per annum): after the little chapter, before the
      // gospel canticle. Roman "alme" forms; on Sundays/feasts the hymn is proper (to come).
      if ((hourKey === "laudes" || hourKey === "vesperae") && !haec) {
        var hk = hourKey === "laudes" ? "laudes" : "vespera";
        var htext = null, satNote = false, lvh = lvProper(li, hourKey);
        if (lvh && lvh.hymn) {
          htext = lvh.hymn;
        } else if (li.feast && !(li.tempFeast && !isTriduum(li))) {
          // A feast draws its hymn from its Common (Apostles, Martyr, BVM, …), or — for the
          // movable feasts of the Lord — from its proper hymn in movable_propers.
          if (li.feastCommon && COMMONS[li.feastCommon]) htext = COMMONS[li.feastCommon][hk === "laudes" ? "hymnL" : "hymnV"];
          else if (li.feastKey && MOVPROP[li.feastKey]) htext = MOVPROP[li.feastKey][hk === "laudes" ? "hymnL" : "hymnV"];
        } else {
          // Green time and Septuagesima use the per-weekday cycle; the penitential and
          // Paschal seasons use a single seasonal hymn.
          var perAnnumH = li.color === "green" || li.season === "Septuagesima";
          if (perAnnumH) {
            htext = HYMNS[hk] && HYMNS[hk][li.weekdayKey];
            if (hourKey === "vesperae" && li.weekdayKey === "sat") satNote = true;
          } else {
            var sk = li.season === "Adventus" ? "adv" : li.season === "Quadragesima" ? "quad" :
              li.season === "Tempus Passionis" ? "quad5" : li.season === "Tempus Paschale" ? "pasch" : null;
            if (sk && HYMNS.seasonal && HYMNS.seasonal[sk]) htext = HYMNS.seasonal[sk][hk];
          }
        }
        if (htext) {
          view.appendChild(section("Hymnus", "Hymn"));
          if (satNote) view.appendChild(direction("Saturday Vespers is the First Vespers of the coming Sunday."));
          view.appendChild(hymnBlock(htext));
        }
      }
      // Brief versicle after the hymn (temporal Lauds/Vespers).
      var lvVers = (haec || (hourKey !== "laudes" && hourKey !== "vesperae")) ? null : versicleFor(li, hourKey);
      if (lvVers) view.appendChild(versicleBlock(lvVers));
      // Gospel canticle: Benedictus at Lauds, Magnificat at Vespers.
      var gospel = hourKey === "laudes" ? "Benedictus" : hourKey === "vesperae" ? "Magnificat" : null;
      if (gospel && A(CANT[gospel]).length) {
        view.appendChild(section(gospel === "Benedictus" ? "Canticum Zacharíæ" : "Canticum B. Maríæ Vírginis",
          gospel === "Benedictus" ? "Benedictus — Luc. 1" : "Magnificat — Luc. 1"));
        // Ferial gospel-canticle antiphon (per annum weekdays). On Sundays and feasts
        // the antiphon is proper (from the day itself) and is supplied by the calendar layer.
        var gAnt = (gospel === "Benedictus" && isBvmSat(li)) ? (li.paschal ? BVMSAT.pasch : BVMSAT.bened) : temporalGospelAnt(li, gospel);
        if (gAnt) {
          // Temporal proper (O antiphon, First Vespers of Sunday, or the day's own).
        } else if (li.firstVespers && gospel === "Magnificat" && (function () {
            var nd = (TANT.days || {})[tKeyOf(addDays(li.date, 1))];
            return nd && nd.m1 && liturgical(addDays(li.date, 1)).feastKey === li.feastKey && !/^\d\d-\d\d$/.test(li.feastKey || "") ? (gAnt = nd.m1) : null;
          })()) {
          // First Vespers of a movable feast (Ascension, Pentecost, Trinity, Corpus Christi…).
        } else if (li.firstVespers && FIRSTVESP && FIRSTVESP[li.feastKey] && FIRSTVESP[li.feastKey].mag) {
          // Proper First Vespers Magnificat antiphon.
          gAnt = FIRSTVESP[li.feastKey].mag;
        } else if (li.feast && li.feastKey && MOVPROP[li.feastKey]) {
          // Movable feast of the Lord (Trinity, Corpus Christi, Sacred Heart, Christ the King).
          gAnt = MOVPROP[li.feastKey][gospel === "Benedictus" ? "b" : "mg"];
        } else if (li.feast && li.feastKey && SANCT_G.antiphons && SANCT_G.antiphons[li.feastKey]) {
          // Proper gospel antiphon of the feast (major feasts).
          gAnt = SANCT_G.antiphons[li.feastKey][gospel === "Benedictus" ? "b" : "mg"];
        } else if (li.feast && li.feastCommon && COMMONS[li.feastCommon] && COMMONS[li.feastCommon].ben) {
          // Lesser feast: gospel antiphon from its Common.
          gAnt = COMMONS[li.feastCommon][gospel === "Benedictus" ? "ben" : "mag"];
        } else if (!li.feast || /^In Vigilia/.test(li.feast)) {
          // (A vigil without its own antiphon takes the feria's.)
          if (li.isSunday && li.sundayKey && SUNDAY_G.antiphons && SUNDAY_G.antiphons[li.sundayKey]) {
            // Proper Sunday antiphon, from the day's own Gospel.
            gAnt = SUNDAY_G.antiphons[li.sundayKey][gospel === "Benedictus" ? "b" : "mg"];
          } else if ((li.color === "green" || li.season === "Septuagesima" || /^In Vigilia/.test(li.feast || "")) && !li.isSunday && TEMPORAL.ferialGospel) {
            var gset = gospel === "Benedictus" ? TEMPORAL.ferialGospel.benedictus : TEMPORAL.ferialGospel.magnificat;
            if (gset) gAnt = gset[li.weekdayKey];
          }
        }
        if (gAnt) {
          view.appendChild(direction("The sign of the cross is made at the opening words; the antiphon is said before and, doubled, after the canticle."));
          view.appendChild(antLine(gAnt));
          view.appendChild(renderCanticle(gospel, gospel === "Benedictus" ? "Luc. 1, 68-79" : "Luc. 1, 46-55", CANT[gospel], false, modeOf(gAnt), diffOf(gAnt)));
          view.appendChild(antLine(gAnt));
        } else {
          view.appendChild(direction("Its antiphon is proper to the day (from the Sunday or feast) — supplied by the calendar layer, to come. The sign of the cross is made at the opening words."));
          view.appendChild(renderCanticle(gospel, gospel === "Benedictus" ? "Luc. 1, 68-79" : "Luc. 1, 46-55", CANT[gospel]));
        }
      }
      // Ferial preces (kneeling) before the collect, on penitential ferias.
      if (precesApply(li, hourKey) && PRECES.feriales) {
        view.appendChild(section("Preces feriales", "Ferial Preces"));
        view.appendChild(direction("Said kneeling. The collect of the day follows."));
        view.appendChild(block(null, rubricate(PRECES.feriales)));
      }
      view.appendChild(section("Oratio · Conclusio", "Collect · Conclusion"));
      var col = null, primeColl = hourKey === "prima" && hy && hy.collect;
      if (primeColl) {
        col = hy.collect;                     // Prime's own fixed collect
      } else if (isBvmSat(li) && hourKey !== "vesperae") {
        col = BVMSAT.oratio;
      } else if (!li.feast && !li.isSunday && (li.season === "Quadragesima" || li.season === "Tempus Passionis") &&
                 ((TANT.days || {})[tKeyOf(li.date)] || {}).o2 && !(hourKey === "vesperae" && sundayFirstVespers(li))) {
        // Lenten ferias: the collect of the day; at Vespers the "oratio super populum".
        var ldo = TANT.days[tKeyOf(li.date)];
        col = (hourKey === "vesperae" && ldo.o3) ? ldo.o3 : ldo.o2;
      } else if (li.feastCollect) {
        col = li.feastCollect;
      } else if (li.collectKey && TEMPORAL.collects) {
        var sfvC = hourKey === "vesperae" ? sundayFirstVespers(li) : null;
        var ck = ((sfvC && sfvC.li.collectKey) || li.collectKey).split("-"), cg = TEMPORAL.collects[ck[0]];
        if (cg) col = cg[ck.slice(1).join("-")];
      }
      var conclusion = "V. Dominus vobiscum. R. Et cum spiritu tuo.<br>" +
        "V. Benedicámus Dómino. R. Deo grátias." +
        (hourKey === "prima" ? "" : "<br>V. Fidélium ánimæ per misericórdiam Dei requiéscant in pace. R. Amen.");
      if (col) {
        if (!primeColl && li.feast) view.appendChild(direction("The proper collect of the feast."));
        else if (!primeColl && isBvmSat(li) && hourKey !== "vesperae") view.appendChild(direction("Saturday of Our Lady: the collect of the Blessed Virgin."));
        else if (!primeColl && sfvC && sfvC.li.collectKey) view.appendChild(direction("First Vespers of Sunday: the collect of tomorrow's Sunday."));
        else if (!primeColl && !li.isSunday) view.appendChild(direction(
          (li.season === "Quadragesima" || li.season === "Tempus Passionis")
            ? (hourKey === "vesperae" ? "In Lent and Passiontide each weekday has its own proper collect; at Vespers it is the prayer over the people." : "In Lent and Passiontide each weekday has its own proper collect.")
            : "On a feria the collect is that of the preceding Sunday."));
        view.appendChild(block(null, rubricate(roleize(
          "V. Dominus vobiscum. R. Et cum spiritu tuo.<br>Orémus.<br>" + col + "<br>" +
          (TEMPORAL.conclusion || "Per Dóminum nostrum Iesum Christum. R. Amen.")))));
      }
      // Commemoration of an impeded feast (Rubrics 1960): a III-class feast on a privileged
      // feria (Lent, 17–23 Dec, Ember days) or a II-class feast on a Sunday, at Lauds and
      // Vespers; and the Seven Sorrows of Our Lady on Friday of Passion week.
      var cmm = (hourKey === "laudes" || hourKey === "vesperae") ? impededCommem(li, hourKey) : null;
      if (cmm) {
        view.appendChild(section("Commemoratio", "Commemoration"));
        view.appendChild(direction(T("Commemoration of") + " " + cmm.n + "."));
        var cb = "";
        if (cmm.a) cb += "Ant. " + antPlain(cmm.a) + "<br>";
        if (cmm.v) cb += (li.paschal ? String(cmm.v).split("<br>").map(function (x) { return /allel/i.test(x) ? x : x.replace(/[.,;:]?\s*$/, ", allelúia."); }).join("<br>") : cmm.v) + "<br>";
        cb += "Orémus.<br>" + cmm.o + "<br>" + (cmm.qv ? "Qui vivis et regnas cum Deo Patre, in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. R. Amen." : (TEMPORAL.conclusion || "Per Dóminum nostrum Iesum Christum. R. Amen."));
        view.appendChild(block(null, rubricate(roleize(cb))));
      }
      // Commemoration of a IV-class feast (former Simplex) — at Lauds only, on a free feria.
      if (hourKey === "laudes" && !li.feast && !li.isSunday && !easterOct(li) && !isTriduum(li) && !cmm) {
        var cm = COMM[li.iso.slice(5)];
        if (cm && cm.o) {
          view.appendChild(section("Commemoratio", "Commemoration — at Lauds only"));
          view.appendChild(direction(T("Commemoration of") + " " + cm.n + " — " + T("a IV-class feast, kept as a commemoration; its antiphon and versicle from the Common, then its collect.")));
          var cset = cm.c && COMM._ant && COMM._ant[cm.c];
          var cbody = "";
          if (cset) {
            var cva = li.paschal ? function (x) { return /allel/i.test(x) ? x : String(x).replace(/[.,;:]?\s*$/, ", allelúia."); } : function (x) { return x; };
            cbody += "Ant. " + antPlain(li.paschal ? paschalAnt(cset.a) : cset.a) + "<br>V. " + cva(cset.v) + "<br>R. " + cva(cset.r) + "<br>";
          }
          cbody += "Orémus.<br>" + cm.o + "<br>" + (TEMPORAL.conclusion || "Per Dóminum nostrum Iesum Christum. R. Amen.");
          view.appendChild(block(null, rubricate(roleize(cbody))));
        }
      }
      view.appendChild(block(null, rubricate(roleize(conclusion))));
      if (primeColl && hy.pretiosa) {
        // The little chapter-office (Pretiosa) that follows Prime in choir.
        view.appendChild(section("Pretiósa", "Martyrology & chapter office"));
        view.appendChild(direction("In choir the Martyrology of the day is read here, then:"));
        view.appendChild(versicleBlock("V. Pretiósa in conspéctu Dómini.<br>R. Mors Sanctórum eius."));
        view.appendChild(block(null, rubricate("Sancta María et omnes Sancti intercédant pro nobis ad Dóminum, ut nos mereámur ab eo adiuvári et salvári, qui vivit et regnat in sǽcula sæculórum. <span class='rub-vr'>℟</span>. Amen.")));
        view.appendChild(versicleBlock("V. Deus, in adiutórium meum inténde.<br>R. Dómine, ad adiuvándum me festína."));
        view.appendChild(direction("Said three times; then:"));
        view.appendChild(block(null, rubricate(GLORIA2_STD.map(function (g) { return g.replace(" * ", " "); }).join(" ") + "<br>Kýrie, eléison. Christe, eléison. Kýrie, eléison.")));
        view.appendChild(secretoBlock(PATER_SECRETO));
        view.appendChild(versicleBlock("V. Et ne nos indúcas in tentatiónem.<br>R. Sed líbera nos a malo."));
        view.appendChild(versicleBlock("V. Réspice in servos tuos, Dómine, et in ópera tua, et dírige fílios eórum.<br>R. Et sit splendor Dómini Dei nostri super nos, et ópera mánuum nostrárum dírige super nos, et opus mánuum nostrárum dírige."));
        view.appendChild(block(null, rubricate(GLORIA2_STD.map(function (g) { return g.replace(" * ", " "); }).join(" ") + "<br>Orémus.<br>Dirígere et sanctificáre, régere et gubernáre dignáre, Dómine Deus, Rex cæli et terræ, hódie corda et córpora nostra, sensus, sermónes et actus nostros in lege tua, et in opéribus mandatórum tuórum: ut hic et in ætérnum, te auxiliánte, salvi et líberi esse mereámur, Salvátor mundi: Qui vivis et regnas in sǽcula sæculórum. <span class='rub-vr'>℟</span>. Amen.")));
        view.appendChild(section("Lectio brevis", "Short lesson"));
        view.appendChild(versicleBlock("V. Iube, domne, benedícere."));
        view.appendChild(block("Benedictio", rubricate("Dies et actus nostros in sua pace dispónat Dóminus omnípotens. <span class='rub-vr'>℟</span>. Amen.")));
        var lb = PRIME_LB[primeSeason(li) || "pa"] || PRIME_LB.pa;
        view.appendChild(block("Lectio brevis — " + lb[0], rubricate(lb[1] + "<br>V. Tu autem, Dómine, miserére nobis. <span class='rub-vr'>℟</span>. Deo grátias.")));
        view.appendChild(versicleBlock("V. Adiutórium nostrum ✠ in nómine Dómini.<br>R. Qui fecit cælum et terram.<br>V. Benedícite.<br>R. Deus."));
        view.appendChild(block("Benedictio", rubricate("Dóminus nos benedícat, ✠ et ab omni malo deféndat, et ad vitam perdúcat ætérnam. Et fidélium ánimæ per misericórdiam Dei requiéscant in pace. <span class='rub-vr'>℟</span>. Amen.")));
      }
    } else {
      view.appendChild(el("p", "office-todo",
        "No psalter data yet for " + meta.en + " on " + li.weekdayLat + "."));
    }
    return view;
  }

  var HOURS = {
    matutinum: { lat: "Matutinum", en: "Matins" },
    laudes:    { lat: "Laudes", en: "Lauds" },
    prima:     { lat: "Prima", en: "Prime" },
    tertia:    { lat: "Tertia", en: "Terce" },
    sexta:     { lat: "Sexta", en: "Sext" },
    nona:      { lat: "Nona", en: "None" },
    vesperae:  { lat: "Vesperae", en: "Vespers" },
    completorium: { lat: "Completorium", en: "Compline" }
  };
  var HOUR_ORDER = ["matutinum", "laudes", "prima", "tertia", "sexta", "nona", "vesperae", "completorium"];

  /* ---------- app ---------- */
  function init() {
    var root = document.getElementById("office-app");
    if (!root) return;
    var dateEl = document.getElementById("office-date");
    var navEl = document.getElementById("office-hours");
    var viewEl = document.getElementById("office-view");

    var current = new Date();
    // allow ?date=YYYY-MM-DD override
    var m = location.search.match(/date=(\d{4})-(\d{2})-(\d{2})/);
    if (m) current = new Date(+m[1], +m[2] - 1, +m[3]);

    var li = liturgical(current);
    var activeHour = currentHourKey(new Date());   // open to the Hour for the current time

    function localDate() {
      try { return new Intl.DateTimeFormat(LANG === "en" ? "en-US" : LANG, { weekday: "long", year: "numeric", month: "long", day: "numeric" }).format(li.date); }
      catch (e) { return li.englishDate; }
    }
    function renderBanner() {
      setLitColor(li.color);
      dateEl.innerHTML =
        '<div class="office-date__pill office-color--' + li.color + '">' + T(li.color) + '</div>' +
        '<div><div class="office-date__lat">' + li.title + "</div>" +
        '<div class="office-date__en">' + localDate() + " &mdash; " +
        (li.feast ? T(li.feastEn || (({ 1: "First", 2: "Second", 3: "Third" }[li.feastRank] || "Third") + " class feast")) + (li.feastEn ? "" : " · " + T(li.seasonEn))
          : T(li.seasonEn) + (li.weekRoman ? " · " + T("week") + " " + li.weekRoman : "") + (li.paschal ? " (" + T("Paschaltide") + ")" : "")) +
        "</div></div>";
    }
    renderBanner();

    // Date picker — browse the office for any day (not just today).
    var pick = el("div", "office-datepick");
    pick.innerHTML =
      '<button class="office-datenav" data-nav="-1" title="' + T("Previous day") + '" aria-label="' + T("Previous day") + '">&lsaquo;</button>' +
      '<input type="date" class="office-dateinput" value="' + li.iso + '">' +
      '<button class="office-datenav" data-nav="1" title="' + T("Next day") + '" aria-label="' + T("Next day") + '">&rsaquo;</button>' +
      '<button class="office-datenav office-datenav--today" data-nav="today">' + T("Today") + '</button>';
    pick.querySelector(".office-dateinput").onchange = function () {
      if (this.value) location.href = location.pathname + "?date=" + this.value;
    };
    Array.prototype.forEach.call(pick.querySelectorAll(".office-datenav"), function (b) {
      b.onclick = function () {
        var nav = b.getAttribute("data-nav");
        if (nav === "today") { location.href = location.pathname; return; }
        var d = new Date(current.getTime()); d.setDate(d.getDate() + parseInt(nav, 10));
        location.href = location.pathname + "?date=" + fmtISO(d);
      };
    });
    if (navEl && navEl.parentNode) navEl.parentNode.insertBefore(pick, navEl);

    // hour nav
    navEl.innerHTML = "";
    HOUR_ORDER.forEach(function (k) {
      var a = el("button", "office-hour-btn" + (k === activeHour ? " is-active" : ""), T(HOURS[k].en));
      a.setAttribute("data-hour", k);
      var hasPs = k === "completorium" || (SCHEME[k] && SCHEME[k][li.weekdayKey] && SCHEME[k][li.weekdayKey].length);
      if (hasPs) a.className += " is-ready";
      a.onclick = function () {
        activeHour = k;
        Array.prototype.forEach.call(navEl.children, function (c) { c.classList.remove("is-active"); });
        a.classList.add("is-active");
        renderHour(true);
      };
      navEl.appendChild(a);
    });

    // Priest / lay recitation toggle — changes forms like Dominus vobiscum.
    var roleEl = el("div", "office-roles");
    function paintRoles() {
      roleEl.innerHTML =
        '<span class="office-roles__label">' + T("Led by") + '</span>' +
        '<button class="office-role-btn' + (ROLE === "priest" ? " is-active" : "") + '" data-role="priest">' + T("A priest or deacon") + '</button>' +
        '<button class="office-role-btn' + (ROLE === "lay" ? " is-active" : "") + '" data-role="lay">' + T("No ordained minister") + '</button>';
      Array.prototype.forEach.call(roleEl.querySelectorAll("button"), function (b) {
        b.onclick = function () { ROLE = b.getAttribute("data-role"); try { localStorage.setItem("officeRole", ROLE); } catch (e) {} paintRoles(); renderHour(false); };
      });
    }
    paintRoles();
    if (viewEl && viewEl.parentNode) viewEl.parentNode.insertBefore(roleEl, viewEl);

    // Reading mode — one row, three choices. "Sung" sets the tone over the first verse and
    // points the rest; "every verse set" notates the whole psalm; "Said" drops notation.
    var modeEl = el("div", "office-roles");
    var MODES = [["said", "Said · pointed text"], ["sung", "Sung · first verse set"], ["sungfull", "Sung · every verse set"]];
    function paintMode() {
      modeEl.innerHTML =
        '<span class="office-roles__label">' + T("Mode") + '</span>' +
        MODES.map(function (m) {
          return '<button class="office-role-btn' + (OFFICE_MODE === m[0] ? " is-active" : "") +
                 '" data-mode="' + m[0] + '">' + Tlabel(m[1]) + "</button>";
        }).join("");
      Array.prototype.forEach.call(modeEl.querySelectorAll("button"), function (b) {
        b.onclick = function () {
          OFFICE_MODE = b.getAttribute("data-mode");
          SUNG = OFFICE_MODE !== "said";
          NOTATION = OFFICE_MODE === "sungfull" ? "full" : "incipit";
          try { localStorage.setItem("officeMode", OFFICE_MODE); } catch (e) {}
          paintMode(); renderHour(false);
        };
      });
    }
    paintMode();
    if (viewEl && viewEl.parentNode) viewEl.parentNode.insertBefore(modeEl, viewEl);

    // Language selector — English / German / French for the rubric directions and labels
    // (the Latin liturgical text is unchanged). Persists and reloads to re-render everything.
    var langEl = el("div", "office-roles");
    var LANG_NAMES = { en: "English", de: "Deutsch", fr: "Français" };
    langEl.innerHTML =
      '<span class="office-roles__label">' + T("Language") + '</span>' +
      ["en", "de", "fr"].map(function (l) {
        return '<button class="office-role-btn' + (LANG === l ? " is-active" : "") + '" data-lang="' + l + '">' + LANG_NAMES[l] + "</button>";
      }).join("");
    Array.prototype.forEach.call(langEl.querySelectorAll("button"), function (b) {
      b.onclick = function () {
        var l = b.getAttribute("data-lang");
        if (l === LANG) return;
        try { localStorage.setItem("officeLang", l); } catch (e) {}
        location.reload();
      };
    });
    if (viewEl && viewEl.parentNode) viewEl.parentNode.insertBefore(langEl, viewEl);

    function renderHour(scroll) {
      CHANT_W = Math.max(280, Math.min(viewEl.clientWidth || 660, 680)) - 6;
      viewEl.innerHTML = "";
      // On a feast we can name the day, but its proper office isn't assembled yet.
      if (li.feast) viewEl.appendChild(el("p", "office-todo",
        T("Today's feast:") + " <strong>" + li.feast + "</strong>."));
      try {
        NO_ALL = noAlleluiaTime(li, activeHour);
        PASCHAL_NOW = !!li.paschal;
        DEFUNCT = isDefunct(li);
        GLORIA2 = DEFUNCT ? REQUIEM2 : GLORIA2_STD;
        viewEl.appendChild((activeHour !== "matutinum" && isTriduum(li)) ? buildTriduumHour(activeHour, li)
          : (activeHour !== "matutinum" && DEFUNCT) ? buildDefunctHour(activeHour, li)
          : activeHour === "completorium" ? buildCompline(li)
          : activeHour === "matutinum" ? buildMatins(li)
          : buildGenericHour(activeHour, li));
      } catch (err) {
        viewEl.appendChild(el("p", "office-todo",
          T("This Hour failed to render:") + " " + (err && err.message ? err.message : String(err))));
      }
      if (scroll) viewEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Re-flow the chant when the width changes — but ONLY the width. On mobile, scrolling
    // shows/hides the URL bar, which fires resize with a changed HEIGHT; re-rendering there
    // rebuilt the Hour and threw the reader back to the top on every scroll. Ignore
    // height-only resizes so scrolling stays put.
    var rzTimer, lastW = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      clearTimeout(rzTimer);
      rzTimer = setTimeout(function () { if (SUNG) renderHour(false); }, 200);
    });
    renderHour(false);
  }

  function safeInit() {
    // Marker: if office.js executes at all, "Loading…" becomes "Rendering…".
    var v0 = document.getElementById("office-view");
    if (v0) v0.innerHTML = '<p class="muted">Rendering the Office…</p>';
    try { init(); }
    catch (e) {
      var a = document.getElementById("office-app");
      if (a) a.innerHTML = '<p class="office-todo">The Office failed to load: ' +
        (e && e.message ? e.message : String(e)) + "</p>";
      if (window.console) console.error("office init error", e);
    }
  }
  // Shared renderers for other pages built on this engine (e.g. the Little Office of
  // the BVM, assets/js/bvm.js). Exposed before the page check so they're available
  // even where there is no #office-app.
  window.OfficeKit = {
    el: el, esc: esc, T: T, rubricate: rubricate, roleize: roleize, antLine: antLine,
    hymnBlock: hymnBlock, respBlock: respBlock, versicleBlock: versicleBlock,
    renderPsalm: renderPsalm, renderCanticle: renderCanticle, pointedHtml: pointedHtml,
    gloriaBlock: gloriaBlock, chantFor: chantFor, renderExsurge: renderExsurge,
    playButton: playButton, setLitColor: setLitColor, playGabc: playGabc, stopChantAudio: stopChantAudio, toneIntonationGabc: toneIntonationGabc,
    liturgical: liturgical, loadData: loadData, buildData: buildData,
    getState: function () { return { ROLE: ROLE, OFFICE_MODE: OFFICE_MODE, SUNG: SUNG, LANG: LANG }; },
    setRole: function (r) { ROLE = r === "priest" ? "priest" : "lay"; try { localStorage.setItem("officeRole", ROLE); } catch (e) {} },
    setMode: function (m) {
      if (m !== "said" && m !== "sung" && m !== "sungfull") return;
      OFFICE_MODE = m; SUNG = m !== "said"; NOTATION = m === "sungfull" ? "full" : "incipit";
      try { localStorage.setItem("officeMode", m); } catch (e) {}
    },
    setChantWidth: function (w) { CHANT_W = w; }
  };
  function start() {
    if (!document.getElementById("office-app")) return;
    var v0 = document.getElementById("office-view");
    if (v0) v0.innerHTML = '<p class="muted">Fetching the Office…</p>';
    loadData(function (d) {
      buildData(d);
      if (!PSALTER.length) {
        var app = document.getElementById("office-app");
        if (app) app.insertAdjacentHTML("afterbegin",
          '<p class="office-todo">Office data did not load. Diagnostics:<br>' +
          DIAG.map(esc).join("<br>") + '</p>');
      }
      safeInit();
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
