# Ghidul setărilor {#settings-guide}

Acest ghid complet explică toate setările disponibile în M³, organizate pe categorii. Înțelegerea acestor setări te va ajuta să configurezi M³ astfel încât să funcționeze perfect pentru nevoile congregației tale.

Majoritatea setărilor aparțin profilului pe care îl folosești. Puținele setări marcate **Toate profilurile** în Setările M³ sunt partajate de fiecare profil: schimbarea uneia dintre ele o schimbă pentru toate profilurile.

## General {#application-configuration}

### Limba interfeței {#display-language}

<!-- **Setting**: `localAppLang` -->

Alege limba pentru interfața M³. Aceasta este independentă de limba folosită pentru descărcarea fișierelor media.

**Opțiuni**: Toate limbile de interfață disponibile (engleză, spaniolă, franceză etc.)

**Implicit**: Engleză

### Modul întunecat {#dark-mode}

<!-- **Setting**: `darkMode` -->

Controlează tema vizuală a M³.

**Opțiuni**:

- Comută automat în funcție de preferințele sistemului
- Folosește întotdeauna modul întunecat
- Folosește întotdeauna modul deschis

**Implicit**: Auto

### Prima zi a săptămânii {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Setează ce zi trebuie considerată prima zi a săptămânii în câmpurile de dată din Setări, cum ar fi data vizitei supraveghetorului de circumscripție. Calendarul din partea de sus a ferestrei arată întotdeauna săptămânile de luni până duminică, ca săptămânile de întrunire.

**Opțiuni**: De duminică până sâmbătă

**Implicit**: Luni

### Formatul datei {#date-format}

<!-- **Setting**: `localDateFormat` -->

Formatul folosit pentru afișarea datelor în aplicație.

**Exemplu**: D MMMM YYYY

**Implicit**: D MMMM YYYY

### Pornire automată la autentificare {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Pornește automat M³ la pornirea computerului.

**Implicit**: `false`

## Întrunirile congregației {#congregation-meetings}

### Numele congregației {#congregation-name}

<!-- **Setting**: `congregationName` -->

Numele congregației tale. Acesta este folosit pentru organizare și afișare.

**Implicit**: Gol (trebuie setat în timpul configurării)

### Limba conținutului media {#meeting-language}

<!-- **Setting**: `lang` -->

Limba principală pentru descărcarea fișierelor media. Aceasta ar trebui să corespundă limbii folosite la întrunirile congregației tale.

**Opțiuni**: Toate limbile disponibile pe site-ul oficial al Martorilor lui Iehova

**Implicit**: Engleză (E)

### Limbă secundară pentru conținutul media {#fallback-language}

<!-- **Setting**: `langFallback` -->

O limbă secundară folosită când fișierele media nu sunt disponibile în limba principală.

**Opțiuni**: Toate limbile disponibile pe site-ul oficial al Martorilor lui Iehova

**Implicit**: Niciuna

### Varianta regională a limbii {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Unele videoclipuri sunt disponibile și într-o variantă regională a limbii conținutului media, cum ar fi franceza canadiană pentru franceză. Această setare alege varianta respectivă și apare doar când limba conținutului media are una.

Când un videoclip este disponibil în variantă, M³ folosește acea versiune dacă este la fel de lungă ca cea obișnuită: atunci este același film, cu propria coloană sonoră. Dacă cele două nu au aceeași durată, versiunea variantei poate fi o ediție mai veche sau mai nouă a videoclipului, așa că M³ o păstrează pe cea obișnuită și marchează videoclipul în lista elementelor media cu un buton portocaliu. Fă clic pe el pentru a compara ambele versiuni una lângă alta, cu imagini preluate din ambele în aceleași momente, și alege versiunea de utilizat. M³ reține această alegere pentru videoclip.

Când versiunea regională este același film (sau este aleasă manual), M³ o caută mai întâi pe ea, apoi limba conținutului media, apoi limba secundară pentru conținutul media. În caz contrar, M³ caută mai întâi în limba conținutului media, apoi în variantă, apoi în limba secundară pentru conținutul media.

**Opțiuni**: Automat, una dintre variantele limbii conținutului media sau Niciunul. Automat alege varianta regiunii computerului, în funcție de fusul orar și setările regionale. Locația computerului nu este căutată și nu este trimisă nicăieri.

**Implicit**: Automat pentru profilurile noi, Niciuna pentru profilurile create înainte de a exista această setare

### Ziua întrunirii din timpul săptămânii {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Ziua săptămânii în care are loc întrunirea din timpul săptămânii.

**Opțiuni**: De duminică până sâmbătă

**Implicit**: Niciuna (trebuie setată în timpul configurării)

### Ora întrunirii din timpul săptămânii {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Ora de începere a întrunirii din timpul săptămânii.

**Format**: HH:MM (format de 24 de ore)

**Implicit**: Niciuna (trebuie setată în timpul configurării)

### Ziua întrunirii de la sfârșitul săptămânii {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Ziua săptămânii în care are loc întrunirea de la sfârșitul săptămânii.

**Opțiuni**: De duminică până sâmbătă

**Implicit**: Niciuna (trebuie setată în timpul configurării)

### Ora întrunirii de la sfârșitul săptămânii {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Ora de începere a întrunirii de la sfârșitul săptămânii.

**Format**: HH:MM (format de 24 de ore)

**Implicit**: Niciuna (trebuie setată în timpul configurării)

### Săptămâna supraveghetorului de circumscripție {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Săptămâna următoarei vizite a supraveghetorului de circumscripție.

**Format**: MM/DD/YYYY

**Implicit**: Niciuna

### Data Comemorării {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Data următoarei Comemorări.

**Format**: MM/DD/YYYY

**Implicit**: Obținută automat periodic

### Modificări ale programului întrunirilor {#meeting-schedule-changes}

Aceste setări îți permit să configurezi modificări temporare ale programului întrunirilor:

- **Data modificării**: Când intră în vigoare modificarea
- **Modificare unică**: Dacă este o modificare permanentă sau temporară
- **Noua zi a întrunirii din timpul săptămânii**: Noua zi pentru întrunirea din timpul săptămânii
- **Noua oră a întrunirii din timpul săptămânii**: Noua oră pentru întrunirea din timpul săptămânii
- **Noua zi a întrunirii de la sfârșitul săptămânii**: Noua zi pentru întrunirea de la sfârșitul săptămânii
- **Noua oră a întrunirii de la sfârșitul săptămânii**: Noua oră pentru întrunirea de la sfârșitul săptămânii

### Actualizări automate ale programului întrunirilor {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Când este activată, M³ verifică periodic site-ul oficial al Martorilor lui Iehova pentru modificări ale zilei și orei întrunirilor și actualizează automat profilul curent.

Aceasta funcționează doar pentru profilurile adăugate prin căutarea congregației și al căror nume de congregație nu a fost schimbat manual. Dacă sincronizarea a fost dezactivată pentru că numele congregației s-a schimbat, folosește **Activează sincronizarea programului** pentru a reconecta profilul.

#### Activează sincronizarea programului {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Reconectează profilul curent la căutarea congregației, astfel încât actualizările automate ale zilei și orei întrunirilor să poată continua. Se afișează doar după ce numele congregației a fost schimbat manual, deoarece aceasta este cauza care întrerupe legătura.

#### Reîmprospătează programul întrunirilor {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sincronizează manual programul actual și viitor al întrunirilor cu informațiile de pe site-ul oficial.

### Ajută la configurarea Zoom pentru participanții de la distanță {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Cineva care prezintă o parte de pe Zoom este văzut pe televizor prin fereastra Zoom, care este de obicei ascunsă în spatele ecranului media: ascunde ecranul media pentru a o arăta. Înainte de fiecare întrunire, M³ întreabă dacă vreuna dintre părțile zilei va fi prezentată de cineva pe Zoom (înainte de întrunirea de la sfârșitul săptămânii, dacă vorbitorul va fi pe Zoom). Dacă da, te ajută să pregătești fereastra Zoom pe televizor: ascunde pentru o clipă ecranul media ca să poți verifica dacă fereastra Zoom este pe televizor și umple tot ecranul, îți spune cum să o faci pe tot ecranul dacă nu este (dublu clic în mijlocul ferestrei Zoom), arată din nou ecranul media deasupra ferestrei Zoom, indică butoanele care îl ascund și îl arată când este momentul să arăți fereastra Zoom, apoi îți spune când totul este gata.

Când opțiunea **Meeting window view** din Zoom este setată pe **Dual window**, Zoom arată participanții într-o a doua fereastră care poate rămâne pe televizor. Cu [Managerul întrunirilor Zoom](#zoom-meeting-manager) activat, M³ mută acea fereastră și pe televizor și o face pe tot ecranul pentru tine.

M³ întreabă o dată pe întrunire, de la cu puțin peste o oră înainte de începerea ei până la începerea ei, și doar cât timp ecranul media umple un ecran al său. Pentru a dezactiva întrebarea, alege **Nu mă mai întreba**, apoi **Dezactivează**.

După **Da**, M³ întreabă și ce părți vor fi prezentate de pe Zoom și adaugă în lista elementelor media un pas **Ascunde ecranul media** și un pas **Afișează ecranul media** pentru fiecare dintre ele: vezi [Pașii pentru părțile de pe Zoom](/user-guide#zoom-part-steps). De asemenea, poți [încerca configurarea Zoom](/zoom-display-setup-demo) în browser.

**Implicit**: `true`

## Media și redare {#media-retrieval-and-playback}

### Conexiune cu trafic limitat {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Activează această opțiune dacă folosești o conexiune cu date limitate, pentru a reduce consumul de lățime de bandă.

**Implicit**: `false`

### Ecranul media {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Activează funcționalitatea ecranului media. Aceasta este necesară pentru a prezenta conținut media pe un al doilea monitor.

**Implicit**: `false`

#### Activează previzualizarea conținutului media {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Afișează o previzualizare în direct a ferestrei media în timp ce este afișată o imagine sau un videoclip.

**Implicit**: `true`

#### Începe redarea pe pauză {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Pornește videoclipurile în stare de pauză la începutul redării.

**Implicit**: `false`

### Muzica de fundal {#settings-guide-background-music}

#### Activează muzica {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Activează funcționalitatea muzicii de fundal.

**Implicit**: `true`

#### Pornire automată a muzicii {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Pornește automat muzica de fundal la lansarea M³, dacă este cazul.

**Implicit**: `true`

#### Interval de oprire a muzicii înainte de întrunire {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Câte secunde înainte de ora de începere a întrunirii să fie oprită muzica de fundal.

**Interval**: 0-300 secunde

**Implicit**: 60 de secunde

#### Volumul muzicii {#music-volume}

<!-- **Setting**: `musicVolume` -->

Nivelul volumului pentru muzica de fundal (1-100%).

**Implicit**: 100%

### Opțiuni de redare și descărcare {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Activează tranzițiile cu estompare ale ferestrei media {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Activează tranzițiile de apariție/dispariție treptată la afișarea sau ascunderea ferestrei media.

**Implicit**: `true`

#### Activează controlul vitezei de redare {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Permite ajustarea vitezei de redare a conținutului audio și video din meniul contextual al elementului media.

**Implicit**: `false`

#### Ascunde sigla media {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Ascunde sigla din fereastra media.

**Implicit**: `false`

#### Rezoluția maximă {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Rezoluția maximă pentru fișierele media descărcate.

**Opțiuni**: 240p, 360p, 480p, 720p, 1080p

**Implicit**: 720p

#### Include conținutul media tipărit {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Include conținutul media din publicațiile tipărite în descărcările de fișiere media.

**Implicit**: `true`

#### Exclude notele de subsol {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Exclude imaginile din notele de subsol din descărcările de fișiere media, când este posibil.

**Implicit**: `false`

#### Exclude videoclipurile suplimentare pentru Studiul Turnului de veghe {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Exclude videoclipurile suplimentare menționate în paragrafele Studiului Turnului de veghe.

**Implicit**: `false`

#### Exclude videoclipurile pentru Studiul Bibliei în congregație {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Alege publicațiile ale căror videoclipuri menționate nu ar trebui afișate în timpul Studiului Bibliei în congregație. Caută după titlul sau simbolul publicației.

**Implicit**: Umblă cu curaj cu Dumnezeu (`wcg`)

#### Exclude conținutul media din broșura Dedică-te citirii și predării {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Exclude conținutul media din broșura Dedică-te citirii și predării (th) din descărcările de fișiere media.

**Implicit**: `true`

### Subtitrări {#subtitles}

#### Activează subtitrările {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Activează suportul pentru subtitrări la redarea conținutului media.

**Implicit**: `false`

#### Limba subtitrărilor {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Limba pentru subtitrări (poate fi diferită de limba conținutului media).

**Opțiuni**: Toate limbile disponibile pe site-ul oficial al Martorilor lui Iehova

**Implicit**: Niciuna

### Gestionarea cache-ului {#cache-management}

#### Salvează în cache videoclipurile din cartea de cântări {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Pune în cache din timp toate videoclipurile cântărilor pentru o performanță mai bună. Reține că aceasta crește dimensiunea cache-ului media.

**Implicit**: `false`

#### Dosarul cache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Locație personalizată pentru stocarea fișierelor media din cache.

**Implicit**: Locația implicită a sistemului

#### Activează ștergerea automată a cache-ului {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Șterge automat fișierele vechi din cache pentru a economisi spațiu pe disc.

**Implicit**: `true`

### Titlurile cântărilor în pinyin {#pinyin-song-titles}

#### Preferă cântările în pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Când o versiune pinyin a unei cântări de la întrunire este găsită în dosarul cântărilor în pinyin, folosește-o în locul cântării standard.

**Implicit**: `false`

#### Dosarul cântărilor în pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Dosarul care conține videoclipuri ale cântărilor în pinyin (de exemplu, `sjjm_s-Pi_CHS_066_r720P.mp4`). Când este găsit un fișier pinyin care corespunde numărului cântării de la întrunire, acesta va fi redat în locul cântării standard.

**Implicit**: Gol

### Exportul conținutului media {#settings-guide-media-export}

#### Activează exportul automat al conținutului media {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exportă automat fișierele media într-un dosar specificat.

**Implicit**: `false`

#### Dosarul de export media {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Calea dosarului în care vor fi exportate automat fișierele media.

**Implicit**: Gol

#### Convertește fișierele în MP4 {#convert-files-to-mp4}

**Setare**: `convertFilesToMp4`

Convertește fișierele media exportate în format MP4 pentru o compatibilitate mai bună.

**Implicit**: `false`

### Dosar partajat (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Aceste setări se află în categoria **Integrări**.

M³ poate adăuga conținut media în întrunirile tale dintr-un dosar sincronizat de o aplicație de stocare în cloud, cum ar fi Dropbox, OneDrive, iCloud Drive sau Google Drive. Aceasta este utilă când alții pregătesc conținut media pentru părțile lor și ți-l împărtășesc sau când M³ este folosit pe mai multe computere. Funcționează și un dosar de pe acest computer sau din rețeaua ta.

M³ creează un dosar în dosarul partajat pentru fiecare întrunire viitoare, numit după data întrunirii scrisă ca an-lună-zi, urmată de ziua săptămânii (de exemplu, `2026-03-25 miercuri`). Pune fotografii, videoclipuri, fișiere audio sau liste de redare JW Library în dosarul unei întruniri și vor fi adăugate automat în lista elementelor media a acelei întruniri. Pentru a adăuga fișiere pentru altă zi, creează un dosar pentru acea zi, numit la fel. Orice altceva din dosarul partajat este ignorat.

:::tip Sfat

Creează un dosar nou folosit doar pentru asta, cum ar fi „Conținut media pentru întruniri”, și setează-l să rămână mereu pe acest computer în aplicația ta de stocare în cloud (adesea numit „disponibil offline”), astfel încât fișierele să fie pregătite înainte de începerea întrunirii.

:::

#### Adaugă conținut media dintr-un dosar partajat {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Adaugă automat fișierele puse în dosarul partajat la întrunirea corespunzătoare.

**Implicit**: `false`

#### Dosarul partajat {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Dosarul din care se adaugă conținut media. Asistentul de configurare îți oferă să îl configureze.

**Implicit**: Gol

#### Șterge dosarele întrunirilor trecute {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

După ce trece o săptămână, șterge dosarele cu data acelei săptămâni, împreună cu fișierele din ele, pentru a menține dosarul partajat ordonat. Deoarece dosarul este partajat, ele sunt șterse și pentru toți ceilalți care îl folosesc. Dezactivează această opțiune pentru a le păstra.

**Implicit**: `true`

## Cronometrul întrunirii {#meeting-timer}

### Activează cronometrul întrunirii {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Activează o fereastră separată de cronometrare pentru măsurarea părților întrunirii. Aceasta este o funcție beta și ar trebui activată doar dacă este aprobată la nivel local.

**Implicit**: `false`

### Comportamentul ferestrei cronometrului {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configurează dacă fereastra cronometrului se deschide automat, dacă cronometrele participanților numără crescător sau descrescător în mod implicit, dacă ceasul folosește ora de 12 sau 24 de ore și dacă valoarea curentă a cronometrului este afișată pe butonul cronometrului din insula de acțiuni.

### Ceas {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Alege cum arată ceasul ora din zi, în fereastra cronometrului și în vizualizarea de la distanță:

- **Afișează AM/PM pe ceas**: arată AM sau PM împreună cu ora. Dezactiveaz-o pentru un ceas mai scurt care arată doar ora. Este oferită doar când ceasul folosește ora de 12 ore.
- **Afișează secundele pe ceas**: arată secundele orei din zi sau acul secundelor de pe ceasul analogic. Cronometrul părții și numărătorile inverse își arată întotdeauna secundele.

Ambele sunt activate implicit.

Când secundele sunt afișate, **Afișează secunde mai mici** le face mai mici și mai estompate, ridicate lângă minute, astfel încât orele și minutele să iasă în evidență. Este dezactivată implicit și nu schimbă ceasul analogic.

### Acces rapid la cronometru {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Alege cum se ajunge la cronometru din fereastra principală:

- **Controale rapide la trecerea cursorului peste butonul cronometrului**: trecerea cursorului peste butonul cronometrului din insula de acțiuni arată partea cronometrată, cu butoanele Începe, Pauză, Oprește și Partea următoare, fără a deschide fereastra pop-up completă a cronometrului. Activată în mod implicit.
- **Afișează un panou al cronometrului în fereastra principală**: păstrează întreaga listă a părților întrunirii și comenzile cronometrului într-un panou fixat în partea dreaptă a ferestrei principale, mereu vizibil. Fereastra pop-up completă rămâne disponibilă din insula de acțiuni pentru setările ferestrei și ale ecranului.

### Cronometrează sfaturile separat {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Cronometrează minutul de sfaturi de după Citirea Bibliei și de după fiecare parte a secțiunii Să fim mai eficienți în predicare ca pe o parte separată. Este listat sub partea pe care o urmează, iar **Partea următoare** trece de la partea elevului la sfaturi, apoi la partea următoare. Astfel, președintele poate vedea cât mai rămâne din minut, în timp ce timpul elevului este în continuare înregistrat pentru raportul de cronometrare, unde sfaturile au propria linie.

Sfaturile durează întotdeauna un minut. Programul întrunirii, orele de începere planificate și indicatorul de avans/întârziere rămân la fel ca atunci când această setare este dezactivată.

**Implicit**: `false`

### Telecomanda cronometrului {#timer-remote}

Telecomanda cronometrului este acum [vizualizarea de la distanță](#remote-view), cu o secțiune proprie în Setări: pe lângă cronometru, poate arăta numărătoarea inversă până la întrunire și mâinile ridicate din Zoom. Profilurile care aveau activată telecomanda cronometrului au acum activată vizualizarea de la distanță, care arată cronometrul, pe același port. Tableta se asociază o dată cu un cod (vezi [Asocierea dispozitivelor](#remote-view-pairing)).

### Formatele de afișare ale cronometrului {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Alege formatele de afișare analogice sau digitale pentru ora din zi și cronometrele de numărătoare inversă. Indicatorul de avertizare al numărătorii inverse poate face inelul analogic al numărătorii inverse să treacă spre o culoare de avertizare în ultimul minut.

Formatul de numărătoare inversă **Ceas analogic cu arc de timp** arată timpul rămas pentru o parte ca o felie pe cadranul unui ceas analogic, de la minutar până la sfârșitul planificat, astfel încât o privire să arate atât ora din zi, cât și timpul rămas. Depășirea timpului apare ca o a doua felie în culoarea de depășire. Se aplică și numărătorii inverse de dinaintea întrunirii și funcționează și în modul de numărare crescătoare.

### Numărătoarea inversă a întrunirii și starea programului {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Afișează o numărătoare inversă înainte de întrunirile programate și, opțional, afișează dacă întrunirea este înainte sau în urma programului. Numărătoarea inversă a întrunirii apare doar pe ecranul cronometrului, nu pe ecranul media principal.

### Scurtează studiul care începe cu întârziere {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

În modul de numărătoare inversă, numără invers timpul Studiului Bibliei în congregație și al Studiului Turnului de veghe până la ora programată pentru încheierea lor, astfel încât un studiu care începe cu întârziere să fie scurtat, iar întrunirea să se poată încheia totuși la timp. De exemplu, un studiu care începe cu 5 minute întârziere primește 25 de minute în loc de 30. Un studiu care începe la timp sau mai devreme își păstrează tot timpul alocat: nu durează niciodată mai mult decât s-a planificat. Celelalte părți primesc întotdeauna tot timpul alocat.

Fără această setare, un studiu primește tot timpul alocat, oricât de târziu ar începe, dacă nu îi schimbi ora de încheiere în fereastra pop-up a cronometrului. O oră de încheiere pe care o schimbi acolo este folosită întotdeauna, indiferent dacă această setare este activată sau dezactivată.

**Implicit**: `false`

### Aspectul cronometrului și depășirea timpului {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personalizează dimensiunea textului și culorile cronometrului și configurează indicatoarele de depășire a timpului, cum ar fi culorile alternative, clipirea și afișarea doar a duratei depășirii în modul de numărare crescătoare.

Pentru cele mai mari cifre, setează **Dimensiunea cronometrului** la **Umple fereastra**. Ora din zi, cronometrul părții și numărătoarea inversă devin atunci cât de mari permite fereastra cronometrului, indiferent de dimensiunea acesteia.

## Vizualizare de la distanță {#remote-view}

### Vizualizare de la distanță {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Când este activată, M³ servește un ecran doar cu citire în rețeaua ta locală pentru o tabletă sau un telefon de la pupitru, astfel încât vorbitorul să vadă ora fără ca aceasta să fie pe ecranul congregației sau într-o partajare Zoom. Toate comenzile rămân în M³ și doar [dispozitivele asociate](#remote-view-pairing) o pot vedea.

Ce afișează are o setare proprie pentru fiecare parte:

- **Afișează cronometrul întrunirii**: partea cronometrată, timpul rămas și depășirea timpului, în timpul întrunirii. Este oferită doar când cronometrul întrunirii este activat.
- **Afișează numărătoarea inversă până la întrunire**: înainte de întrunire, o numărătoare inversă până la ora de începere, conform programului întrunirilor. **Pornește numărătoarea inversă cu acest număr de minute înainte** stabilește când apare.
- **Afișează mâinile ridicate din Zoom**: participanții Zoom care au mâna ridicată, în ordinea în care au ridicat-o (Windows). Rămâne gri până când [asistentul pentru mâini ridicate](#zoom-meeting-manager-hand-alert) al Managerului întrunirilor Zoom este activat, cu un link către setarea care trebuie activată mai întâi.
- **Afișează întotdeauna mâinile ridicate ca listă**: afișează aceste mâini ridicate în lista numerotată de lângă cronometru chiar și fără **Aranjamentul focalizat** sau o imagine ori un videoclip, în locul mâinii galbene mari și al rândului cu nume. Este dezactivată în mod implicit. Este oferită doar când **Afișează mâinile ridicate din Zoom** este activată, iar **Aranjamentul focalizat**, care le listează întotdeauna, este dezactivat.
- **Afișează fereastra media** (beta): imaginile și videoclipurile pe care le arată fereastra media (vezi [Fereastra media](#remote-view-media)).

Când nu este nimic altceva de arătat, ecranul arată ora din zi. Cu opțiunea **Menține ecranul pornit** (activată implicit), pagina menține ecranul dispozitivului treaz cât timp este deschisă, astfel încât o tabletă de la pupitru să nu se blocheze sau să nu se estompeze în mijlocul părții. Se setează aici, în M³, nu pe dispozitiv. Acolo unde browserul nu permite asta pe adresa HTTP simplă a paginii, redă în schimb un videoclip fără sunet pentru a menține ecranul pornit.

**Implicit**: `false`; când este activată, sunt afișate cronometrul, numărătoarea inversă (de la 10 minute înainte) și mâinile ridicate.

### Fereastra media (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Arată imaginea sau videoclipul pe care le arată fereastra media, astfel încât vorbitorul să vadă ce vede congregația, împreună cu timpul rămas dintr-un videoclip. Pentru o cântare, arată titlul acesteia și timpul rămas. Cronometrul se mută într-un card alături de el, cu mâinile ridicate dedesubt, iar pe un telefon ținut vertical totul este aranjat unul sub altul. Când nu se arată nimic altceva, conținutul media ocupă tot ecranul.

Dispozitivul redă singur fișierul, fără sunet, astfel încât acest computer nu face muncă suplimentară: o imagine urmează M³ pe măsură ce este mărită și mutată, iar un videoclip pornește odată ce chiar rulează în fereastra media, apoi urmează poziția și viteza M³. Dispozitivul se ține după ceasul M³, măsurând întârzierea rețelei, astfel încât un videoclip să nu rămână în urmă cu timpul necesar pentru a ajunge acolo; o diferență mică este compensată redând puțin mai repede sau mai încet, iar una de peste o jumătate de secundă printr-o săritură. M³ îi spune dispozitivului doar când se schimbă ceva (redare, pauză, oprire, viteză, o săritură la alt punct) și verifică poziția videoclipului la fiecare 5 secunde. Acest lucru nu se aplică atunci când este afișat un site web. Fiecare fișier este accesibil doar dispozitivelor asociate, la o adresă creată pentru el care nu mai funcționează odată ce nu mai este afișat. Un dispozitiv care nu poate reda formatul unui videoclip arată în schimb titlul și timpul rămas.

**Implicit**: `false`.

### Aranjamentul focalizat {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Arată ora într-un inel mare de progres în loc de ora simplă: turcoaz cât timp mai este timp, galben în ultimul minut, apoi roșu cu durata depășirii (`+02:18`). Mâinile ridicate sunt listate alături, în ordinea în care au fost ridicate, primele patru cu numele și restul cu un număr, iar fiecare mână nouă afișează intermitent pentru câteva secunde un banner „Mână ridicată”.

**Implicit**: `true`

### Asocierea dispozitivelor {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

O tabletă sau un telefon trebuie asociat o dată înainte de a putea vedea vizualizarea de la distanță; până atunci vede doar un ecran care cere un cod. Butonul vizualizării de la distanță din insula de acțiuni (sau **Asociază un dispozitiv** aici) deschide fereastra pop-up a vizualizării de la distanță, cu un cod QR, adresa de deschis și un cod din 6 cifre:

- Scanează codul QR cu camera dispozitivului și acesta este asociat imediat.
- Sau deschide adresa în browserul dispozitivului și tastează codul. Codul se schimbă în fiecare minut, iar cel anterior mai funcționează încă un minut.

Codurile funcționează doar cât timp acea fereastră pop-up este deschisă în M³. După 5 coduri greșite într-un minut, un dispozitiv trebuie să aștepte un minut, iar M³ te avertizează dacă cineva continuă să încerce. Un dispozitiv asociat este reținut pe acest computer și se conectează singur data viitoare. Aceeași fereastră pop-up listează dispozitivele asociate, care sunt conectate acum, și îți permite să le redenumești sau să uiți unul, ceea ce îl deconectează imediat. Un dispozitiv care nu s-a conectat timp de 90 de zile este uitat.

Cu opțiunea **Afișează ecranul de asociere înainte de fiecare întrunire** activată, M³ deschide singur această fereastră pop-up în zilele de întrunire, după pașii Zoom și verificarea cântării, cu excepția cazului în care un dispozitiv asociat s-a conectat deja în acea zi.

Pe un iPad sau iPhone, o vizualizare de la distanță adăugată pe ecranul principal își păstrează propriile date separat de Safari: asociaz-o de acolo, tastând codul.

**Implicit**: `true` (afișează înainte de fiecare întrunire)

### Port și rețea {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Portul de rețea pe care este servită vizualizarea de la distanță. Schimbă-l doar dacă un alt program îl folosește deja. Adresele de deschis pe dispozitiv sunt listate sub această setare, cu un buton de copiere, prima fiind cea cu care acest computer este în rețea (nu cea a unui adaptor virtual, cum ar fi cel al WSL, al unei mașini virtuale sau al unui VPN).

Dacă pagina se deschide pe acest computer, dar nu pe tabletă, cel mai probabil este blocată de Windows Firewall. Windows întreabă o dată dacă M³ poate accepta conexiuni, iar dacă întrebarea a fost închisă sau M³ a fost permis doar în rețelele private cât timp rețeaua computerului este publică, continuă să blocheze fără să mai întrebe. Pe Windows, M³ te avertizează în privința asta sub adrese, iar **Permite în Windows Firewall** lasă pagina să treacă după ce Windows cere permisiunea unui administrator. Versiunea din Microsoft Store permite acest lucru când este instalată.

**Implicit**: `8787`

## Integrări {#integrations}

Această categorie conține și setările pentru [dosarul partajat](#settings-guide-folder-monitoring), pentru adăugarea conținutului media din Dropbox, OneDrive, iCloud Drive sau Google Drive.

### Integrarea Zoom {#settings-guide-zoom-integration}

#### Activează Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Activează funcțiile de integrare cu întrunirile Zoom.

**Implicit**: `false`

#### Scurtătura pentru partajarea ecranului {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Scurtătură de tastatură pentru a declanșa partajarea ecranului în Zoom.

**Implicit**: Niciuna

#### Focalizează automat fereastra media {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Focalizează automat fereastra media după ce începe partajarea ecranului în Zoom. Aceasta nu este de obicei necesară, dar poate ajuta pe unele sisteme dacă fereastra media își pierde frecvent focalizarea după ce începe partajarea ecranului.

**Implicit**: `false`

### Managerul întrunirilor Zoom {#zoom-meeting-manager}

Managerul întrunirilor Zoom (beta, doar pentru Windows) operează aplicația desktop Zoom în locul tău în jurul fiecărei întruniri. Asistentul său de configurare, oferit când îl activezi, te ghidează prin fiecare automatizare.

#### Cât timp M³ operează Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom nu oferă o interfață adecvată de automatizare, așa că M³ controlează aplicația Zoom prin interfața sa de accesibilitate, care funcționează fără a mișca mouse-ul, chiar și când Zoom își ascunde bara de instrumente. Zoom tot aduce fereastra sa în față pentru o clipă când M³ apasă butoanele sale, iar mouse-ul se mișcă doar ca ultimă soluție, dacă Zoom ignoră toate celelalte metode. Ori de câte ori M³ operează Zoom, își acoperă propria fereastră cu o notificare „M³ operează Zoom” care numește ce se întâmplă, cu un buton **Anulează această automatizare**. Aceeași notificare apare în timpul verificărilor asistentului de configurare și al autotestării. O scurtătură de tastatură globală (implicit `Ctrl+Alt+Escape`), activă doar cât timp rulează o automatizare, o anulează de oriunde, chiar și când Zoom are focalizarea. Anularea oprește M³ imediat; Zoom poate rămâne apoi pe jumătate, așa că verifică-l.

**Implicit**: `Ctrl+Alt+Escape`

#### Asistent pentru mâinile ridicate {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

În timpul unei întruniri, M³ urmărește lista participanților din Zoom pentru mâini ridicate, în fiecare secundă. Cât timp partajezi în Zoom, Zoom își ascunde fereastra de întrunire și, odată cu ea, lista: M³ deschide atunci lista într-o fereastră proprie din bara de instrumente de partajare a Zoom, pentru a continua să o citească. Când cineva își ridică mâna, o notificare în M³ îți permite să **activezi microfonul** acelui participant cu un clic și, după ce termină de vorbit, să **dezactivezi microfonul și să-i cobori mâna** cu alt clic. Butonul Zoom din insula de acțiuni listează mâinile ridicate cu aceleași butoane. Fiecare acțiune se aplică rândului respectivului participant din Zoom, după numele său exact; dacă doi participanți au același nume, M³ nu acționează asupra niciunui.

Dacă [cronometrul întrunirii](#meeting-timer) este activat, pe ecranul cronometrului pentru președinte apare și o mână mare cu numele participantului, iar un buton **Alertă mână ridicată** din ferestrele pop-up ale cronometrului și Zoom o afișează manual. Această parte necesită ecranul cronometrului; notificările și butoanele funcționează și fără el.

Zoom marchează mâinile ridicate în limba sa, așa că M³ trebuie mai întâi să învețe cum: cu întrunirea deschisă în Zoom, fă clic pe **Deschide asistentul de configurare**, apoi, la pasul pentru mâini ridicate, pe **Ridică-mi și coboară-mi mâna**. M³ îți ridică propria mână, citește cum o marchează Zoom în lista participanților și ce intrare din meniu o coboară, apoi o coboară din nou.

**Implicit**: `false`

#### Aranjamentul ferestrelor {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ poate pune fereastra întrunirii din Zoom și propria fereastră principală acolo unde dorești pe ecranele tale. Asistentul de configurare întreabă unde, în doi pași, iar butonul **Alege aranjamentul** de aici îi redeschide oricând:

1. Pe o hartă a ecranelor tale așa cum sunt aranjate, alege ecranul pentru întrunirea Zoom. Ecranul pe care fereastra media îl umple nu este niciodată oferit. Dacă ecranul Zoom nu este cel pe care se află M³, alege dacă Zoom îl are doar pentru el sau îl împarte cu M³ (M³ se mută apoi și el acolo).
2. Pe o reprezentare a acelui ecran la forma sa reală, trage separatorul pentru a-l împărți între M³ și Zoom. Se fixează pe proporțiile obișnuite (jumătate, o treime, un sfert și așa mai departe); ține `Alt` apăsat pentru a-l trage liber. Separatorul nu lasă niciodată o fereastră mai mică decât poate fi: Zoom are nevoie de mai mult spațiu cât timp lista sa de participanți este deschisă. Pe un ecran în orientare portret, cele două ferestre se așază una deasupra celeilalte.

De îndată ce se deschide întrunirea, M³ deschide lista participanților din Zoom dacă i-ai cerut asta, apoi așază ambele ferestre la locul lor. De atunci, menține Zoom acolo unde îi este locul: când Zoom își mută sau redimensionează singur fereastra, după partajarea ecranului sau când lista participanților se deschide ori se închide, M³ o pune la loc. Dacă muți sau redimensionezi singur Zoom, M³ îl lasă acolo unde l-ai pus până la următoarea întrunire. De fiecare dată când M³ mută singur Zoom, o notificare spune acest lucru, cu două butoane în caz că te încurcă: **Lasă Zoom în pace** oprește această funcție până când M³ repornește, iar **Dezactivează** dezactivează aranjamentul ferestrelor până când îl reactivezi aici. Când ecranele sunt conectate sau deconectate, M³ aranjează din nou ferestrele; dacă ecranul Zoom nu mai există, Zoom împarte ecranul M³ și M³ te anunță.

În timp ce Zoom partajează fereastra media, el își ascunde propria fereastră de întrunire, inclusiv lista participanților. Cu opțiunea **Afișează lista participanților în timpul partajării** activată, M³ deschide apoi lista participanților din Zoom într-o fereastră proprie, în locul ferestrei Zoom, ca să vezi în continuare cine ridică mâna pentru a comenta. Dacă o închizi, rămâne închisă până la următoarea partajare; Zoom o închide singur când partajarea se oprește, iar fereastra sa de întrunire revine la loc.

Când opțiunea **Meeting window view** din Zoom este setată pe **Dual window** (**Use dual monitors** în versiunile mai vechi de Zoom), Zoom deschide o a doua fereastră (care arată ecranul partajat sau vorbitorul). M³ o pune pe tot ecranul ferestrei media, în spatele ferestrei media: ascunde fereastra media pentru a o vedea, de exemplu pentru a-i vedea pe participanți.

Când **Fixează-le cu Windows** este activată, M³ fixează cele două ferestre una lângă alta folosind funcția de fixare proprie Windows, ca și cum le-ai fi tras la marginile ecranului, astfel încât tragerea marginii dintre ele le redimensionează pe amândouă. Pentru a face asta, M³ aduce fiecare fereastră în față pentru o clipă.

Butonul **Aranjează ferestrele** din fereastra pop-up Zoom pune totul la loc oricând. Aranjamentul ferestrelor este păstrat pentru fiecare computer, deoarece depinde de ecranele sale.

**Implicit**: dezactivat

### Integrarea OBS Studio {#settings-guide-obs-integration}

#### Activează OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Activează integrarea cu OBS Studio pentru schimbarea automată a scenelor.

**Implicit**: `false`

:::warning Notă importantă

**Configurarea audio este necesară**: Integrarea cu OBS Studio se ocupă doar de partajarea ecranului. Audio-ul din conținutul media al M³ **nu este transmis automat** participanților Zoom când folosești OBS Studio. Trebuie să configurezi setările „Original Audio” din Zoom sau să folosești „Share Computer Sound” pentru a te asigura că participanții la întrunire pot auzi conținutul media. Vezi [Ghidul utilizatorului](/user-guide#audio-configuration) pentru instrucțiuni detaliate privind configurarea audio.

**Notă**: Integrarea Zoom folosește partajarea nativă a ecranului din Zoom, care gestionează audio-ul mai fără probleme decât integrarea cu OBS Studio.

:::

#### Portul OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Numărul portului pentru conectarea la WebSocket-ul OBS Studio.

**Implicit**: Niciuna

#### Parola OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

Parola pentru conexiunea WebSocket la OBS Studio.

**Implicit**: Niciuna

#### Scenele OBS {#obs-scenes}

Configurează ce scene OBS să fie folosite în diferite scopuri:

- **Scena camerei**: Scena care arată camera/pupitrul
- **Scena media**: Scena pentru afișarea conținutului media
- **Scena imaginilor**: Scena pentru afișarea imaginilor (de exemplu, o scenă PIP care arată atât conținutul media, cât și vorbitorul)

#### Opțiuni avansate OBS {#obs-advanced-options}

- **Nu partaja automat imaginile**: Amână partajarea imaginilor către OBS până când este declanșată manual
- **Comutare rapidă**: Activează comutarea rapidă pornit/oprit pentru integrarea OBS
- **Schimbă scena după conținutul media**: Revine automat la scena anterioară după redarea conținutului media
- **Reține scena anterioară**: Reține și restaurează scena anterioară
- **Ascunde pictogramele**: Ascunde pictogramele legate de OBS din interfață
- **Comenzi de înregistrare**: Afișează comenzile care pornesc și opresc înregistrarea OBS din M³

:::warning Notă importantă

**Configurarea audio este necesară**: Integrarea cu OBS Studio se ocupă doar de comutarea video/scenelor. Audio-ul din conținutul media al M³ **nu este transmis automat** către Zoom sau OBS. Fluxul video funcționează ca o cameră virtuală fără sunet, la fel ca o cameră web. Trebuie să configurezi setările „Original Audio” din Zoom sau să folosești „Share Computer Sound” pentru a te asigura că participanții la întrunire pot auzi conținutul media. Vezi [Ghidul utilizatorului](/user-guide#audio-configuration) pentru instrucțiuni detaliate privind configurarea audio.

**Alternativă**: Ia în considerare folosirea integrării Zoom, deoarece aceasta folosește partajarea nativă a ecranului din Zoom, care gestionează audio-ul mai fără probleme.

:::

### Evenimente personalizate {#custom-events}

#### Activează evenimentele personalizate {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Activează scurtături personalizate care se declanșează când este detectat un eveniment specific (de exemplu, redarea, pauza sau oprirea conținutului media).

**Implicit**: `false`

#### Scurtături pentru evenimente personalizate {#custom-event-shortcuts}

##### Scurtătura pentru redarea conținutului media {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Scurtătură declanșată când începe redarea conținutului media.

**Implicit**: Niciuna

##### Scurtătura pentru pauza conținutului media {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Scurtătură declanșată când conținutul media este pus pe pauză.

**Implicit**: Niciuna

##### Scurtătura pentru oprirea conținutului media {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Scurtătură declanșată când conținutul media este oprit.

**Implicit**: Niciuna

##### Scurtătura pentru ultima cântare {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Scurtătură declanșată când este redată ultima cântare în timpul unei întruniri.

**Implicit**: Niciuna

### Înregistrările întrunirilor {#meeting-recordings}

#### Activează integrarea cu aplicații externe de înregistrare {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Permite M³ să controleze o aplicație de înregistrare separată prin scurtături de tastatură. Aceasta nu înregistrează în interiorul M³; trimite scurtăturile configurate când apeși **Începe înregistrarea** sau **Oprește înregistrarea** în fereastra pop-up a înregistrărilor întrunirii.

Această opțiune este ascunsă când comenzile de înregistrare OBS sunt activate. Dacă folosești OBS Studio, folosește în schimb comenzile de înregistrare OBS din integrarea OBS.

**Implicit**: `false`

#### Scurtături și dosar pentru înregistrare {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configurează scurtătura de tastatură care pornește înregistrarea, scurtătura opțională care o oprește și dosarul în care aplicația externă salvează înregistrările. Dacă nu este furnizată nicio scurtătură de oprire, M³ reutilizează scurtătura de pornire. Când este configurat un dosar, M³ afișează un buton pentru a-l deschide.

## Interfață și scurtături {#interface-shortcuts}

### Scurtăturile de tastatură {#settings-guide-keyboard-shortcuts}

#### Activează scurtăturile de tastatură {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Activează scurtăturile de tastatură personalizabile pentru controlul conținutului media.

**Implicit**: `false`

#### Scurtături pentru controlul conținutului media {#media-control-shortcuts}

Configurează scurtăturile pentru redarea conținutului media:

- **Fereastra media**: Deschide/închide fereastra media
- **Elementul media anterior**: Treci la elementul media anterior
- **Elementul media următor**: Treci la elementul media următor
- **Pauză/Continuare**: Pune pe pauză sau reia redarea conținutului media
- **Oprește conținutul media**: Oprește redarea conținutului media
- **Comută muzica**: Pornește sau oprește muzica de fundal

### Butonul pentru adăugarea mai multor elemente media {#add-more-media-button}

#### Secțiunile cu buton de adăugare a conținutului media {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Alege ce secțiuni ale întrunirii afișează propriul buton pentru adăugarea conținutului media, pe lângă butonul „Adaugă media” din bara de instrumente de sus, care funcționează întotdeauna pentru fiecare secțiune.

**Implicit**: Discurs public, Viața de creștin, Vizita supraveghetorului de circumscripție și secțiunile personalizate

#### Buton compact de adăugare a conținutului media {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Afișează doar o pictogramă pentru butonul „Adaugă mai mult conținut media”/„Adaugă o cântare” în antetele secțiunilor. Când este dezactivat, butonul afișează și text lângă pictogramă când este suficient spațiu.

**Implicit**: `true`

### Mânerul de tragere al elementelor media {#media-drag-handle}

#### Afișează mânerul de tragere {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Afișează un mâner mic pe fiecare element media pentru a-l trage și a-i schimba ordinea. Elementele media pot fi întotdeauna reordonate trăgându-le de oriunde; aceasta afectează doar dacă pictograma mânerului este afișată.

**Implicit**: `true`

### Note media {#media-notes}

#### Note pe elementele media {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Adaugă o notă scurtă oricărui element media, cu **Adaugă o notă** în meniul acestuia: de exemplu, cuvântul sau expresia pe care vorbitorul o va folosi ca indiciu pentru a arăta o imagine sau un videoclip în timpul discursului public. Nota apare sub numele elementului, doar în M³. Nu este niciodată afișată pe ecranul media sau în vizualizarea de la distanță, niciodată folosită pentru numele fișierelor exportate și niciodată inclusă în rapoartele de erori. Numele propriu-zis al elementului rămâne același. Dezactivarea acestei setări ascunde notele fără a le șterge.

**Implicit**: `false`

### Imagini mărite {#image-zoom-pan}

Odată ce o imagine este mărită, tragerea miniaturii acesteia mută imaginea. Aceste setări ajută la mutarea ei exact lateral sau sus și jos, ceea ce este ușor de ratat prin tragere, mai ales când este foarte mărită. Vezi [Zoom și deplasare](/user-guide#zoom-pan).

#### Afișează săgeți pe imaginile mărite {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Afișează butoane cu săgeți în colțul din dreapta sus al miniaturii unei imagini mărite, când indici spre ea, pentru a te deplasa în imagine în linie dreaptă: sus, jos, stânga sau dreapta. Fă clic pe o săgeată pentru a te mișca puțin sau ține-o apăsată pentru a continua să te miști. Și tragerea miniaturii funcționează în continuare. Săgețile apar și peste o imagine mărită în [Vizualizarea de pregătire](/user-guide#prepare-media).

**Implicit**: `false`

#### Ține apăsat Shift pentru a muta imaginile mărite în linie dreaptă {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

În timp ce tragi miniatura unei imagini mărite, ține apăsat Shift pentru a muta imaginea doar lateral sau doar sus și jos, în direcția în care o tragi cel mai mult de la începutul tragerii. Eliberează Shift pentru a o muta din nou liber. Shift + clic selectează în continuare un interval de elemente media, iar Shift + rotița mouse-ului mărește în continuare. Acest lucru funcționează la fel când tragi o imagine în [Vizualizarea de pregătire](/user-guide#prepare-media).

**Implicit**: `false`

### Anulează {#undo}

#### Anulează modificările listei elementelor media {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

După ce ascunzi, ștergi sau muți elemente media, M³ afișează o notificare cu un buton **Anulează** timp de câteva secunde. Mutarea include tragerea elementelor într-o ordine nouă sau în altă secțiune, **Mută în secțiune**, **Mută în sus**/**Mută în jos** și **Resetează ordinea**.

Poți apăsa și Ctrl+Z (Cmd+Z pe Mac) în lista elementelor media pentru a anula modificările recente una câte una, până la ultimele 20. Modificările pot fi anulate până când treci la altă zi sau schimbi profilul. Într-un câmp de text, Ctrl+Z anulează în continuare ce ai tastat, ca de obicei. Dacă ai atribuit Ctrl+Z uneia dintre [scurtăturile de tastatură](#settings-guide-keyboard-shortcuts) ale M³, acea scurtătură are prioritate: folosește în schimb butonul **Anulează**.

Dacă lista elementelor media s-a schimbat între timp, de exemplu pentru că conținutul media al unei întruniri a fost actualizat și un element pe care l-ar readuce nu mai există, M³ spune că modificarea nu mai poate fi anulată și lasă lista așa cum este.

**Implicit**: `false`

### Acțiuni rapide înainte și după întrunire {#before-after-meeting-quick-actions}

#### Afișează acțiunile rapide ale întrunirii {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Afișează un panou de dinainte de întrunire și un panou de după întrunire, cu comenzi utile (muzică de fundal, înregistrare) și o listă de verificare personalizabilă pentru fiecare.

**Implicit**: `true`

Categoriile și sarcinile listei de verificare pentru ambele panouri, de dinainte și de după întrunire, sunt gestionate din aceeași secțiune de setări: adaugă, redenumește, reordonează sau șterge categorii și sarcini după cum este nevoie pentru congregația ta.

## Avansat {#advanced-settings}

### Transferul setărilor profilului {#profile-settings-transfer}

Exportă setările profilului curent într-un fișier JSON sau importă un fișier de setări ale profilului exportat anterior. Importarea înlocuiește setările profilului curent.

### Corectarea orei {#correct-time}

<!-- **Setting**: `correctClock` -->

Dacă ceasul acestui computer este cu 30 de secunde până la 15 minute în urmă sau înainte, M³ folosește în schimb ora corectă, pe care o verifică online, și te anunță. Numărătoarea inversă până la întrunire, cronometrul întrunirii, muzica de fundal, automatizările Zoom și vizualizarea de la distanță o urmează toate. Nu este nimic de făcut, iar M³ nu schimbă niciodată ceasul propriu-zis al computerului.

Dacă ceasul este decalat mai mult, data, ora sau fusul orar nu sunt setate corect: atunci M³ te anunță și folosește ceasul computerului. Fără o conexiune la internet, M³ folosește de asemenea ceasul computerului.

Această setare este partajată de fiecare profil, așa că este marcată **Toate profilurile**. În Setările M³, se află în cardul **Preferințe globale**.

**Implicit**: `true`

### Zonă periculoasă {#danger-zone}

:::warning Avertisment

Aceste setări ar trebui schimbate doar dacă înțelegi implicațiile lor.

:::

Setarea de accelerare grafică de mai jos este partajată de fiecare profil, așa că este marcată **Toate profilurile**. În Setările M³, se află în cardul **Preferințe globale**.

#### URL-ul de bază {#base-url}

<!-- **Setting**: `baseUrl` -->

Domeniul de bază folosit pentru a descărca publicațiile și conținutul media.

**Implicit**: `jw.org`

#### Accelerarea grafică {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Alege cum folosește M³ GPU-ul pe acest computer. Aceasta este o setare la nivelul întregului computer, nu una pentru fiecare profil, și schimbarea ei necesită o repornire. Este sigur să o schimbi: alege modul care funcționează cel mai bine pe acest computer.

**Opțiuni**:

- **Accelerare completă**: totul este desenat și decodat de GPU. Cea mai bună performanță; folosește-l cu excepția cazului în care vezi probleme grafice.
- **Interfață software, video hardware**: interfața este desenată pe CPU, în timp ce decodarea și prezentarea video rămân pe GPU. Menține videoclipurile fluide, dar derularea și mutarea ferestrelor pot fi mai lente. Aceasta este soluția recomandată pentru erori grafice, pâlpâire sau ecrane negre.
- **Totul în software**: fără nicio utilizare a GPU-ului. Opțiunea cea mai lentă pentru video; folosește-o doar dacă celelalte moduri arată în continuare probleme.

**Implicit**: Accelerare completă

#### Suprimă reamintirea despre accelerarea hardware {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Ascunde reamintirea că un mod grafic software este activ. Reamintirea face trimitere înapoi la setarea grafică, de unde accelerarea poate fi reactivată.

**Implicit**: `false`

#### Dezactivează preluarea conținutului media {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Dezactivează complet descărcarea automată a fișierelor media. Folosește această opțiune doar pentru profilurile care vor fi folosite la evenimente speciale sau alte configurări personalizate.

**Implicit**: `false`

## Sfaturi pentru o configurare optimă {#configuration-tips}

### Pentru utilizatorii noi {#new-users}

1. Începe cu asistentul de configurare pentru a configura setările de bază
2. Activează „Activează redarea conținutului media” pentru a accesa funcțiile de prezentare
3. Configurează cu precizie programul întrunirilor
4. Configurează integrarea OBS dacă folosești întruniri hibride

### Pentru utilizatorii avansați {#advanced-users}

1. Folosește un dosar partajat pentru a adăuga conținut media din stocarea în cloud, cum ar fi Dropbox sau OneDrive
2. Activează exportul automat al conținutului media în scop de rezervă
3. Configurează scurtăturile de tastatură pentru o operare eficientă
4. Configurează integrarea Zoom pentru partajarea automată a ecranului

### Optimizarea performanței {#performance-optimization}

1. Pune în cache fișierele video ale cântărilor pentru o performanță mai bună
2. Folosește rezoluția maximă adecvată nevoilor tale
3. Configurează ștergerea automată a cache-ului pentru a gestiona spațiul pe disc
4. Ia în considerare setarea pentru conexiune cu trafic limitat dacă ai lățime de bandă limitată

### Depanare {#settings-guide-troubleshooting}

- Dacă fișierele media nu se descarcă, verifică setările programului întrunirilor
- Dacă integrarea OBS nu funcționează, verifică setările portului și ale parolei
- Dacă performanța este lentă, încearcă să activezi cache-ul suplimentar sau să reduci rezoluția
- Dacă ai probleme cu limba, verifică atât setările limbii interfeței, cât și ale limbii conținutului media
- Dacă participanții Zoom nu pot auzi audio-ul conținutului media, configurează setările „Original Audio” din Zoom sau folosește „Share Computer Sound”
- **Sfat**: Ia în considerare folosirea integrării Zoom în locul OBS Studio pentru o gestionare mai simplă a audio-ului
