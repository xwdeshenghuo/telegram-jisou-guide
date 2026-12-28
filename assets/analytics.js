// Umami analytics: fill UMAMI_WEBSITE_ID with this site's own Umami website ID to enable.
// Reserved 2026-12-29; intentionally empty until the site owner creates the Umami site.
// Do NOT reuse another site's ID (would pollute that site's data).
(function () {
  var UMAMI_WEBSITE_ID = "";
  // Tag invite links for click events once Umami is enabled.
  document.querySelectorAll('a[href^="https://t.me/"]').forEach(function (a) {
    var m = a.href.match(/t\.me\/([A-Za-z0-9_]+)/);
    if (m) { a.setAttribute("data-umami-event", "invite-click-" + m[1].toLowerCase()); }
  });
  if (!UMAMI_WEBSITE_ID) return;
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://cloud.umami.is/script.js";
  s.setAttribute("data-website-id", UMAMI_WEBSITE_ID);
  document.head.appendChild(s);
})();
