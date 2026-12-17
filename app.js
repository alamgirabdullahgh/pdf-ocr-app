/* PDF to OCR — আলাদা অ্যাপ (Daily Ruqyah থেকে নোট ও PDF to OCR নিয়ে)।
   মেনু (বার্গার) Daily Ruqyah-র মতোই: মেনুতে চেপে Daily Note খুলে জমা-হওয়া নোট দেখা যায়।
   পাতা: #pdfocr (হোম), #note (তালিকা), #note/<id> (লেখা)। */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var lsGet = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- অ্যাপের ভেতরে ফাইল সেভ (ওয়েবভিউ blob ডাউনলোড করে না, তাই নেটিভ DRDl দিয়ে Downloads ফোল্ডারে) ---------- */
  async function saveBlob(blob, name) {
    if (!window.DRDl) { var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); return; }
    try {
      var id = String(Date.now()), S = 3 * 512 * 1024; DRDl.begin(id, name, blob.type || "application/octet-stream");
      for (var o = 0; o < blob.size; o += S) {
        var u8 = new Uint8Array(await blob.slice(o, o + S).arrayBuffer()), b = "";
        for (var i = 0; i < u8.length; i += 8192) b += String.fromCharCode.apply(null, u8.subarray(i, i + 8192));
        DRDl.chunk(id, btoa(b));
      }
      DRDl.end(id);
    } catch (e) { try { DRDl.fail(String(e)); } catch (x) {} }
  }
  window.__drSaveBlob = saveBlob;
  window.__drSave = function (b) { return saveBlob(b, window.__lastFN || "file"); };

  function shell() {
    var side = $("drSide"), scrim = $("drScrim"), menu = $("drMenu"), note = $("drNote"), po = $("drPdfOcr");
    var open = function (on) {
      side.classList.toggle("on", on); scrim.classList.toggle("on", on); document.body.classList.toggle("dr-lock", on);
      side.setAttribute("aria-hidden", on ? "false" : "true"); menu.setAttribute("aria-expanded", on ? "true" : "false");
    };
    menu.onclick = function () { open(true); };
    $("drClose").onclick = scrim.onclick = function () { open(false); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
    var navs = [].slice.call(document.querySelectorAll(".dr-nav,.dr-bn")).filter(function (x) { return x.id !== "drMenu"; });
    var bk = $("drBackRow"), hd = document.querySelector("header");
    window.__drNav = 0; var ob = null;
    function route() {
      open(false);
      var h = (location.hash || "#pdfocr").replace(/^#/, ""), p = h.split("/"), key = "pdfocr";
      if (p[0] !== "note" && window.DRNOTE) DRNOTE.leave();
      note.hidden = true; po.hidden = true;
      if (p[0] === "note") { key = "note"; note.hidden = false; window.DRNOTE && DRNOTE.show(p[1]); }
      else { po.hidden = false; window.DRPDFOCR && DRPDFOCR.show(); }
      window.scrollTo(0, 0);
      /* ফেরার বোতাম: নোট পাতায় দেখায় (নোটের বাক্সের মাথায়), হোম (PDF to OCR)-এ নয় */
      if (ob) { ob.disconnect(); ob = null; }
      if (key === "note") {
        bk.hidden = false;
        /* নোট নিজের বাক্স নতুন করে আঁকে, তাই ফেরার বোতাম মুছে গেলে আবার মাথায় বসানো হয় */
        var put = function () { if (bk.parentNode !== note || note.firstElementChild !== bk) { if (ob) ob.disconnect(); note.insertBefore(bk, note.firstChild); if (ob) ob.observe(note, { childList: true }); } };
        ob = new MutationObserver(put); put(); ob.observe(note, { childList: true });
      } else { bk.hidden = true; if (hd && bk.parentNode !== hd.parentNode) hd.insertAdjacentElement("afterend", bk); }
      document.body.classList.toggle("is-home", key === "pdfocr");
      window.__drNav++;
      navs.forEach(function (a) { a.classList.toggle("on", a.dataset.nav === key); });
    }
    /* উপ-ধাপের ব্যাক (নোটের ভেতরের পপ-আপ ইত্যাদি) */
    window.__drSubs = [];
    window.__drPushSub = function (fn) { try { history.pushState({ drSub: 1 }, ""); window.__drSubs.push(fn); } catch (e) {} };
    try { if (history.state && history.state.drSub) history.replaceState(null, ""); } catch (e) {}
    addEventListener("popstate", function (e) {
      if (!window.__drSubs.length) { if (e.state && e.state.drSub) { try { history.back(); } catch (x) {} } return; }
      var fn = window.__drSubs.pop(), r; try { r = fn && fn(); } catch (err) { console.error(err); }
      if (r === false) { try { history.back(); } catch (x) {} }
    });
    $("drBack").onclick = function () { if (window.__drSubs.length) history.back(); else if ((window.__drNav || 0) > 1) history.back(); else location.hash = "#pdfocr"; };
    /* ফোনের নিজের ব্যাক বাটন (নেটিভ MainActivity থেকে): true = অ্যাপ নিজে ফিরেছে, false = হোমে আছি, অ্যাপ বন্ধ হোক */
    window.__drBackKey = function () {
      if (side.classList.contains("on")) { open(false); return true; }
      if (window.__drSubs.length) { history.back(); return true; }
      var h = location.hash || "#pdfocr";
      if (h === "#pdfocr" || h === "#" || h === "" || h === "#home") return false;
      if ((window.__drNav || 0) > 1) history.back(); else location.hash = "#pdfocr";
      return true;
    };
    navs.forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); var h = a.getAttribute("href"); if (location.hash === h) route(); else location.hash = h; open(false); }); });
    addEventListener("hashchange", function () { window.__drSubs.length = 0; route(); });
    route();
    return open;
  }

  /* ---------- অ্যাপের নিজের আপডেট (শুধু ইনস্টল করা APK-তে; ওয়েবে ব্রাউজার নিজেই নতুন করে) ---------- */
  function updater(open) {
    var ver = $("drVer"), shr = $("drShare"), fl = $("drUfl"), btn = $("drUbtn"), ph = $("drUph"), pt = $("drUpt");
    var C = window.Capacitor, P = C && C.Plugins && C.Plugins.AppUpdater, native = !!(C && C.isNativePlatform && C.isNativePlatform() && P);
    var NAME = "PDF to OCR", WEB = location.href.split("#")[0];
    ver.textContent = NAME;
    shr.onclick = async function () {
      if (native) { try { await P.share(); return; } catch (e) {} }
      try { if (navigator.share) { await navigator.share({ title: NAME, url: WEB }); return; } } catch (e) { return; }
      try { await navigator.clipboard.writeText(WEB); var ic = shr.innerHTML; shr.textContent = "✓"; setTimeout(function () { shr.innerHTML = ic; }, 1800); } catch (e) {}
    };
    if (!native) return;
    var cur = null, nw = null, busy = false, pend = false, can = true;
    var label = function () { ph.textContent = can ? "Update" : "Allow update"; };
    var show = function () { var has = !!(nw && cur && nw.versionCode > cur.versionCode); fl.hidden = !(has || busy); if (!busy) label(); };
    var setP = function (p, t) { btn.style.setProperty("--p", p + "%"); pt.textContent = t == null ? p + "%" : t; };
    var idle = function () { busy = false; btn.disabled = false; btn.classList.remove("busy"); btn.style.removeProperty("--p"); pt.textContent = ""; show(); };
    var toast = function (t) { ph.textContent = t; setTimeout(function () { if (!busy) label(); }, 3500); };
    var check = async function () {
      if (busy) return;
      try { cur = await P.info(); can = !!cur.canInstall; nw = await P.check(); lsSet("drChk", String(Date.now())); } catch (e) {}
      show();
      if (nw && cur && nw.versionCode > cur.versionCode && can && !busy && lsGet("drAutoV", "") !== nw.tag) { lsSet("drAutoV", nw.tag); go(true); }
    };
    var go = async function (auto) {
      if (busy || !nw) return;
      var i; try { i = await P.info(); } catch (e) { return; }
      can = !!i.canInstall;
      if (!can) { if (auto) return; pend = true; open(false); try { await P.openSettings(); } catch (e) {} return; }
      busy = true; btn.disabled = true; btn.classList.add("busy"); fl.hidden = false; setP(0);
      var h = null; try { h = await P.addListener("progress", function (e) { setP(e.pct); }); } catch (e) {}
      try { await P.install({ url: nw.url }); setP(100, "Installing…"); setTimeout(idle, 60000); }
      catch (e) { idle(); toast("ব্যর্থ — আবার চাপুন"); }
      if (h && h.remove) try { h.remove(); } catch (e) {}
    };
    btn.onclick = function () { go(false); };
    document.addEventListener("visibilitychange", async function () {
      if (document.hidden) return;
      if (pend) { try { var i = await P.info(); if (i.canInstall) { pend = false; can = true; go(false); return; } } catch (e) {} }
      if (Date.now() - (+lsGet("drChk", "0") || 0) > 5000) check();
    });
    setInterval(function () { if (!document.hidden) check(); }, 5000);
    P.info().then(function (i) { cur = i; ver.textContent = NAME + " v" + i.versionName; }).catch(function () {});
    setTimeout(check, 4000);
  }

  function go() { if (!location.hash || location.hash === "#" || location.hash === "#home") { try { history.replaceState(null, "", location.pathname + location.search + "#pdfocr"); } catch (e) { location.hash = "#pdfocr"; } } var o = shell(); updater(o); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
