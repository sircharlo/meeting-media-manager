# Gabay sa mga Setting {#settings-guide}

Ipinapaliwanag ng kumpletong gabay na ito ang lahat ng setting sa M³, na nakaayos ayon sa kategorya. Kapag naunawaan mo ang mga setting na ito, maise-set up mo ang M³ para gumana nang mahusay ayon sa pangangailangan ng kongregasyon mo.

Ang karamihan ng setting ay para sa profile na ginagamit mo. Ang ilang setting na may markang **Lahat ng profile** sa mga setting ng M³ ay pare-pareho sa lahat ng profile: kapag binago mo ang isa sa mga ito, mababago ito sa lahat ng profile.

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

### Lokal na Variant ng Wika {#local-language-variant}

<!-- **Setting**: `langVariant` -->

May ilang video na available din sa regional na variant ng wika ng media, gaya ng Canadian French para sa French. Pinipili ng setting na ito ang variant na iyon, at lumalabas lang ito kapag may variant ang wika ng media.

Kapag available ang isang video sa variant, ginagamit ng M³ ang version na iyon kung kasinghaba ito ng karaniwang version: pareho noon ang film na ito, na may sarili nitong soundtrack. Kung hindi pareho ang haba ng dalawa, baka mas lumang o mas bagong edisyon ng video ang version ng variant, kaya pinapanatili ng M³ ang karaniwang version at minamarkahan ang video sa listahan ng media ng orange na button. I-click ito para ihambing nang side by side ang dalawang version, na may mga larawan mula sa dalawa sa parehong mga sandali, at piliin ang gagamitin. Tinatandaan ng M³ ang pagpiling iyon para sa video.

Kapag parehong film ang lokal na version (o pinili nang manwal), hinahanap muna ito ng M³, pagkatapos ang wika ng media, at pagkatapos ang ikalawang wika ng media. Kung hindi, hinahanap muna ng M³ sa wika ng media, pagkatapos sa variant, at pagkatapos sa ikalawang wika ng media.

**Mga opsiyon**: Awtomatiko, isa sa mga variant ng wika ng media, o Wala. Pinipili ng Awtomatiko ang variant ng rehiyon ng computer, batay sa time zone at regional settings nito. Hindi hinahanap o ipinapadala saanman ang lokasyon ng computer.

**Default**: Awtomatiko para sa mga bagong profile, Wala para sa mga profile na ginawa bago pa umiral ang setting na ito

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

Pagkatapos ng **Oo**, itatanong din ng M³ kung aling mga bahagi ang gagampanan mula sa Zoom, at magdadagdag ito ng hakbang na **Itago ang media display** at **Ipakita ang media display** sa listahan ng media para sa bawat isa sa mga iyon: tingnan ang [Mga Hakbang Para sa Bahagi sa Zoom](/user-guide#zoom-part-steps). Puwede mo ring [subukan ang setup ng Zoom](/zoom-display-setup-demo) sa browser mo.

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

Gumagawa ang M³ ng folder sa loob ng naka-share na folder para sa bawat darating na pulong, na ang pangalan ay ang petsa ng pulong sa ayos na taon-buwan-araw, kasunod ang araw ng linggo (halimbawa, `2026-03-25 Miyerkules`). Maglagay ng mga larawan, video, audio file, o JW Library playlist sa folder ng isang pulong, at awtomatikong idaragdag ang mga ito sa listahan ng media ng pulong na iyon. Para magdagdag ng mga file para sa ibang araw, gumawa ng folder para dito, na pinangalanan sa ganoon ding paraan. Hindi papansinin ang iba pang laman ng naka-share na folder.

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

### Orasan {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Piliin kung paano ipapakita ng orasan ang oras, sa timer window at sa remote view:

- **Ipakita ang AM/PM sa orasan**: ipinapakita ang AM o PM kasama ng oras. I-off ito para mas maikli ang orasan at oras lang ang ipakita. Lumalabas lang ang option na ito kapag 12-oras ang format ng orasan.
- **Ipakita ang segundo sa orasan**: ipinapakita ang mga segundo ng oras, o ang kamay ng segundo sa analog na orasan. Laging ipinapakita ng timer ng mga bahagi at ng mga countdown ang mga segundo nila.

Parehong naka-on ang mga ito bilang default.

Kapag ipinapakita ang mga segundo, ginagawa ng **Ipakita nang mas maliit ang segundo** na mas maliit at mas mapusyaw ang mga ito, nakaangat sa tabi ng mga minuto, para mas kapansin-pansin ang oras at minuto. Naka-off ito bilang default, at hindi nito binabago ang analog na orasan.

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

Ang timer remote ay [remote view](#remote-view) na ngayon, na may sariling seksiyon sa Mga Setting: bukod sa timer, puwede rin itong magpakita ng countdown bago ang pulong at ng mga nakataas na kamay sa Zoom. Ang mga profile na naka-on ang timer remote ay naka-on na ngayon ang remote view, na nagpapakita ng timer, sa parehong port. Minsan lang ipe-pair ang tablet gamit ang isang code (tingnan ang [Pag-pair ng mga Device](#remote-view-pairing)).

### Mga Format ng Display ng Timer {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Pumili ng analog o digital na format ng pagpapakita para sa kasalukuyang oras at sa mga countdown timer. Puwedeng unti-unting ilipat ng indicator ng babala sa countdown ang analog na bilog ng countdown sa kulay ng babala sa huling minuto.

Ipinapakita ng countdown format na **Analog na orasan na may arc ng oras** ang natitirang oras ng isang bahagi bilang hiwa sa mukha ng analog na orasan, mula sa minute hand hanggang sa nakaplanong pagtatapos, kaya sa isang tingin lang, makikita na ang kasalukuyang oras at ang natitira. Ipinapakita ang paglampas sa oras bilang ikalawang hiwa na nasa kulay ng paglampas sa oras. Ginagamit din ito sa countdown bago ang pulong, at gumagana ito kapag pataas ang bilang.

### Countdown Bago ang Pulong at Status ng Iskedyul {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Magpakita ng countdown bago ang mga nakaiskedyul na pulong, at kung gusto mo, ipakita kung maaga o atrasado ang pulong sa iskedyul. Sa timer display lang lumalabas ang countdown bago ang pulong, hindi sa pangunahing media display.

### Paikliin ang Pag-aaral na Nahuling Magsimula {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

Kapag pababa ang bilang, tatakbo lang ang countdown ng Pag-aaral ng Kongregasyon sa Bibliya at ng Pag-aaral sa Bantayan hanggang sa nakaiskedyul na oras ng pagtatapos ng mga ito, para mapaikli ang pag-aaral na nahuling magsimula at matapos pa rin sa oras ang pulong. Halimbawa, kapag nahuli nang 5 minuto ang pagsisimula ng isang pag-aaral, 25 minuto ang makukuha nito sa halip na 30. Buo pa rin ang oras ng pag-aaral na nagsimula sa oras o mas maaga: hindi ito kailanman lalampas sa nakaplanong haba. Laging buo ang oras ng ibang bahagi.

Kapag naka-off ang setting na ito, buo ang oras ng pag-aaral gaano man ito kahuling magsimula, maliban kung babaguhin mo ang oras ng pagtatapos nito sa popup ng timer. Laging ginagamit ang oras ng pagtatapos na binago mo roon, naka-on man o naka-off ang setting na ito.

**Default**: `false`

### Hitsura ng Timer at Paglampas sa Oras {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

I-customize ang laki at mga kulay ng text ng timer, at itakda ang mga indicator ng paglampas sa oras, gaya ng ibang mga kulay, pagkislap, at pagpapakita lang kung gaano katagal na lumampas sa oras kapag pataas ang bilang.

Para sa pinakamalaking mga numero, itakda ang **Laki ng timer** sa **Punuin ang window**. Magiging kasinlaki ng kaya ng timer window ang oras, ang timer ng mga bahagi, at ang countdown, anuman ang laki ng window.

## Remote View {#remote-view}

### Remote View {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Kapag naka-on, magpapakita ang M³ ng read-only na screen sa local network mo para sa tablet o phone sa lectern, para makita ng tagapagsalita ang oras nang hindi ito lumalabas sa screen para sa kongregasyon o sa pagse-share sa Zoom. Nasa M³ pa rin ang lahat ng kontrol, at ang mga [naka-pair na device](#remote-view-pairing) lang ang makakakita nito.

May sariling setting ang bawat bahagi ng ipinapakita nito:

- **Ipakita ang timer ng pulong**: ang bahaging inoorasan, ang natitirang oras, at ang paglampas sa oras, habang may pulong. Iniaalok lang ito kapag naka-on ang timer ng pulong.
- **Ipakita ang countdown bago ang pulong**: bago ang pulong, isang countdown hanggang sa oras ng pagsisimula nito, ayon sa iskedyul ng pulong. Itinatakda ng **Simulan ang countdown ilang minuto bago ang pulong** kung kailan ito lalabas.
- **Ipakita ang mga nakataas na kamay mula sa Zoom**: ang mga participant sa Zoom na nakataas ang kamay, ayon sa pagkakasunod-sunod ng pagtataas nila (Windows). Naka-gray ito hangga't hindi pa naka-on ang [Pagbabantay sa nakataas na kamay](#zoom-meeting-manager-hand-alert) ng Zoom Meeting Manager, at may link ito papunta sa setting na kailangang i-on muna.
- **Laging ipakita ang mga nakataas na kamay bilang listahan**: ipinapakita ang mga nakataas na kamay sa listahang may numero sa tabi ng timer kahit walang **Focus layout** at walang larawan o video, sa halip na ang malaking dilaw na kamay at ang linya ng mga pangalan. Naka-off ito bilang default. Iniaalok lang ito kapag naka-on ang **Ipakita ang mga nakataas na kamay mula sa Zoom** at naka-off ang **Focus layout**, na laging naglilista sa mga ito.
- **Ipakita ang media window** (beta): ang mga larawan at video na ipinapakita ng media window (tingnan ang [Media Window](#remote-view-media)).

Kapag wala nang ibang maipapakita, ipinapakita ng screen ang kasalukuyang oras. Kapag naka-on ang **Panatilihing naka-on ang screen** (naka-on bilang default), pinananatiling gising ng page ang screen ng device habang nakabukas ito, para hindi mag-lock o dumilim ang tablet sa lectern sa gitna ng isang bahagi. Dito ito itinatakda, sa M³, hindi sa device. Kung hindi iyon pinapayagan ng browser sa plain-HTTP na address ng page, magpe-play na lang ito ng video na walang tunog para manatiling naka-on ang screen.

**Default**: `false`; kapag naka-on, ipinapakita ang timer, ang countdown (mula 10 minuto bago ang pulong), at ang mga nakataas na kamay.

### Media Window (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Ipinapakita nito ang larawan o video na ipinapakita ng media window, para makita ng tagapagsalita ang nakikita ng kongregasyon, kasama ang natitirang oras ng video. Para sa isang awit, ipinapakita nito ang pamagat at ang natitirang oras. Lilipat ang timer sa isang card sa tabi nito, na nasa ilalim ang mga nakataas na kamay, at sa phone na hawak nang patayo, nakasalansan ang lahat mula itaas pababa. Kapag wala nang ibang ipinapakita, sakop ng media ang buong screen.

Ang device mismo ang nagpe-play ng file, nang naka-mute, kaya walang dagdag na trabaho ang computer na ito: sumusunod ang larawan sa M³ habang ini-zoom at inililipat ito, at nagsisimula ang video kapag talagang nagpe-play na ito sa media window, at saka sumusunod sa posisyon at bilis sa M³. Sumusunod ang device sa orasan ng M³ at sinusukat nito ang delay ng network, para hindi mahuli ang video nang kasintagal ng pagdating nito roon; ang maliit na pagkakaiba ay hinahabol sa pag-play nang medyo mas mabilis o mas mabagal, at ang pagkakaibang lampas sa kalahating segundo ay sa pamamagitan ng pag-jump. Sinasabihan lang ng M³ ang device kapag may nagbago (play, pause, stop, bilis, pag-jump sa ibang bahagi) at sine-check nito ang posisyon ng video tuwing 5 segundo. Hindi kasama rito ang website na ipinapakita. Ang bawat file ay maaabot lang ng mga naka-pair na device, sa isang address na ginawa para rito na hindi na gagana kapag hindi na ito ipinapakita. Kapag hindi kayang i-play ng device ang format ng isang video, ipinapakita na lang nito ang pamagat at ang natitirang oras.

**Default**: `false`.

### Focus Layout {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Ipinapakita nito ang oras sa isang malaking progress ring sa halip na oras lang: teal habang may sobra pang oras, dilaw sa huling minuto, at pagkatapos ay pula, kasama kung gaano na katagal ang lampas (`+02:18`). Nakalista sa tabi nito ang mga nakataas na kamay, ayon sa pagkakasunod-sunod ng pagtataas; nakapangalan ang unang apat at bilang na lang ang iba, at bawat bagong nagtaas ng kamay ay nagpapakislap ng banner na "Nakataas ang kamay" nang ilang segundo.

**Default**: `true`

### Pag-pair ng mga Device {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Kailangang i-pair nang minsan ang tablet o phone bago nito makita ang remote view; hanggang doon, screen lang na humihingi ng code ang makikita nito. Binubuksan ng button ng remote view sa action island (o ng **Mag-pair ng device** dito) ang popup ng remote view, na may QR code, ang address na bubuksan, at isang 6-digit na code:

- I-scan ang QR code gamit ang camera ng device, at agad itong mape-pair.
- O buksan ang address sa browser ng device at i-type ang code. Nagbabago ang code bawat minuto, at gumagana pa ang nauna nang isa pang minuto.

Gumagana lang ang mga code habang nakabukas ang popup na iyon sa M³. Pagkatapos ng 5 maling code sa loob ng isang minuto, kailangang maghintay ng isang minuto ang device, at babalaan ka ng M³ kung may patuloy na sumusubok. Tinatandaan sa computer na ito ang device na naka-pair na, at kusa itong kokonekta sa susunod. Nakalista sa parehong popup ang mga naka-pair na device at kung alin ang nakakonekta ngayon, at puwede mong palitan ang pangalan ng mga ito o kalimutan ang isa, na agad na magdidiskonekta rito. Kinakalimutan ang device na hindi nakakonekta nang 90 araw.

Kapag naka-on ang **Ipakita ang screen ng pag-pair bago ang bawat pulong**, kusang bubuksan ng M³ ang popup na ito sa mga araw ng pulong, pagkatapos ng mga hakbang sa Zoom at ng pag-check sa mga awit, maliban kung may naka-pair na device na nakakonekta na sa araw na iyon.

Sa iPad o iPhone, may sariling data na hiwalay sa Safari ang remote view na idinagdag sa Home Screen: doon ito i-pair, sa pag-type ng code.

**Default**: `true` (ipakita bago ang bawat pulong)

### Port at Network {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Ang network port kung saan pinapatakbo ang remote view. Palitan lang ito kung may ibang program na gumagamit na nito. Nakalista sa ilalim ng setting na ito ang mga address na bubuksan sa device, na may button para kopyahin ang mga ito, at nauuna ang address na ginagamit ng computer na ito sa network (hindi ang sa isang virtual adapter, gaya ng sa WSL, ng virtual machine, o ng VPN).

Kung nagbubukas ang page sa computer na ito pero hindi sa tablet, malamang na hinaharangan ito ng Windows Firewall. Minsan lang nagtatanong ang Windows kung puwedeng tumanggap ng mga koneksiyon ang M³, at kung isinara ang tanong na iyon, o kung pinayagan lang ang M³ sa mga private network habang public ang network ng computer, patuloy nitong haharangan ang page nang hindi na nagtatanong uli. Sa Windows, nagbababala ang M³ tungkol dito sa ilalim ng mga address, at pinapadaan ng **Payagan sa Windows Firewall** ang page pagkatapos humingi ng Windows ng pahintulot ng administrator. Pinapayagan ito ng bersiyon sa Microsoft Store kapag na-install ito.

**Default**: `8787`

## Mga Integration {#integrations}

Nasa kategoryang ito rin ang mga setting ng [naka-share na folder](#settings-guide-folder-monitoring), para sa pagdaragdag ng media mula sa Dropbox, OneDrive, iCloud Drive o Google Drive.

### Integration sa Zoom {#settings-guide-zoom-integration}

#### I-enable ang Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

I-enable ang mga feature ng integration sa mga meeting sa Zoom.

**Default**: `false`

#### Shortcut sa Pagse-share ng Screen {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Keyboard shortcut para simulan ang pagse-share ng screen sa Zoom.

**Default**: Wala

#### Awtomatikong I-focus ang Media Window {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Awtomatikong i-focus ang media window pagkasimula ng pagse-share ng screen sa Zoom. Karaniwan nang hindi ito kailangan, pero puwede itong makatulong sa ilang system kung madalas mawalan ng focus ang media window pagkasimula ng pagse-share ng screen.

**Default**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

Kinokontrol ng Zoom Meeting Manager (beta, sa Windows lang) ang Zoom desktop app para sa iyo sa bawat pulong. Gagabayan ka sa bawat automation ng setup assistant nito, na iniaalok kapag in-on mo ito.

#### Habang Kinokontrol ng M³ ang Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Walang maayos na automation interface ang Zoom, kaya kinokontrol ng M³ ang Zoom app sa pamamagitan ng accessibility interface nito, na gumagana nang hindi ginagalaw ang mouse, kahit nakatago ang toolbar ng Zoom. Sandali pa ring inilalabas ng Zoom ang window nito sa harap kapag pinipindot ng M³ ang mga button nito, at gagalaw lang ang mouse bilang huling paraan, kung hindi papansinin ng Zoom ang lahat ng iba pang paraan. Tuwing kinokontrol ng M³ ang Zoom, tinatakpan nito ang sarili nitong window ng notice na "Kinokontrol ng M³ ang Zoom" na nagsasabi kung ano ang nangyayari, na may button na **Kanselahin ang automation na ito**. Lumalabas din ang notice na ito habang nagche-check ang setup assistant at habang tumatakbo ang self-test. Kinakansela ito mula saanman ng isang global keyboard shortcut (default na `Ctrl+Alt+Escape`), na gumagana lang habang may tumatakbong automation, kahit nasa Zoom ang focus. Agad na humihinto ang M³ kapag kinansela; puwedeng hindi pa tapos ang ginagawa sa Zoom, kaya i-check ito.

**Default**: `Ctrl+Alt+Escape`

#### Pagbabantay sa Nakataas na Kamay {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Habang may pulong, binabantayan ng M³ bawat segundo ang listahan ng mga participant sa Zoom para makita ang mga nakataas na kamay. Habang nagse-share ka sa Zoom, itinatago ng Zoom ang meeting window nito pati ang listahan: kaya bubuksan ng M³ ang listahan sa sarili nitong window mula sa share toolbar ng Zoom, para patuloy itong mabasa. Kapag may nagtaas ng kamay, may lalabas na notification sa M³ para ma-**unmute** mo ang participant na iyon sa isang click, at kapag tapos na siyang magsalita, para **ma-mute uli siya at maibaba ang kamay niya** sa isa pang click. Nakalista sa button ng Zoom sa action island ang mga nakataas na kamay, kasama ang parehong mga button. Bawat aksiyon ay ginagawa sa sariling row ng participant na iyon sa Zoom, ayon sa eksaktong pangalan niya; kung dalawang participant ang may parehong pangalan, walang gagalawin ang M³ sa kanila.

Kung naka-enable ang [timer ng pulong](#meeting-timer), may lalabas ding malaking kamay at pangalan ng participant sa timer display para sa chairman, at ipinapakita ito nang mano-mano ng button na **Alerto ng nakataas na kamay** sa popup ng timer at ng Zoom. Kailangan ng bahaging ito ang timer display; gumagana ang mga notification at button kahit wala ito.

Minamarkahan ng Zoom ang nakataas na kamay sa sarili nitong wika, kaya kailangan munang alamin ng M³ kung paano: habang nakabukas ang meeting mo sa Zoom, i-click ang **Buksan ang setup assistant**, pagkatapos ay ang **Itaas at ibaba ang kamay ko** sa hakbang nito para sa mga nakataas na kamay. Itataas ng M³ ang sarili mong kamay, babasahin kung paano ito minamarkahan ng Zoom sa listahan ng mga participant at kung aling item sa menu ang nagbababa nito, at saka ito ibababa uli.

**Default**: `false`

#### Layout ng Window {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

Kayang ilagay ng M³ ang meeting window ng Zoom, at ang sarili nitong pangunahing window, kung saan mo gusto sa mga screen mo. Tinatanong ng setup assistant kung saan, sa dalawang hakbang, na mabubuksan uli anumang oras ng button na **Piliin ang layout** dito:

1. Sa mapa ng mga screen mo ayon sa pagkakaayos ng mga ito, piliin ang screen para sa meeting ng Zoom. Hindi kailanman iniaalok ang screen na sakop ng media window. Kung hindi ang screen ng Zoom ang screen na kinaroroonan ng M³, piliin kung solo ng Zoom ang screen o kahati nito ang M³ (lilipat din doon ang M³).
2. Sa drawing ng screen na iyon ayon sa tunay na hugis nito, i-drag ang divider para hatiin ito sa M³ at sa Zoom. Kusa itong kumakapit sa karaniwang mga proporsiyon (kalahati, sangkatlo, sangkapat, at iba pa); pindutin nang matagal ang `Alt` para malaya itong ma-drag. Hindi kailanman pinaliliit ng divider ang isang window nang higit sa kaya nito: kailangan ng Zoom ng mas malaking espasyo habang nakabukas ang listahan ng mga participant nito. Sa screen na naka-portrait, magkasunod nang patayo ang dalawang window: isa sa itaas, isa sa ibaba.

Pagkabukas ng meeting, bubuksan ng M³ ang listahan ng mga participant sa Zoom kung hiniling mo ito, at saka ilalagay sa puwesto ang dalawang window. Mula noon, pinananatili nito ang Zoom sa tamang puwesto: kapag kusang inilipat o binago ng Zoom ang laki ng window nito, pagkatapos mag-share ng screen o habang nagbubukas o nagsasara ang listahan ng mga participant nito, ibinabalik ito ng M³. Kung ikaw mismo ang naglipat o nagbago ng laki ng Zoom, hahayaan ito ng M³ kung saan mo ito inilagay hanggang sa susunod na pulong. Tuwing kusang inililipat ng M³ ang Zoom, may notification na nagsasabi nito, na may dalawang button kung makakaabala iyon: pinahihinto ito ng **Huwag galawin ang Zoom** hanggang mag-restart ang M³, at ino-off ng **I-off** ang layout ng window hanggang i-on mo ito uli dito. Kapag may ikinabit o inalis na screen, aayusin uli ng M³ ang mga window; kung wala na ang screen ng Zoom, makikihati ang Zoom sa screen ng M³ at sasabihin ito sa iyo ng M³.

Habang sine-share ng Zoom ang media window, itinatago nito ang sarili nitong meeting window, kasama ang listahan ng mga participant. Kapag naka-on ang **Ipakita ang listahan ng mga participant habang nagse-share**, bubuksan naman ng M³ ang listahan ng mga participant sa Zoom sa sarili nitong window, sa puwesto ng Zoom, para makita mo pa rin kung sino ang nagtataas ng kamay para magkomento. Kung isasara mo ito, mananatili itong sarado hanggang sa susunod na pag-share; kusa itong isinasara ng Zoom kapag huminto ang pag-share, at babalik sa puwesto ang meeting window nito.

Kapag naka-set sa **Dual window** ang **Meeting window view** ng Zoom (**Use dual monitors** sa mas lumang bersiyon ng Zoom), nagbubukas ang Zoom ng ikalawang window (na nagpapakita ng naka-share na screen o ng nagsasalita). Inilalagay ito ng M³ nang full screen sa screen ng media window, sa likod ng media window: itago ang media window para ipakita ito, halimbawa para makita ang mga participant.

Kapag naka-on ang **I-snap ang mga ito gamit ang Windows**, ini-snap ng M³ ang dalawang window nang magkatabi gamit ang sariling snapping ng Windows, na para bang hinila mo ang mga ito sa mga gilid ng screen, kaya kapag hinila mo ang hangganan sa pagitan nila, sabay na magbabago ang laki ng dalawa. Para magawa ito, sandaling inilalabas ng M³ sa harap ang bawat window.

Ibinabalik ng button na **Ayusin ang mga window** sa popup ng Zoom ang lahat sa puwesto anumang oras. Naka-save ang layout ng window para sa bawat computer, dahil nakadepende ito sa mga screen nito.

**Default**: naka-off

### Integration sa OBS Studio {#settings-guide-obs-integration}

#### I-enable ang OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

I-enable ang integration sa OBS Studio para sa awtomatikong pagpapalit ng scene.

**Default**: `false`

:::warning Mahalagang Paalala

**Kailangang I-configure ang Audio**: Pagse-share ng screen lang ang ginagawa ng integration sa OBS Studio. Ang audio ng media sa M³ ay **hindi awtomatikong naipapadala** sa mga participant sa Zoom kapag OBS Studio ang gamit. Kailangan mong i-configure ang mga setting ng Original Audio sa Zoom o gamitin ang "Share Computer Sound" para matiyak na naririnig ng mga participant sa meeting ang media. Tingnan ang [Gabay sa Paggamit](/user-guide#audio-configuration) para sa detalyadong instruksiyon sa pag-set up ng audio.

**Paalala**: Ginagamit ng integration sa Zoom ang mismong pagse-share ng screen ng Zoom, na mas maayos humawak ng audio kaysa sa integration sa OBS Studio.

:::

#### Port ng OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Ang numero ng port para kumonekta sa WebSocket ng OBS Studio.

**Default**: Wala

#### Password ng OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

Ang password para sa koneksiyon sa WebSocket ng OBS Studio.

**Default**: Wala

#### Mga Scene sa OBS {#obs-scenes}

Itakda kung aling mga scene sa OBS ang gagamitin para sa iba't ibang layunin:

- **Camera scene**: Scene na nagpapakita ng camera/stage
- **Media scene**: Scene para sa pagpapakita ng media
- **Scene para sa mga larawan**: Scene para sa pagpapakita ng mga larawan (halimbawa, isang PIP scene na nagpapakita ng media at ng tagapagsalita nang sabay)

#### Mga Advanced na Opsiyon sa OBS {#obs-advanced-options}

- **Huwag awtomatikong i-share ang mga larawan**: Ipagpaliban ang pagse-share ng mga larawan sa OBS hanggang sa manu-manong i-share ang mga ito
- **Mabilisang toggle**: I-enable ang mabilisang pag-on/off ng integration sa OBS
- **Magpalit ng scene pagkatapos ng media**: Awtomatikong bumalik sa naunang scene pagkatapos ng media
- **Tandaan ang naunang scene**: Tandaan at ibalik ang naunang scene
- **Itago ang mga icon**: Itago ang mga icon na may kinalaman sa OBS sa interface
- **Mga kontrol sa pagre-record**: Ipakita ang mga kontrol para simulan at ihinto ang pagre-record sa OBS mula sa M³

:::warning Mahalagang Paalala

**Kailangang I-configure ang Audio**: Pagpapalit ng video/scene lang ang ginagawa ng integration sa OBS Studio. Ang audio ng media sa M³ ay **hindi awtomatikong naipapadala** sa Zoom o sa OBS. Gumagana ang video stream na gaya ng isang virtual camera na walang tunog, katulad lang ng webcam. Kailangan mong i-configure ang mga setting ng Original Audio sa Zoom o gamitin ang "Share Computer Sound" para matiyak na naririnig ng mga participant sa meeting ang media. Tingnan ang [Gabay sa Paggamit](/user-guide#audio-configuration) para sa detalyadong instruksiyon sa pag-set up ng audio.

**Alternatibo**: Pag-isipang gamitin na lang ang integration sa Zoom, dahil ginagamit nito ang mismong pagse-share ng screen ng Zoom, na mas maayos humawak ng audio.

:::

### Mga Custom Event {#custom-events}

#### I-enable ang mga Custom Event {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

I-enable ang mga custom shortcut na mati-trigger kapag may natukoy na partikular na event (halimbawa, kapag nag-play, nag-pause, o huminto ang media).

**Default**: `false`

#### Mga Shortcut ng Custom Event {#custom-event-shortcuts}

##### Shortcut sa Pag-play ng Media {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Shortcut na mati-trigger kapag nag-play ang media.

**Default**: Wala

##### Shortcut sa Pag-pause ng Media {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Shortcut na mati-trigger kapag na-pause ang media.

**Default**: Wala

##### Shortcut sa Paghinto ng Media {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Shortcut na mati-trigger kapag huminto ang media.

**Default**: Wala

##### Shortcut sa Huling Awit {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Shortcut na mati-trigger kapag nag-play ang huling awit sa isang pulong.

**Default**: Wala

### Mga Rekording ng Pulong {#meeting-recordings}

#### I-enable ang Integration sa Isang External na Recording App {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Hayaang kontrolin ng M³ ang isang hiwalay na app para sa pagre-record gamit ang mga keyboard shortcut. Hindi ito nagre-record sa loob ng M³; ipinapadala nito ang mga naka-configure na shortcut kapag pinindot mo ang **Simulan ang Pagre-record** o **Ihinto ang Pagre-record** sa popup na "Mga rekording ng pulong".

Nakatago ang opsiyong ito kapag naka-enable ang mga kontrol sa pagre-record ng OBS. Kung OBS Studio ang gamit mo, gamitin na lang ang mga kontrol sa pagre-record ng OBS sa integration sa OBS.

**Default**: `false`

#### Mga Shortcut at Folder ng Rekording {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Itakda ang keyboard shortcut na nagsisimula ng pagre-record, ang opsiyonal na shortcut na naghihinto nito, at ang folder kung saan sine-save ng external na app ang mga rekording. Kung walang shortcut para sa paghinto, gagamitin uli ng M³ ang shortcut sa pagsisimula. Kapag may naka-configure na folder, magpapakita ang M³ ng button para buksan ito.

## Interface at mga Shortcut {#interface-shortcuts}

### Mga Keyboard Shortcut {#settings-guide-keyboard-shortcuts}

#### I-enable ang mga Keyboard Shortcut {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

I-enable ang mga nako-customize na keyboard shortcut para sa pagkontrol ng media.

**Default**: `false`

#### Mga Shortcut sa Pagkontrol ng Media {#media-control-shortcuts}

Itakda ang mga shortcut para sa playback ng media:

- **Media window**: Buksan/isara ang media window
- **Naunang media**: Pumunta sa naunang media item
- **Susunod na media**: Pumunta sa susunod na media item
- **I-pause/ituloy**: I-pause o ituloy ang playback ng media
- **Ihinto ang media**: Ihinto ang playback ng media
- **Toggle ng music**: I-on/i-off ang background music

### Button na Magdagdag Pa ng Media {#add-more-media-button}

#### Mga Seksiyong May Button na Magdagdag ng Media {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Piliin kung aling mga seksiyon ng pulong ang may sariling button para magdagdag ng sarili mong media, bukod pa sa button na "Magdagdag ng media" sa toolbar sa itaas, na laging gumagana para sa bawat seksiyon.

**Default**: Pahayag Pangmadla, Pamumuhay Bilang Kristiyano, Dalaw ng tagapangasiwa ng sirkito, at mga custom na seksiyon

#### Compact na Button na Magdagdag ng Media {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Icon lang ang ipakita sa button na "Magdagdag pa ng media"/"Magdagdag ng awit" sa mga header ng seksiyon. Kapag naka-disable, may text din ang button sa tabi ng icon kapag may sapat na espasyo.

**Default**: `true`

### Drag Handle ng Media {#media-drag-handle}

#### Ipakita ang Drag Handle {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Magpakita ng maliit na handle sa bawat media item para ma-drag ito at maiba ang pagkakasunod-sunod. Laging puwedeng baguhin ang pagkakasunod-sunod ng mga media item sa pag-drag mula saanman sa mga ito; ang binabago lang nito ay kung ipapakita ang icon ng handle.

**Default**: `true`

### Mga Note sa Media {#media-notes}

#### Mga Note sa mga Media Item {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Magdagdag ng maikling note sa anumang media item gamit ang **Magdagdag ng note** sa menu nito: halimbawa, ang salita o pariralang gagamitin ng tagapagsalita bilang hudyat para magpakita ng larawan o video sa pahayag pangmadla. Lumalabas ang note sa ilalim ng pangalan ng item, sa M³ lang. Hindi ito kailanman ipinapakita sa media display o sa remote view, hindi kailanman ginagamit sa pangalan ng mga na-export na file, at hindi kailanman isinasama sa mga error report. Hindi nagbabago ang mismong pangalan ng item. Kapag in-off ang setting na ito, itatago ang mga note nang hindi binubura ang mga ito.

**Default**: `false`

### Mga Naka-zoom In na Larawan {#image-zoom-pan}

Kapag naka-zoom in na ang isang larawan, maigagalaw ito sa pag-drag sa thumbnail nito. Nakakatulong ang mga setting na ito para maigalaw ito nang eksaktong pakaliwa't pakanan o pataas at pababa, na mahirap gawin nang tama sa pag-drag, lalo na kapag malaki ang pagka-zoom in nito. Tingnan ang [Zoom at Pan](/user-guide#zoom-pan).

#### Ipakita ang mga Arrow sa mga Naka-zoom In na Larawan {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Magpakita ng mga arrow button sa kanang itaas ng thumbnail ng naka-zoom in na larawan, habang nakatapat dito ang mouse, para maigalaw nang diretso ang larawan: pataas, pababa, pakaliwa, o pakanan. I-click ang isang arrow para gumalaw nang kaunti, o pindutin ito nang matagal para tuloy-tuloy na gumalaw. Puwede pa ring i-drag ang thumbnail. Lumalabas din ang mga arrow sa ibabaw ng naka-zoom in na larawan sa [view na Ihanda](/user-guide#prepare-media).

**Default**: `false`

#### Pindutin nang Matagal ang Shift para Maigalaw nang Diretso ang mga Naka-zoom In na Larawan {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Habang dina-drag mo ang thumbnail ng naka-zoom in na larawan, pindutin nang matagal ang Shift para maigalaw ang larawan nang pakaliwa't pakanan lang o pataas at pababa lang, depende kung saang direksiyon mo ito mas na-drag mula nang simulan mo ang pag-drag. Bitawan ang Shift para malaya uli itong maigalaw. Pumipili pa rin ang Shift + click ng range ng mga media item, at pang-zoom pa rin ang Shift + mouse wheel. Ganito rin ito gumagana kapag nagda-drag ka ng larawan sa [view na Ihanda](/user-guide#prepare-media).

**Default**: `false`

### Pag-undo {#undo}

#### I-undo ang mga Pagbabago sa Listahan ng Media {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Pagkatapos mong magtago, mag-delete, o maglipat ng mga media item, magpapakita ang M³ ng notification na may button na **I-undo** sa loob ng ilang segundo. Kasama sa paglilipat ang pag-drag ng mga item sa bagong pagkakasunod-sunod o sa ibang seksiyon, ang **Ilipat sa seksiyon**, ang **Ilipat pataas**/**Ilipat pababa**, at ang **I-reset ang pagkakasunod-sunod**.

Puwede mo ring pindutin ang Ctrl+Z (Cmd+Z sa Mac) sa listahan ng media para i-undo isa-isa ang mga kamakailang pagbabago mo, hanggang sa huling 20. Puwedeng i-undo ang mga pagbabago hanggang lumipat ka sa ibang araw o magpalit ng profile. Sa isang text field, ina-undo pa rin ng Ctrl+Z ang tina-type mo, gaya ng dati. Kung itinakda mo ang Ctrl+Z sa isa sa mga [keyboard shortcut](#settings-guide-keyboard-shortcuts) ng M³, mauuna ang shortcut na iyon: gamitin na lang ang button na **I-undo**.

Kung nagbago na ang listahan ng media mula noon, halimbawa dahil na-update ang media ng isang pulong at wala na ang item na ibabalik sana, sasabihin ng M³ na hindi na maa-undo ang pagbabago at hindi nito gagalawin ang listahan.

**Default**: `false`

### Mga Quick Action Bago/Pagkatapos ng Pulong {#before-after-meeting-quick-actions}

#### Ipakita ang mga Quick Action sa Pulong {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Magpakita ng panel bago ang pulong at panel pagkatapos ng pulong na may kapaki-pakinabang na mga kontrol (background music, pagre-record) at may checklist na nako-customize para sa bawat isa.

**Default**: `true`

Sa seksiyon ding ito ng mga setting pinamamahalaan ang mga kategorya at gawain sa checklist para sa mga panel bago at pagkatapos ng pulong: magdagdag, magpalit ng pangalan, mag-ayos ng pagkakasunod-sunod, o mag-delete ng mga kategorya at gawain ayon sa kailangan ng kongregasyon mo.

## Advanced {#advanced-settings}

### Paglilipat ng mga Setting ng Profile {#profile-settings-transfer}

I-export sa isang JSON file ang mga setting ng kasalukuyang profile o mag-import ng file ng mga setting ng profile na na-export dati. Kapag nag-import ka, mapapalitan ang mga setting ng kasalukuyang profile.

### Tamang Oras {#correct-time}

<!-- **Setting**: `correctClock` -->

Kung huli o abante nang 30 segundo hanggang 15 minuto ang orasan ng computer na ito, ang tamang oras na tinitingnan ng M³ online ang susundin nito, at sasabihin nito iyon sa iyo. Susunod sa tamang oras ang countdown bago ang pulong, ang timer ng pulong, ang background music, ang mga automation sa Zoom, at ang remote view. Wala kang kailangang gawin, at hindi kailanman binabago ng M³ ang mismong orasan ng computer.

Kung mas malaki pa ang diperensiya ng orasan, hindi tama ang pagkaka-set ng petsa, oras, o time zone: sasabihin ito sa iyo ng M³, at ang orasan ng computer ang susundin nito. Kapag walang koneksiyon sa internet, ang orasan din ng computer ang sinusunod ng M³.

Pareho sa lahat ng profile ang setting na ito, kaya may markang **Lahat ng profile** ito. Sa mga setting ng M³, nasa card na **Mga setting para sa buong app** ito.

**Default**: `true`

### Mag-ingat {#danger-zone}

:::warning Babala

Baguhin lang ang mga setting na ito kung nauunawaan mo ang magiging epekto nito.

:::

Pareho sa lahat ng profile ang setting ng graphics acceleration sa ibaba, kaya may markang **Lahat ng profile** ito. Sa mga setting ng M³, nasa card na **Mga setting para sa buong app** ito.

#### Address ng Website {#base-url}

<!-- **Setting**: `baseUrl` -->

Ang base domain na ginagamit sa pag-download ng mga publikasyon at media.

**Default**: `jw.org`

#### Acceleration ng Graphics {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Piliin kung paano ginagamit ng M³ ang GPU sa computer na ito. Ito ay setting para sa buong computer, hindi per profile, at kailangang i-restart para magbago. Ligtas itong baguhin: piliin ang mode na pinakamahusay na gumagana sa computer na ito.

**Mga opsiyon**:

- **Buong acceleration**: ang GPU ang gumuguhit at nagde-decode ng lahat. Pinakamabilis; gamitin ito maliban kung may nakikita kang problema sa graphics.
- **Software interface, hardware video**: ang interface ay iginuguhit ng CPU habang ang pag-decode at pagpapakita ng video ay nananatili sa GPU. Nananatiling smooth ang video, pero puwedeng mabagal ang pag-scroll at paglipat ng mga window. Ito ang inirerekomendang solusyon para sa glitch sa graphics, flicker, o black screen.
- **Lahat sa software**: walang paggamit ng GPU. Ang pinakamabagal na opsyon para sa video; gamitin lang ito kung may problema pa rin sa ibang mode.

**Default**: Buong acceleration

#### Huwag Nang Ipaalala ang Hardware Acceleration {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Itago ang paalala na aktibo ang software graphics mode. Ang paalala ay tumuturo pabalik sa graphics setting, kung saan mai-on uli ang acceleration.

**Default**: `false`

#### I-disable ang Pagkuha ng Media {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Lubusang i-disable ang awtomatikong pag-download ng media. Gamitin lang ito sa mga profile na gagamitin para sa mga espesyal na event o iba pang custom na setup.

**Default**: `false`

## Mga Tip Para sa Pinakamahusay na Configuration {#configuration-tips}

### Para sa mga Bagong User {#new-users}

1. Magsimula sa setup wizard para i-configure ang mga pangunahing setting
2. I-on ang "I-enable ang playback ng media" para magamit ang mga feature sa pagpapakita
3. I-configure nang tama ang iskedyul ng pulong mo
4. I-set up ang integration sa OBS kung may hybrid na mga pulong kayo

### Para sa mga Advanced na User {#advanced-users}

1. Gumamit ng naka-share na folder para magdagdag ng media mula sa cloud storage, gaya ng Dropbox o OneDrive
2. I-enable ang auto-export ng media para may backup
3. I-configure ang mga keyboard shortcut para mas mahusay na makapagtrabaho
4. I-configure ang integration sa Zoom para sa awtomatikong pagse-share ng screen

### Pagpapahusay ng Performance {#performance-optimization}

1. I-cache ang mga video file ng songbook para sa mas mahusay na performance
2. Gumamit ng maximum resolution na angkop sa pangangailangan mo
3. I-configure ang awtomatikong pag-clear ng cache para mapamahalaan ang disk space
4. Pag-isipang gamitin ang setting na limitadong data connection kung limitado ang bandwidth mo

### Pag-aayos ng Problema {#settings-guide-troubleshooting}

- Kung hindi nagda-download ang media, i-check ang mga setting ng iskedyul ng pulong mo
- Kung hindi gumagana ang integration sa OBS, tiyaking tama ang mga setting ng port at password
- Kung mabagal ang performance, subukang i-enable ang extra cache o babaan ang resolution
- Kung may problema sa wika, i-check ang mga setting ng wika ng interface at ng wika ng media
- Kung hindi naririnig ng mga participant sa Zoom ang audio ng media, i-configure ang mga setting ng Original Audio sa Zoom o gamitin ang "Share Computer Sound"
- **Tip**: Pag-isipang gamitin ang integration sa Zoom sa halip na ang OBS Studio para mas simple ang paghawak ng audio
