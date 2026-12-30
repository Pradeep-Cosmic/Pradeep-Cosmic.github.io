/* Visitor counter: GoatCounter (free, no cookies, so no cookie banner is needed).
   To turn it on, paste your GoatCounter code between the quotes below, for example
   'pradeep' if your dashboard is pradeep.goatcounter.com. Leave it empty to count nothing. */
var GOATCOUNTER_CODE = 'pradeepcosmic';

(function (code) {
  if (!code) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://' + code + '.goatcounter.com/count';
  document.head.appendChild(s);
})(GOATCOUNTER_CODE.trim());
