/* Built by Sword Lab | Copyright (c) 2026 Sword Lab (Y. Yavuz Kılıç) - Aidora */
/* F918-C5 'Sizi arayalim': (1) her sayfada UTM / gclid / fbclid + giris sayfasi + yonlendiren sessionStorage'a; (2) .sa-form gonderimi Aidora lead girisine (no-cors, sir YOK). */
(function () {
  var A = 'aidora_utm', K = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
  var oku = function () { try { return JSON.parse(sessionStorage.getItem(A) || 'null'); } catch (e) { return null; } };
  try {
    var q = new URLSearchParams(location.search), v = {}, var_ = false;
    K.forEach(function (k) { var x = q.get(k); if (x) { v[k] = x.slice(0, 200); var_ = true; } });
    if (var_ || !oku()) { v.sayfa = location.href.slice(0, 500); v.yonlendiren = (document.referrer || '').slice(0, 500); sessionStorage.setItem(A, JSON.stringify(v)); }
  } catch (e) { }
  var kur = function () {
    Array.prototype.forEach.call(document.querySelectorAll('form.sa-form'), function (f) {
      var t0 = Date.now(), d = f.querySelector('.sa-durum'), b = f.querySelector('.sa-dugme');
      var yaz = function (m, s) { d.textContent = m; d.className = 'sa-durum' + (s ? ' ' + s : ''); };
      f.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var ad = f.ad.value.trim(), tel = f.telefon.value.replace(/[^0-9+]/g, '');
        if (!ad) { yaz('Lütfen adınızı yazın.', 'sa-hata'); f.ad.focus(); return; }
        if (tel.replace(/[^0-9]/g, '').length < 10) { yaz('Lütfen telefon numaranızı alan koduyla yazın.', 'sa-hata'); f.telefon.focus(); return; }
        if (!f.kvkk.checked) { yaz('Devam etmek için KVKK onay kutusunu işaretleyin.', 'sa-hata'); f.kvkk.focus(); return; }
        var p = new URLSearchParams(), u = oku() || {};
        p.set('ad', ad.slice(0, 120)); p.set('telefon', f.telefon.value.slice(0, 40)); p.set('tedavi', f.tedavi.value); p.set('kvkk', 'evet');
        p.set('web_sitesi', f.web_sitesi.value); p.set('sure', String(Date.now() - t0));
        p.set('istek_id', 'web-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10));
        Object.keys(u).forEach(function (k) { if (u[k]) p.set(k, u[k]); });
        if (!p.get('sayfa')) p.set('sayfa', location.href.slice(0, 500));
        b.disabled = true; yaz('Gönderiliyor');
        fetch(f.getAttribute('data-uc'), { method: 'POST', mode: 'no-cors', body: p, keepalive: true })
          .then(function () { f.reset(); yaz('Teşekkürler, numaranızı aldık. Hasta koordinatörümüz sizi arayacak.', 'sa-tamam'); })
          .catch(function () { b.disabled = false; yaz('Gönderilemedi. Lütfen tekrar deneyin ya da WhatsApp\'tan yazın.', 'sa-hata'); });
      });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur); else kur();
})();
