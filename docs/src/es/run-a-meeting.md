# Presentar una reunión {#run-a-meeting}

Qué hacer antes, durante y después de una reunión, en el orden en que lo necesitarás.

## Antes de la reunión {#before}

Abre M³ con tiempo para resolver lo que pueda faltar, por ejemplo, media hora antes. Se abre en el día de la reunión.

1. **Revisa la lista.** Cada elemento muestra su imagen y su botón de reproducción. Si M³ dice que falta algo, [aquí se explica qué hacer](/fix-a-problem#media-missing).
2. **Mira el televisor.** Debería mostrar el texto del año.
3. **Deja que suene la música.** La música de fondo empieza sola antes de la reunión y se detiene justo antes del comienzo. Su botón, en la parte inferior de la ventana, muestra el tiempo que queda.
4. **Repasa la lista de tareas.** M³ muestra un panel con lo que queda por hacer antes de la reunión. Puedes [cambiar las tareas](/settings-guide#before-after-meeting-quick-actions) para que coincidan con las de tu salón.

## Mostrar algo {#show}

Haz clic en el botón de reproducción de un elemento. Se muestra al instante en el televisor.

<AppPicture name="main-window" />

- **Un video o una canción** da paso al texto del año cuando termina. Para terminar antes, haz clic en el botón de detener.
- **Una imagen** se queda hasta que la detienes o muestras el elemento siguiente.
- **Para ampliar una imagen**, usa los botones de su miniatura, o mantén pulsada la tecla **Ctrl** y gira la rueda del ratón. Luego arrastra la miniatura para mover la imagen.

Para pasar de un elemento a otro, reproducir, pausar y detener con el teclado, activa la opción [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) y elige las teclas. Funcionan incluso cuando otro programa está en primer plano.

## Ocultar la ventana de archivos multimedia {#hide}

Para mostrar lo que hay detrás de M³ en el televisor, como la ventana de Zoom, haz clic en el botón con una pantalla, en la parte inferior de la ventana, y luego en `app:hide-media-display`. El mismo botón hace que vuelva el texto del año.

Para una parte que alguien presenta desde Zoom, [M³ puede hacer más](/zoom-obs#remote-part).

## Presentar el sitio web {#website}

1. A la izquierda, haz clic en `app:titles.presentWebsite`.
2. Haz clic en `app:open-website`. El sitio web se abre en su propia ventana, que solo ves tú.
3. Ve a la página que necesitas.
4. Haz clic en `app:start-mirroring`. El televisor muestra ahora esa ventana, con un puntero grande y fácil de seguir.
5. Cuando termines, haz clic en `app:stop-mirroring`.

Solo se puede presentar el sitio web oficial de los testigos de Jehová.

## Después de la reunión {#after}

Después de la oración de conclusión, vuelve a poner la música con el botón que muestra M³ o con el botón de música de la parte inferior de la ventana. Una segunda lista de tareas te ayuda a dejar el salón como debe quedar.

## Grabar la reunión {#record}

M³ no graba por sí mismo, pero puede iniciar y detener el programa que lo hace:

- **OBS Studio**: activa la opción [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls).
- **Otro programa**: activa la opción [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration) e introduce los atajos que lo inician y lo detienen.
