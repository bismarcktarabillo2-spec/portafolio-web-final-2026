# Portafolio web — Programación Web I, semestre 2-2026

Sitio grupal con una página individual para cada integrante.

- [Sitio publicado](https://bismarcktarabillo2-spec.github.io/portafolio-web-desarrollo-web-i-2026/)
- [Página de Bismarck](https://bismarcktarabillo2-spec.github.io/portafolio-web-desarrollo-web-i-2026/bismarck/)
- [Página de Matías](https://bismarcktarabillo2-spec.github.io/portafolio-web-desarrollo-web-i-2026/matt/)

## Integrantes

- Bismarck Tarabillo Núñez — [GitHub](https://github.com/bismarcktarabillo2-spec)
- Matías Gonzales — [GitHub](https://github.com/Mattgonz35)

## Estructura

- `index.html`: portada del equipo.
- `bismarck/index.html`: actividades individuales de Bismarck, con veintidós tarjetas organizadas por unidad. Cada actividad tiene su propia carpeta en `bismarck/actividades/`.
- `matt/index.html`: página individual de Matías, con el proyecto colaborativo AUREUM y espacio para sus entregas.
- `assets/`: Bootstrap y estilos locales del portafolio.

Los archivos de cada práctica están en `bismarck/actividades/` y `matt/actividades/`. Las evidencias adicionales de Bismarck también están en carpetas propias dentro de `bismarck/actividades/`. Se conserva la URL anterior del PDF de la infografía Bootstrap para no romper enlaces ya compartidos. Algunas rutas de recursos se corrigieron para que las entregas funcionen en GitHub Pages. Las tarjetas muestran capturas cuando existían en Teams y, en los demás casos, una vista previa del proyecto.

## Trabajo en ramas

1. Bismarck trabaja en `bismarck/portafolio` y Matías en `matt/portafolio`.
2. Cada estudiante agrega sus propias actividades, capturas y commits en su rama.
3. Se integran los cambios mediante pull requests a `main`.

La rama inicial y los archivos recuperados fueron preparados para arrancar el proyecto; cada estudiante debe registrar sus propios commits de aquí en adelante. La página de Matías requiere sus demás entregas individuales.

## Ejecutar en local

Abrir `index.html` o servir la carpeta con `python -m http.server 8000` y entrar a `http://localhost:8000/`.

## Tecnologías

HTML, CSS, JavaScript, Bootstrap local, Git y GitHub Pages.
