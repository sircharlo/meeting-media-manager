# Zoom y OBS Studio {#zoom-obs}

M³ puede mostrar los archivos multimedia a quienes asisten por Zoom al mismo tiempo que en el televisor. La manera de hacerlo depende de lo que use tu salón.

## ¿Cuál necesitas? {#which}

- **Solo Zoom, en Windows**: usa el [Administrador de reuniones de Zoom](#zoom-manager). Comparte la imagen y el sonido, y se encarga de Zoom antes y después de la reunión.
- **Solo Zoom, en una Mac**: usa el [Administrador de reuniones de Zoom](#zoom-manager) para compartir los archivos multimedia y encargarte de Zoom antes y después de la reunión, o el [atajo para compartir](#zoom-shortcut).
- **Solo Zoom, en Linux**: usa el [atajo para compartir](#zoom-shortcut).
- **OBS Studio envía el video del salón a Zoom**: [conecta M³ a OBS Studio](#obs). Cambia las escenas por ti, pero no transmite el sonido.
- **OBS Studio, pero los videos no se ven fluidos o no tienen sonido en Zoom**: usa los dos. [OBS Studio muestra las imágenes y Zoom comparte los videos](#both).

Si no hay nadie en el Salón del Reino, quizá no necesites nada de esto: consulta [Cuando todos están en Zoom](/everyone-on-zoom).

## Administrador de reuniones de Zoom {#zoom-manager}

En Windows y macOS, M³ puede usar los botones de Zoom por ti: abrir la reunión, activar el micrófono y la cámara, silenciar a todos cuando empieza la reunión, permitir que activen su micrófono después, compartir los archivos multimedia y avisarte de las manos levantadas. Organizar las ventanas solo es posible en Windows. La primera vez que Zoom comparte el sonido en una Mac, puede pedir la contraseña de administrador de la Mac para instalar su dispositivo de audio. Es una función nueva y todavía está en fase beta.

1. Abre la reunión de tu congregación en Zoom, como anfitrión.
2. En la configuración, en la sección `app:integrations`, activa la opción [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Sigue los pasos del asistente. Prueba todo contigo y luego te pregunta qué debe hacer M³.

Antes de cada reunión, M³ puede comprobar que todo sigue funcionando. Si algo no funciona, te dice qué es y deja Zoom en tus manos. Mientras M³ usa los botones de Zoom, no toques el ratón: solo tarda unos segundos.

Si Zoom se actualiza o se cambia su idioma, es posible que M³ te pida que repitas los pasos del asistente.

## Compartir con un atajo {#zoom-shortcut}

En cualquier sistema, M³ puede usar el atajo de Zoom para empezar y dejar de compartir:

1. En la configuración de Zoom, en **Atajos de teclado**, busca el que inicia y detiene la pantalla compartida. Activa **Atajo global** para ese atajo.
2. En la configuración de M³, en la sección `app:integrations`, activa la opción [`app:zoomEnable`](/settings-guide#enable-zoom) e introduce el mismo atajo.
3. Reproduce un video. La primera vez, Zoom pregunta qué compartir: elige la pantalla o la ventana donde se ven los archivos multimedia y activa **Compartir sonido**.

En una Mac, macOS también tiene que permitir que M³ pulse teclas en otros programas. Si no pasa nada en Zoom, abre **Configuración del Sistema** y luego **Privacidad y seguridad**:

- **macOS 27.3 y posteriores**: abre **System & App Protection Override**, haz clic en **+**, añade Meeting Media Manager, haz clic en **Choose Apps** y elige Zoom.
- **macOS 27.0 a 27.2**: abre **Device Control and Data Access** y activa Meeting Media Manager.
- **macOS 26 y anteriores**: abre **Accesibilidad** y activa Meeting Media Manager.

Después, cierra M³ y ábrelo de nuevo.

Durante la reunión, deja que sea M³ quien deje de compartir. Si lo haces tú en Zoom, M³ no se entera, y el siguiente elemento hace lo contrario de lo que esperas.

## OBS Studio {#obs}

1. En OBS Studio, abre **Herramientas** y luego **Configuración del servidor WebSocket**. Activa el servidor y copia su puerto y su contraseña. No hay que instalar nada: forma parte de OBS Studio desde la versión 28.
2. En OBS Studio, ten al menos dos escenas: una que muestre la plataforma y otra que capture la ventana de archivos multimedia de M³.
3. En la configuración de M³, en la sección `app:integrations`, activa la opción [`app:obsEnable`](/settings-guide#enable-obs). Introduce el puerto y la contraseña.
4. Elige las escenas. M³ pasa a la escena de archivos multimedia cuando se reproduce algo y luego vuelve a la plataforma.

Para mostrar una imagen primero en el salón, y en Zoom solo cuando tú decidas, activa la opción [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## El sonido de los videos {#sound}

- **Cuando Zoom comparte los archivos multimedia**, también comparte el sonido, siempre que **Compartir sonido** esté activado en la ventana para compartir de Zoom.
- **Cuando OBS Studio muestra los archivos multimedia**, Zoom recibe una imagen sin sonido, como de cualquier cámara. El sonido debe llegar por el micrófono de Zoom: normalmente lo envía ahí la consola de sonido del salón.

Si quienes están en Zoom oyen mal la música, a trozos, es que Zoom la trata como ruido. En la configuración de Zoom, en **Audio**, elige **Sonido original para músicos**. Zoom recuerda esta elección.

Si lo oyen dos veces o con eco, activa la opción [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), o silencia el micrófono del salón en Zoom durante los videos.

## Los dos a la vez {#both}

Con M³ conectado a OBS Studio y configurado para compartir en Zoom, activa la opción [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Así, OBS Studio muestra las imágenes y Zoom comparte los videos con su sonido.

## Cuando alguien que está en Zoom tiene una parte {#remote-part}

La ventana de Zoom espera en el televisor, detrás de la ventana de archivos multimedia. Para verla, basta con ocultar la ventana de archivos multimedia.

1. Antes de la reunión, M³ pregunta si alguien va a presentar algo desde Zoom. Responde que sí y elige las partes.
2. M³ pone la ventana de Zoom en pantalla completa en el televisor.
3. Cuando empiece la parte, haz clic en `app:zoom-on-tv-show` junto a su título en la lista de archivos multimedia. En el caso del discurso público o el Estudio de La Atalaya, el botón está junto al título de la sección. El televisor muestra Zoom, y una barra naranja en la parte inferior de la ventana de M³ lo indica.
4. Cuando termine, haz clic en `app:show-media-display`, junto al título o en la barra.

Si reproduces una imagen o un video de la parte, el televisor lo muestra y luego vuelve a Zoom. Si reproduces una canción o un archivo multimedia de otra parte, la parte desde Zoom se da por terminada.

[Pruébalo en tu navegador](/zoom-display-setup-demo) para ver cómo funciona.

Una vez configurado Zoom en M³, todas las partes tienen este botón, aunque no tengan archivos multimedia, así que también puedes usarlo para una parte que no hayas elegido. Si en tu congregación nadie presenta partes desde Zoom, desactiva `app:zoomDisplaySetupHelp`: así los botones solo aparecen los días en que hayas elegido partes. Para elegir las partes de cualquier día, elige `app:extra-media` y luego `app:zoom-parts`.

Si a última hora resulta que un discursante participará por Zoom y la ventana de Zoom aún no está en el televisor, elige `app:extra-media` y luego `app:zoom-display-setup-run-again`.

Funciona mejor con dos ventanas de Zoom. En la configuración de Zoom, pon **Meeting window view** en **Dual window**.

## Manos levantadas {#raised-hands}

Con el Administrador de reuniones de Zoom, M³ puede decirte quién levanta la mano, dejar que le actives el micrófono con un clic y, después, silenciarlo y bajarle la mano. Activa la opción [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Los nombres también se pueden mostrar en el [cronómetro y la tableta](/timer) de la plataforma.

M³ lee las manos levantadas en la lista de participantes de Zoom, así que mantén abiertas la ventana de Zoom y esa lista. La ventana puede quedarse detrás de M³. Si minimizas Zoom o cierras la lista, M³ las deja así y te avisa de que no puede ver las manos levantadas.
