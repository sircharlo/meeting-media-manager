# Mwongozo wa Mipangilio {#settings-guide}

Mwongozo huu kamili unaeleza mipangilio yote inayopatikana katika M³, iliyopangwa kwa kategoria. Kuelewa mipangilio hii kutakusaidia kuusanidi M³ ili ufanye kazi kikamilifu kwa mahitaji ya kutaniko lako.

Mipangilio mengi ni ya wasifu unaotumia. Yale machache yaliyowekwa alama **Wasifu wote** katika Mipangilio ya M³ hutumiwa na wasifu wote: kubadilisha moja wapo hubadilisha kwa wasifu wote.

## Jumla {#application-configuration}

### Lugha ya Kiolesura {#display-language}

<!-- **Setting**: `localAppLang` -->

Chagua lugha ya kiolesura cha M³. Hili haliendani na lugha inayotumika kwa upakuaji wa media.

**Chaguo**: Lugha zote za kiolesura zinazopatikana (Kiingereza, Kihispania, Kifaransa, n.k.)

**Chaguo-msingi**: Kiingereza

### Hali ya Giza {#dark-mode}

<!-- **Setting**: `darkMode` -->

Dhibiti mandhari ya mwonekano wa M³.

**Chaguo**:

- Badilisha kiotomatiki kulingana na mapendeleo ya mfumo
- Tumia hali ya giza kila wakati
- Tumia hali ya mwanga kila wakati

**Chaguo-msingi**: Kiotomatiki

### Siku ya Kwanza ya Wiki {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Weka siku ambayo inapaswa kuchukuliwa kuwa siku ya kwanza ya wiki katika sehemu za tarehe kwenye Mipangilio, kama vile tarehe ya ziara ya mwangalizi wa mzunguko. Kalenda iliyo juu ya dirisha huonyesha kila mara wiki kuanzia Jumatatu hadi Jumapili, kama vile wiki za mikutano.

**Chaguo**: Jumapili hadi Jumamosi

**Chaguo-msingi**: Jumatatu

### Muundo wa Tarehe {#date-format}

<!-- **Setting**: `localDateFormat` -->

Muundo unaotumiwa kuonyesha tarehe katika programu.

**Mfano**: D MMMM YYYY

**Chaguo-msingi**: D MMMM YYYY

### Kuanza Kiotomatiki Ukiingia {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Anza M³ kiotomatiki kompyuta inapowashwa.

**Chaguo-msingi**: `false`

## Mikutano ya Kutaniko {#congregation-meetings}

### Jina la Kutaniko {#congregation-name}

<!-- **Setting**: `congregationName` -->

Jina la kutaniko lako. Hili hutumika kwa madhumuni ya upangaji na uonyeshaji.

**Chaguo-msingi**: Tupu (lazima liwekwe wakati wa usanidi)

### Lugha ya Media {#meeting-language}

<!-- **Setting**: `lang` -->

Lugha kuu ya upakuaji wa media. Hii inapaswa kuendana na lugha inayotumiwa kwenye mikutano ya kutaniko lako.

**Chaguo**: Lugha zote zinazopatikana kutoka tovuti rasmi ya Mashahidi wa Yehova

**Chaguo-msingi**: Kiingereza (E)

### Lugha ya Pili ya Media {#fallback-language}

<!-- **Setting**: `langFallback` -->

Lugha ya pili ya kutumia wakati media haipatikani kwa lugha kuu.

**Chaguo**: Lugha zote zinazopatikana kutoka tovuti rasmi ya Mashahidi wa Yehova

**Chaguo-msingi**: Hakuna

### Lahaja ya Kikanda ya Lugha {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Baadhi ya video pia zinapatikana katika lahaja ya kikanda ya lugha ya media, kama vile Kifaransa cha Kanada kwa Kifaransa. Mpangilio huu huchagua lahaja hiyo, na huonekana tu wakati lugha ya media ina lahaja.

Wakati video inapatikana katika lahaja, M³ hutumia toleo hilo ikiwa lina urefu sawa na toleo la kawaida: wakati huo ni filamu hiyo hiyo, yenye sauti yake mwenyewe. Ikiwa hizi mbili hazina urefu sawa, toleo la lahaja linaweza kuwa toleo la zamani au jipya la video, kwa hiyo M³ huweka toleo la kawaida na huonyesha video hiyo kwenye orodha ya media kwa kitufe cha rangi ya machungwa. Bofya kitufe hicho ili kulinganisha matoleo yote mawili kando kwa kando, na picha zilizochukuliwa kutoka yote mawili kwa wakati mmoja, na uchague toleo la kutumia. M³ hukumbuka chaguo hilo kwa ajili ya video hiyo.

Wakati toleo la eneo ni filamu hiyo hiyo (au limechaguliwa kwa mkono), M³ hulitafuta kwanza, kisha lugha ya media, kisha lugha ya pili ya media. Vinginevyo, M³ hutafuta kwa lugha ya media kwanza, kisha lahaja, kisha lugha ya pili ya media.

**Chaguo**: Kiotomatiki, mojawapo ya lahaja za lugha ya media, au Hakuna. Kiotomatiki huchagua lahaja ya eneo la kompyuta, kutoka eneo lake la saa na mipangilio ya kikanda. Mahali kompyuta ilipo hakutafutwi wala kutumwa mahali popote.

**Chaguo-msingi**: Kiotomatiki kwa wasifu mpya, Hakuna kwa wasifu ulioundwa kabla ya mpangilio huu kuwepo

### Siku ya Mkutano wa Katikati ya Juma {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Siku ya wiki ambapo mkutano wako wa katikati ya juma hufanyika.

**Chaguo**: Jumapili hadi Jumamosi

**Chaguo-msingi**: Hakuna (lazima liwekwe wakati wa usanidi)

### Muda wa Mkutano wa Katikati ya Juma {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Muda wa kuanza wa mkutano wako wa katikati ya juma.

**Muundo**: HH:MM (muundo wa saa 24)

**Chaguo-msingi**: Hakuna (lazima liwekwe wakati wa usanidi)

### Siku ya Mkutano wa Watu Wote {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Siku ya wiki ambapo mkutano wako wa Watu Wote hufanyika.

**Chaguo**: Jumapili hadi Jumamosi

**Chaguo-msingi**: Hakuna (lazima liwekwe wakati wa usanidi)

### Muda wa Mkutano wa Watu Wote {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Muda wa kuanza wa mkutano wako wa Watu Wote.

**Muundo**: HH:MM (muundo wa saa 24)

**Chaguo-msingi**: Hakuna (lazima liwekwe wakati wa usanidi)

### Wiki ya Mwangalizi wa Mzunguko {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Wiki ya ziara inayofuata ya mwangalizi wa mzunguko.

**Muundo**: MM/DD/YYYY

**Chaguo-msingi**: Hakuna

### Tarehe ya Ukumbusho {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Tarehe ya Ukumbusho ujao.

**Muundo**: MM/DD/YYYY

**Chaguo-msingi**: Hupatikana kiotomatiki mara kwa mara

### Mabadiliko ya Ratiba ya Mkutano {#meeting-schedule-changes}

Mipangilio hii hukuruhusu kusanidi mabadiliko ya muda kwenye ratiba ya mkutano wako:

- **Tarehe ya Mabadiliko**: Wakati mabadiliko yanapoanza kutumika
- **Mabadiliko ya Mara Moja**: Ikiwa hili ni mabadiliko ya kudumu au ya muda
- **Siku Mpya ya Katikati ya Juma**: Siku mpya ya mkutano wa katikati ya juma
- **Muda Mpya wa Katikati ya Juma**: Muda mpya wa mkutano wa katikati ya juma
- **Siku Mpya ya Watu Wote**: Siku mpya ya mkutano wa Watu Wote
- **Muda Mpya wa Watu Wote**: Muda mpya wa mkutano wa Watu Wote

### Masasisho ya Kiotomatiki ya Ratiba ya Mkutano {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Ikiwezeshwa, M³ hukagua tovuti rasmi ya Mashahidi wa Yehova mara kwa mara ili kujua mabadiliko ya siku na muda wa mkutano, na kusasisha wasifu wa sasa kwa kiotomatiki.

Hii inafanya kazi tu kwa wasifu ulioongezwa kupitia utafutaji wa kutaniko na ambao jina la kutaniko halijabadilishwa kwa mkono. Ikiwa usawazishaji ulilemazwa kwa sababu jina la kutaniko lilibadilika, tumia **Wezesha usawazishaji wa ratiba** ili kuunganisha wasifu tena.

#### Wezesha Usawazishaji wa Ratiba {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Huunganisha tena wasifu wa sasa na utafutaji wa kutaniko ili masasisho ya kiotomatiki ya siku na muda wa mkutano yaweze kuendelea. Huonekana tu baada ya jina la kutaniko kubadilishwa kwa mkono, kwa kuwa hilo ndilo huwa huvunja kiungo.

#### Sasisha Ratiba ya Mkutano {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sawazisha kwa mkono ratiba ya mkutano ya sasa na ya baadaye na taarifa kutoka tovuti rasmi.

### Saidia Kusanidi Zoom kwa Washiriki wa Mbali {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Mtu anayewasilisha sehemu kutoka Zoom huonekana kwenye TV kupitia dirisha la Zoom, ambalo kwa kawaida hufichwa nyuma ya skrini ya media: ficha skrini ya media ili ulionyeshe. Kabla ya kila mkutano, M³ huuliza ikiwa kuna sehemu yoyote ya siku hiyo itakayowasilishwa na mtu aliye kwenye Zoom (kabla ya Mkutano wa Watu Wote, ikiwa mzungumzaji atakuwa kwenye Zoom). Ikiwa ndivyo, hukusaidia kuandaa dirisha la Zoom kwenye TV: huficha skrini ya media kwa muda mfupi ili uangalie kwamba dirisha la Zoom liko kwenye TV na linajaza skrini nzima, hueleza jinsi ya kulifanya liwe skrini nzima ikiwa haliko (bofya mara mbili katikati ya dirisha la Zoom), huonyesha tena skrini ya media juu ya dirisha la Zoom, hukuelekeza kwenye vitufe vinavyoficha na kuonyesha dirisha la Zoom wakati wa kulionyesha, kisha hukujulisha kila kitu kikiwa tayari.

**Meeting window view** ya Zoom ikiwekwa kwenye **Dual window**, Zoom huonyesha washiriki katika dirisha la pili linaloweza kubaki kwenye TV. [Kidhibiti cha Mikutano cha Zoom](#zoom-meeting-manager) kikiwa kimewashwa, M³ pia husogeza dirisha hilo hadi kwenye TV na kulifanya liwe skrini nzima kwa ajili yako.

M³ huuliza mara moja kwa kila mkutano, kuanzia muda kidogo zaidi ya saa moja kabla ya kuanza hadi unapoanza, na tu wakati skrini ya media inapojaza skrini yake yenyewe. Ili kuzima swali hilo, chagua **Usiniulize tena**, kisha **Zima hili**.

Baada ya **Ndiyo**, M³ pia huuliza ni sehemu zipi zitakazowasilishwa kutoka Zoom, na huongeza hatua ya **Ficha skrini ya media** na ya **Onyesha skrini ya media** kwenye orodha ya media kwa kila moja yao: tazama [Hatua za Sehemu za Zoom](/user-guide#zoom-part-steps). Unaweza pia [kujaribu usanidi wa Zoom](/zoom-display-setup-demo) kwenye kivinjari chako.

**Chaguo-msingi**: `true`

## Media na Uchezaji {#media-retrieval-and-playback}

### Muunganisho Wenye Kikomo cha Data {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Wezesha hili ikiwa uko kwenye muunganisho wenye kikomo cha data ili kupunguza matumizi ya data.

**Chaguo-msingi**: `false`

### Skrini ya Media {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Wezesha kipengele cha skrini ya media. Hili linahitajika ili kuonyesha media kwenye skrini ya pili.

**Chaguo-msingi**: `false`

#### Wezesha Onyesho la Awali la Media {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Onyesha onyesho la awali la moja kwa moja la dirisha la media wakati picha au video inaonyeshwa.

**Chaguo-msingi**: `true`

#### Anza Uchezaji Ukiwa Umesitishwa {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Anza video zikiwa zimesitishwa uchezaji unapoanza.

**Chaguo-msingi**: `false`

### Muziki wa Chinichini {#settings-guide-background-music}

#### Wezesha Muziki {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Wezesha kipengele cha muziki wa chinichini.

**Chaguo-msingi**: `true`

#### Kuanza Muziki Kiotomatiki {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Anza muziki wa chinichini kiotomatiki wakati M³ inapofunguka ikiwa inafaa.

**Chaguo-msingi**: `true`

#### Muda wa Kusimamisha Kabla ya Mkutano {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Sekunde ngapi kabla ya muda wa kuanza mkutano ambapo muziki wa chinichini unapaswa kusimamishwa.

**Masafa**: sekunde 0-300

**Chaguo-msingi**: sekunde 60

#### Kiwango cha Sauti ya Muziki {#music-volume}

<!-- **Setting**: `musicVolume` -->

Kiwango cha sauti ya muziki wa chinichini (1-100%).

**Chaguo-msingi**: 100%

### Chaguo za Uchezaji na Upakuaji {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Wezesha Mpito wa Kufifia kwa Dirisha la Media {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Wezesha mpito wa kufifia kuingia/kutoka dirisha la media linapoonyeshwa au kufichwa.

**Chaguo-msingi**: `true`

#### Wezesha Udhibiti wa Kasi ya Kucheza {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Ruhusu kasi ya kucheza ya sauti na video irekebishwe kutoka kwenye menyu ya muktadha ya kipengele cha media.

**Chaguo-msingi**: `false`

#### Ficha Nembo ya Media {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Ficha nembo kwenye dirisha la media.

**Chaguo-msingi**: `false`

#### Azimio la Juu Zaidi {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Azimio la juu zaidi kwa faili za media zilizopakuliwa.

**Chaguo**: 240p, 360p, 480p, 720p, 1080p

**Chaguo-msingi**: 720p

#### Jumuisha Media ya Machapisho {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Jumuisha media ya machapisho yaliyochapishwa kwenye upakuaji wa media.

**Chaguo-msingi**: `true`

#### Usijumuishe Tanbihi za Chini {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Usijumuishe picha za tanbihi za chini kwenye upakuaji wa media inapowezekana.

**Chaguo-msingi**: `false`

#### Ondoa Video za Ziada za Funzo la Mnara wa Mlinzi {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Ondoa video za ziada zinazorejelewa katika aya za Funzo la Mnara wa Mlinzi.

**Chaguo-msingi**: `false`

#### Ondoa Video za Funzo la Biblia la Kutaniko {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Chagua machapisho ambayo video zake zinazorejelewa hazipaswi kuonyeshwa wakati wa Funzo la Biblia la Kutaniko. Tafuta kwa jina la chapisho au msimbo wake.

**Chaguo-msingi**: Tembea kwa Ujasiri Pamoja na Mungu (`wcg`)

#### Usijumuishe media kutoka broshua ya Kufundisha {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Usijumuishe media kutoka broshua ya Kufundisha (th) kwenye upakuaji wa media.

**Chaguo-msingi**: `true`

### Manukuu {#subtitles}

#### Wezesha Manukuu {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Wezesha msaada wa manukuu kwa kucheza media.

**Chaguo-msingi**: `false`

#### Lugha ya Manukuu {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Lugha ya manukuu (inaweza kuwa tofauti na lugha ya media).

**Chaguo**: Lugha zote zinazopatikana kutoka tovuti rasmi ya Mashahidi wa Yehova

**Chaguo-msingi**: Hakuna

### Usimamizi wa Kache {#cache-management}

#### Hifadhi Video za Kitabu cha Nyimbo kwenye Kache {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Hifadhi video zote za kitabu cha nyimbo kwenye kache mapema kwa utendaji bora. Kumbuka kwamba hii huongeza ukubwa wa kache ya media.

**Chaguo-msingi**: `false`

#### Folda ya Kache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Mahali maalum pa kuhifadhi faili za media zilizohifadhiwa kwenye kache.

**Chaguo-msingi**: Mahali pa chaguo-msingi pa mfumo

#### Wezesha Kufuta Kache Kiotomatiki {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Futa faili za zamani kwenye kache kiotomatiki ili kuokoa nafasi kwenye diski.

**Chaguo-msingi**: `true`

### Majina ya Nyimbo za Pinyin {#pinyin-song-titles}

#### Pendelea Nyimbo za Pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Toleo la pinyin la wimbo wa mkutano linapopatikana kwenye folda ya nyimbo za pinyin, litumike badala ya wimbo wa kawaida.

**Chaguo-msingi**: `false`

#### Folda ya Nyimbo za Pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Folda inayojumuisha video za nyimbo za pinyin (k.m. `sjjm_s-Pi_CHS_066_r720P.mp4`). Faili ya pinyin inayolingana na nambari ya wimbo wa mkutano inapopatikana, itachezwa badala ya wimbo wa kawaida.

**Chaguo-msingi**: Tupu

### Uhamishaji wa Media {#settings-guide-media-export}

#### Wezesha Kuhamisha Media Kiotomatiki {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Hamisha faili za media kiotomatiki kwenye folda maalum.

**Chaguo-msingi**: `false`

#### Folda ya Kuhamishia Media {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Njia ya folda ambapo faili za media zitahamishwa kiotomatiki.

**Chaguo-msingi**: Tupu

#### Badilisha Faili kuwa MP4 {#convert-files-to-mp4}

**Mpangilio**: `convertFilesToMp4`

Badilisha faili za media zilizohamishwa kuwa muundo wa MP4 kwa ajili ya uoanifu bora.

**Chaguo-msingi**: `false`

### Folda Inayoshirikiwa (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Mipangilio hii iko katika kategoria ya **Miunganisho**.

M³ inaweza kuongeza media kwenye mikutano yako kutoka kwenye folda inayosawazishwa na programu ya kuhifadhi kwenye wingu, kama vile Dropbox, OneDrive, iCloud Drive au Google Drive. Hii ni muhimu wakati wengine huandaa media kwa ajili ya sehemu zao na kuishiriki nawe, au wakati M³ inatumiwa kwenye kompyuta zaidi ya moja. Folda kwenye kompyuta hii au kwenye mtandao wako pia inafanya kazi.

M³ huunda folda ndani ya folda inayoshirikiwa kwa kila mkutano ujao, ikipewa jina la tarehe ya mkutano iliyoandikwa kama mwaka-mwezi-siku, ikifuatwa na siku ya juma (kwa mfano, `2026-03-25 Jumatano`). Weka picha, video, faili za sauti au orodha za kucheza za JW Library kwenye folda ya mkutano, na zitaongezwa kwenye orodha ya media ya mkutano huo kwa kiotomatiki. Ili kuongeza faili za siku nyingine, unda folda kwa ajili yake, iliyopewa jina kwa njia hiyo hiyo. Kitu kingine chochote kwenye folda inayoshirikiwa hakizingatiwi.

:::tip Kidokezo

Unda folda mpya itakayotumiwa kwa hili tu, kama vile “Media ya mkutano”, na iweke ili ibaki kwenye kompyuta hii kila wakati katika programu yako ya kuhifadhi kwenye wingu (mara nyingi huitwa “inapatikana nje ya mtandao”), ili faili ziwe tayari kabla ya mkutano kuanza.

:::

#### Ongeza Media Kutoka Folda Inayoshirikiwa {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Ongeza faili zilizowekwa kwenye folda inayoshirikiwa kwenye mkutano sahihi kwa kiotomatiki.

**Chaguo-msingi**: `false`

#### Folda Inayoshirikiwa {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Folda ambayo media itaongezwa kutoka humo. Mwongozo wa usanidi hujitolea kuiweka kwa ajili yako.

**Chaguo-msingi**: Tupu

#### Futa Folda za Mikutano Iliyopita {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Wiki inapoisha, futa folda za tarehe za wiki hiyo, pamoja na faili zilizomo, ili kuweka folda inayoshirikiwa safi. Kwa kuwa folda inashirikiwa, hufutwa pia kwa wengine wote wanaoitumia. Zima chaguo hili ili kuzihifadhi.

**Chaguo-msingi**: `true`

## Kipima Muda cha Mkutano {#meeting-timer}

### Wezesha Kipima Muda cha Mkutano {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Wezesha dirisha tofauti la kipima muda kwa ajili ya kupima sehemu za mkutano. Hii ni kipengele cha beta na inapaswa kuwezeshwa tu ikiwa kimeidhinishwa mahali hapo.

**Chaguo-msingi**: `false`

### Tabia ya Dirisha la Kipima Muda {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Weka kama dirisha la kipima muda hufunguka kwa kiotomatiki, kama vipima muda vya washiriki huhesabu kupanda au kushuka kwa chaguo-msingi, kama saa hutumia muda wa saa 12 au saa 24, na kama thamani ya sasa ya kipima muda inaonyeshwa kwenye kitufe cha kipima muda cha kisiwa cha vitendo.

### Saa {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Chagua jinsi saa inavyoonyesha muda wa siku, katika dirisha la kipima muda na kwenye mwonekano wa mbali:

- **Onyesha AM/PM kwenye saa**: huonyesha AM au PM pamoja na muda. Iizime ili saa iwe fupi inayoonyesha muda peke yake. Hutolewa tu wakati saa inatumia muda wa saa 12.
- **Onyesha sekunde kwenye saa**: huonyesha sekunde za muda wa siku, au mkono wa sekunde kwenye saa ya analojia. Kipima muda cha sehemu na hesabu za kushuka huonyesha sekunde zake kila mara.

Zote mbili zimewashwa kwa chaguo-msingi.

Sekunde zinapoonyeshwa, **Onyesha sekunde ndogo** huzifanya ziwe ndogo na hafifu zaidi, zikiwa zimeinuliwa kando ya dakika, ili saa na dakika zionekane wazi. Imezimwa kwa chaguo-msingi, na haibadilishi saa ya analojia.

### Ufikiaji wa Haraka wa Kipima Muda {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Chagua jinsi ya kufikia kipima muda kutoka dirisha kuu:

- **Vidhibiti vya haraka unapoweka kipanya juu ya kitufe cha kipima muda**: kusogeza kipanya juu ya kitufe cha kipima muda kwenye kisiwa cha vitendo huonyesha sehemu inayopimwa, vikiwa na vitufe vya Anza, Sitisha, Simamisha na Sehemu Ifuatayo, bila kufungua kidirisha kamili cha kipima muda. Imewashwa kwa chaguo-msingi.
- **Onyesha paneli ya kipima muda kwenye dirisha kuu**: huweka orodha yote ya sehemu za mkutano na vidhibiti vya kipima muda kwenye paneli iliyofungwa upande wa kulia wa dirisha kuu, ikiwa inaonekana kila wakati. Kidirisha kamili kinaendelea kupatikana kutoka kisiwa cha vitendo kwa ajili ya mipangilio ya dirisha na onyesho.

### Pima Ushauri Kivyake {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Pima dakika ya ushauri baada ya Usomaji wa Biblia na kila sehemu ya Boresha Huduma Yako kama sehemu yake yenyewe. Inaorodheshwa chini ya sehemu inayoifuata, na **Sehemu inayofuata** huenda kutoka sehemu ya mwanafunzi hadi kwenye ushauri, kisha hadi sehemu inayofuata. Kwa njia hii, mwenyekiti anaweza kuona ni kiasi gani cha dakika kimebaki, huku muda wa mwanafunzi wenyewe ukiendelea kurekodiwa kwa ajili ya ripoti ya muda, ambapo ushauri unakuwa na mstari wake wenyewe.

Ushauri huchukua dakika moja kila mara. Ratiba ya mkutano, nyakati zilizopangwa za kuanza na kionyeshi cha mbele au nyuma husalia vilevile kama ilivyo na mpangilio huu ukiwa umezimwa.

**Chaguo-msingi**: `false`

### Rimoti ya Kipima Muda {#timer-remote}

Kidhibiti cha mbali cha kipima muda sasa ni [mwonekano wa mbali](#remote-view), ukiwa na sehemu yake katika Mipangilio: mbali na kipima muda, unaweza kuonyesha hesabu kushuka hadi mkutano na mikono iliyoinuliwa ya Zoom. Wasifu uliokuwa na kidhibiti cha mbali cha kipima muda kimewashwa una mwonekano wa mbali umewashwa, unaoonyesha kipima muda, kwenye bandari hiyo hiyo. Kompyuta kibao huunganishwa mara moja kwa kutumia msimbo (ona [Uoanishaji wa Vifaa](#remote-view-pairing)).

### Miundo ya Onyesho la Kipima Muda {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Chagua miundo ya onyesho la analojia au dijitali kwa ajili ya muda wa siku na vipima muda vya hesabu kushuka. Kiashiria cha onyo cha hesabu kushuka kinaweza kuelekeza mduara wa hesabu kushuka wa analojia kwenye rangi ya onyo katika dakika ya mwisho.

Muundo wa hesabu kushuka wa **Saa ya analojia yenye upinde wa muda** huonyesha muda uliobaki kwa sehemu kama kipande kwenye uso wa saa ya analojia, kutoka mkono wa dakika hadi mwisho uliopangwa, hivyo mtazamo mmoja huonyesha muda wa siku na muda uliobaki. Muda wa ziada huonyeshwa kama kipande cha pili kwa rangi ya muda wa ziada. Inatumika pia kwa hesabu kushuka ya kabla ya mkutano na hufanya kazi katika hali ya kuhesabu kupanda.

### Hesabu Kushuka ya Mkutano na Hali ya Ratiba {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Onyesha hesabu kushuka kabla ya mikutano iliyoratibiwa na, kwa hiari, onyesha kama mkutano uko mbele au nyuma ya ratiba. Hesabu kushuka ya mkutano huonekana tu kwenye onyesho la kipima muda, si kwenye skrini kuu ya media.

### Fupisha Funzo Linalochelewa Kuanza {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

Katika hali ya hesabu kushuka, hesabu ya Funzo la Biblia la Kutaniko na ya Funzo la Mnara wa Mlinzi hushuka hadi muda ambao yalipangwa kumalizika, ili funzo linalochelewa kuanza lifupishwe na mkutano bado uweze kumalizika kwa wakati. Kwa mfano, funzo linalochelewa kuanza kwa dakika 5 hupata dakika 25 badala ya 30. Funzo linaloanza kwa wakati au mapema hubaki na muda wake wote: halizidi kamwe muda uliopangwa. Sehemu nyingine hupata muda wao wote kila wakati.

Bila mpangilio huu, funzo hupata muda wake wote hata likichelewa kuanza kwa kiasi gani, isipokuwa ukibadilisha muda wake wa mwisho kwenye kidirisha cha kipima muda. Muda wa mwisho unaoubadilisha hapo hutumiwa kila wakati, mpangilio huu ukiwa umewashwa au umezimwa.

**Chaguo-msingi**: `false`

### Mwonekano wa Kipima Muda na Muda wa Ziada {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Rekebisha ukubwa wa maandishi na rangi za kipima muda, na weka viashiria vya muda wa ziada kama vile rangi mbadala, kumeta-meta, na kuonyesha tu kiasi cha muda wa ziada uliopita katika hali ya kuhesabu kupanda.

Ili tarakimu ziwe kubwa iwezekanavyo, weka **Ukubwa wa kipima muda** kuwa **Jaza dirisha**. Kisha muda wa siku, kipima muda cha sehemu na hesabu kushuka huwa vikubwa kadiri dirisha la kipima muda linavyoruhusu, bila kujali ukubwa wake.

## Mwonekano wa Mbali {#remote-view}

### Mwonekano wa Mbali {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Ukiwashwa, M³ hutoa skrini ya kusoma tu kwenye mtandao wako wa ndani kwa ajili ya kompyuta kibao au simu kwenye stendi ya hotuba, ili mzungumzaji aone muda bila kuuonyesha kwenye skrini ya kutaniko au kwenye kushiriki kwa Zoom. Vidhibiti vyote hubaki kwenye M³, na ni [vifaa vilivyooanishwa](#remote-view-pairing) tu vinavyoweza kuiona.

Kinachoonyesha kina mpangilio wake kwa kila sehemu:

- **Onyesha kipima muda cha mkutano**: sehemu inayopimwa muda, muda uliobaki na muda wa ziada, wakati wa mkutano. Hutolewa tu wakati kipima muda cha mkutano kikiwa kimewashwa.
- **Onyesha hesabu kushuka hadi mkutano**: kabla ya mkutano, hesabu kushuka hadi muda wake wa kuanza, kutoka kwa ratiba ya mkutano. **Anza hesabu kushuka dakika hizi kabla** huweka wakati inapoonekana.
- **Onyesha mikono iliyoinuliwa kutoka Zoom**: washiriki wa Zoom ambao mkono wao umeinuliwa, kwa mpangilio walioinua (Windows). Huonekana kwa rangi ya kijivu hadi [msaidizi wa mikono iliyoinuliwa](#zoom-meeting-manager-hand-alert) wa Kidhibiti cha Mikutano cha Zoom awashwe, pamoja na kiungo cha mpangilio unaopaswa kuwashwa kwanza.
- **Onyesha mikono iliyoinuliwa kama orodha kila wakati**: huonyesha mikono hiyo iliyoinuliwa kwenye orodha yenye nambari kando ya kipima muda hata bila **Mpangilio wa umakini** na bila picha au video, badala ya mkono mkubwa wa njano na mstari wa majina. Imezimwa kwa chaguo-msingi. Hutolewa tu wakati **Onyesha mikono iliyoinuliwa kutoka Zoom** imewashwa na **Mpangilio wa umakini**, ambao huiorodhesha kila wakati, umezimwa.
- **Onyesha dirisha la media** (beta): picha na video ambazo dirisha la media huonyesha (ona [Dirisha la Media](#remote-view-media)).

Wakati hakuna kitu kingine cha kuonyesha, skrini huonyesha muda wa siku. **Weka skrini imewaka** (imewashwa kwa chaguo-msingi) ikiwa imewashwa, ukurasa huweka skrini ya kifaa ikiwa macho wakati umeufungua, ili kompyuta kibao iliyo kwenye stendi ya hotuba isizime au kutiwa giza katikati ya sehemu. Hili huwekwa hapa, kwenye M³, si kwenye kifaa. Kivinjari kisiporuhusu hilo kwenye anwani ya kawaida ya HTTP ya ukurasa, hucheza video isiyo na sauti ili kuweka skrini imewaka badala yake.

**Chaguo-msingi**: `false`; ikiwashwa, kipima muda, hesabu kushuka (kuanzia dakika 10 kabla) na mikono iliyoinuliwa huonyeshwa.

### Dirisha la Media (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Huonyesha picha au video ambayo dirisha la media huonyesha, ili mzungumzaji aone kile kutaniko linachokiona, pamoja na muda uliobaki kwenye video. Kwa wimbo, huonyesha kichwa wake na muda uliobaki. Kipima muda huhamia kwenye kadi kando yake, na mikono iliyoinuliwa chini yake, na kwenye simu iliyoshikwa wima, kila kitu huwekwa juu ya kingine. Wakati hakuna kitu kingine kinachoonyeshwa, media huchukua skrini nzima.

Kifaa hukicheza faili lenyewe, bila sauti, hivyo kompyuta hii haifanyi kazi ya ziada: picha hufuata M³ inapokuzwa na kusogezwa, na video huanza mara tu inapoanza kucheza kwa kikweli kwenye dirisha la media, kisha hufuata mahali na kasi ya M³. Kifaa hufuata saa ya M³, kikipima ucheleweshaji wa mtandao, ili video isibaki nyuma kwa muda inaochukua kufika; tofauti ndogo hurekebishwa kwa kucheza kwa kasi kidogo au polepole kidogo, na ile inayozidi sekunde nusu hurekebishwa kwa kuruka. M³ huijulisha kifaa tu kitu kinapobadilika (cheza, sita, simama, kasi, kuruka hadi mahali pengine) na hukagua mahali video ilipo kila baada ya sekunde 5. Hivyo haifanyiki kwa tovuti inayoonyeshwa. Kila faili linaweza kufikiwa na vifaa vilivyooanishwa tu, kwenye anwani iliyotengenezwa kwa ajili yake ambayo hukoma kufanya kazi mara linapokoma kuonyeshwa. Kifaa kisichoweza kucheza muundo wa video huonyesha kichwa chake na muda uliobaki badala yake.

**Chaguo-msingi**: `false`.

### Mpangilio wa Umakini {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Huonyesha muda kwenye mduara mkubwa wa maendeleo badala ya muda wa kawaida: rangi ya bluu-kijani wakati muda unatosha, njano katika dakika ya mwisho, kisha nyekundu pamoja na kiasi cha muda wa ziada (`+02:18`). Mikono iliyoinuliwa huorodheshwa kando yake, kwa mpangilio iliyoinuliwa, wanne wa kwanza kwa majina na idadi ya waliobaki, na kila mkono mpya huonyesha kwa muda mfupi bango la “Mkono umeinuliwa” kwa sekunde chache.

**Chaguo-msingi**: `true`

### Uoanishaji wa Vifaa {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Kompyuta kibao au simu lazima ioanishwe mara moja kabla ya kuweza kuona mwonekano wa mbali; hadi wakati huo, huona tu skrini inayoomba msimbo. Kitufe cha mwonekano wa mbali kwenye kisiwa cha vitendo (au **Oanisha kifaa** hapa) hufungua kidirisha cha mwonekano wa mbali, chenye msimbo wa QR, anwani ya kufungua, na msimbo wa tarakimu 6:

- Changanua msimbo wa QR kwa kamera ya kifaa, na kifaa huunganishwa mara moja.
- Au fungua anwani katika kivinjari cha kifaa na uandike msimbo. Msimbo hubadilika kila dakika, na ule wa awali huendelea kufanya kazi kwa dakika nyingine.

Misimbo hufanya kazi tu wakati kidirisha hicho kikiwa wazi kwenye M³. Baada ya misimbo 5 isiyo sahihi katika dakika moja, kifaa hulazimika kusubiri dakika moja, na M³ hukuarifu ikiwa mtu anaendelea kujaribu. Kifaa kilichooanishwa hukumbukwa kwenye kompyuta hii, na huunganishwa chenyewe wakati ujao. Kidirisha hicho hicho huorodhesha vifaa vilivyooanishwa, ambavyo vimeunganishwa sasa, na hukuruhusu kuvibadilishia jina au kumsahau mmoja, ambayo hukata muunganisho wake mara moja. Kifaa ambacho hakijaunganishwa kwa siku 90 husahaulika.

**Onyesha skrini ya kuoanisha kabla ya kila mkutano** ikiwa imewashwa, M³ hufungua kidirisha hiki chenyewe siku za mkutano, baada ya hatua za Zoom na ukaguzi wa wimbo, isipokuwa kifaa kilichooanishwa kiwe tayari kimeunganishwa siku hiyo.

Kwenye iPad au iPhone, mwonekano wa mbali ulioongezwa kwenye Skrini ya Mwanzo huweka data yake mwenyewe tofauti na Safari: uoane kutoka hapo, kwa kuandika msimbo.

**Chaguo-msingi**: `true` (onyesha kabla ya kila mkutano)

### Bandari na Mtandao {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Bandari ya mtandao ambayo mwonekano wa mbali hutolewa kwayo. Ibadilisha tu ikiwa programu nyingine tayari inaitumia. Anwani za kufungua kwenye kifaa zimeorodheshwa chini ya mpangilio huu, pamoja na kitufe cha kunakili, na ya kwanza ni ile ambayo kompyuta hii inatumia kwenye mtandao (si ile ya adapta pepe, kama vile ya WSL, ya mashine pepe au ya VPN).

Ikiwa ukurasa unafunguka kwenye kompyuta hii lakini si kwenye kompyuta kibao, kuna uwezekano mkubwa kwamba Windows Firewall inaizuia. Windows huuliza mara moja ikiwa M³ inaweza kupokea miunganisho, na ikiwa swali hilo lilipuuzwa, au M³ iliruhusiwa tu kwenye mitandao ya kibinafsi wakati mtandao wa kompyuta ni wa umma, itaendelea kuizuia bila kuuliza tena. Kwenye Windows, M³ huonya kuhusu hilo chini ya anwani, na **Ruhusu kwenye Windows Firewall** huruhusu ukurasa kupita baada ya Windows kuomba ruhusa ya msimamizi. Toleo la Microsoft Store huruhusu hilo linaposakinishwa.

**Chaguo-msingi**: `8787`

## Miunganisho {#integrations}

Kategoria hii pia ina mipangilio ya [folda inayoshirikiwa](#settings-guide-folder-monitoring), kwa ajili ya kuongeza media kutoka Dropbox, OneDrive, iCloud Drive au Google Drive.

### Muunganisho wa Zoom {#settings-guide-zoom-integration}

#### Wezesha Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Wezesha vipengele vya miunganisho ya mikutano ya Zoom.

**Chaguo-msingi**: `false`

#### Njia ya Mkato ya Kushiriki Skrini {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Njia ya mkato ya kibodi ya kuanzisha kushiriki skrini kwa Zoom.

**Chaguo-msingi**: Hakuna

#### Lenga Dirisha la Media Kiotomatiki {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Lenga dirisha la media kwa kiotomatiki baada ya kushiriki skrini kwa Zoom kuanza. Kwa kawaida hii haihitajiki, lakini inaweza kusaidia kwenye mifumo mingine ikiwa dirisha la media hupoteza umakini mara kwa mara baada ya kushiriki skrini kuanza.

**Chaguo-msingi**: `false`

### Kidhibiti cha Mikutano cha Zoom {#zoom-meeting-manager}

Kidhibiti cha Mikutano cha Zoom (beta, Windows pekee) huendesha programu ya kompyuta ya Zoom kwa niaba yako karibu na kila mkutano. Msaidizi wake wa usanidi, unaotolewa unapoiwezesha, hukuongoza katika kila kazi ya kiotomatiki.

#### Wakati M³ Inaendesha Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom haitoi kiolesura sahihi cha kazi za kiotomatiki, kwa hiyo M³ huendesha programu ya Zoom kupitia kiolesura chake cha ufikivu, ambacho hufanya kazi bila kusogeza kipanya, hata Zoom ikificha upau wake wa zana. Zoom bado huleta dirisha lake mbele kwa muda M³ inapobonyeza vitufe vyake, na kipanya husogea tu kama njia ya mwisho, ikiwa Zoom itapuuza njia nyingine zote. Kila wakati M³ inapoendesha Zoom, hufunika dirisha lake mwenyewe kwa ilani “M³ inaendesha Zoom” inayoeleza kinachoendelea, pamoja na kitufe cha **Ghairi uendeshaji huu wa kiotomatiki**. Ilani hiyo hiyo huonekana wakati wa ukaguzi wa msaidizi wa usanidi na jaribio la kujipima. Njia ya mkato ya kibodi ya kimataifa (chaguo-msingi `Ctrl+Alt+Escape`), inayofanya kazi tu wakati kazi ya kiotomatiki inaendeshwa, huighairi kutoka mahali popote, hata Zoom ikiwa na umakini. Kughairi husimamisha M³ mara moja; Zoom huenda ikaachwa katikati, kwa hiyo iangalie.

**Chaguo-msingi**: `Ctrl+Alt+Escape`

#### Msaidizi wa Mikono Iliyoinuliwa {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Wakati wa mkutano, M³ hufuatilia orodha ya washiriki wa Zoom kutafuta mikono iliyoinuliwa, kila sekunde. Unaposhiriki kwenye Zoom, Zoom huficha dirisha lake la mkutano pamoja na orodha hiyo: M³ kisha hufungua orodha hiyo katika dirisha lake lenyewe kutoka kwenye upau wa kushiriki wa Zoom, ili kuendelea kuisoma. Mtu anapoinua mkono, arifa katika M³ hukuruhusu kuondoa ukimya wa mshiriki huyo kwa mbofyo mmoja (**Ondoa ukimya**), na akimaliza kuzungumza, kumnyamazisha tena na kushusha mkono wake kwa mbofyo mwingine (**Nyamazisha na shusha mkono**). Kitufe cha Zoom kwenye kisiwa cha vitendo huorodhesha mikono iliyoinuliwa vikiwa na vitufe sawa. Kila kitendo huenda kwenye safu ya mshiriki huyo mwenyewe katika Zoom, kwa jina lake kamili; ikiwa washiriki wawili wana jina moja, M³ haimgusi yeyote.

Ikiwa [kipima muda cha mkutano](#meeting-timer) kimewezeshwa, mkono mkubwa wenye jina la mshiriki pia huonekana kwenye onyesho la kipima muda kwa ajili ya mwenyekiti, na kitufe cha **Tahadhari ya mkono** kwenye vidirisha vya kipima muda na Zoom huuonyesha kwa mkono. Sehemu hii inahitaji onyesho la kipima muda; arifa na vitufe hufanya kazi bila hilo.

Zoom hudhihirisha mikono iliyoinuliwa kwa lugha yake, kwa hiyo M³ kwanza inahitaji kujifunza jinsi: ukiwa na mkutano wako wazi katika Zoom, bofya **Fungua msaidizi wa usanidi**, kisha **Inua na shusha mkono wangu** kwenye hatua yake ya mikono iliyoinuliwa. M³ huinua mkono wako wenyewe, husoma jinsi Zoom inavyoudhihirisha kwenye orodha ya washiriki na chaguo lipi la menyu huushusha, kisha huushusha tena.

**Chaguo-msingi**: `false`

#### Mpangilio wa Madirisha {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ inaweza kuweka dirisha la mkutano la Zoom, na dirisha lake kuu mwenyewe, mahali unapotaka kwenye skrini zako. Msaidizi wa usanidi huuliza mahali kwa hatua mbili, ambazo kitufe cha **Chagua mpangilio** hapa hufungua tena wakati wowote:

1. Kwenye ramani ya skrini zako jinsi zilivyopangwa, chagua skrini kwa ajili ya mkutano wa Zoom. Skrini ambayo dirisha la media huijaza haitolewi kamwe. Ikiwa skrini ya Zoom si ile ambayo M³ ipo, chagua kama Zoom inayo yenyewe au inaishiriki na M³ (M³ basi huhamia huko pia).
2. Kwenye mchoro wa skrini hiyo kwa umbo lake halisi, buruta kigawanyaji ili kuishiriki kati ya M³ na Zoom. Inashikilia uwiano wa kawaida (nusu, theluthi, robo na kadhalika); shikilia `Alt` ili kuiburuta kwa uhuru. Kigawanyaji hakiweki dirisha kuwa dogo kuliko kiasi kinachowezekana: Zoom huhitaji nafasi zaidi wakati orodha yake ya washiriki ikiwa wazi. Kwenye skrini ya wima, madirisha mawili huwekwa moja juu ya jingine.

Mara mkutano unapoanza, M³ hufungua orodha ya washiriki wa Zoom ikiwa uliomba hivyo, kisha huweka madirisha yote mawili mahali pake. Tangu hapo, huweka Zoom mahali inapostahili: Zoom inaposogeza au kubadilisha ukubwa wa dirisha lake lenyewe, baada ya kushiriki skrini au orodha yake ya washiriki inapofungwa au kufunguliwa, M³ hurudisha mahali pake. Ikiwa wewe mwenyewe unasogeza au kubadilisha ukubwa wa Zoom, M³ huiacha mahali ulipo iweka hadi mkutano unaofuata. Kila mara M³ inaposogeza Zoom yenyewe, arifa hufahamisha hivyo, ikiwa na vitufe viwili ikiwa hilo linaweza kukusumbua: **Acha Zoom kama ilivyo** huacha kufanya hivyo hadi M³ ianzishwe upya, na **Zima** huzima mpangilio wa madirisha hadi uiwashwe tena hapa. Skrini zinapounganishwa au kuondolewa, M³ hupanga madirisha tena; ikiwa skrini ya Zoom haipo tena, Zoom hushiriki skrini ya M³ na M³ hukujulisha hivyo.

Wakati Zoom inaposhiriki dirisha la media, huficha dirisha lake la mkutano, kutia ndani orodha ya washiriki. **Onyesha orodha ya washiriki wakati wa kushiriki** ikiwa imewashwa, M³ hufungua orodha ya washiriki ya Zoom katika dirisha lake lenyewe, mahali pa Zoom, ili uone kama kuna mtu anayeinua mkono ili kutoa maoni. Ikiwa utaifunga, hubaki imefungwa hadi kushiriki kunakofuata; Zoom huiweka imefungwa yenyewe kushiriki kunapoisha, na dirisha lake la mkutano hurudi mahali pake.

**Meeting window view** ya Zoom ikiwekwa kwenye **Dual window** (**Use dual monitors** katika matoleo ya zamani ya Zoom), Zoom hufungua dirisha la pili (linaloonyesha skrini inayoshirikiwa au mzungumzaji). M³ huiweka skrini nzima kwenye skrini ya dirisha la media, nyuma ya dirisha la media: ficha dirisha la media ili uionyeshe, kwa mfano ili kuona washiriki.

**Ziunganishe kwa Windows** ikiwa imewashwa, M³ huweka madirisha mawili kando kwa kando kwa kutumia uwezo wa Windows wenyewe wa kuunganisha, kana kwamba umeyaburuta hadi kwenye kingo za skrini, hivyo kuburuta ukingo ulio katikati yao hubadilisha ukubwa wa yote mawili. Ili kufanya hivyo, M³ huleta kila dirisha mbele kwa muda mfupi.

Kitufe cha **Panga madirisha** kwenye kidirisha cha Zoom huweka kila kitu mahali pake wakati wowote. Mpangilio wa madirisha huhifadhiwa kwa kila kompyuta, kwa kuwa unategemea skrini zake.

**Chaguo-msingi**: imezimwa

### Muunganisho wa OBS Studio {#settings-guide-obs-integration}

#### Wezesha OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Wezesha miunganisho ya OBS Studio kwa kubadilisha scene kiotomatiki.

**Chaguo-msingi**: `false`

:::warning Dokezo Muhimu

**Usanidi wa Sauti Unahitajika**: Miunganisho ya OBS Studio hushughulikia kushiriki skrini tu. Sauti kutoka media ya M³ **haisambazwi kiotomatiki** kwa washiriki wa Zoom unapotumia OBS Studio. Lazima usanidi mipangilio ya Sauti Asili ya Zoom au utumie “Share Computer Sound” ili kuhakikisha washiriki wa mkutano wanaweza kusikia media. Tazama [Mwongozo wa Mtumiaji](/user-guide#audio-configuration) kwa maelekezo ya kina ya usanidi wa sauti.

**Kumbuka**: Miunganisho ya Zoom hutumia kushiriki skrini asili ya Zoom, ambayo hushughulikia sauti kwa urahisi zaidi kuliko miunganisho ya OBS Studio.

:::

#### Bandari ya OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Namba ya bandari ya kuunganisha kwa OBS Studio WebSocket.

**Chaguo-msingi**: Hakuna

#### Nenosiri la OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

Nenosiri la muunganisho wa OBS Studio WebSocket.

**Chaguo-msingi**: Hakuna

#### Scene za OBS {#obs-scenes}

Sanidi ni scene zipi za OBS za kutumia kwa madhumuni tofauti:

- **Scene ya Kamera**: Scene inayoonyesha kamera/stendi ya hotuba
- **Scene ya Media**: Scene ya kuonyesha media
- **Scene ya Picha**: Scene ya kuonyesha picha (kwa mfano, scene ya PIP inayoonyesha media na mzungumzaji)

#### Chaguo za Kina za OBS {#obs-advanced-options}

- **Usishiriki Picha Kiotomatiki**: Ahirisha kushiriki picha kwenye OBS hadi ihamasishwe kwa mkono
- **Kubadilisha Haraka**: Wezesha kubadilisha kuwasha/kuzima haraka kwa miunganisho ya OBS
- **Badilisha Scene Baada ya Media**: Rudi kwenye scene iliyotangulia kiotomatiki baada ya media
- **Kumbuka Scene Iliyotangulia**: Kumbuka na urejeshe scene iliyotangulia
- **Ficha Aikoni**: Ficha aikoni zinazohusiana na OBS kwenye kiolesura
- **Vidhibiti vya Kurekodi**: Onyesha vidhibiti vinavyoanza na kusimamisha kurekodi kwa OBS kutoka M³

:::warning Dokezo Muhimu

**Usanidi wa Sauti Unahitajika**: Miunganisho ya OBS Studio hushughulikia kubadilisha video/scene tu. Sauti kutoka media ya M³ **haisambazwi kiotomatiki** kwa Zoom au OBS. Mtiririko wa video hufanya kazi kama kamera pepe isiyo na sauti, kama vile webcam. Lazima usanidi mipangilio ya Sauti Asili ya Zoom au utumie “Share Computer Sound” ili kuhakikisha washiriki wa mkutano wanaweza kusikia media. Tazama [Mwongozo wa Mtumiaji](/user-guide#audio-configuration) kwa maelekezo ya kina ya usanidi wa sauti.

**Njia Mbadala**: Fikiria kutumia miunganisho ya Zoom badala yake, kwa kuwa hutumia kushiriki skrini asili ya Zoom, ambayo hushughulikia sauti kwa urahisi zaidi.

:::

### Matukio Maalum {#custom-events}

#### Wezesha Matukio Maalum {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Wezesha njia za mkato maalum ambazo zitaanzishwa tukio fulani linapogunduliwa (k.m., media inapochezwa, kusitishwa, au kusimamishwa).

**Chaguo-msingi**: `false`

#### Njia za Mkato za Matukio Maalum {#custom-event-shortcuts}

##### Njia ya Mkato ya Kucheza Media {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Njia ya mkato inayoanzishwa media inapochezwa.

**Chaguo-msingi**: Hakuna

##### Njia ya Mkato ya Kusitisha Media {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Njia ya mkato inayoanzishwa media inapositishwa.

**Chaguo-msingi**: Hakuna

##### Njia ya Mkato ya Kusimamisha Media {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Njia ya mkato inayoanzishwa media inaposimamishwa.

**Chaguo-msingi**: Hakuna

##### Njia ya Mkato ya Wimbo wa Mwisho {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Njia ya mkato inayoanzishwa wimbo wa mwisho unapochezwa wakati wa mkutano.

**Chaguo-msingi**: Hakuna

### Rekodi za Mikutano {#meeting-recordings}

#### Wezesha Muunganisho wa Programu ya Nje ya Kurekodi {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Ruhusu M³ idhibiti programu tofauti ya kurekodi kwa njia za mkato za kibodi. Hii hairekodi ndani ya M³; hutuma njia za mkato zilizowekwa unapobonyeza **Anza Kurekodi** au **Simamisha Kurekodi** kwenye kidirisha cha rekodi za mikutano.

Chaguo hili hufichwa vidhibiti vya kurekodi vya OBS vinapowezeshwa. Ikiwa unatumia OBS Studio, tumia vidhibiti vya kurekodi vya OBS kwenye muunganisho wa OBS badala yake.

**Chaguo-msingi**: `false`

#### Njia za Mkato za Kurekodi na Folda {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Weka njia ya mkato ya kibodi inayoanza kurekodi, njia ya mkato ya hiari inayosimamisha kurekodi, na folda ambayo programu ya nje huhifadhi rekodi. Ikiwa hakuna njia ya mkato ya kusimamisha iliyotolewa, M³ hutumia tena njia ya mkato ya kuanza. Folda inapowekwa, M³ huonyesha kitufe cha kuifungua.

## Kiolesura na Njia za Mkato {#interface-shortcuts}

### Njia za Mkato za Kibodi {#settings-guide-keyboard-shortcuts}

#### Wezesha Njia za Mkato za Kibodi {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Wezesha njia za mkato za kibodi zinazoweza kubadilishwa kwa ajili ya kudhibiti media.

**Chaguo-msingi**: `false`

#### Njia za Mkato za Kudhibiti Media {#media-control-shortcuts}

Sanidi njia za mkato za kucheza media:

- **Dirisha la Media**: Fungua/funga dirisha la media
- **Media Iliyotangulia**: Nenda kwenye kipengele cha media kilichotangulia
- **Media Ifuatayo**: Nenda kwenye kipengele cha media kinachofuata
- **Sitisha/Endelea**: Sitisha au endelea kucheza media
- **Simamisha Media**: Simamisha kucheza media
- **Washa/Zima Muziki**: Washa au zima muziki wa chinichini

### Kitufe cha Kuongeza Media Zaidi {#add-more-media-button}

#### Sehemu Zenye Kitufe cha Kuongeza Media {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Chagua sehemu za mkutano zitakazoonyesha kitufe chao cha kuongeza media yako mwenyewe, pamoja na kitufe cha “Ongeza media” kwenye upau wa zana wa juu, ambacho hufanya kazi katika kila sehemu.

**Chaguo-msingi**: Hotuba ya Watu Wote, Maisha ya Mkristo, Ziara ya Mwangalizi wa Mzunguko, na sehemu Maalum

#### Kitufe Kifupi cha Kuongeza Media {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Onyesha aikoni tu kwa kitufe cha “Ongeza media zaidi”/“Ongeza wimbo” kwenye vichwa vya sehemu. Kinapolemazwa, kitufe huonyesha pia maandishi kando ya aikoni ikiwa kuna nafasi ya kutosha.

**Chaguo-msingi**: `true`

### Kishikio cha Kuburuta Media {#media-drag-handle}

#### Onyesha Kishikio cha Kuburuta {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Onyesha kishikio kidogo kwenye kila kipengele cha media ili kukiburuta ukipange upya. Vipengele vya media vinaweza kupangwa upya kila wakati kwa kuviburuta popote vilipo; hii huathiri tu kama aikoni ya kishikio yenyewe inaonyeshwa.

**Chaguo-msingi**: `true`

### Madokezo ya Media {#media-notes}

#### Madokezo kwenye Vipengele vya Media {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Ongeza dokezo fupi kwenye kipengele chochote cha media, kwa **Ongeza dokezo** kwenye menyu yake: kwa mfano, neno au kirai ambacho mzungumzaji atatumia kama ishara ya kuonyesha picha au video wakati wa hotuba ya watu wote. Dokezo huonekana chini ya jina la kipengele, kwenye M³ tu. Halionyeshwi kamwe kwenye skrini ya media au mwonekano wa mbali, halitumiki kamwe kwa majina ya faili zinazohamishwa, na haliingizwi kamwe kwenye ripoti za hitilafu. Jina la kipengele chenyewe husalia kama lilivyo. Kuzima mpangilio huu huficha madokezo bila kuyafuta.

**Chaguo-msingi**: `false`

### Picha Zilizokuzwa {#image-zoom-pan}

Picha ikishakuzwa, kuiburuta picha ndogo yake husogeza picha hiyo sehemu mbalimbali. Mipangilio hii hukusaidia kuisogeza hasa kwa ubavu au juu na chini, jambo ambalo huweza kukosekana kirahisi wakati wa kuiburuta, hasa picha ikiwa imekuzwa sana. Ona [Kukuza na Kusogeza](/user-guide#zoom-pan).

#### Onyesha Mishale kwenye Picha Zilizokuzwa {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Onyesha vitufe vya mishale juu kulia mwa picha ndogo ya picha iliyokuzwa, unapoiweka kishale juu yake, ili kusogea kwenye picha kwa mstari mnyoofu: juu, chini, kushoto au kulia. Bofya mshale ili kusogea kidogo, au ushikilie ili kuendelea kusogea. Kuburuta picha ndogo bado hufanya kazi pia. Mishale pia huonekana juu ya picha iliyokuzwa katika [mwonekano wa Kuandaa](/user-guide#prepare-media).

**Chaguo-msingi**: `false`

#### Shikilia Shift ili Kusogeza Picha Zilizokuzwa kwa Mstari Mnyoofu {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Unapoburuta picha ndogo ya picha iliyokuzwa, shikilia Shift ili kusogeza picha kwa ubavu tu au juu na chini tu, kulingana na mwelekeo unaoiburuta zaidi tangu ulipoanza kuiburuta. Achia Shift ili kuisogeza huru tena. Shift + kubofya bado huchagua kundi la vipengele vya media, na Shift + gurudumu la kipanya bado hukuza. Hii hufanya kazi vivyo hivyo unapoburuta picha katika [mwonekano wa Kuandaa](/user-guide#prepare-media).

**Chaguo-msingi**: `false`

### Tendua {#undo}

#### Tendua Mabadiliko kwenye Orodha ya Media {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Baada ya kuficha, kufuta au kusogeza vipengele vya media, M³ huonyesha arifa yenye kitufe cha **Tendua** kwa sekunde chache. Kusogeza kunajumuisha kuburuta vipengele kuwa mpangilio mpya au hadi sehemu nyingine, **Sogeza hadi sehemu**, **Sogeza juu**/**Sogeza chini**, na **Weka upya mpangilio**.

Unaweza pia kubonyeza Ctrl+Z (Cmd+Z kwenye Mac) kwenye orodha ya media ili kutendua mabadiliko yako ya hivi karibuni moja baada ya jingine, hadi 20 ya mwisho. Mabadiliko yanaweza kutenduliwa hadi utakapoenda siku nyingine au kubadili wasifu. Katika sehemu ya maandishi, Ctrl+Z bado hutendua maandishi yako, kama kawaida. Ikiwa umeweka Ctrl+Z kwenye mojawapo ya [njia za mkato za kibodi](#settings-guide-keyboard-shortcuts) za M³, njia hiyo ya mkato hutangulia: tumia kitufe cha **Tendua** badala yake.

Ikiwa orodha ya media ilibadilika katikati, kwa mfano kwa sababu media ya mkutano ilisasishwa na kipengele ambacho kingerejeshwa hakipo tena, M³ husema kwamba mabadiliko hayo hayawezi kutenduliwa tena na huacha orodha kama ilivyo.

**Chaguo-msingi**: `false`

### Vitendo vya Haraka Kabla/Baada ya Mkutano {#before-after-meeting-quick-actions}

#### Onyesha Vitendo vya Haraka vya Mkutano {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Onyesha paneli ya kabla ya mkutano na paneli ya baada ya mkutano zenye vidhibiti muhimu (muziki wa chinichini, kurekodi) na orodha ya ukaguzi inayoweza kurekebishwa kwa ajili ya kila moja.

**Chaguo-msingi**: `true`

Kategoria na kazi za orodha ya ukaguzi za paneli ya kabla ya mkutano na ya baada ya mkutano zinasimamiwa kutoka sehemu hii hii ya mipangilio: ongeza, badilisha jina, panga upya, au futa kategoria na kazi kama inavyohitajika kwa ajili ya kutaniko lako.

## Ya Kina {#advanced-settings}

### Uhamishaji wa Mipangilio ya Wasifu {#profile-settings-transfer}

Hamisha mipangilio ya wasifu wa sasa kwenye faili ya JSON au ingiza faili ya mipangilio ya wasifu iliyohamishwa awali. Kuingiza hubadilisha mipangilio ya wasifu wa sasa.

### Muda Sahihi {#correct-time}

<!-- **Setting**: `correctClock` -->

Ikiwa saa ya kompyuta hii iko nyuma au mbele kwa sekunde 30 hadi dakika 15, M³ hutumia muda sahihi badala yake, ambao huukagua mtandaoni, na hukujulisha hivyo. Hesabu ya kushuka hadi mkutano, kipima muda cha mkutano, muziki wa chinichini, vitendo vya kiotomatiki vya Zoom na mwonekano wa mbali hufuata muda huo. Hakuna kitu cha kufanya, na M³ kamwe haibadilishi saa yenyewe ya kompyuta.

Ikiwa saa ni mbali zaidi, tarehe, muda au eneo la saa hazijawekwa sawa: M³ hukujulisha hivyo, na hutumia saa ya kompyuta. Bila muunganisho wa intaneti, M³ hutumia pia saa ya kompyuta.

Mpangilio huu hutumiwa na wasifu wote, hivyo umewekwa alama **Wasifu wote**. Katika Mipangilio ya M³, upo kwenye kadi ya **Mapendeleo ya jumla**.

**Chaguo-msingi**: `true`

### Eneo Hatari {#danger-zone}

:::warning Onyo

Mipangilio hii inapaswa kubadilishwa tu ikiwa unaelewa athari zake.

:::

Mpangilio wa uharakishaji wa michoro ulio hapa chini hutumiwa na wasifu wote, hivyo umewekwa alama **Wasifu wote**. Katika Mipangilio ya M³, upo kwenye kadi ya **Mapendeleo ya jumla**.

#### URL ya Msingi {#base-url}

<!-- **Setting**: `baseUrl` -->

Kikoa cha msingi kinachotumiwa kupakua machapisho na media.

**Chaguo-msingi**: `jw.org`

#### Uharakishaji wa Michoro {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Chagua jinsi M³ inavyotumia GPU kwenye kompyuta hii. Huu ni mpangilio wa kompyuta nzima, si wa wasifu mmoja, na kuubadilisha kunahitaji kuanzisha upya. Ni salama kuubadilisha: chagua hali inayofanya kazi vizuri zaidi kwenye kompyuta hii.

**Chaguo**:

- **Uharakishaji kamili**: kila kitu huchorwa na kusimbuliwa na GPU. Utendaji bora; tumia hii usipoona hitilafu za michoro.
- **Kiolesura cha programu, video kwa maunzi**: kiolesura huchorwa kwenye CPU huku usimbuaji na uonyeshaji wa video vikibaki kwenye GPU. Huifanya video iende laini, lakini kusogeza ukurasa na kuhamisha madirisha kunaweza kuwa polepole zaidi. Hili ndilo suluhisho linalopendekezwa kwa hitilafu za michoro, kumulika au skrini nyeusi.
- **Kwa programu tu**: haitumii GPU kabisa. Chaguo la polepole zaidi kwa video; litumie tu ikiwa hali nyingine bado zinaonyesha matatizo.

**Chaguo-msingi**: Uharakishaji kamili

#### Zima Kikumbusho cha Uharakishaji wa Maunzi {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Ficha kikumbusho kwamba hali ya michoro ya programu imewashwa. Kikumbusho huelekeza kwenye mpangilio wa michoro, ambapo uharakishaji unaweza kuwashwa tena.

**Chaguo-msingi**: `false`

#### Zima Upakuaji wa Media {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Zima kabisa upakuaji wa media kiotomatiki. Tumia hili tu kwa wasifu ambao utatumika kwa matukio maalum au mipangilio mingine maalum.

**Chaguo-msingi**: `false`

## Vidokezo vya Usanidi Bora {#configuration-tips}

### Kwa Watumiaji Wapya {#new-users}

1. Anza na mwongozo wa usanidi ili kusanidi mipangilio ya msingi
2. Washa “Wezesha uchezaji wa media” ili kufikia vipengele vya uwasilishaji
3. Sanidi ratiba ya mkutano wako kwa usahihi
4. Sanidi miunganisho ya OBS ikiwa unatumia mikutano mseto

### Kwa Watumiaji wa Kina {#advanced-users}

1. Tumia folda inayoshirikiwa ili kuongeza media kutoka hifadhi ya wingu, kama vile Dropbox au OneDrive
2. Wezesha kuhamisha media kiotomatiki kwa ajili ya nakala rudufu
3. Sanidi njia za mkato za kibodi kwa utendaji bora
4. Sanidi miunganisho ya Zoom kwa kushiriki skrini kiotomatiki

### Uboreshaji wa Utendaji {#performance-optimization}

1. Hifadhi video za kitabu cha nyimbo kwenye kache kwa utendaji bora
2. Tumia azimio la juu zaidi linalofaa kwa mahitaji yako
3. Sanidi kufuta kache kiotomatiki ili kudhibiti nafasi ya diski
4. Zingatia mpangilio wa muunganisho wenye kikomo cha data ikiwa una kipimo cha data kikomo

### Kutatua Matatizo {#settings-guide-troubleshooting}

- Ikiwa media haipakui, angalia mipangilio ya ratiba ya mkutano wako
- Ikiwa miunganisho ya OBS haifanyi kazi, hakiki mipangilio ya bandari na nenosiri
- Ikiwa utendaji ni wa polepole, jaribu kuwezesha kache ya ziada au kupunguza azimio
- Ikiwa unakumbana na matatizo ya lugha, angalia mipangilio ya lugha ya kiolesura na ya media
- Ikiwa washiriki wa Zoom hawasikii sauti ya media, sanidi mipangilio ya Sauti Asili ya Zoom au tumia “Share Computer Sound”
- **Kidokezo**: Fikiria kutumia miunganisho ya Zoom badala ya OBS Studio kwa ushughulikiaji rahisi wa sauti
