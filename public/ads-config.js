// kcaron.top: AdSense settings, read in <head> BEFORE the AdSense loader.
// The loader is in the <head> of every indexed page: Google's reviewer never clicks the consent banner, and code that
// only loaded after a click looked like "no ad code" (Kevin's choice, 11 December 2026).
// - Until Accept is saved: non-personalised ads only.
// - A page whose tag lacks data-ads="1" (the ad-free pages): the code is there, but no ad is requested.
(function () {
  "use strict";
  var q = (window.adsbygoogle = window.adsbygoogle || []);
  var choice = null;
  try { choice = window.localStorage.getItem("kcaron_ad_consent"); } catch (e) { /* storage blocked */ }
  if (choice !== "accept") q.requestNonPersonalizedAds = 1;
  var me = document.currentScript;
  if (!(me && me.getAttribute("data-ads") === "1")) q.pauseAdRequests = 1;
})();
