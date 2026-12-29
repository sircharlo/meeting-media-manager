# Zoom ken OBS Studio {#zoom-obs}

Mabalin nga ipakita ti M³ ti media kadagiti tumabtabuno iti Zoom a kagiddan ti pannakaipakitana iti TV. Agdepende ti pamay-an iti us-usaren ti Kingdom Hall-yo.

## Ania kadagitoy ti kasapulam? {#which}

- **Zoom laeng, iti Windows**: usarem ti [Zoom Meeting Manager](#zoom-manager). I-share-na ti ladawan ken uni, ken asikasuenna ti Zoom sakbay, bayat, ken kalpasan ti gimong.
- **Zoom laeng, iti Mac**: usarem ti [Zoom Meeting Manager](#zoom-manager) tapno i-share ti media ken asikasuen ti Zoom sakbay, bayat, ken kalpasan ti gimong, wenno ti [shortcut a pang-share](#zoom-shortcut).
- **Zoom laeng, iti Linux**: usarem ti [shortcut a pang-share](#zoom-shortcut).
- **Ti OBS Studio ti mangitultulod iti video ti Kingdom Hall iti Zoom**: [ikonektam ti M³ iti OBS Studio](#obs). Sukatanna dagiti scene para kenka, ngem saanna nga itulod ti uni.
- **OBS Studio, ngem saan a nasayaat ti panagandar dagiti video wenno awan ti unida iti Zoom**: usarem dagiti dua. [Ipakita ti OBS Studio dagiti ladawan ket i-share ti Zoom dagiti video](#both).

No awan ti tao iti Kingdom Hall, mabalin a dimo kasapulan ti aniaman kadagitoy: kitaem ti [No adda iti Zoom ti amin](/everyone-on-zoom).

## Zoom Meeting Manager {#zoom-manager}

Iti Windows ken macOS, mabalin a ti M³ ti mangpindot kadagiti button ti Zoom para kenka: luktanna ti gimong, i-on-na ti mikropono ken kamera, i-mute-na ti amin no mangrugi ti gimong, palubosanna ida nga ag-unmute kalpasanna, i-share-na ti media, ken ibagana kenka no adda mangitag-ay iti imana. Iti Windows laeng a mabalin nga urnosen dagiti window. Iti umuna a panag-share ti Zoom iti uni iti Mac, mabalin a dawatenna ti administrator password ti Mac, tapno ma-install ti audio device-na. Baro daytoy ken beta pay laeng.

1. Luktam ti gimong ti kongregasionmo iti Zoom, kas host.
2. Kadagiti setting, iti `app:integrations`, i-on-mo ti [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Surotem ti setup assistant. Padasenna ti amin a kaduam, sa saludsodenna no ania ti rumbeng nga aramiden ti M³.

Sakbay ti tunggal gimong, mabalin a sukimaten ti M³ no agan-andar pay laeng ti amin. No adda saan nga agandar, ibagana no ania dayta, ket baybay-anna a sika ti mangkontrol iti Zoom. Bayat a pinpindoten ti M³ dagiti button ti Zoom, dimo kutien ti mouse: sumagmamano laeng a segundo dayta.

No na-update ti Zoom wenno nasukatan ti lengguahena, mabalin a kiddawen ti M³ a surotem manen ti setup assistant.

## Mang-share babaen ti shortcut {#zoom-shortcut}

Iti aniaman nga operating system, mabalin a pinduten ti M³ ti shortcut ti Zoom tapno irugi ken isardeng ti panangi-share:

1. Kadagiti setting ti Zoom, iti **Keyboard shortcuts**, birokem ti mangirugi ken mangisardeng iti panangi-share iti iskrin. I-on-mo ti **Global shortcut** para iti dayta.
2. Kadagiti setting ti M³, iti `app:integrations`, i-on-mo ti [`app:zoomEnable`](/settings-guide#enable-zoom) ken ikabilmo ti isu met laeng a shortcut.
3. Mangi-play-ka iti video. Iti umuna a gundaway, damagen ti Zoom no ania ti i-share: piliem ti iskrin wenno window a mangipakpakita iti media, ken i-on-mo ti **Share sound**.

Iti Mac, masapul met a palubosan ti macOS ti M³ a mangpindut kadagiti key iti dadduma a programa. No awan ti mapasamak iti Zoom, luktam ti **System Settings**, sa ti **Privacy & Security**:

- **macOS 27.3 ken nabarbaro**: luktam ti **System & App Protection Override**, i-click-mo ti **+**, inayonmo ti Meeting Media Manager, i-click-mo ti **Choose Apps**, ken piliem ti Zoom.
- **macOS 27.0 agingga iti 27.2**: luktam ti **Device Control and Data Access** ken i-on-mo ti Meeting Media Manager.
- **macOS 26 ken dadduma a daan**: luktam ti **Accessibility** ken i-on-mo ti Meeting Media Manager.

Kalpasanna, iserram ti M³ ken luktam manen.

Bayat ti gimong, bay-am a ti M³ ti mangisardeng iti panangi-share. No sika a mismo ti mangisardeng iti dayta iti Zoom, saan a maammuan ti M³, ket baliktad iti ninamnamam ti mapasamak iti sumaruno a media.

## OBS Studio {#obs}

1. Iti OBS Studio, luktam ti **Tools**, sa ti **WebSocket Server Settings**. I-on-mo ti server ken kopiaem ti port ken password-na. Awan ti masapul nga i-install: paset dayta ti OBS Studio manipud iti bersion 28.
2. Iti OBS Studio, masapul nga adda uray dua laeng a scene: maysa a mangipakita iti plataporma, ken maysa a mangipakita iti window ti media ti M³.
3. Kadagiti setting ti M³, iti `app:integrations`, i-on-mo ti [`app:obsEnable`](/settings-guide#enable-obs). Ikabilmo ti port ken password.
4. Piliem dagiti scene. Mapan ti M³ iti scene ti media no adda mai-play, sa agsubli iti plataporma.

Tapno umuna a maipakita ti ladawan iti Kingdom Hall, ken maipakita laeng iti Zoom no kayatmon, i-on-mo ti [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Ti uni dagiti video {#sound}

- **No ti Zoom ti mangi-share iti media**, i-share-na met ti uni, basta naka-on ti **Share sound** iti window ti panangi-share ti Zoom.
- **No ti OBS Studio ti mangipakita iti media**, maawat ti Zoom ti ladawan nga awan ti unina, kas iti aniaman a kamera. Masapul nga aglasat ti uni iti mikropono ti Zoom: kadawyan a ti sound desk ti Kingdom Hall ti mangitulod iti dayta.

No saan a nasayaat ti pannakangngeg dagiti adda iti Zoom iti musika, wenno agpugsat-pugsat, ibilbilang ti Zoom dayta kas tagari. Kadagiti setting ti Zoom, iti **Audio**, piliem ti **Original sound for musicians**. Laglagipen ti Zoom daytoy a pinilim.

No mamindua a mangngegda dayta wenno addaan iti allangogan, i-on-mo ti [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), wenno i-mute-mo ti mikropono ti Kingdom Hall iti Zoom bayat dagiti video.

## Usaren dagiti dua {#both}

No nakakonektar ti M³ iti OBS Studio ken naka-set up a mang-share iti Zoom, i-on-mo ti [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Iti kasta, ipakita ti OBS Studio dagiti ladawan, ket i-share ti Zoom dagiti video agraman ti unida.

## No adda paset ti maysa nga adda iti Zoom {#remote-part}

Adda ti window ti Zoom iti TV, iti likudan ti iskrin ti media. No mailemmeng ti iskrin ti media, makita dayta.

1. Sakbay ti gimong, damagen ti M³ no adda agaramid iti paset babaen ti Zoom. Sungbatam ti wen, ken piliem dagiti paset.
2. Ikabil ti M³ a full screen ti window ti Zoom iti TV.
3. No mangrugin ti paset, i-click-mo ti `app:zoom-on-tv-show` iti abay ti paulona iti listaan ti media. Para iti palawag publiko wenno iti Panagadal iti Pagwanawanan, adda ti button iti abay ti paulo ti seksion. Ipakita ti TV ti Zoom, ket ibaga dayta ti orange a bar iti baba ti window ti M³.
4. No nalpasen, i-click-mo ti `app:show-media-display`, iti abay ti paulo wenno iti bar.

No i-play-mo ti ladawan wenno video ti paset, ipakita dayta ti TV, sa agsubli iti Zoom. No i-play-mo ti kanta, wenno ti media ti sabali a paset, nalpasen ti paset babaen ti Zoom.

[Padasem iti browser-mo](/zoom-display-setup-demo) tapno makitam ti panagandarna.

No naka-set up ti Zoom iti M³, adda daytoy a button ti tunggal paset, uray awan ti media, isu a mabalinmo met nga usaren para iti paset a saanmo a pinili. No awan ti agar-aramid iti paset babaen ti Zoom iti kongregasionyo, i-off-mo ti `app:zoomDisplaySetupHelp`: agparang laengen dagiti button kadagiti aldaw a nangpiliam kadagiti paset. Tapno mapilim dagiti paset iti aniaman nga aldaw, piliem ti `app:extra-media`, sa ti `app:zoom-parts`.

No iti maudi a kanito laeng a maammuam nga adda iti Zoom ti ispiker ken awan pay iti TV ti window ti Zoom, piliem ti `app:extra-media`, sa ti `app:zoom-display-setup-run-again`.

Nasaysayaat ti panagandar daytoy no dua ti window ti Zoom. Kadagiti setting ti Zoom, i-set-mo ti **Meeting window view** iti **Dual window**.

## Dagiti nakangato nga ima {#raised-hands}

Babaen ti Zoom Meeting Manager, maibaga ti M³ kenka no siasino ti nangingato iti imana, mabalinmo nga i-unmute isuna babaen ti maysa a click, sa i-mute manen ken ibaba ti imana. I-on-mo ti [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Mabalin met nga agparang dagiti nagan iti [timer ken tablet](/timer) iti plataporma.

Basaen ti M³ dagiti nakangato nga ima iti listaan dagiti participant iti Zoom, isu a pagtalinaedem a nakalukat ti window ti Zoom ken dayta a listaan. Mabalin nga agtalinaed ti window iti likudan ti M³. No i-minimize-mo ti Zoom wenno iserram ti listaan, baybay-an ida ti M³ a kasta ken ibagana kenka a saanna a makita dagiti nakangato nga ima.
