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

The timer remote is now the [remote view](#remote-view), with a section of its own in Settings: besides the timer, it can show the countdown to the meeting and Zoom's raised hands. Profiles that had the timer remote on have the remote view on, showing the timer, on the same port. The tablet pairs once with a code (see [Pairing Devices](#remote-view-pairing)).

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

## Remote View {#remote-view}

### Remote View {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewKeepAwake` -->

When turned on, M³ serves a read-only screen on your local network for a tablet or phone at the lectern, so the speaker sees the time without it being on the congregation's screen or in a Zoom share. All the controls stay in M³, and only [paired devices](#remote-view-pairing) can see it.

What it shows has a setting of its own for each part:

- **Show the meeting timer**: the part being timed, the time left and the overtime, during the meeting. It's only offered when the meeting timer is on.
- **Show the countdown to the meeting**: before the meeting, a countdown to its start time, from the meeting schedule. **Start the countdown this many minutes before** sets when it appears.
- **Show raised hands from Zoom**: the Zoom participants whose hand is raised, in the order they raised them. It's only offered when the Zoom Meeting Manager's raised-hand alert is on (Windows).
- **Show the media window** (beta): the pictures and videos the media window shows (see [Media Window](#remote-view-media)).

When there's nothing else to show, the screen shows the time of day. With **Keep the screen on** (on by default), the page keeps the device's screen awake while it's open, so a tablet at the lectern doesn't lock or dim mid-part. It's set here, in M³, not on the device. Kung hindi iyon pinapayagan ng browser sa plain-HTTP na address ng page, magpe-play na lang ito ng video na walang tunog para manatiling naka-on ang screen.

**Default**: `false`; when on, the timer, the countdown (from 10 minutes before) and the raised hands are shown.

### Media Window (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Shows the picture or video the media window shows, so the speaker sees what the congregation sees, with the time left in a video. For a song, it shows its title and the time left. The timer moves to a card beside it, with the raised hands under it, and on a phone held upright, everything is stacked. When nothing else is shown, the media takes the whole screen.

The device plays the file itself, muted, so this computer does no extra work: a picture follows M³ as it's zoomed and moved, and a video starts once it really plays in the media window, then follows M³'s position and speed. The device keeps to M³'s clock, measuring the network's delay, so a video isn't behind by the time it takes to get there; a small difference is made up by playing a little faster or slower, and one of more than half a second by a jump. M³ only tells the device when something changes (play, pause, stop, speed, a jump to another point) and checks the video's position every 5 seconds. A website being shown isn't. Each file is only reachable by paired devices, at an address made for it that stops working once it's no longer shown. A device that can't play a video's format shows its title and time left instead.

**Default**: `false`.

### Focus Layout {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Shows the time in a large progress ring instead of the plain time: teal while there's time to spare, yellow in the last minute, then red with the amount of overtime (`+02:18`). The raised hands are listed beside it, in the order they were raised, with the first four by name and a count of the rest, and each new hand flashes a "Hand raised" banner for a few seconds.

**Default**: `true`

### Pairing Devices {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

A tablet or phone has to be paired once before it can see the remote view; until then it only sees a screen asking for a code. The remote view button on the action island (or **Pair a device** here) opens the remote view's popup, with a QR code, the address to open, and a 6-digit code:

- Scan the QR code with the device's camera, and it's paired right away.
- Or open the address in the device's browser and type the code. The code changes every minute, and the previous one keeps working for another minute.

Codes only work while that popup is open in M³. After 5 wrong codes in a minute, a device has to wait a minute, and M³ warns you if someone keeps trying. A paired device is remembered on this computer, and connects by itself next time. The same popup lists the paired devices, which are connected now, and lets you rename them or forget one, which disconnects it at once. A device that hasn't connected for 90 days is forgotten.

With **Show the pairing screen before each meeting** on, M³ opens this popup by itself on meeting days, after the Zoom steps and the song check, unless a paired device has already connected that day.

On an iPad or iPhone, a remote view added to the Home Screen keeps its own data apart from Safari: pair it from there, by typing the code.

**Default**: `true` (show before each meeting)

### Port and Network {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

The network port the remote view is served on. Change it only if another program already uses it. The addresses to open on the device are listed under this setting, with a copy button, the one this computer is on the network with first (not that of a virtual adapter, such as WSL's, a virtual machine's or a VPN's).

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

During a meeting, M³ watches Zoom's participants list for raised hands, every second. While you share in Zoom, Zoom hides its meeting window and the list with it: M³ then opens the list in a window of its own from Zoom's share toolbar, to keep reading it. Kapag may nagtaas ng kamay, may lalabas na notification sa M³ para ma-**unmute** mo ang participant na iyon sa isang click, at kapag tapos na siyang magsalita, para **ma-mute uli siya at maibaba ang kamay niya** sa isa pang click. Nakalista sa button ng Zoom sa action island ang mga nakataas na kamay, kasama ang parehong mga button. Bawat aksiyon ay ginagawa sa sariling row ng participant na iyon sa Zoom, ayon sa eksaktong pangalan niya; kung dalawang participant ang may parehong pangalan, walang gagalawin ang M³ sa kanila.

Kung naka-enable ang [timer ng pulong](#meeting-timer), may lalabas ding malaking kamay at pangalan ng participant sa timer display para sa chairman, at ipinapakita ito nang mano-mano ng button na **Alerto ng nakataas na kamay** sa popup ng timer at ng Zoom. Kailangan ng bahaging ito ang timer display; gumagana ang mga notification at button kahit wala ito.

Minamarkahan ng Zoom ang nakataas na kamay sa sarili nitong wika, kaya kailangan munang alamin ng M³ kung paano: habang nakabukas ang meeting mo sa Zoom, i-click ang **Alamin kung paano minamarkahan ng Zoom ang nakataas na kamay**. Itataas ng M³ ang sarili mong kamay, babasahin kung paano ito minamarkahan ng Zoom sa listahan ng mga participant at kung aling item sa menu ang nagbababa nito, at saka ito ibababa uli. Iniaalok din ng setup assistant ang hakbang na ito.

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
