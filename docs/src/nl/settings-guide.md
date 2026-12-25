# Instellingen Gids {#settings-guide}

Deze uitgebreide gids legt alle instellingen uit die beschikbaar zijn in M³, georganiseerd per categorie. Het begrijpen van deze instellingen zal je helpen om M³ perfect te configureren voor de behoeften van je gemeente.

De meeste instellingen horen bij het profiel dat je gebruikt. De paar instellingen die in de instellingen van M³ met **Alle profielen** zijn gemarkeerd, worden door alle profielen gedeeld: als je er één wijzigt, verandert die voor alle profielen.

## Algemeen {#application-configuration}

### Weergave Taal {#display-language}

<!-- **Setting**: `localAppLang` -->

Kies de taal voor de interface van M³. Dit is onafhankelijk van de taal die wordt gebruikt voor media downloads.

**Opties**: Alle beschikbare interfacetalen (Engels, Spaans, Frans, enz.)

**Standaard**: Engels

### Donkere modus {#dark-mode}

<!-- **Setting**: `darkMode` -->

Bepaal het weergavethema van M³.

**Opties**:

- Automatisch wisselen op basis van systeemvoorkeur
- Altijd donkere modus gebruiken
- Altijd lichte modus gebruiken

**Standaard**: Auto

### Eerste dag van de week {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Stel in welke dag in de datumvelden in Instellingen, zoals de datum van het bezoek van de kringopziener, als eerste dag van de week geldt. De kalender bovenaan het venster toont de weken altijd van maandag tot en met zondag, net als de vergaderweken.

**Opties**: Zondag tot en met zaterdag

**Standaard**: Maandag

### Datumnotatie {#date-format}

<!-- **Setting**: `localDateFormat` -->

Notatie die wordt gebruikt om datums in de app weer te geven.

**Voorbeeld**: D MMMM YYYY

**Standaard**: D MMMM YYYY

### Automatisch starten bij aanmelden {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Start M³ automatisch wanneer de computer opstart.

**Standaard**: `false`

## Gemeentevergaderingen {#congregation-meetings}

### Gemeentenaam {#congregation-name}

<!-- **Setting**: `congregationName` -->

De naam van je gemeente. Dit wordt gebruikt voor organisatie en weergave.

**Standaard**: Leeg (moet tijdens de installatie worden ingesteld)

### Mediataal {#meeting-language}

<!-- **Setting**: `lang` -->

De primaire taal voor mediadownloads. Dit moet overeenkomen met de taal die in je gemeentevergaderingen wordt gebruikt.

**Opties**: Alle beschikbare talen van de officiële website van Jehovah's Getuigen

**Standaard**: Engels (E)

### Tweede mediataal {#fallback-language}

<!-- **Setting**: `langFallback` -->

Een secundaire taal die wordt gebruikt wanneer media niet beschikbaar is in de primaire taal.

**Opties**: Alle beschikbare talen van de officiële website van Jehovah's Getuigen

**Standaard**: Geen

### Lokale taalvariant {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Sommige video's zijn ook beschikbaar in een regionale variant van de mediataal, zoals Canadees-Frans voor Frans. Deze instelling kiest die variant en wordt alleen getoond wanneer de mediataal er een heeft.

Wanneer een video beschikbaar is in de variant, gebruikt M³ die versie als ze even lang is als de gebruikelijke: dan is het dezelfde film, met een eigen soundtrack. Als de twee niet even lang zijn, kan de versie van de variant een oudere of nieuwere uitgave van de video zijn, dus houdt M³ de gebruikelijke en markeert de video in de medialijst met een oranje knop. Klik erop om beide versies naast elkaar te vergelijken, met beelden uit beide op dezelfde momenten, en kies welke je gebruikt. M³ onthoudt die keuze voor de video.

Wanneer de lokale versie dezelfde film is (of met de hand gekozen), zoekt M³ er eerst naar, dan naar de mediataal en dan naar de tweede mediataal. Anders zoekt M³ eerst in de mediataal, dan in de variant en dan in de tweede mediataal.

**Opties**: Automatisch, een van de varianten van de mediataal, of Geen. Automatisch kiest de variant van de regio van de computer, op basis van de tijdzone en de regionale instellingen. De locatie van de computer wordt niet opgezocht of ergens naartoe gestuurd.

**Standaard**: Automatisch voor nieuwe profielen, Geen voor profielen die zijn gemaakt voordat deze instelling bestond

### Doordeweekse vergaderdag {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

De dag van de week waarop je doordeweekse vergadering wordt gehouden.

**Opties**: Zondag tot en met zaterdag

**Standaard**: Geen (moet tijdens de installatie worden ingesteld)

### Doordeweekse vergadertijd {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

De begintijd van je doordeweekse vergadering.

**Formaat**: UU:MM (24-uursnotatie)

**Standaard**: Geen (moet tijdens de installatie worden ingesteld)

### Weekendvergaderdag {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

De dag van de week waarop je weekendvergadering wordt gehouden.

**Opties**: Zondag tot en met zaterdag

**Standaard**: Geen (moet tijdens de installatie worden ingesteld)

### Weekendvergadertijd {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

De begintijd van je weekendvergadering.

**Formaat**: UU:MM (24-uursnotatie)

**Standaard**: Geen (moet tijdens de installatie worden ingesteld)

### Week van het bezoek van de kringopziener {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

De week van het volgende bezoek van de kringopziener.

**Formaat**: MM/DD/JJJJ

**Standaard**: Geen

### Datum van de Herdenking {#memorial-date}

<!-- **Setting**: `memorialDate` -->

De datum van de volgende Herdenking.

**Formaat**: MM/DD/JJJJ

**Standaard**: Automatically retrieved periodically

### Wijzigingen in het vergaderschema {#meeting-schedule-changes}

Met deze instellingen kun je tijdelijke wijzigingen in je vergaderschema configureren:

- **Wijzigingsdatum**: Wanneer de wijziging ingaat
- **Eenmalige wijziging**: Of dit een permanente of tijdelijke wijziging is
- **Nieuwe doordeweekse vergaderdag**: Nieuwe dag voor de doordeweekse vergadering
- **Nieuwe doordeweekse vergadertijd**: Nieuwe tijd voor de doordeweekse vergadering
- **Nieuwe openbare vergaderdag**: Nieuwe dag voor de weekendvergadering
- **Nieuwe openbare vergadertijd**: Nieuwe tijd voor de weekendvergadering

### Automatische updates van het vergaderschema {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Als dit is ingeschakeld, controleert M³ regelmatig op de officiële website van Jehovah's Getuigen of de vergaderdagen en -tijden zijn gewijzigd, en werkt het huidige profiel automatisch bij.

Dit werkt alleen voor profielen die zijn toegevoegd met de zoekfunctie voor gemeenten en waarvan de gemeentenaam niet handmatig is gewijzigd. Als de synchronisatie is uitgeschakeld omdat de gemeentenaam is gewijzigd, gebruik dan **Schemasynchronisatie inschakelen** om het profiel opnieuw te koppelen.

#### Schemasynchronisatie inschakelen {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Koppelt het huidige profiel opnieuw aan de zoekfunctie voor gemeenten, zodat de vergaderdagen en -tijden weer automatisch kunnen worden bijgewerkt. Wordt alleen getoond als de gemeentenaam handmatig is gewijzigd, omdat juist dat de koppeling verbreekt.

#### Vergaderschema vernieuwen {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Synchroniseer handmatig het huidige en toekomstige vergaderschema met de informatie van de officiële website.

### Hulp bij het instellen van Zoom voor deelnemers op afstand {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Wie een onderdeel via Zoom heeft, is op de tv te zien in het Zoom-venster, dat normaal achter het mediavenster verborgen is: verberg het mediavenster om het te tonen. Vóór elke vergadering vraagt M³ of iemand die dag een onderdeel via Zoom heeft (vóór de weekendvergadering: of de spreker de lezing via Zoom houdt). Zo ja, dan helpt M³ je om het Zoom-venster op de tv klaar te zetten: het verbergt het mediavenster even, zodat je kunt controleren of het Zoom-venster op de tv staat en het hele scherm vult, legt uit hoe je het schermvullend maakt als dat niet zo is (dubbelklik in het midden van het Zoom-venster), toont het mediavenster weer over het Zoom-venster, wijst je op de knoppen die het verbergen en tonen als het tijd is om het Zoom-venster te tonen, en laat je dan weten wanneer alles klaarstaat.

Als **Meeting window view** in Zoom op **Dual window** staat, toont Zoom de deelnemers in een tweede venster dat op de tv kan blijven staan. Als de [Zoom-vergaderbeheerder](#zoom-meeting-manager) is ingeschakeld, verplaatst M³ dat venster ook voor je naar de tv en maakt het schermvullend.

M³ vraagt dit één keer per vergadering, vanaf iets meer dan een uur voor het begin tot de vergadering begint, en alleen als het mediavenster een eigen scherm vult. Kies **Niet meer vragen** en daarna **Uitzetten** om de vraag uit te zetten.

Na **Ja** vraagt M³ ook welke onderdelen via Zoom worden verzorgd, en voegt het voor elk ervan een stap **Mediavenster verbergen** en een stap **Mediavenster tonen** toe aan de medialijst: zie [Stappen voor onderdelen via Zoom](/user-guide#zoom-part-steps). Je kunt ook [de Zoom-configuratie in je browser uitproberen](/zoom-display-setup-demo).

**Standaard**: `true`

## Media en afspelen {#media-retrieval-and-playback}

### Beperkte gegevensverbinding {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Schakel dit in als je een beperkte dataverbinding gebruikt om bandbreedte te besparen.

**Standaard**: `false`

### Mediavenster {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Schakel de functie voor het mediavenster in. Dit is nodig om media op een tweede scherm te presenteren.

**Standaard**: `false`

#### Mediavoorbeeld inschakelen {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Toon een live voorbeeld van het mediavenster terwijl er een afbeelding of video wordt weergegeven.

**Standaard**: `true`

#### Afspelen gepauzeerd starten {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Start video's gepauzeerd wanneer het afspelen begint.

**Standaard**: `false`

### Achtergrondmuziek {#settings-guide-background-music}

#### Muziek inschakelen {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Schakel de achtergrondmuziekfunctie in.

**Standaard**: `true`

#### Muziek automatisch starten {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Start achtergrondmuziek automatisch wanneer M³ wordt gestart, indien van toepassing.

**Standaard**: `true`

#### Vergadering-stopbuffer {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Hoeveel seconden vóór de begintijd van de vergadering de achtergrondmuziek moet stoppen.

**Bereik**: 0-300 seconden

**Standaard**: 60 seconden

#### Muziekvolume {#music-volume}

<!-- **Setting**: `musicVolume` -->

Volumeniveau voor achtergrondmuziek (1-100%).

**Standaard**: 100%

### Opties voor afspelen en downloaden {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Fade-overgangen voor mediavenster inschakelen {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Schakel fade-in/out-overgangen in bij het tonen of verbergen van het mediavenster.

**Standaard**: `true`

#### Regeling van de afspeelsnelheid inschakelen {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Sta toe dat de afspeelsnelheid van audio en video wordt aangepast via het contextmenu van het media-item.

**Standaard**: `false`

#### Medialogo verbergen {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Verberg het logo in het mediavenster.

**Standaard**: `false`

#### Maximale resolutie {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Maximale resolutie voor gedownloade mediabestanden.

**Opties**: 240p, 360p, 480p, 720p, 1080p

**Standaard**: 720p

#### Gedrukte media opnemen {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Media uit gedrukte publicaties opnemen in mediadownloads.

**Standaard**: `true`

#### Voetnoten uitsluiten {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Indien mogelijk afbeeldingen van voetnoten uitsluiten van mediadownloads.

**Standaard**: `false`

#### Extra video's uit de Wachttoren-studie uitsluiten {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Sluit extra video's uit waarnaar in de paragrafen van de Wachttoren-studie wordt verwezen.

**Standaard**: `false`

#### Video's voor de Gemeentebijbelstudie uitsluiten {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Kies publicaties waarvan de video's waarnaar verwezen wordt niet getoond moeten worden tijdens de Gemeentebijbelstudie. Zoek op titel of symbool van de publicatie.

**Standaard**: Wees moedig en vertrouw op Jehovah (`wcg`)

#### Media uit de th-brochure uitsluiten {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Media uit de brochure "Leg je toe op voorlezen en onderwijzen" (th) uitsluiten van mediadownloads.

**Standaard**: `true`

### Ondertitels {#subtitles}

#### Ondertiteling inschakelen {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Schakel ondersteuning voor ondertiteling in bij het afspelen van media.

**Standaard**: `false`

#### Ondertitelingstaal {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Taal voor ondertiteling (kan verschillen van de mediataal).

**Opties**: Alle beschikbare talen van de officiële website van Jehovah's Getuigen

**Standaard**: Geen

### Cachebeheer {#cache-management}

#### Videobestanden van koninkrijksliederen cachen {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Sla alle liedvideo's vooraf op in de cache voor betere prestaties. Houd er rekening mee dat de mediacache hierdoor groter wordt.

**Standaard**: `false`

#### Cachelocatie {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Aangepaste locatie voor het opslaan van gecachte mediabestanden.

**Standaard**: Systeemstandaardlocatie

#### Cache automatisch legen inschakelen {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Verwijder oude cachebestanden automatisch om schijfruimte te besparen.

**Standaard**: `true`

### Pinyin-liedtitels {#pinyin-song-titles}

#### Pinyin-liederen bij voorkeur gebruiken {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Als er in de map met pinyin-liederen een pinyinversie van een vergaderlied staat, wordt die gebruikt in plaats van het standaardlied.

**Standaard**: `false`

#### Map met pinyin-liederen {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Map met pinyin-liedvideo's (bijv. `sjjm_s-Pi_CHS_066_r720P.mp4`). Als er een pinyinbestand wordt gevonden dat bij het liednummer van de vergadering past, wordt dat afgespeeld in plaats van het standaardlied.

**Standaard**: Empty

### Media-export {#settings-guide-media-export}

#### Automatische media-export inschakelen {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exporteer mediabestanden automatisch naar een opgegeven map.

**Standaard**: `false`

#### Exportmap voor media {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Mappad waarnaar mediabestanden automatisch worden geëxporteerd.

**Standaard**: Empty

#### Bestanden converteren naar MP4 {#convert-files-to-mp4}

**Instelling**: `convertFilesToMp4`

Zet geëxporteerde mediabestanden om naar MP4-formaat voor betere compatibiliteit.

**Standaard**: `false`

### Gedeelde map (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Deze instellingen staan in de categorie **Integraties**.

M³ kan media aan je vergaderingen toevoegen vanuit een map die gesynchroniseerd wordt door een cloudopslag-app, zoals Dropbox, OneDrive, iCloud Drive of Google Drive. Dit is handig als anderen media voor hun onderdelen voorbereiden en met je delen, of als M³ op meer dan één computer wordt gebruikt. Een map op deze computer of op je netwerk werkt ook.

M³ maakt in de gedeelde map een map aan voor elke komende vergadering, met de datum van de vergadering als naam in de vorm jaar-maand-dag, gevolgd door de dag van de week (bijvoorbeeld `2026-03-25 Woensdag`). Zet foto's, video's, audiobestanden of JW Library-afspeellijsten in de map van een vergadering, en ze worden automatisch toegevoegd aan de medialijst van die vergadering. Wil je bestanden voor een andere dag toevoegen, maak dan een map voor die dag aan met een naam in dezelfde vorm. Al het andere in de gedeelde map wordt genegeerd.

:::tip Tip

Maak een nieuwe map aan die je alleen hiervoor gebruikt, zoals "Vergadermedia", en stel in je cloudopslag-app in dat die altijd op deze computer blijft (vaak "offline beschikbaar" genoemd), zodat de bestanden klaarstaan voordat de vergadering begint.

:::

#### Media toevoegen uit een gedeelde map {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Voeg de bestanden die in de gedeelde map worden gezet automatisch toe aan de juiste vergadering.

**Standaard**: `false`

#### Gedeelde map {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

De map waaruit media wordt toegevoegd. De installatiewizard biedt aan om die voor je in te stellen.

**Standaard**: Empty

#### Mappen van eerdere vergaderingen verwijderen {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Verwijder als een week voorbij is de gedateerde mappen van die week, samen met de bestanden erin, zodat de gedeelde map overzichtelijk blijft. Omdat de map gedeeld is, worden ze ook verwijderd voor iedereen die hem gebruikt. Schakel dit uit om ze te bewaren.

**Standaard**: `true`

## Vergadertimer {#meeting-timer}

### Vergadertimer inschakelen {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Schakel een apart timervenster in om de tijd van vergaderonderdelen bij te houden. Dit is een bètafunctie en mag alleen worden ingeschakeld als dat plaatselijk is goedgekeurd.

**Standaard**: `false`

### Gedrag van het timervenster {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Stel in of het timervenster automatisch opent, of timers voor sprekers standaard optellen of aftellen, of de klok de 12- of 24-uursnotatie gebruikt, en of de huidige timerwaarde op de timerknop van de actiebalk wordt getoond.

### Klok {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Kies hoe de klok de tijd toont, in het timervenster en in de weergave op afstand:

- **A.m./p.m. tonen op de klok**: toont a.m. of p.m. bij de tijd. Zet het uit voor een kortere klok die alleen de tijd toont. Deze optie verschijnt alleen als de klok de 12-uursnotatie gebruikt.
- **Seconden tonen op de klok**: toont de seconden van de tijd, of de secondewijzer op de analoge klok. De timer van de onderdelen en het aftellen tonen altijd hun seconden.

Beide staan standaard aan.

Als de seconden worden getoond, maakt **Seconden kleiner tonen** ze kleiner en minder fel, verhoogd naast de minuten, zodat de uren en minuten opvallen. Dit staat standaard uit en verandert de analoge klok niet.

### Snelle toegang tot de timer {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Kies hoe je de timer vanuit het hoofdvenster bereikt:

- **Snelle bediening bij aanwijzen van de timerknop**: als je de muisaanwijzer op de timerknop op de actiebalk houdt, zie je het onderdeel dat getimed wordt, met de knoppen Starten, Pauzeren, Stoppen en Volgend onderdeel, zonder het volledige pop-upvenster van de timer te openen. Standaard ingeschakeld.
- **Een timerpaneel tonen in het hoofdvenster**: houdt de hele lijst met vergaderonderdelen en de timerbediening altijd in beeld, in een paneel dat rechts in het hoofdvenster is vastgezet. Het volledige pop-upvenster blijft via de actiebalk beschikbaar voor de instellingen van het venster en de weergave.

### Raad apart timen {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Time de minuut raad na het bijbellezen en elk onderdeel bij Leg je toe op de velddienst als een apart onderdeel. De raad staat onder het onderdeel waarop hij volgt, en **Volgend onderdeel** gaat van het onderdeel van de leerling naar de raad en dan naar het volgende onderdeel. Zo kan de voorzitter zien hoeveel van de minuut er nog over is, terwijl de tijd van de leerling zelf nog steeds wordt vastgelegd voor het tijdrapport, waarin de raad een eigen regel krijgt.

De raad duurt altijd één minuut. Het schema van de vergadering, de geplande begintijden en de indicator voor voor- of achterstand blijven hetzelfde als wanneer deze instelling uit staat.

**Standaard**: `false`

### Timer op afstand {#timer-remote}

De timer op afstand is nu de [weergave op afstand](#remote-view), met een eigen sectie in Instellingen: naast de timer kan die het aftellen tot de vergadering en de opgestoken handen in Zoom tonen. Profielen waarin de timer op afstand aan stond, hebben de weergave op afstand aan, met de timer, op dezelfde poort. De tablet wordt één keer met een code gekoppeld (zie [Apparaten koppelen](#remote-view-pairing)).

### Weergaveformaten van de timer {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Kies analoge of digitale weergaveformaten voor de huidige tijd en voor het aftellen. De waarschuwingsindicator voor het aftellen kan de analoge aftelring tijdens de laatste minuut naar een waarschuwingskleur laten verschuiven.

Het aftelformaat **Analoge klok met tijdboog** toont de resterende tijd van een onderdeel als een taartpunt op een analoge wijzerplaat, van de minutenwijzer tot het geplande einde, zodat je in één oogopslag zowel de huidige tijd als de resterende tijd ziet. Overschrijding wordt getoond als een tweede taartpunt in de kleur voor overschrijding. Het geldt ook voor het aftellen vóór de vergadering en werkt in optelmodus.

### Aftellen tot de vergadering en schemastatus {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Toon het aftellen vóór geplande vergaderingen en laat optioneel zien of de vergadering voor of achter loopt op het schema. Het aftellen tot de vergadering verschijnt alleen op de timerweergave, niet in het mediavenster.

### Studie inkorten bij een late start {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

In de aftelmodus telt de timer de Gemeentebijbelstudie en de Wachttoren-studie af tot hun geplande eindtijd, zodat een studie die te laat begint, wordt ingekort en de vergadering toch op tijd kan eindigen. Een studie die 5 minuten te laat begint, krijgt bijvoorbeeld 25 minuten in plaats van 30. Een studie die op tijd of eerder begint, houdt de volledige tijd: ze duurt nooit langer dan gepland. Andere onderdelen krijgen altijd hun volledige tijd.

Zonder deze instelling krijgt een studie de volledige tijd, hoeveel te laat ze ook begint, tenzij je de eindtijd ervan in het pop-upvenster van de timer wijzigt. Een eindtijd die je daar wijzigt, wordt altijd gebruikt, of deze instelling nu aan of uit staat.

**Standaard**: `false`

### Uiterlijk van de timer en overschrijding {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Pas de tekstgrootte en kleuren van de timer aan en stel indicatoren voor overschrijding in, zoals afwijkende kleuren, knipperen en in optelmodus alleen de verstreken overschrijding tonen.

Zet **Grootte van de timer** op **Venster vullen** voor zo groot mogelijke cijfers. De tijd, de timer van de onderdelen en het aftellen worden dan zo groot als het timervenster toelaat, hoe groot of klein het ook is.

## Weergave op afstand {#remote-view}

### Weergave op afstand {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Als deze optie aan staat, biedt M³ op je lokale netwerk een alleen-lezen scherm aan voor een tablet of telefoon bij het spreekgestoelte, zodat de spreker de tijd ziet zonder dat die op het scherm van de gemeente of in een Zoom-deling te zien is. Alle bediening blijft in M³, en alleen [gekoppelde apparaten](#remote-view-pairing) kunnen het zien.

Wat het toont, heeft voor elk onderdeel een eigen instelling:

- **Vergadertimer tonen**: het onderdeel dat getimed wordt, de resterende tijd en de overtijd, tijdens de vergadering. Dit wordt alleen aangeboden als de vergadertimer aan staat.
- **Aftellen tot de vergadering tonen**: vóór de vergadering het aftellen tot de begintijd, volgens het vergaderschema. **Begin zoveel minuten van tevoren met aftellen** bepaalt wanneer het verschijnt.
- **Opgestoken handen uit Zoom tonen**: de Zoom-deelnemers die hun hand hebben opgestoken, in de volgorde waarin ze dat deden (Windows). Dit blijft grijs tot de [hulp bij opgestoken handen](#zoom-meeting-manager-hand-alert) van de Zoom-vergaderbeheerder aan staat, met een link naar de instelling die eerst aan moet.
- **Opgestoken handen altijd als lijst tonen**: toont die opgestoken handen ook zonder **Focusindeling** en zonder foto of video in de genummerde lijst naast de timer, in plaats van de grote gele hand en de regel met namen. Staat standaard uit. Dit wordt alleen aangeboden als **Opgestoken handen uit Zoom tonen** aan staat en **Focusindeling**, waarin ze altijd in een lijst staan, uit staat.
- **Mediavenster tonen** (bèta): de foto's en video's die het mediavenster toont (zie [Mediavenster](#remote-view-media)).

Als er verder niets te tonen is, toont het scherm de tijd. Met **Scherm aan houden** (standaard aan) houdt de pagina het scherm van het apparaat wakker zolang ze open is, zodat een tablet bij het spreekgestoelte niet vergrendelt of dimt midden in een onderdeel. Dit stel je hier in M³ in, niet op het apparaat. Waar de browser dat niet toestaat op het gewone HTTP-adres van de pagina, speelt hij een stille video af om het scherm aan te houden.

**Standaard**: `false`; als het aan staat, worden de timer, het aftellen (vanaf 10 minuten van tevoren) en de opgestoken handen getoond.

### Mediavenster (bèta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Toont de foto of video die het mediavenster toont, zodat de spreker ziet wat de gemeente ziet, met de resterende tijd van een video. Bij een lied toont het de titel en de resterende tijd. De timer verhuist naar een kaart ernaast, met de opgestoken handen eronder, en op een rechtop gehouden telefoon staat alles onder elkaar. Als er verder niets getoond wordt, neemt de media het hele scherm in.

Het apparaat speelt het bestand zelf af, zonder geluid, zodat deze computer geen extra werk heeft: een foto volgt M³ als die wordt ingezoomd en verschoven, en een video start zodra die echt in het mediavenster speelt en volgt daarna de positie en snelheid van M³. Het apparaat houdt de klok van M³ aan en meet de vertraging van het netwerk, zodat een video niet achterloopt door de tijd die het kost om er te komen; een klein verschil wordt goedgemaakt door iets sneller of langzamer af te spelen, en een verschil van meer dan een halve seconde door een sprong. M³ laat het apparaat alleen iets weten als er iets verandert (afspelen, pauzeren, stoppen, snelheid, een sprong naar een ander punt) en controleert de positie van de video elke 5 seconden. Een website die in het mediavenster wordt getoond, verschijnt niet op het apparaat. Elk bestand is alleen bereikbaar voor gekoppelde apparaten, op een adres dat ervoor gemaakt is en dat niet meer werkt zodra het niet meer getoond wordt. Een apparaat dat het formaat van een video niet kan afspelen, toont in plaats daarvan de titel en de resterende tijd.

**Standaard**: `false`.

### Focusindeling {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Toont de tijd in een grote voortgangsring in plaats van de gewone tijd: blauwgroen zolang er nog tijd genoeg is, geel in de laatste minuut en daarna rood met de hoeveelheid over tijd (`+02:18`). Ernaast staan de opgestoken handen, in de volgorde waarin ze zijn opgestoken, de eerste vier met naam en de rest als aantal, en bij elke nieuwe hand verschijnt een paar seconden lang een banner ‘Hand opgestoken’.

**Standaard**: `true`

### Apparaten koppelen {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Een tablet of telefoon moet één keer gekoppeld worden voordat die de weergave op afstand kan zien; tot dan ziet die alleen een scherm dat om een code vraagt. De knop van de weergave op afstand op de actiebalk (of hier **Apparaat koppelen**) opent het pop-upvenster van de weergave op afstand, met een QR-code, het adres dat je moet openen en een 6-cijferige code:

- Scan de QR-code met de camera van het apparaat, en het is meteen gekoppeld.
- Of open het adres in de browser van het apparaat en typ de code. De code verandert elke minuut, en de vorige blijft nog een minuut werken.

Codes werken alleen zolang dat pop-upvenster in M³ open is. Na 5 verkeerde codes binnen een minuut moet een apparaat een minuut wachten, en M³ waarschuwt je als iemand het blijft proberen. Een gekoppeld apparaat wordt op deze computer onthouden en maakt de volgende keer vanzelf verbinding. Hetzelfde pop-upvenster toont de gekoppelde apparaten en welke er nu verbonden zijn, en laat je ze een andere naam geven of er een vergeten, waardoor de verbinding meteen wordt verbroken. Een apparaat dat 90 dagen geen verbinding heeft gemaakt, wordt vergeten.

Met **Koppelscherm vóór elke vergadering tonen** aan opent M³ dit pop-upvenster vanzelf op vergaderdagen, na de Zoom-stappen en de controle van de liederen, tenzij een gekoppeld apparaat die dag al verbinding heeft gemaakt.

Op een iPad of iPhone houdt een weergave op afstand die aan het beginscherm is toegevoegd, haar eigen gegevens gescheiden van Safari: koppel haar van daaruit, door de code te typen.

**Standaard**: `true` (tonen vóór elke vergadering)

### Poort en netwerk {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

De netwerkpoort waarop de weergave op afstand wordt aangeboden. Wijzig deze alleen als een ander programma de poort al gebruikt. De adressen die je op het apparaat moet openen, staan onder deze instelling, met een kopieerknop, eerst het adres waarmee deze computer op het netwerk zit (niet dat van een virtuele adapter, zoals die van WSL, een virtuele machine of een VPN).

Als de pagina wel op deze computer opent maar niet op de tablet, blokkeert Windows Firewall hem waarschijnlijk. Windows vraagt maar één keer of M³ verbindingen mag aannemen, en als die vraag is weggeklikt, of als M³ alleen op privénetwerken is toegestaan terwijl het netwerk van de computer openbaar is, blijft Windows blokkeren zonder het opnieuw te vragen. In Windows waarschuwt M³ daarvoor onder de adressen, en **Toestaan in Windows Firewall** laat de pagina door nadat Windows om de toestemming van een beheerder heeft gevraagd. De versie uit de Microsoft Store staat dit bij de installatie al toe.

**Standaard**: `8787`

## Integraties {#integrations}

Deze categorie bevat ook de instellingen voor de [gedeelde map](#settings-guide-folder-monitoring), om media toe te voegen uit Dropbox, OneDrive, iCloud Drive of Google Drive.

### Zoom-integratie {#settings-guide-zoom-integration}

#### Zoom inschakelen {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Schakel Zoom-vergaderintegratiefuncties in.

**Standaard**: `false`

#### Sneltoets voor schermdelen {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Sneltoets om Zoom-schermdeling te starten.

**Standaard**: Geen

#### Mediavenster automatisch focussen {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Focus het mediavenster automatisch nadat het scherm delen in Zoom is gestart. Dit is meestal niet nodig, maar kan op sommige systemen helpen als het mediavenster regelmatig de focus verliest nadat het scherm delen is gestart.

**Standaard**: `false`

### Zoom-vergaderbeheerder {#zoom-meeting-manager}

De Zoom-vergaderbeheerder (bèta, alleen Windows) bedient de Zoom-desktopapp voor je rond elke vergadering. De configuratieassistent, die wordt aangeboden als je de functie inschakelt, leidt je door elke automatisering.

#### Terwijl M³ Zoom bedient {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom biedt geen echte interface voor automatisering, dus M³ bestuurt de Zoom-app via de toegankelijkheidsinterface, die werkt zonder de muis te bewegen, ook terwijl Zoom zijn werkbalk verbergt. Zoom haalt zijn venster wel even naar voren wanneer M³ op de knoppen ervan drukt, en de muis beweegt alleen als laatste redmiddel, als Zoom op geen enkele andere manier reageert. Telkens wanneer M³ Zoom bedient, bedekt het zijn eigen venster met de melding "M³ bedient Zoom", waarin staat wat er gebeurt, met een knop **Deze automatisering annuleren**. Dezelfde melding verschijnt tijdens de controles van de configuratieassistent en tijdens de zelftest. Een globale sneltoets (standaard `Ctrl+Alt+Escape`), die alleen actief is terwijl een automatisering loopt, annuleert die vanaf elke plek, zelfs als Zoom de focus heeft. Annuleren stopt M³ meteen; Zoom kan dan half afgehandeld achterblijven, dus controleer Zoom even.

**Standaard**: `Ctrl+Alt+Escape`

#### Hulp bij opgestoken handen {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Tijdens een vergadering kijkt M³ elke seconde in de deelnemerslijst van Zoom of er handen zijn opgestoken. Terwijl je in Zoom deelt, verbergt Zoom zijn vergadervenster en daarmee ook de lijst: M³ opent de lijst dan in een eigen venster via de werkbalk voor delen van Zoom, om hem te kunnen blijven lezen. Als iemand de hand opsteekt, kun je via een melding in M³ met één klik **het dempen van die deelnemer opheffen**, en als die klaar is met spreken, met nog een klik **de deelnemer weer dempen en de hand laten zakken**. De Zoom-knop op de actiebalk toont de opgestoken handen met dezelfde knoppen. Elke actie gaat naar de eigen rij van die deelnemer in Zoom, op basis van de exacte naam; als twee deelnemers dezelfde naam hebben, doet M³ bij geen van beiden iets.

Als de [vergadertimer](#meeting-timer) is ingeschakeld, verschijnt er voor de voorzitter ook een grote hand met de naam van de deelnemer op de timerweergave, en met een knop **Handsignaal** in de pop-upvensters van de timer en Zoom kun je die zelf tonen. Dit deel heeft de timerweergave nodig; de meldingen en knoppen werken ook zonder.

Zoom geeft opgestoken handen aan in zijn eigen taal, dus M³ moet eerst leren hoe: klik, terwijl je vergadering in Zoom geopend is, op **Configuratieassistent openen** en daarna, bij de stap over opgestoken handen, op **Mijn hand opsteken en laten zakken**. M³ steekt je eigen hand op, leest hoe Zoom die in de deelnemerslijst aangeeft en met welk menu-item de hand weer omlaag gaat, en laat de hand daarna weer zakken.

**Standaard**: `false`

#### Vensterindeling {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ kan het vergadervenster van Zoom, en zijn eigen hoofdvenster, op je schermen neerzetten waar jij ze wilt. De configuratieassistent vraagt waar in twee stappen, die de knop **Indeling kiezen** hier op elk moment weer opent:

1. Kies op een kaart van je schermen, zoals ze zijn geplaatst, het scherm voor de Zoom-vergadering. Het scherm dat het mediavenster vult, staat er nooit tussen. Als het scherm van Zoom niet het scherm is waarop M³ staat, kies dan of Zoom het voor zichzelf heeft of het deelt met M³ (M³ gaat dan ook daarheen).
2. Versleep op een tekening van dat scherm in zijn echte vorm de scheidingslijn om het te verdelen tussen M³ en Zoom. Die springt naar de gebruikelijke verhoudingen (de helft, een derde, een kwart enzovoort); houd `Alt` ingedrukt om hem vrij te verslepen. De scheidingslijn maakt een venster nooit kleiner dan het kan zijn: Zoom heeft meer ruimte nodig zolang de deelnemerslijst open is. Op een staand scherm komen de twee vensters boven elkaar.

Zodra de vergadering opent, opent M³ de deelnemerslijst van Zoom als je daarom hebt gevraagd, en zet daarna beide vensters op hun plek. Vanaf dan houdt het Zoom op zijn plek: als Zoom zijn venster uit zichzelf verplaatst of van grootte verandert, na schermdeling of als de deelnemerslijst opent of sluit, zet M³ het terug. Als je Zoom zelf verplaatst of van grootte verandert, laat M³ het tot de volgende vergadering waar je het neerzet. Elke keer dat M³ Zoom uit zichzelf verplaatst, laat een melding dat weten, met twee knoppen voor als dat in de weg zit: **Zoom met rust laten** stopt het tot M³ opnieuw start, en **Uitschakelen** schakelt de vensterindeling uit tot je die hier weer inschakelt. Als er schermen worden aangesloten of verwijderd, schikt M³ de vensters opnieuw; als het scherm van Zoom er niet meer is, deelt Zoom het scherm van M³ en laat M³ je dat weten.

Terwijl Zoom het mediavenster deelt, verbergt het zijn eigen vergadervenster, met de deelnemerslijst erbij. Met **Deelnemerslijst tonen tijdens het delen** aan opent M³ dan de deelnemerslijst van Zoom in een eigen venster, op de plek van Zoom, zodat je blijft zien wie de hand opsteekt om commentaar te geven. Als je die sluit, blijft die dicht tot de volgende keer delen; Zoom sluit die zelf als het delen stopt, en het vergadervenster komt terug op zijn plek.

Als **Meeting window view** in Zoom op **Dual window** staat (**Use dual monitors** in oudere versies van Zoom), opent Zoom een tweede venster (met het gedeelde scherm of de spreker). M³ zet het schermvullend op het scherm van het mediavenster, achter het mediavenster: verberg het mediavenster om het te tonen, bijvoorbeeld om de deelnemers te zien.

Als **Uitlijnen met Windows** aan staat, lijnt M³ de twee vensters naast elkaar uit met de uitlijnfunctie van Windows zelf, alsof je ze naar de randen van het scherm hebt gesleept, zodat ze allebei van grootte veranderen als je de rand tussen ze versleept. Daarvoor haalt M³ elk venster even naar voren.

De knop **Vensters schikken** in het Zoom-pop-upvenster zet op elk moment alles terug op zijn plek. De vensterindeling wordt per computer bewaard, omdat die van de schermen afhangt.

**Standaard**: uit

### OBS Studio-integratie {#settings-guide-obs-integration}

#### OBS inschakelen {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Schakel OBS Studio-integratie in voor automatisch scènewisselen.

**Standaard**: `false`

:::warning Belangrijke opmerking

**Audioconfiguratie vereist**: De OBS Studio-integratie regelt alleen schermdeling. Audio van M³-media wordt **niet automatisch doorgestuurd** naar Zoom-deelnemers wanneer je OBS Studio gebruikt. Je moet daarom Zooms instellingen voor Originele audio configureren of "Computergeluid delen" gebruiken, zodat deelnemers de media kunnen horen. Zie de [Gebruikershandleiding](/user-guide#audio-configuration) voor gedetailleerde audio-instructies.

**Opmerking**: De Zoom-integratie gebruikt de ingebouwde schermdeling van Zoom, die audio doorgaans soepeler verwerkt dan de OBS Studio-integratie.

:::

#### OBS-poort {#obs-port}

<!-- **Setting**: `obsPort` -->

Het poortnummer voor verbinding met OBS Studio WebSocket.

**Standaard**: Geen

#### OBS-wachtwoord {#obs-password}

<!-- **Setting**: `obsPassword` -->

Het wachtwoord voor de OBS Studio WebSocket-verbinding.

**Standaard**: Geen

#### OBS-scènes {#obs-scenes}

Configureer welke OBS-scènes voor verschillende doeleinden worden gebruikt:

- **Camerascène**: Scène die de camera of het spreekgestoelte toont
- **Mediascène**: Scène voor het weergeven van media
- **Afbeeldingsscène**: Scène voor het weergeven van afbeeldingen (bijvoorbeeld een beeld-in-beeld-scène die zowel de media als de spreker toont)

#### Geavanceerde OBS-opties {#obs-advanced-options}

- **Deel afbeeldingen niet automatisch**: Stel het delen van afbeeldingen met OBS uit totdat je dat zelf doet
- **Snelschakelaar**: Schakel snel in/uit voor OBS-integratie
- **Scène wisselen na media**: Keer na media automatisch terug naar de vorige scène
- **Vorige scène onthouden**: De vorige scène onthouden en herstellen
- **Pictogrammen verbergen**: Verberg OBS-gerelateerde pictogrammen in de interface
- **Opnamebediening**: Toon knoppen waarmee je de OBS-opname vanuit M³ start en stopt

:::warning Belangrijke opmerking

**Audioconfiguratie vereist**: OBS Studio-integratie regelt alleen video-/scènewisselingen. Audio van M³-media wordt **niet automatisch doorgestuurd** naar Zoom of OBS. De videostream werkt als een virtuele camera zonder geluid, net als een webcam. Je moet daarom Zooms instellingen voor Originele audio configureren of "Computergeluid delen" gebruiken, zodat deelnemers de media kunnen horen. Zie de [Gebruikershandleiding](/user-guide#audio-configuration) voor gedetailleerde audio-instructies.

**Alternatief**: Overweeg in plaats daarvan de Zoom-integratie te gebruiken, omdat die de ingebouwde schermdeling van Zoom gebruikt, die audio soepeler verwerkt.

:::

### Aangepaste gebeurtenissen {#custom-events}

#### Aangepaste gebeurtenissen inschakelen {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Schakel aangepaste sneltoetsen in die worden geactiveerd wanneer een specifieke gebeurtenis wordt gedetecteerd (bijv. media wordt afgespeeld, gepauzeerd of gestopt).

**Standaard**: `false`

#### Sneltoetsen voor aangepaste gebeurtenissen {#custom-event-shortcuts}

##### Sneltoets voor afspelen van media {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Sneltoets die wordt geactiveerd wanneer media wordt afgespeeld.

**Standaard**: Geen

##### Sneltoets voor pauzeren van media {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Sneltoets die wordt geactiveerd wanneer media wordt gepauzeerd.

**Standaard**: Geen

##### Sneltoets voor stoppen van media {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Sneltoets die wordt geactiveerd wanneer media wordt gestopt.

**Standaard**: Geen

##### Sneltoets voor het laatste lied {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Sneltoets die wordt geactiveerd wanneer het laatste lied van de vergadering wordt afgespeeld.

**Standaard**: Geen

### Vergaderopnames {#meeting-recordings}

#### Integratie met een extern opnameprogramma inschakelen {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Laat M³ een apart opnameprogramma bedienen met sneltoetsen. Dit neemt niet op in M³ zelf; het verstuurt de ingestelde sneltoetsen wanneer je in het pop-upvenster voor vergaderopnames op **Opname starten** of **Opname stoppen** drukt.

Deze optie is verborgen als de OBS-opnamebediening is ingeschakeld. Als je OBS Studio gebruikt, gebruik dan in plaats daarvan de OBS-opnamebediening van de OBS-integratie.

**Standaard**: `false`

#### Sneltoetsen en map voor opnames {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Stel de sneltoets in die de opname start, de optionele sneltoets die de opname stopt, en de map waarin het externe programma opnamen opslaat. Als er geen stopsneltoets is opgegeven, gebruikt M³ de startsneltoets opnieuw. Als er een map is ingesteld, toont M³ een knop om die te openen.

## Interface en sneltoetsen {#interface-shortcuts}

### Sneltoetsen {#settings-guide-keyboard-shortcuts}

#### Sneltoetsen inschakelen {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Schakel aanpasbare sneltoetsen in voor mediabediening.

**Standaard**: `false`

#### Sneltoetsen voor mediabediening {#media-control-shortcuts}

Configureer sneltoetsen voor het afspelen van media:

- **Mediavenster**: Mediavenster openen of sluiten
- **Vorige media**: Ga naar het vorige media-item
- **Volgende media**: Ga naar het volgende media-item
- **Pauzeren/Hervatten**: Het afspelen van media pauzeren of hervatten
- **Media stoppen**: Het afspelen van media stoppen
- **Muziek in-/uitschakelen**: Achtergrondmuziek in- of uitschakelen

### Knop "Meer media toevoegen" {#add-more-media-button}

#### Secties met een knop "Meer media toevoegen" {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Kies welke vergadersecties een eigen knop krijgen om je eigen media toe te voegen, naast de knop "Media toevoegen" in de bovenste werkbalk, die altijd voor elke sectie werkt.

**Standaard**: Openbare lezing, Leven als Christenen, Bezoek van de kringopziener en aangepaste secties

#### Compacte knop Media toevoegen {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Toon alleen een pictogram voor de knop "Meer media toevoegen"/"Een lied toevoegen" in de koppen van secties. Als dit is uitgeschakeld, toont de knop naast het pictogram ook tekst wanneer er genoeg ruimte is.

**Standaard**: `true`

### Sleepgreep voor media {#media-drag-handle}

#### Sleepgreep tonen {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Toon een kleine greep op elk media-item waarmee je het kunt slepen om de volgorde te wijzigen. Media-items kunnen altijd in een andere volgorde worden gezet door ze op een willekeurige plek vast te pakken en te slepen; dit bepaalt alleen of het pictogram van de greep zelf wordt getoond.

**Standaard**: `true`

### Medianotities {#media-notes}

#### Notities bij media-items {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Voeg met **Notitie toevoegen** in het menu van een media-item een korte notitie toe: bijvoorbeeld het woord of de zin waarmee de spreker tijdens de openbare lezing aangeeft dat het tijd is om een afbeelding of video te tonen. De notitie staat onder de naam van het item, alleen in M³. Ze wordt nooit getoond in het mediavenster of de weergave op afstand, nooit gebruikt voor de namen van geëxporteerde bestanden en nooit opgenomen in foutrapporten. De naam van het item zelf blijft hetzelfde. Als je deze instelling uitschakelt, worden de notities verborgen, maar niet verwijderd.

**Standaard**: `false`

### Ingezoomde afbeeldingen {#image-zoom-pan}

Is een afbeelding ingezoomd, dan verschuif je die door de miniatuur te slepen. Deze instellingen helpen om de afbeelding precies opzij of precies omhoog en omlaag te verschuiven, wat met slepen lastig precies lukt, vooral als je ver hebt ingezoomd. Zie [Zoomen en verschuiven](/user-guide#zoom-pan).

#### Pijlen tonen op ingezoomde afbeeldingen {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Toon rechtsboven op de miniatuur van een ingezoomde afbeelding pijlknoppen zolang je de muisaanwijzer erop houdt, om de afbeelding in een rechte lijn te verschuiven: omhoog, omlaag, naar links of naar rechts. Klik op een pijl om een stukje te verschuiven, of houd hem ingedrukt om te blijven verschuiven. De miniatuur slepen werkt ook nog steeds. De pijlen verschijnen ook boven een ingezoomde afbeelding in de [voorbereidingsweergave](/user-guide#prepare-media).

**Standaard**: `false`

#### Shift ingedrukt houden om ingezoomde afbeeldingen in een rechte lijn te verschuiven {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Houd tijdens het slepen van de miniatuur van een ingezoomde afbeelding Shift ingedrukt om de afbeelding alleen opzij of alleen omhoog en omlaag te verschuiven, afhankelijk van de richting waarin je sinds het begin van het slepen het meest hebt gesleept. Laat Shift los om de afbeelding weer vrij te verschuiven. Shift + klik selecteert nog steeds een reeks media-items, en Shift + muiswiel zoomt nog steeds. Dit werkt hetzelfde als je een afbeelding sleept in de [voorbereidingsweergave](/user-guide#prepare-media).

**Standaard**: `false`

### Ongedaan maken {#undo}

#### Wijzigingen in de medialijst ongedaan maken {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Nadat je media-items hebt verborgen, verwijderd of verplaatst, toont M³ een paar seconden een melding met de knop **Ongedaan maken**. Onder verplaatsen valt ook het slepen van items naar een nieuwe volgorde of naar een andere sectie, **Naar sectie verplaatsen**, **Naar boven verplaatsen**/**Naar beneden verplaatsen** en **Volgorde resetten**.

Je kunt in de medialijst ook op Ctrl+Z (Cmd+Z op een Mac) drukken om je recente wijzigingen één voor één ongedaan te maken, tot de laatste 20. Wijzigingen kunnen ongedaan worden gemaakt totdat je naar een andere dag gaat of van profiel wisselt. In een tekstveld maakt Ctrl+Z zoals gewoonlijk je typwerk ongedaan. Als je Ctrl+Z aan een van de [sneltoetsen](#settings-guide-keyboard-shortcuts) van M³ hebt toegewezen, gaat die sneltoets voor: gebruik dan de knop **Ongedaan maken**.

Als de medialijst intussen is veranderd, bijvoorbeeld omdat de media van een vergadering zijn bijgewerkt en een item dat zou terugkomen er niet meer is, meldt M³ dat de wijziging niet meer ongedaan kan worden gemaakt en laat het de lijst ongewijzigd.

**Standaard**: `false`

### Snelle acties vóór en na de vergadering {#before-after-meeting-quick-actions}

#### Snelle acties voor vergaderingen tonen {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Toon een paneel vóór de vergadering en een paneel na de vergadering, met handige bediening (achtergrondmuziek, opname) en voor elk een aanpasbare checklist.

**Standaard**: `true`

De categorieën en taken van de checklists voor zowel het paneel vóór als het paneel na de vergadering beheer je in dezelfde sectie van de instellingen: voeg categorieën en taken toe, wijzig hun naam, verander de volgorde of verwijder ze, al naargelang wat je gemeente nodig heeft.

## Geavanceerd {#advanced-settings}

### Profielinstellingen overzetten {#profile-settings-transfer}

Exporteer de instellingen van het huidige profiel naar een JSON-bestand, of importeer een eerder geëxporteerd bestand met profielinstellingen. Importeren vervangt de instellingen van het huidige profiel.

### Juiste tijd {#correct-time}

<!-- **Setting**: `correctClock` -->

Als de klok van deze computer 30 seconden tot 15 minuten achter- of voorloopt, gaat M³ in plaats daarvan uit van de juiste tijd, die het online controleert, en laat het je dat weten. Het aftellen tot de vergadering, de vergadertimer, de achtergrondmuziek, de Zoom-automatiseringen en de weergave op afstand volgen allemaal die tijd. Je hoeft niets te doen, en M³ verandert de klok van de computer zelf nooit.

Als de klok meer afwijkt, is de datum, tijd of tijdzone niet goed ingesteld: M³ laat je dat dan weten en gaat uit van de klok van de computer. Ook zonder internetverbinding gaat M³ uit van de klok van de computer.

Deze instelling wordt door alle profielen gedeeld, daarom is ze gemarkeerd met **Alle profielen**. In de instellingen van M³ staat ze op de kaart **Algemene voorkeuren**.

**Standaard**: `true`

### Gevarenzone {#danger-zone}

:::warning Waarschuwing

Wijzig deze instellingen alleen als je de gevolgen ervan begrijpt.

:::

De instelling voor grafische versnelling hieronder wordt door alle profielen gedeeld, daarom is ze gemarkeerd met **Alle profielen**. In de instellingen van M³ staat ze op de kaart **Algemene voorkeuren**.

#### Basis-URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Basisdomein dat wordt gebruikt om publicaties en media te downloaden.

**Standaard**: `jw.org`

#### Grafische versnelling {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Kies hoe M³ de GPU op deze computer gebruikt. Dit is een instelling voor de hele computer, niet per profiel, en als je die wijzigt, moet M³ opnieuw worden gestart. Je kunt dit veilig wijzigen: kies de modus die op deze computer het beste werkt.

**Opties**:

- **Volledige versnelling**: alles wordt door de GPU getekend en gedecodeerd. De beste prestaties; gebruik dit tenzij je grafische problemen ziet.
- **Software-interface, hardwarevideo**: de interface wordt door de CPU getekend, terwijl het decoderen en weergeven van video op de GPU blijft. Houdt video soepel, maar scrollen en vensters verplaatsen kunnen langzamer zijn. Dit is de aanbevolen oplossing voor grafische problemen, knipperen of zwarte schermen.
- **Alles in software**: helemaal geen GPU-gebruik. De langzaamste optie voor video; gebruik dit alleen als de andere modi nog steeds problemen laten zien.

**Standaard**: Volledige versnelling

#### Herinnering voor hardwareversnelling onderdrukken {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Verbergt de herinnering dat een softwarematige grafische modus actief is. De herinnering verwijst naar de grafische instelling, waar de versnelling weer kan worden ingeschakeld.

**Standaard**: `false`

#### Media ophalen uitschakelen {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Schakel het automatisch downloaden van media volledig uit. Gebruik dit alleen voor profielen die worden gebruikt voor speciale evenementen of andere aangepaste configuraties.

**Standaard**: `false`

## Tips voor een optimale configuratie {#configuration-tips}

### Voor nieuwe gebruikers {#new-users}

1. Begin met de installatiewizard om de basisinstellingen te configureren
2. Zet "Afspelen van media inschakelen" aan om de presentatiefuncties te gebruiken
3. Configureer je vergaderschema nauwkeurig
4. Stel de OBS-integratie in als je hybride vergaderingen houdt

### Voor gevorderde gebruikers {#advanced-users}

1. Gebruik een gedeelde map om media toe te voegen uit cloudopslag, zoals Dropbox of OneDrive
2. Schakel automatische media-export in voor back-updoeleinden
3. Configureer sneltoetsen voor een efficiënte bediening
4. Configureer de Zoom-integratie voor automatisch schermdelen

### Prestatie-optimalisatie {#performance-optimization}

1. Sla alle koninkrijksliederen op in de cache voor betere prestaties
2. Gebruik een maximale resolutie die past bij je behoeften
3. Configureer het automatisch legen van de cache om schijfruimte te beheren
4. Overweeg de instelling voor een beperkte dataverbinding als je weinig bandbreedte hebt

### Problemen oplossen {#settings-guide-troubleshooting}

- Als media niet wordt gedownload, controleer dan de instellingen van je vergaderschema
- Als de OBS-integratie niet werkt, controleer dan de poort- en wachtwoordinstellingen
- Als de prestaties traag zijn, probeer dan de extra cache in te schakelen of de resolutie te verlagen
- Als je taalproblemen hebt, controleer dan zowel de instellingen voor de interfacetaal als de mediataal
- Als Zoom-deelnemers de media-audio niet kunnen horen, configureer dan de instellingen voor Origineel geluid in Zoom of gebruik "Computergeluid delen"
- **Tip**: Overweeg om de Zoom-integratie te gebruiken in plaats van OBS Studio voor een eenvoudigere audioverwerking
