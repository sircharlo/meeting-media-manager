# Gabay sa mga Setting {#settings-guide}

Ipinapaliwanag ng kumpletong gabay na ito ang lahat ng setting sa M³, na nakaayos ayon sa kategorya. Kapag naunawaan mo ang mga setting na ito, maise-set up mo ang M³ para gumana nang mahusay ayon sa pangangailangan ng kongregasyon mo.

## Pangkalahatan {#application-configuration}

### Wika ng App {#display-language}

<!-- **Setting**: `localAppLang` -->

Piliin ang wika ng interface ng M³. Hiwalay ito sa wikang ginagamit sa pag-download ng media.

**Mga opsiyon**: Lahat ng available na wika ng interface (Ingles, Espanyol, Pranses, at iba pa)

**Default**: Ingles

### Tema {#dark-mode}

<!-- **Setting**: `darkMode` -->

Piliin ang tema ng hitsura ng M³.

**Mga opsiyon**:

- Awtomatikong magpalit ayon sa setting ng system
- Laging gamitin ang madilim na tema
- Laging gamitin ang maliwanag na tema

**Default**: Awtomatiko

### Unang Araw ng Linggo {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Itakda kung anong araw ang ituturing na unang araw ng linggo sa mga field ng petsa sa Mga Setting, gaya ng petsa ng dalaw ng tagapangasiwa ng sirkito. Laging Lunes hanggang Linggo ang mga linggong ipinapakita ng calendar sa itaas ng window, gaya ng mga linggo ng pulong.

**Mga opsiyon**: Linggo hanggang Sabado

**Default**: Lunes

### Format ng Petsa {#date-format}

<!-- **Setting**: `localDateFormat` -->

Ang format na ginagamit sa pagpapakita ng mga petsa sa app.

**Halimbawa**: D MMMM YYYY

**Default**: D MMMM YYYY

### Awtomatikong Pagbukas sa Pag-login {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Awtomatikong buksan ang M³ pagkabukas ng computer.

**Default**: `false`

## Mga Pulong ng Kongregasyon {#congregation-meetings}

### Pangalan ng Kongregasyon {#congregation-name}

<!-- **Setting**: `congregationName` -->

Ang pangalan ng kongregasyon mo. Ginagamit ito para sa pag-oorganisa at pagpapakita.

**Default**: Walang laman (kailangang itakda habang nagse-set up)

### Wika ng Media {#meeting-language}

<!-- **Setting**: `lang` -->

Ang pangunahing wika para sa pag-download ng media. Dapat itong tugma sa wikang ginagamit sa mga pulong ng kongregasyon mo.

**Mga opsiyon**: Lahat ng available na wika sa opisyal na website ng mga Saksi ni Jehova

**Default**: Ingles (E)

### Ikalawang Wika ng Media {#fallback-language}

<!-- **Setting**: `langFallback` -->

Isa pang wika na gagamitin kapag hindi available ang media sa pangunahing wika.

**Mga opsiyon**: Lahat ng available na wika sa opisyal na website ng mga Saksi ni Jehova

**Default**: Wala

### Araw ng Pulong sa Gitnang Sanlinggo {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Ang araw kung kailan ginaganap ang pulong sa gitnang sanlinggo ng kongregasyon mo.

**Mga opsiyon**: Linggo hanggang Sabado

**Default**: Wala (kailangang itakda habang nagse-set up)

### Oras ng Pulong sa Gitnang Sanlinggo {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Ang oras ng pagsisimula ng pulong sa gitnang sanlinggo ng kongregasyon mo.

**Format**: HH:MM (24-hour na format)

**Default**: Wala (kailangang itakda habang nagse-set up)

### Araw ng Pulong sa Dulong Sanlinggo {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Ang araw kung kailan ginaganap ang pulong sa dulong sanlinggo ng kongregasyon mo.

**Mga opsiyon**: Linggo hanggang Sabado

**Default**: Wala (kailangang itakda habang nagse-set up)

### Oras ng Pulong sa Dulong Sanlinggo {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Ang oras ng pagsisimula ng pulong sa dulong sanlinggo ng kongregasyon mo.

**Format**: HH:MM (24-hour na format)

**Default**: Wala (kailangang itakda habang nagse-set up)

### Linggo ng Dalaw ng Tagapangasiwa ng Sirkito {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Ang linggo ng susunod na dalaw ng tagapangasiwa ng sirkito.

**Format**: MM/DD/YYYY

**Default**: Wala

### Petsa ng Memoryal {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Ang petsa ng susunod na Memoryal.

**Format**: MM/DD/YYYY

**Default**: Awtomatikong kinukuha paminsan-minsan

### Mga Pagbabago sa Iskedyul ng Pulong {#meeting-schedule-changes}

Sa mga setting na ito, puwede kang mag-set ng pansamantalang mga pagbabago sa iskedyul ng pulong:

- **Petsa ng pagbabago sa iskedyul**: Kung kailan magiging epektibo ang pagbabago
- **Isang linggo lamang i-apply ang iskedyul**: Kung permanente o pansamantala ang pagbabago
- **Bagong araw ng pulong sa gitnang sanlinggo**: Bagong araw para sa pulong sa gitnang sanlinggo
- **Bagong oras ng pulong sa gitnang sanlinggo**: Bagong oras para sa pulong sa gitnang sanlinggo
- **Bagong araw ng pulong sa dulong sanlinggo**: Bagong araw para sa pulong sa dulong sanlinggo
- **Bagong oras ng pulong sa dulong sanlinggo**: Bagong oras para sa pulong sa dulong sanlinggo

### Awtomatikong Pag-update ng Iskedyul ng Pulong {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Kapag naka-enable, regular na tinitingnan ng M³ sa opisyal na website ng mga Saksi ni Jehova kung may pagbabago sa araw at oras ng pulong, at awtomatiko nitong ina-update ang kasalukuyang profile.

Gumagana lang ito sa mga profile na idinagdag gamit ang paghahanap ng kongregasyon at hindi binago nang manu-mano ang pangalan ng kongregasyon. Kung na-disable ang pag-sync dahil nagbago ang pangalan ng kongregasyon, gamitin ang **I-enable ang pag-sync ng iskedyul** para ma-link uli ang profile.

#### I-enable ang Pag-sync ng Iskedyul {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Ili-link uli nito ang kasalukuyang profile sa paghahanap ng kongregasyon para maituloy ang awtomatikong pag-update ng araw at oras ng pulong. Lumalabas lang ito kapag binago nang manu-mano ang pangalan ng kongregasyon, dahil iyon mismo ang pumuputol sa link.

#### I-refresh ang Iskedyul ng Pulong {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Manu-manong i-sync ang kasalukuyan at susunod na iskedyul ng pulong gamit ang impormasyon mula sa opisyal na website.

### Tumulong sa Pag-set Up ng Zoom Para sa mga Remote Participant {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Ang gumaganap ng bahagi mula sa Zoom ay nakikita sa TV sa pamamagitan ng window ng Zoom, na karaniwang nakatago sa likod ng media display: itago ang media display para maipakita ito. Bago ang bawat pulong, itinatanong ng M³ kung may bahagi sa araw na iyon na gagampanan ng isang nasa Zoom (bago ang pulong sa dulong sanlinggo, kung nasa Zoom ang tagapagsalita). Kung mayroon, tutulungan ka nitong ihanda ang window ng Zoom sa TV: itatago nito sandali ang media display para matiyak mo na nasa TV ang window ng Zoom at pinupuno nito ang buong screen, sasabihin nito kung paano ito gagawing full-screen kung hindi pa (i-double-click ang gitna ng window ng Zoom), ipapakita uli ang media display sa ibabaw ng window ng Zoom, ituturo ang mga button na nagtatago at nagpapakita nito kapag oras nang ipakita ang window ng Zoom, at saka sasabihin sa iyo kapag handa na ang lahat.

Kapag naka-set sa **Dual window** ang **Meeting window view** ng Zoom, ipinapakita ng Zoom ang mga participant sa ikalawang window na puwedeng manatili sa TV. Kapag naka-on ang [Zoom Meeting Manager](#zoom-meeting-manager), ililipat din ng M³ ang window na iyon sa TV at gagawin itong full-screen para sa iyo.

Isang beses itong itinatanong ng M³ sa bawat pulong, mula mahigit isang oras bago ito magsimula hanggang sa magsimula ito, at habang sakop lang ng media display ang isang screen na para rito lang. Para i-off ang tanong, piliin ang **Huwag nang itanong uli**, at saka ang **I-off ito**.

**Default**: `true`

## Media at Playback {#media-retrieval-and-playback}

### Limitadong Data Connection {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

I-enable ito kung limitado ang data connection mo, para mabawasan ang paggamit ng bandwidth.

**Default**: `false`

### Media Display {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

I-enable ang feature na media display. Kailangan ito para makapagpakita ng media sa ikalawang monitor.

**Default**: `false`

#### I-enable ang Preview ng Media {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Magpakita ng live na preview ng media window habang may ipinapakitang larawan o video.

**Default**: `true`

#### Simulan ang Playback nang Naka-pause {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Simulan nang naka-pause ang mga video kapag nagsimula ang playback.

**Default**: `false`

### Background Music {#settings-guide-background-music}

#### I-enable ang Background Music {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

I-enable ang feature na background music.

**Default**: `true`

#### Awtomatikong Pag-play ng Background Music {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Awtomatikong i-play ang background music pagkabukas ng M³, kung angkop.

**Default**: `true`

#### Paghinto ng Music Bago ang Pulong {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Ilang segundo bago ang oras ng pagsisimula ng pulong dapat huminto ang background music.

**Saklaw**: 0-300 segundo

**Default**: 60 segundo

#### Volume ng Music {#music-volume}

<!-- **Setting**: `musicVolume` -->

Lakas ng tunog ng background music (1-100%).

**Default**: 100%

### Mga Opsiyon sa Playback at Pag-download {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### I-enable ang mga Fade Transition ng Media Window {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

I-enable ang mga fade-in/out transition kapag ipinapakita o itinatago ang media window.

**Default**: `true`

#### I-enable ang Kontrol sa Bilis ng Playback {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Payagang i-adjust ang bilis ng playback ng audio at video mula sa context menu ng media item.

**Default**: `false`

#### Itago ang Logo sa Media Window {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Itago ang logo sa media window.

**Default**: `false`

#### Maximum Resolution {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Maximum resolution ng mga dina-download na media file.

**Mga opsiyon**: 240p, 360p, 480p, 720p, 1080p

**Default**: 720p

#### Isama ang Inimprentang Media {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Isama sa mga dina-download na media ang media mula sa mga inimprentang publikasyon.

**Default**: `true`

#### Huwag Isama ang mga Talababa {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Huwag isama sa mga dina-download na media ang mga larawan sa talababa, kung posible.

**Default**: `false`

#### Huwag Isama ang mga Karagdagang Video sa Pag-aaral sa Bantayan {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Huwag isama ang mga karagdagang video na binanggit sa mga parapo ng Pag-aaral sa Bantayan.

**Default**: `false`

#### Huwag Isama ang mga Video sa Pag-aaral ng Kongregasyon sa Bibliya {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Piliin ang mga publikasyon kung saan hindi dapat ipakita sa Pag-aaral ng Kongregasyon sa Bibliya ang mga video na binanggit dito. Hanapin ayon sa pamagat o simbolo ng publikasyon.

**Default**: Lakas-Loob na Lumakad Kasama ng Diyos (`wcg`)

#### Huwag isama ang media mula sa brosyur na Maging Mahusay sa Pagbabasa at Pagtuturo {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Huwag isama sa mga dina-download na media ang media mula sa brosyur na Maging Mahusay sa Pagbabasa at Pagtuturo (th).

**Default**: `true`

### Mga Subtitle {#subtitles}

#### I-enable ang mga Subtitle {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

I-enable ang suporta sa subtitle sa playback ng media.

**Default**: `false`

#### Wika ng mga Subtitle {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Wika ng mga subtitle (puwedeng iba sa wika ng media).

**Mga opsiyon**: Lahat ng available na wika sa opisyal na website ng mga Saksi ni Jehova

**Default**: Wala

### Pamamahala ng Cache {#cache-management}

#### I-cache ang mga Video File ng Songbook {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

I-cache nang maaga ang lahat ng video ng songbook para sa mas mahusay na performance. Tandaan na pinalalaki nito ang cache ng media.

**Default**: `false`

#### Lokasyon ng Cache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Custom na lokasyon kung saan itatabi ang mga naka-cache na media file.

**Default**: Default na lokasyon ng system

#### Awtomatikong I-clear ang Cache {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Awtomatikong i-clear ang mga lumang naka-cache na file para makatipid ng disk space.

**Default**: `true`

### Mga Pamagat ng Awit sa Pinyin {#pinyin-song-titles}

#### Unahin ang mga Awit sa Pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Kapag may nakitang pinyin na bersiyon ng isang awit sa pulong sa folder ng mga awit sa pinyin, iyon ang gagamitin sa halip na ang karaniwang awit.

**Default**: `false`

#### Folder ng mga Awit sa Pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Folder na naglalaman ng mga video ng awit sa pinyin (halimbawa, `sjjm_s-Pi_CHS_066_r720P.mp4`). Kapag may nakitang pinyin na file na tugma sa numero ng awit sa pulong, iyon ang ipe-play sa halip na ang karaniwang awit.

**Default**: Walang laman

### Mag-export ng Media {#settings-guide-media-export}

#### I-enable ang Auto-Export ng Media {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Awtomatikong i-export ang mga media file sa isang itinakdang folder.

**Default**: `false`

#### Folder ng Auto-Export {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Path ng folder kung saan awtomatikong ie-export ang mga media file.

**Default**: Walang laman

#### I-convert sa MP4 ang mga File {#convert-files-to-mp4}

**Setting**: `convertFilesToMp4`

I-convert sa MP4 format ang mga na-export na media file para mas maging compatible.

**Default**: `false`

### Naka-share na Folder (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Nasa kategoryang **Mga Integration** ang mga setting na ito.

Puwedeng magdagdag ang M³ ng media sa mga pulong mo mula sa isang folder na naka-sync gamit ang isang cloud storage app, gaya ng Dropbox, OneDrive, iCloud Drive o Google Drive. Nakakatulong ito kapag may ibang naghahanda ng media para sa kanilang bahagi at sine-share ito sa iyo, o kapag ginagamit ang M³ sa mahigit sa isang computer. Puwede ring gumamit ng folder sa computer na ito o sa network mo.

Gumagawa ang M³ ng folder sa loob ng naka-share na folder para sa bawat darating na pulong, na ang pangalan ay ang petsa ng pulong sa ayos na taon-buwan-araw (halimbawa, `2026-03-25`). Maglagay ng mga larawan, video, audio file, o JW Library playlist sa folder ng isang pulong, at awtomatikong idaragdag ang mga ito sa listahan ng media ng pulong na iyon. Para magdagdag ng mga file para sa ibang araw, gumawa ng folder para dito, na pinangalanan sa ganoon ding paraan. Hindi papansinin ang iba pang laman ng naka-share na folder.

:::tip Tip

Gumawa ng bagong folder na para lang dito, gaya ng "Media ng pulong", at sa cloud storage app mo, i-set ito na laging manatili sa computer na ito (madalas tawaging "available offline"), para handa na ang mga file bago magsimula ang pulong.

:::

#### Magdagdag ng Media Mula sa Naka-share na Folder {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Awtomatikong idagdag sa tamang pulong ang mga file na inilagay sa naka-share na folder.

**Default**: `false`

#### Naka-share na Folder {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Ang folder kung saan kukunin ang media na idaragdag. Iniaalok ng setup wizard na i-set up ito para sa iyo.

**Default**: Walang laman

#### I-delete ang mga Folder ng Nakaraang mga Pulong {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Kapag tapos na ang isang linggo, i-delete ang mga folder na may petsa ng linggong iyon, pati ang mga file sa loob nito, para manatiling maayos ang naka-share na folder. Dahil naka-share ang folder, made-delete din ang mga ito para sa lahat ng iba pang gumagamit nito. I-off ito kung gusto mong itabi ang mga ito.

**Default**: `true`

## Timer ng Pulong {#meeting-timer}

### I-enable ang Timer ng Pulong {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

I-enable ang hiwalay na window ng timer para maorasan ang mga bahagi ng pulong. Beta feature pa ito, at dapat lang itong i-enable kung aprobado ito sa kongregasyon mo.

**Default**: `false`

### Paggana ng Timer Window {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Itakda kung awtomatikong magbubukas ang timer window, kung pataas o pababa ang default na bilang ng mga timer ng mga may bahagi, kung 12-oras o 24-oras ang orasan, at kung ipapakita ang kasalukuyang oras ng timer sa button ng timer sa action island.

### Mabilisang Access sa Timer {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Piliin kung paano maaabot ang timer mula sa pangunahing window:

- **Mabilisang kontrol kapag itinapat ang mouse sa button ng timer**: kapag itinapat ang mouse sa button ng timer sa action island, makikita ang bahaging inoorasan, kasama ang mga button na Simulan, I-pause, Ihinto, at Susunod na bahagi, nang hindi binubuksan ang buong popup ng timer. Naka-on bilang default.
- **Magpakita ng panel ng timer sa pangunahing window**: nananatili ang buong listahan ng mga bahagi ng pulong at ang mga kontrol ng timer sa isang panel na nakakabit sa kanang bahagi ng pangunahing window, na laging nakikita. Available pa rin sa action island ang buong popup para sa mga setting ng window at display.

### Orasan nang Hiwalay ang Payo {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Orasan bilang hiwalay na bahagi ang isang minutong payo pagkatapos ng Pagbabasa ng Bibliya at ng bawat bahagi sa Maging Mahusay sa Ministeryo. Nakalista ito sa ilalim ng bahaging sinusundan nito, at mula sa bahagi ng estudyante, lilipat ang **Susunod na bahagi** sa payo, at saka sa susunod na bahagi. Sa ganitong paraan, makikita ng chairman kung gaano pa katagal ang natitira sa isang minuto, habang naitatala pa rin ang sariling oras ng estudyante para sa ulat sa oras ng pulong, kung saan may sariling linya ang payo.

Laging isang minuto ang payo. Hindi nagbabago ang iskedyul ng pulong, ang mga nakaplanong oras ng pagsisimula, at ang indicator kung maaga o atrasado ang pulong; pareho lang ang mga ito gaya ng kapag naka-off ang setting na ito.

**Default**: `false`

### Timer Remote {#timer-remote}

<!-- **Settings**: `timerRemoteEnable`, `timerRemoteFocusLayout`, `timerRemotePort` -->

Kapag naka-on, magpapakita ang M³ ng read-only na kopya ng timer display bilang web page sa local network mo, para sa tablet o phone sa lectern: makikita ng tagapagsalita ang natitirang oras nang hindi ito lumalabas sa screen para sa kongregasyon o sa pagse-share sa Zoom. Sumusunod ang page sa timer nang real time, kasama ang countdown bago ang pulong, ang orasan, ang mga kulay kapag lumampas sa oras, at ang alerto ng nakataas na kamay, at nasa M³ pa rin ang lahat ng kontrol.

Kapag naka-on ang **Focus layout para sa timer remote**, ipinapakita naman ng page ang oras sa isang malaking progress ring: teal habang may sobra pang oras, dilaw sa huling minuto, at pagkatapos ay pula, kasama kung gaano na katagal ang lampas (`+02:18`). Nakalista sa tabi nito ang mga participant sa Zoom na nakataas ang kamay, ayon sa pagkakasunod-sunod ng pagtataas nila; nakapangalan ang unang apat at bilang na lang ang iba, at bawat bagong nagtaas ng kamay ay nagpapakislap ng banner na "Nakataas ang kamay" nang ilang segundo habang nananatiling nakalista ang mga kamay. Ang malaking oras lang pa rin ang default na display.

Habang nakabukas ang page, pinananatili nitong gising ang screen ng device, para hindi mag-lock o dumilim ang tablet sa lectern sa gitna ng isang bahagi. Kung hindi iyon pinapayagan ng browser sa plain-HTTP na address ng page, magpe-play na lang ito ng video na walang tunog para manatiling naka-on ang screen.

Nakalista sa popup ng timer ang mga address na bubuksan sa device, na may button para kopyahin ang mga ito. Palitan lang ang port kung may ibang program na gumagamit na nito. Tandaan na puwedeng buksan ng sinumang nasa parehong network ang page habang naka-on ito; timer lang ang ipinapakita nito.

Nakalista rin ang mga address sa Mga Setting, sa ilalim ng port ng timer remote. Kung nagbubukas ang page sa computer na ito pero hindi sa tablet, malamang na hinaharangan ito ng Windows Firewall. Minsan lang nagtatanong ang Windows kung puwedeng tumanggap ng mga koneksiyon ang M³, at kung isinara ang tanong na iyon, o kung pinayagan lang ang M³ sa mga private network habang public ang network ng computer, patuloy nitong haharangan ang page nang hindi na nagtatanong uli. Sa Windows, nagbababala ang M³ tungkol dito sa ilalim ng mga address, at pinapadaan ng **Payagan sa Windows Firewall** ang page pagkatapos humingi ng Windows ng pahintulot ng administrator. Pinapayagan ito ng bersiyon sa Microsoft Store kapag na-install ito.

**Default**: `false`, port `8787`

### Mga Format ng Display ng Timer {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Pumili ng analog o digital na format ng pagpapakita para sa kasalukuyang oras at sa mga countdown timer. Puwedeng unti-unting ilipat ng indicator ng babala sa countdown ang analog na bilog ng countdown sa kulay ng babala sa huling minuto.

Ipinapakita ng countdown format na **Analog na orasan na may arc ng oras** ang natitirang oras ng isang bahagi bilang hiwa sa mukha ng analog na orasan, mula sa minute hand hanggang sa nakaplanong pagtatapos, kaya sa isang tingin lang, makikita na ang kasalukuyang oras at ang natitira. Ipinapakita ang paglampas sa oras bilang ikalawang hiwa na nasa kulay ng paglampas sa oras. Ginagamit din ito sa countdown bago ang pulong, at gumagana ito kapag pataas ang bilang.

### Countdown Bago ang Pulong at Status ng Iskedyul {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Magpakita ng countdown bago ang mga nakaiskedyul na pulong, at kung gusto mo, ipakita kung maaga o atrasado ang pulong sa iskedyul. Sa timer display lang lumalabas ang countdown bago ang pulong, hindi sa pangunahing media display.

### Hitsura ng Timer at Paglampas sa Oras {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

I-customize ang laki at mga kulay ng text ng timer, at itakda ang mga indicator ng paglampas sa oras, gaya ng ibang mga kulay, pagkislap, at pagpapakita lang kung gaano katagal na lumampas sa oras kapag pataas ang bilang.

## Integrations {#integrations}

This category also holds the [shared folder](#settings-guide-folder-monitoring) settings, for adding media from Dropbox, OneDrive, iCloud Drive or Google Drive.

### Zoom Integration {#settings-guide-zoom-integration}

#### Enable Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Enable Zoom meeting integration features.

**Default**: `false`

#### Screen Share Shortcut {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Keyboard shortcut to trigger Zoom screen sharing.

**Default**: Wala

#### Auto-Focus Media Window {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Automatically focus the media window after Zoom screen sharing starts. This is usually not required, but can help on some systems if the media window regularly loses focus after screen sharing starts.

**Default**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

The Zoom Meeting Manager (beta, Windows only) operates the Zoom desktop app for you around each meeting. Its setup assistant, offered when you turn it on, walks you through each automation.

#### While M³ Operates Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom offers no proper automation interface, so M³ drives the Zoom app through its accessibility interface, which works without moving the mouse, even while Zoom hides its toolbar. Zoom still brings its window forward for a moment when M³ presses its buttons, and the mouse only moves as a last resort, should Zoom ignore every other way. Whenever M³ operates Zoom, it covers its own window with a "M³ is operating Zoom" notice naming what is going on, with a **Cancel this automation** button. The same notice shows during the setup assistant's checks and the self-test. A global keyboard shortcut (default `Ctrl+Alt+Escape`), active only while an automation runs, cancels it from anywhere, even while Zoom has the focus. Cancelling stops M³ at once; Zoom may then be left part-way, so check it.

**Default**: `Ctrl+Alt+Escape`

#### Raised-Hand Helper {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

During a meeting, M³ watches Zoom's participants list for raised hands. When someone raises their hand, a notification in M³ lets you **unmute** that participant with one click, and, once they are done speaking, **mute them again and lower their hand** with another. The Zoom button on the action island lists the raised hands with the same buttons. Every action goes to that participant's own row in Zoom, by their exact name; if two participants share a name, M³ touches neither.

If the [meeting timer](#meeting-timer) is enabled, a large hand with the participant's name also appears on the timer display for the chairman, and a **Hand alert** button in the timer and Zoom popups shows it by hand. This part needs the timer display; the notifications and buttons work without it.

Zoom marks raised hands in its own language, so M³ first needs to learn how: with your meeting open in Zoom, click **Learn how Zoom marks raised hands**. M³ raises your own hand, reads how Zoom marks it in the participants list and which menu entry lowers it, then lowers it again. The setup assistant offers this step too.

**Default**: `false`

#### Window Layout {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ can put Zoom's meeting window, and its own main window, where you want them on your screens. The setup assistant asks where in two steps, which the **Choose the layout** button here opens again at any time:

1. On a map of your screens as they are arranged, pick the screen for Zoom's meeting. The screen the media window fills is never offered. If Zoom's screen isn't the one M³ is on, choose whether Zoom has it to itself or shares it with M³ (M³ then moves there too).
2. On a drawing of that screen at its real shape, drag the divider to share it between M³ and Zoom. It clicks onto the usual proportions (a half, a third, a quarter and so on); hold `Alt` to drag it freely. The divider never leaves a window smaller than it can be: Zoom needs more room while its participants list is open. On a portrait screen, the two windows go one above the other.

As soon as the meeting opens, M³ opens Zoom's participants list if you asked it to, then puts both windows in place. From then on, it keeps Zoom where it belongs: when Zoom moves or resizes its window by itself, after screen sharing or as its participants list opens or closes, M³ puts it back. If you move or resize Zoom yourself, M³ leaves it where you put it until the next meeting. Each time M³ moves Zoom by itself, a notification says so, with two buttons should that get in the way: **Leave Zoom alone** stops it until M³ restarts, and **Turn off** turns the window layout off until you turn it back on here. When screens are connected or removed, M³ arranges the windows again; if Zoom's screen is no longer there, Zoom shares M³'s screen and M³ tells you so.

While Zoom shares the media window, it hides its own meeting window, participants list included. With **Show the participants list while sharing** on, M³ then opens Zoom's participants list in a window of its own, in Zoom's place, so you still see who raises a hand to comment. If you close it, it stays closed until the next share; Zoom closes it by itself when sharing stops, and its meeting window comes back in place.

With Zoom's **Meeting window view** set to **Dual window** (**Use dual monitors** in older versions of Zoom), Zoom opens a second window (showing the shared screen or the speaker). M³ puts it full screen on the media window's screen, behind the media window: hide the media window to show it, for example to see the participants.

When **Snap them with Windows** is on, M³ snaps the two windows side by side with Windows' own snapping, as if you had dragged them to the edges of the screen, so dragging the border between them resizes both. To do so, M³ brings each window forward for a moment.

The **Arrange windows** button in the Zoom popup puts everything back in place at any time. The window layout is kept per computer, since it depends on its screens.

**Default**: off

### OBS Studio Integration {#settings-guide-obs-integration}

#### Enable OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Enable OBS Studio integration for automatic scene switching.

**Default**: `false`

:::warning Important Note

**Audio Configuration Required**: The OBS Studio integration only handles screen sharing. Audio from M³ media is **not automatically transmitted** to Zoom participants when using OBS Studio. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Note**: The Zoom integration uses Zoom's native screen sharing which handles audio more seamlessly than OBS Studio integration.

:::

#### OBS Port {#obs-port}

<!-- **Setting**: `obsPort` -->

The port number for connecting to OBS Studio WebSocket.

**Default**: Wala

#### OBS Password {#obs-password}

<!-- **Setting**: `obsPassword` -->

The password for OBS Studio WebSocket connection.

**Default**: Wala

#### OBS Scenes {#obs-scenes}

Configure which OBS scenes to use for different purposes:

- **Camera Scene**: Scene showing the camera/lectern
- **Media Scene**: Scene for displaying media
- **Image Scene**: Scene for displaying images (for example, a PIP scene showing both media and the speaker)

#### OBS Advanced Options {#obs-advanced-options}

- **Do Not Automatically Share Images**: Delay sharing images to OBS until manually triggered
- **Quick Toggle**: Enable quick on/off toggle for OBS integration
- **Switch Scene After Media**: Automatically return to previous scene after media
- **Remember Previous Scene**: Remember and restore the previous scene
- **Hide Icons**: Hide OBS-related icons in the interface
- **Recording Controls**: Show controls that start and stop OBS recording from M³

:::warning Important Note

**Audio Configuration Required**: OBS Studio integration only handles video/scene switching. Audio from M³ media is **not automatically transmitted** to Zoom or OBS. The video stream works like a virtual camera without sound, just like a webcam. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Alternative**: Consider using the Zoom integration instead, as it uses Zoom's native screen sharing which handles audio more seamlessly.

:::

### Custom Events {#custom-events}

#### Enable Custom Events {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Enable custom shortcuts that will be triggered when a specific event is detected (e.g., media is played, paused, or stopped).

**Default**: `false`

#### Custom Event Shortcuts {#custom-event-shortcuts}

##### Play Media Shortcut {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Shortcut that is triggered when media is played.

**Default**: Wala

##### Pause Media Shortcut {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Shortcut that is triggered when media is paused.

**Default**: Wala

##### Stop Media Shortcut {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Shortcut that is triggered when media is stopped.

**Default**: Wala

##### Last Song Shortcut {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Shortcut that is triggered when the last song is played during a meeting.

**Default**: Wala

### Meeting Recordings {#meeting-recordings}

#### Enable External Recording App Integration {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Let M³ control a separate recording application with keyboard shortcuts. This does not record inside M³; it sends the configured shortcuts when you press **Start Recording** or **Stop Recording** in the meeting recordings popup.

This option is hidden when OBS recording controls are enabled. If you use OBS Studio, use the OBS recording controls in the OBS integration instead.

**Default**: `false`

#### Recording Shortcuts and Folder {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configure the keyboard shortcut that starts recording, the optional shortcut that stops recording, and the folder where the external app saves recordings. If no stop shortcut is provided, M³ reuses the start shortcut. When a folder is configured, M³ shows a button to open it.

## Interface & Shortcuts {#interface-shortcuts}

### Keyboard Shortcuts {#settings-guide-keyboard-shortcuts}

#### Enable Keyboard Shortcuts {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Enable customizable keyboard shortcuts for media control.

**Default**: `false`

#### Media Control Shortcuts {#media-control-shortcuts}

Configure shortcuts for media playback:

- **Media Window**: Open/close media window
- **Previous Media**: Go to previous media item
- **Next Media**: Go to next media item
- **Pause/Resume**: Pause or resume media playback
- **Stop Media**: Stop media playback
- **Music Toggle**: Toggle background music

### Add More Media Button {#add-more-media-button}

#### Sections with an Add Media Button {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Choose which meeting sections show their own button for adding your own media, in addition to the "Add media" button in the top toolbar, which always works for every section.

**Default**: Public Talk, Living as Christians, Circuit Overseer's Visit, and Custom sections

#### Compact Add Media Button {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Only show an icon for the "Add more media"/"Add a song" button in section headers. When disabled, the button also shows text alongside the icon when there's enough room.

**Default**: `true`

### Media Drag Handle {#media-drag-handle}

#### Show Drag Handle {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Show a small handle on each media item for dragging it to reorder. Media items can always be reordered by dragging anywhere on them; this only affects whether the handle icon itself is shown.

**Default**: `true`

### Before/After Meeting Quick Actions {#before-after-meeting-quick-actions}

#### Show Meeting Quick Actions {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Show a before-meeting panel and an after-meeting panel with useful controls (background music, recording) and a customizable checklist for each.

**Default**: `true`

The checklist categories and tasks for both the before-meeting and after-meeting panels are managed from this same settings section: add, rename, reorder, or delete categories and tasks as needed for your congregation.

## Advanced {#advanced-settings}

### Profile Settings Transfer {#profile-settings-transfer}

Export the current profile's settings to a JSON file or import a previously exported profile settings file. Kapag nag-import ka, mapapalitan ang mga setting ng kasalukuyang profile.

### Danger Zone {#danger-zone}

:::warning Warning

These settings should only be changed if you understand their implications.

:::

#### Base URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Base domain used to download publications and media.

**Default**: `jw.org`

#### Disable Hardware Acceleration {#disable-hardware-acceleration}

<!-- **Setting**: `disableHardwareAcceleration` -->

Disable hardware acceleration after restarting M³. This may help with graphical glitches or crashes on some systems, but is not otherwise recommended.

**Default**: `false`

#### Suppress Hardware Acceleration Reminder {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Hide the reminder to re-enable hardware acceleration after it has been manually disabled.

**Default**: `false`

#### Disable Media Fetching {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Completely disable automatic media downloads. Use this only for profiles that will be used for special events or other custom setups.

**Default**: `false`

## Tips for Optimal Configuration {#configuration-tips}

### For New Users {#new-users}

1. Start with the setup wizard to configure basic settings
2. Turn on "Enable media playback" to access presentation features
3. Configure your meeting schedule accurately
4. Set up OBS integration if you use hybrid meetings

### For Advanced Users {#advanced-users}

1. Use a shared folder to add media from cloud storage, such as Dropbox or OneDrive
2. Enable media auto-export for backup purposes
3. Configure keyboard shortcuts for efficient operation
4. Configure Zoom integration for automatic screen sharing

### Performance Optimization {#performance-optimization}

1. Cache songbook video files for better performance
2. Use appropriate maximum resolution for your needs
3. Configure cache auto-clear to manage disk space
4. Consider metered connection setting if on limited bandwidth

### Troubleshooting {#settings-guide-troubleshooting}

- If media isn't downloading, check your meeting schedule settings
- If OBS integration isn't working, verify port and password settings
- If performance is slow, try enabling extra cache or reducing resolution
- If you're having language issues, check both interface and media language settings
- If Zoom participants can't hear media audio, configure Zoom's Original Audio settings or use "Share Computer Sound"
- **Tip**: Consider using Zoom integration instead of OBS Studio for simpler audio handling
