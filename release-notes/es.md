<!-- markdownlint-disable no-duplicate-heading -->

# Novedades

Para ver la lista completa de cambios entre versiones, consulta nuestro archivo CHANGELOG.md en GitHub.

## PRÓXIMA VERSIÓN

### ✨ Nuevas funciones

- ✨ **Administrador de reuniones de Zoom**: Abre la reunión, comparte archivos multimedia, activa o desactiva el micrófono y la cámara, silencia a todos y atiende las manos levantadas en Zoom también en macOS, sin importar el idioma de Zoom, con la ayuda del asistente de configuración. La disposición de ventanas sigue estando solo en Windows. _(beta)_
- ✨ **Cronómetro de la reunión**: Las partes de la reunión de entre semana se toman de la guía de actividades de la semana, con sus títulos, su número y sus duraciones, en vez de preguntar cuántas partes tiene cada sección. Se conservan las duraciones y los números de partes que se hayan cambiado a mano.
- ✨ **Lista de archivos multimedia**: Los archivos multimedia de la reunión de entre semana se agrupan bajo el título y la duración de la parte de la guía de actividades a la que corresponden. Cada parte, incluido el Estudio bíblico de la congregación, tiene el color de su sección, y los archivos multimedia que se usan en varias partes aparecen en cada una de ellas.
- ✨ **Lista de archivos multimedia**: Las imágenes del Estudio de La Atalaya se agrupan bajo los párrafos a los que corresponden, igual que las partes de la reunión de entre semana. Las imágenes que no corresponden a ningún párrafo, como las de un recuadro, aparecen en **Recuadros y otros archivos multimedia**.
- ✨ **Lista de archivos multimedia**: El Estudio de La Atalaya toma el color del artículo de la semana, como en la revista.
- ✨ **Partes desde Zoom**: Muestra en el televisor una parte presentada desde Zoom con un solo botón junto a su título en la lista de archivos multimedia, **Mostrar Zoom en el televisor**, y vuelve a la ventana de archivos multimedia con el mismo botón. Reemplaza los pasos **Ocultar ventana de archivos multimedia** y **Mostrar ventana de archivos multimedia**. Una vez configurado Zoom en M³, todas las partes tienen el botón, aunque no tengan archivos multimedia; en el discurso público y el Estudio de La Atalaya aparece junto al título de su sección.
- ✨ **Partes desde Zoom**: Mientras el televisor muestra Zoom, una barra naranja en la parte inferior de la ventana indica la parte y cuánto tiempo lleva, con un botón para volver a la ventana de archivos multimedia.

## v26.12.5

### ✨ Nuevas funciones

- ✨ **OBS Studio y Zoom**: Una nueva opción, **Compartir imágenes mediante OBS Studio y videos mediante Zoom**, permite que ambas integraciones funcionen juntas cuando las dos están configuradas: las imágenes se muestran en Zoom a través de la escena de imagen o de archivos multimedia de OBS Studio, mientras que los videos y otros archivos multimedia se comparten directamente en Zoom y OBS Studio se queda en su escena de cámara. Está desactivada de forma predeterminada y se encuentra en Configuración, en OBS Studio.
- ✨ **Vista remota**: Una nueva opción, **Mostrar siempre las manos levantadas en una lista**, mantiene en todo momento a los participantes de Zoom que tienen la mano levantada en la lista numerada junto al cronómetro, en lugar de la mano amarilla grande y la línea de nombres, incluso sin la Vista enfocada ni una imagen o un video. Está desactivada de forma predeterminada, en Configuración, dentro de Vista remota.
- ✨ **Variante regional del idioma**: Usa la versión regional de un video cuando el sitio web oficial la ofrece, como el francés canadiense para una congregación francófona de Canadá. M³ la usa cuando tiene la misma duración que la versión habitual, ya que entonces es el mismo video con su propia banda sonora. Si la duración es diferente, es otro video: M³ conserva la versión habitual y marca el video en la lista de archivos multimedia. Ese botón abre una comparación lado a lado de las dos versiones, con imágenes tomadas de ambas en los mismos momentos, para elegir la que se va a usar. La nueva opción **Variante regional del idioma**, bajo el idioma de los archivos multimedia, elige la variante según la zona horaria y la configuración regional de la computadora, sin buscar su ubicación. Está activada para los perfiles nuevos. Los perfiles existentes la mantienen desactivada, y M³ la sugiere cuando su región tiene una variante. La ventana "Añadir un video" también marca los videos disponibles en la variante regional.
- ✨ **Cronómetro de la reunión**: Una nueva opción, **Acortar un estudio que empieza tarde**, hace que la cuenta regresiva del Estudio bíblico de la congregación y del Estudio de La Atalaya llegue hasta su hora de finalización programada, para que un estudio que empieza tarde se acorte y, aun así, la reunión pueda terminar a tiempo. Un estudio nunca recibe más tiempo del previsto. Está desactivada de forma predeterminada, en Configuración, dentro de Cronómetro de la reunión.
- ✨ **Pasos de las partes por Zoom**: Añade un paso **Ocultar ventana de archivos multimedia** y un paso **Mostrar ventana de archivos multimedia** a la lista de archivos multimedia por cada parte que se presenta desde Zoom. Haz clic en el primero cuando empiece la parte, para que el televisor muestre Zoom, y en el segundo cuando termine. Cuando M³ pregunta antes de una reunión si alguien participará por Zoom, al responder **Sí** se pasa a elegir las partes, con selecciones rápidas para las partes habituales y todas las asignaciones de estudiante, y la posibilidad de añadir partes propias. Para una parte de la reunión de entre semana cuya sección tiene otras partes, M³ pregunta qué archivos multimedia van con ella y coloca sus pasos alrededor de ellos. Los pasos del discurso público van después de su canción de inicio, alrededor de sus archivos multimedia. Los pasos se pueden arrastrar a cualquier lugar, pero el paso **Mostrar ventana de archivos multimedia** de una parte siempre se queda después de su paso **Ocultar ventana de archivos multimedia**, y cada uno indica lo que su clic muestra en el televisor: a quien presenta la parte en Zoom o la ventana de archivos multimedia. Las partes se numeran como en la Guía de actividades. Cambia las partes cualquier día desde **Añadir archivos multimedia** › **Pasos de las partes por Zoom**, o vuelve a hacer toda la configuración de la reunión de hoy desde **Añadir archivos multimedia** › **Configurar Zoom para los participantes remotos**.
- ✨ **Paquetes de diagnóstico**: Cuando algo falla, envía un paquete de diagnóstico a los desarrolladores de M³ desde la ventana "Acerca de": información sobre tu sistema, el registro de las últimas 5 sesiones de M³, su configuración y lo que estaba haciendo. Elige cuáles de estas partes enviar y mira primero exactamente lo que contiene cada una. M³ excluye lo que podría identificarte a ti o a tu congregación, como nombres, notas, contraseñas y los nombres de tus carpetas y archivos, y solo los desarrolladores pueden ver el paquete. El paquete recibe un código corto: **Reportar el problema en GitHub** abre el formulario de reporte de errores con ese código, la versión de M³ y tu sistema operativo ya completados. **Reportar un problema**, también en la ventana "Acerca de", sugiere enviar primero un paquete, una vez por sesión.

## v26.12.3

### ✨ Nuevas funciones

- ✨ **Hora correcta**: Si el reloj de la computadora está atrasado o adelantado entre 30 segundos y 15 minutos, M³ ahora se guía por la hora correcta, que él mismo comprueba en internet, y te avisa. La cuenta regresiva para la reunión, el cronómetro de la reunión, la música de fondo, las automatizaciones de Zoom y la vista remota siguen la hora correcta. El reloj de la computadora no se cambia. Si el desfase es mayor, la fecha, la hora o la zona horaria no está bien configurada: en ese caso, M³ te avisa y se guía por el reloj de la computadora, como antes. Para usar siempre el reloj de la computadora, desactiva **Corregir la hora cuando el reloj de esta computadora esté mal** en las **Preferencias generales**.
- ✨ **Idiomas**: M³ ya está disponible en japonés, rumano y suajili.

## v26.12.1

### ✨ Nuevas funciones

- ✨ **Notas de archivos multimedia**: Una nueva opción, **Notas en los archivos multimedia**, te permite añadir una nota breve a cualquier archivo multimedia desde su menú, como la palabra o frase que el discursante usará como señal para mostrar una imagen o un video durante el discurso público. La nota aparece debajo del nombre del archivo, en letra más pequeña y cursiva; al pasar el cursor sobre ella se ve completa, y la búsqueda de la lista de archivos multimedia también la encuentra. Es solo para ti, en M³: nunca se muestra en la ventana de archivos multimedia ni en la vista remota, nunca se usa en los nombres de los archivos exportados ni se incluye en los informes de errores, y el archivo conserva su propio nombre. Las notas se mantienen con sus archivos cuando se mueven, se ordenan o se vuelven a descargar, y desactivar la opción solo las oculta. Está desactivada de forma predeterminada, en Configuración, dentro de Interfaz y atajos.
- ✨ **Zoom/Desplazar**: Dos nuevas opciones ayudan a mover una imagen ampliada exactamente en horizontal o en vertical, algo difícil de lograr al arrastrar su miniatura, sobre todo cuando está muy ampliada. **Mostrar flechas en las imágenes ampliadas** recupera las flechas en la parte superior de la miniatura de una imagen ampliada, además de poder arrastrarla: haz clic en una para moverte un poco o mantenla pulsada para seguir moviéndote, con el ratón o con el dedo. Con **Mantener pulsada Mayús para mover las imágenes ampliadas en línea recta**, al mantener pulsada Mayús mientras arrastras la miniatura, la imagen solo se mueve en la dirección en la que más la estés arrastrando. Mayús + clic sigue seleccionando un rango de archivos multimedia, y Mayús + rueda del ratón sigue haciendo zoom. Ambas están desactivadas de forma predeterminada, en Configuración, dentro de Interfaz y atajos.
- ✨ **Deshacer en la lista de archivos multimedia**: Una nueva opción, **Permitir deshacer cambios en la lista de archivos multimedia**, facilita deshacer las acciones de ocultar, eliminar y mover archivos multimedia, por ejemplo, después de un clic equivocado durante una reunión. Después de cada uno de estos cambios, M³ muestra un botón **Deshacer** durante unos segundos, y Ctrl+Z (Cmd+Z en Mac) deshace los cambios recientes uno por uno, hasta los últimos 20, mientras no se muestre otro día u otro perfil. Mover incluye cambiar el orden, arrastrando o con **Mover hacia arriba**/**Mover hacia abajo**, **Mover a la sección** y **Restablecer orden**. En los campos de texto, Ctrl+Z sigue deshaciendo lo escrito. Está desactivada de forma predeterminada, en Configuración, dentro de Interfaz y atajos.
- ✨ **Preparar archivos multimedia**: Ahora se puede preparar un archivo multimedia en la ventana principal de M³ antes de que nadie lo vea. **Preparar**, en el menú de cada video, archivo de audio e imagen, y la duración en la miniatura de un video o archivo de audio lo abren en una vista propia, marcada como fuera del aire con un marco verde discontinuo, desde la que nada llega a la ventana de archivos multimedia. Sustituye a la ventana para establecer horas personalizadas de inicio y finalización. Allí un video se reproduce sin sonido, con una barra de tiempo y botones (o las teclas ← y →) para retroceder o avanzar un fotograma cada vez. Su inicio y su fin se establecen arrastrando los controles de una barra verde (la imagen los sigue), con **Empezar aquí** y **Terminar aquí**, o escribiendo tiempos exactos, y la vista muestra cuánto tiempo se reproduce en pantalla. Allí se puede ampliar y mover una imagen, más grande que en su miniatura, que se actualiza también, con las flechas y el arrastre con Mayús de las nuevas opciones de Zoom/Desplazar cuando están activadas. Los cambios se aplican de inmediato, y **Deshacer cambios** restaura lo que tenía el archivo cuando se abrió la vista. **Mostrar en pantalla** muestra luego el archivo, igual que su botón de reproducir.

## v26.12.0

### ✨ Nuevas funciones

- ✨ **Vista remota**: El control remoto del cronómetro ahora es la vista remota, con su propia sección en Configuración. Además del cronómetro, puede mostrar la cuenta regresiva para la reunión (según el horario de las reuniones), los nombres de los participantes de Zoom que levantaron la mano y, en beta, las imágenes y los videos que muestra la ventana de archivos multimedia (el dispositivo los reproduce por sí mismo, sin sonido y al mismo ritmo que M³, con el tiempo restante de los videos), cada uno con su propio interruptor. Mantiene encendida la pantalla del dispositivo, a menos que se desactive **Mantener la pantalla encendida** en M³, y tiene fondo negro, sean cuales sean los colores de la ventana del cronómetro. Ahora una tableta o un teléfono tiene que estar vinculado antes de poder ver nada: escanea el código QR que muestra M³, o abre la dirección y escribe el código de 6 dígitos, que cambia cada minuto y solo funciona mientras M³ lo muestra. Los dispositivos vinculados se recuerdan y se les puede cambiar el nombre u olvidarlos, y un nuevo botón de la vista remota en la isla de acciones indica si hay alguno conectado y abre su ventana emergente, con el código QR, el código y los dispositivos vinculados. Los días de reunión, M³ abre esa ventana por sí solo después de los pasos de Zoom y la revisión de las canciones, hasta que se conecta un dispositivo vinculado. Los perfiles que usaban el control remoto del cronómetro lo mantienen activado, en el mismo puerto; su tableta se vincula una sola vez.

## v26.11.6

### ✨ Nuevas funciones

- ✨ **Zoom en el televisor**: Antes de cada reunión, M³ ahora pregunta si alguien presentará alguna de las partes del día desde Zoom (en la reunión del fin de semana, si el discursante participará por Zoom). Si es así, te ayuda a preparar la ventana de Zoom en el televisor, para que todos en el salón vean a quien participe por Zoom cuando le toque su parte: oculta un momento la ventana de archivos multimedia para que compruebes que la ventana de Zoom está en el televisor y ocupa toda la pantalla, te dice cómo ponerla en pantalla completa si no la ocupa, vuelve a mostrar la ventana de archivos multimedia encima de la ventana de Zoom, te señala los botones que ocultan y muestran la ventana de archivos multimedia cuando llega el momento de mostrar la ventana de Zoom y, por último, te avisa cuando todo está listo. Con el Administrador de reuniones de Zoom activado, M³ también mueve la segunda ventana de Zoom al televisor y la pone en pantalla completa por sí mismo. Para que M³ deje de hacer la pregunta, elige **No volver a preguntar** o desactiva **Ayudar a configurar Zoom para los participantes remotos** en Configuración, en Reuniones de congregación.
- ✨ **Revisión de las canciones antes de la reunión**: Los días de reunión, M³ ahora revisa las canciones del día cuando ya tiene sus archivos multimedia, y de nuevo cada vez que cambian, hasta que empieza la reunión. Si una canción está más de una vez en la reunión, si la reunión del fin de semana todavía no tiene una canción para el discurso público o si, durante la visita del superintendente de circuito, todavía no se ha añadido la canción después de su discurso, lo indica en una pantalla que ocupa toda la ventana. Desde ahí, **Muéstramelo** te lleva a la canción, **Es intencional** y **No hay discurso público esta semana** hacen que no vuelva a preguntar por eso ese día, y **Añadir la canción** abre el selector de canciones para esa parte de la reunión. La pantalla sigue abierta hasta que respondas, aunque empiece la reunión. Después de **Más tarde**, vuelve a preguntar una vez más 5 minutos antes de la reunión si algo sigue sin corregirse. Al añadir una canción que ya está en la reunión, ahora pregunta primero, y el aviso de canciones que aparecen más de una vez ahora también se muestra en la reunión de entre semana.
- ✨ **Cronómetro de los consejos**: Una nueva opción, **Cronometrar los consejos por separado**, cronometra como una parte independiente el minuto de consejos que sigue a la Lectura de la Biblia y a cada parte de Seamos mejores maestros, y lo muestra debajo de la parte a la que sigue. **Siguiente parte** pasa de la asignación del estudiante a los consejos y luego a la siguiente parte, para que el presidente vea cuánto le queda del minuto, mientras que el tiempo del estudiante se sigue registrando para el informe de tiempos, donde los consejos tienen su propia línea. El programa de la reunión, las horas de inicio programadas y el indicador de adelanto o retraso no cambian. Está desactivada de forma predeterminada, en Configuración, dentro de Cronómetro de la reunión.

## v26.11.5

### ✨ Nuevas funciones

- ✨ **Visita del superintendente de circuito y semana de la Conmemoración**: Durante la visita del superintendente de circuito y la semana de la Conmemoración, una etiqueta junto a la fecha, en la parte superior de la ventana, lo indica. Pasa el cursor sobre ella para ver lo que cambia el día seleccionado, como el traslado de la reunión de entre semana al martes, los archivos multimedia que M³ oculta entonces o la reunión que la Conmemoración reemplaza. El día habitual de la reunión de entre semana durante la visita, o el día de la reunión que la Conmemoración reemplaza, la página vacía ahora explica por qué no hay reunión, con un botón que lleva al martes o a la Conmemoración. En el calendario, los días de reunión de esa semana toman el color de la semana, y su nombre aparece debajo de sus fechas.
- ✨ **Linux en ARM**: M³ ahora también está disponible para computadoras con Linux y un procesador ARM de 64 bits (arm64), como una Raspberry Pi 4 o 5 con su sistema de 64 bits, o una laptop con procesador Snapdragon que use Linux: como AppImage, que se actualiza sola como la de x86_64, y en la Snap Store. Es nuevo, así que avísanos de cualquier cosa que no funcione en la tuya.

## v26.11.4

### ✨ Nuevas funciones

- ✨ **Mover a otra sección**: El menú de un elemento multimedia ahora tiene un submenú **Mover** con Mover hacia arriba, Mover hacia abajo y las demás secciones del día, para enviar el elemento a otra sección con un solo clic en vez de arrastrarlo hasta allí. Con varios elementos seleccionados, **Mover a la sección** los reúne todos al final de la sección que elijas; no se ofrece una sección en la que ya estén todos.

## v26.11.3

### ✨ Nuevas funciones

- ✨ **Archivos multimedia que tu computadora no puede reproducir**: En algunas computadoras, ciertos videos se reproducen sin imagen o sin sonido: un video HEVC en una tarjeta gráfica que no puede decodificarlo, un video AVI o MPEG-4 antiguo, o una película con sonido AC-3 o DTS. Ahora M³ te avisa en cuanto encuentra uno, en el elemento multimedia y con una notificación, y el panel de antes de la reunión te lo recuerda, para que puedas solucionarlo mucho antes de necesitarlo. Además, ya no sugiere desactivar la aceleración por hardware para este tipo de video, lo que solo empeoraría las cosas. La conversión crea una copia que se reproduce en cualquier computadora y, cuando es posible, usa tu tarjeta gráfica para que M³ y tu reunión sigan funcionando con fluidez. Su progreso se muestra en el elemento multimedia y en la ventana emergente de sincronización de archivos multimedia, donde también puedes cancelarla. Un archivo que importaste se reemplaza por su copia convertida; un archivo de tu carpeta compartida se deja como está, y M³ reproduce una copia convertida que se guarda en esta computadora.

## v26.11.2

### ✨ Nuevas funciones

- ✨ **PIN de configuración**: Ahora la configuración de un perfil se puede proteger con un PIN para que no se cambie nada por accidente. Establece uno en Configuración > Avanzado. También se necesita para eliminar el perfil. Si se olvida, alguien autorizado a cambiar la configuración puede quitarlo siguiendo los pasos de la Guía del usuario.

## v26.11.0

### ✨ Nuevas funciones

- ✨ **Control remoto del cronómetro**: La página del cronómetro para la tableta del atril tiene una vista enfocada opcional, que se activa en Configuración. Muestra el tiempo en un gran anillo de progreso que se vuelve amarillo en el último minuto y luego rojo con la cantidad de tiempo extra (+02:18), y a su lado enumera a los participantes de Zoom que han levantado la mano, en el orden en que lo hicieron: los cuatro primeros por su nombre, con un recuento de los demás. Cada nueva mano hace parpadear "Mano levantada" durante tres segundos, y la lista se actualiza a medida que las manos se levantan y se bajan. La visualización actual sigue siendo la predeterminada.
- ✨ **Administrador de reuniones de Zoom (beta, Windows)**: Ahora se pueden notificar las manos levantadas sin tener ningún control sobre los participantes. Con "Solo dime sobre las manos levantadas" activado (en Ajustes, debajo del asistente de manos levantadas), M³ sigue notando quién levanta la mano, en su notificación y en la pantalla del cronómetro para el presidente, pero no muestra botones para activar el micrófono de un participante o bajarle la mano: de eso se encarga el operador de audio y video en el propio Zoom. Útil donde Zoom no muestra los controles de los participantes que necesita M³, o donde el operador prefiere mantener el control.

## v26.10.2

### ✨ Nuevas funciones

- ✨ **Sugerencias de funciones**: De vez en cuando, M³ sugiere una función que un perfil todavía no usa, en una pequeña ventana de "¿Sabías que...?" que explica para qué sirve. Muestra como máximo una sugerencia cada vez que se abre un perfil, nunca desde 15 minutos antes de una reunión hasta que termina, y recuerda cada respuesta: "Recordármelo más tarde" pasa la sugerencia al final de la cola, "No, gracias" la oculta definitivamente y "Dejar de sugerir funciones" las desactiva todas para el perfil. Un "No" en el asistente de configuración también cuenta, y las respuestas se pueden restablecer en Configuración, dentro de Avanzado.
- ✨ **Administrador de reuniones de Zoom (beta, Windows)**: Ahora M³ puede organizar su propia ventana y la ventana de la reunión de Zoom en tus pantallas. Dos nuevos pasos en el asistente de configuración de Zoom te preguntan dónde quieres la reunión de Zoom. En un mapa de tus pantallas, eliges la pantalla de Zoom (nunca la que ocupa la ventana de archivos multimedia) y si Zoom la tiene para él solo o la comparte con M³. Después, en un dibujo de esa pantalla con su forma real, arrastras un divisor para repartirla entre las dos ventanas; el divisor se ajusta a las proporciones habituales. En cuanto se abre la reunión, M³ abre la lista de participantes de Zoom si se lo pediste, luego coloca las dos ventanas y, a partir de entonces, mantiene Zoom en su sitio: cuando Zoom mueve o cambia el tamaño de su ventana por sí solo (después de compartir pantalla, o al abrirse o cerrarse su lista de participantes), M³ lo vuelve a poner en su sitio, mientras que una ventana que muevas tú mismo se queda donde la pongas hasta la próxima reunión. Cada vez que M³ mueve Zoom por su cuenta, una notificación te lo indica y te permite detenerlo de inmediato, hasta que M³ se reinicie o para siempre. Mientras Zoom comparte la ventana de archivos multimedia, lo que oculta la ventana de la reunión de Zoom, M³ abre la lista de participantes de Zoom en su lugar, para que sigas viendo quién levanta la mano para comentar. Cuando la opción "Meeting window view" de Zoom está en "Dual window" ("Use dual monitors" en versiones anteriores de Zoom), la segunda ventana de Zoom pasa a pantalla completa detrás de la ventana de archivos multimedia, así que basta con ocultar la ventana de archivos multimedia para verla. M³ también puede ajustar las dos ventanas una al lado de la otra con la función de ajuste del propio Windows, para que al arrastrar el borde que las separa se cambie el tamaño de las dos. Un botón "Organizar ventanas" en la ventana emergente de Zoom vuelve a poner todo en su sitio en cualquier momento, y la disposición se puede cambiar más adelante en Configuración, en Administrador de reuniones de Zoom. Se guarda por computadora, ya que depende de sus pantallas.

## v26.10.1

### ✨ Nuevas funciones

- ✨ **Administrador de reuniones de Zoom (beta, Windows)**: Una nueva integración que controla Zoom por ti en cada reunión. Puede iniciar la reunión de Zoom de tu congregación cuando comience la música de fondo antes de la reunión. Cuando la música se detiene justo antes de que empiece la reunión, se conecta al audio de la computadora, activa el micrófono, enciende el video del anfitrión y silencia a todos sin permitirles reactivar su micrófono. Cuando suena música antes o después de una reunión, hace lo contrario: se desconecta del audio de la computadora, apaga el video del anfitrión y permite que todos reactiven el micrófono nuevamente (pidiéndoles que lo hagan). También puede compartir automáticamente la ventana de archivos multimedia en Zoom mientras se muestra contenido, asegurándose de que lo que se comparta sea únicamente la ventana de archivos multimedia y nunca nada más de tu pantalla. Un nuevo botón de Zoom en la isla de acciones muestra si se encontró una ventana de reunión de Zoom y te permite ejecutar estos pasos manualmente. Un asistente de configuración, disponible cuando activas la opción (el asistente inicial de configuración ahora lo ofrece en Windows en lugar de la pantalla compartida por atajo de teclado) y accesible en cualquier momento desde el botón de Zoom o Configuración, comprueba tu Zoom, aprende los nombres de sus botones de micrófono y cámara en tu idioma y prueba cada paso contigo. Cuando M³ se inicia, también comprueba que todo lo que automatiza en Zoom funcione, abriendo la reunión si es necesario los días de reunión durante la hora y cuarto previa a que empiece (solo mirando, sin presionar nada, si ya hay otras personas en la reunión); si algo no funciona, te avisa y pausa sus automatizaciones de Zoom hasta que se reinicie o pase una nueva comprobación, para que nada salga mal durante la reunión. Esta comprobación está activada por defecto y se puede desactivar en Configuración. A medida que se completa con éxito cada uno de estos pasos, los recordatorios correspondientes en las listas de verificación previa y posterior de las acciones rápidas de la reunión se marcan solos, indicando que se hicieron automáticamente en Zoom. Dado que no se puede usar junto con la pantalla compartida por atajo de teclado, Configuración lo indica debajo de la opción que no esté disponible, mencionando cuál debes desactivar. Funciona sin importar en qué idioma esté Zoom y no necesita nada instalado más allá del propio Zoom.

- ✨ **Cronómetro de la reunión**: Ahora también se pueden añadir partes personalizadas los días de reunión para informes del Cuerpo Gobernante, programas especiales o cualquier otra cosa que no esté en el programa habitual. Cada una se cronometra como cualquier otra parte, y su nombre y duración se pueden cambiar desde la ventana emergente del cronómetro o desde la lista de partes.

- ✨ **Cronómetro de la reunión**: Acceso más rápido al cronómetro. Al pasar el ratón sobre el botón del cronómetro en la isla de acciones, ahora se muestra la parte que se está cronometrando con los botones Iniciar, Pausar, Detener y Siguiente parte, sin abrir la ventana emergente (un ajuste activado por defecto). Un nuevo ajuste también mantiene la lista completa de partes y los controles del cronómetro en un panel anclado a la derecha de la ventana principal, siempre a la vista.

- ✨ **Cronómetro de la reunión**: Una nueva vista de cuenta regresiva en forma de "Reloj analógico con arco de tiempo" muestra el tiempo restante de una parte como un sector en la esfera de un reloj analógico, desde el minutero hasta el final previsto; así, con una sola mirada, ves tanto la hora como lo que queda. El tiempo extra se muestra como un sector rojo. También sirve para la cuenta regresiva antes de la reunión y en el modo de cuenta progresiva.

- ✨ **Cronómetro de la reunión**: La cuenta regresiva previa a la reunión ahora lleva la etiqueta "La reunión empieza en" y la pantalla del cronómetro muestra el nombre de la parte cronometrada, para que "4:59" ya no se confunda con la hora del día.

- ✨ **Cronómetro de la reunión**: Los tiempos registrados de cada día se pueden borrar todos juntos, tras una confirmación, desde la ventana emergente del cronómetro o el panel anclado.

- ✨ **Administrador de reuniones de Zoom (beta, Windows)**: Un nuevo ayudante para manos levantadas. Durante la reunión, M³ revisa la lista de participantes de Zoom en busca de manos levantadas. Cuando alguien levanta la mano, una notificación en M³ le permite al operador activar el micrófono de ese participante con un solo clic y, en cuanto termine de hablar, volver a silenciarlo y bajarle la mano con otro clic; el botón de Zoom en la isla de acciones muestra las manos levantadas con los mismos botones. Cada acción va a la fila correspondiente de ese participante en Zoom por su nombre exacto, y M³ no toca a nadie cuando dos participantes comparten el mismo nombre. Si el cronómetro de la reunión está activado, también aparece una mano grande con el nombre del participante en la pantalla del cronómetro para el presidente, y se puede activar manualmente desde la ventana emergente del cronómetro o la de Zoom. M³ aprende cómo marca Zoom las manos levantadas en tu idioma con un solo botón (levanta y baja tu propia mano), opción disponible también en el asistente de configuración.

- ✨ **Cronómetro de la reunión**: Un nuevo control remoto del cronómetro opcional. Al activarse, M³ sirve una copia de solo lectura de la pantalla del cronómetro como página web en la red local, para que una tableta o un teléfono en el atril le muestre al discursante el tiempo restante sin que aparezca en la pantalla de la congregación ni en la transmisión de Zoom. La página sigue el cronómetro en tiempo real (partes, cuenta regresiva previa a la reunión, reloj, colores de tiempo extra, aviso de mano levantada) y todos los controles permanecen en M³. Las direcciones para abrir se muestran en la ventana emergente del cronómetro, con un botón para copiar.

- ✨ **Asistente de configuración**: El asistente de configuración ahora pregunta si guardas archivos para las reuniones en una aplicación de almacenamiento en la nube como Dropbox, OneDrive, iCloud Drive o Google Drive. Si es así, te ayuda a elegir una carpeta compartida allí y muestra cómo funciona: M³ crea una carpeta para cada próxima reunión, nombrada con la fecha de la reunión, y los archivos que pongas en ella se añaden a esa reunión automáticamente, en cada computadora que use la carpeta.

## v26.9.0

### ✨ Nuevas funciones

- ✨ **Acciones rápidas antes/después de la reunión**: Un nuevo panel con botones grandes ayuda durante los preparativos y justo después de cada reunión: cuenta regresiva en vivo, inicio/detención de música de fondo con un toque, inicio/detención de grabación y una lista de tareas por congregación agrupada en categorías y editable desde Configuración. El panel de antes de la reunión se cierra automáticamente cuando empieza la reunión y se completa la lista de tareas (o después de un breve periodo de gracia), y siempre se puede cerrar manualmente.

## v26.8.0

### ✨ Nuevas funciones

- ✨ **Rediseño de toda la aplicación**: Una amplia actualización visual y de interacción en cuadros de diálogo, lista/encabezado de archivos multimedia, Configuración y Asistente de configuración. El Asistente de configuración ahora muestra una pregunta por pantalla con una barra de progreso. Todos los avisos se reemplazaron por un cuadro de diálogo de marca uniforme, y la selección de intervalos de páginas PDF (para importaciones de publicaciones y mediante arrastrar y soltar) ahora usa un selector con cuadrícula de miniaturas en lugar de un aviso de texto libre. Se añadió un nuevo recorrido de Guía de inicio rápido al terminar el Asistente de configuración. También incluye estilos renovados de tarjetas y encabezados con sombras adaptadas al modo oscuro y varias correcciones de contraste en modo oscuro (etiquetas de campos con foco, porcentajes de progreso de descarga).
- ✨ **Página de Configuración**: Se reorganizó en un diseño de dos paneles, con una nueva sección de Preferencias generales para los controles de actualización automática/beta, que se movieron fuera del cuadro de diálogo "Acerca de" (que ahora es solo informativo).
- ✨ **Botón Añadir más archivos multimedia**: Se añadió una opción para elegir exactamente qué secciones de la reunión muestran el botón de acceso rápido "añadir más archivos multimedia", junto con una opción para el modo compacto (solo icono).
- ✨ **Lista de archivos multimedia**: Ahora los elementos muestran esqueletos de carga mientras se añaden en vez de aparecer vacíos; los grupos de archivos multimedia muestran en su insignia la cantidad de elementos ocultos (p. ej., "9 elementos (2 ocultos)"); los elementos secundarios dentro de un grupo se pueden reordenar arrastrando y soltando; y con ventanas muy estrechas los elementos se contraen en fichas compactas con información emergente en vez de saturar la fila.

## v26.7.7

### ✨ Nuevas funciones

- ✨ **Calidad de la vista previa de archivos multimedia**: La vista previa ahora renderiza los fotogramas de video mediante canvas con reducción de escala de alta calidad, corrigiendo vistas previas dentadas o borrosas (sobre todo en contenido con mucho texto, como las canciones). La vista previa también se desactiva automáticamente si tiene que corregir repetidamente el desfase de reproducción en un solo video, con una opción de un clic para volver a activarla.

## v26.7.6

### ✨ Nuevas funciones

- ✨ **Exclusión de videos del EBC**: Se añadió una opción para excluir videos del Estudio bíblico de la congregación de publicaciones específicas (de forma predeterminada, el libro **Seamos valientes al andar con Dios**), con un selector de publicaciones con búsqueda.
- ✨ **Números de página de documentos**: Los listados de importación de Archivos multimedia de publicaciones y JWPUB ahora muestran el número de página de cada documento (o números cuando hay varias páginas) después de su título. Esto puede ayudarte a encontrar rápidamente archivos multimedia específicos cuando sabes el número de página en el que aparecen.

## v26.7.4

### ✨ Nuevas funciones

- ✨ **Recuperación de archivos multimedia faltantes**: Los elementos multimedia cuyo archivo local desapareció (p. ej., eliminado por el borrado automático de caché o quitado manualmente) ahora muestran un botón de reproducción desactivado, la etiqueta "faltante" con el nombre del archivo que hay que buscar y una nueva acción "Localizar archivo" para volver a vincular el elemento con un archivo del disco.
- ✨ **Advertencia de compatibilidad**: Se añadió un aviso que se puede descartar para advertir a los usuarios de combinaciones de sistema operativo/arquitectura que pronto dejarán de ser compatibles (macOS 12 Monterey y Windows de 32 bits), para que actualicen antes de que las futuras actualizaciones de la aplicación requieran sistemas más recientes.

## v26.7.0

### ✨ Nuevas funciones

- ✨ **Reproducción de audio vinculado**: Se añadió compatibilidad para reproducir el audio de un archivo junto con el video de otro archivo. Esto puede ser útil para reproducir presentaciones de video con música de acompañamiento.
- ✨ **Diseños de archivos multimedia supervisados**: Se añadió persistencia para los elementos multimedia supervisados y el orden de las secciones entre carpetas supervisadas. Esto garantiza que la lista de archivos multimedia se muestre de la misma manera incluso cuando la carpeta supervisada se sincroniza entre dispositivos.

## v26.6.1

### ✨ Nuevas funciones

- ✨ **Vista previa de archivos multimedia**: Se añadió una vista previa en vivo superpuesta de los archivos multimedia que se puede activar o desactivar desde la configuración o desde la ventana emergente de pantalla.
- ✨ **Buscar archivos multimedia**: Se añadió un cuadro de búsqueda rápida en la lista de archivos multimedia que te permite encontrar rápidamente archivos por título. Para usarlo, simplemente usa el atajo de teclado estándar para buscar (Ctrl+F o Cmd+F).
- ✨ **Filtrar configuración**: Se añadió un cuadro de filtro a la página de configuración que te permite encontrar opciones por palabra clave o categoría. Para usarlo, simplemente haz clic en el botón Buscar de la esquina superior derecha de la página de configuración o usa el atajo de teclado estándar para buscar (Ctrl+F o Cmd+F).
- ✨ **Advertencia por superposición de música de fondo**: Se añadió una notificación de advertencia cuando se inician archivos multimedia mientras se reproduce música de fondo. Los usuarios pueden elegir detener la música de fondo desde la notificación.

## v26.6.0

### ✨ Nuevas funciones

- ✨ **Cronómetro**: Se añadieron modos de visualización analógica y estado del informe de tiempos.
- ✨ **Perfiles**: Se añadió la importación y exportación de la configuración de perfiles en la configuración avanzada y el Asistente de configuración.
- ✨ **Ventana de archivos multimedia**: Se añadió compatibilidad para ocultar automáticamente la ventana de archivos multimedia después de la reproducción cuando estaba oculta al principio. Esto resulta práctico, por ejemplo, cuando un orador a distancia quiere mostrar imágenes.

## v26.5.0

### ✨ Nuevas funciones

- ✨ **Importación de PDF**: Se añadió un nuevo flujo de importación de PDF al cuadro de diálogo Archivos multimedia de publicaciones, que permite importar automáticamente la versión PDF de una publicación como imágenes individuales cuando se quiera.

## v26.4.8

### ✨ Nuevas funciones

- ✨ **JW Stream**: Se añadió JW Stream a la lista de sitios web que se pueden duplicar.

## v26.4.0

### ✨ Nuevas funciones

- ✨ **Cronómetro de la reunión**: Se añadió una nueva función de cronómetro de la reunión. Es opcional y, si se desea, se puede activar en la configuración avanzada. El cronómetro se puede usar para que el operador de archivos multimedia controle el tiempo empleado en las partes de la reunión o para mostrar el tiempo empleado en la parte actual en una pantalla exclusiva visible solo para el orador.

## v26.3.0

### ✨ Nuevas funciones

- ✨ **Archivos multimedia de la Conmemoración**: ¡La obtención automática de archivos multimedia de la Conmemoración ya salió de la fase beta! La aplicación descargará automáticamente el video de bienvenida y la imagen de la Conmemoración para mostrarlos durante la Conmemoración, cuando estén disponibles en el idioma configurado.
- ✨ **Velocidad de reproducción**: Se añadió control de velocidad de reproducción con indicador visual y restablecimiento manual. Esta función solo se ve si se activa en la configuración avanzada.
- ✨ **Canciones en pinyin**: Se añadió un control para sustituir canciones por versiones en pinyin en reuniones celebradas en chino.

## v26.2.0

### ✨ Nuevas funciones

- ✨ **Comprobación del espacio en disco**: Se añadió una función para supervisar y avisar cuando queda poco espacio en disco.

## v26.1.5

### ✨ Nuevas funciones

- ✨ **Archivos multimedia de la Conmemoración**: Obtiene automáticamente la imagen de la Conmemoración y el video de introducción en los idiomas compatibles cuando se selecciona la fecha de la Conmemoración.

## v26.1.0

### ✨ Nuevas funciones

- ✨ **Sincronización automática del programa de reuniones**: Se añadió la posibilidad de sincronizar automáticamente las fechas y horas de las reuniones con el sitio web oficial. Esta función está activada de forma predeterminada y puede iniciarse manualmente o desactivarse en la configuración avanzada.
- ✨ **Cambios futuros del programa**: La aplicación ahora incluye cambios futuros del programa al crear una congregación mediante la búsqueda del sitio web, si están disponibles.
- ✨ **Caché compartida para instalaciones en todo el equipo**: Las instalaciones para todo el equipo ahora comparten de forma predeterminada una carpeta de datos común, optimizando el uso de almacenamiento y ancho de banda entre varios usuarios de la misma computadora.

## v25.12.2

### ✨ Nuevas funciones

- ✨ **Botones de zoom/desplazamiento**: Se añadió la posibilidad de mantener presionados los botones de zoom y desplazamiento para un ajuste continuo.

## v25.12.0

### ✨ Nuevas funciones

- ✨ **Menú contextual de selección múltiple**: Se añadió compatibilidad con acciones del menú de clic derecho cuando hay varios archivos multimedia seleccionados.
- ✨ **Atajos de teclado**: Se añadió `Ctrl/Cmd+A` para seleccionar todos los archivos multimedia, `H` para ocultar los seleccionados y `Shift+Up/Down` para navegar por la selección con el teclado.
- ✨ **Configuración de videos del Estudio de La Atalaya**: Se añadió una opción para excluir videos adicionales del Estudio de La Atalaya.
- ✨ **Secciones contraíbles**: Se añadió la posibilidad de contraer secciones en días sin reunión para tener una vista más limpia.
- ✨ **Sitio web JW Events**: Se añadió la posibilidad de presentar el sitio web JW Events además del sitio web oficial principal.
- ✨ **Personalización de la importación de listas de reproducción**: Se añadió la posibilidad de personalizar el prefijo que se añade a los archivos multimedia al importar listas de reproducción de JW.
- ✨ **Navegación al duplicar el sitio web**: Se añadió un control para ir automáticamente a la lista de archivos multimedia después de detener la duplicación del sitio web.
- ✨ **Controles de grabación de OBS**: Se añadió la posibilidad de controlar las grabaciones de OBS.
- ✨ **Vista previa del texto del año**: Se añadió la posibilidad de previsualizar el texto del año siguiente a partir de diciembre de cada año.
- ✨ **Notificaciones de actualización**: Se añadieron notificaciones de advertencia si se ejecuta una versión beta o si las actualizaciones están desactivadas, y se mejoró la visualización del progreso de descarga de actualizaciones.
- ✨ **Configuración de aceleración por hardware**: Se añadió una opción para desactivar permanentemente la aceleración por hardware si hace falta.

## v25.11.0

### ✨ Nuevas funciones

- ✨ **Selección de archivos multimedia JWPUB**: Se añadió una forma de seleccionar archivos multimedia individuales de archivos JWPUB.
- ✨ **Enfoque automático de la ventana de archivos multimedia**: Se añadió una opción para enfocar automáticamente la ventana de archivos multimedia después de compartir pantalla en Zoom.
- ✨ **Superposición del cursor para la pantalla de TV**: Se mejoró la superposición del cursor en la ventana del sitio web para que el puntero del mouse se vea mejor en las pantallas de TV.
- ✨ **Grabación de reuniones**: Se añadió una nueva función de grabación de reuniones para controlar una aplicación de grabación externa.
- ✨ **Búsqueda en el sitio**: Se añadió la posibilidad de buscar archivos multimedia o publicaciones en el sitio mediante búsqueda inteligente.
- ✨ **Fácil importación manual de publicaciones**: Se añadió una función para importar fácilmente publicaciones del sitio web oficial, como revistas, libros, programas e invitaciones.
- ✨ **Mejoras para lenguaje de señas**: Se añadió confirmación antes de reproducir archivos completos para lenguajes de señas y compatibilidad para seleccionar varios clips, por ejemplo, cuando se deben leer varios párrafos consecutivamente.
- ✨ **Navegación entre clips**: Se añadió la duración a los elementos de la lista de clips y se mejoró la navegación entre clips.
- 🛠️ **Ventana de archivos multimedia**: Se aseguró que la ventana de archivos multimedia se haga visible al iniciar la reproducción, incluso si antes estaba oculta.

## v25.10.1

### ✨ Nuevas funciones

- ✨ **Asistente de configuración – Paso de Zoom**: Se añadió un paso de integración con Zoom al asistente de configuración para facilitar la configuración inicial.
- ✨ **Mejoras del selector de pantalla**: La ventana emergente de pantalla ahora muestra una representación visual precisa de todas las pantallas, además del tamaño y la ubicación actuales de la ventana principal. Esto facilita elegir la pantalla correcta en la que se debe mostrar la ventana de archivos multimedia.
- ✨ **Preferencia de la ventana de archivos multimedia**: La aplicación ahora recordará la pantalla preferida en la que debe mostrarse la ventana de archivos multimedia, si el usuario la especifica.

## v25.10.0

### ✨ Nuevas funciones

- ✨ **Iniciar la reproducción en pausa**: Se añadió una nueva opción para permitir que la reproducción empiece en pausa, lo que puede ser útil para que los operadores de audio y video preparen su configuración (por ejemplo, iniciar la pantalla compartida de Zoom) antes de que empiecen a reproducirse los archivos multimedia en la ventana.
- ✨ **Notificaciones de actualización**: Ahora se avisará a los usuarios de las actualizaciones mediante un banner dentro de la aplicación, que también permitirá instalarlas de inmediato en vez de esperar al siguiente reinicio de la aplicación.
- ✨ **Eventos personalizados**: Se añadieron eventos opcionales que pueden activar atajos de teclado cuando se detectan determinados eventos. Esto puede ser útil para que los operadores de audio y video ejecuten automáticamente acciones fuera de la aplicación. Por ejemplo, se podrían encender y apagar luces inteligentes antes y después de reproducir archivos multimedia en auditorios donde se usan proyectores; o se podría ejecutar un script después de reproducir la última canción de una reunión para automatizar diversas acciones en una reunión de Zoom.

## v25.9.1

### ✨ Nuevas funciones

- ✨ **Ventana de archivos multimedia siempre encima y comportamiento de pantalla completa**: Se corrigió y mejoró el comportamiento de mantener siempre encima la ventana de archivos multimedia, ajustándolo dinámicamente según el estado de pantalla completa.
- ✨ **Configuración del formato de fecha**: Se añadió una opción para que el usuario configure el formato de visualización de la fecha.
- ✨ **Fundido cruzado de archivos multimedia**: Se implementaron transiciones de fundido cruzado para la ventana de archivos multimedia en lugar de la transición más brusca de fundido a negro que había antes.
- ✨ **Detención automática de música**: Se optimizó el comportamiento de la detención automática de la música de fondo para que sea el mismo tanto si la música se inició automáticamente como si no
- ✨ **Clic en ventanas inactivas de macOS**: Se habilitó el paso de clics del mouse a la ventana principal en macOS, lo que debería facilitar controlar la aplicación incluso cuando no tiene el foco.

## v25.9.0

### ✨ Nuevas funciones

- ✨ **Mejoras de la ventana emergente de descargas**: Se añadió un botón de actualización y agrupación de descargas por fecha en la ventana emergente de descargas.
- ✨ **Memoria del orden de archivos multimedia supervisados**: Se añadió memoria del orden de las secciones para elementos multimedia supervisados.

## v25.8.3

### ✨ Nuevas funciones

- ✨ **Transiciones de fundido de la ventana de archivos multimedia**: Se añadió una nueva opción avanzada para que la ventana de archivos multimedia aparezca y desaparezca gradualmente, ofreciendo transiciones visuales más suaves.
- ✨ **Control de duración de imágenes y seguimiento del progreso**: Se añadieron funciones para controlar la duración de imágenes y seguir el progreso en secciones repetidas.

## v25.8.1

### ✨ Nuevas funciones

- ✨ **Secciones personalizadas de archivos multimedia**: Sistema completo para crear, editar y administrar secciones personalizadas de archivos multimedia con personalización de color y reordenación mediante arrastrar y soltar.
- ✨ **Separadores de archivos multimedia**: Añade separadores con título dentro de las listas de archivos multimedia para organizarlas mejor, con opciones de colocación arriba/abajo.
- ✨ **Modo de repetición de sección**: Activa la reproducción continua dentro de secciones específicas para repetir archivos multimedia sin interrupciones.
- ✨ **Integración con Zoom**: Coordinación automática del inicio y detención de la pantalla compartida con la reproducción de archivos multimedia.

## v25.7.0

### ✨ Nuevas funciones

- ¡No hay funciones nuevas en esta versión!

## 25.6.0

### ✨ Nuevas funciones

- ✨ **Configuración de conexión de uso medido**: Se añadió una nueva opción para reducir el uso de ancho de banda de descarga en conexiones de uso medido.
- ✨ **Mejor manejo de archivos multimedia transmitidos**: Mejor compatibilidad con archivos multimedia transmitidos, reduciendo problemas relacionados con la latencia.

## 25.5.0

### ✨ Nuevas funciones

- 🖼️ **Opción de retraso de OBS para imágenes**: Añadir una opción de OBS Studio para retrasar los cambios de escena al mostrar imágenes y mejorar las transiciones.
- 🔊 **Compatibilidad con el formato de audio `.m4a`**: Añadir compatibilidad con archivos de audio `.m4a` para ampliar los tipos de archivos multimedia admitidos.

## 25.4.0

### ✨ Nuevas funciones

- 🇵🇭 **Nuevo idioma: tagalo**: Se añadió compatibilidad con el tagalo, ampliando las capacidades multilingües de la aplicación.
- 🎞 **Compatibilidad con el formato de video `.m4v`**: Ahora se admite la reproducción de archivos `.m4v` para mejorar la compatibilidad multimedia.

## 25.3.1

### ✨ Nuevas funciones

- 🌏 **Nuevo idioma: coreano**: Añadir compatibilidad con el idioma coreano para que la aplicación sea accesible a más usuarios.

## 25.3.0

### ✨ Nuevas funciones

- 🎵 **Reproducir música de fondo con videos**: Permitir que la música de fondo siga reproduciéndose mientras se muestran videos.
- 🎥 **Señal de cámara para archivos multimedia en lenguaje de señas**: Añadir la posibilidad de mostrar una señal de cámara en la ventana de archivos multimedia específicamente para usuarios de lenguaje de señas.
- 📅 **Fecha y fondo automáticos de la Conmemoración**: Detectar y establecer automáticamente la fecha de la Conmemoración y preparar la imagen de fondo de la Conmemoración.
- 📜 **Mostrar notas de la versión en la aplicación**: Mostrar las notas de la versión directamente en la aplicación para que los usuarios puedan revisar fácilmente los cambios después de una actualización.

## 25.2.1

### ✨ Nuevas funciones

- 🔄 **Permitir intentos de reconexión con OBS**: Introducir la posibilidad de forzar manualmente la reconexión de OBS cuando haga falta.
- 🗑 **Limpieza automática de carpetas de exportación antiguas por fecha**: Quitar automáticamente las carpetas de exportación antiguas por fecha para mantener organizado el almacenamiento.

## 25.2.0

### ✨ Nuevas funciones

- 🌍 **Usar de forma predeterminada la configuración regional del sistema**: Detectar y usar automáticamente la configuración regional del sistema para ofrecer una experiencia más personalizada.
- 🏷 **Compatibilidad con etiquetas para archivos multimedia exportados**: Añadir etiquetas de metadatos a los archivos multimedia exportados para organizarlos mejor.
- 🔄 **Cambio automático de beta a estable**: Permitir el cambio automático de versiones beta a versiones estables cuando sea necesario.
- 🌐 **Obtener los índices de idioma MEPS más recientes**: Obtener los índices de idioma MEPS más recientes directamente del sitio web oficial para mantener actualizada la compatibilidad con idiomas.

## 25.1.0

### ✨ Nuevas funciones

- 📅 **Abrir fechas anteriores**: Permitir abrir fechas anteriores de la semana actual, lo que resulta útil cuando el día de la reunión se mueve a una fecha posterior de la semana.
- 🛑 **Banner de error para OBS Studio**: Añadir un banner de error cuando OBS Studio no esté conectado en un día de reunión, para asegurarse de que los usuarios reciban el aviso.
- 📚 **Agrupar archivos multimedia por publicación**: Agrupar los archivos multimedia de la misma publicación citada para tener un resumen más limpio y organizado.
- 🎵 **Advertencia de canción duplicada**: Mostrar una advertencia si hay canciones más de una vez en la lista de archivos multimedia de las reuniones del fin de semana.
- 🔄 **Planificación de futuros cambios de programa**: Permitir planificar cambios futuros en el programa de reuniones, lo que resulta útil para cambios anuales de programa o para la visita del superintendente de circuito a una congregación vecina.

## 24.11.0

### ✨ Nuevas funciones

- 🖥️ **Presentación del sitio web en macOS**: Ahora se puede presentar el sitio web en macOS 🚀
- ⌨️ **Atajos de teclado de reproducción**: Se añadieron atajos de teclado para detener, pausar y reanudar la reproducción de archivos multimedia 🚀
- 🌐 **Dirección personalizada de descarga de archivos multimedia**: Se añadió compatibilidad para establecer la dirección web desde la que se deben descargar los archivos multimedia 🚀
- 🎬 **Selector instantáneo de escenas de OBS**: Se añadió un selector instantáneo de escenas de OBS Studio y se renovó por completo la función de selección de escenas en la configuración
- 📖 **Más idiomas de documentación**: Se amplió el sitio web de documentación para admitir más idiomas

## 24.10.10

### ✨ Nuevas funciones

- ⌨️ **Atajos para navegar por archivos multimedia**: Se añadieron atajos de teclado para ir al archivo multimedia siguiente/anterior
- 🖱️ **Menú de clic derecho de archivos multimedia**: Se añadió un menú de clic derecho a los archivos multimedia para ocultarlos y cambiarles el nombre
- ✂️ **Importación recortada de listas JWL**: Ahora se respetan los tiempos recortados de los videos en las listas de reproducción JWL importadas

## 24.10.9

### ✨ Nuevas funciones

- 🗑️ **Eliminar archivos multimedia adicionales de un día**: Se añadió una opción para eliminar todos los archivos multimedia adicionales del día seleccionado actualmente
