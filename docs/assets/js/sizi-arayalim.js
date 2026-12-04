/* Built by Sword Lab | Copyright (c) 2026 Sword Lab (Y. Yavuz Kılıç) - Aidora */
/* F918-C5 'Sizi arayalim': (1) her sayfada UTM / gclid / fbclid + giris sayfasi + yonlendiren sessionStorage'a; (2) .sa-form gonderimi Aidora lead girisine (no-cors, sir YOK). */
/* v2 (Reis 4 Ara 2026 17:20 + 17:21): basarida alanlar gizlenir, kartin yerinde buyuk ortali tesekkur blogu ekrana getirilir; hatada ayni yerde kirmizi mesaj + WhatsApp. */
/* Metinler formun data-m-* ozniteliklerinden (sayfanin dili); data-dil lead'e 'dil' alani olarak gider; data-uluslararasi="1" ise numara ulke koduyla (+ ya da 00) yazilmali. */
(function () {
  var A = 'aidora_utm', K = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
  var oku = function () { try { return JSON.parse(sessionStorage.getItem(A) || 'null'); } catch (e) { return null; } };
  try {
    var q = new URLSearchParams(location.search), v = {}, var_ = false;
    K.forEach(function (k) { var x = q.get(k); if (x) { v[k] = x.slice(0, 200); var_ = true; } });
    if (var_ || !oku()) { v.sayfa = location.href.slice(0, 500); v.yonlendiren = (document.referrer || '').slice(0, 500); sessionStorage.setItem(A, JSON.stringify(v)); }
  } catch (e) { }
  var TIK = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#1A7F37"/><path d="M19 33l9 9 17-19" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var goster = function (s) { try { s.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { s.scrollIntoView(); } };
  var telGecerli = function (ham, ulus) {
    var t = String(ham || '').replace(/[\s().-]/g, '');
    if (!/^\+?[0-9]+$/.test(t)) return false;
    var r = t.replace(/^\+/, '').replace(/^00/, '');
    if (/^\+|^00/.test(t)) return r.length >= 8 && r.length <= 15 && r.charAt(0) !== '0';
    return !ulus && r.replace(/[^0-9]/g, '').length >= 10;
  };
  var kur = function () {
    Array.prototype.forEach.call(document.querySelectorAll('form.sa-form'), function (f) {
      var t0 = Date.now(), d = f.querySelector('.sa-durum'), b = f.querySelector('.sa-dugme'), kutu = f.closest('.sa-kutu') || document;
      var M = function (k) { return f.getAttribute('data-m-' + k) || ''; }, ulus = f.getAttribute('data-uluslararasi') === '1';
      var wa = kutu.querySelector('.sa-metin a[href^="https://wa.me/"]'), waAdres = wa ? wa.getAttribute('href') : '';
      var s = document.createElement('div'); s.className = 'sa-sonuc'; s.setAttribute('role', 'status'); s.setAttribute('aria-live', 'polite'); s.setAttribute('tabindex', '-1'); f.appendChild(s);
      var yaz = function (m, c) { d.textContent = m; d.className = 'sa-durum' + (c ? ' ' + c : ''); if (c === 'sa-hata') goster(d); };
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var ad = f.ad.value.trim();
        if (!ad) { yaz(M('ad'), 'sa-hata'); f.ad.focus(); return; }
        if (!telGecerli(f.telefon.value, ulus)) { yaz(M('tel'), 'sa-hata'); f.telefon.focus(); return; }
        if (!f.kvkk.checked) { yaz(M('onay'), 'sa-hata'); f.kvkk.focus(); return; }
        var p = new URLSearchParams(), u = oku() || {};
        p.set('ad', ad.slice(0, 120)); p.set('telefon', f.telefon.value.slice(0, 40)); p.set('tedavi', f.tedavi.value); p.set('kvkk', 'evet');
        p.set('web_sitesi', f.web_sitesi.value); p.set('sure', String(Date.now() - t0)); p.set('dil', f.getAttribute('data-dil') || '');
        p.set('istek_id', 'web-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10));
        Object.keys(u).forEach(function (k) { if (u[k]) p.set(k, u[k]); });
        if (!p.get('sayfa')) p.set('sayfa', location.href.slice(0, 500));
        b.disabled = true; yaz(M('gonder')); s.className = 'sa-sonuc'; s.innerHTML = '';
        fetch(f.getAttribute('data-uc'), { method: 'POST', mode: 'no-cors', body: p, keepalive: true })
          .then(function () {
            f.reset(); yaz(''); s.innerHTML = TIK + '<p></p>'; s.querySelector('p').textContent = M('tesekkur');
            s.className = 'sa-sonuc sa-acik'; f.classList.add('sa-gonderildi'); goster(s); try { s.focus({ preventScroll: true }); } catch (e) { }
          })
          .catch(function () {
            b.disabled = false; yaz(''); s.innerHTML = '<p></p>'; s.querySelector('p').textContent = M('hata');
            if (waAdres) { var a = document.createElement('a'); a.href = waAdres; a.target = '_blank'; a.rel = 'noopener'; a.textContent = M('wa'); s.appendChild(a); }
            s.className = 'sa-sonuc sa-acik sa-hata-blok'; goster(s);
          });
      });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
