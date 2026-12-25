# Diseño de Puerta Moraya

**Idea.** La comida pone el color. En la portada eliges un plato: llega al centro y tiñe la pantalla. No hay dibujos, símbolos ni adornos.

**Color.** Cobre y aguamarina en seis tonos: `cobre`, `aguamarina`, `petroleo`, `durazno`, `laguna` y `oxido`. Cada tono trae su tinta y su luz en `[data-tema]` y `[data-tono]`, al inicio de `css/estilos.css`: `--f` es el fondo, `--t` el texto y `--g` la luz suave detrás del plato. Para cambiar un color basta con editar su variable. La luz no debe llegar al texto: le quita contraste. El botón de contacto y la sección final usan el color del plato elegido.

**Letra.** Alegreya Sans en tres pesos: 400 para leer, 500 para apoyar y 800 para títulos.

**Portada.** Seis platos recortados y siempre completos en `assets/img/portada/` (grande y `-m` pequeño). Solo dan la vuelta los que se fotografiaron desde arriba. El cambio automático se detiene al tocar la mesa y tiene botón de pausa. Para cambiar los platos, edita `MESA` en `diseno/herramientas/arma-html.mjs`.

**Movimiento.** Se usa para mostrar un cambio: de plato, de color o de foto pequeña a grande. Con movimiento reducido todo cambia al instante y nada se mueve solo.

**Cambiar contenido.** Los platos están en `diseno/herramientas/arma-html.mjs` y el resto en `diseno/plantilla.html`. Después: `node diseno/herramientas/arma-html.mjs`. No edites `index.html` a mano: ese comando lo vuelve a escribir. El horario de apertura también está en `js/app.js`.

**Versión anterior.** `diseno/version-1-retablo.zip` guarda la primera, con puertas y flores pintadas. `diseno/version-2-blanca.zip` guarda la segunda, con portada verde y fondo blanco. `diseno/version-3-colores-vivos.zip` guarda el código de la tercera, con rojo, amarillo y azul intensos.
