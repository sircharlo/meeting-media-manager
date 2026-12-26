# Tatua tatizo {#fix-a-problem}

Tafuta unachoona hapa chini. Wakati wa mkutano, anza na hatua ya kwanza ya kila tatizo: ndiyo ya haraka zaidi.

## Baadhi ya media inakosekana {#media-missing}

1. Bofya kitufe chenye wingu kilicho chini ya dirisha, kisha `app:refresh-all-meeting-media`.
2. Ikiwa una faili hiyo, iburute hadi kwenye orodha, au chagua `app:locate-missing-media` kwenye menyu ya kipengele.
3. Angalia muunganisho wa intaneti wa kompyuta.
4. Kwenye mipangilio, angalia [`app:lang`](/settings-guide#meeting-language) na siku zako za mikutano. Ikiwa mara nyingi media haipatikani katika lugha yako, chagua [`app:langFallback`](/settings-guide#fallback-language).

Huenda media ya wiki za baadaye bado haijachapishwa. M³ huitafuta tena kila inapofunguliwa.

**Ikiwa kipengele ulichotarajia hakipo kwenye orodha**, huenda kimefichwa: chagua `app:extra-media`, kisha `app:show-hidden-media`. Wakati wa ziara ya mwangalizi wa mzunguko, baadhi ya vipengele huachwa kimakusudi. Media ya hotuba ya watu wote [unapaswa kuiongeza mwenyewe](/add-media#public-talk).

## Hakuna kitu kwenye TV, au kinaonekana kitu kisicho sahihi {#tv}

1. Bofya kitufe chenye skrini kilicho chini ya dirisha. Ukiona `app:show-media-display`, bofya hapo.
2. **Media inaonekana kwenye skrini isiyo sahihi**: chagua ile nyingine mahali hapohapo.
3. **Huwezi kuchagua skrini**: kompyuta inaona moja tu. Angalia kebo na kama TV imewashwa, kisha uweke kompyuta **ipanue** eneo-kazi lake. Kwenye Windows, bonyeza **Windows+P**.
4. **TV inaonyesha eneo-kazi la kompyuta**: skrini ya media imefichwa, au iko katika dirisha. Chagua `app:full-screen`.
5. **TV ni nyeusi au inametameta**: chagua hali nyingine chini ya [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), kisha uanzishe M³ upya.
6. **It's black only when you present the website, on a Mac**: [give M³ its permission again](/set-up#mac).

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
2. Endesha kisakinishi. It repairs M³ and keeps your settings.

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
