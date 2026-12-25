# Guía de configuración {#settings-guide}

Esta guía completa explica toda la configuración disponible en M³, organizada por categorías. Entender estas opciones te ayudará a configurar M³ para que se adapte perfectamente a las necesidades de tu congregación.

La mayor parte de la configuración pertenece al perfil que estás usando. Las pocas opciones marcadas como **Todos los perfiles** en la configuración de M³ las comparten todos los perfiles: si cambias una, cambia en todos los perfiles.

## General {#application-configuration}

### Idioma de la interfaz {#display-language}

<!-- **Setting**: `localAppLang` -->

Elige el idioma de la interfaz de M³. Es independiente del idioma que se usa para descargar archivos multimedia.

**Opciones**: Todos los idiomas de interfaz disponibles (inglés, español, francés, etc.)

**Predeterminado**: Inglés

### Modo oscuro {#dark-mode}

<!-- **Setting**: `darkMode` -->

Controla el tema de apariencia de M³.

**Opciones**:

- Cambiar automáticamente según la preferencia del sistema
- Usar siempre el modo oscuro
- Usar siempre el modo claro

**Predeterminado**: Automático

### Primer día de la semana {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Establece qué día debe considerarse el primero de la semana en los campos de fecha de la configuración, como la fecha de la visita del superintendente de circuito. El calendario de la parte superior de la ventana siempre muestra las semanas de lunes a domingo, como las semanas de reuniones.

**Opciones**: De domingo a sábado

**Predeterminado**: Lunes

### Formato de fecha {#date-format}

<!-- **Setting**: `localDateFormat` -->

Formato que se usa para mostrar las fechas en la aplicación.

**Ejemplo**: D MMMM YYYY

**Predeterminado**: D MMMM YYYY

### Inicio automático al iniciar sesión {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Inicia M³ automáticamente cuando arranca la computadora.

**Predeterminado**: `false`

## Reuniones de congregación {#congregation-meetings}

### Nombre de la congregación {#congregation-name}

<!-- **Setting**: `congregationName` -->

El nombre de tu congregación. Se usa para organizar y mostrar la información.

**Predeterminado**: Vacío (debe establecerse durante la configuración)

### Idioma de los archivos multimedia {#meeting-language}

<!-- **Setting**: `lang` -->

El idioma principal para descargar archivos multimedia. Debería coincidir con el idioma que se usa en las reuniones de tu congregación.

**Opciones**: Todos los idiomas disponibles en el sitio web oficial de los testigos de Jehová

**Predeterminado**: Inglés (E)

### Idioma secundario de los archivos multimedia {#fallback-language}

<!-- **Setting**: `langFallback` -->

Un idioma secundario que se usa cuando los archivos multimedia no están disponibles en el idioma principal.

**Opciones**: Todos los idiomas disponibles en el sitio web oficial de los testigos de Jehová

**Predeterminado**: Ninguno

### Variante regional del idioma {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Algunos videos también están disponibles en una variante regional del idioma de los archivos multimedia, como el francés canadiense para el francés. Esta opción elige esa variante y solo se muestra cuando el idioma de los archivos multimedia tiene una.

Cuando un video está disponible en la variante, M³ usa esa versión si tiene la misma duración que la habitual: entonces es el mismo video, con su propia banda sonora. Si las dos no tienen la misma duración, la versión de la variante puede ser una edición más antigua o más reciente del video, así que M³ conserva la habitual y marca el video en la lista de archivos multimedia con un botón naranja. Haz clic en él para comparar las dos versiones lado a lado, con imágenes tomadas de ambas en los mismos momentos, y elegir la que se va a usar. M³ recuerda esa elección para el video.

Cuando la versión local es el mismo video (o se eligió a mano), M³ lo busca primero, luego en el idioma de los archivos multimedia y luego en el idioma secundario de los archivos multimedia. De lo contrario, M³ busca primero en el idioma de los archivos multimedia, luego en la variante y luego en el idioma secundario de los archivos multimedia.

**Opciones**: Automático, una de las variantes del idioma de los archivos multimedia, o Ninguno. Automático elige la variante de la región de la computadora, según su zona horaria y su configuración regional. La ubicación de la computadora no se busca ni se envía a ninguna parte.

**Predeterminado**: Automático para los perfiles nuevos, Ninguno para los perfiles creados antes de que existiera esta opción

### Día de la reunión de entre semana {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

El día de la semana en que se celebra tu reunión de entre semana.

**Opciones**: De domingo a sábado

**Predeterminado**: Ninguno (debe establecerse durante la configuración)

### Hora de la reunión de entre semana {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

La hora de inicio de tu reunión de entre semana.

**Formato**: HH:MM (formato de 24 horas)

**Predeterminado**: Ninguno (debe establecerse durante la configuración)

### Día de la reunión del fin de semana {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

El día de la semana en que se celebra tu reunión del fin de semana.

**Opciones**: De domingo a sábado

**Predeterminado**: Ninguno (debe establecerse durante la configuración)

### Hora de la reunión del fin de semana {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

La hora de inicio de tu reunión del fin de semana.

**Formato**: HH:MM (formato de 24 horas)

**Predeterminado**: Ninguno (debe establecerse durante la configuración)

### Semana del superintendente de circuito {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

La semana de la próxima visita del superintendente de circuito.

**Formato**: MM/DD/YYYY

**Predeterminado**: Ninguno

### Fecha de la Conmemoración {#memorial-date}

<!-- **Setting**: `memorialDate` -->

La fecha de la próxima celebración de la Conmemoración.

**Formato**: MM/DD/YYYY

**Predeterminado**: Se obtiene automáticamente de forma periódica

### Cambios del programa de reuniones {#meeting-schedule-changes}

Estas opciones te permiten configurar cambios temporales en tu programa de reuniones:

- **Fecha del cambio**: Cuándo entra en vigor el cambio
- **Cambio de una sola vez**: Si se trata de un cambio permanente o temporal
- **Nuevo día entre semana**: Nuevo día de la reunión de entre semana
- **Nueva hora entre semana**: Nueva hora de la reunión de entre semana
- **Nuevo día del fin de semana**: Nuevo día de la reunión del fin de semana
- **Nueva hora del fin de semana**: Nueva hora de la reunión del fin de semana

### Actualizaciones automáticas del programa de reuniones {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Si está activado, M³ consulta periódicamente el sitio web oficial de los testigos de Jehová para ver si cambiaron los días y las horas de las reuniones y actualiza automáticamente el perfil actual.

Esto solo funciona con perfiles que se añadieron mediante la búsqueda de congregación y cuyo nombre de congregación no se ha cambiado manualmente. Si la sincronización se desactivó porque cambió el nombre de la congregación, usa **Activar sincronización del programa** para volver a vincular el perfil.

#### Activar sincronización del programa {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Vuelve a vincular el perfil actual con la búsqueda de congregación para que puedan reanudarse las actualizaciones automáticas del día y la hora de las reuniones. Solo se muestra después de cambiar manualmente el nombre de la congregación, ya que eso es lo que rompe el vínculo.

#### Actualizar programa de reuniones {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sincroniza manualmente el programa de reuniones actual y futuro con la información del sitio web oficial.

### Ayudar a configurar Zoom para los participantes remotos {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Quien presenta una parte desde Zoom se ve en el televisor a través de la ventana de Zoom, que normalmente está oculta detrás de la ventana de archivos multimedia: oculta la ventana de archivos multimedia para mostrarla. Antes de cada reunión, M³ pregunta si alguien presentará alguna de las partes del día desde Zoom (antes de la reunión del fin de semana, si el discursante participará por Zoom). Si es así, te ayuda a preparar la ventana de Zoom en el televisor: oculta un momento la ventana de archivos multimedia para que compruebes que la ventana de Zoom está en el televisor y ocupa toda la pantalla, te dice cómo ponerla en pantalla completa si no la ocupa (haz doble clic en el centro de la ventana de Zoom), vuelve a mostrar la ventana de archivos multimedia encima de la ventana de Zoom, te señala los botones que ocultan y muestran la ventana de archivos multimedia cuando llega el momento de mostrar la ventana de Zoom y, por último, te avisa cuando todo está listo.

Cuando la opción **Meeting window view** de Zoom está en **Dual window**, Zoom muestra a los participantes en una segunda ventana que puede quedarse en el televisor. Con el [Administrador de reuniones de Zoom](#zoom-meeting-manager) activado, M³ también mueve esa ventana al televisor y la pone en pantalla completa por ti.

M³ hace la pregunta una vez por reunión, desde algo más de una hora antes de que empiece hasta que empieza, y solo mientras la ventana de archivos multimedia ocupa una pantalla para ella sola. Para desactivar la pregunta, elige **No volver a preguntar** y luego **Desactivar**.

Después de responder **Sí**, M³ también pregunta qué partes se presentarán desde Zoom y añade un paso **Ocultar ventana de archivos multimedia** y un paso **Mostrar ventana de archivos multimedia** a la lista de archivos multimedia para cada una de ellas: consulta [Pasos de las partes por Zoom](/user-guide#zoom-part-steps). También puedes [probar la configuración de Zoom](/zoom-display-setup-demo) en tu navegador.

**Predeterminado**: `true`

## Archivos multimedia y reproducción {#media-retrieval-and-playback}

### Conexión de uso medido {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Activa esta opción si tienes una conexión de datos limitada para reducir el uso de ancho de banda.

**Predeterminado**: `false`

### Ventana de archivos multimedia {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Activa la función de la ventana de archivos multimedia. Esto es necesario para presentar archivos multimedia en un segundo monitor.

**Predeterminado**: `false`

#### Activar vista previa de archivos multimedia {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Muestra una vista previa en vivo de la ventana de archivos multimedia mientras se muestra una imagen o un video.

**Predeterminado**: `true`

#### Iniciar reproducción en pausa {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Inicia los videos en pausa cuando comienza la reproducción.

**Predeterminado**: `false`

### Música de fondo {#settings-guide-background-music}

#### Activar música {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Activa la función de música de fondo.

**Predeterminado**: `true`

#### Iniciar música automáticamente {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Inicia automáticamente la música de fondo cuando se abre M³ si corresponde.

**Predeterminado**: `true`

#### Margen de detención antes de la reunión {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Cuántos segundos antes de la hora de inicio de la reunión se debe detener la música de fondo.

**Intervalo**: 0-300 segundos

**Predeterminado**: 60 segundos

#### Volumen de la música {#music-volume}

<!-- **Setting**: `musicVolume` -->

Nivel de volumen de la música de fondo (1-100 %).

**Predeterminado**: 100 %

### Opciones de reproducción y descarga {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Activar transiciones de fundido de la ventana de archivos multimedia {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Activa transiciones de aparición y desaparición gradual al mostrar u ocultar la ventana de archivos multimedia.

**Predeterminado**: `true`

#### Activar control de velocidad de reproducción {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Permite ajustar la velocidad de reproducción de audio y video desde el menú contextual del archivo multimedia.

**Predeterminado**: `false`

#### Ocultar logotipo de archivos multimedia {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Oculta el logotipo de la ventana de archivos multimedia.

**Predeterminado**: `false`

#### Resolución máxima {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Resolución máxima de los archivos multimedia descargados.

**Opciones**: 240p, 360p, 480p, 720p, 1080p

**Predeterminado**: 720p

#### Incluir archivos multimedia impresos {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Incluye en las descargas los archivos multimedia de las publicaciones impresas.

**Predeterminado**: `true`

#### Excluir notas al pie {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Excluye de las descargas las imágenes de notas al pie cuando sea posible.

**Predeterminado**: `false`

#### Excluir videos adicionales del Estudio de La Atalaya {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Excluye videos adicionales a los que se haga referencia en los párrafos del Estudio de La Atalaya.

**Predeterminado**: `false`

#### Excluir videos del Estudio bíblico de la congregación {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Elige las publicaciones cuyos videos mencionados no deben mostrarse durante el Estudio bíblico de la congregación. Busca por título o símbolo de la publicación.

**Predeterminado**: Seamos valientes al andar con Dios (`wcg`)

#### Excluir archivos multimedia del folleto Seamos mejores lectores y maestros {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Excluye de las descargas los archivos multimedia del folleto Seamos mejores lectores y maestros (th).

**Predeterminado**: `true`

### Subtítulos {#subtitles}

#### Activar subtítulos {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Activa la compatibilidad con subtítulos para la reproducción de archivos multimedia.

**Predeterminado**: `false`

#### Idioma de los subtítulos {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Idioma de los subtítulos (puede ser distinto del idioma de los archivos multimedia).

**Opciones**: Todos los idiomas disponibles en el sitio web oficial de los testigos de Jehová

**Predeterminado**: Ninguno

### Administración de caché {#cache-management}

#### Guardar en caché los videos del cancionero {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Guarda en caché todos los videos del cancionero con anticipación para mejorar el rendimiento. Ten en cuenta que esto aumenta el tamaño de la caché multimedia.

**Predeterminado**: `false`

#### Carpeta de caché {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Ubicación personalizada para guardar archivos multimedia en caché.

**Predeterminado**: Ubicación predeterminada del sistema

#### Activar borrado automático de caché {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Borra automáticamente archivos antiguos de la caché para ahorrar espacio en disco.

**Predeterminado**: `true`

### Títulos de canciones en pinyin {#pinyin-song-titles}

#### Preferir canciones en pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Cuando se encuentre una versión en pinyin de una canción de la reunión en la carpeta de canciones en pinyin, úsala en lugar de la canción normal.

**Predeterminado**: `false`

#### Carpeta de canciones en pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Carpeta que contiene canciones en video en pinyin (p. ej., `sjjm_s-Pi_CHS_066_r720P.mp4`). Cuando se encuentre un archivo en pinyin que coincida con el número de la canción de la reunión, se reproducirá en lugar de la canción normal.

**Predeterminado**: Vacío

### Exportación de archivos multimedia {#settings-guide-media-export}

#### Activar exportación automática de archivos multimedia {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exporta automáticamente archivos multimedia a una carpeta específica.

**Predeterminado**: `false`

#### Carpeta de exportación de archivos multimedia {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Ruta de la carpeta donde se exportarán automáticamente los archivos multimedia.

**Predeterminado**: Vacío

#### Convertir archivos a MP4 {#convert-files-to-mp4}

**Opción**: `convertFilesToMp4`

Convierte los archivos multimedia exportados al formato MP4 para mejorar la compatibilidad.

**Predeterminado**: `false`

### Carpeta compartida (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Estos ajustes están en la categoría **Integraciones**.

M³ puede añadir archivos multimedia a tus reuniones desde una carpeta sincronizada con una aplicación de almacenamiento en la nube, como Dropbox, OneDrive, iCloud Drive o Google Drive. Esto resulta útil cuando otros preparan archivos multimedia para sus partes y los comparten contigo, o cuando M³ se usa en más de una computadora. Una carpeta en esta computadora o en tu red también sirve.

M³ crea una carpeta dentro de la carpeta compartida para cada próxima reunión, nombrada con la fecha de la reunión escrita como año-mes-día, seguida del día de la semana (por ejemplo, `2026-03-25 Miércoles`). Pon fotos, videos, archivos de audio o listas de reproducción de JW Library en la carpeta de una reunión y se añadirán automáticamente a la lista de multimedia de esa reunión. Para añadir archivos para otro día, crea una carpeta para ese día, nombrada de la misma manera. Todo lo demás en la carpeta compartida se ignorará.

:::tip Consejo

Crea una carpeta nueva dedicada solo a esto, como "Multimedia de las reuniones", y configúrala para que permanezca siempre en esta computadora en tu aplicación de almacenamiento en la nube (suele llamarse "disponible sin conexión"), de modo que los archivos estén listos antes de que comience la reunión.

:::

#### Añadir archivos multimedia desde una carpeta compartida {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Añade automáticamente los archivos que se pongan en la carpeta compartida a la reunión correspondiente.

**Predeterminado**: `false`

#### Carpeta compartida {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

La carpeta desde la que se añadirán los archivos multimedia. El asistente de configuración se ofrece a configurarla por ti.

**Predeterminado**: Vacío

#### Eliminar carpetas de reuniones pasadas {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Cuando termina una semana, elimina las carpetas fechadas de esa semana, junto con los archivos que contienen, para mantener ordenada la carpeta compartida. Como la carpeta es compartida, también se eliminan para todos los demás que la usan. Desactiva esto para conservarlos.

**Predeterminado**: `true`

## Cronómetro de la reunión {#meeting-timer}

### Activar cronómetro de la reunión {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Activa una ventana independiente del cronómetro para controlar el tiempo de las partes de la reunión. Esta es una función beta y solo debería activarse si se ha aprobado localmente.

**Predeterminado**: `false`

### Comportamiento de la ventana del cronómetro {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configura si la ventana del cronómetro se abre automáticamente, si los cronómetros de los participantes cuentan de forma progresiva o regresiva de manera predeterminada, si el reloj usa el formato de 12 o 24 horas y si el valor actual del cronómetro se muestra en el botón del cronómetro de la isla de acciones.

### Reloj {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Elige cómo muestra el reloj la hora, en la ventana del cronómetro y en la vista remota:

- **Mostrar a. m./p. m. en el reloj**: muestra a. m. o p. m. junto a la hora. Desactívalo para que el reloj sea más corto y muestre solo la hora. Solo se ofrece cuando el reloj usa el formato de 12 horas.
- **Mostrar los segundos en el reloj**: muestra los segundos de la hora, o el segundero en el reloj analógico. El cronómetro de las partes y las cuentas regresivas siempre muestran sus segundos.

Ambas opciones están activadas por defecto.

Cuando se muestran los segundos, **Mostrar los segundos más pequeños** los hace más pequeños y tenues, elevados junto a los minutos, para que destaquen las horas y los minutos. Esta opción está desactivada por defecto y no cambia el reloj analógico.

### Acceso rápido al cronómetro {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Elige cómo acceder al cronómetro desde la ventana principal:

- **Controles rápidos al pasar el ratón sobre el botón del cronómetro**: al pasar el ratón sobre el botón del cronómetro en la isla de acciones, se muestra la parte que se está cronometrando, con botones para Iniciar, Pausar, Detener y Siguiente parte, sin abrir la ventana emergente completa del cronómetro. Activado por defecto.
- **Mostrar un panel del cronómetro en la ventana principal**: mantiene la lista completa de partes de la reunión y los controles del cronómetro en un panel anclado a la derecha de la ventana principal, siempre a la vista. La ventana emergente completa sigue estando disponible desde la isla de acciones para los ajustes de ventana y de pantalla.

### Cronometrar los consejos por separado {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Cronometra como una parte independiente el minuto de consejos que sigue a la Lectura de la Biblia y a cada parte de Seamos mejores maestros. Aparece debajo de la parte a la que sigue, y **Siguiente parte** pasa de la asignación del estudiante a los consejos y luego a la siguiente parte. Así, el presidente puede ver cuánto le queda del minuto, mientras que el tiempo del estudiante se sigue registrando para el informe de tiempos, donde los consejos tienen su propia línea.

Los consejos siempre duran un minuto. El programa de la reunión, las horas de inicio programadas y el indicador de adelanto o retraso siguen siendo los mismos que con esta opción desactivada.

**Predeterminado**: `false`

### Control remoto del cronómetro {#timer-remote}

El control remoto del cronómetro ahora es la [vista remota](#remote-view), con su propia sección en Configuración: además del cronómetro, puede mostrar la cuenta regresiva para la reunión y las manos levantadas en Zoom. Los perfiles que tenían activado el control remoto del cronómetro tienen activada la vista remota, mostrando el cronómetro, en el mismo puerto. La tableta se vincula una sola vez con un código (consulta [Vincular dispositivos](#remote-view-pairing)).

### Formatos de visualización del cronómetro {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Elige formatos de visualización analógicos o digitales para la hora y los cronómetros de cuenta regresiva. El indicador de advertencia de la cuenta regresiva puede cambiar el anillo analógico de cuenta regresiva hacia un color de advertencia durante el último minuto.

El formato de cuenta regresiva **Reloj analógico con arco de tiempo** muestra el tiempo restante de una parte como un sector en la esfera de un reloj analógico, desde el minutero hasta el final previsto; así, con una sola mirada, ves tanto la hora como lo que queda. El tiempo extra se muestra como un segundo sector con el color de tiempo extra. También se aplica a la cuenta regresiva antes de la reunión y sirve en modo de cuenta progresiva.

### Cuenta regresiva de la reunión y estado del programa {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Muestra una cuenta regresiva antes de las reuniones programadas y, si quieres, indica si la reunión va adelantada o atrasada con respecto al programa. La cuenta regresiva de la reunión aparece solo en la pantalla del cronómetro, no en la ventana de archivos multimedia principal.

### Acortar un estudio que empieza tarde {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

En modo de cuenta regresiva, haz que la cuenta regresiva del Estudio bíblico de la congregación y del Estudio de La Atalaya llegue hasta su hora de finalización programada, para que un estudio que empieza tarde se acorte y, aun así, la reunión pueda terminar a tiempo. Por ejemplo, un estudio que empieza 5 minutos tarde dura 25 minutos en lugar de 30. Un estudio que empieza a tiempo o antes conserva todo su tiempo: nunca dura más de lo previsto. Las demás partes siempre conservan todo su tiempo.

Sin esta opción, un estudio conserva todo su tiempo por muy tarde que empiece, a menos que cambies su hora de finalización en la ventana emergente del cronómetro. La hora de finalización que cambies ahí siempre se usa, esté esta opción activada o desactivada.

**Predeterminado**: `false`

### Apariencia del cronómetro y tiempo excedido {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personaliza el tamaño y los colores del texto del cronómetro, y configura indicadores de tiempo excedido, como colores alternativos, parpadeo y mostrar solo el tiempo excedido en modo de cuenta progresiva.

Para que los dígitos sean lo más grandes posible, elige **Llenar la ventana** en **Tamaño del cronómetro**. La hora, el cronómetro de las partes y la cuenta regresiva se muestran entonces tan grandes como permita la ventana del cronómetro, sea cual sea su tamaño.

## Vista remota {#remote-view}

### Vista remota {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Al activarse, M³ sirve en tu red local una pantalla de solo lectura para una tableta o un teléfono en el atril, para que el discursante vea el tiempo sin que aparezca en la pantalla de la congregación ni en lo que se comparte en Zoom. Todos los controles se quedan en M³, y solo los [dispositivos vinculados](#remote-view-pairing) pueden verla.

Cada cosa que muestra tiene su propio ajuste:

- **Mostrar el cronómetro de la reunión**: la parte que se está cronometrando, el tiempo restante y el tiempo extra, durante la reunión. Solo se ofrece cuando el cronómetro de la reunión está activado.
- **Mostrar la cuenta regresiva para la reunión**: antes de la reunión, una cuenta regresiva hasta su hora de inicio, según el horario de las reuniones. **Empezar la cuenta regresiva estos minutos antes** indica cuándo aparece.
- **Mostrar las manos levantadas en Zoom**: los participantes de Zoom que tienen la mano levantada, en el orden en que la levantaron (Windows). Aparece atenuada hasta que se activa el [ayudante para manos levantadas](#zoom-meeting-manager-hand-alert) del Administrador de reuniones de Zoom, con un enlace a la opción que hay que activar primero.
- **Mostrar siempre las manos levantadas en una lista**: muestra esas manos levantadas en la lista numerada junto al cronómetro, incluso sin la **Vista enfocada** ni una imagen o un video, en lugar de la mano amarilla grande y la línea de nombres. Está desactivada de forma predeterminada. Solo se ofrece cuando **Mostrar las manos levantadas en Zoom** está activada y la **Vista enfocada**, que siempre las muestra en una lista, está desactivada.
- **Mostrar la ventana de archivos multimedia** (beta): las imágenes y los videos que muestra la ventana de archivos multimedia (consulta [Ventana de archivos multimedia](#remote-view-media)).

Cuando no hay nada más que mostrar, la pantalla muestra la hora. Con **Mantener la pantalla encendida** (activado de forma predeterminada), la página mantiene encendida la pantalla del dispositivo mientras está abierta, para que una tableta en el atril no se bloquee ni se atenúe a mitad de una parte. Se configura aquí, en M³, no en el dispositivo. Cuando el navegador no lo permite en la dirección HTTP simple de la página, reproduce un vídeo silencioso para mantener la pantalla encendida.

**Predeterminado**: `false`; al activarse, se muestran el cronómetro, la cuenta regresiva (desde 10 minutos antes) y las manos levantadas.

### Ventana de archivos multimedia (beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Muestra la imagen o el video que muestra la ventana de archivos multimedia, para que el discursante vea lo mismo que la congregación, con el tiempo restante de un video. En el caso de una canción, muestra su título y el tiempo restante. El cronómetro pasa a una tarjeta al lado, con las manos levantadas debajo, y en un teléfono en vertical todo se apila. Cuando no se muestra nada más, el archivo multimedia ocupa toda la pantalla.

El dispositivo reproduce el archivo por sí mismo, sin sonido, así que esta computadora no hace trabajo adicional: una imagen sigue a M³ cuando se amplía o se mueve, y un video empieza en cuanto se reproduce de verdad en la ventana de archivos multimedia y luego sigue la posición y la velocidad de M³. El dispositivo se ajusta al reloj de M³ midiendo el retraso de la red, así que un video no va atrasado por el tiempo que tarda en llegar; una diferencia pequeña se compensa reproduciendo un poco más rápido o más lento, y una de más de medio segundo, con un salto. M³ solo avisa al dispositivo cuando algo cambia (reproducir, pausar, detener, velocidad, un salto a otro punto) y comprueba la posición del video cada 5 segundos. Un sitio web que se muestre en la ventana de archivos multimedia no aparece en el dispositivo. Cada archivo solo está disponible para los dispositivos vinculados, en una dirección creada para él que deja de funcionar en cuanto deja de mostrarse. Un dispositivo que no puede reproducir el formato de un video muestra en su lugar el título y el tiempo restante.

**Predeterminado**: `false`.

### Vista enfocada {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Muestra el tiempo en un anillo de progreso grande en lugar del tiempo simple: verde azulado mientras sobra tiempo, amarillo en el último minuto y luego rojo con el tiempo extra (`+02:18`). Las manos levantadas aparecen al lado, en el orden en que se levantaron, las cuatro primeras con su nombre y las demás como un número, y con cada nueva mano aparece durante unos segundos un aviso “Mano levantada”.

**Predeterminado**: `true`

### Vincular dispositivos {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Una tableta o un teléfono tiene que vincularse una vez antes de poder ver la vista remota; hasta entonces solo ve una pantalla que pide un código. El botón de la vista remota en la isla de acciones (o **Vincular un dispositivo** aquí) abre la ventana emergente de la vista remota, con un código QR, la dirección que hay que abrir y un código de 6 dígitos:

- Escanea el código QR con la cámara del dispositivo y quedará vinculado al instante.
- O abre la dirección en el navegador del dispositivo y escribe el código. El código cambia cada minuto, y el anterior sigue funcionando un minuto más.

Los códigos solo funcionan mientras esa ventana emergente está abierta en M³. Después de 5 códigos incorrectos en un minuto, el dispositivo tiene que esperar un minuto, y M³ te avisa si alguien sigue intentándolo. Un dispositivo vinculado se recuerda en esta computadora y se conecta solo la próxima vez. La misma ventana emergente muestra los dispositivos vinculados y cuáles están conectados ahora, y te permite cambiarles el nombre u olvidar uno, lo que lo desconecta al instante. Un dispositivo que no se ha conectado en 90 días se olvida.

Con **Mostrar la pantalla de vinculación antes de cada reunión** activada, M³ abre esta ventana emergente por sí solo los días de reunión, después de los pasos de Zoom y la revisión de las canciones, a menos que un dispositivo vinculado ya se haya conectado ese día.

En un iPad o un iPhone, una vista remota agregada a la pantalla de inicio guarda sus propios datos, aparte de los de Safari: vincúlala desde ahí, escribiendo el código.

**Predeterminado**: `true` (se muestra antes de cada reunión)

### Puerto y red {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

El puerto de red en el que se sirve la vista remota. Cámbialo solo si otro programa ya lo está usando. Las direcciones que hay que abrir en el dispositivo aparecen debajo de este ajuste, con un botón para copiarlas, primero aquella con la que esta computadora está en la red (no la de un adaptador virtual, como el de WSL, el de una máquina virtual o el de una VPN).

Si la página se abre en esta computadora pero no en la tableta, probablemente el Firewall de Windows la esté bloqueando. Windows pregunta una sola vez si M³ puede aceptar conexiones, y si esa pregunta se descartó, o si M³ solo se permitió en redes privadas mientras la red de la computadora es pública, sigue bloqueándola sin volver a preguntar. En Windows, M³ lo avisa debajo de las direcciones, y **Permitir en el Firewall de Windows** deja pasar la página después de que Windows pida el permiso de un administrador. La versión de Microsoft Store lo permite al instalarse.

**Predeterminado**: `8787`

## Integraciones {#integrations}

Esta categoría también contiene los ajustes de la [carpeta compartida](#settings-guide-folder-monitoring), para añadir archivos multimedia desde Dropbox, OneDrive, iCloud Drive o Google Drive.

### Integración con Zoom {#settings-guide-zoom-integration}

#### Activar Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Activa las funciones de integración con reuniones de Zoom.

**Predeterminado**: `false`

#### Atajo para compartir pantalla {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Atajo de teclado para activar la pantalla compartida de Zoom.

**Predeterminado**: Ninguno

#### Enfocar automáticamente la ventana de archivos multimedia {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Enfoca automáticamente la ventana de archivos multimedia después de iniciar la pantalla compartida de Zoom. Normalmente esto no hace falta, pero puede ayudar en algunos sistemas si la ventana de archivos multimedia pierde el foco con frecuencia después de empezar a compartir pantalla.

**Predeterminado**: `false`

### Administrador de reuniones de Zoom {#zoom-meeting-manager}

El Administrador de reuniones de Zoom (beta, solo Windows) maneja por ti la aplicación de escritorio de Zoom alrededor de cada reunión. Su asistente de configuración, ofrecido al activarlo, te guía por cada automatización.

#### Mientras M³ controla Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom no ofrece una interfaz de automatización adecuada, por lo que M³ controla la aplicación de Zoom mediante su interfaz de accesibilidad, la cual funciona sin mover el ratón, incluso mientras Zoom oculta su barra de herramientas. Aun así, Zoom trae su ventana al frente por un instante cuando M³ pulsa sus botones, y el ratón solo se mueve como último recurso, si Zoom no responde a ninguna otra forma. Siempre que M³ controla Zoom, cubre su propia ventana con un aviso que dice "M³ está controlando Zoom", indicando lo que está sucediendo y con un botón **Cancelar esta automatización**. El mismo aviso se muestra durante las comprobaciones del asistente de configuración y la autoprueba. Un atajo de teclado global (por defecto `Ctrl+Alt+Escape`), activo solo mientras se ejecuta una automatización, la cancela desde cualquier lugar, incluso mientras Zoom esté en primer plano. Cancelar detiene M³ de inmediato; Zoom podría quedar a medias, así que revísalo.

**Por defecto**: `Ctrl+Alt+Escape`

#### Ayudante para manos levantadas {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Durante una reunión, M³ revisa cada segundo la lista de participantes de Zoom para ver las manos levantadas. Mientras compartes en Zoom, Zoom oculta su ventana de la reunión y, con ella, la lista: entonces M³ abre la lista en una ventana aparte desde la barra de herramientas para compartir de Zoom, para seguir leyéndola. Cuando alguien levanta la mano, una notificación en M³ te permite **activar el micrófono** de ese participante con un clic y, una vez que termine de hablar, **volver a silenciarlo y bajarle la mano** con otro clic. El botón de Zoom en la isla de acciones muestra las manos levantadas con los mismos botones. Cada acción se dirige a la fila propia de ese participante en Zoom por su nombre exacto; si dos participantes comparten el mismo nombre, M³ no toca a ninguno.

Si el [cronómetro de la reunión](#meeting-timer) está activado, también aparece una mano grande con el nombre del participante en la pantalla del cronómetro para el presidente, y el botón **Aviso de mano levantada** en las ventanas emergentes del cronómetro y de Zoom permite mostrarla manualmente. Esta función requiere la pantalla del cronómetro; las notificaciones y los botones funcionan sin ella.

Zoom marca las manos levantadas en su propio idioma, así que M³ necesita primero aprender cómo: con la reunión abierta en Zoom, haz clic en **Abrir el asistente de configuración** y luego, en su paso de manos levantadas, en **Levantar y bajar mi mano**. M³ levanta tu propia mano, lee cómo la marca Zoom en la lista de participantes y qué opción del menú la baja, y luego vuelve a bajarla.

**Predeterminado**: `false`

#### Disposición de ventanas {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ puede colocar la ventana de la reunión de Zoom, y también su propia ventana principal, donde quieras en tus pantallas. El asistente de configuración te pregunta dónde en dos pasos, que el botón **Elegir la disposición** de aquí vuelve a abrir en cualquier momento:

1. En un mapa de tus pantallas tal como están colocadas, elige la pantalla para la reunión de Zoom. La pantalla que ocupa la ventana de archivos multimedia nunca aparece como opción. Si la pantalla de Zoom no es la de M³, elige si Zoom la tiene para él solo o la comparte con M³ (entonces M³ también se mueve allí).
2. En un dibujo de esa pantalla con su forma real, arrastra el divisor para repartirla entre M³ y Zoom. Se ajusta a las proporciones habituales (la mitad, un tercio, un cuarto, etc.); mantén pulsada la tecla `Alt` para arrastrarlo libremente. El divisor nunca deja una ventana por debajo de su tamaño mínimo: Zoom necesita más espacio mientras su lista de participantes está abierta. En una pantalla vertical, las dos ventanas se colocan una encima de la otra.

En cuanto se abre la reunión, M³ abre la lista de participantes de Zoom si se lo pediste y luego coloca las dos ventanas. A partir de entonces, mantiene Zoom en su sitio: cuando Zoom mueve o cambia el tamaño de su ventana por sí solo, después de compartir pantalla o al abrirse o cerrarse su lista de participantes, M³ lo vuelve a poner en su sitio. Si mueves Zoom o cambias su tamaño tú mismo, M³ lo deja donde lo pusiste hasta la próxima reunión. Cada vez que M³ mueve Zoom por su cuenta, una notificación te lo indica, con dos botones por si eso estorba: **Dejar Zoom como está** lo detiene hasta que M³ se reinicie, y **Desactivar** desactiva la disposición de ventanas hasta que vuelvas a activarla aquí. Cuando se conectan o se desconectan pantallas, M³ vuelve a organizar las ventanas; si la pantalla de Zoom ya no está, Zoom comparte la pantalla de M³ y M³ te lo indica.

Mientras Zoom comparte la ventana de archivos multimedia, oculta su propia ventana de la reunión, incluida la lista de participantes. Con **Mostrar la lista de participantes al compartir** activada, M³ abre entonces la lista de participantes de Zoom en una ventana aparte, en el lugar de Zoom, para que sigas viendo quién levanta la mano para comentar. Si la cierras, se queda cerrada hasta la próxima vez que se comparta; Zoom la cierra por sí solo cuando se deja de compartir, y su ventana de la reunión vuelve a su sitio.

Cuando la opción **Meeting window view** de Zoom está en **Dual window** (**Use dual monitors** en versiones anteriores de Zoom), Zoom abre una segunda ventana (que muestra la pantalla compartida o al orador). M³ la pone en pantalla completa en la pantalla de la ventana de archivos multimedia, detrás de la ventana de archivos multimedia: oculta la ventana de archivos multimedia para verla, por ejemplo, para ver a los participantes.

Cuando **Ajustarlas con Windows** está activado, M³ ajusta las dos ventanas una al lado de la otra con la función de ajuste del propio Windows, como si las hubieras arrastrado a los bordes de la pantalla, así que al arrastrar el borde que las separa se cambia el tamaño de las dos. Para ello, M³ pone cada ventana en primer plano un momento.

El botón **Organizar ventanas** de la ventana emergente de Zoom vuelve a poner todo en su sitio en cualquier momento. La disposición de ventanas se guarda por computadora, ya que depende de sus pantallas.

**Predeterminado**: desactivado

### Integración con OBS Studio {#settings-guide-obs-integration}

#### Activar OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Activa la integración con OBS Studio para cambiar escenas automáticamente.

**Predeterminado**: `false`

:::warning Nota importante

**Se necesita configurar el audio**: La integración con OBS Studio solo se encarga de compartir la pantalla. El audio de los archivos multimedia de M³ **no se transmite automáticamente** a los participantes de Zoom cuando se usa OBS Studio. Debes configurar las opciones de Audio original de Zoom o usar "Compartir sonido de la computadora" para que los participantes de la reunión puedan oír los archivos multimedia. Consulta la [Guía del usuario](/user-guide#audio-configuration) para ver instrucciones detalladas de configuración del audio.

**Nota**: La integración con Zoom usa la función nativa de Zoom para compartir pantalla, que gestiona el audio de forma más fluida que la integración con OBS Studio.

:::

#### Puerto de OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

El número de puerto para conectarse a WebSocket de OBS Studio.

**Predeterminado**: Ninguno

#### Contraseña de OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

La contraseña para la conexión WebSocket de OBS Studio.

**Predeterminado**: Ninguno

#### Escenas de OBS {#obs-scenes}

Configura qué escenas de OBS se usarán para distintos fines:

- **Escena de cámara**: Escena que muestra la cámara/atril
- **Escena de archivos multimedia**: Escena para mostrar archivos multimedia
- **Escena de imagen**: Escena para mostrar imágenes (por ejemplo, una escena PiP que muestre tanto los archivos multimedia como al orador)

#### Opciones avanzadas de OBS {#obs-advanced-options}

- **No compartir imágenes automáticamente**: Retrasa compartir imágenes en OBS hasta activarlas manualmente
- **Activación rápida**: Activa un control rápido para activar o desactivar la integración con OBS
- **Cambiar escena después de los archivos multimedia**: Vuelve automáticamente a la escena anterior después de reproducir archivos multimedia
- **Recordar escena anterior**: Recuerda y restaura la escena anterior
- **Ocultar iconos**: Oculta los iconos relacionados con OBS en la interfaz
- **Controles de grabación**: Muestra controles para iniciar y detener la grabación de OBS desde M³

:::warning Nota importante

**Se necesita configurar el audio**: La integración con OBS Studio solo se encarga del video y del cambio de escenas. El audio de los archivos multimedia de M³ **no se transmite automáticamente** a Zoom ni a OBS. La transmisión de video funciona como una cámara virtual sin sonido, igual que una webcam. Debes configurar las opciones de Audio original de Zoom o usar "Compartir sonido de la computadora" para que los participantes de la reunión puedan oír los archivos multimedia. Consulta la [Guía del usuario](/user-guide#audio-configuration) para ver instrucciones detalladas de configuración del audio.

**Alternativa**: Considera usar la integración con Zoom, ya que utiliza la función nativa de Zoom para compartir pantalla y gestiona el audio de forma más fluida.

:::

### Eventos personalizados {#custom-events}

#### Activar eventos personalizados {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Activa atajos personalizados que se ejecutarán cuando se detecte un evento específico (p. ej., cuando se reproduzcan, pausen o detengan archivos multimedia).

**Predeterminado**: `false`

#### Atajos de eventos personalizados {#custom-event-shortcuts}

##### Atajo al reproducir archivos multimedia {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Atajo que se activa cuando se reproducen archivos multimedia.

**Predeterminado**: Ninguno

##### Atajo al pausar archivos multimedia {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Atajo que se activa cuando se pausan archivos multimedia.

**Predeterminado**: Ninguno

##### Atajo al detener archivos multimedia {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Atajo que se activa cuando se detienen archivos multimedia.

**Predeterminado**: Ninguno

##### Atajo de la última canción {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Atajo que se activa cuando se reproduce la última canción de una reunión.

**Predeterminado**: Ninguno

### Grabaciones de reuniones {#meeting-recordings}

#### Activar integración con aplicación de grabación externa {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Permite que M³ controle una aplicación de grabación independiente mediante atajos de teclado. Esto no graba dentro de M³; envía los atajos configurados cuando presionas **Iniciar grabación** o **Detener grabación** en la ventana emergente de grabaciones de la reunión.

Esta opción se oculta cuando están activados los controles de grabación de OBS. Si usas OBS Studio, usa en su lugar los controles de grabación de OBS de la integración con OBS.

**Predeterminado**: `false`

#### Atajos y carpeta de grabación {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configura el atajo de teclado que inicia la grabación, el atajo opcional que la detiene y la carpeta donde la aplicación externa guarda las grabaciones. Si no se indica un atajo para detener, M³ vuelve a usar el atajo de inicio. Cuando se configura una carpeta, M³ muestra un botón para abrirla.

## Interfaz y atajos {#interface-shortcuts}

### Atajos de teclado {#settings-guide-keyboard-shortcuts}

#### Activar atajos de teclado {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Activa atajos de teclado personalizables para controlar archivos multimedia.

**Predeterminado**: `false`

#### Atajos de control de archivos multimedia {#media-control-shortcuts}

Configura atajos para la reproducción de archivos multimedia:

- **Ventana de archivos multimedia**: Abre/cierra la ventana de archivos multimedia
- **Archivo multimedia anterior**: Va al archivo multimedia anterior
- **Siguiente archivo multimedia**: Va al siguiente archivo multimedia
- **Pausar/Reanudar**: Pausa o reanuda la reproducción de archivos multimedia
- **Detener archivos multimedia**: Detiene la reproducción de archivos multimedia
- **Activar/desactivar música**: Activa o desactiva la música de fondo

### Botón Añadir más archivos multimedia {#add-more-media-button}

#### Secciones con un botón Añadir archivos multimedia {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Elige qué secciones de la reunión muestran su propio botón para añadir tus archivos multimedia, además del botón "Añadir archivos multimedia" de la barra de herramientas superior, que siempre funciona en todas las secciones.

**Predeterminado**: Discurso público, Nuestra vida cristiana, Visita del superintendente de circuito y secciones personalizadas

#### Botón compacto Añadir archivos multimedia {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Mostrar solo un icono para el botón "Añadir más archivos multimedia"/"Añadir una canción" en los encabezados de las secciones. Si se desactiva, el botón también muestra texto junto al icono cuando hay suficiente espacio.

**Predeterminado**: `true`

### Control de arrastre de archivos multimedia {#media-drag-handle}

#### Mostrar control de arrastre {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Muestra un pequeño control en cada archivo multimedia para arrastrarlo y cambiar su orden. Los archivos multimedia siempre se pueden reordenar arrastrándolos desde cualquier parte; esto solo determina si se muestra el icono del control.

**Predeterminado**: `true`

### Notas de archivos multimedia {#media-notes}

#### Notas en los archivos multimedia {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Añade una nota breve a cualquier archivo multimedia con **Añadir una nota** en su menú: por ejemplo, la palabra o frase que el discursante usará como señal para mostrar una imagen o un video durante el discurso público. La nota aparece debajo del nombre del archivo, solo en M³. Nunca se muestra en la ventana de archivos multimedia ni en la vista remota, nunca se usa en los nombres de los archivos exportados y nunca se incluye en los informes de errores. El nombre del archivo multimedia no cambia. Si desactivas esta opción, las notas se ocultan sin eliminarse.

**Predeterminado**: `false`

### Imágenes ampliadas {#image-zoom-pan}

Una vez ampliada una imagen, al arrastrar su miniatura se desplaza la imagen. Estas opciones ayudan a moverla exactamente en horizontal o en vertical, algo difícil de lograr arrastrando, sobre todo cuando está muy ampliada. Consulta [Zoom y desplazamiento](/user-guide#zoom-pan).

#### Mostrar flechas en las imágenes ampliadas {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Muestra botones de flecha en la esquina superior derecha de la miniatura de una imagen ampliada, mientras pasas el cursor sobre ella, para desplazarte por la imagen en línea recta: hacia arriba, hacia abajo, a la izquierda o a la derecha. Haz clic en una flecha para moverte un poco o mantenla pulsada para seguir moviéndote. Arrastrar la miniatura también sigue funcionando. Las flechas también aparecen sobre una imagen ampliada en la [vista Preparar](/user-guide#prepare-media).

**Predeterminado**: `false`

#### Mantener pulsada Mayús para mover las imágenes ampliadas en línea recta {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Mientras arrastras la miniatura de una imagen ampliada, mantén pulsada la tecla Mayús para mover la imagen solo en horizontal o solo en vertical, según la dirección en la que más la hayas arrastrado desde que empezaste a arrastrarla. Suelta Mayús para volver a moverla libremente. Mayús + clic sigue seleccionando un rango de archivos multimedia, y Mayús + rueda del ratón sigue haciendo zoom. Funciona igual cuando arrastras una imagen en la [vista Preparar](/user-guide#prepare-media).

**Predeterminado**: `false`

### Deshacer {#undo}

#### Permitir deshacer cambios en la lista de archivos multimedia {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Después de que ocultes, elimines o muevas archivos multimedia, M³ muestra durante unos segundos una notificación con un botón **Deshacer**. Mover incluye arrastrar elementos a un nuevo orden o a otra sección, **Mover a la sección**, **Mover hacia arriba**/**Mover hacia abajo** y **Restablecer orden**.

También puedes pulsar Ctrl+Z (Cmd+Z en Mac) en la lista de archivos multimedia para deshacer tus cambios recientes uno por uno, hasta los últimos 20. Los cambios se pueden deshacer hasta que vayas a otro día o cambies de perfil. En un campo de texto, Ctrl+Z sigue deshaciendo lo que escribes, como siempre. Si asignaste Ctrl+Z a uno de los [atajos de teclado](#settings-guide-keyboard-shortcuts) de M³, ese atajo tiene prioridad: usa el botón **Deshacer** en su lugar.

Si la lista de archivos multimedia cambió mientras tanto, por ejemplo porque se actualizaron los archivos multimedia de una reunión y ya no está un elemento que se restauraría, M³ indica que el cambio ya no se puede deshacer y deja la lista como está.

**Predeterminado**: `false`

### Acciones rápidas antes/después de la reunión {#before-after-meeting-quick-actions}

#### Mostrar acciones rápidas de la reunión {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Muestra un panel antes de la reunión y otro después de la reunión con controles útiles (música de fondo, grabación) y una lista de tareas personalizable para cada uno.

**Predeterminado**: `true`

Las categorías y tareas de las listas de los paneles de antes y después de la reunión se administran desde esta misma sección de configuración: añade, cambia el nombre, reordena o elimina categorías y tareas según las necesidades de tu congregación.

## Avanzado {#advanced-settings}

### Transferencia de configuración del perfil {#profile-settings-transfer}

Exporta la configuración del perfil actual a un archivo JSON o importa un archivo de configuración de perfil exportado anteriormente. La importación reemplaza la configuración del perfil actual.

### Hora correcta {#correct-time}

<!-- **Setting**: `correctClock` -->

Si el reloj de esta computadora está atrasado o adelantado entre 30 segundos y 15 minutos, M³ se guía por la hora correcta, que comprueba en internet, y te avisa. La cuenta regresiva para la reunión, el cronómetro de la reunión, la música de fondo, las automatizaciones de Zoom y la vista remota siguen la hora correcta. No tienes que hacer nada, y M³ nunca cambia el reloj de la computadora.

Si el desfase es mayor, la fecha, la hora o la zona horaria no está bien configurada: en ese caso, M³ te avisa y se guía por el reloj de la computadora. Sin conexión a internet, M³ también se guía por el reloj de la computadora.

Todos los perfiles comparten esta opción, por eso está marcada como **Todos los perfiles**. En la configuración de M³, está en la tarjeta **Preferencias generales**.

**Predeterminado**: `true`

### Zona de peligro {#danger-zone}

:::warning Advertencia

Estas opciones solo deberían cambiarse si entiendes sus implicaciones.

:::

Todos los perfiles comparten la opción de aceleración gráfica que aparece abajo, por eso está marcada como **Todos los perfiles**. En la configuración de M³, está en la tarjeta **Preferencias generales**.

#### URL base {#base-url}

<!-- **Setting**: `baseUrl` -->

Dominio base que se usa para descargar publicaciones y archivos multimedia.

**Predeterminado**: `jw.org`

#### Aceleración gráfica {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Elige cómo usa M³ la GPU en esta computadora. Es una configuración para toda la computadora, no por perfil, y cambiarla requiere reiniciar. Es seguro cambiarla: elige el modo que mejor funcione en esta computadora.

**Opciones**:

- **Aceleración total**: la GPU dibuja y decodifica todo. Ofrece el mejor rendimiento; úsalo a menos que veas problemas gráficos.
- **Interfaz de software, video por hardware**: la interfaz se dibuja en la CPU, mientras que la decodificación y la presentación del video siguen en la GPU. Mantiene el video fluido, pero desplazarse y mover ventanas pueden ser más lentos. Es la solución recomendada para fallos gráficos, parpadeos o pantallas negras.
- **Todo por software**: no se usa la GPU en absoluto. Es la opción más lenta para el video; úsala solo si los otros modos siguen mostrando problemas.

**Predeterminado**: Aceleración total

#### Ocultar recordatorio de aceleración por hardware {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Oculta el recordatorio de que un modo gráfico de software está activo. El recordatorio enlaza con la configuración de gráficos, donde se puede volver a activar la aceleración.

**Predeterminado**: `false`

#### Desactivar descarga de archivos multimedia {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Desactiva por completo las descargas automáticas de archivos multimedia. Usa esto solo para perfiles que se usarán en eventos especiales u otras configuraciones personalizadas.

**Predeterminado**: `false`

## Consejos para una configuración óptima {#configuration-tips}

### Para usuarios nuevos {#new-users}

1. Empieza con el asistente de configuración para configurar las opciones básicas
2. Activa "Habilitar reproducción de multimedia" para acceder a las funciones de presentación
3. Configura correctamente tu programa de reuniones
4. Configura la integración con OBS si tienes reuniones híbridas

### Para usuarios avanzados {#advanced-users}

1. Usa una carpeta compartida para añadir archivos multimedia desde un almacenamiento en la nube, como Dropbox o OneDrive
2. Activa la exportación automática de archivos multimedia para tener copias de seguridad
3. Configura atajos de teclado para trabajar con eficiencia
4. Configura la integración con Zoom para compartir pantalla automáticamente

### Optimización del rendimiento {#performance-optimization}

1. Guarda en caché los videos del cancionero para un mejor rendimiento
2. Usa una resolución máxima adecuada para tus necesidades
3. Configura el borrado automático de caché para administrar el espacio en disco
4. Considera usar la opción de conexión de uso medido si tienes un ancho de banda limitado

### Solución de problemas {#settings-guide-troubleshooting}

- Si los archivos multimedia no se descargan, revisa la configuración de tu programa de reuniones
- Si la integración con OBS no funciona, revisa la configuración del puerto y la contraseña
- Si el rendimiento es lento, prueba a activar la caché adicional o reducir la resolución
- Si tienes problemas con el idioma, revisa tanto el idioma de la interfaz como el de los archivos multimedia
- Si los participantes de Zoom no oyen el audio de los archivos multimedia, configura las opciones de Audio original de Zoom o usa "Compartir sonido de la computadora"
- **Consejo**: Considera usar la integración con Zoom en vez de OBS Studio para gestionar el audio de forma más sencilla
