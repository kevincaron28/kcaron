(function () {
  "use strict";
  var KEY = "kcaron_ad_consent";
  var CLIENT = "ca-pub-6948243189424271";
  var fr = /^fr/i.test(document.documentElement.lang || "");
  var T = fr ? {
    text: "Ce site peut afficher de la publicité Google pour couvrir l'hébergement. Acceptez-vous les témoins publicitaires de Google, y compris pour des annonces personnalisées? Si vous refusez, aucune publicité ni aucun script de Google n'est chargé.",
    accept: "Accepter", decline: "Refuser", change: "Choix de témoins", more: "En savoir plus", label: "Publicité et témoins"
  } : {
    text: "This site can show Google ads to help pay for hosting. Do you accept Google's advertising cookies, including for personalised ads? If you decline, no ads and no Google script are loaded.",
    accept: "Accept", decline: "Decline", change: "Cookie choices", more: "Learn more", label: "Advertising and cookies"
  };
  var memory = null;
  function read() { try { return window.localStorage.getItem(KEY); } catch (e) { return memory; } }
  function write(value) { memory = value; try { window.localStorage.setItem(KEY, value); } catch (e) { /* kept for this page only */ } }
  // Google's ad script loads only after Accept. Nothing is loaded before a choice or after Decline.
  function loadAds() {
    if (document.getElementById("guilded-adsense")) return;
    window.adsbygoogle = window.adsbygoogle || [];
    var s = document.createElement("script");
    s.id = "guilded-adsense"; s.async = true; s.crossOrigin = "anonymous";
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + CLIENT;
    document.head.appendChild(s);
  }
  function apply(choice) {
    if (choice === "accept") loadAds();
  }
  var css = document.createElement("style");
  css.textContent = ".gc-banner{position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483000;max-width:620px;margin:0 auto;padding:18px 20px;border:1px solid rgba(255,255,255,.14);border-radius:18px;background:#15171a;color:#efece4;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 18px 44px -12px rgba(0,0,0,.55)}.gc-banner p{margin:0 0 14px}.gc-banner a{color:#ff8a5c;text-underline-offset:3px}.gc-row{display:flex;gap:10px;flex-wrap:wrap}.gc-btn{flex:1 1 140px;min-height:44px;padding:10px 18px;border:1px solid #efece4;border-radius:999px;background:#efece4;color:#15171a;font:inherit;font-weight:600;cursor:pointer}.gc-btn:hover{background:#fff}.gc-btn:focus-visible{outline:3px solid #ff8a5c;outline-offset:2px}.gc-link{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.gc-link:hover{color:CanvasText}";
  document.head.appendChild(css);
  var banner = null;
  function close() { if (banner && banner.parentNode) banner.parentNode.removeChild(banner); banner = null; }
  function choose(choice) {
    var before = read();
    write(choice);
    close();
    if (before === "accept" && choice !== "accept") { window.location.reload(); return; }
    apply(choice);
  }
  function show() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "gc-banner"; banner.setAttribute("role", "dialog"); banner.setAttribute("aria-label", T.label);
    var p = document.createElement("p"); p.textContent = T.text + " ";
    var a = document.createElement("a"); a.href = fr ? "/fr/privacy/#publicit%C3%A9-et-t%C3%A9moins" : "/privacy/#advertising-and-cookies"; a.textContent = T.more; p.appendChild(a);
    var row = document.createElement("div"); row.className = "gc-row";
    [["accept", T.accept], ["decline", T.decline]].forEach(function (pair) {
      var b = document.createElement("button"); b.type = "button"; b.className = "gc-btn"; b.textContent = pair[1];
      b.addEventListener("click", function () { choose(pair[0]); });
      row.appendChild(b);
    });
    banner.appendChild(p); banner.appendChild(row);
    document.body.appendChild(banner);
  }
  function footerLink() {
    var b = document.createElement("button"); b.type = "button"; b.className = "gc-link"; b.textContent = T.change;
    b.addEventListener("click", show);
    var host = document.querySelector(".footer-brand") || document.querySelector("footer") || document.body;
    var wrap = document.createElement("p"); wrap.appendChild(b); host.appendChild(wrap);
  }
  function start() {
    footerLink();
    var saved = read();
    if (saved === "accept" || saved === "decline") apply(saved); else show();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

