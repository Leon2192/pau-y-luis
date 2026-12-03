# Prompt para ajustar la apertura de Paula y Luis

Modificá únicamente la pantalla inicial del proyecto `paula-y-luis/`, hecho con React, JavaScript y Vite. Concentrá los cambios en el componente `Opening` de `src/main.jsx` y sus estilos en `src/styles.css`. El resultado debe sentirse como abrir un sobre de papel desde el celular. Después de abrirlo, mostrá la portada actual de la invitación.

## Referencia

Tomá como referencia la apertura de la [demo Lirio de Moon Tarjetas](https://moontarjetas.com.ar/bodalirio-v01-demo-full/). Usá el video y las capturas adjuntas, si están disponibles, para medir el encuadre, la escala del sobre, el espacio alrededor, la posición del sello y el ritmo de cada movimiento. Conservá ese comportamiento con una pieza gráfica propia para Paula y Luis. Si no podés consultar la demo o los adjuntos, seguí la secuencia de abajo e indicá qué decisiones visuales quedaron provisionales.

## Lo que debe ver el invitado

- Al cargar, el sobre cerrado es el único objeto visible, centrado sobre un fondo liso de pantalla completa. Quitá de la entrada la foto de fondo, la composición en dos columnas, el título, la fecha y el botón separado. El sobre entero es el botón y lleva la etiqueta accesible «Abrir invitación». Si hay iniciales, van únicamente en el sello.
- Al tocar el sobre, el sello cede y la solapa triangular gira sobre su borde superior. La carta sube desde el interior y, cuando termina de salir, da paso a la portada. La carta queda parcialmente oculta por el bolsillo delantero durante la salida. Usá capas que mantengan visibles el pliegue, el borde y el cambio de sombra al abrir.
- Coordiná los movimientos como una sola secuencia. Si hay video, tomá los tiempos de ahí. Como punto de partida sin video, usá 0–150 ms para el sello, 140–460 ms para la solapa, 380–790 ms para la carta y 760–950 ms para el paso a la portada.

## Verificación

Probá la entrada en celular y escritorio. Comprobá que el sobre se vea completo, que responda al primer toque y que Enter y Espacio también lo activen. Evitá que un segundo toque reinicie la secuencia. Respetá `prefers-reduced-motion` con un paso directo a la portada. Compará tres momentos con la referencia cuando esté disponible, con el sobre cerrado, la solapa abierta y la carta saliendo. Ejecutá `npm run build` al terminar.
