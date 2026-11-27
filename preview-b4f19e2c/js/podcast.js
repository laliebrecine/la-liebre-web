// La Liebre Podcast — últimos episodios del canal de YouTube.
// Se leen en cada visita desde el feed oficial del canal, así la página
// muestra los estrenos sin que nadie tenga que editar el HTML.
(function () {
  var CANAL_ID = 'UCirBj4UIRUlIuVsKXFo5jbg';
  var FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + CANAL_ID;
  // Lista de subidas del canal (UC… → UU…): el reproductor oficial también
  // se actualiza solo, y sirve si el feed no se puede leer en el navegador.
  var LISTA_SUBIDAS = 'UU' + CANAL_ID.slice(2);
  var MAX = 3;

  var player = document.getElementById('podcast-player');
  var lista = document.getElementById('podcast-lista');
  if (!player || !lista) return;

  var meses = ['enero','febrero','marzo','abril','mayo','junio',
               'julio','agosto','septiembre','octubre','noviembre','diciembre'];

  function fechaEs(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    // America/Guayaquil (UTC−5, sin horario de verano)
    var local = new Date(d.getTime() - 5 * 60 * 60 * 1000);
    return local.getUTCDate() + ' de ' + meses[local.getUTCMonth()] + ' de ' + local.getUTCFullYear();
  }

  // rss2json leaves entities like &quot; as text; decode before escaping.
  function decodeEnt(s) {
    var t = document.createElement('textarea');
    t.innerHTML = String(s);
    return t.value;
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function pintar(episodios) {
    if (!episodios.length) {
      mostrarRespaldo();
      return;
    }
    var primero = episodios[0];
    player.innerHTML =
      '<div class="podcast-player__marco" style="background-image:url(https://i.ytimg.com/vi/' + encodeURIComponent(primero.id) + '/hqdefault.jpg)">' +
        '<iframe title="' + esc(primero.titulo) + '" ' +
          'src="https://www.youtube.com/embed/' + encodeURIComponent(primero.id) + '" ' +
          'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
          'allowfullscreen loading="lazy"></iframe>' +
      '</div>' +
      '<p class="podcast-player__titulo">' + esc(primero.titulo) + '</p>' +
      (primero.fecha ? '<p class="podcast-player__fecha">' + esc(primero.fecha) + '</p>' : '');

    lista.innerHTML = episodios.map(function (e, i) {
      return '<li>' +
        '<button type="button" class="podcast-tarjeta' + (i === 0 ? ' is-activa' : '') + '" data-id="' + esc(e.id) + '" data-titulo="' + esc(e.titulo) + '" data-fecha="' + esc(e.fecha) + '">' +
          '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(e.id) + '/hqdefault.jpg" alt="" />' +
          '<span class="podcast-tarjeta__texto">' +
            '<span class="podcast-tarjeta__titulo">' + esc(e.titulo) + '</span>' +
            (e.fecha ? '<span class="podcast-tarjeta__fecha">' + esc(e.fecha) + '</span>' : '') +
          '</span>' +
        '</button>' +
      '</li>';
    }).join('');
  }

  function mostrar(id, titulo, fecha) {
    var marco = player.querySelector('iframe');
    var t = player.querySelector('.podcast-player__titulo');
    var f = player.querySelector('.podcast-player__fecha');
    if (marco) {
      marco.src = 'https://www.youtube.com/embed/' + encodeURIComponent(id) + '?autoplay=0';
      marco.title = titulo;
    }
    if (t) t.textContent = titulo;
    if (f) f.textContent = fecha || '';
    Array.prototype.forEach.call(lista.querySelectorAll('.podcast-tarjeta'), function (btn) {
      if (btn.getAttribute('data-id') === id) btn.classList.add('is-activa');
      else btn.classList.remove('is-activa');
    });
  }

  lista.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.podcast-tarjeta');
    if (!btn) return;
    mostrar(btn.getAttribute('data-id'), btn.getAttribute('data-titulo'), btn.getAttribute('data-fecha'));
  });

  function mostrarRespaldo() {
    player.innerHTML =
      '<div class="podcast-player__marco">' +
        '<iframe title="La Liebre Podcast en YouTube" ' +
          'src="https://www.youtube.com/embed/videoseries?list=' + encodeURIComponent(LISTA_SUBIDAS) + '" ' +
          'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
          'allowfullscreen loading="lazy"></iframe>' +
      '</div>' +
      '<p class="podcast-player__titulo">La Liebre Podcast en YouTube</p>';
    lista.innerHTML = '';
  }

  function deAtom(xml) {
    var doc = new DOMParser().parseFromString(xml, 'text/xml');
    if (doc.querySelector('parsererror')) return [];
    var entradas = doc.getElementsByTagName('entry');
    var out = [];
    for (var i = 0; i < entradas.length && out.length < MAX; i++) {
      var e = entradas[i];
      var id = (e.getElementsByTagName('yt:videoId')[0] || e.getElementsByTagName('videoId')[0]);
      var title = e.getElementsByTagName('title')[0];
      var pub = e.getElementsByTagName('published')[0];
      if (!id || !title) continue;
      out.push({
        id: id.textContent,
        titulo: decodeEnt(title.textContent),
        fecha: pub ? fechaEs(pub.textContent) : ''
      });
    }
    return out;
  }

  function deRss2Json(data) {
    var items = (data && data.items) || [];
    return items.slice(0, MAX).map(function (it) {
      var id = '';
      var m = String(it.link || it.guid || '').match(/[?&]v=([\w-]+)/) ||
              String(it.guid || '').match(/yt:video:([\w-]+)/);
      if (m) id = m[1];
      return {
        id: id,
        titulo: decodeEnt(it.title || ''),
        fecha: it.pubDate ? fechaEs(it.pubDate) : ''
      };
    }).filter(function (e) { return e.id; });
  }

  function pedir(url) {
    return fetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r;
    });
  }

  // 1) El feed oficial de YouTube. 2) El mismo feed, pasado por rss2json,
  //    porque el navegador no puede leer el XML de YouTube en directo (CORS).
  pedir(FEED)
    .then(function (r) { return r.text(); })
    .then(function (xml) {
      var eps = deAtom(xml);
      if (!eps.length) throw new Error('feed vacío');
      pintar(eps);
    })
    .catch(function () {
      var proxy = 'https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(FEED);
      return pedir(proxy)
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var eps = deRss2Json(data);
          if (!eps.length) throw new Error('rss2json vacío');
          pintar(eps);
        });
    })
    .catch(function () {
      mostrarRespaldo();
    });
})();
