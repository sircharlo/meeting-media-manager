# Sättete juhend {#settings-guide}

See põhjalik juhend selgitab kõiki M³-s saadaval olevaid sätteid, mis on järjestatud kategooriate kaupa. Nende sättete mõistmine aitab sul M³ seadistada nii, et see vastaks täielikult sinu koguduse vajadustele.

Enamik sätteid kuulub profiilile, mida parajasti kasutad. Need vähesed sätted, mis on M³ seadetes märgitud kui **Kõik profiilid**, on kõigil profiilidel ühised: kui muudad neist ühte, muutub see kõigis profiilides.

## Üldine {#application-configuration}

### Rakenduse keel {#display-language}

<!-- **Setting**: `localAppLang` -->

Vali M³ kasutatav keel. See ei sõltu meedia allalaadimiseks kasutatavast keelest.

**Valikud**: Kõik saadaval olevad rakenduse keeled (inglise, hispaania, prantsuse jne)

**Vaikimisi**: inglise keel

### Tume režiim {#dark-mode}

<!-- **Setting**: `darkMode` -->

Kontrolli M³ välimuse teemat.

**Valikud**:

- Vaheta automaatselt vastavalt süsteemi eelistustele
- Kasuta alati tumedat režiimi
- Kasuta alati heledat režiimi

**Vaikimisi**: Auto

### Nädala esimene päev {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Määra, millist päeva tuleks seadete kuupäevaväljadel, näiteks ringkonnaülevaataja külastuse kuupäeva juures, pidada nädala esimeseks päevaks. Akna ülaosas olev kalender näitab nädalaid alati esmaspäevast pühapäevani, nagu kestavad ka koosolekunädalad.

**Valikud**: pühapäevast laupäevani

**Vaikimisi**: esmaspäev

### Kuupäeva vorming {#date-format}

<!-- **Setting**: `localDateFormat` -->

Rakenduses kuupäevade kuvamiseks kasutatav formaat.

**Näiteks**: D MMMM YYYY

**Vaikimisi**: D MMMM YYYY

### Automaatne käivitamine sisselogimisel {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Käivita M³ automaatselt kui arvuti käivitub.

**Vaikimisi**: `väljas`

## Koguduse koosolekud {#congregation-meetings}

### Koguduse nimi {#congregation-name}

<!-- **Setting**: `congregationName` -->

Koguduse nimi. Seda kasutatakse organiseerimiseks ja kuvamiseks.

**Vaikimisi**: tühi (tuleb määrata seadistamise ajal)

### Meedia keel {#meeting-language}

<!-- **Setting**: `lang` -->

Meediafailide allalaadimise peamine keel. See peaks vastama koguduse koosolekutel kasutatavale keelele.

**Valikud**: Kõik Jehoova tunnistajate ametlikul veebisaidil kättesaadavad keeled

**Vaikimisi**: inglise keel (Eng)

### Teisene meedia keel {#fallback-language}

<!-- **Setting**: `langFallback` -->

Teine keel, mida kasutatakse, kui meedia ei ole kättesaadav esimeses keeles.

**Valikud**: Kõik Jehoova tunnistajate ametlikul veebisaidil kättesaadavad keeled

**Vaikimisi**: Tühi

### Kohalik keelevariant {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Mõned videod on saadaval ka meedia keele piirkondlikus variandis, näiteks Kanada prantsuse keeles prantsuse keele jaoks. See seade valib selle variandi ja kuvatakse ainult siis, kui meedia keelel on variant olemas.

Kui video on variandis saadaval, kasutab M³ seda versiooni, kui see on tavalisest versioonist sama pikk: siis on see sama film, oma heliribaga. Kui need kaks pole sama pikad, võib variandi versioon olla video vanem või uuem väljaanne, seega jätab M³ tavalise versiooni alles ja märgib video meedialoendis oranži nupuga. Klõpsa sellel, et võrrelda mõlemat versiooni kõrvuti, mõlemast samadel hetkedel võetud piltidega, ja valida, millist kasutada. M³ jätab selle valiku selle video jaoks meelde.

Kui kohalik versioon on sama film (või valitud käsitsi), otsib M³ esmalt seda, seejärel meedia keelt ja seejärel teisest meedia keelt. Vastasel juhul otsib M³ esmalt meedia keelest, seejärel variandist ja seejärel teisesest meedia keelest.

**Valikud**: Automaatne, üks meedia keele variantidest või Mitte ükski. Automaatne valib arvuti piirkonna variandi selle ajavööndi ja piirkondlike seadete järgi. Arvuti asukohta ei otsita ega saadeta kuhugi.

**Vaikimisi**: uutes profiilides automaatne, enne selle seade olemasolu loodud profiilides mitte ükski

### Nädalasisene koosoleku päev {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Nädala päev, mil toimub nädalasisene koosolek.

**Valikud**: pühapäevast laupäevani

**Vaikimisi**: tühi (tuleb määrata seadistamise ajal)

### Nädalasisene koosoleku aeg {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Nädalasisese koosoleku algusaeg.

**Formaat**: HH:MM (24-tundi)

**Vaikimisi**: tühi (tuleb määrata seadistamise ajal)

### Nädalavahetuse koosoleku päev {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Nädala päev, mil toimub nädalavahetuse koosolek.

**Valikud**: pühapäevast laupäevani

**Vaikimisi**: tühi (tuleb määrata seadistamise ajal)

### Nädalavahetuse koosoleku aeg {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Nädalavahetuse koosoleku algusaeg.

**Formaat**: HH:MM (24-tundi)

**Vaikimisi**: tühi (tuleb määrata seadistamise ajal)

### Ringkonnaülevaataja külastusnädal {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Nädal, millal toimub järgmine ringkonnaülevaataja külastus.

**Formaat**: MM/DD/YYYY

**Vaikimisi**: Tühi

### Mälestusõhtu kuupäev {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Järgmise mälestusõhtu kuupäev.

**Formaat**: MM/DD/YYYY

**Vaikimisi**: laaditakse alla regulaarselt

### Koosoleku aegade muudatused {#meeting-schedule-changes}

Need seaded võimaldavad seadistada ajutisi muudatusi koosolekute ajakavas:

- **Muutmise kuupäev**: Millal muutus jõustub
- **Ühekordne muudatus**: kas tegemist on püsiva või ajutise muudatusega
- **Uus nädalasisese koosoleku päev**: uus päev nädalasiseseks koosolekuks
- **Uus nädalasisese koosoleku aeg**: uus aeg nädalasiseseks koosolekuks
- **Uus nädalavahetuse koosoleku päev**: uus päev nädalavahetuse koosolekuks
- **Uus nädalavahetuse koosoleku aeg**: uus aeg nädalavahetuse koosolekuks

### Koosolekute ajakava automaatsed uuendused {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Kui see funktsioon on sisse lülitatud, kontrollib M³ regulaarselt Jehoova tunnistajate ametlikku veebisaiti koosolekute kuupäevade ja kellaaegade muudatuste suhtes ning uuendab profiili automaatselt.

See toimib ainult nende profiilide puhul, mis on lisatud koguduse otsingu abil ja mille koguduse nime ei ole käsitsi muudetud. Kui sünkroniseerimine lülitati välja koguduse nime muutumise tõttu, kasuta valikut **Luba ajakava sünkroniseerimine**, et profiil uuesti ühendada.

#### Luba ajakava sünkroniseerimine {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Seob praeguse profiili uuesti koguduse otsinguga, et koosolekupäevade ja -aegade automaatsed uuendused saaksid jätkuda. Kuvatakse ainult siis, kui koguduse nime on käsitsi muudetud, sest just see katkestab seose.

#### Värskenda koosolekute ajakava {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sünkroniseeri praegune ja tulevane koosolekute ajakava käsitsi ametliku veebisaidi andmetega.

### Abi Zoomi seadistamisel kaugosalejate jaoks {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Seda, kes esitab osa Zoomi kaudu, näeb teleris Zoomi aknas, mis on tavaliselt meediaakna taha peidetud: selle näitamiseks peida meediaaken. Enne iga koosolekut küsib M³, kas keegi esitab sel päeval mõne osa Zoomi kaudu (enne nädalavahetuse koosolekut, kas kõneleja esineb Zoomi kaudu). Kui jah, aitab see Zoomi akna teleris valmis seada: see peidab hetkeks meediaakna, et saaksid kontrollida, kas Zoomi aken on teleris ja täidab kogu ekraani, ütleb, kuidas aken täisekraanile panna, kui see ekraani ei täida (tee Zoomi akna keskel topeltklõps), näitab meediaakent uuesti Zoomi akna peal, juhib tähelepanu nuppudele, millega meediaakent peita ja näidata, kui on aeg Zoomi akent näidata, ning annab siis teada, kui kõik on valmis.

Kui Zoomi seade **Meeting window view** on väärtusel **Dual window**, näitab Zoom osalejaid teises aknas, mis võib teleris püsima jääda. Kui [Zoomi koosolekuhaldur](#zoom-meeting-manager) on sisse lülitatud, liigutab M³ ka selle akna teleriekraanile ja paneb selle sinu eest täisekraanile.

M³ küsib iga koosoleku kohta ühe korra, alates veidi rohkem kui tund enne koosoleku algust kuni selle alguseni, ja ainult siis, kui meediaaken täidab terve eraldi ekraani. Küsimuse väljalülitamiseks vali **Ära enam küsi** ja seejärel **Lülita välja**.

Pärast vastust **Jah** küsib M³ ka, milliseid osi esitatakse Zoomi kaudu, ja lisab igaühe jaoks meedialoendisse sammud **Peida meediaaken** ja **Näita meediaakent**: vaata jaotist [Zoomi osade sammud](/user-guide#zoom-part-steps). Saad ka oma brauseris [Zoomi seadistust proovida](/zoom-display-setup-demo).

**Vaikimisi**: `lubatud`

## Meedia & taasesitamine {#media-retrieval-and-playback}

### Mõõdetav ühendus {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Luba see, kui kasutad piiratud andmesidet, et vähendada andmekasutust.

**Vaikimisi**: `väljas`

### Meedia esitamine {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Luba meedia esitamise funktsioon. See on vajalik, kui soovid esitada meediafaile teisel monitoril.

**Vaikimisi**: `väljas`

#### Luba meedia eelvaade {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Näita meediaakna reaalajas eelvaadet pildi või video kuvamise ajal.

**Vaikimisi**: `lubatud`

#### Alusta taasesitust pausitud olekus {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Alusta videote taasesitamist pausi seisundis, kui taasesitus algab.

**Vaikimisi**: `väljas`

### Taustamuusika {#settings-guide-background-music}

#### Luba taustamuusika {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Luba taustamuusika esitamise funktsioon.

**Vaikimisi**: `lubatud`

#### Automaatne taustamuusika {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Käivita taustamuusika automaatselt, kui M³ käivitub, kui see on asjakohane.

**Vaikimisi**: `lubatud`

#### Taustamuusika lõpp {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Mitu sekundit enne koosoleku algust taustamuusika lõppeb.

**Vahemik**: 0–300 sekundit

**Vaikimisi**: 60 sekundit

#### Taustamuusika helitugevus {#music-volume}

<!-- **Setting**: `musicVolume` -->

Taustamuusika helitugevus (1–100%).

**Vaikimisi**: 100%

### Taasesituse ja allalaadimise valikud {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Luba meediaakna üleminekud {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Luba üleminekuga varjamine või näitamine meediaaknas.

**Vaikimisi**: `lubatud`

#### Luba taasesituskiiruse reguleerimine {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Võimaldab heli- ja videomaterjali taasesituskiiruse reguleerimist meediaelemendi kontekstimenüüst.

**Vaikimisi**: `väljas`

#### Peida meedia logo {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Peida logo meediaaknas.

**Vaikimisi**: `väljas`

#### Maksimaalne resolutsioon {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Allalaaditud meediafailide maksimaalne resolutsioon.

**Valikud**: 240p, 360p, 480p, 720p, 1080p

**Vaikimisi**: 720p

#### Kaasa trükitud meediafialid {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Kaasa trükitud väljaannete meedia allalaadimiste hulka.

**Vaikimisi**: `lubatud`

#### Ära kaasa allmärkusi {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Võimaluse korral jäta allmärkuste pildid meedia allalaadimistest välja.

**Vaikimisi**: `väljas`

#### Jäta välja täiendavad Vahitorni-uurimise videod {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Ära lisa videoid, millele viidatakse Vahitorni-uurimise lõikudes.

**Vaikimisi**: `väljas`

#### Välista koguduse piibliuurimise videod {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Vali väljaanded, mille viidatud videoid koguduse piibliuurimise ajal ei näidata. Otsi väljaande pealkirja või tähise järgi.

**Vaikimisi**: Walk Courageously With God (`wcg`)

#### Ära kaasa meediat „Keskendu ettelugemisele ja õpetamisele“ brošüürist {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Ära kaasa meediafaile „Keskendu ettelugemisele ja õpetamisele“ (th) brošüürist allalaadimiste hulka.

**Vaikimisi**: `lubatud`

### Subtiitrid {#subtitles}

#### Luba subtiitrid {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Luba subtiitrid meedia taasesitamisel.

**Vaikimisi**: `väljas`

#### Subtiitrite keel {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Subtiitrite keel (võib erineda meedia keelest).

**Valikud**: Kõik Jehoova tunnistajate ametlikul veebisaidil kättesaadavad keeled

**Vaikimisi**: Tühi

### Vahemälu haldamine {#cache-management}

#### Laulude videofailide vahemälu {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Salvesta kõik laulikuvideod parema jõudluse huvides eelnevalt vahemällu. Pea meeles, et see suurendab meedia vahemälu mahtu.

**Vaikimisi**: `väljas`

#### Vahemälu kaust {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Kohandatud asukoht vahemällu salvestatud meediafailide hoidmiseks.

**Vaikimisi**: Süsteemi vaikimisi valitud asukoht

#### Luba vahemälu automaatne kustutamine {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Kustuta automaatselt vanad vahemällu salvestatud failid, et säästa kettaruumi.

**Vaikimisi**: `lubatud`

### Pinyini laulupealkirjad {#pinyin-song-titles}

#### Eelista pinyini laule {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Kui pinyini laulude kaustast leitakse koosolekulaulu pinyini versioon, kasutatakse seda tavalise laulu asemel.

**Vaikimisi**: `väljas`

#### Pinyini laulude kaust {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Kaust, mis sisaldab pinyini videolaule (nt `sjjm_s-Pi_CHS_066_r720P.mp4`). Kui leitakse koosolekulaulu numbrile vastav pinyini fail, esitatakse see tavalise laulu asemel.

**Vaikimisi**: Tühi

### Meedia eksport {#settings-guide-media-export}

#### Luba meedia automaatne eksport {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Ekspordi meediafailid automaatselt määratud kausta.

**Vaikimisi**: `väljas`

#### Meedia ekspordi kaust {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Kaust, kuhu meediumifailid automaatselt eksporditakse.

**Vaikimisi**: Tühi

#### Salvesta failid MP4-vormingus {#convert-files-to-mp4}

**Sätted**: `convertFilesToMp4`

Salvesta eksporditud meediafailid MP4-vormingusse, et saavutada parem ühilduvus.

**Vaikimisi**: `väljas`

### Jagatud kaust (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Need seaded on kategoorias **Koostöö**.

M³ saab lisada sinu koosolekutele meediat kaustast, mida hoiab sünkroonis pilvesalvestusrakendus, näiteks Dropbox, OneDrive, iCloud Drive või Google Drive. See on kasulik, kui teised valmistavad oma osade jaoks meediat ette ja jagavad seda sinuga või kui M³ on kasutusel rohkem kui ühes arvutis. Sobib ka kaust selles arvutis või sinu võrgus.

M³ loob jagatud kausta sisse iga eesseisva koosoleku jaoks kausta, mille nimi on koosoleku kuupäev kujul aasta-kuu-päev, millele järgneb nädalapäev (näiteks `2026-03-25 Kolmapäev`). Pane fotod, videod, helifailid või JW Library esitusloendid koosoleku kausta ja need lisatakse automaatselt selle koosoleku meedialoendisse. Mõne muu päeva jaoks failide lisamiseks loo selle jaoks samamoodi nimetatud kaust. Kõike muud jagatud kaustas eiratakse.

:::tip Nõuanne

Loo uus kaust, mida kasutad ainult selleks, näiteks „Koosoleku meedia“, ja määra pilvesalvestusrakenduses, et see oleks alati selles arvutis olemas (sageli nimetatakse seda „võrguühenduseta saadaval“), et failid oleksid enne koosoleku algust valmis.

:::

#### Lisa meediat jagatud kaustast {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Lisa jagatud kausta pandud failid automaatselt õigele koosolekule.

**Vaikimisi**: `väljas`

#### Jagatud kaust {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Kaust, kust meediat lisatakse. Seadistusviisard pakub selle sinu eest seadistamist.

**Vaikimisi**: Tühi

#### Kustuta möödunud koosolekute kaustad {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Kui nädal on läbi, kustuta selle nädala kuupäevadega kaustad koos neis olevate failidega, et jagatud kaust püsiks korras. Kuna kaust on jagatud, kustutatakse need ka kõigi teiste jaoks, kes seda kasutavad. Lülita see välja, kui soovid need alles jätta.

**Vaikimisi**: `lubatud`

## Koosoleku taimer {#meeting-timer}

### Luba koosoleku taimer {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Luba eraldi taimeri akna kasutamine koosoleku osade ajastamiseks. Taimer on beetafunktsioon ja seda tuleks lubada ainult heakskiidu korral.

**Vaikimisi**: `väljas`

### Taimeriakna käitumine {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Määra, kas ajastuse aken avatakse automaatselt, kas osalejate taimerid loevad vaikimisi üles või alla, kas kell kasutab 12- või 24-tunnist ajavormingut ning kas ajastuse hetkeväärtus kuvatakse tegevusala ajastuse nupul.

### Kell {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Vali, kuidas kell näitab kellaaega taimeri aknas ja kaugkuval:

- **Näita kellal AM/PM**: näitab kellaaja juures AM või PM. Lülita välja, et kell oleks lühem ja näitaks ainult aega. See valik on saadaval ainult siis, kui kell kasutab 12-tunnist vormingut.
- **Näita kellal sekundeid**: näitab kellaaja sekundeid või analoogkellal sekundiosutit. Osade taimer ja loendurid näitavad sekundeid alati.

Mõlemad on vaikimisi sisse lülitatud.

Kui sekundid on näha, muudab **Näita sekundeid väiksemalt** need väiksemaks ja tuhmimaks ning tõstab need minutite kõrval üles, et tunnid ja minutid paistaksid paremini silma. See on vaikimisi välja lülitatud ega muuda analoogkella.

### Kiirjuurdepääs taimerile {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Vali, kuidas põhiaknast taimerini jõuda:

- **Kiirjuhtnupud taimeri nupu kohal hõljumisel**: kui viid hiirekursori tegevussaare taimerinupu kohale, näed ajastatavat osa ning nuppe Käivita, Paus, Peata ja Järgmine osa, ilma et peaksid avama kogu taimeri hüpikakna. Vaikimisi sisse lülitatud.
- **Näita põhiaknas taimeripaneeli**: hoiab kogu koosoleku osade loendi ja taimeri juhtnupud põhiakna paremasse serva kinnitatud paneelil alati nähtaval. Akna- ja kuvaseadete jaoks jääb täielik hüpikaken tegevussaarelt endiselt kättesaadavaks.

### Ajasta nõuanded eraldi {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Ajasta Piibli lugemise ja iga „Valmistume kuulutustööks“ osa järel antavate nõuannete minut eraldi osana. Nõuanded on loetletud selle osa all, millele need järgnevad, ning **Järgmine osa** liigub õpilase osalt nõuannetele ja siis järgmise osa juurde. Nii näeb juhataja, kui palju minutist on veel jäänud, samal ajal kui õpilase enda aeg salvestatakse endiselt ajaarvestuse aruande jaoks, kus nõuanded on eraldi real.

Nõuanded kestavad alati ühe minuti. Koosoleku ajakava, planeeritud algusajad ja graafikust ees või maas olemise näidik jäävad samaks nagu siis, kui see seade on välja lülitatud.

**Vaikimisi**: `väljas`

### Taimeri kaugkuva {#timer-remote}

Taimeri kaugkuva on nüüd [kaugkuva](#remote-view), millel on seadetes oma jaotis: lisaks taimerile saab see näidata tagasilugemist koosoleku alguseni ja Zoomis tõstetud käsi. Profiilides, kus taimeri kaugkuva oli sisse lülitatud, on kaugkuva sisse lülitatud ja näitab taimerit samas pordis. Tahvelarvuti seotakse koodiga ainult üks kord (vt [Seadmete sidumine](#remote-view-pairing)).

### Taimeri kuvamisvormingud {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Vali kellaaja ja tagasilugemistimeri jaoks analoog- või digitaalne kuvamisviis. Tagasilugemise hoiatusnäidik võib viimasel minutil muuta analoogse tagasilugemise ringi hoiatusvärviks.

Loendurivorming **Analoogkell ajakaarega** näitab osa järelejäänud aega analoogkella sihverplaadil sektorina minutiosutist kuni kavandatud lõpuni, nii et ühe pilguga näed nii kellaaega kui ka järelejäänud aega. Ületatud aeg kuvatakse teise sektorina ajaületuse värviga. See kehtib ka koosolekueelse loenduse kohta ja töötab ka ülespoole loendamise režiimis.

### Koosoleku taimer ja ajakava staatus {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Näita enne planeeritud koosolekuid tagasiarvestust ja vajaduse korral ka seda, kas koosolek on graafikust ees või maha jäänud. Koosoleku alguseni jäänud aeg kuvatakse ainult taimeri ekraanil, mitte peamises meediaaknas.

### Lühenda hilja alanud uurimist {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

Allapoole loendamise režiimis kestab koguduse piibliuurimise ja Vahitorni-uurimise tagasilugemine kuni nende planeeritud lõpuajani, nii et hilja alanud uurimist lühendatakse ja koosolek saab siiski õigel ajal lõppeda. Näiteks 5 minutit hiljem alanud uurimine saab 30 minuti asemel 25 minutit. Õigel ajal või varem alanud uurimine saab kogu oma aja: see ei ole kunagi planeeritust pikem. Teised osad saavad alati kogu oma aja.

Ilma selle seadeta saab uurimine kogu oma aja, ükskõik kui hilja see algab, välja arvatud juhul, kui muudad taimeri hüpikaknas selle lõpuaega. Seal muudetud lõpuaega kasutatakse alati, olenemata sellest, kas see seade on sisse või välja lülitatud.

**Vaikimisi**: `väljas`

### Taimeri välimus ja üle aja minek {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Saad kohandada taimeri teksti suurust ja värve ning seadistada üle aja näitajaid, nagu näiteks vahelduvad värvid, vilkumine ja ainult möödunud üle aja kuvamine loendamisrežiimis.

Võimalikult suurte numbrite jaoks vali sätte **Taimeri suurus** väärtuseks **Täida aken**. Kellaaeg, osade taimer ja loendur on siis nii suured, kui taimeri aken võimaldab, olenemata akna suurusest.

## Kaugkuva {#remote-view}

### Kaugkuva {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Kui see on sisse lülitatud, pakub M³ sinu kohalikus võrgus ainult vaatamiseks mõeldud ekraani kõnepuldi juures olevale tahvelarvutile või telefonile, et kõneleja näeks aega, ilma et see oleks koguduse ekraanil või Zoomi jagamises. Kõik juhtnupud jäävad M³-sse ja seda näevad ainult [seotud seadmed](#remote-view-pairing).

Igal asjal, mida see näitab, on oma seade:

- **Näita koosoleku taimerit**: ajastatav programmiosa, järelejäänud aeg ja üleaeg koosoleku ajal. Seda pakutakse ainult siis, kui koosoleku taimer on sisse lülitatud.
- **Näita tagasilugemist koosoleku alguseni**: enne koosolekut tagasilugemine selle algusajani, koosolekute ajakava järgi. **Alusta tagasilugemist nii mitu minutit enne** määrab, millal see ilmub.
- **Näita Zoomis tõstetud käsi**: Zoomi osalejad, kelle käsi on tõstetud, selles järjekorras, nagu nad käe tõstsid (Windows). Kuni Zoomi koosolekuhalduri [tõstetud käte abiline](#zoom-meeting-manager-hand-alert) pole sisse lülitatud, on see hall ning selle juures on link seadele, mis tuleb esmalt sisse lülitada.
- **Näita tõstetud käsi alati loendina**: näitab neid tõstetud käsi taimeri kõrval nummerdatud loendis ka ilma **fookusvaateta** ning ilma pildi või videota, suure kollase käe ja nimede rea asemel. Vaikimisi välja lülitatud. Seda pakutakse ainult siis, kui **Näita Zoomis tõstetud käsi** on sisse lülitatud ja **Fookusvaade**, mis loetleb need alati, on välja lülitatud.
- **Näita meediaakent** (beeta): pildid ja videod, mida meediaaken näitab (vt [Meediaaken](#remote-view-media)).

Kui muud näidata pole, näitab ekraan kellaaega. Kui **Hoia ekraan sees** on sisse lülitatud (vaikimisi sees), hoiab leht seadme ekraani avatud olles ärkvel, et kõnepuldi juures olev tahvelarvuti programmiosa keskel lukku ei läheks ega tumeneks. See seatakse siin, M³-s, mitte seadmes. Kui brauser ei luba seda lehe tavalisel HTTP-aadressil, esitab see ekraani sisselülitamiseks vaikse video.

**Vaikimisi**: `väljas`; sisse lülitatuna näidatakse taimerit, tagasilugemist (alates 10 minutist enne) ja tõstetud käsi.

### Meediaaken (beeta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Näitab pilti või videot, mida meediaaken näitab, et kõneleja näeks seda, mida kogudus näeb, video puhul koos järelejäänud ajaga. Laulu puhul näitab see pealkirja ja järelejäänud aega. Taimer liigub kõrvale kaardile, tõstetud käed selle alla, ja püsti hoitud telefonis on kõik üksteise all. Kui midagi muud ei näidata, täidab meedia kogu ekraani.

Seade esitab faili ise, vaigistatult, nii et see arvuti ei tee lisatööd: pilt järgib M³-i, kui seda suurendatakse ja liigutatakse, ja video algab siis, kui see meediaaknas päriselt mängima hakkab, ning järgib seejärel M³ asukohta ja kiirust. Seade hoiab end M³ kellaga kooskõlas, mõõtes võrgu viivitust, nii et video ei jää maha selle aja võrra, mis kulub sinna jõudmiseks; väike erinevus tasandatakse veidi kiirema või aeglasema esitamisega ja üle poolesekundiline erinevus hüppega. M³ teavitab seadet ainult siis, kui midagi muutub (esitus, paus, peatamine, kiirus, hüpe teise kohta), ja kontrollib video asukohta iga 5 sekundi järel. Meediaaknas näidatavat veebisaiti seadmes ei näidata. Iga fail on kättesaadav ainult seotud seadmetele, selle jaoks loodud aadressil, mis lakkab töötamast kohe, kui faili enam ei näidata. Seade, mis ei suuda video vormingut esitada, näitab selle asemel pealkirja ja järelejäänud aega.

**Vaikimisi**: `väljas`.

### Fookusvaade {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Näitab aega lihtsa aja asemel suures edenemisrõngas: sinakasroheline, kuni aega on küllalt, kollane viimasel minutil ja seejärel punane koos üleajaga (`+02:18`). Selle kõrval on loetletud tõstetud käed nende tõstmise järjekorras, neli esimest nimega ja ülejäänud arvuna, ning iga uue käe puhul ilmub mõneks sekundiks riba „Käsi tõstetud“.

**Vaikimisi**: `lubatud`

### Seadmete sidumine {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Tahvelarvuti või telefon tuleb üks kord siduda, enne kui see kaugkuva näeb; seni näeb see ainult ekraani, mis küsib koodi. Tegevussaarel olev kaugkuva nupp (või siin **Seo seade**) avab kaugkuva hüpikakna QR-koodi, avatava aadressi ja 6-kohalise koodiga:

- Skanni QR-kood seadme kaameraga ja see seotakse kohe.
- Või ava aadress seadme brauseris ja sisesta kood. Kood muutub iga minuti järel ja eelmine töötab veel ühe minuti.

Koodid töötavad ainult siis, kui see hüpikaken on M³-s avatud. Pärast 5 vale koodi ühe minuti jooksul peab seade minuti ootama ja M³ hoiatab sind, kui keegi proovimist jätkab. Seotud seade jäetakse selles arvutis meelde ja järgmisel korral ühendub see ise. Samas hüpikaknas on loetletud seotud seadmed ja need, mis on praegu ühendatud, ning seal saad neid ümber nimetada või mõne unustada, mis katkestab kohe selle ühenduse. Seade, mis pole 90 päeva jooksul ühendunud, unustatakse.

Kui **Näita sidumisekraani enne iga koosolekut** on sisse lülitatud, avab M³ koosolekupäevadel selle hüpikakna ise pärast Zoomi samme ja laulude kontrolli, välja arvatud juhul, kui mõni seotud seade on sel päeval juba ühendunud.

iPadis või iPhone’is hoiab avakuvale lisatud kaugkuva oma andmeid Safarist eraldi: seo see sealt, sisestades koodi.

**Vaikimisi**: `sees` (näidatakse enne iga koosolekut)

### Port ja võrk {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Võrguport, mille kaudu kaugkuva pakutakse. Muuda seda ainult siis, kui mõni teine programm seda juba kasutab. Seadmes avatavad aadressid on loetletud selle sätte all koos kopeerimisnupuga, esimesena see, millega see arvuti võrgus on (mitte virtuaalse adapteri oma, nagu WSL-i, virtuaalmasina või VPN-i oma).

Kui leht avaneb selles arvutis, kuid mitte tahvelarvutis, blokeerib seda tõenäoliselt Windowsi tulemüür. Windows küsib ainult ühe korra, kas M³ võib ühendusi vastu võtta, ja kui see küsimus suleti või M³ lubati ainult privaatvõrkudes, samal ajal kui arvuti võrk on avalik, blokeerib see edasi ilma uuesti küsimata. Windowsis hoiatab M³ selle eest aadresside all ning nupp **Luba Windowsi tulemüüris** laseb lehe läbi pärast seda, kui Windows on küsinud administraatori luba. Microsoft Store'i versioon lubab selle juba installimisel.

**Vaikimisi**: `8787`

## Koostöö {#integrations}

Selles kategoorias on ka [jagatud kausta](#settings-guide-folder-monitoring) seaded, et lisada meediat Dropboxist, OneDrive'ist, iCloud Drive'ist või Google Drive'ist.

### Koostöö Zoomiga {#settings-guide-zoom-integration}

#### Luba Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Luba Zoom-koosolekute koostöö funktsioonid.

**Vaikimisi**: `väljas`

#### Ekraani jagamise kiirklahvid {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Klaviatuuri kiirklahv Zoomi ekraani jagamise käivitamiseks.

**Vaikimisi**: Tühi

#### Keskendu automaatselt meediaaknale {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Too meediaaken automaatselt fookusesse, kui ekraani jagamine Zoomis algab. Tavaliselt pole see vajalik, kuid mõnes süsteemis võib see aidata, kui meediaaken kaotab pärast ekraani jagamise algust sageli fookuse.

**Vaikimisi**: `väljas`

### Zoomi koosolekuhaldur {#zoom-meeting-manager}

Zoomi koosolekuhaldur (beeta, ainult Windows) juhib sinu eest iga koosoleku eel ja järel Zoomi töölauarakendust. Selle seadistusabiline, mida pakutakse funktsiooni sisselülitamisel, juhendab sind läbi iga automatiseeritud toimingu.

#### Kui M³ juhib Zoomi {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom ei paku korralikku automatiseerimisliidest, seega juhib M³ Zoomi rakendust selle hõlbustusliidese kaudu, mis töötab hiirt liigutamata, isegi siis, kui Zoom on oma tööriistariba peitnud. Zoom toob siiski oma akna hetkeks esiplaanile, kui M³ selle nuppe vajutab, ja hiir liigub ainult viimase abinõuna, kui Zoom ei reageeri ühelegi muule viisile. Alati, kui M³ Zoomi juhib, katab see oma akna teatega „M³ juhib Zoomi“, mis nimetab käimasoleva toimingu, ja nupuga **Tühista see automatiseeritud toiming**. Sama teadet näidatakse ka seadistusabilise kontrollide ja enesetesti ajal. Üldine kiirklahv (vaikimisi `Ctrl+Alt+Escape`), mis on aktiivne ainult automatiseeritud toimingu ajal, tühistab selle ükskõik kust, isegi kui fookus on Zoomil. Tühistamine peatab M³ kohe; Zoom võib seejärel jääda pooleli, seega kontrolli seda.

**Vaikimisi**: `Ctrl+Alt+Escape`

#### Tõstetud käte abiline {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Koosoleku ajal jälgib M³ iga sekund Zoomi osalejate loendit, et näha tõstetud käsi. Kui sa Zoomis jagad, peidab Zoom oma koosolekuakna ja koos sellega ka loendi: siis avab M³ loendi Zoomi jagamise tööriistaribalt eraldi aknas, et seda edasi lugeda. Kui keegi tõstab käe, saad M³ teate kaudu ühe klõpsuga selle osaleja **mikrofoni sisse lülitada** ja pärast tema rääkimist teise klõpsuga **ta uuesti vaigistada ja käe langetada**. Tegevussaare Zoomi nupp loetleb tõstetud käed samade nuppudega. Iga toiming läheb Zoomis selle osaleja enda reale tema täpse nime järgi; kui kahel osalejal on sama nimi, ei puutu M³ kumbagi.

Kui [koosoleku taimer](#meeting-timer) on sisse lülitatud, ilmub juhataja jaoks taimeri ekraanile ka suur käsi koos osaleja nimega ning taimeri ja Zoomi hüpikakende nupp **Käetõstmise märguanne** näitab seda käsitsi. See osa vajab taimeri ekraani; teated ja nupud töötavad ka ilma selleta.

Zoom märgib tõstetud käsi oma keeles, seega peab M³ esmalt selgeks õppima, kuidas: kui sinu koosolek on Zoomis avatud, klõpsa **Ava seadistusabiline** ja seejärel selle tõstetud käte sammus **Tõsta ja langeta minu käsi**. M³ tõstab sinu enda käe, loeb, kuidas Zoom seda osalejate loendis märgib ja milline menüükäsk selle langetab, ning langetab selle siis uuesti.

**Vaikimisi**: `väljas`

#### Akende paigutus {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ saab panna Zoomi koosolekuakna ja oma peaakna sinu ekraanidel sinna, kuhu soovid. Seadistusabiline küsib kahe sammuga, kuhu, ja siinne nupp **Vali paigutus** avab need igal ajal uuesti:

1. Vali oma ekraanide kaardil, kus ekraanid on paigutatud nii nagu tegelikult, Zoomi koosoleku ekraan. Ekraani, mida täidab meediaaken, ei pakuta kunagi. Kui Zoomi ekraan pole see, millel on M³, vali, kas Zoom on sellel üksi või jagab seda M³-ga (siis liigub sinna ka M³).
2. Lohista selle ekraani tegelikku kuju näitaval joonisel eraldajat, et jagada ekraan M³ ja Zoomi vahel. See kinnitub tavapärastele suhetele (pool, kolmandik, veerand ja nii edasi); vabalt lohistamiseks hoia all klahvi `Alt`. Eraldaja ei tee ühtegi akent väiksemaks kui selle väikseim suurus: Zoom vajab rohkem ruumi, kui selle osalejate loend on avatud. Püstpaigutusega ekraanil on kaks akent teineteise kohal.

Kohe kui koosolek avaneb, avab M³ Zoomi osalejate loendi, kui seda palusid, ja paneb seejärel mõlemad aknad paika. Sellest hetkest hoiab see Zoomi oma kohal: kui Zoom ise oma akent liigutab või selle suurust muudab, pärast ekraani jagamist või kui osalejate loend avaneb või sulgub, paneb M³ selle tagasi. Kui liigutad Zoomi ise või muudad selle suurust, jätab M³ selle kuni järgmise koosolekuni sinna, kuhu selle panid. Iga kord, kui M³ Zoomi omal algatusel liigutab, annab teavitus sellest teada, kahe nupuga juhuks, kui see segab: **Jäta Zoom rahule** peatab selle kuni M³ taaskäivitumiseni ja **Lülita välja** lülitab akende paigutuse välja, kuni selle siin uuesti sisse lülitad. Kui ekraane ühendatakse või eemaldatakse, paigutab M³ aknad uuesti; kui Zoomi ekraani enam pole, jagab Zoom ekraani M³-ga ja M³ annab sulle sellest teada.

Kui Zoom jagab meediaakent, peidab see oma koosolekuakna koos osalejate loendiga. Kui **Näita jagamise ajal osalejate loendit** on sisse lülitatud, avab M³ siis Zoomi osalejate loendi eraldi aknas Zoomi asemel, et näeksid ikka, kes tõstab kommenteerimiseks käe. Kui selle sulged, jääb see suletuks kuni järgmise jagamiseni; Zoom sulgeb selle ise, kui jagamine lõpeb, ja selle koosolekuaken tuleb tagasi oma kohale.

Kui Zoomi seade **Meeting window view** on väärtusel **Dual window** (Zoomi vanemates versioonides **Use dual monitors**), avab Zoom teise akna (mis näitab jagatud ekraani või kõnelejat). M³ paneb selle täisekraanil meediaakna ekraanile, meediaakna taha: peida meediaaken, et seda näha, näiteks osalejate nägemiseks.

Kui **Paiguta Windowsi abil kõrvuti** on sisse lülitatud, paigutab M³ kaks akent Windowsi enda kinnitamisfunktsiooniga kõrvuti, nagu oleksid lohistanud need ekraani servadesse, seega muudab nendevahelise piiri lohistamine mõlema suurust. Selleks toob M³ iga akna hetkeks esiplaanile.

Zoomi hüpikakna nupp **Paiguta aknad** paneb igal ajal kõik tagasi paika. Akende paigutus salvestatakse iga arvuti jaoks eraldi, kuna see sõltub selle ekraanidest.

**Vaikimisi**: väljas

### Koostöö OBS Studioga {#settings-guide-obs-integration}

#### Luba OBS Studio {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Luba OBS Studio koostöö automaatseks stseenide vahetamiseks.

**Vaikimisi**: `väljas`

:::warning Oluline märkus

**Audio seadistamine vajalik**: OBS Studio koostöö toetab ainult ekraani jagamist. M³ meediafailide heli **ei edastata automaatselt** Zoomi osalejatele, kui kasutatakse OBS Studio. Sul on vaja seadistada Zoomi originaalheli seaded või kasuta funktsiooni „Jaga arvuti heli“, tagamaks, et koosoleku osalejad kuuleksid meedia heli. Täpsed heliseadete juhised leiad [kasutusjuhendist](/user-guide#audio-configuration).

**Märkus**: Zoom-koostöö kasutab Zoomi enda ekraani jagamise funktsiooni, mis töötleb heli sujuvamalt kui OBS Studio koostöö.

:::

#### OBS Studio port {#obs-port}

<!-- **Setting**: `obsPort` -->

OBS Studio WebSocketiga ühenduse loomiseks kasutatav pordi number.

**Vaikimisi**: Tühi

#### OBS Studio salasõna {#obs-password}

<!-- **Setting**: `obsPassword` -->

OBS Studio WebSocket-ühenduse salasõna.

**Vaikimisi**: Tühi

#### OBS Studio stseenid {#obs-scenes}

Määra, milliseid OBS-stseene kasutada erinevateks eesmärkideks:

- **Kaamera stseen**: Stseen, milles on näha kaamera/kõnepult
- **Meedia stseen**: Meedia kuvamiseks mõeldud stseen
- **Pildistseen**: piltide kuvamiseks mõeldud stseen (näiteks Pilt-Pildis-stseen, mis näitab nii meediat kui ka kõnelejat)

#### OBS Studio lisasätted {#obs-advanced-options}

- **Ära jaga automaatselt pilte**: lükka piltide jagamine OBS-i edasi, kuni see käivitatakse käsitsi
- **Kiirlüliti**: Lülita sisse OBS-i koostöö kiirelt sisse-/välja nupu abil
- **Vaheta stseeni pärast meediat**: naase automaatselt eelmisele stseenile pärast meediat
- **Eelmise stseeni meeldejätmine**: Eelmise stseeni meeldejätmine ja taastamine
- **Peida ikoonid**: Peida OBS-iga seotud ikoonid kasutajaliidesest
- **Salvestuse juhtnupud**: Näita juhtnuppe, millega saab M³-st OBS-i salvestust alustada ja lõpetada

:::warning Oluline märkus

**Audio seadistamine vajalik**: OBS Studio koostöö toetab ainult meedia ja stseenide vahetamist. M³ meediafailide heli **ei edastata automaatselt** Zoomi või OBS Studiosse. Videovoog töötab nagu virtuaalne kaamera ilma helita, täpselt nagu veebikaamera. Sul on vaja seadistada Zoomi originaalheli seaded või kasuta funktsiooni „Jaga arvuti heli“, tagamaks, et koosoleku osalejad kuuleksid meedia heli. Täpsed heliseadete juhised leiad [kasutusjuhendist](/user-guide#audio-configuration).

**Alternatiiv**: Kaalu Zoom-koostöö kasutamist, kuna see kasutab Zoomi enda ekraani jagamise funktsiooni, mis töötab heliga sujuvamalt.

:::

### Kohandatud sündmused {#custom-events}

#### Luba Kohandatud sündmused {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Luba kohandatud kiirklahvid, mis käivituvad, kui tuvastatakse teatud sündmus (nt meedia esitamine, pausile panemine või peatamine).

**Vaikimisi**: `väljas`

#### Kohandatud sündmuste kiirklahvid {#custom-event-shortcuts}

##### Esita meedia - kiirklahv {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Meedia mängimisel käivituv kiirklahv.

**Vaikimisi**: Tühi

##### Pausil meedia - kiirklahv {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Meedia pausil käivituv kiirklahv.

**Vaikimisi**: Tühi

##### Peata meedia - kiirklahv {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Meedia peatamisel käivituv kiirklahv.

**Vaikimisi**: Tühi

##### Viimane laul - kiirklahv {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Kiirklahv, mis käivitub, kui koosoleku ajal mängitakse viimane laul.

**Vaikimisi**: Tühi

### Koosolekute salvestused {#meeting-recordings}

#### Luba välise salvestusrakenduse integreerimine {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Luba M³ juhtida kiirklahvide abil eraldi salvestusrakendust. See ei salvesta M³-s; see saadab seadistatud kiirklahvid, kui vajutad koosoleku salvestuste hüpikaknas nuppu **Alusta salvestamist** või **Lõpeta salvestamine**.

See valik on peidetud, kui OBS-i salvestusfunktsioonid on sisse lülitatud. Kui kasutad OBS Studiot, kasuta selle asemel OBS-i integratsiooni salvestusfunktsioone.

**Vaikimisi**: `väljas`

#### Salvestamise kiirklahvid ja kaust {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Määra salvestamise alustamiseks vajalik kiirklahv, salvestamise lõpetamiseks vajalik valikuline kiirklahv ning kaust, kuhu välisrakendus salvestused salvestab. Kui peatamise kiirklahvi pole määratud, kasutab M³ uuesti käivitamise kiirklahvi. Kui kaust on seadistatud, kuvab M³ selle avamiseks nuppu.

## Kasutajaliides & kiirklahvid {#interface-shortcuts}

### Kiirklahvid {#settings-guide-keyboard-shortcuts}

#### Luba kiirklahvid {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Luba meedia juhtimiseks kohandatavad kiirklahvid.

**Vaikimisi**: `väljas`

#### Meedia esitamise kiirklahvid {#media-control-shortcuts}

Meedia esitamise kiirklahvide seadistamine:

- **Meediaaken**: ava/sulge meediaaken
- **Eelmine meedia**: Mine eelmise meediaelemendi juurde
- **Järgmine meedia**: Mine järgmise meediaelemendi juurde
- **Paus/Jätka**: Meedia esitamise paus või jätkamine
- **Peata meedia esitamine**: Peata meedia taasesitus
- **Taustamuusika lüliti**: Lülita taustamuusika sisse või välja

### Nupp meedia lisamiseks {#add-more-media-button}

#### Koosoleku jaotised nupuga „Lisa juurde meediafaile“ {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Vali, millistel koosoleku jaotistel on oma nupp enda meedia lisamiseks, lisaks ülemise tööriistariba nupule „Lisa meediafail“, mis töötab alati kõigi jaotiste puhul.

**Vaikimisi**: avalik kõne, „Kristlik eluviis“, ringkonnaülevaataja külastus ja kohandatud jaotised

#### Nupu „Lisa juurde meediafaile“ kompaktne režiim {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Näita jaotiste päistes nupu „Lisa juurde meediafaile“/„Lisa laul“ asemel ainult ikooni. Kui see on välja lülitatud, kuvatakse nupul ikooni kõrval ka tekst, kui ruumi on piisavalt.

**Vaikimisi**: `lubatud`

### Meedia lohistamiskäepide {#media-drag-handle}

#### Näita meediaelementidel lohistamiskäepidemeid {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Näita igal meediaelemendil väikest käepidet, mille abil saab elemendi lohistades ümber järjestada. Meediaelemente saab alati ümber järjestada, lohistades neid ükskõik kust; see mõjutab ainult seda, kas käepideme ikooni ennast näidatakse.

**Vaikimisi**: `lubatud`

### Meediamärkmed {#media-notes}

#### Meediaelementide märkmed {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Lisa mis tahes meediaelemendile lühike märge, valides selle menüüst **Lisa märge**: näiteks sõna või fraas, mille kõneleja avaliku kõne ajal ütleb ja mis on sulle märguandeks pildi või video näitamiseks. Märge on näha elemendi nime all ainult M³-s. Seda ei näidata kunagi meediaaknas ega kaugkuval, seda ei kasutata kunagi eksporditud failide nimedes ega lisata kunagi veaaruannetesse. Elemendi enda nimi jääb samaks. Selle seade väljalülitamine peidab märkmed neid kustutamata.

**Vaikimisi**: `väljas`

### Suurendatud pildid {#image-zoom-pan}

Kui pilt on suurendatud, saad seda liigutada pisipilti lohistades. Need seaded aitavad pilti liigutada täpselt külgsuunas või üles-alla, mida on lohistades raske täpselt tabada, eriti kui pilt on palju suurendatud. Vt [Suurenda ja liiguta](/user-guide#zoom-pan).

#### Näita suurendatud piltidel nooli {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Kui hiirekursor on suurendatud pildi pisipildi kohal, näita selle paremas ülanurgas noolenuppe, et liikuda pildis sirgjooneliselt: üles, alla, vasakule või paremale. Klõpsa noolel, et veidi liikuda, või hoia seda all, et liikumist jätkata. Pisipildi lohistamine töötab samuti edasi. Nooled on näha ka suurendatud pildi kohal [ettevalmistusvaates](/user-guide#prepare-media).

**Vaikimisi**: `väljas`

#### Hoia all Shift-klahvi, et liigutada suurendatud pilte sirgjooneliselt {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Kui lohistad suurendatud pildi pisipilti, hoia all Shift-klahvi, et liigutada pilti ainult külgsuunas või ainult üles-alla, olenevalt sellest, kummas suunas oled seda lohistamise algusest peale rohkem lohistanud. Vabasta Shift-klahv, et pilti jälle vabalt liigutada. Shift + klõps valib endiselt meediaelementide vahemiku ja Shift + hiirerullik suumib endiselt. Sama toimib ka siis, kui lohistad pilti [ettevalmistusvaates](/user-guide#prepare-media).

**Vaikimisi**: `väljas`

### Võta tagasi {#undo}

#### Meedialoendi muudatuste tagasivõtmine {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Kui peidad, kustutad või liigutad meediaelemente, näitab M³ mõne sekundi jooksul teadet nupuga **Võta tagasi**. Liigutamine hõlmab elementide lohistamist uude järjekorda või teise jaotisesse ning valikuid **Liiguta jaotisesse**, **Liiguta üles**/**Liiguta alla** ja **Lähtesta järjestus**.

Samuti saad meedialoendis vajutada Ctrl+Z (Macis Cmd+Z), et võtta viimased muudatused ükshaaval tagasi, kõige rohkem 20 viimast. Muudatusi saab tagasi võtta seni, kuni lähed teisele päevale või vahetad profiili. Tekstiväljas võtab Ctrl+Z nagu tavaliselt tagasi sinu sisestatud teksti. Kui oled määranud Ctrl+Z mõnele M³ [kiirklahvile](#settings-guide-keyboard-shortcuts), on see kiirklahv eelisjärjekorras: kasuta selle asemel nuppu **Võta tagasi**.

Kui meedialoend on vahepeal muutunud, näiteks kuna koosoleku meediat uuendati ja element, mida tagasivõtmine taastaks, on kadunud, teatab M³, et muudatust ei saa enam tagasi võtta, ja jätab loendi nii, nagu see on.

**Vaikimisi**: `väljas`

### Kiirtoimingud enne ja pärast koosolekut {#before-after-meeting-quick-actions}

#### Näita koosoleku kiirtoiminguid {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Näita enne koosolekut ja pärast koosolekut paneeli kasulike juhtnuppudega (taustamuusika, salvestamine) ning kummagi jaoks kohandatavat kontrollnimekirja.

**Vaikimisi**: `lubatud`

Mõlema paneeli kontrollnimekirja kategooriaid ja ülesandeid hallatakse samas seadete jaotises: lisa, nimeta ümber, järjesta ümber või kustuta kategooriaid ja ülesandeid vastavalt oma koguduse vajadustele.

## Lisavalikud {#advanced-settings}

### Profiili seaded – ülekandmine {#profile-settings-transfer}

Ekspordi praeguse profiili seaded JSON-failina või impordi varem eksporditud profiili seadefail. Importimine asendab praeguse profiili seaded.

### Õige aeg {#correct-time}

<!-- **Setting**: `correctClock` -->

Kui selle arvuti kell on 30 sekundit kuni 15 minutit taga või ees, lähtub M³ selle asemel õigest ajast, mida ta kontrollib internetist, ja annab sulle sellest teada. Õigest ajast lähtuvad koosoleku tagasilugemine, koosoleku taimer, taustamuusika, Zoomi automatiseerimised ja kaugkuva. Sa ei pea midagi tegema ja M³ ei muuda kunagi arvuti enda kella.

Kui kell eksib rohkem, pole kuupäev, kellaaeg või ajavöönd õigesti seadistatud: sel juhul annab M³ sulle sellest teada ja lähtub arvuti kellast. Ka internetiühenduseta lähtub M³ arvuti kellast.

See säte on kõigil profiilidel ühine, seega on see märgitud kui **Kõik profiilid**. M³ seadetes asub see kaardil **Globaalsed eelistused**.

**Vaikimisi**: `lubatud`

### Ohtlikud valikud {#danger-zone}

:::warning Hoiatus

Neid seadeid tuleks muuta ainult juhul, kui mõistad nende mõju.

:::

Allolev graafikakiirenduse säte on kõigil profiilidel ühine, seega on see märgitud kui **Kõik profiilid**. M³ seadetes asub see kaardil **Globaalsed eelistused**.

#### Baas-URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Põhidomeen, mida kasutatakse väljaannete ja meedia allalaadimiseks.

**Vaikimisi**: `jw.org`

#### Graafiline kiirendus {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Vali, kuidas M³ selles arvutis GPU-d kasutab. See on kogu arvutit hõlmav seade, mitte profiilipõhine, ja selle muutmiseks tuleb rakendus uuesti käivitada. Seda on turvaline muuta: vali režiim, mis selles arvutis kõige paremini töötab.

**Valikud**:

- **Täiskiirendus**: kõik joonistatakse ja dekodeeritakse GPU-ga. Parim jõudlus; kasuta seda, kui sa ei näe graafilisi probleeme.
- **Tarkvaraliides, riistvaraline video**: liidese joonistab CPU, samal ajal kui video dekodeerimine ja kuvamine jäävad GPU-le. Video püsib sujuv, kuid kerimine ja akende liigutamine võib olla aeglasem. See on soovitatav lahendus graafiliste häirete, vilkumise või mustade ekraanide korral.
- **Kõik tarkvaras**: GPU-d ei kasutata üldse. Video jaoks kõige aeglasem valik; kasuta seda ainult siis, kui teised režiimid näitavad endiselt probleeme.

**Vaikimisi**: Täiskiirendus

#### Riistvarakiirenduse meeldetuletuse summutamine {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Peida meeldetuletus, et tarkvaraline graafikarežiim on aktiivne. Meeldetuletus viitab graafikaseadele, kus kiirenduse saab uuesti sisse lülitada.

**Vaikimisi**: `väljas`

#### Meedia allalaadimise keelamine {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Lülita automaatne meedia allalaadimine täielikult välja. Kasuta seda ainult profiilide puhul, mida kasutatakse erisündmusteks või muudeks eriseadistusteks.

**Vaikimisi**: `väljas`

## Nõuanded optimaalseks seadistamiseks {#configuration-tips}

### Uutele kasutajatele {#new-users}

1. Alusta määramiste abil, et seadistada põhilised sätted
2. Esitlusfunktsioonide kasutamiseks lülita sisse „Luba meedia esitamine“
3. Seadista koosolekute ajakava
4. Kui sa kasutad hübriidkoosolekuid, siis seadista OBS Studio koostöö

### Edasijõudnud kasutajatele {#advanced-users}

1. Kasuta jagatud kausta, et lisada meediat pilvesalvestusest, näiteks Dropboxist või OneDrive'ist
2. Luba meedia automaatne eksport varundamise eesmärgil
3. Seadista kiirklahvid tõhusaks tööks
4. Zoom-koostöö seadistamine automaatseks ekraani jagamiseks

### Jõudluse parandamise nipid {#performance-optimization}

1. Salvesta laulikuvideod parema jõudluse huvides vahemällu
2. Kasuta oma vajadustele vastavat maksimaalset resolutsiooni
3. Seadista vahemälu automaatne tühjendamine, et hallata kettaruumi
4. Kui andmemaht on piiratud, kaalu mõõdetud ühenduse seadistamist

### Probleemide lahendamine {#settings-guide-troubleshooting}

- Kui meedia ei lae alla, kontrolli koosoleku ajakava seadeid
- Kui OBS Studio koostöö ei tööta, kontrolli porti ja salasõna seadeid
- Kui programmi jõudlus on aeglane, proovi lisada täiendavat vahemälu või vähendada resolutsiooni
- Kui on keelega probleeme, kontrolli nii kasutajaliidese kui ka meedia keelesätteid
- Kui Zoomi osalejad ei kuule meediaheli, vaata üle Zoomi originaalheli seaded või kasuta funktsiooni „Jaga arvuti heli“
- **Nipp**: Kaalu OBS Studio asemel Zoomi koostöö kasutamist, et heliga oleks lihtsam töötada
