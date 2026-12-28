# Solucionar un problema {#fix-a-problem}

Busca abajo lo que ves. Durante una reunión, empieza por el primer paso de cada caso: es el más rápido.

## Faltan archivos multimedia {#media-missing}

1. Haz clic en el botón con una nube, en la parte inferior de la ventana, y luego en `app:refresh-all-meeting-media`.
2. Si tienes el archivo, arrástralo a la lista, o elige `app:locate-missing-media` en el menú del elemento.
3. Comprueba la conexión a internet de la computadora.
4. En la configuración, comprueba la opción [`app:lang`](/settings-guide#meeting-language) y tus días de reunión. Si a menudo no hay archivos multimedia disponibles en tu idioma, elige un [`app:langFallback`](/settings-guide#fallback-language).

Es posible que los archivos multimedia de las semanas siguientes aún no se hayan publicado. M³ vuelve a buscarlos cada vez que se abre.

**Si un elemento que esperabas no está en la lista**, puede que esté oculto: elige `app:extra-media` y luego `app:show-hidden-media`. Durante la visita del superintendente de circuito, algunos elementos se quitan a propósito. Los archivos multimedia del discurso público [los añades tú](/add-media#public-talk).

## No se ve nada en el televisor, o no es lo correcto {#tv}

1. Haz clic en el botón con una pantalla, en la parte inferior de la ventana. Si ves `app:show-media-display`, haz clic ahí.
2. **Los archivos multimedia se ven en la pantalla equivocada**: elige la otra en ese mismo lugar.
3. **No puedes elegir una pantalla**: la computadora solo ve una. Revisa el cable y que el televisor esté encendido, y luego configura la computadora para **extender** su escritorio. En Windows, pulsa **Windows+P**.
4. **El televisor muestra el escritorio de la computadora**: la ventana de archivos multimedia está oculta o no está en pantalla completa. Elige `app:full-screen`.
5. **El televisor está en negro o parpadea**: elige otro modo en [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) y reinicia M³.
6. **Está en negro solo cuando presentas el sitio web, en una Mac**: [vuelve a darle permiso a M³](/set-up#mac).

## No hay sonido en el salón {#hall-sound}

1. Comprueba el volumen de la computadora y el de la consola de sonido.
2. En la configuración de sonido de la computadora, elige la salida que va a la consola de sonido. Al conectar un televisor, suele cambiar.
3. Reinicia M³ después de cambiar la salida.

## Quienes están en Zoom no ven los archivos multimedia {#zoom-picture}

- **Con el Administrador de reuniones de Zoom**: haz clic en su botón, en la parte inferior de la ventana, y luego en `app:zoom-check-test-again`. M³ te dice qué falla.
- **Con el atajo para compartir**: deja de compartir en Zoom, detén el archivo multimedia en M³ y vuelve a reproducirlo. El atajo debe ser el mismo en los dos programas, y **Atajo global** debe estar activado en Zoom. En una Mac, [macOS también tiene que permitir que M³ pulse teclas](/zoom-obs#zoom-shortcut).
- **Con OBS Studio**: comprueba que la cámara de Zoom sea **OBS Virtual Camera** y que esté iniciada en OBS Studio.

## Quienes están en Zoom no oyen los archivos multimedia {#zoom-sound}

1. Si es Zoom el que comparte los archivos multimedia, deja de compartir, vuelve a empezar y activa **Compartir sonido**.
2. Si es OBS Studio el que muestra los archivos multimedia, el sonido tiene que venir del micrófono de Zoom. [Aquí se explica por qué y qué hacer](/zoom-obs#sound).
3. Si lo oyen mal o a trozos, elige **Sonido original para músicos** en la configuración de Zoom, en **Audio**.

## M³ no puede conectarse a OBS Studio {#obs}

1. Abre OBS Studio. Si M³ no se conecta en unos segundos, haz clic en el botón de OBS Studio, en la parte inferior de la ventana de M³: volverá a intentarlo.
2. En OBS Studio, abre **Herramientas** y luego **Configuración del servidor WebSocket**. El servidor debe estar activado.
3. Compara su puerto y su contraseña con los que aparecen [en la configuración de M³](/settings-guide#settings-guide-obs-integration).
4. Si las escenas no cambian, vuelve a elegirlas en la configuración de M³. Puede que se les haya cambiado el nombre o que se hayan eliminado.

## Un video o un archivo de audio no se reproduce {#wont-play}

Algunos archivos de teléfonos están en un formato que no todas las computadoras pueden reproducir. Elige `app:convert-media-to-play` en el menú del elemento.

Si el archivo está en una carpeta en la nube, puede que todavía no esté en la computadora. En OneDrive, Dropbox, iCloud Drive o Google Drive, haz que esté disponible sin conexión.

## M³ no se abre después de una actualización {#update}

Lo más probable es que la actualización se detuviera a medias, por ejemplo, porque se apagó la computadora. Tu configuración sigue ahí.

1. [Descarga M³](/download) de nuevo.
2. Ejecuta el instalador. Repara M³ y conserva tu configuración.

**No desinstales M³ primero**: eso borra su configuración.

Si la computadora no puede conectarse a internet, el instalador suele estar todavía en ella. En Windows, pulsa **Windows+R**, escribe `%LOCALAPPDATA%\meeting-media-manager-updater\pending` y ejecuta el instalador en la carpeta que se abre.

## Un antivirus bloquea M³ {#antivirus}

A veces, un antivirus elimina los archivos que M³ necesita para controlar Zoom, o detiene su actualización. Autoriza M³ en el antivirus y vuelve a instalarlo encima de la versión que tienes.

## M³ va lento {#slow}

1. Cierra los programas que no necesites, sobre todo el navegador.
2. Deja que las descargas terminen antes de la reunión: abre M³ con más tiempo.
3. Elige un valor más bajo en [`app:maxRes`](/settings-guide#maximum-resolution).
4. Comprueba que el disco no esté lleno. En la configuración, `app:remove-unused-cache` libera algo de espacio.
5. Desactiva la opción [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Olvidaste el PIN de la configuración {#pin}

Esto solo debería hacerlo alguien que tenga permiso para cambiar la configuración de M³.

1. Escribe tres veces un PIN incorrecto y luego elige `app:settings-pin-forgot`. M³ muestra una carpeta de esta computadora. Deja esa ventana abierta.
2. Ve a esa carpeta y abre el archivo `M3 settings PIN reset code.txt`.
3. Escribe en M³ el código que contiene.

M³ quita el PIN y elimina el archivo. Puedes poner un PIN nuevo en la sección `app:advanced`.

## Otra cosa {#report}

1. Haz clic en el logotipo de M³, arriba a la izquierda, y luego en `app:debug-package`. El paquete les dice a los desarrolladores qué estaba haciendo M³, sin nada que te identifique a ti o a tu congregación. Puedes revisarlo antes de enviarlo. Después, M³ te da un código corto.
2. Haz clic en `app:debug-package-report-on-github`. Describe lo que pasó y lo que esperabas.

También puedes [leer lo que han preguntado otros](https://github.com/sircharlo/meeting-media-manager/discussions).
