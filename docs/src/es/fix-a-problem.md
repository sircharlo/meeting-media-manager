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

## No sound in the hall {#hall-sound}

1. Check the volume of the computer and of the sound desk.
2. In the computer's sound settings, choose the output that goes to the sound desk. Connecting a TV often changes it.
3. Restart M³ after changing the output.

## Those on Zoom can't see the media {#zoom-picture}

- **With the Zoom Meeting Manager**: click its button at the bottom of the window, then `app:zoom-check-test-again`. M³ says what's wrong.
- **With the sharing shortcut**: stop the sharing in Zoom, stop the media in M³, then play it again. The shortcut must be the same in both, and **Global shortcut** must be on in Zoom.
- **With OBS Studio**: check that Zoom's camera is **OBS Virtual Camera**, and that it's started in OBS Studio.

## Those on Zoom can't hear the media {#zoom-sound}

1. If Zoom shares the media, stop sharing, start it again and turn on **Share sound**.
2. If OBS Studio shows the media, the sound has to come from Zoom's microphone. [Here's why, and what to do](/zoom-obs#sound).
3. If they hear it badly or in bits, choose **Original sound for musicians** in Zoom's settings, under **Audio**.

## M³ can't connect to OBS Studio {#obs}

1. Open OBS Studio. If M³ doesn't connect within a few seconds, click the OBS Studio button at the bottom of M³'s window: it tries again.
2. In OBS Studio, open **Tools**, then **WebSocket Server Settings**. The server must be on.
3. Compare its port and password with those [in M³'s settings](/settings-guide#settings-guide-obs-integration).
4. If scenes don't change, choose them again in M³'s settings. They may have been renamed or deleted.

## A video or a sound file won't play {#wont-play}

Some files from phones are in a format that not every computer can play. Choose `app:convert-media-to-play` in the item's menu.

If the file is in a cloud folder, it may not be on the computer yet. In OneDrive, Dropbox, iCloud Drive or Google Drive, make it available offline.

## M³ won't open after an update {#update}

The update probably stopped halfway, for example because the computer was turned off. Your settings are still there.

1. [Download M³](/download) again.
2. Ejecuta el instalador. It repairs M³ and keeps your settings.

**Don't uninstall M³ first**: that deletes its settings.

If the computer can't go online, the installer is usually still on it. On Windows, press **Windows+R**, enter `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, then run the installer in the folder that opens.

## An antivirus blocks M³ {#antivirus}

An antivirus sometimes removes the files M³ needs to control Zoom, or stops its update. Allow M³ in the antivirus, then install it again over the version you have.

## M³ is slow {#slow}

1. Close the programs you don't need, above all the browser.
2. Let the downloads finish before the meeting: open M³ earlier.
3. Choose a lower [`app:maxRes`](/settings-guide#maximum-resolution).
4. Check that the disk isn't full. In the settings, `app:remove-unused-cache` makes some room.
5. Turn off [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## You forgot the PIN of the settings {#pin}

Only someone who's allowed to change M³'s settings should do this.

1. Enter a wrong PIN three times, then choose `app:settings-pin-forgot`. M³ shows a folder of this computer. Leave that window open.
2. Go to that folder and open the file `M3 settings PIN reset code.txt`.
3. Type its code in M³.

M³ removes the PIN and deletes the file. You can set a new PIN under `app:advanced`.

## Something else {#report}

1. Click the M³ logo at the top left, then `app:debug-package`. It tells the developers what M³ was doing, without anything that identifies you or your congregation. You can look at it before you send it. M³ then gives you a short code.
2. Click `app:debug-package-report-on-github`. Describe what happened and what you expected.

You can also [read what others have asked](https://github.com/sircharlo/meeting-media-manager/discussions).
