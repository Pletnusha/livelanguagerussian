/**
 * Google Analytics 4 + banner consenso cookie (Italia/UE)
 * Proprietà: livelanguagerussian.com — account Live Language Russian
 */
(function () {
  var GA_ID = 'G-9B4MJ97JKG';
  var CONSENT_KEY = 'llr_com_cookie_consent';

  function getConsent() {
    try {
      var v = localStorage.getItem(CONSENT_KEY);
      if (v === 'accepted' || v === 'rejected') return v;
    } catch (e) {}
    return null;
  }

  function setConsent(v) {
    try {
      localStorage.setItem(CONSENT_KEY, v);
    } catch (e) {}
  }

  var loaded = false;
  function enableAnalytics() {
    if (loaded || !GA_ID || GA_ID.indexOf('PLACEHOLDER') !== -1) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function showBanner() {
    if (document.getElementById('llr-cookie-banner')) return;
    var bar = document.createElement('div');
    bar.id = 'llr-cookie-banner';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Consenso cookie');
    bar.style.cssText =
      'position:fixed;inset-inline:0;bottom:0;z-index:99999;padding:16px 20px;' +
      'background:rgba(250,248,243,.97);border-top:1px solid rgba(0,0,0,.1);' +
      'box-shadow:0 -8px 32px rgba(0,0,0,.12);font-family:Montserrat,system-ui,sans-serif;';
    bar.innerHTML =
      '<div style="max-width:960px;margin:0 auto;display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between">' +
      '<p style="margin:0;font-size:14px;line-height:1.5;color:#333;flex:1 1 240px">' +
      'Usiamo cookie di misurazione (Google Analytics) per capire come viene usato il sito. ' +
      'Nessuna pubblicità personalizzata.' +
      '</p>' +
      '<div style="display:flex;gap:8px;flex-shrink:0">' +
      '<button type="button" id="llr-cookie-reject" style="padding:8px 14px;border:1px solid #ccc;border-radius:6px;background:#fff;font-weight:600;font-size:13px;cursor:pointer">Rifiuta</button>' +
      '<button type="button" id="llr-cookie-accept" style="padding:8px 14px;border:0;border-radius:6px;background:#9b2c2c;color:#fff;font-weight:600;font-size:13px;cursor:pointer">Accetta</button>' +
      '</div></div>';
    document.body.appendChild(bar);
    document.getElementById('llr-cookie-accept').onclick = function () {
      setConsent('accepted');
      bar.remove();
      enableAnalytics();
    };
    document.getElementById('llr-cookie-reject').onclick = function () {
      setConsent('rejected');
      bar.remove();
    };
  }

  function init() {
    var c = getConsent();
    if (c === 'accepted') enableAnalytics();
    else if (c === null) showBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
