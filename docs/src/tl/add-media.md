# Magdagdag at maghanda ng media {#add-media}

Kusang hinahanap ng M³ ang media para sa mga regular na pulong. Ganito idagdag ang iba pa, at ihanda ang mga ito bago makita ng sinuman.

## Magdagdag ng media {#add}

Piliin ang araw sa itaas ng window, saka i-click ang `app:extra-media`:

- `app:song`: mula sa songbook.
- `app:video`: mula sa opisyal na website.
- `app:publication-media`: ang mga larawan at video ng isang magasin, brosyur, o aklat.
- `app:study-bible`: ang mga larawan, video, at mapa ng isang kabanata sa Bibliya.
- `app:audio-bible`: mga tekstong binabasa nang malakas.
- `app:pt-media`: ang media ng isang pahayag pangmadla. [Tingnan sa ibaba](#public-talk).

Puwede ka ring mag-drag ng mga file sa listahan mula sa computer mo: mga larawan, video, audio file, PDF file, JWPUB file, at playlist mula sa JW Library.

## Ang pahayag pangmadla {#public-talk}

Hindi malalaman ng M³ kung aling pahayag ang bibigkasin, kaya ikaw ang magdadagdag ng media nito:

1. Alamin ang numero ng outline ng tagapagsalita, at kunin ang S-34 o S-34mp file ng kongregasyon.
2. Piliin ang araw ng pulong sa dulong sanlinggo, saka ang `app:extra-media`, saka ang `app:pt-media`.
3. Sa unang pagkakataon, piliin ang file. Itatabi ito ng M³ para sa susunod na mga pahayag.
4. I-click ang pahayag para idagdag ang media nito.

Kung may dalang sariling mga larawan o video ang tagapagsalita, i-drag ang mga file sa listahan.

## Naka-share na folder {#shared-folder}

Sa tulong ng isang folder sa Dropbox, OneDrive, iCloud Drive, o Google Drive, maihahanda mo ang media sa bahay, o maipapadala sa iyo ng iba ang media nila:

1. Sa mga setting, sa ilalim ng `app:integrations`, i-on ang [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) at pumili ng folder. Pinakamabuti kung bago ito at para dito lang gagamitin.
2. Gumagawa roon ang M³ ng folder para sa bawat darating na pulong, at petsa ng pulong ang pangalan nito, gaya ng `2026-03-25 Miyerkules`.
3. Maglagay ng mga file sa folder ng isang pulong, mula sa anumang computer. Kusang idadagdag ang mga ito sa pulong na iyon.

Kapag nagbago ang petsa ng isang pulong, inililipat ng M³ ang folder nito sa bagong petsa, kasama ang mga file na nandoon.

I-set ang folder na manatili sa computer ng Kingdom Hall, o "available offline", para naroon ang mga file nito kahit walang Internet.

Kapag tapos na ang isang linggo, dine-delete ng M³ ang mga folder ng linggong iyon **para sa lahat ng naka-share dito**. Para manatili ang mga ito, i-off ang [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Ayusin ang listahan {#order}

- **Maglipat ng item**: i-drag ito, o piliin ang `app:more-options`, saka ang `app:move-to-section`.
- **Ibalik ang dating pagkakasunod-sunod**: i-click ang `app:reset-sort-order` sa itaas ng window.
- **Itago ang item na hindi mo gagamitin**: piliin ang `app:hide-from-list` sa menu nito. Para ibalik ito, piliin ang `app:extra-media`, saka ang `app:show-hidden-media`.
- **Alisin ang isang idinagdag mo**: piliin ang `app:delete-media` sa menu nito.
- **Tandaan kung kailan ito ipapakita**: kapag naka-on ang [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes), sumulat ng note na ikaw lang ang nakakakita, gaya ng huling sasabihin ng tagapagsalita bago ang video.
- **Bawiin ang isang pagkakamali**: kapag naka-on ang [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo), pindutin ang **Ctrl+Z**.

<AppPicture name="item-menu" />

Sa araw na walang pulong, puwede mong hatiin ang listahan sa paraang gusto mo gamit ang `app:edit-sections`, halimbawa para sa isang espesyal na programa.

## I-play ang isang bahagi lang ng video {#trim}

1. Piliin ang `app:media-prepare` sa menu ng item, o i-click ang haba nito na nasa thumbnail.
2. Pumunta sa puntong dapat itong magsimula at i-click ang `app:media-prepare-start-here`.
3. Pumunta sa puntong dapat itong matapos at i-click ang `app:media-prepare-end-here`.

Walang ibang nakakakita o nakakarinig sa ginagawa mo roon. Isang frame ang galaw sa bawat pindot ng mga arrow key, o isang segundo kapag may **Shift**. Puwede ka ring mag-type ng eksaktong oras, gaya ng `1:05.5`.

Para i-play uli ang buong video, i-click ang `app:reset` sa view ding iyon.

## Mag-zoom in nang patiuna sa isang larawan {#zoom-in}

Piliin ang `app:media-prepare` sa menu ng larawan. Mag-zoom gamit ang mouse wheel, saka i-drag ang larawan sa bahaging mahalaga. Ganoong-ganoon ito lalabas sa TV.

<AppPicture name="prepare" />

## I-save ang media sa isang folder {#export}

Para magkaroon ng kopya ng media ng bawat pulong, halimbawa sa USB drive, i-on ang [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). Pinananatiling updated ng M³ ang folder, na may isang folder para sa bawat araw.

Kaya rin ng M³ na gawing video ang mga larawan doon, para [ma-play ang lahat mula sa Zoom](/everyone-on-zoom) kapag nasa Zoom ang buong pulong.
