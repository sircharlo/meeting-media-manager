# Guía del usuario {#user-guide}

Esta guía completa del usuario te ayudará a dominar todas las funciones de M³, desde la configuración básica hasta técnicas avanzadas de presentación de archivos multimedia.

## Primeros pasos {#getting-started}

### Descargar e instalar {#download-and-install}

Obtén la versión más reciente en la [página de descargas](download). Recomienda la mejor compilación para tu dispositivo y muestra la versión más reciente.

### Primer inicio {#first-launch}

La primera vez que abras M³, un asistente de configuración te guiará para configurar las opciones esenciales de tu congregación:

1. **Elige el idioma de la interfaz** - Esto determina en qué idioma se mostrarán los menús y botones de M³
2. **Selecciona el tipo de perfil** - Elige "Normal" para el uso normal en la congregación u "Otro" para eventos especiales
3. **Configura los datos de la congregación** - Introduce los datos de tu congregación o usa la función de búsqueda automática
4. **Configura el programa de reuniones** - Configura las horas de las reuniones de entre semana y del fin de semana
5. **Funciones opcionales** - Configura la integración con OBS, la música de fondo y otras funciones avanzadas

:::tip Consejo

Tómate el tiempo que necesites durante la configuración; siempre puedes cambiar estas opciones más tarde en el menú Configuración.

:::

### Descripción general de la interfaz principal {#main-interface}

La interfaz principal de M³ consta de varias áreas clave:

- **Panel de navegación** - Accede a diferentes secciones y a la configuración
- **Vista de calendario** - Explora los archivos multimedia por fecha
- **Lista de archivos multimedia** - Ve y administra los archivos multimedia de las fechas seleccionadas
- **Barra de herramientas** - Acceso rápido a funciones comunes
- **Barra de estado** - Muestra el progreso de descarga y el estado de la música de fondo y de la conexión con OBS Studio

## Administración de archivos multimedia {#user-guide-media-management}

### Entender la vista de calendario {#calendar-view}

Haz clic en la fecha de la parte superior de la ventana para abrir el calendario. Muestra todas las semanas para las que M³ prepara archivos multimedia, empezando por la actual:

- **Semanas** - Cada fila es una semana de lunes a domingo, llamada "Esta semana", "La próxima semana", "Dentro de 2 semanas" y así sucesivamente, con sus fechas
- **Días de reunión** - Los días de reunión se colorean según su estado: verde cuando sus archivos multimedia están listos, naranja cuando aún no lo están y rojo si no se pudieron obtener. Los días con archivos multimedia que añadiste tú mismo aparecen en morado. Una leyenda debajo del calendario explica los colores
- **Semanas especiales** - Durante la visita del superintendente de circuito y la semana de la Conmemoración, los días de reunión de esa semana toman el color de la semana, y su nombre aparece debajo de sus fechas. Una etiqueta junto a la fecha, en la parte superior de la ventana, indica lo que cambia el día seleccionado
- **Teclado** - Usa las teclas de flecha para moverte entre los días y Enter para seleccionar uno

### Organizar archivos multimedia {#organizing-media}

M³ organiza automáticamente los archivos multimedia por tipo de reunión y sección:

- **Secciones de la reunión** - Los archivos multimedia se agrupan por partes de la reunión (Discurso público, Tesoros de la Biblia, etc.)
- **Secciones personalizadas** - Puedes crear secciones personalizadas para archivos multimedia adicionales si no hay una reunión programada ese día
- **Orden manual** - Arrastra los archivos multimedia para ponerlos en el orden que necesites o restablece el orden cuando haga falta
- **Deshacer** - Activa **Permitir deshacer cambios en la lista de archivos multimedia** en la configuración para deshacer las acciones de ocultar, eliminar o mover archivos multimedia, con el botón **Deshacer** que M³ muestra durante unos segundos o con Ctrl+Z (Cmd+Z en Mac)
- **Reproducción repetida** - Repite un solo archivo multimedia o todos los elementos de una sección hasta que la reproducción se detenga manualmente
- **Notas para el operador** - Con la opción **Notas en los archivos multimedia** activada en Configuración, añade una nota breve a un archivo multimedia desde su menú, como la palabra que dirá el discursante cuando llegue el momento de mostrarlo. La nota aparece debajo del nombre del archivo, solo en M³: el auditorio nunca la ve

### Archivos multimedia ocultos y faltantes {#hidden-and-missing-media}

Los archivos multimedia se pueden ocultar de la lista de la reunión sin eliminar los archivos descargados automáticamente. Si ocultas archivos multimedia por error, usa **Mostrar archivos multimedia ocultos** para el día seleccionado, o deshazlo de inmediato si la opción **Permitir deshacer cambios en la lista de archivos multimedia** está activada.

Si M³ indica que faltan archivos multimedia, primero comprueba si se espera que estén disponibles cuando se acerque la fecha de la reunión. También puedes añadir manualmente el elemento que falta con el menú **Añadir archivos multimedia** o arrastrándolo a la lista.

## Presentación de archivos multimedia {#media-presentation}

### Abrir el reproductor multimedia {#opening-media-player}

Para presentar archivos multimedia durante una reunión:

1. Selecciona la fecha y el archivo multimedia que quieres presentar
2. Haz clic en el botón de reproducción o usa el atajo de teclado
3. Los archivos multimedia empezarán a reproducirse en la ventana de archivos multimedia
4. Usa los controles para reproducir, pausar o navegar por los archivos multimedia

### Controles del reproductor multimedia {#media-player-controls}

El reproductor multimedia ofrece controles completos:

- **Reproducir/Pausar** - Inicia o pausa la reproducción de archivos multimedia
- **Detener** - Detiene la reproducción

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/Desplazar** - Mantén pulsada la tecla Ctrl o Mayús y usa la rueda del ratón, o pellizca en el panel táctil, para hacer zoom, luego arrastra para desplazarte (para imágenes; consulta [Zoom y desplazamiento](#zoom-pan) para moverte en línea recta)
- **Vista previa en vivo** - Cuando está activada, muestra en la aplicación principal una vista previa de la ventana de archivos multimedia que ve el auditorio
- **Velocidad de reproducción** - Cuando está activada en la configuración, ajusta la velocidad del audio y video desde el menú contextual del archivo multimedia

### Funciones avanzadas de presentación {#advanced-presentation}

#### Tiempos personalizados {#custom-timing}

Establece horas personalizadas de inicio y finalización para los videos y archivos de audio, para que solo se reproduzca una parte en pantalla. Esto se hace en la vista Preparar (consulta [Preparar archivos multimedia antes de mostrarlos](#prepare-media)):

1. Haz clic en la duración, en la esquina superior izquierda de la miniatura del archivo, o elige **Preparar** en su menú
2. Establece el inicio y el fin: arrastra los controles de la barra verde, escribe los tiempos o ve al fotograma correcto y haz clic en **Empezar aquí** o **Terminar aquí**
3. Cierra la vista. Los cambios se aplican a medida que los haces: **Deshacer cambios** restaura lo que tenía el archivo cuando se abrió la vista, y **Restablecer** vuelve a reproducir el archivo completo

La duración en la miniatura muestra entonces las horas de inicio y finalización.

#### Zoom y desplazamiento {#zoom-pan}

Para imágenes:

- **Acercar/Alejar** - Mantén pulsada la tecla Ctrl o Mayús y usa la rueda del ratón, pellizca en el panel táctil o usa los controles de zoom en la miniatura
- **Desplazar** - Una vez ampliado, haz clic y arrastra la miniatura para mover la imagen (arrastra el resto de la fila para cambiar el orden del elemento)
- **Mover en línea recta** - Para mover una imagen ampliada exactamente en horizontal o en vertical, activa una de estas opciones o ambas, dentro de Interfaz y atajos:
  - [**Mantener pulsada Mayús para mover las imágenes ampliadas en línea recta**](/settings-guide#enable-image-pan-axis-lock): mantén pulsada la tecla Mayús mientras arrastras la miniatura, y la imagen solo se moverá en la dirección en la que más la estés arrastrando
  - [**Mostrar flechas en las imágenes ampliadas**](/settings-guide#show-image-pan-buttons): aparecen flechas en la esquina superior derecha de la miniatura cuando pasas el cursor sobre ella. Haz clic en una para moverte un poco en esa dirección o mantenla pulsada para seguir moviéndote
- **Restablecer zoom** - Haz clic para volver al zoom original

#### Preparar archivos multimedia antes de mostrarlos {#prepare-media}

Puedes preparar un video, un archivo de audio o una imagen en la ventana principal antes de que nadie lo vea. Elige **Preparar** en su menú (su botón **…** o un clic derecho sobre él), o haz clic en la duración de su miniatura. La vista que se abre está marcada como **Fuera del aire** con un marco verde discontinuo: nada de lo que hay en ella llega a la ventana de archivos multimedia, y los videos se reproducen ahí sin sonido.

Para videos y archivos de audio:

- **Barra de tiempo** - Arrástrala para encontrar un momento del archivo
- **Fotograma anterior/siguiente** - Retrocede o avanza un fotograma cada vez con los botones de flecha o con las teclas **←** y **→** (mantén pulsada **Mayús** para moverte un segundo). Los archivos de audio, en cambio, se mueven poco a poco
- **Barra verde** - La parte que se reproduce en pantalla. Arrastra sus controles para mover el inicio o el fin, y el archivo muestra dónde están. Un control que tiene el foco se mueve un fotograma con **←** y **→** (un segundo con **Mayús**)
- **Empezar aquí / Terminar aquí** - Convierte la posición actual en el punto donde el archivo empieza o se detiene en pantalla
- **Campos Inicio / Fin** - Escribe un tiempo exacto, como `1:05.5` (o `65.5` segundos), y luego pulsa **Enter**. Un inicio posterior al fin reproduce hasta el final del archivo, y un fin anterior al inicio reproduce desde el principio. Un tiempo que el archivo no puede tener se revierte
- **Duración** - Cuánto tiempo se reproduce el archivo en pantalla. **Restablecer** vuelve a reproducir el archivo completo
- **Velocidad de fotogramas** - Hasta que un video se reproduce un momento en esta vista, M³ supone que tiene 24 fotogramas por segundo. Reprodúcelo brevemente y los botones de fotograma avanzarán o retrocederán exactamente uno de sus propios fotogramas cada vez

Los cambios se aplican a medida que los haces, y la duración en la miniatura se actualiza. **Deshacer cambios** restaura el inicio, el fin, el zoom y el desplazamiento que tenía el archivo cuando se abrió la vista. Si falta un archivo, aún se pueden establecer su inicio y su fin, escribiéndolos o con la barra verde.

Para las imágenes, haz zoom con la rueda del ratón, pellizcando en el panel táctil o con los botones de zoom, y arrastra la imagen para moverla. La miniatura de la imagen se actualiza, y también la ventana de archivos multimedia cuando se muestra la imagen. Con las opciones para mover imágenes ampliadas en línea recta activadas (consulta [Zoom y desplazamiento](#zoom-pan)), las flechas también aparecen aquí en la esquina superior derecha de la imagen ampliada, y al mantener pulsada Mayús mientras arrastras, la imagen se mueve solo en horizontal o en vertical.

**Mostrar en pantalla** cierra la vista y muestra el archivo, igual que su botón de reproducir. No está disponible mientras se reproduce un video o un archivo de audio: detenlo primero. El archivo que se está mostrando en pantalla no se puede preparar, ya que sus cambios se verían de inmediato.

#### Atajos de teclado {#user-guide-keyboard-shortcuts}

Configura atajos de teclado personalizados para acceder rápidamente a las funciones. Ten en cuenta que no hay atajos de teclado configurados de forma predeterminada.

**Controles multimedia integrados** (cuando la ventana principal tiene el foco y muestra la lista de archivos multimedia):

- **Tab/Shift+Tab** - Navega entre archivos multimedia
- **Flecha arriba/abajo** - Navega entre archivos multimedia
- **Espacio** - Reproduce/Pausa archivos multimedia
- **Escape** - Detiene archivos multimedia

**Atajos personalizables** (cuando están activados en la configuración):

- **Ventana de archivos multimedia** - Abre/cierra la ventana de archivos multimedia
- **Archivo multimedia anterior/siguiente** - Navega entre archivos multimedia
- **Pausar/Reanudar** - Controla la reproducción de archivos multimedia
- **Detener archivos multimedia** - Detiene la reproducción de archivos multimedia
- **Activar/desactivar música** - Controla la música de fondo

**Nota (\*):** Atajo global; está disponible incluso cuando la aplicación no tiene el foco

## Herramientas de pantalla {#display-tools}

### Ventana de archivos multimedia {#media-display-window}

La ventana de archivos multimedia es la que ve el auditorio. Puede colocarse en una pantalla externa o usarse en modo ventana, según tu equipo.

Usa la ventana emergente de pantalla para:

- Mostrar u ocultar la ventana de archivos multimedia
- Elegir la pantalla o el tipo de ventana
- Seleccionar un fondo personalizado temporal en lugar del texto del año
- Usar una cámara disponible como fondo. Esto se usa principalmente en congregaciones de lenguaje de señas.

Ten en cuenta que los fondos personalizados son temporales y no se guardan después de cerrar M³.

### Cronómetro de la reunión {#user-guide-meeting-timer}

Cuando el cronómetro de la reunión está activado, M³ puede mostrar una ventana independiente para controlar el tiempo de las partes de los participantes. El cronómetro puede contar de forma progresiva o regresiva, mostrar la hora actual, mostrar una cuenta regresiva antes de las reuniones programadas y, si quieres, indicar el tiempo excedido o si la reunión va adelantada o atrasada con respecto al programa.

El cronómetro es una función beta y solo debería usarse si se ha aprobado localmente.

#### Partes de la reunión {#user-guide-timer-parts}

La ventana emergente del cronómetro en la isla de acciones muestra las partes de la reunión del día seleccionado. Para las reuniones de entre semana, elige cuántas partes hay de Seamos mejores maestros y Nuestra vida cristiana; los minutos de la sección se reparten de manera uniforme, y cada parte se puede ajustar libremente con los botones **+** y **−** o haciendo clic sobre ella. Cualquier parte se puede configurar con cualquier número de minutos, incluido 0 para omitirla. Un icono de advertencia señala las secciones cuyas partes no suman el tiempo que tienen asignado, pero nunca cambia nada por su cuenta.

Si todavía no se ha elegido el número de partes cuando se inicia una parte de la reunión de entre semana, M³ lo pregunta primero, una vez por reunión. La parte se cronometra desde el momento en que se inició, incluso mientras M³ pregunta.

Con [**Cronometrar los consejos por separado**](/settings-guide#timer-separate-counsel) activado, el minuto de consejos que sigue a la Lectura de la Biblia y a cada parte de Seamos mejores maestros aparece debajo de esa parte y se cronometra por separado, para que el presidente vea cuánto le queda.

Se pueden añadir **partes personalizadas** cualquier día para informes del Cuerpo Gobernante, programas especiales o cualquier otra cosa que no esté en el programa habitual. Los días sin reunión, el cronómetro inicia con una parte personalizada por cada sección multimedia personalizada.

El número de partes, las duraciones modificadas, las partes personalizadas y los tiempos registrados se guardan para cada día, por lo que se mantienen aunque se reinicie M³ y nunca se mezclan los tiempos de una reunión con los de otra. Los tiempos registrados de un día se pueden borrar todos juntos con **Restablecer todos los tiempos de este día**, y se puede exportar un informe de tiempos en PDF en cualquier momento.

#### Aviso de mano levantada {#user-guide-timer-hand-alert}

El botón **Aviso de mano levantada** en la ventana emergente del cronómetro muestra una mano grande en la pantalla del cronómetro para llamar la atención del presidente, por ejemplo, cuando alguien en Zoom levanta la mano. Con el [ayudante para manos levantadas del Administrador de reuniones de Zoom](/settings-guide#zoom-meeting-manager-hand-alert), M³ la muestra automáticamente cada vez que alguien levanta la mano en Zoom, junto con su nombre, y te permite activar su micrófono, y luego volver a silenciarlo y bajarle la mano con un solo clic en cada caso.

#### El cronómetro en una tableta {#user-guide-timer-remote}

La [vista remota](/settings-guide#remote-view) opcional muestra en una tableta o teléfono en el atril el cronómetro, la cuenta regresiva para la reunión, las manos levantadas en Zoom y, en beta, las imágenes y los videos que muestra la ventana de archivos multimedia, para que el discursante vea el tiempo restante de forma privada mientras todos los controles permanecen en M³. Vincula el dispositivo una sola vez escaneando el código QR que muestra M³ o escribiendo el código que aparece: el botón de la vista remota en la isla de acciones abre su ventana emergente, y M³ la abre por sí solo antes de las reuniones hasta que se conecte un dispositivo vinculado. Su vista enfocada muestra el tiempo en un anillo de progreso, con los nombres de los participantes de Zoom que han levantado la mano enumerados al lado; una opción permite mantener siempre esos nombres en la lista. La página también mantiene encendida la pantalla de la tableta mientras está abierta, para que no se bloquee a mitad de una parte.

#### Acceso rápido {#user-guide-timer-quick-access}

Al pasar el ratón sobre el botón del cronómetro en la isla de acciones, se muestra la parte que se está cronometrando, con botones para Iniciar, Pausar, Detener y Siguiente parte. Un ajuste también puede anclar un panel del cronómetro a la derecha de la ventana principal con la lista completa de partes y los controles del cronómetro, siempre a la vista. Consulta la [Guía de configuración](/settings-guide#timer-quick-access).

## Música de fondo {#user-guide-background-music}

### Configurar la música de fondo {#background-music-setup}

La música de fondo se reproduce automáticamente antes de las reuniones y se detiene en el momento adecuado:

1. **Activar música** - Activa la música de fondo en la configuración
2. **Inicio automático** - La música empezará automáticamente cuando se abra M³, si corresponde
3. **Detención antes de la reunión** - La música se detiene automáticamente antes de la hora de inicio de la reunión
4. **Control manual** - Usa el botón de música de la barra de estado para iniciar/detener manualmente
5. **Reiniciar** - Reanuda la música después de las reuniones con un clic

## Integración con Zoom {#user-guide-zoom-integration}

M³ se puede integrar con Zoom para compartir pantalla automáticamente:

1. **Activar integración** - Activa la integración con Zoom en la configuración
2. **Configurar atajo** - Configura el atajo de teclado para compartir pantalla que está establecido en Zoom. Asegúrate de que la casilla "global" esté marcada en Zoom.
3. **Control automático** - M³ activará o desactivará automáticamente la pantalla compartida en Zoom cuando sea necesario
4. **Control manual** - Puedes seguir controlando manualmente la pantalla compartida desde Zoom si hace falta

### Pasos de las partes por Zoom {#zoom-part-steps}

Quien presenta una parte desde Zoom se ve en el televisor a través de la ventana de Zoom, detrás de la ventana de archivos multimedia. Por cada parte que se presenta desde Zoom, M³ puede añadir dos pasos a la lista de archivos multimedia: **Ocultar ventana de archivos multimedia**, en el que se hace clic cuando empieza la parte para que el televisor muestre Zoom, y **Mostrar ventana de archivos multimedia**, en el que se hace clic cuando termina. Después de hacer clic en el primero, el segundo aparece marcado como **Siguiente**. Para ver cómo funciona, [prueba la configuración de Zoom](/zoom-display-setup-demo) en tu navegador.

- **Antes de la reunión** - Cuando M³ pregunte si alguien participará por Zoom, responde **Sí** y luego elige las partes. **Seleccionar todas las partes habituales** y **Todas las asignaciones de estudiante** eligen varias a la vez, y **Añadir otra parte** añade una parte propia, como una entrevista. Antes de la reunión del fin de semana, el discurso público ya está elegido. Las partes se numeran como en la Guía de actividades: del 1 al 3 para las partes de **Tesoros de la Biblia** y a partir del 4 para las asignaciones de estudiante. Las partes de **Nuestra vida cristiana** y el **Estudio bíblico de la congregación** se numeran una vez que se indica el número de partes de la semana en el cronómetro de la reunión.
- **Qué archivos multimedia van con una parte** - En la reunión de entre semana, una sección tiene varias partes, así que M³ pregunta qué archivos multimedia de la sección van con cada parte elegida y coloca sus pasos alrededor de ellos. Elige **Ninguno de estos** para ponerlos al final de los archivos multimedia de la sección. M³ no lo pregunta para el discurso público, el Estudio de La Atalaya ni los discursos del superintendente de circuito, que tienen su propia sección, ni para el Estudio bíblico de la congregación, cuyos archivos multimedia ya conoce.
- **Dónde se colocan** - Los pasos del discurso público van después de su canción de inicio, alrededor de los archivos multimedia del discurso. Arrastra un paso, o usa sus flechas, para moverlo a cualquier lugar: el paso **Mostrar ventana de archivos multimedia** de una parte siempre se queda después de su paso **Ocultar ventana de archivos multimedia**.
- **Repetir la configuración** - Para volver a hacer la configuración de la reunión de hoy, por ejemplo, cuando resulta que un discursante participará por Zoom, elige **Añadir archivos multimedia** › **Configurar Zoom para los participantes remotos**, o **Más opciones** › **Configurar Zoom para los participantes remotos** en la ventana del Administrador de reuniones de Zoom. Empieza por las partes.
- **Cualquier día** - Para cambiar las partes de la reunión del día seleccionado, elige **Añadir archivos multimedia** › **Pasos de las partes por Zoom**. Al desmarcar una parte se quitan sus dos pasos; una parte marcada recibe sus pasos al final de su sección. La papelera de un paso también quita los dos pasos de su parte.

## Integración con OBS Studio {#user-guide-obs-integration}

### Configurar la integración con OBS {#user-guide-obs-setup}

Para usar M³ con OBS Studio en reuniones híbridas:

1. **Instalar OBS Studio** - Descarga e instala OBS Studio
2. **Activar WebSocket** - Instala el complemento WebSocket en OBS
3. **Configurar M³** - Introduce el puerto y la contraseña de OBS en la configuración de M³
4. **Configurar escenas** - Crea escenas para la cámara, los archivos multimedia y otro contenido
5. **Prueba** - Comprueba que la reproducción funcione correctamente

### Administración de escenas de OBS {#obs-scene-management}

M³ cambia automáticamente las escenas de OBS durante las presentaciones:

- **Escena de cámara** - Muestra la vista del atril/cámara
- **Escena de archivos multimedia** - Muestra contenido multimedia
- **Escena de imagen** - Muestra imágenes (se pueden posponer si la opción está activada)
- **Cambio automático** - Las escenas cambian según el tipo de archivo multimedia y la configuración
- **Controles de grabación** - Si están activados, M³ puede iniciar y detener la grabación de OBS desde la ventana emergente de OBS

### Funciones avanzadas de OBS {#advanced-obs}

#### No compartir imágenes automáticamente {#user-guide-postpone-images}

Activa esta opción para retrasar el envío de imágenes a OBS hasta que se active manualmente:

1. Activa "No compartir imágenes automáticamente" en los ajustes de OBS
2. Las imágenes solo se compartirán cuando hagas clic en el botón **Mostrar imagen a los participantes de Zoom** sobre la imagen en pantalla. Esto es útil para mostrar primero las imágenes al auditorio presencial.

#### Comportamiento del cambio de escenas {#user-guide-scene-switching}

Configura cómo maneja M³ los cambios de escena:

- **Cambiar después de los archivos multimedia** - Vuelve automáticamente a la escena anterior
- **Recordar escena anterior** - Restaura la escena que estaba activa antes de los archivos multimedia

### Configuración de audio para reuniones híbridas {#audio-configuration}

Al usar M³ con OBS Studio para reuniones híbridas (presencial + Zoom), debes configurar el audio para asegurarte de que los participantes de la reunión puedan oír los archivos multimedia:

#### Configuración de audio de Zoom {#zoom-audio-settings}

**Antes de cada reunión, debes activar Audio original en Zoom:**

1. **Abre Zoom** y ve a Configuración
2. **Ve a Audio** → **Avanzado**
3. **Activa "Mostrar en la reunión la opción para 'Activar sonido original'"**
4. **Marca "Desactivar cancelación de eco"** (primera casilla)
5. **Marca "Desactivar supresión de ruido"** (segunda casilla)
6. **Desmarca "Desactivar modo de música de alta fidelidad"** (tercera casilla)
7. **Antes de iniciar cada reunión**, haz clic en el botón "Audio original" de los controles de la reunión

**Alternativa: Compartir sonido de la computadora**
Si Audio original no funciona bien con tu configuración:

1. **Antes de reproducir archivos multimedia**, ve a la pestaña **Avanzado** de las opciones para compartir pantalla de Zoom
2. **Marca "Compartir sonido de la computadora"**
3. **Nota**: Esta opción debe activarse cada vez que inicies una nueva sesión de Zoom

**Mejor alternativa**: Considera usar la integración de M³ con Zoom en lugar de OBS Studio, ya que utiliza la función nativa de Zoom para compartir pantalla, que gestiona el audio de forma más fluida y no requiere una configuración de audio compleja.

#### Por qué se necesita configurar el audio {#why-audio-config}

M³ reproduce archivos multimedia con sonido en tu computadora, pero este audio **no se transmite automáticamente** a OBS Studio mediante la señal de video. Es el mismo comportamiento que tendrías con cualquier otro reproductor multimedia.

**El problema de audio no está relacionado con M³**; es una limitación de cómo funciona la transmisión de video de OBS Studio con Zoom. La señal de video funciona como una cámara virtual sin sonido, igual que una webcam, así que debes configurar explícitamente Zoom para que capte el audio de la computadora. Esto implica que tu computadora tiene dos tarjetas de sonido y, si no es así, probablemente no podrás usar correctamente la integración con OBS Studio.

**Solución alternativa**: Considera usar la integración con Zoom, ya que utiliza la función nativa de Zoom para compartir pantalla y audio, que gestiona el audio de forma más fluida.

#### Solución de problemas de audio {#audio-troubleshooting}

**Problemas comunes:**

- **Sin audio en Zoom**: Comprueba si Audio original está activado y configurado correctamente
- **Mala calidad de audio**: Comprueba que las tres casillas de Audio original estén configuradas correctamente
- **El audio no funciona después de reiniciar Zoom**: La configuración de Audio original debe volver a activarse para cada nueva sesión de Zoom

**Buenas prácticas:**

- Prueba la configuración y el envío de audio antes de las reuniones
- Crea una lista de tareas para configurar el audio
- Considera usar "Compartir sonido de la computadora" como opción de respaldo
- **Considera usar la integración con Zoom en lugar de OBS Studio** para gestionar el audio de forma más sencilla
- Asegúrate de que todos los operadores de audio y video conozcan esta configuración

## Importación y administración de archivos multimedia {#media-import}

### Importar archivos multimedia personalizados {#importing-custom-media}

Añade tus propios archivos multimedia a M³:

1. **Importar archivo** - Usa el botón de importación para añadir videos, imágenes o archivos de audio
2. **Arrastrar y soltar** - Arrastra archivos directamente a M³
3. **Carpeta compartida** - Añade archivos multimedia automáticamente desde una carpeta sincronizada con Dropbox, OneDrive, iCloud Drive o Google Drive
4. **Archivos JWPUB y listas de reproducción** - Importa publicaciones y listas de reproducción
5. **Archivos multimedia de discursos públicos (S-34 / S-34mp)** - Importa archivos multimedia de discursos públicos mediante archivos JWPUB S‑34 o S‑34mp
6. **Videos del sitio web oficial** - Busca videos y añádelos a la fecha seleccionada
7. **Archivos multimedia de la Biblia de estudio y la Biblia en lenguaje de señas** - Añade imágenes, videos, mapas, referencias históricas o videos de la Biblia en lenguaje de señas para los pasajes seleccionados

### Administrar archivos multimedia importados {#managing-imported-media}

- **Organizar por fecha** - Asigna los archivos multimedia importados a fechas específicas
- **Secciones personalizadas** - Crea secciones personalizadas para organizar
- **Editar propiedades** - Modifica títulos, descripciones y tiempos
- **Quitar archivos multimedia** - Elimina los archivos multimedia que no quieras

### Importación de audio de la Biblia {#audio-bible-import}

Importa grabaciones de audio de versículos bíblicos:

1. Haz clic en el botón "Biblia en audio"
2. Selecciona el libro y el capítulo de la Biblia
3. Elegir versículos específicos o intervalos de versículos
4. Descarga los archivos de audio
5. Úsalos

### Importación y exportación de la configuración del perfil {#profile-settings-import-export}

La configuración de cada perfil se puede exportar a un archivo JSON desde Configuración. Importar un archivo de configuración de perfil reemplaza la configuración del perfil actual, lo que resulta útil al trasladar una configuración a otra computadora o restaurar una configuración conocida.

## Carpeta compartida y exportación {#user-guide-folder-monitoring}

### Configuración de una carpeta compartida {#folder-monitoring-setup}

Añade archivos multimedia desde una carpeta sincronizada con una aplicación de almacenamiento en la nube, como Dropbox, OneDrive, iCloud Drive o Google Drive:

1. **Actívalo** - Responde "Sí" cuando el asistente de configuración pregunte sobre aplicaciones de almacenamiento en la nube, o ve a **Configuración** > **Integraciones** > **Carpeta compartida** y activa **Añadir archivos multimedia desde una carpeta compartida**
2. **Elige la carpeta** - Elige una carpeta dentro de tu aplicación de almacenamiento en la nube, preferiblemente una nueva dedicada solo a esto
3. **Carpetas fechadas** - M³ crea una carpeta dentro para cada próxima reunión, nombrada con la fecha de la reunión escrita como año-mes-día, seguida del día de la semana (por ejemplo, `2026-03-25 Miércoles`)
4. **Añade archivos** - Pon fotos, videos, archivos de audio o listas de reproducción de JW Library en la carpeta de una reunión y se añadirán automáticamente a la lista de multimedia de esa reunión. Para otro día, crea una carpeta nombrada de la misma manera
5. **Carpetas pasadas** - Cuando termina una semana, M³ elimina las carpetas de esa semana y sus archivos para todos los que usan la carpeta compartida. Desactiva **Eliminar carpetas de reuniones pasadas** para conservarlos

### Exportación de archivos multimedia {#user-guide-media-export}

Exporta automáticamente archivos multimedia a carpetas organizadas:

1. **Activar exportación automática** - Activa la exportación de archivos multimedia en la configuración
2. **Seleccionar carpeta de exportación** - Elige dónde guardar los archivos exportados
3. **Organización automática** - Los archivos se organizan por fecha y sección
4. **Opciones de formato** - Convierte archivos a MP4 para mejorar la compatibilidad

## Presentación del sitio web {#website-presentation}

### Presentar el sitio web oficial {#presenting-the-website}

Comparte el sitio web oficial en pantallas externas:

1. **Abrir modo de sitio web** - Haz clic en el botón de presentación del sitio web
2. **Pantalla externa** - El sitio web se abre en una ventana nueva
3. **Navegación** - Usa los controles del navegador para desplazarte

### Controles del sitio web {#website-controls}

- **Abrir sitio web** - Abre una ventana aparte del sitio web
- **Iniciar duplicación** - Muestra la ventana del sitio web en la ventana de archivos multimedia para el auditorio
- **Detener duplicación** - Deja de mostrar el sitio web y vuelve al texto del año o al fondo de la ventana de archivos multimedia
- **Navegación** - Controles de navegación estándar del navegador
- **Actualizar** - Vuelve a cargar la página actual
- **Cerrar** - Sale del modo de presentación del sitio web
- **Regreso automático** - Si quieres, vuelve automáticamente a la lista de archivos multimedia después de detener la duplicación del sitio web

## Grabaciones de reuniones {#meeting-recordings}

M³ puede ayudar a controlar la grabación de reuniones, pero no incluye un grabador integrado.

- **Grabación de OBS** - Si están activados los controles de grabación de OBS, usa la ventana emergente de OBS para iniciar y detener la grabación de OBS
- **Aplicación de grabación externa** - Configura atajos de teclado para una aplicación de grabación independiente y luego usa la ventana emergente de grabaciones de la reunión para enviar esos atajos
- **Carpeta de grabaciones** - Configura una carpeta de grabaciones para mostrar un botón rápido que abra la carpeta donde se guardan las grabaciones

## Funciones avanzadas {#user-guide-advanced-features}

### Varias congregaciones {#user-guide-multiple-congregations}

Administra varias congregaciones o grupos:

1. **Crear perfiles** - Configura perfiles separados para distintas congregaciones
2. **Cambiar perfiles** - Usa el selector de congregación para cambiar de perfil
3. **Configuración separada** - Cada perfil tiene su propia configuración y archivos multimedia
4. **Recursos compartidos** - Los archivos multimedia se comparten entre perfiles siempre que sea posible

### Atajos de teclado {#keyboard-shortcuts-guide}

Configura atajos de teclado personalizados para trabajar con eficiencia:

1. **Activar atajos** - Activa los atajos de teclado en la configuración
2. **Configurar atajos** - Configura atajos para acciones comunes
3. **Practicar** - Aprende tus atajos para trabajar más rápido
4. **Personalizar** - Ajusta los atajos según tus preferencias

## Solución de problemas {#troubleshooting-guide}

### Problemas comunes {#common-issues}

#### Los archivos multimedia no se descargan {#user-guide-media-not-downloading}

- Revisa la configuración de tu programa de reuniones
- Comprueba la conexión a internet
- Comprueba si los archivos multimedia están disponibles en el idioma que elegiste

#### La integración con OBS no funciona {#user-guide-obs-not-working}

- Comprueba que el complemento WebSocket de OBS esté instalado
- Revisa la configuración del puerto y la contraseña
- Asegúrate de que OBS esté abierto

#### Problemas de audio en Zoom/OBS {#audio-issues}

- **Sin audio en Zoom**: Activa Audio original en la configuración de Zoom y antes de cada reunión
- **Mala calidad de audio**: Revisa las tres casillas de Audio original (las dos primeras activadas y la tercera desactivada)
- **El audio no funciona después de reiniciar**: Audio original debe volver a activarse para cada nueva sesión de Zoom
- **Solución alternativa**: Usa la opción "Compartir sonido de la computadora" al compartir pantalla en Zoom

#### Problemas de rendimiento {#user-guide-performance-issues}

- Guardar en caché los archivos de video del cancionero
- Reduce la resolución máxima
- Borra archivos antiguos de la caché
- Comprueba el espacio disponible en disco
- Si la aplicación muestra fallos gráficos o se bloquea, elige otro modo en [**Aceleración gráfica**](/settings-guide#disable-hardware-acceleration) y reinicia M³

#### Problemas de idioma {#user-guide-language-issues}

- Revisa la configuración del idioma de los archivos multimedia
- Asegúrate de que el idioma esté disponible en JW.org
- Prueba con un idioma secundario de los archivos multimedia
- Revisa la configuración del idioma de la interfaz

#### PIN de configuración olvidado {#user-guide-forgotten-settings-pin}

Solo alguien autorizado a cambiar la configuración de M³ debería hacer esto. Tras tres intentos fallidos, M³ ofrece **¿Olvidaste el PIN?** en cualquier lugar donde pida el PIN. Para quitar el PIN:

1. Selecciona **¿Olvidaste el PIN?** y deja abierta la ventana que aparece en M³. Muestra una carpeta de esta computadora.
2. En el administrador de archivos de tu computadora, ve a esa carpeta.
3. Abre el archivo de texto llamado `M3 settings PIN reset code.txt`, que M³ acaba de crear allí.
4. Escribe en M³ el código de seis dígitos que aparece en ese archivo y luego confirma.

Entonces M³ quita el PIN y elimina el archivo. Para volver a proteger la configuración, establece un nuevo PIN en **Configuración** > **Avanzado**.

### Obtener ayuda {#getting-help}

Si tienes problemas:

1. **Revisar documentación** - Consulta esta guía y la demás documentación disponible
2. **Buscar problemas** - Busca problemas parecidos en GitHub
3. **Reportar problemas** - Crea un nuevo reporte con información detallada

## Buenas prácticas {#best-practices}

### Antes de las reuniones {#before-meetings}

1. **Comprobar descargas** - Asegúrate de que todos los archivos multimedia estén descargados
2. **Probar equipo** - Comprueba que las pantallas y el audio funcionen
3. **Preparar archivos multimedia** - Revisa y organiza los archivos multimedia para la reunión; asegúrate de que no falte ningún archivo
4. **Configurar audio** - Para reuniones híbridas, activa Audio original en Zoom o configura "Compartir sonido de la computadora"

### Durante las reuniones {#during-meetings}

1. **Mantener la atención** - Usa la interfaz limpia y sin distracciones
2. **Usar atajos** - Domina los atajos de teclado para trabajar con fluidez
3. **Supervisar audio** - Vigila los niveles de volumen si eso forma parte de tus responsabilidades
4. **Estar preparado** - Ten listo el siguiente archivo multimedia
5. **Comprobar audio** - Para reuniones híbridas, asegúrate de que los participantes de Zoom puedan oír los archivos multimedia

### Después de las reuniones {#after-meetings}

1. **Iniciar música de fondo** - Inicia la reproducción de la música de fondo
2. **Planificar con anticipación** - Prepárate para la siguiente reunión asegurándote de que todo esté listo
3. **Recoger** - Cierra el reproductor multimedia cuando estés listo para irte

### Mantenimiento regular {#regular-maintenance}

1. **Actualizar M³** - Mantén la aplicación actualizada
2. **Borrar caché** - Borra periódicamente los archivos antiguos de la caché
3. **Revisar configuración** - Revisa y actualiza la configuración cuando haga falta
