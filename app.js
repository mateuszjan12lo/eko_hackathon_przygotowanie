// Przyciski: kopiuj blok kodu, kopiuj cały plik, pobierz plik .md
(function () {
  function flash(btn, text) {
    var old = btn.textContent;
    btn.textContent = text;
    btn.classList.add('done');
    setTimeout(function () { btn.textContent = old; btn.classList.remove('done'); }, 1600);
  }

  function copyText(text, btn) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); flash(btn, '✔ Skopiowano'); } catch (e) { flash(btn, 'Zaznacz i Ctrl+C'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { flash(btn, '✔ Skopiowano'); }, fallback);
    } else { fallback(); }
  }

  // przycisk "Kopiuj" przy każdym bloku kodu
  document.querySelectorAll('.md pre').forEach(function (pre) {
    var wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    var code = pre.querySelector('code');
    var m = code && code.className.match(/language-(\w+)/);
    if (m) {
      var lang = document.createElement('span');
      lang.className = 'lang'; lang.textContent = m[1];
      wrap.appendChild(lang);
    }
    var btn = document.createElement('button');
    btn.className = 'copy'; btn.type = 'button'; btn.textContent = '📋 Kopiuj';
    btn.addEventListener('click', function () { copyText((code || pre).innerText.replace(/\n$/, ''), btn); });
    wrap.appendChild(btn);
  });

  // cały plik
  var all = document.querySelector('[data-copy-all]');
  if (all) all.addEventListener('click', function () { copyText(window.RAW_MD || '', all); });

  var dl = document.querySelector('[data-download]');
  if (dl) dl.addEventListener('click', function () {
    var blob = new Blob([window.RAW_MD || ''], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = dl.getAttribute('data-download');
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  // zamknij menu na telefonie po kliknięciu
  document.querySelectorAll('.side a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  });
})();
