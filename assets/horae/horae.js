/* Horae — app behaviour around the unchanged Office engine (office.js).
   Nothing here touches the liturgical computation: it re-homes the engine's own
   controls into sheets, keeps the Hours strip in view, and adds the phone-app
   concerns — text size, theme, wake lock, offline cache, resume. */
(function () {
  "use strict";
  var H = window.HORAE || {};
  var doc = document, root = doc.documentElement;
  function $(id) { return doc.getElementById(id); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- sheets ---------- */
  function openSheet(d) {
    if (!d) return;
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); }
    else d.setAttribute("open", "");
  }
  function closeSheet(d) {
    if (!d) return;
    if (typeof d.close === "function") d.close(); else d.removeAttribute("open");
  }
  Array.prototype.forEach.call(doc.querySelectorAll(".horae-sheet"), function (d) {
    d.addEventListener("click", function (e) {
      // tap on the backdrop (the dialog box itself, outside its inner panel) closes it
      if (e.target === d || e.target.closest("[data-close]")) closeSheet(d);
    });
  });
  $("horae-open-reading").onclick = function () { paintReading(); openSheet($("horae-reading")); };
  $("horae-open-about").onclick = function () { paintCacheState(); openSheet($("horae-about")); };

  /* ---------- text size + theme ---------- */
  var SIZES = [14, 15, 16, 17, 18, 19, 20, 22, 24, 26], DEFAULT_SIZE = 17;
  function curSize() { var s = parseInt(store("horaeSize"), 10); return SIZES.indexOf(s) >= 0 ? s : DEFAULT_SIZE; }
  function setSize(px) {
    root.style.setProperty("--h-size", px + "px");
    store("horaeSize", String(px));
    paintReading();
  }
  function curTheme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function setTheme(t) {
    if (t === "light") root.setAttribute("data-theme", "light"); else root.setAttribute("data-theme", "dark");
    var m = doc.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f5f0e6" : "#16171b");
    store("horaeTheme", t);
    paintReading();
  }
  function paintReading() {
    var s = curSize();
    $("horae-size-val").textContent = Math.round(s * 1.15) + " px";
    Array.prototype.forEach.call(doc.querySelectorAll("[data-size]"), function (b) {
      var i = SIZES.indexOf(s) + parseInt(b.getAttribute("data-size"), 10);
      b.disabled = i < 0 || i >= SIZES.length;
    });
    Array.prototype.forEach.call(doc.querySelectorAll("[data-theme-choice]"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-choice") === curTheme() ? "true" : "false");
    });
  }
  Array.prototype.forEach.call(doc.querySelectorAll("[data-size]"), function (b) {
    b.onclick = function () {
      var i = SIZES.indexOf(curSize()) + parseInt(b.getAttribute("data-size"), 10);
      if (i >= 0 && i < SIZES.length) setSize(SIZES[i]);
    };
  });
  Array.prototype.forEach.call(doc.querySelectorAll("[data-theme-choice]"), function (b) {
    b.onclick = function () { setTheme(b.getAttribute("data-theme-choice")); };
  });

  /* ---------- re-home the engine's controls; keep the active Hour in view ---------- */
  // office.js inserts its date picker before the Hours strip and its Led-by / Mode /
  // Language rows before the view. Those nodes keep their own handlers, so they can
  // simply be moved into the settings sheet as soon as they appear.
  var nav = $("office-hours");
  function centreActiveHour(smooth) {
    var a = nav && nav.querySelector(".office-hour-btn.is-active");
    if (!a) return;
    var n = nav.getBoundingClientRect(), b = a.getBoundingClientRect();
    var dx = (b.left + b.width / 2) - (n.left + n.width / 2);
    if (Math.abs(dx) < 2) return;
    try { nav.scrollBy({ left: dx, behavior: smooth ? "smooth" : "auto" }); } catch (e) { nav.scrollLeft += dx; }
  }
  var rehomed = false;
  function rehome() {
    var pick = doc.querySelector("#office-app .office-datepick");
    if (pick) $("horae-day").appendChild(pick);
    var rows = doc.querySelectorAll("#office-app .office-roles");
    Array.prototype.forEach.call(rows, function (r) { $("horae-controls").appendChild(r); });
    if (nav && nav.children.length && !rehomed) { rehomed = true; centreActiveHour(false); }
    // The engine builds these once; after that, stop watching every re-render.
    if (rehomed && $("horae-day").children.length && $("horae-controls").children.length >= 3 && mo) mo.disconnect();
  }
  var mo = null;
  if (window.MutationObserver) {
    mo = new MutationObserver(rehome);
    mo.observe($("office-app"), { childList: true, subtree: true });
  }
  if (nav) nav.addEventListener("click", function (e) {
    if (e.target.closest(".office-hour-btn")) setTimeout(function () { centreActiveHour(true); }, 0);
  });
  // Choosing another day from the sheet navigates; changing mode/role re-renders — close
  // the sheet on either so the reader sees the result.
  $("horae-controls").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-mode], button[data-role]");
    if (b) setTimeout(function () { closeSheet($("horae-about")); }, 120);
  });

  /* ---------- keep the screen awake while an Hour is open ---------- */
  var lock = null;
  function wake() {
    if (lock || !("wakeLock" in navigator) || doc.visibilityState !== "visible") return;
    try {
      navigator.wakeLock.request("screen").then(function (l) {
        lock = l;
        l.addEventListener("release", function () { lock = null; });
      }, function () {});
    } catch (e) {}
  }
  wake();
  // Some browsers only grant it after a gesture: try again on the first touch.
  doc.addEventListener("pointerdown", wake, { passive: true });

  /* ---------- resume: reopen on the current Hour after a long absence ---------- */
  var hiddenAt = 0, RESUME_MS = 30 * 60 * 1000;
  doc.addEventListener("visibilitychange", function () {
    if (doc.visibilityState === "hidden") { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > RESUME_MS && !/[?&]date=/.test(location.search)) {
      location.reload();   // office.js picks the Hour for the time and the day afresh
      return;
    }
    wake();
  });

  /* ---------- offline: cache + quiet note ---------- */
  var builtAt = new Date(parseInt(H.ver, 10) * 1000);
  function builtLabel() {
    try { return builtAt.toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }); }
    catch (e) { return builtAt.toDateString(); }
  }
  var note = $("horae-offline"), updateReady = false;
  function paintNetwork() {
    var off = navigator.onLine === false;
    root.classList.toggle("is-offline", off || updateReady);
    if (updateReady && !off) {
      note.innerHTML = 'A newer version is ready — <a href="' + location.pathname + location.search + '">reload</a>';
    } else {
      note.textContent = "Offline — texts last updated " + builtLabel();
    }
  }
  window.addEventListener("online", paintNetwork);
  window.addEventListener("offline", paintNetwork);
  paintNetwork();

  function paintCacheState() {
    var el = $("horae-cache-state");
    var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    $("horae-install-hint").hidden = standalone;
    if (!el) return;
    if (!("caches" in window)) { el.textContent = "Version of " + builtLabel() + "."; return; }
    caches.has("horae-" + H.ver).then(function (ok) {
      el.textContent = (ok ? "Saved for offline use · " : "Not yet saved for offline use · ") + "version of " + builtLabel() + ".";
    }, function () { el.textContent = "Version of " + builtLabel() + "."; });
  }

  if ("serviceWorker" in navigator && H.sw) {
    var hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (hadController) { updateReady = true; paintNetwork(); }
      hadController = true;
    });
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(H.sw, { scope: H.scope }).then(function (reg) {
        if (navigator.onLine !== false) { try { reg.update(); } catch (e) {} }
      }, function () {});
    });
  }
})();
