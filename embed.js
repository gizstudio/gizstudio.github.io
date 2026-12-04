/*
 * Konfigüratör — gömülü tasarım modülü yükleyicisi (Aşama 13).
 * Kullanım (firma sitesi):
 *   <script src="https://UYGULAMA/embed.js" data-key="FIRMA_ANAHTARI" async></script>
 * İsteğe bağlı: data-target="#kutu" (yerleşim), data-lang="tr|en".
 * Araç yalıtılmış bir iframe'de açılır; yüksekliği içeriğe göre kendiliğinden ayarlanır.
 */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var key = script.getAttribute('data-key');
  if (!key) return;
  var origin = new URL(script.src).origin;
  var lang = script.getAttribute('data-lang') || document.documentElement.lang || 'tr';
  var targetSel = script.getAttribute('data-target');
  var target = targetSel ? document.querySelector(targetSel) : null;
  var frame = document.createElement('iframe');
  frame.src =
    origin +
    '/embed/' +
    encodeURIComponent(key) +
    '?parent=' +
    encodeURIComponent(window.location.origin) +
    '&lang=' +
    encodeURIComponent(lang.slice(0, 2));
  frame.title = 'Tasarım aracı';
  frame.setAttribute('allow', 'xr-spatial-tracking; clipboard-write');
  frame.setAttribute('loading', 'lazy');
  frame.style.cssText =
    'display:block;width:100%;min-height:680px;border:0;background:transparent;';
  frame.setAttribute('data-konfig-embed', key);
  if (target) target.appendChild(frame);
  else script.parentNode.insertBefore(frame, script.nextSibling);
  window.addEventListener('message', function (e) {
    if (e.origin !== origin || e.source !== frame.contentWindow) return;
    var d = e.data || {};
    if (d.type === 'konfig:height' && typeof d.height === 'number') {
      frame.style.height = Math.max(480, Math.ceil(d.height)) + 'px';
    }
  });
})();
