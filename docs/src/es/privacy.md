# Política de privacidad {#privacy-policy}

Fecha de entrada en vigor: 26 de diciembre de 2026

Meeting Media Manager (M³) es una aplicación gratuita y de código abierto creada por voluntarios. Esta política explica qué datos maneja M³ y adónde van. Se aplica a todas las versiones de M³: los instaladores y la versión portátil de este sitio web, y las versiones de Microsoft Store y Snap Store.

**En resumen:** M³ no tiene cuentas, ni anuncios, ni rastreadores publicitarios o de marketing. Tu configuración y tus archivos multimedia se quedan en tu computadora. Para encontrar y corregir problemas, M³ envía datos de diagnóstico a sus desarrolladores: informes de errores e información sobre cada sesión y sobre la velocidad a la que funciona M³. M³ hace todo lo posible por excluir de ellos lo que podría identificarte a ti o a tu congregación, y tu dirección IP no se almacena.

## Lo que se queda en tu computadora {#on-your-computer}

M³ guarda lo siguiente en su carpeta de datos, en tu computadora:

- la configuración de cada congregación o grupo, como su nombre, su horario de reuniones, su idioma y sus integraciones;
- los archivos multimedia y las publicaciones que descarga, y los archivos multimedia que añades;
- la contraseña de OBS Studio, si lo usas. M³ la cifra con el almacenamiento de contraseñas de tu sistema operativo cuando está disponible; cuando no lo está, M³ la guarda como texto sin formato y te lo indica;
- la configuración de tu integración con Zoom, si la usas;
- un registro de lo que hizo M³ durante sus últimas 5 sesiones, para los paquetes de diagnóstico (ver más abajo). M³ excluye de este registro los nombres de tus carpetas y archivos, las direcciones web que no usa él mismo, y el nombre de tu computadora y tu nombre de usuario.

Los informes de errores incluyen algunos de estos ajustes (ver más abajo), pero nunca los que podrían identificarte a ti o a tu congregación.

Si muestras la imagen de una cámara en la ventana de archivos multimedia (una opción para las congregaciones de lenguaje de señas), solo se muestra: M³ no la graba, no la guarda ni la envía. La vista previa de la ventana de archivos multimedia que M³ te muestra se captura en tu computadora y tampoco se guarda ni se envía.

Puedes eliminar todo esto en cualquier momento eliminando la carpeta de datos de M³. En Windows, al desinstalar M³, también se elimina. La versión de Snap Store la conserva cuando la desinstalas, a menos que le pidas que no lo haga (`snap remove --purge`).

## Datos de diagnóstico {#error-reports}

M³ envía datos de diagnóstico a [Sentry](https://sentry.io), el servicio que usan sus desarrolladores para encontrar y corregir errores.

**Informes de errores**, cuando algo falla en M³. Un informe puede contener:

- el error y en qué parte del código de M³ se produjo;
- la versión de M³ y la forma en que lo instalaste, tu sistema operativo y su versión, tu idioma y tu zona horaria, e información básica sobre tu hardware, como tu tarjeta gráfica;
- los pasos que llevaron al error, como las páginas abiertas en M³ y los archivos que estaba descargando;
- el estado de M³ en ese momento: su configuración y lo que estaba haciendo, como el archivo multimedia que se estaba reproduciendo o la reunión que estaba preparando;
- cuando una parte de M³ falla, un informe del fallo de esa parte, que puede incluir una porción de su memoria en el momento del fallo.

**Información de la sesión**, cada vez que se ejecuta M³: cuándo se inició y si se cerró con normalidad o falló, junto con la versión de M³ y tu sistema operativo.

**Información de rendimiento**, en cada sesión: cuánto tardan en abrirse las páginas de M³ y cuánto tardan sus solicitudes a los servidores que se indican más abajo, con sus direcciones.

**Paquetes de diagnóstico**, solo cuando envías uno, con el botón **Enviar un paquete de diagnóstico** de la ventana "Acerca de" de M³. Un paquete puede contener información sobre tu sistema, tus pantallas y tu tarjeta gráfica, el registro de las últimas 5 sesiones de M³, su configuración y lo que estaba haciendo; tú eliges cuáles de estas partes enviar, y M³ te muestra exactamente lo que contiene cada una antes de enviarla. Además de lo que se indica más abajo, M³ excluye de un paquete los nombres y textos que escribiste en M³: los nombres de las secciones personalizadas, de los separadores y de los elementos de las listas de tareas, los títulos de los archivos multimedia que añades, tus notas, los nombres de los dispositivos vinculados y los nombres de las escenas de OBS Studio, que se convierten en "scene 1", "scene 2" y así sucesivamente. Cada paquete recibe un código corto, que puedes indicar cuando reportes un problema para que los desarrolladores puedan encontrarlo. Solo los responsables de mantener M³ pueden verlo: nunca se hace público.

### Lo que M³ excluye {#left-out}

Antes de enviar sus datos de diagnóstico, M³ quita lo que podría identificarte a ti o a tu congregación:

- el nombre de la congregación, su ID de reunión de Zoom y los nombres de los participantes de Zoom;
- el PIN de la configuración y la contraseña de OBS Studio;
- los nombres de las carpetas y archivos de tu computadora: solo se conservan la unidad o la carpeta de nivel superior de una carpeta, y el tipo de un archivo;
- las notas que añades a los archivos multimedia;
- la dirección indicada en el ajuste "Dirección del sitio web", cuando no es la predeterminada;
- tu nombre de usuario, en las rutas de carpetas de sus informes.

Hay una excepción. Cuando algo falla con Zoom, un informe también puede indicar lo que Zoom mostraba en pantalla, como sus ventanas y los nombres de sus botones, para que se pueda entender el problema. M³ hace todo lo posible por excluir de esa parte todo lo que podría identificar a alguien: deja fuera lo que Zoom muestra en listas, como los participantes, los mensajes del chat y las ventanas que se ofrecen para compartir, y oculta los números largos, como los ID de reunión, los códigos de acceso y los números de teléfono. Zoom también puede mostrar un nombre en otros lugares, como en un aviso de que alguien levantó la mano, así que M³ no puede garantizar que nunca se incluya ningún nombre en esa parte de un informe.

Los datos no contienen ningún nombre, dirección de correo electrónico ni cuenta, ya que M³ no tiene nada de esto. M³ le pide a Sentry que no registre tu dirección IP, y Sentry está configurado para no almacenarla.

Los responsables de mantener M³ usan estos datos solo para encontrar y corregir problemas. Sentry los almacena en Estados Unidos y los elimina después de un tiempo limitado. La [política de privacidad de Sentry](https://sentry.io/privacy/) explica cómo los trata.

## Servidores a los que se conecta M³ {#connections}

Para hacer su trabajo, M³ se conecta a los servidores que se indican a continuación. Como ocurre con cualquier sitio web que visitas, estos servidores pueden ver la dirección IP de tu computadora.

- **El sitio web oficial de los testigos de Jehová** y sus servidores de descarga, para descargar los archivos multimedia de las reuniones y las publicaciones, así como su información. La política de privacidad propia de ese sitio web se aplica a lo que recibe.
- **GitHub**, donde se publica M³, para buscar y descargar actualizaciones de M³, para mostrar sus novedades y los anuncios de sus desarrolladores, y para encontrar la fecha de la Conmemoración. Las versiones de Microsoft Store y Snap Store, en cambio, reciben sus actualizaciones de su tienda.
- **jsDelivr**, para descargar las fuentes que necesitan algunos idiomas y el componente que usa M³ para leer archivos PDF.
- **Apple, Cloudflare, icanhazip.com y ipify.org**, para comprobar si tu computadora está conectada a internet.
- **Cloudflare, o Apple si no se puede acceder a Cloudflare**, para obtener la hora correcta, por si el reloj de tu computadora está mal. Puedes desactivarlo en la configuración de M³.
- **ip-api.com**, solo cuando falla una descarga, para saber en qué país está tu computadora. Esto ayuda a M³ a distinguir un problema previsible de un error.
- **Sentry**, para enviar los datos de diagnóstico descritos más arriba.

Si los usas, M³ también funciona con los siguientes, en tu computadora o en tu red local:

- **Zoom:** M³ controla la aplicación de Zoom en tu computadora. M³ no envía nada por sí mismo a los servidores de Zoom.
- **OBS Studio:** M³ se conecta a OBS Studio en tu computadora.
- **La vista remota:** M³ ejecuta un pequeño servidor web en tu red local para que una tableta o un teléfono que hayas vinculado pueda mostrar el cronómetro de la reunión, la cuenta regresiva para la reunión, las manos levantadas en Zoom y, si lo activas, la imagen o el video que muestra la ventana de archivos multimedia (solo ese archivo, solo a los dispositivos vinculados y solo mientras se muestra). Los dispositivos vinculados se recuerdan solo en tu computadora.

Cuando muestras el sitio web oficial de los testigos de Jehová en la ventana del sitio web de M³, funciona igual que en un navegador web.

## Tiendas de aplicaciones {#stores}

Si instalas M³ desde Microsoft Store o Snap Store, esa tienda se encarga de la instalación y las actualizaciones de M³, según su propia política de privacidad. M³ en sí funciona de la misma manera en todas las versiones.

## Cambios en esta política {#changes}

Si M³ empieza a manejar los datos de otra forma, esta página se actualizará, con una nueva fecha al principio. Su historial está en [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md).

## Preguntas {#questions}

Si tienes alguna pregunta sobre esta política o sobre tus datos, [abre una incidencia en GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
