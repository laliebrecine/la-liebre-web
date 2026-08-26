// ================================
// LA LIEBRE
// ================================

// Menu hamburguesa (solo se ve por debajo de 900px)
(function () {
  var boton = document.querySelector('.cabecera__toggle');
  var menu = document.getElementById('menu');
  if (!boton || !menu) return;

  function cerrar() {
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú');
    menu.removeAttribute('data-abierto');
  }

  boton.addEventListener('click', function () {
    var abierto = boton.getAttribute('aria-expanded') === 'true';
    if (abierto) {
      cerrar();
    } else {
      boton.setAttribute('aria-expanded', 'true');
      boton.setAttribute('aria-label', 'Cerrar menú');
      menu.setAttribute('data-abierto', 'true');
    }
  });

  // Cerrar con Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') cerrar();
  });

  // Si se agranda la ventana, volver al estado normal
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1200) cerrar();
  });
})();
