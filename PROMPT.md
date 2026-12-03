# Prompt para crear la invitación digital de Paula y Luis

Creá una invitación digital de boda titulada **Paula y Luis**. Implementala como proyecto independiente en `paula-y-luis/`, dentro de este workspace, con **React, JavaScript (JSX), Vite y CSS**. Conservá los proyectos existentes en sus carpetas.

## Referencia visual

Usá la [demo Lirio de Moon Tarjetas](https://moontarjetas.com.ar/bodalirio-v01-demo-full/) como referencia de experiencia. Si podés abrirla o tenés capturas, recorré la invitación desde el ingreso hasta el cierre. Identificá la secuencia de secciones, la jerarquía tipográfica, las proporciones de las fotos, los cambios de fondo, las transiciones y el comportamiento en celular. Aplicá esos principios a una composición propia, con ilustraciones, monograma, tipografías y recursos visuales elegidos para Paula y Luis.

Al redactar este prompt, la demo exacta no estuvo accesible. Si sigue así, usá la dirección y el orden provisionales de abajo. El [catálogo general de Moon](https://moontarjetas.com.ar/) sirve como referencia de funcionalidades.

## Dirección visual provisional

- Estética de papelería de boda, con fondo marfil, verde oliva suave, tinta oscura y un detalle malva apagado. Usá una serif expresiva para los nombres y una tipografía sencilla y legible para los datos y botones.
- Apertura a pantalla completa con un sobre de papel, un monograma P y L y el botón «Abrir invitación». Al tocarlo, animá la apertura y pasá a la portada. Permití recorrer toda la invitación con desplazamiento vertical.
- Portada con los nombres como elemento principal, fecha visible y un detalle botánico original. Alterná secciones claras y centradas con fotografías amplias. Usá márgenes generosos, divisores finos y una composición fluida en escritorio.
- Usá recursos propios o con licencia adecuada. Si todavía faltan las fotos de la pareja, empleá imágenes de ejemplo reemplazables. Guardá las imágenes y el audio en `public/`.

## Recorrido de la invitación

1. **Apertura.** Sobre animado y acceso a la invitación. Si hay música configurada, iniciá la reproducción a partir de una interacción del invitado y dejá siempre visible el control para pausarla.
2. **Portada.** «Paula y Luis», «Nos casamos», fecha de ejemplo y una foto o ilustración original.
3. **Mensaje y cuenta regresiva.** Un párrafo breve de lorem ipsum y un contador hasta la fecha configurada. Mostrá un mensaje cuando llegue el día.
4. **Ceremonia y fiesta.** Fecha, horarios, dirección y botones «Cómo llegar» y «Agendar». Usá la zona horaria `America/Argentina/Buenos_Aires` al configurar el evento y el archivo `.ics`.
5. **Galería.** Una secuencia de fotos con opción de ampliar y cerrar por toque, clic o teclado.
6. **Vestimenta y regalos.** Texto provisional y un botón para consultar los datos de regalo. Mostrá esos datos y la opción de copiarlos cuando estén configurados.
7. **Confirmación de asistencia.** Formulario con nombre, asistencia y un campo opcional para restricciones alimentarias. En modo demo, indicá en el formulario que el envío es de prueba. Dejá configurable el destino para cuando se defina cómo recibir las respuestas.
8. **Cierre.** Foto o detalle botánico, monograma y un mensaje breve de despedida en lorem ipsum.

## Implementación y entrega

- Centralizá fecha, horarios, dirección, enlaces, galería, audio y textos en `src/data/invitation.js`. Usá lorem ipsum para mensajes y dedicatorias. Conservá títulos, botones y etiquetas en español rioplatense para que se puedan probar.
- Separá las secciones en componentes React. Usá HTML semántico, foco visible y animaciones compatibles con `prefers-reduced-motion`.
- Verificá el recorrido y los controles en vista móvil y de escritorio. Probá abrir el sobre, usar el control de música cuando haya audio, ampliar la galería, descargar el calendario y completar la confirmación de prueba. Ejecutá `npm run build` dentro de `paula-y-luis/` y documentá en el README cómo iniciar el proyecto y editar sus datos.
