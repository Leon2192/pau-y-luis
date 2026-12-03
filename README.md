# Paula y Luis

Invitación digital de boda en React, JavaScript y Vite. La paleta floral y el recorrido se desarrollaron a partir del [prompt del proyecto](PROMPT.md).

## Ejecutar en local

```bash
npm ci
npm run dev
```

Abrí la URL local que imprime Vite. Para generar los archivos de producción ejecutá `npm run build`. Quedan en `dist/`.

## Personalizar

La apertura usa `public/images/sobre1.jpeg` como imagen inicial y reproduce `public/images/sobre1.mp4` al tocar el sobre. La portada empieza a aparecer durante el último tramo del video. Si el clip falta o el navegador no puede reproducirlo, el sobre se funde directamente con la portada.

Editá `src/data/invitation.js` para actualizar nombres, fecha, horarios, zona horaria, ubicación, vestimenta, alias, galería y mensajes. Las fechas deben incluir el desplazamiento horario del evento, por ejemplo `2027-11-20T17:30:00-03:00`. Las imágenes de muestra están en `public/images/` y la composición visual en `src/styles.css`.

Para habilitar la música, guardá el audio en `public/` y asigná su ruta a `audio`, por ejemplo `publicFile('cancion.mp3')`. Para recibir las confirmaciones, configurá `rsvpUrl` con un endpoint HTTPS que acepte solicitudes `POST` en JSON con los campos `name`, `attendance` (`si` o `no`) y `diet`. Sin endpoint, el formulario funciona en modo de prueba y muestra un mensaje al completarlo.
