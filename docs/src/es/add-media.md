# Añadir y preparar archivos multimedia {#add-media}

M³ encuentra por sí solo los archivos multimedia de las reuniones habituales. Aquí se explica cómo añadir lo demás y dejarlo listo antes de que nadie lo vea.

## Añadir algo {#add}

Elige el día en la parte superior de la ventana y haz clic en `app:extra-media`:

- `app:song`: del cancionero.
- `app:video`: del sitio web oficial.
- `app:publication-media`: las imágenes y los videos de una revista, un folleto o un libro.
- `app:study-bible`: las imágenes, los videos y los mapas de un capítulo de la Biblia.
- `app:audio-bible`: versículos leídos en voz alta.
- `app:pt-media`: los archivos multimedia de un discurso público. [Ver más abajo](#public-talk).

También puedes arrastrar archivos de tu computadora a la lista: imágenes, videos, archivos de audio, archivos PDF, archivos JWPUB y listas de reproducción de JW Library.

## El discurso público {#public-talk}

M³ no puede saber qué discurso se va a presentar, así que te toca a ti añadir sus archivos multimedia:

1. Consigue el número del bosquejo del discursante y el archivo S-34 o S-34mp de la congregación.
2. Elige el día de la reunión del fin de semana, luego `app:extra-media` y luego `app:pt-media`.
3. La primera vez, selecciona el archivo. M³ lo guarda para los próximos discursos.
4. Haz clic en el discurso para añadir sus archivos multimedia.

Si el discursante trae sus propias imágenes o videos, arrastra los archivos a la lista.

## Una carpeta compartida {#shared-folder}

Una carpeta de Dropbox, OneDrive, iCloud Drive o Google Drive te permite preparar los archivos multimedia en casa, o que otros te envíen los suyos:

1. En la configuración, en la sección `app:integrations`, activa la opción [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) y elige una carpeta. Lo mejor es una carpeta nueva que se use solo para esto.
2. M³ crea en ella una carpeta para cada reunión próxima, con su fecha como nombre, por ejemplo, `2026-03-25 Miércoles`.
3. Pon archivos en la carpeta de una reunión desde cualquier computadora. Se añaden solos a esa reunión.

Si cambia la fecha de una reunión, M³ mueve su carpeta a la nueva fecha, con los archivos que contiene.

Configura la carpeta para que permanezca en la computadora del salón, "disponible sin conexión", y así sus archivos estarán ahí aunque no haya internet.

Cuando termina una semana, M³ elimina las carpetas de esa semana **para todos los que las comparten**. Para conservarlas, desactiva la opción [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Ordenar la lista {#order}

- **Mover un elemento**: arrástralo, o elige `app:more-options` y luego `app:move-to-section`.
- **Volver a poner todo en orden**: haz clic en `app:reset-sort-order` en la parte superior de la ventana.
- **Ocultar un elemento que no vas a usar**: elige `app:hide-from-list` en su menú. Para recuperarlo, elige `app:extra-media` y luego `app:show-hidden-media`.
- **Quitar algo que añadiste**: elige `app:delete-media` en su menú.
- **Recordar cuándo mostrarlo**: con la opción [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) activada, escribe una nota que solo ves tú, como las últimas palabras del discursante antes del video.
- **Corregir un error**: con la opción [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) activada, pulsa **Ctrl+Z**.

<AppPicture name="item-menu" />

En un día sin reunión, `app:edit-sections` te permite dividir la lista como quieras, por ejemplo, para un programa especial.

## Reproducir solo una parte de un video {#trim}

1. Elige `app:media-prepare` en el menú del elemento, o haz clic en la duración que aparece en su miniatura.
2. Ve al momento en que debe empezar y haz clic en `app:media-prepare-start-here`.
3. Ve al momento en que debe terminar y haz clic en `app:media-prepare-end-here`.

Nadie más ve ni oye lo que haces ahí. Las teclas de flecha avanzan o retroceden un fotograma cada vez, o un segundo con **Mayús**. También puedes escribir un tiempo exacto, como `1:05.5`.

Para volver a reproducir el video entero, haz clic en `app:reset` en ese mismo lugar.

## Ampliar una imagen por adelantado {#zoom-in}

Elige `app:media-prepare` en el menú de la imagen. Amplíala con la rueda del ratón y arrástrala hasta lo que importa. En el televisor se verá exactamente así.

<AppPicture name="prepare" />

## Guardar los archivos multimedia en una carpeta {#export}

Para tener una copia de los archivos multimedia de cada reunión, por ejemplo, en una memoria USB, activa la opción [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ mantiene la carpeta al día, con una carpeta por cada día.

M³ también puede convertir allí las imágenes en videos, para [reproducirlo todo desde Zoom](/everyone-on-zoom) cuando toda la reunión es por Zoom.
