# Vodnik po nastavitvah {#settings-guide}

Ta izčrpen vodnik pojasnjuje vse nastavitve, ki so na voljo v M³, razvrščene po kategorijah. Razumevanje teh nastavitev ti bo pomagalo nastaviti M³ tako, da bo popolnoma ustrezal potrebam tvoje občine.

Večina nastavitev pripada profilu, ki ga uporabljaš. Redke nastavitve, ki so v nastavitvah M³ označene z **Vsi profili**, si delijo vsi profili: če spremeniš eno od njih, se spremeni za vse profile.

## Splošno {#application-configuration}

### Jezik uporabniškega vmesnika {#display-language}

<!-- **Setting**: `localAppLang` -->

Izberi jezik za uporabniški vmesnik M³. Ta je neodvisen od jezika, ki se uporablja za prenos multimedijske vsebine.

**Možnosti**: Vsi razpoložljivi jeziki uporabniškega vmesnika (angleščina, španščina, francoščina itd.)

**Privzeto**: angleščina

### Temni način {#dark-mode}

<!-- **Setting**: `darkMode` -->

Nadzoruj temo aplikacije M³.

**Možnosti**:

- Samodejno preklopi glede na nastavitve sistema
- Vedno uporabljaj temni način
- Vedno uporabljaj svetli način

**Privzeto**: Samodejno

### Prvi dan v tednu {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Nastavi, kateri dan naj v datumskih poljih v Nastavitvah, na primer pri datumu obiska okrajnega nadzornika, velja za prvi dan v tednu. Koledar na vrhu okna vedno prikazuje tedne od ponedeljka do nedelje, saj tako potekajo tudi tedni shodov.

**Možnosti**: od nedelje do sobote

**Privzeto**: ponedeljek

### Oblika datuma {#date-format}

<!-- **Setting**: `localDateFormat` -->

Oblika, ki jo aplikacija uporablja za prikaz datumov.

**Primer**: D MMMM YYYY

**Privzeto**: D MMMM YYYY

### Samodejni zagon ob prijavi {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Samodejno zaženi M³ ob zagonu računalnika.

**Privzeto**: `false`

## Občinski shodi {#congregation-meetings}

### Ime občine {#congregation-name}

<!-- **Setting**: `congregationName` -->

Ime tvoje občine. To se uporablja za organizacijske in predstavitvene namene.

**Privzeto**: Prazno (treba nastaviti med nastavitvijo)

### Jezik multimedije {#meeting-language}

<!-- **Setting**: `lang` -->

Glavni jezik za prenos multimedijske vsebine. To bi moralo ustrezati jeziku, ki se uporablja na shodih tvoje občine.

**Možnosti**: Vsi jeziki, ki so na voljo na uradnem spletnem mestu Jehovovih prič.

**Privzeto**: angleščina (E)

### Sekundarni jezik multimedijske vsebine {#fallback-language}

<!-- **Setting**: `langFallback` -->

Dodatni jezik, ki se uporablja, kadar multimedijska vsebina ni na voljo v osnovnem jeziku.

**Možnosti**: Vsi jeziki, ki so na voljo na uradnem spletnem mestu Jehovovih prič.

**Privzeto**: Prazno

### Lokalna jezikovna različica {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Nekateri videoposnetki so na voljo tudi v regionalni različici jezika multimedije, na primer v kanadski francoščini namesto običajne francoščine. Ta nastavitev omogoča izbiro takšne različice in je prikazana samo, kadar je na voljo za jezik multimedije.

Ko je videoposnetek na voljo v regionalni različici, M³ uporabi to različico, če je enako dolga kot običajna: v tem primeru gre za isti videoposnetek z drugačnim zvokom. Če različici nista enako dolgi, je regionalna različica lahko starejša ali novejša izdaja videoposnetka. Klikni ga, da vzporedno primerjaš obe različici s sličicami, zajetimi v istih trenutkih, in izbereš želeno. M³ si tvojo izbiro za ta videoposnetek zapomni.

Kadar gre pri lokalni različici za isti videoposnetek (ali kadar jo izbereš ročno), M³ najprej išče v lokalni jezikovni različici, nato v jeziku multimedije in nazadnje v sekundarnem jeziku multimedijske vsebine. V nasprotnem primeru M³ najprej išče v jeziku multimedije, nato v regionalni različici in nazadnje v sekundarnem jeziku multimedijske vsebine.

**Možnosti**: Samodejno, ena od regionalnih različic jezika multimedije ali Brez. Možnost Samodejno izbere regionalno različico na podlagi časovnega pasu in regionalnih nastavitev računalnika. Lokacija računalnika se ne preverja in se nikamor ne pošilja.

**Privzeto**: Samodejno za nove profile, Brez za profile, ustvarjene pred uvedbo te nastavitve.

### Dan shoda med tednom {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Dan v tednu, ko poteka tvoj shod med tednom.

**Možnosti**: od nedelje do sobote

**Privzeto**: Prazno (treba nastaviti med nastavitvijo)

### Čas shoda med tednom {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Ura začetka tvojega shoda med tednom.

**Oblika**: HH:MM (24-urni format)

**Privzeto**: Prazno (treba nastaviti med nastavitvijo)

### Dan javnega shoda {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Dan v tednu, ko poteka tvoj javni shod.

**Možnosti**: od nedelje do sobote

**Privzeto**: Prazno (treba nastaviti med nastavitvijo)

### Čas javnega shoda {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Ura začetka tvojega javnega shoda.

**Oblika**: HH:MM (24-urni format)

**Privzeto**: Prazno (treba nastaviti med nastavitvijo)

### Teden obiska okrajnega nadzornika {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Teden naslednjega obiska okrajnega nadzornika.

**Oblika**: DD.MM.LLLL

**Privzeto**: Prazno

### Datum spominske slovesnosti {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Datum naslednje spominske slovesnosti.

**Oblika**: DD.MM.LLLL

**Privzeto**: Samodejno občasno pridobljeno

### Spremembe urnika shodov {#meeting-schedule-changes}

Te nastavitve ti omogočajo nastavitev začasnih sprememb urnika shodov:

- **Datum spremembe**: Ko sprememba začne veljati
- **Enkratna sprememba**: Ali gre za trajno ali začasno spremembo
- **Nov dan sredi tedna**: Nov dan za shod sredi tedna
- **Novi čas sredi tedna**: Nov čas za shod sredi tedna
- **Nov dan javnega shoda**: Nov dan za javni shod
- **Nov čas javnega shoda**: Nov čas za javni shod

### Samodejne posodobitve urnika shodov {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Ko je ta funkcija omogočena, M³ občasno preveri uradno spletno mesto Jehovovih prič, če je prišlo do kake spremembe dneva in ure shodov, ter samodejno posodobi trenutni profil.

To deluje samo za profile, ki so bili dodani z iskanjem občine in katerih imena občin niso bila ročno spremenjena. Če je bila sinhronizacija onemogočena, ker je bilo ime občine spremenjeno, uporabi možnost **Omogoči sinhronizacijo urnika**, da profil znova povežeš.

#### Omogoči sinhronizacijo urnika {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Trenutni profil znova poveže z iskanjem občine, da se lahko nadaljuje samodejno posodabljanje dneva in časa shodov. Prikazano je samo, ko je ime občine ročno spremenjeno, saj se s tem prekine povezava.

#### Osveži urnik shodov {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Ročno sinhroniziraj trenutni in prihodnji urnik shodov s podatki z uradnega spletnega mesta.

### Pomoč pri nastavitvi Zooma za udeležence na daljavo {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Kdor točko predstavlja prek Zooma, je na televizorju viden v oknu Zooma, ki je običajno skrito za multimedijskim zaslonom: da okno prikažeš, skrij multimedijski zaslon. Pred vsakim shodom M³ vpraša, ali bo kdo katero od točk tistega dne predstavil prek Zooma (pred javnim shodom pa, ali bo govornik govoril prek Zooma). Če je tako, ti pomaga pripraviti okno Zooma na televizorju: za trenutek skrije multimedijski zaslon, da lahko preveriš, ali je okno Zooma na televizorju in zapolnjuje cel zaslon, pove, kako okno prikažeš čez cel zaslon, če ga še ne zapolnjuje (dvakrat klikni sredino okna Zooma), znova prikaže multimedijski zaslon čez okno Zooma, pokaže gumbe, s katerimi multimedijski zaslon skriješ in znova prikažeš, ko je treba pokazati okno Zooma, nato pa ti sporoči, ko je vse pripravljeno.

Ko je v Zoomu nastavitev **Meeting window view** nastavljena na **Dual window**, Zoom prikaže udeležence v drugem oknu, ki lahko ostane na televizorju. Ko je vklopljen [Upravitelj Zoom shoda](#zoom-meeting-manager), M³ to okno tudi premakne na televizor in ga namesto tebe prikaže čez cel zaslon.

M³ vpraša enkrat za vsak shod, od nekaj več kot ure pred začetkom shoda do njegovega začetka, in samo, kadar multimedijski zaslon v celoti zapolnjuje ločen zaslon. Če želiš vprašanje izklopiti, izberi **Ne sprašuj me več**, nato pa **Izklopi ga**.

Po odgovoru **Da** M³ vpraša tudi, katere točke bodo predstavljene prek Zooma, in za vsako od njih na seznam multimedijske vsebine doda korak **Skrij multimedijski zaslon** in korak **Prikaži multimedijski zaslon**: glej [Koraki za točke prek Zooma](/user-guide#zoom-part-steps). Lahko tudi [preizkusiš nastavitev Zooma](/zoom-display-setup-demo) v brskalniku.

**Privzeto**: `true`

## Multimedijska vsebina in predvajanje {#media-retrieval-and-playback}

### Merjena povezava {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

To možnost vklopi, če imaš omejeno podatkovno povezavo, da zmanjšaš porabo pasovne širine.

**Privzeto**: `false`

### Multimedijski zaslon {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Omogoči funkcijo multimedijskega zaslona. To je potrebno za prikazovanje multimedijske vsebine na drugem zaslonu.

**Privzeto**: `false`

#### Omogoči predogled multimedijske vsebine {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Prikaži predogled multimedijskega okna v živo, ko je prikazana slika ali video.

**Privzeto**: `true`

#### Začni predvajanje v pavzi {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Videoposnetki se ob začetku predvajanja samodejno zaženejo v pavziranem stanju.

**Privzeto**: `false`

### Glasba v ozadju {#settings-guide-background-music}

#### Omogoči glasbo {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Omogoči glasbo v ozadju.

**Privzeto**: `true`

#### Samodejni zagon glasbe {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Če je primerno, samodejno zaženi glasbo v ozadju ob zagonu programa M³.

**Privzeto**: `true`

#### Ustavitev glasbe pred shodom {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Koliko sekund pred začetkom shoda naj se ustavi glasba v ozadju.

**Obseg**: 0-300 sekund

**Privzeto**: 60 sekund

#### Glasnost glasbe {#music-volume}

<!-- **Setting**: `musicVolume` -->

Nastavitev glasnosti za glasbo v ozadju (1–100 %).

**Privzeto**: 100 %

### Možnosti predvajanja in prenosa {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Omogoči prehode z zatemnitvijo {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Omogoči postopne prehode (fade-in/fade-out) pri prikazu ali skrivanju multimedijskega okna.

**Privzeto**: `true`

#### Omogoči nadzor hitrosti predvajanja {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Dovoli prilagajanje hitrosti predvajanja zvoka in videa iz kontekstnega menija multimedijskega elementa.

**Privzeto**: `false`

#### Skrij logotip multimedijske vsebine {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Skrij logotip v multimedijskem oknu.

**Privzeto**: `false`

#### Največja ločljivost {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Največja ločljivost za preneseno multimedijsko vsebino.

**Možnosti**: 240p, 360p, 480p, 720p, 1080p

**Privzeto**: 720p

#### Vključi tiskane medije {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Vključi multimedijsko vsebino iz tiskanih publikacij v prenose.

**Privzeto**: `true`

#### Izključi podčrtne opombe {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Iz prenosov izključi slike v podčrtnih opombah, kadar je to mogoče.

**Privzeto**: `false`

#### Izključi dodatne videe za Preučevanje Stražnega stolpa {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Izključi dodatne videe, ki so omenjeni v odstavkih za Preučevanje Stražnega stolpa.

**Privzeto**: `false`

#### Izključi videoposnetke za Občinsko preučevanje Biblije {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Izberi publikacije, katerih navedeni videoposnetki naj se med Občinskim preučevanjem Biblije ne prikazujejo. Išči po naslovu publikacije ali simbolu.

**Privzeto**: Pogumno hodi z Bogom (`wcg`)

#### Izključi multimedijsko vsebino iz brošure Branje in poučevanje {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Iz prenosov izključi multimedijsko vsebino iz brošure Branje in poučevanje (th).

**Privzeto**: `true`

### Podnapisi {#subtitles}

#### Omogoči podnapise {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Omogoči podporo za podnapise med predvajanjem multimedijske vsebine.

**Privzeto**: `false`

#### Jezik podnapisov {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Jezik podnapisov (lahko se razlikuje od jezika multimedijske vsebine).

**Možnosti**: Vsi jeziki, ki so na voljo na uradnem spletnem mestu Jehovovih prič.

**Privzeto**: Prazno

### Upravljanje predpomnilnika {#cache-management}

#### Predpomni videoposnetke pesmi {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Vnaprej predpomni vse videe iz pesmarice za boljše delovanje. Upoštevaj, da to poveča velikost predpomnilnika multimedijske vsebine.

**Privzeto**: `false`

#### Mapa za predpomnilnik {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Izbrana lokacija za shranjevanje multimedijske vsebine v predpomnilniku.

**Privzeto**: Sistemska privzeta lokacija

#### Omogoči samodejno čiščenje predpomnilnika {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Samodejno odstranjevanje stare multimedijske vsebine iz predpomnilnika za prihranek prostora na disku.

**Privzeto**: `true`

### Naslovi pesmi v pinjinu {#pinyin-song-titles}

#### Prednost imajo pesmi v pinjinu {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Ko je v mapi s pesmimi v pinjinu najdena pinjin različica pesmi za shod, se ta uporabi namesto standardne pesmi.

**Privzeto**: `false`

#### Mapa s pesmimi v pinjinu {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Mapa, ki vsebuje videoposnetke pesmi v pinjinu (npr. sjjm_s-Pi_CHS_066_r720P.mp4). Ko je najden videoposnetek v  pinjinu, ki ustreza številki pesmi za shod, se predvaja ta namesto standardne pesmi.

**Privzeto**: Prazno

### Izvoz multimedijske vsebine {#settings-guide-media-export}

#### Omogoči samodejni izvoz multimedijske vsebine {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Samodejno izvozi multimedijsko vsebino v izbrano mapo.

**Privzeto**: `false`

#### Mapa za izvoz multimedijske vsebine {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Pot do mape, kamor se multimedijska vsebina samodejno izvozi.

**Privzeto**: Prazno

#### Pretvori datoteke v MP4 {#convert-files-to-mp4}

**Nastavitve**: `convertFilesToMp4`

Pretvori izvoženo multimedijsko vsebino v format MP4 za boljšo združljivost.

**Privzeto**: `false`

### Mapa v skupni rabi (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Te nastavitve so v kategoriji **Povezave**.

M³ lahko doda multimedijsko vsebino k tvojim shodom iz mape, ki jo sinhronizira aplikacija za shranjevanje v oblaku, kot je Dropbox, OneDrive, iCloud Drive ali Google Drive. To je uporabno, kadar drugi pripravijo multimedijsko vsebino za svoje točke in jo delijo s teboj, ali kadar se M³ uporablja na več kot enem računalniku. Deluje tudi mapa na tem računalniku ali v tvojem omrežju.

M³ v mapi v skupni rabi ustvari mapo za vsak prihajajoči shod, poimenovano z datumom shoda, zapisanim kot leto-mesec-dan, ki mu sledi dan v tednu (na primer `2026-03-25 sreda`). Daj fotografije, videoposnetke, avdioposnetke ali sezname predvajanja iz JW Library v mapo posameznega shoda in samodejno bodo dodani na seznam multimedijske vsebine za ta shod. Če želiš dodati datoteke za drug dan, ustvari zanj mapo, poimenovano na enak način. Vse drugo v mapi v skupni rabi bo prezrto.

:::tip Namig

Ustvari novo mapo, ki se uporablja samo za to, na primer »Multimedijska vsebina za shode«, in v svoji aplikaciji za shranjevanje v oblaku nastavi, da je vedno na voljo na tem računalniku (pogosto imenovano »na voljo brez povezave«), da bodo datoteke pripravljene, preden se shod začne.

:::

#### Dodaj multimedijsko vsebino iz mape v skupni rabi {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Samodejno dodajaj datoteke, ki jih daš v mapo v skupni rabi, k ustreznemu shodu.

**Privzeto**: `false`

#### Mapa v skupni rabi {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Mapa, iz katere se dodaja multimedijska vsebina. Čarovnik za nastavitev ponudi možnost, da jo nastavi namesto tebe.

**Privzeto**: Prazno

#### Izbriši mape preteklih shodov {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Ko je teden mimo, se izbrišejo datumske mape tega tedna skupaj z datotekami, ki so v njih, da ostane mapa v skupni rabi urejena. Ker je mapa v skupni rabi, so datoteke izbrisane tudi za vse druge, ki jo uporabljajo. Če želiš datoteke ohraniti, to možnost izklopi.

**Privzeto**: `true`

## Časovnik shodov {#meeting-timer}

### Omogoči časovnik shodov {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Omogoči ločeno okno časovnika za merjenje posameznih delov shoda. To je funkcija v beta fazi in jo je treba omogočiti samo, če je lokalno odobrena.

**Privzeto**: `false`

### Obnašanje okna časovnika {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Nastavi, ali se okno časovnika odpre samodejno, ali časovniki za udeležence privzeto štejejo navzgor ali navzdol, ali ura uporablja 12‑urni ali 24‑urni format ter ali je trenutna vrednost časovnika prikazana na gumbu časovnika v orodni vrstici.

### Ura {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Izberi, kako naj ura prikazuje čas v oknu časovnika in v oddaljenem prikazu:

- **Na uri prikaži dop./pop.**: ob času prikaže dop. ali pop. Izklopi za krajšo uro, ki prikazuje samo čas. Ta možnost je na voljo le, kadar ura uporablja 12‑urni zapis.
- **Na uri prikaži sekunde**: prikaže sekunde trenutnega časa oziroma sekundni kazalec na analogni uri. Časovnik točk in odštevanja vedno prikazujejo sekunde.

Obe možnosti sta privzeto vklopljeni.

Kadar so sekunde prikazane, jih možnost **Prikaži manjše sekunde** pomanjša, naredi bolj blede in dvigne ob minutah, da ure in minute izstopajo. Privzeto je izklopljena in ne spremeni analogne ure.

### Hiter dostop do časovnika {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Izberi, kako dostopaš do časovnika iz glavnega okna:

- **Hitre kontrole, ko se z miško pomakneš nad gumb časovnika**: ko se z miško ustaviš na gumbu časovnika v orodni vrstici, se prikaže točka, ki se trenutno meri, skupaj z gumbi Začni, Premor, Ustavi in Naslednja točka — brez odpiranja celotnega pojavnega okna časovnika. Ta možnost je privzeto vklopljena.
- **Prikaži časovni panel v glavnem oknu**: ohrani celoten seznam točk shoda in kontrole časovnika v panelu, pripetem na desni strani glavnega okna, vedno viden. Celotno pojavno okno ostane na voljo v orodni vrstici za nastavitve okna in prikaza.

### Ločeno meri čas za nasvete {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Minuto nasvetov po branju Svetega pisma in vsaki točki v delu Izurimo se v oznanjevanju meri kot samostojno točko. Nasveti so navedeni pod točko, ki ji sledijo, gumb **Naslednja točka** pa preide z učenčeve točke na nasvete in nato na naslednjo točko. Tako predsedujoči vidi, koliko minute je še ostalo, čas samega učenca pa se še vedno beleži za poročilo o časovnem poteku, kjer imajo nasveti svojo vrstico.

Nasveti vedno trajajo eno minuto. Urnik shoda, načrtovani začetki točk in prikaz, ali je shod pred urnikom ali za njim, ostanejo enaki kot pri izklopljeni nastavitvi.

**Privzeto**: `false`

### Oddaljeni časovnik {#timer-remote}

Oddaljeni časovnik je zdaj [oddaljeni prikaz](#remote-view), z lastnim razdelkom v Nastavitvah: poleg časovnika lahko prikazuje odštevanje do začetka shoda in dvignjene roke v Zoomu. Profili, v katerih je bil oddaljeni časovnik vklopljen, imajo vklopljen oddaljeni prikaz, ki prikazuje časovnik, na istih vratih. Tablico je treba s kodo seznaniti samo enkrat (glej [Seznanjanje naprav](#remote-view-pairing)).

### Prikazi časovnika {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Izberi analogni ali digitalni prikaz za prikaz trenutnega časa in odštevalne časovnike. Opozorilni indikator odštevanja lahko med zadnjo minuto postopoma obarva analogni odštevalni krog v opozorilno barvo.

Prikaz odštevanja **Analogna ura z lokom trajanja** pokaže preostali čas točke kot segment na analogni uri — od minutnega kazalca do načrtovanega konca — tako da en sam pogled pokaže tako uro kot preostanek časa. Prekoračitev se prikaže kot drugi segment v barvi za prekoračitev. Prikaz velja tudi za odštevanje pred shodom in deluje v načinu štetja navzgor.

### Odštevalnik do shoda in stanje urnika {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Prikaži odštevalnik pred načrtovanimi shodi in po želji prikazuj, ali shod prehiteva urnik ali zaostaja za njim. Odštevalnik shoda je prikazan samo na prikazu časovnika, ne pa na glavnem multimedijskem zaslonu.

### Skrajšaj preučevanje, ki se začne z zamudo {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

V načinu odštevanja meri čas Občinskega preučevanja Biblije in Preučevanja Stražnega stolpa do trenutka, ko naj bi se po urniku končali, tako da se preučevanje, ki se začne z zamudo, skrajša, shod pa se lahko kljub temu konča pravočasno. Preučevanje, ki se začne s 5-minutno zamudo, ima na primer na voljo 25 minut namesto 30. Preučevanje, ki se začne pravočasno ali prej, ohrani ves svoj čas: nikoli ni daljše od načrtovanega. Druge točke vedno dobijo ves svoj čas.

Brez te nastavitve preučevanje dobi ves svoj čas, pa naj se začne še tako pozno, razen če v pojavnem oknu časovnika spremeniš njegov končni čas. Končni čas, ki ga tam spremeniš, se vedno upošteva, ne glede na to, ali je ta nastavitev vklopljena ali izklopljena.

**Privzeto**: `false`

### Videz časovnika in prekoračitev časa {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Prilagodi velikost besedila časovnika in barve ter nastavi indikatorje prekoračitve časa, kot so alternativne barve, utripanje ali prikaz samo prekoračenega časa v načinu štetja navzgor.

Za čim večje števke nastavi **Velikost merilnika časa** na **Zapolni okno**. Trenutni čas, časovnik točk in odštevanje so potem tako veliki, kot dopušča okno časovnika, ne glede na njegovo velikost.

## Oddaljeni prikaz {#remote-view}

### Oddaljeni prikaz {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Ko je ta možnost vklopljena, M³ v tvojem lokalnem omrežju streže zaslon samo za ogled za tablico ali telefon na govorniškem pultu, da govornik vidi čas, ne da bi bil prikazan na občinskem zaslonu ali deljen prek Zooma. Vse kontrole ostanejo v M³, vidijo pa ga lahko samo [seznanjene naprave](#remote-view-pairing).

Vse, kar prikazuje, ima svojo nastavitev:

- **Prikaži časovnik shodov**: točka, ki se ji meri čas, preostali čas in prekoračitev, med shodom. Na voljo je le, ko je časovnik shodov vklopljen.
- **Prikaži odštevanje do začetka shoda**: pred shodom odštevanje do njegovega začetka glede na urnik shodov. **Odštevanje začni toliko minut prej** določa, kdaj se prikaže.
- **Prikaži dvignjene roke iz Zooma**: udeleženci Zooma, ki imajo dvignjeno roko, po vrstnem redu, kot so jo dvignili (Windows). Dokler [pomočnik za dvignjene roke](#zoom-meeting-manager-hand-alert) v Upravitelju Zoom shoda ni vklopljen, je ta nastavitev siva in onemogočena, ob njej pa je povezava do nastavitve, ki jo je treba vklopiti najprej.
- **Dvignjene roke vedno prikaži kot seznam**: dvignjene roke prikaže na oštevilčenem seznamu ob časovniku, tudi kadar je **Osrednji prikaz** izklopljen in ni slike ali videoposnetka, namesto velike rumene roke in vrstice z imeni. Privzeto je izklopljena. Na voljo je le, ko je vklopljena nastavitev **Prikaži dvignjene roke iz Zooma**, **Osrednji prikaz**, ki jih vedno našteje, pa je izklopljen.
- **Prikaži multimedijsko okno** (beta): slike in videoposnetki, ki jih prikazuje multimedijsko okno (glej [Multimedijsko okno](#remote-view-media)).

Ko ni ničesar drugega za prikaz, zaslon prikazuje trenutni čas. Z možnostjo **Zaslon naj ostane vklopljen** (privzeto vklopljena) stran ohranja zaslon naprave vklopljen, dokler je odprta, da se tablica na govorniškem pultu med točko ne zaklene ali zatemni. To se nastavi tukaj, v M³, ne na napravi. Kjer brskalnik tega na preprostem naslovu HTTP strani ne dovoli, predvaja nem video, da zaslon ostane vklopljen.

**Privzeto**: `false`; ko je vklopljeno, so prikazani časovnik, odštevanje (od 10 minut prej) in dvignjene roke.

### Multimedijsko okno (beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Prikazuje sliko ali videoposnetek, ki ga prikazuje multimedijsko okno, da govornik vidi to, kar vidi občina, pri videoposnetku s preostalim časom. Pri pesmi prikaže njen naslov in preostali čas. Časovnik se premakne na kartico ob strani, dvignjene roke pod njo, na pokonci držanem telefonu pa je vse naloženo eno pod drugim. Ko ni prikazano nič drugega, medij zapolni ves zaslon.

Naprava datoteko predvaja sama, brez zvoka, zato ta računalnik nima dodatnega dela: slika sledi M³, ko jo povečaš ali premakneš, videoposnetek pa se začne, ko se v multimedijskem oknu res začne predvajati, nato pa sledi položaju in hitrosti v M³. Naprava se ravna po uri M³ in meri zakasnitev omrežja, zato videoposnetek ne zaostaja za časom prenosa; majhna razlika se izravna z nekoliko hitrejšim ali počasnejšim predvajanjem, razlika več kot pol sekunde pa s skokom. M³ napravo obvesti le, ko se kaj spremeni (predvajanje, premor, ustavitev, hitrost, skok na drugo mesto), položaj videoposnetka pa preveri vsakih 5 sekund. Spletna stran, prikazana v multimedijskem oknu, se na napravi ne prikaže. Vsaka datoteka je dostopna samo seznanjenim napravam, na naslovu, ustvarjenem zanjo, ki preneha delovati, ko datoteka ni več prikazana. Naprava, ki ne more predvajati oblike videoposnetka, namesto tega prikaže njegov naslov in preostali čas.

**Privzeto**: `false`.

### Osrednji prikaz {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Čas prikaže v velikem krogu napredka namesto preprostega časa: modrozelen, dokler je časa dovolj, rumen v zadnji minuti, nato pa rdeč s časom prekoračitve (`+02:18`). Ob njem so naštete dvignjene roke po vrstnem redu, kot so bile dvignjene, prve štiri z imenom, ostale pa s številom, in ob vsaki novi roki se za nekaj sekund prikaže pasica »Roka dvignjena«.

**Privzeto**: `true`

### Seznanjanje naprav {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Tablico ali telefon je treba enkrat seznaniti, preden lahko vidi oddaljeni prikaz; do takrat vidi le zaslon, ki zahteva kodo. Gumb oddaljenega prikaza v orodni vrstici (ali tukaj **Seznani napravo**) odpre pojavno okno oddaljenega prikaza s kodo QR, naslovom, ki ga je treba odpreti, in 6-mestno kodo:

- S kamero naprave skeniraj kodo QR in naprava je takoj seznanjena.
- Ali pa v brskalniku naprave odpri naslov in vnesi kodo. Koda se spremeni vsako minuto, prejšnja pa deluje še eno minuto.

Kode delujejo le, dokler je to pojavno okno odprto v M³. Po 5 napačnih kodah v eni minuti mora naprava počakati minuto, M³ pa te opozori, če nekdo poskuša naprej. Seznanjeno napravo si ta računalnik zapomni in naslednjič se poveže sama. Isto pojavno okno prikazuje seznanjene naprave in katere so trenutno povezane ter ti omogoča, da jih preimenuješ ali katero pozabiš, s čimer se ta takoj odklopi. Naprava, ki se 90 dni ni povezala, je pozabljena.

Ko je vklopljena možnost **Pred vsakim shodom prikaži zaslon za seznanjanje**, M³ na dneve shodov to pojavno okno odpre sam, po korakih za Zoom in preverjanju pesmi, razen če se je seznanjena naprava ta dan že povezala.

Na iPadu ali iPhonu oddaljeni prikaz, dodan na začetni zaslon, hrani svoje podatke ločeno od Safarija: seznani ga od tam, tako da vneseš kodo.

**Privzeto**: `true` (prikaz pred vsakim shodom)

### Vrata in omrežje {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Omrežna vrata, na katerih se streže oddaljeni prikaz. Spremeni jih le, če jih že uporablja kak drug program. Naslovi, ki jih je treba odpreti v napravi, so navedeni pod to nastavitvijo z gumbom za kopiranje, najprej tisti, s katerim je ta računalnik v omrežju (ne naslov navideznega vmesnika, na primer WSL, navideznega računalnika ali VPN).

Če se stran odpre v tem računalniku, ne pa tudi v tablici, jo verjetno blokira požarni zid Windows. Windows samo enkrat vpraša, ali lahko M³ sprejema povezave, in če je bilo to vprašanje zaprto ali je bil M³ dovoljen samo v zasebnih omrežjih, medtem ko je omrežje računalnika javno, ga še naprej blokira, ne da bi znova vprašal. V sistemu Windows M³ na to opozori pod naslovi, gumb **Dovoli v požarnem zidu Windows** pa spusti stran skozi, ko Windows zaprosi za dovoljenje skrbnika. Različica iz trgovine Microsoft Store to dovoli že ob namestitvi.

**Privzeto**: `8787`

## Povezave {#integrations}

Ta kategorija vsebuje tudi nastavitve za [mapo v skupni rabi](#settings-guide-folder-monitoring) za dodajanje multimedijske vsebine iz Dropboxa, OneDrivea, iCloud Drivea ali Google Drivea.

### Povezava z Zoomom {#settings-guide-zoom-integration}

#### Omogoči Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Omogoči funkcije povezave z Zoomom za shode.

**Privzeto**: `false`

#### Bližnjica za deljenje zaslona {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Bližnjica na tipkovnici za sprožitev deljenja zaslona prek Zooma.

**Privzeto**: Prazno

#### Samodejno postavi v ospredje multimedijsko okno {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Ko se začne deljenje zaslona v Zoomu, se multimedijsko okno samodejno postavi v ospredje. To običajno ni potrebno, lahko pa pomaga na nekaterih sistemih, če se pogosto zgodi, da multimedijsko okno po začetku deljenja zaslona ni v ospredju.

**Privzeto**: `false`

### Upravitelj Zoom shoda {#zoom-meeting-manager}

Upravitelj Zoom shoda (beta, samo za Windows) upravlja namizno aplikacijo Zoom med vsakim shodom. Njegov nastavitveni pomočnik, ki se ponudi, ko ga vklopiš, te vodi skozi vsako avtomatizacijo.

#### Medtem ko M³ upravlja Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom ne ponuja ustreznega vmesnika za avtomatizacijo, zato M³ upravlja aplikacijo Zoom prek njenega dostopnostnega vmesnika, ki deluje brez premikanja miške, tudi ko Zoom skrije svojo orodno vrstico. Ko M³ pritisne njegove gumbe, Zoom vseeno za trenutek postavi svoje okno v ospredje, miška pa se premakne le v skrajnem primeru, če se Zoom ne odzove na noben drug način. Kadar M³ upravlja Zoom, prekrije svoje okno z obvestilom »M³ upravlja Zoom«, ki pove, kaj se dogaja, in ponudi gumb **Prekliči to avtomatizacijo**. Enako obvestilo se prikaže med preverjanji nastavitvenega pomočnika in med samopreizkusom. Globalna tipkovna bližnjica (privzeto Ctrl+Alt+Escape), ki je aktivna samo med avtomatizacijo, jo prekliče od koder koli, tudi ko je Zoom v ospredju. Preklic takoj ustavi M³; Zoom lahko zato ostane v vmesnem stanju, zato ga preveri.

**Privzeto**: Ctrl+Alt+Escape

#### Pomočnik za dvignjene roke {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Med shodom M³ vsako sekundo pregleda Zoomov seznam udeležencev, da zazna dvignjene roke. Medtem ko deliš v Zoomu, Zoom skrije svoje okno shoda in z njim seznam: M³ takrat odpre seznam v ločenem oknu prek Zoomove orodne vrstice za deljenje, da ga lahko še naprej bere. Ko nekdo dvigne roko, te M³ z obvestilom opozori, da lahko tega udeleženca z enim klikom na **Vklopi mikrofon** povabiš, naj si vklopi mikrofon, in ko neha govoriti, ga s klikom na **Utišaj in spusti roko** znova utišaš ter spustiš njegovo roko. Gumb za Zoom na orodni vrstici prikazuje dvignjene roke z enakimi gumbi. Vsako dejanje se izvede v vrstici tega udeleženca v Zoomu, po njegovem natančnem imenu; če imata dva udeleženca enako ime, se M³ ne dotakne nobenega.

Če je [časovnik shodov](#meeting-timer) omogočen, se na prikazu časovnika za predsedujočega pojavi velika roka z imenom udeleženca, gumb **Opozorilo glede dvignjene roke** v časovniku in pojavnih oknih Zooma pa jo lahko prikaže ročno. Ta del potrebuje prikaz časovnika; obvestila in gumbi delujejo tudi brez njega.

Zoom označuje dvignjene roke v svojem jeziku, zato se mora M³ najprej naučiti, kako: ko je tvoj shod odprt v Zoomu, klikni **Odpri pomočnika za nastavitev**, nato pa v njegovem koraku za dvignjene roke še **Dvigni in spusti mojo roko**. M³ dvigne tvojo roko, prebere, kako jo Zoom označi na seznamu udeležencev in kateri meni jo spusti, nato pa jo spusti.

**Privzeto**: `false`

#### Postavitev oken {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ lahko okno Zoom shoda in svoje glavno okno postavi na tvojih zaslonih, kamor želiš. Pomočnik za nastavitev te v dveh korakih vpraša, kam, gumb **Izberi postavitev** tukaj pa ju kadar koli znova odpre:

1. Na zemljevidu svojih zaslonov, razporejenih tako, kot so, izberi zaslon za Zoom shod. Zaslon, ki ga zapolnjuje multimedijsko okno, ni nikoli na voljo. Če zaslon za Zoom ni tisti, na katerem je M³, izberi, ali je Zoom na njem sam ali si ga deli z M³ (M³ se potem tudi premakne tja).
2. Na risbi tega zaslona v njegovi resnični obliki povleci ločilnik, da zaslon razdeliš med M³ in Zoom. Ločilnik se zaskoči pri običajnih razmerjih (polovica, tretjina, četrtina in tako naprej); da ga vlečeš prosto, drži tipko `Alt`. Ločilnik nikoli ne naredi okna manjšega od njegove najmanjše velikosti: Zoom potrebuje več prostora, medtem ko je njegov seznam udeležencev odprt. Na pokončnem zaslonu sta okni ena nad drugim.

Takoj ko se shod odpre, M³ odpre Zoomov seznam udeležencev, če si to želel, nato pa obe okni postavi na njuno mesto. Od takrat drži Zoom tam, kamor spada: ko Zoom sam od sebe premakne svoje okno ali mu spremeni velikost, po deljenju zaslona ali ko se njegov seznam udeležencev odpre ali zapre, ga M³ vrne na mesto. Če Zoom premakneš ali mu spremeniš velikost sam, ga M³ pusti tam, kamor si ga postavil, do naslednjega shoda. Vsakič ko M³ sam od sebe premakne Zoom, te o tem obvesti obvestilo z dvema gumboma za primer, da bi to motilo: **Pusti Zoom pri miru** to ustavi do ponovnega zagona M³, **Izklopi** pa izklopi postavitev oken, dokler je tukaj znova ne vklopiš. Ko priključiš ali odstraniš zaslone, M³ znova razporedi okna; če zaslona za Zoom ni več, si Zoom deli zaslon z M³ in M³ te o tem obvesti.

Medtem ko Zoom deli multimedijsko okno, skrije svoje okno shoda, skupaj s seznamom udeležencev. Ko je vklopljena možnost **Prikaži seznam udeležencev med deljenjem**, M³ takrat odpre Zoomov seznam udeležencev v ločenem oknu, na mestu Zooma, da še naprej vidiš, kdo dviguje roko za komentar. Če ga zapreš, ostane zaprt do naslednjega deljenja; Zoom ga sam zapre, ko se deljenje konča, in njegovo okno shoda se vrne na mesto.

Ko je v Zoomu nastavitev **Meeting window view** nastavljena na **Dual window** (v starejših različicah Zooma **Use dual monitors**), Zoom odpre drugo okno (ki prikazuje deljeni zaslon ali govornika). M³ ga prikaže čez cel zaslon na zaslonu multimedijskega okna, za multimedijskim oknom: skrij multimedijsko okno, da ga vidiš, na primer zato, da vidiš udeležence.

Ko je vklopljena možnost **Pripni ju z Windowsom**, M³ obe okni pripne drugo ob drugo z Windowsovim lastnim pripenjanjem, kot če bi ju povlekel do robov zaslona, tako da vlečenje meje med njima spremeni velikost obeh. Za to M³ vsako okno za trenutek prikaže v ospredju.

Gumb **Razporedi okna** v Zoomovem pojavnem oknu kadar koli vse vrne na mesto. Postavitev oken je shranjena za vsak računalnik posebej, saj je odvisna od njegovih zaslonov.

**Privzeto**: izklopljeno

### Povezava s programom OBS Studio {#settings-guide-obs-integration}

#### Omogoči OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Omogoči povezavo s programom OBS Studio za samodejno preklapljanje prizorov.

**Privzeto**: `false`

:::warning Pomembno obvestilo

**Potrebna je prilagoditev zvoka**: Povezava s programom OBS Studio podpira samo deljenje zaslona. Zvok multimedijske vsebine v M³ se pri uporabi programa OBS Studio **ne prenaša samodejno** udeležencem na Zoomu. Da bi lahko udeleženci shoda slišali zvok, moraš nastaviti avdionastavitve v Zoomu ali uporabiti možnost »Share Computer Sound«. Podrobna navodila najdeš v [uporabniškem priročniku](/user-guide#audio-configuration).

**Opomba**: Povezava z Zoomom uporablja Zoomovo lastno deljenje zaslona, ki zvok obdeluje bolje kot povezava s programom OBS Studio.

:::

#### Vrata OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Številka vrat za povezavo z vtičnikom WebSocket programa OBS Studio.

**Privzeto**: Prazno

#### OBS geslo {#obs-password}

<!-- **Setting**: `obsPassword` -->

Geslo za povezavo z vtičnikom WebSocket programa OBS Studio.

**Privzeto**: Prazno

#### Prizori OBS {#obs-scenes}

Nastavi, kateri prizori OBS se uporabljajo za različne namene:

- **Prizor kamere**: Prikazuje kamero/govorniški pult
- **Prizor multimedijske vsebine**: Prikazuje multimedijsko vsebino
- **Prizor slike**: Prikazuje slike (npr. PIP prizor z multimedijsko vsebino in govornikom)

#### Napredne možnosti OBS {#obs-advanced-options}

- **Slik ne deli samodejno**: Odloži deljenje slik v OBS, dokler jih ne sprožiš ročno
- **Hitro preklapljanje**: Omogoči hiter vklop/izklop za povezavo z OBS
- **Preklopi prizor po predvajanju multimedijske vsebine**: Samodejno se vrne na prejšnji prizor po predvajanju multimedijske vsebine
- **Zapomni si prejšnji prizor**: Shrani in obnovi prejšnji prizor
- **Skrij ikone**: V uporabniškem vmesniku skrije ikone, povezane z OBS
- **Nadzor snemanja**: Prikaži kontrolnike za začetek in ustavitev OBS snemanja iz M³

:::warning Pomembno obvestilo

**Potrebna je prilagoditev zvoka**: Povezava s programom OBS Studio podpira le preklapljanje prizorov. Zvok multimedijske vsebine v M³ se **ne prenaša samodejno** v Zoom ali OBS. Video prenos deluje kot virtualna kamera brez zvoka, podobno kot spletna kamera. Da bi lahko udeleženci shoda slišali zvok, moraš nastaviti avdionastavitve v Zoomu ali uporabiti možnost »Share Computer Sound«. Podrobna navodila najdeš v [uporabniškem priročniku](/user-guide#audio-configuration).

**Alternativa**: Razmisli raje o povezavi z Zoomom, saj ta uporablja Zoomovo lastno deljenje zaslona, ki zvok obdeluje bolj brezhibno.

:::

### Dogodki po meri {#custom-events}

#### Omogoči dogodke po meri {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Omogoči bližnjice po meri, ki se sprožijo, ko je zaznan določen dogodek (npr. ko se multimedijska vsebina začne predvajati, pavzira ali ustavi).

**Privzeto**: `false`

#### Bližnjice za dogodke po meri {#custom-event-shortcuts}

##### Bližnjica ob predvajanju multimedijske vsebine {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Bližnjica, ki se sproži, ko se multimedijska vsebina začne predvajati.

**Privzeto**: Prazno

##### Bližnjica ob pavziranju multimedijske vsebovine {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Bližnjica, ki se sproži, ko se multimedijska vsebina pavzira.

**Privzeto**: Prazno

##### Bližnjica ob ustavitvi multimedijske vsebovine {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Bližnjica, ki se sproži, ko se multimedijska vsebina ustavi.

**Privzeto**: Prazno

##### Bližnjica ob zadnji pesmi {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Bližnjica, ki se sproži, ko je med shodom predvajana zadnja pesem.

**Privzeto**: Prazno

### Posnetki shodov {#meeting-recordings}

#### Omogoči povezavo z zunanjo aplikacijo za snemanje {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Dovoli, da M³ upravlja ločeno aplikacijo za snemanje s pomočjo tipkovnih bližnjic. To ne snema znotraj M³. Ko v pojavnem oknu za snemanje shoda pritisneš na **Začni snemanje** ali **Ustavi snemanje**, M³ pošlje nastavljene bližnjice.

Ta možnost je skrita, kadar je omogočen OBS nadzor snemanja. Če uporabljaš OBS Studio, uporabi OBS nadzor snemanja v povezavi z OBS.

**Privzeto**: `false`

#### Bližnjice za snemanje in mapa {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Nastavi tipkovno bližnjico za začetek snemanja, izbirno bližnjico za ustavitev snemanja ter mapo, v katero zunanja aplikacija shranjuje posnetke. Če bližnjica za ustavitev ni določena, M³ ponovno uporabi bližnjico za začetek snemanja. Ko je mapa nastavljena, M³ prikaže gumb za njen odprtje.

## Vmesnik in bližnjice {#interface-shortcuts}

### Bližnjice na tipkovnici {#settings-guide-keyboard-shortcuts}

#### Omogoči bližnjice na tipkovnici {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Omogoči prilagodljive bližnjice na tipkovnici za nadzor multimedijske vsebine.

**Privzeto**: `false`

#### Bližnjice za upravljanje multimedijske vsebine {#media-control-shortcuts}

Nastavi bližnjice za predvajanje multimedijske vsebine:

- **Multimedijsko okno**: Odpri/zapri multimedijsko okno
- **Prejšnja multimedijska datoteka**: Pojdi na prejšnjo multimedijsko datoteko
- **Naslednja multimedijska datoteka**: Pojdi na naslednjo multimedijsko datoteko
- **Premor/Nadaljuj**: Začasno ustavi ali nadaljuj predvajanje
- **Ustavi predvajanje multimedijske vsebine**: Ustavi predvajanje multimedijske vsebine
- **Vklop/izklop glasbe**: Vklopi/izklopi glasbo v ozadju

### Gumb Dodaj več multimedijske vsebine {#add-more-media-button}

#### Razdelki z gumbom »Dodaj več multimedijske vsebine« {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Izberi, kateri razdelki naj imajo svoj gumb za dodajanje lastne multimedijske vsebine, poleg gumba »Dodaj multimedijo« v zgornji orodni vrstici, ki vedno deluje za vse razdelke.

**Privzeto**: Javni govor, Krščansko življenje, Okrajni nadzornik in Razdelki po meri

#### Kompaktni gumb »Dodaj več multimedijske vsebine« {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

V glavi razdelka prikaži samo ikono gumba »Dodaj več multimedijske vsebine«/»Dodaj pesem«. Ko je to onemogočeno, se poleg ikone prikaže tudi besedilo, kadar je na voljo dovolj prostora.

**Privzeto**: `true`

### Ročica za premikanje multimedijske vsebine {#media-drag-handle}

#### Prikaži ročico za premikanje {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Pri vsaki multimedijski datoteki prikaži majhno ročico za preurejanje. Multimedijske datoteke je vedno mogoče preurediti tako, da klikneš kjer koli na datoteko in jo prestaviš; ta nastavitev vpliva le na to, ali je ikona ročice prikazana ali ne.

**Privzeto**: `true`

### Opombe k multimedijski vsebini {#media-notes}

#### Opombe k multimedijskim datotekam {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Kateri koli multimedijski datoteki dodaj kratko opombo z možnostjo **Dodaj opombo** v njenem meniju: na primer besedo ali besedno zvezo, ki jo bo govornik med javnim govorom izrekel kot iztočnico za prikaz slike ali videoposnetka. Opomba je prikazana pod imenom datoteke, samo v M³. Nikoli ni prikazana na multimedijskem zaslonu ali v oddaljenem prikazu, nikoli ni uporabljena v imenih izvoženih datotek in nikoli ni vključena v poročila o napakah. Ime same datoteke se ne spremeni. Če to nastavitev izklopiš, so opombe skrite, vendar ne izbrisane.

**Privzeto**: `false`

### Povečane slike {#image-zoom-pan}

Ko je slika povečana, jo premikaš tako, da vlečeš njeno sličico. Te nastavitve ti pomagajo, da jo premakneš točno vodoravno ali navpično, kar je z vlečenjem težko zadeti, zlasti ko je slika zelo povečana. Glej [Povečevanje in premikanje](/user-guide#zoom-pan).

#### Prikaži puščice na povečanih slikah {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Prikaži gumbe s puščicami v zgornjem desnem kotu sličice povečane slike, ko s kazalcem pokažeš nanjo, da se po sliki premikaš v ravni črti: gor, dol, levo ali desno. Klikni puščico, da se malo premakneš, ali jo pridrži, da se premikaš neprekinjeno. Vlečenje sličice še vedno deluje. Puščice se prikažejo tudi nad povečano sliko v [pogledu za pripravo](/user-guide#prepare-media).

**Privzeto**: `false`

#### Drži Shift, da povečane slike premikaš v ravni črti {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Ko vlečeš sličico povečane slike, drži Shift, da sliko premikaš samo vodoravno ali samo navpično, v smeri, v kateri se je od začetka vlečenja najbolj premaknila. Ko spustiš Shift, jo spet premikaš prosto. Shift + klik še vedno izbere več zaporednih multimedijskih datotek, Shift + kolešček miške pa še vedno spreminja povečavo. Enako deluje, ko vlečeš sliko v [pogledu za pripravo](/user-guide#prepare-media).

**Privzeto**: `false`

### Razveljavljanje sprememb {#undo}

#### Razveljavi spremembe na seznamu multimedijske vsebine {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Ko skriješ, izbrišeš ali premakneš multimedijske datoteke, M³ za nekaj sekund prikaže obvestilo z gumbom **Razveljavi**. Med premike spadajo vlečenje datotek v nov vrstni red ali v drug razdelek, **Premakni v razdelek**, **Premakni gor**/**Premakni dol** in **Ponastavi vrstni red**.

Na seznamu multimedijske vsebine lahko pritisneš tudi Ctrl+Z (Cmd+Z na Macu), da nedavne spremembe razveljaviš eno za drugo, do zadnjih 20. Spremembe lahko razveljaviš, dokler ne preklopiš na drug dan ali profil. V besedilnem polju Ctrl+Z kot običajno še vedno razveljavi tipkanje. Če je Ctrl+Z dodeljen eni od [bližnjic na tipkovnici](#settings-guide-keyboard-shortcuts) v M³, ima ta bližnjica prednost: namesto tega uporabi gumb **Razveljavi**.

Če se je seznam multimedijske vsebine medtem spremenil, na primer ker je bila multimedijska vsebina shoda posodobljena in elementa, ki bi ga razveljavitev vrnila, ni več, M³ sporoči, da spremembe ni več mogoče razveljaviti, in pusti seznam takšen, kot je.

**Privzeto**: `false`

### Hitri koraki pred in po shodu {#before-after-meeting-quick-actions}

#### Prikaži hitre korake za shod {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Prikaži ploščo pred shodom in ploščo po shodu z uporabnimi kontrolami (glasba v ozadju, snemanje) ter prilagodljivim kontrolnim seznamom za vsak shod.

**Privzeto**: `true`

Kategorije in naloge kontrolnega seznama za ploščo pred shodom in ploščo po shodu se upravljajo v tem istem razdelku v nastavitvah: dodaj, preimenuj, prerazporedi ali izbriši kategorije in naloge glede na potrebe tvoje občine.

## Napredno {#advanced-settings}

### Prenos nastavitev profila {#profile-settings-transfer}

Izvozi nastavitve trenutnega profila v datoteko JSON ali uvozi predhodno izvoženo datoteko z nastavitvami profila. Uvoz zamenja trenutne nastavitve profila.

### Točen čas {#correct-time}

<!-- **Setting**: `correctClock` -->

Če ura tega računalnika zaostaja ali prehiteva za 30 sekund do 15 minut, M³ namesto nje upošteva točen čas, ki ga preveri na spletu, in te o tem obvesti. Po točnem času se ravnajo odštevanje do shoda, časovnik shodov, glasba v ozadju, Zoom avtomatizacije in oddaljeni prikaz. Storiti ti ni treba ničesar, M³ pa ure računalnika nikoli ne spremeni.

Če je odstopanje večje, datum, čas ali časovni pas ni pravilno nastavljen: M³ te takrat o tem obvesti in upošteva uro računalnika. Tudi brez internetne povezave M³ upošteva uro računalnika.

To nastavitev si delijo vsi profili, zato je označena z **Vsi profili**. V nastavitvah M³ je na kartici **Globalne nastavitve**.

**Privzeto**: `true`

### Nevarno območje {#danger-zone}

:::warning Opozorilo

Te nastavitve spreminjaj le, če razumeš njihove posledice.

:::

Spodnjo nastavitev grafičnega pospeševanja si delijo vsi profili, zato je označena z **Vsi profili**. V nastavitvah M³ je na kartici **Globalne nastavitve**.

#### Osnovni URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Osnovna domena, ki se uporablja za prenos publikacij in multimedijske vsebine.

**Privzeto**: `jw.org`

#### Grafično pospeševanje {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Izberi, kako M³ uporablja GPU na tem računalniku. To je nastavitev za celoten računalnik, ne za posamezen profil, in za spremembo je potreben ponovni zagon. Varno jo je spremeniti: izberi način, ki na tem računalniku deluje najbolje.

**Možnosti**:

- **Polno pospeševanje**: vse nariše in dekodira GPU. Najboljše delovanje; uporabi to možnost, razen če opaziš grafične težave.
- **Programski vmesnik, video na GPU**: vmesnik nariše CPU, medtem ko dekodiranje in prikaz videa ostaneta na GPU. Video ostane gladek, vendar sta lahko drsenje in premikanje oken počasnejša. To je priporočena rešitev za grafične napake, utripanje ali črne zaslone.
- **Vse programsko**: GPU se sploh ne uporablja. Najpočasnejša možnost za video; uporabi jo le, če tudi drugi načini kažejo težave.

**Privzeto**: Polno pospeševanje

#### Skrij opomnik za strojno pospeševanje {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Skrij opomnik, da je aktiven programski grafični način. Opomnik vodi nazaj do grafične nastavitve, kjer je mogoče pospeševanje znova vklopiti.

**Privzeto**: `false`

#### Onemogoči pridobivanje vsebine {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Popolnoma onemogoči samodejni prenos multimedijske vsebine. To možnost uporabi le za profile, namenjene posebnim dogodkom ali drugim prilagojenim nastavitvam.

**Privzeto**: `false`

## Nasveti za optimalno nastavitev {#configuration-tips}

### Za nove uporabnike {#new-users}

1. Da bi nastavil osnovne nastavitve, začni z nastavitvenim čarovnikom
2. Vklopi »Omogoči predvajanje multimedijske vsebine«, da dostopaš do predstavitvenih funkcij
3. Natančno nastavi urnik shodov
4. Nastavi povezavo s programom OBS, če uporabljaš hibridne shode

### Za napredne uporabnike {#advanced-users}

1. Uporabi mapo v skupni rabi za dodajanje multimedijske vsebine iz shrambe v oblaku, kot sta Dropbox ali OneDrive
2. Omogoči samodejni izvoz multimedijske vsebine zaradi varnostnega kopiranja
3. Nastavi bližnjice na tipkovnici za učinkovito upravljanje
4. Nastavi povezavo z Zoomom za samodejno deljenje zaslona

### Optimizacija zmogljivosti {#performance-optimization}

1. Predpomni video datoteke pesmarice za boljše delovanje
2. Uporabi ustrezno največjo ločljivost glede na svoje potrebe
3. Nastavi samodejno čiščenje predpomnilnika, da varčuješ s prostorom na disku
4. Razmisli o omejeni povezavi, če imaš omejeno pasovno širino

### Odpravljanje težav {#settings-guide-troubleshooting}

- Če se multimedijska vsebina ne prenaša, preveri nastavitve urnika shodov
- Če povezava z OBS ne deluje, preveri nastavitve vrat in gesla
- Če je delovanje počasno, poskusi omogočiti dodatni predpomnilnik ali zmanjšati ločljivost
- Če imaš težave z jezikom, preveri tako jezik uporabniškega vmesnika kot jezik multimedijske vsebine
- Če udeleženci na Zoomu ne slišijo zvoka multimedijske vsebine, nastavi avdio nastavitve Zooma ali uporabi možnost »Share Computer Sound«
- **Nasvet**: Razmisli o povezavi z Zoomom namesto s programom OBS Studio, saj je upravljanje zvoka pri Zoomu enostavnejše
