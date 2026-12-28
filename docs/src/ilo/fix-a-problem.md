# Solbaren ti problema {#fix-a-problem}

Birokem iti baba ti makitkitam. Bayat ti gimong, mangrugika iti umuna nga addang ti tunggal maysa: isu ti kapartakan.

## Adda kurang a media {#media-missing}

1. I-click-mo ti button nga addaan iti ulep iti baba ti window, sa ti `app:refresh-all-meeting-media`.
2. No adda kenka ti file, i-drag-mo iti listaan, wenno piliem ti `app:locate-missing-media` iti menu ti media.
3. Sukimatem ti koneksion iti Internet ti kompiuter.
4. Kadagiti setting, sukimatem ti [`app:lang`](/settings-guide#meeting-language) ken dagiti aldaw ti gimongmo. No masansan nga awan ti media iti lengguahem, agpilika iti [`app:langFallback`](/settings-guide#fallback-language).

Nalabit saan pay a naipablaak ti media para kadagiti sumaruno a lawas. Sapulen manen ti M³ dayta iti tunggal pannakaluktanna.

**No awan iti listaan ti media a ninamnamam**, nalabit nailemmeng dayta: piliem ti `app:extra-media`, sa ti `app:show-hidden-media`. Bayat ti panagbisita ti manangaywan iti sirkito, inggagara a saan a mairaman ti dadduma a media. Ti media ti palawag publiko ket [sika ti mangnayon](/add-media#public-talk).

## Awan ti agparang iti TV, wenno saan nga umiso ti agparang {#tv}

1. I-click-mo ti button nga addaan iti iskrin iti baba ti window. No makitam ti `app:show-media-display`, i-click-mo dayta.
2. **Agparang ti media iti saan nga umiso nga iskrin**: piliem ti sabali iti isu met laeng a lugar.
3. **Dika makapili iti iskrin**: maymaysa laeng ti makita ti kompiuter. Sukimatem ti cable ken no naka-on ti TV, sa i-set-mo ti kompiuter a **mangpalawa** iti desktop-na. Iti Windows, pindutem ti **Windows+P**.
4. **Ipakpakita ti TV ti desktop ti kompiuter**: nailemmeng ti iskrin ti media, wenno adda iti window. Piliem ti `app:full-screen`.
5. **Nangisit wenno agkirem-kirem ti TV**: agpilika iti sabali a mode iti [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), sa i-restart-mo ti M³.
6. **Nangisit laeng no ipakpakitam ti website, iti Mac**: [ikkam manen ti M³ iti pammalubos](/set-up#mac).

## Awan ti uni iti Kingdom Hall {#hall-sound}

1. Sukimatem ti kapigsa ti uni ti kompiuter ken ti sound desk.
2. Kadagiti setting ti uni ti kompiuter, piliem ti output a mapan iti sound desk. Masansan a masukatan dayta no maikonekta ti TV.
3. I-restart-mo ti M³ kalpasan a sinukatam ti output.

## Saan a makita dagiti adda iti Zoom ti media {#zoom-picture}

- **No Zoom Meeting Manager ti us-usarem**: i-click-mo ti button-na iti baba ti window, sa ti `app:zoom-check-test-again`. Ibaga ti M³ no ania ti problema.
- **No shortcut a pang-share ti us-usarem**: isardengmo ti panangi-share iti Zoom, isardengmo ti media iti M³, sa i-play-mo manen. Masapul nga agpada ti shortcut kadagiti dua, ken masapul a naka-on ti **Global shortcut** iti Zoom. Iti Mac, [masapul met a palubosan ti macOS ti M³ a mangpindut kadagiti key](/zoom-obs#zoom-shortcut).
- **No OBS Studio ti us-usarem**: siguraduem a ti kamera ti Zoom ket ti **OBS Virtual Camera**, ken nairugi dayta iti OBS Studio.

## Saan a mangngeg dagiti adda iti Zoom ti media {#zoom-sound}

1. No ti Zoom ti mangi-share iti media, isardengmo ti panangi-share, irugim manen, ken i-on-mo ti **Share sound**.
2. No ti OBS Studio ti mangipakita iti media, masapul nga aggapu ti uni iti mikropono ti Zoom. [Daytoy ti rason, ken ti aramidem](/zoom-obs#sound).
3. No saan a nasayaat ti pannakangngegda wenno agpugsat-pugsat, piliem ti **Original sound for musicians** kadagiti setting ti Zoom, iti **Audio**.

## Saan a makakonektar ti M³ iti OBS Studio {#obs}

1. Luktam ti OBS Studio. No saan a kumonektar ti M³ iti uneg ti sumagmamano a segundo, i-click-mo ti button ti OBS Studio iti baba ti window ti M³: padasenna manen.
2. Iti OBS Studio, luktam ti **Tools**, sa ti **WebSocket Server Settings**. Masapul a naka-on ti server.
3. Idiligmo ti port ken password-na kadagidiay adda [kadagiti setting ti M³](/settings-guide#settings-guide-obs-integration).
4. No saan a masukatan dagiti scene, piliem manen dagitoy kadagiti setting ti M³. Nalabit nasukatan ti naganda wenno naikkat dagitoy.

## Saan a mai-play ti video wenno audio file {#wont-play}

Ti dadduma a file manipud iti telepono ket addaan iti pormat a saan a mai-play ti amin a kompiuter. Piliem ti `app:convert-media-to-play` iti menu ti media.

No adda ti file iti cloud a folder, nalabit awan pay dayta iti kompiuter. Iti OneDrive, Dropbox, iCloud Drive wenno Google Drive, pagbalinem a magun-od dayta uray offline.

## Saan a maluktan ti M³ kalpasan ti update {#update}

Nalabit nagsardeng ti update iti tengngana, kas pagarigan gapu ta naiddep ti kompiuter. Adda pay laeng dagiti setting-mo.

1. [I-download-mo ti M³](/download) manen.
2. Ipaandarmo ti installer. Tarimaanenna ti M³ ken taginayonenna dagiti setting-mo.

**Dimo umuna nga i-uninstall ti M³**: maikkat dagiti setting-na no aramidem dayta.

No saan a makakonektar iti internet ti kompiuter, kadawyan nga adda pay laeng sadiay ti installer. Iti Windows, pindutem ti **Windows+R**, i-type-mo ti `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, sa ipaandarmo ti installer iti folder a maluktan.

## Bloblokean ti antivirus ti M³ {#antivirus}

No dadduma, ikkaten ti antivirus dagiti file a kasapulan ti M³ a mangkontrol iti Zoom, wenno lapdanna ti update-na. Palubosam ti M³ iti antivirus, sa i-install-mo manen iti rabaw ti bersion nga adda kenka.

## Nabuntog ti M³ {#slow}

1. Iserram dagiti programa a dimo kasapulan, nangruna ti browser.
2. Bay-am a malpas dagiti download sakbay ti gimong: nasapsapa a luktam ti M³.
3. Agpilika iti nababbaba a [`app:maxRes`](/settings-guide#maximum-resolution).
4. Siguraduem a saan a napno ti disk. Kadagiti setting, ti `app:remove-unused-cache` ket mangted iti ad-adu nga espasio.
5. I-off-mo ti [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Nalipatam ti PIN dagiti setting {#pin}

Ti laeng napalubosan a mangbaliw kadagiti setting ti M³ ti rumbeng a mangaramid iti daytoy.

1. Mamitlo nga i-type-mo ti saan nga umiso a PIN, sa piliem ti `app:settings-pin-forgot`. Mangipakita ti M³ iti folder daytoy a kompiuter. Bay-am a nakalukat dayta a window.
2. Mapanka iti dayta a folder ken luktam ti file a `M3 settings PIN reset code.txt`.
3. I-type-mo ti code-na iti M³.

Ikkaten ti M³ ti PIN ken i-delete-na ti file. Mabalinmo ti mangi-set iti baro a PIN iti `app:advanced`.

## Sabali pay a problema {#report}

1. I-click-mo ti logo ti M³ iti ngato a kannigid, sa ti `app:debug-package`. Ibagana kadagiti developer no ania ti ar-aramiden ti M³, nga awan ti aniaman a makailasin kenka wenno iti kongregasionmo. Mabalinmo a kitaen dayta sakbay nga itulodmo. Kalpasanna, ikkannaka ti M³ iti ababa a code.
2. I-click-mo ti `app:debug-package-report-on-github`. Iladawam no ania ti napasamak ken no ania ti ninamnamam.

Mabalinmo met a [basaen dagiti sinaludsod ti dadduma](https://github.com/sircharlo/meeting-media-manager/discussions).
