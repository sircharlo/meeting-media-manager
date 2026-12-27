# Configurar M³ en tu salón {#set-up}

Se tarda unos diez minutos. Ten a mano el nombre de tu congregación y conecta primero el televisor o el proyector.

## Instalar M³ {#install}

[Descarga M³](/download) en la computadora que muestra los archivos multimedia y ábrelo. Si varias personas usan esa computadora con su propia cuenta, instala M³ para todos los usuarios.

## Responder a sus preguntas {#first-questions}

La primera vez que se abre, M³ hace unas cuantas preguntas. Puedes cambiar todas las respuestas más tarde en la [configuración](/settings-guide).

1. **Idioma de M³**: el idioma de sus botones y menús. Puede ser distinto del idioma de los archivos multimedia.
2. **Tipo de perfil**: elige `app:regular` para una congregación. `app:other` es para una asamblea o una escuela, donde tú añades todos los archivos multimedia.
3. **Tu congregación**: haz clic en `app:congregation-lookup` y escribe su nombre y su ciudad. M³ completa entonces su idioma y los días y horas de sus reuniones. Si no aparece, escríbelos tú.
4. **Idioma de los archivos multimedia**: el idioma de los videos, las canciones y las imágenes.
5. **Días y horas de las reuniones**: compruébalos, porque M³ se basa en ellos para preparar los archivos multimedia, la música y la cuenta regresiva.
6. **Videos del cancionero**: si los descargas todos por adelantado, los archivos multimedia de cada semana estarán listos antes. Se necesitan unos cuantos gigabytes más en el disco.
7. **Carpeta compartida**: responde que sí si tu congregación guarda archivos para las reuniones en Dropbox, OneDrive, iCloud Drive o Google Drive. [Así funciona](/add-media#shared-folder).
8. **Zoom y OBS Studio**: responde que sí a lo que use tu salón, o configúralo más tarde. [¿Cuál necesitas?](/zoom-obs)

Después, M³ descarga los archivos multimedia de las próximas reuniones.

## Mostrar los archivos multimedia en el televisor {#tv}

1. En la configuración de pantalla de la computadora, configura el televisor o el proyector para **extender** el escritorio, no para duplicarlo.
2. En M³, haz clic en el botón con una pantalla, en la parte inferior de la ventana.
3. En `app:window-type`, elige `app:full-screen`. Si hay más de dos pantallas, elige también la de los archivos multimedia.

<AppPicture name="media-display" />

El televisor muestra ahora el texto del año. Eso es lo que todos ven entre un elemento y otro.

Si no aparece ese botón, activa la opción [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Añadir las fechas que M³ no puede saber {#dates}

En la configuración, en la sección `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): esa semana, M³ pasa la reunión de entre semana al martes y quita el Estudio bíblico de la congregación y las canciones de conclusión.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ prepara la imagen que se muestra durante la Conmemoración.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): los nuevos días u horas de las reuniones, a partir de esa fecha. Si es para una sola semana, activa también la opción `app:meetingScheduleChangeOnce`.

## Hacer una prueba antes de la reunión {#try-it}

1. Abre el día de la próxima reunión. Sus archivos multimedia deberían estar ahí, sin advertencias.
2. Reproduce un video y comprueba que se ve en el televisor y que se oye en el salón.
3. Muestra una imagen y luego detenla. Debería volver el texto del año.
4. Si usas Zoom, comprueba con alguien que esté en su casa que ve y oye el video.

## Más de una congregación o computadora {#more}

- **Varias congregaciones o grupos**: haz clic en `app:titles.profileSelection`, abajo a la izquierda. Cada uno tiene su propio perfil, con sus reuniones y su configuración.
- **Otra computadora**: en la configuración, en la sección `app:advanced`, elige `app:export-profile-settings`. En la otra computadora, elige `app:import-profile-settings` en la primera pregunta.
- **Opciones que no se deben cambiar**: en la sección `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## En una Mac {#mac}

Para presentar el sitio web, M³ necesita permiso para grabar la pantalla. Si el televisor se queda en negro mientras lo presentas, aunque antes de una actualización funcionara:

1. Abre la **Configuración del Sistema** de la Mac, luego **Privacidad y seguridad** y luego **Grabación de pantalla**.
2. Quita M³ de la lista con el botón de menos y vuelve a añadirlo con el botón de más.
3. Vuelve a abrir M³.
