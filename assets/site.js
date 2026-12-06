// Langue : détectée d'après le navigateur (12 langues, anglais par défaut), menu déroulant pour changer (mémorisé).
// Textes de l'accueil : i18n.js. Pages légales : français et anglais seulement (autres langues -> anglais).
(function () {
  var NAMES = { en: 'English', fr: 'Français', es: 'Español', de: 'Deutsch', it: 'Italiano', pt: 'Português', ru: 'Русский', tr: 'Türkçe', ar: 'العربية', zh: '中文', ja: '日本語', ko: '한국어' };
  var RTL = { ar: 1 };
  var T = window.SG_I18N || {};
  var saved = null; try { saved = localStorage.getItem('sg-lang'); } catch (e) {}
  function detect() { var n = (navigator.language || 'en').toLowerCase().slice(0, 2); return NAMES[n] ? n : 'en'; }
  var lang = NAMES[saved] ? saved : detect();
  function apply() {
    document.documentElement.lang = lang; document.documentElement.dir = RTL[lang] ? 'rtl' : 'ltr';
    var d = T[lang] || {}, e = T.en || {};
    document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); var v = d[k] || e[k]; if (v) el.textContent = v; });
    var legal = lang === 'fr' ? 'fr' : 'en';   // pages légales : fr / en
    document.querySelectorAll('[data-l]').forEach(function (el) { el.classList.toggle('on', el.getAttribute('data-l') === legal); });
    var b = document.getElementById('lang'); if (b) b.value = lang;
  }
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('lang');
    if (b) { Object.keys(NAMES).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = NAMES[k]; b.appendChild(o); });
      b.onchange = function () { lang = b.value; try { localStorage.setItem('sg-lang', lang); } catch (e) {} apply(); }; }
    apply();
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  });
})();
