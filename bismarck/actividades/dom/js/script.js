// U4: ejemplos de manipulación del DOM con JavaScript.
document.addEventListener('DOMContentLoaded', function () {
  // 1. Cambiar el contenido de un elemento.
  const saludo = document.getElementById('saludo');
  const botonSaludo = document.getElementById('botonSaludo');
  if (botonSaludo && saludo) {
    botonSaludo.addEventListener('click', function () {
      saludo.textContent = '¡Gracias por visitar el portafolio de Lucía!';
    });
  }

  // 2. Modificar los estilos CSS directamente desde JavaScript.
  const botonEstilo = document.getElementById('botonEstilo');
  const textoEstilo = document.getElementById('textoEstilo');
  if (botonEstilo && textoEstilo) {
    botonEstilo.addEventListener('click', function () {
      textoEstilo.style.color = '#9a5820';
      textoEstilo.style.fontSize = '1.2rem';
      textoEstilo.style.fontWeight = '700';
    });
  }

  // 3. Agregar y quitar una clase con classList.toggle().
  const botonClase = document.getElementById('botonClase');
  const experiencia = document.getElementById('experienciaDestacada');
  if (botonClase && experiencia) {
    botonClase.addEventListener('click', function () {
      experiencia.classList.toggle('highlighted');
    });
  }

  // 4. Consultar y modificar atributos de un elemento HTML.
  const botonAtributo = document.getElementById('botonAtributo');
  const imagen = document.getElementById('fotoPerfil');
  const avisoAtributo = document.getElementById('avisoAtributo');
  if (botonAtributo && imagen && avisoAtributo) {
    botonAtributo.addEventListener('click', function () {
      const anterior = imagen.getAttribute('alt');
      imagen.setAttribute('alt', 'Ilustración actualizada de Lucía Mendoza');
      avisoAtributo.textContent = 'Atributo alt anterior: ' + anterior +
        ' | Nuevo: ' + imagen.getAttribute('alt');
    });
  }

  // 5. Escuchar eventos de tres maneras diferentes.
  // Forma 1: addEventListener (en el formulario de referencias).
  const selector = document.getElementById('tipoReferencia');
  const resultado = document.getElementById('resultadoEvento');
  if (selector && resultado) {
    selector.addEventListener('change', function () {
      resultado.textContent = 'Seleccionaste: ' + selector.value;
    });
  }

  // 6. Crear, insertar y eliminar elementos del DOM.
  const botonAgregar = document.getElementById('botonAgregar');
  const botonEliminar = document.getElementById('botonEliminar');
  const lista = document.getElementById('listaProyectos');
  let contador = 1;
  if (botonAgregar && botonEliminar && lista) {
    botonAgregar.addEventListener('click', function () {
      const nuevo = document.createElement('li');
      nuevo.className = 'list-group-item proyecto-nuevo';
      nuevo.textContent = 'Proyecto de práctica agregado #' + contador++;
      lista.appendChild(nuevo);
    });
    botonEliminar.addEventListener('click', function () {
      const nuevos = lista.querySelectorAll('.proyecto-nuevo');
      if (nuevos.length > 0) nuevos[nuevos.length - 1].remove();
    });
  }
});

// Forma 2 de evento: función invocada desde onclick en HTML.
function mostrarDisponibilidad() {
  const salida = document.getElementById('disponibilidad');
  if (salida) salida.textContent = 'Disponible para proyectos freelance.';
}

// Forma 3 de evento: asignación a la propiedad onmouseover.
const indicador = document.getElementById('zonaEvento');
if (indicador) {
  indicador.onmouseover = function () {
    indicador.textContent = '¡Detecté el movimiento del mouse!';
  };
}
