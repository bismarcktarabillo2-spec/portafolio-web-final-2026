// Interacciones del sitio COSMOS. El carrusel utiliza el componente de Bootstrap.
document.addEventListener('DOMContentLoaded', function () {
  const menuBoton = document.getElementById('menuBoton');
  const menu = document.getElementById('menuPrincipal');
  if (menuBoton && menu) {
    menuBoton.addEventListener('click', function () {
      const abierto = menu.classList.toggle('show');
      menuBoton.setAttribute('aria-expanded', String(abierto));
    });
    menu.querySelectorAll('a').forEach(function (enlace) {
      enlace.addEventListener('click', function () {
        menu.classList.remove('show');
        menuBoton.setAttribute('aria-expanded', 'false');
      });
    });
  }
  const formulario = document.getElementById('contactForm');
  const estado = document.getElementById('formStatus');
  if (formulario) {
    formulario.addEventListener('submit', function (evento) {
      evento.preventDefault();
      if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
      }
      estado.textContent = '¡Gracias! Este formulario es una demostración y no envía datos a un servidor.';
      estado.style.color = '#67e8f9';
      formulario.reset();
    });
  }
});
