# Lahenda probleem {#fix-a-problem}

Otsi altpoolt üles see, mida näed. Koosoleku ajal alusta iga probleemi esimesest sammust: see on kõige kiirem.

## Osa meediat on puudu {#media-missing}

1. Klõpsa akna allosas pilve kujutisega nuppu ja siis `app:refresh-all-meeting-media`.
2. Kui sul on see fail olemas, lohista see loendisse või vali elemendi menüüst `app:locate-missing-media`.
3. Kontrolli arvuti internetiühendust.
4. Kontrolli seadetes, kas [`app:lang`](/settings-guide#meeting-language) ja koosolekupäevad on õiged. Kui meediat pole sinu keeles sageli saadaval, vali [`app:langFallback`](/settings-guide#fallback-language).

Hilisemate nädalate meedia ei pruugi veel avaldatud olla. M³ otsib seda uuesti iga kord, kui selle avad.

**Kui mõnda oodatud elementi loendis pole**, võib see olla peidetud: vali `app:extra-media` ja siis `app:show-hidden-media`. Ringkonnaülevaataja külastuse ajal jäetakse mõned elemendid meelega välja. Avaliku kõne meedia [pead lisama ise](/add-media#public-talk).

## Teleris pole midagi või on vale asi {#tv}

1. Klõpsa akna allosas ekraani kujutisega nuppu. Kui näed nuppu `app:show-media-display`, klõpsa seda.
2. **Meedia on valel ekraanil**: vali samas kohas teine ekraan.
3. **Ekraani ei saa valida**: arvuti näeb ainult ühte. Kontrolli kaablit ja seda, kas teler on sisse lülitatud, ning määra siis, et arvuti **laiendaks** töölauda. Windowsis vajuta **Windows+P**.
4. **Teler näitab arvuti töölauda**: meediaaken on peidetud või aknarežiimis. Vali `app:full-screen`.
5. **Teler on must või vilgub**: vali seades [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) teine režiim ja taaskäivita M³.
6. **Teler on must ainult siis, kui esitled Macis veebisaiti**: [anna M³-le uuesti luba](/set-up#mac).

## Saalis pole heli {#hall-sound}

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
2. Käivita installifail. It repairs M³ and keeps your settings.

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
