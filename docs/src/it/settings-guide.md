# Guida alle impostazioni {#settings-guide}

Questa guida completa spiega tutte le impostazioni disponibili in M³, organizzate per categoria. Capire queste impostazioni ti aiuterà a configurare M³ in modo che funzioni perfettamente per le esigenze della tua congregazione.

La maggior parte delle impostazioni appartiene al profilo che stai usando. Le poche impostazioni contrassegnate da **Tutti i profili** nelle impostazioni di M³ sono condivise da tutti i profili: se ne modifichi una, cambia per tutti i profili.

## Generale {#application-configuration}

### Lingua di visualizzazione {#display-language}

<!-- **Setting**: `localAppLang` -->

Scegli la lingua dell'interfaccia di M³. È indipendente dalla lingua usata per il download dei media.

**Opzioni**: tutte le lingue dell'interfaccia disponibili (inglese, spagnolo, francese, ecc.)

**Predefinito**: inglese

### Modalità scura {#dark-mode}

<!-- **Setting**: `darkMode` -->

Controlla il tema dell'aspetto di M³.

**Opzioni**:

- Cambia automaticamente in base alle preferenze di sistema
- Usa sempre la modalità scura
- Usa sempre la modalità chiara

**Predefinito**: Automatico

### Primo giorno della settimana {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Imposta quale giorno deve essere considerato il primo giorno della settimana nei campi data delle Impostazioni, come la data della visita del sorvegliante di circoscrizione. Il calendario in alto nella finestra mostra sempre le settimane da lunedì a domenica, come le settimane delle adunanze.

**Opzioni**: da domenica a sabato

**Predefinito**: lunedì

### Formato della data {#date-format}

<!-- **Setting**: `localDateFormat` -->

Formato usato per mostrare le date nell'app.

**Esempio**: D MMMM YYYY

**Predefinito**: D MMMM YYYY

### Avvio automatico all'accesso {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Avvia automaticamente M³ all'accensione del computer.

**Predefinito**: `false`

## Adunanze della congregazione {#congregation-meetings}

### Nome della congregazione {#congregation-name}

<!-- **Setting**: `congregationName` -->

Il nome della tua congregazione. Viene usato a scopo di organizzazione e visualizzazione.

**Predefinito**: vuoto (deve essere impostato durante la configurazione)

### Lingua dei media {#meeting-language}

<!-- **Setting**: `lang` -->

La lingua principale per il download dei media. Dovrebbe corrispondere alla lingua usata nelle adunanze della tua congregazione.

**Opzioni**: tutte le lingue disponibili sul sito ufficiale dei Testimoni di Geova

**Predefinito**: inglese (E)

### Lingua media secondaria {#fallback-language}

<!-- **Setting**: `langFallback` -->

Una lingua secondaria da usare quando i media non sono disponibili nella lingua principale.

**Opzioni**: tutte le lingue disponibili sul sito ufficiale dei Testimoni di Geova

**Predefinito**: Nessuna

### Variante linguistica locale {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Alcuni video sono disponibili anche in una variante regionale della lingua dei media, come il francese canadese per il francese. Questa impostazione sceglie quella variante e compare solo quando la lingua dei media ne ha una.

Quando un video è disponibile nella variante, M³ usa quella versione se è lunga come quella abituale: è allora lo stesso film, con la propria colonna sonora. Se le due non hanno la stessa durata, la versione della variante potrebbe essere un'edizione più vecchia o più recente del video, quindi M³ tiene quella abituale e segnala il video nell'elenco dei media con un pulsante arancione. Fai clic per confrontare affiancate entrambe le versioni, con immagini prese da entrambe negli stessi momenti, e scegli quella da usare. M³ ricorda quella scelta per il video.

Quando la versione locale è lo stesso film (o scelta a mano), M³ la cerca per prima, poi cerca nella lingua dei media, poi nella lingua media secondaria. Altrimenti, M³ cerca prima nella lingua dei media, poi nella variante, poi nella lingua media secondaria.

**Opzioni**: Automatico, una delle varianti della lingua dei media o Nessuno. Automatico sceglie la variante della regione del computer, in base al fuso orario e alle impostazioni regionali. La posizione del computer non viene cercata né inviata da nessuna parte.

**Predefinito**: Automatico per i nuovi profili, Nessuna per i profili creati prima dell'esistenza di questa impostazione

### Giorno dell'adunanza infrasettimanale {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Il giorno della settimana in cui si tiene l'adunanza infrasettimanale.

**Opzioni**: da domenica a sabato

**Predefinito**: Nessuno (deve essere impostato durante la configurazione)

### Orario dell'adunanza infrasettimanale {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

L'orario di inizio dell'adunanza infrasettimanale.

**Formato**: HH:MM (formato 24 ore)

**Predefinito**: Nessuno (deve essere impostato durante la configurazione)

### Giorno dell'adunanza del fine settimana {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Il giorno della settimana in cui si tiene l'adunanza del fine settimana.

**Opzioni**: da domenica a sabato

**Predefinito**: Nessuno (deve essere impostato durante la configurazione)

### Orario dell'adunanza del fine settimana {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

L'orario di inizio dell'adunanza del fine settimana.

**Formato**: HH:MM (formato 24 ore)

**Predefinito**: Nessuno (deve essere impostato durante la configurazione)

### Settimana del sorvegliante di circoscrizione {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

La settimana della prossima visita del sorvegliante di circoscrizione.

**Formato**: MM/DD/YYYY

**Predefinito**: Nessuna

### Data della Commemorazione {#memorial-date}

<!-- **Setting**: `memorialDate` -->

La data della prossima Commemorazione.

**Formato**: MM/DD/YYYY

**Predefinito**: recuperato automaticamente a intervalli regolari

### Modifica dell'orario delle adunanze {#meeting-schedule-changes}

Queste impostazioni ti permettono di configurare modifiche temporanee all'orario delle adunanze:

- **Data della modifica**: quando la modifica ha effetto
- **Modifica una tantum**: se si tratta di una modifica permanente o temporanea
- **Nuovo giorno infrasettimanale**: nuovo giorno per l'adunanza infrasettimanale
- **Nuovo orario infrasettimanale**: nuovo orario per l'adunanza infrasettimanale
- **Nuovo giorno del fine settimana**: nuovo giorno per l'adunanza del fine settimana
- **Nuovo orario del fine settimana**: nuovo orario per l'adunanza del fine settimana

### Aggiornamenti automatici del programma delle adunanze {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Quando abilitato, M³ controlla periodicamente sul sito ufficiale dei Testimoni di Geova le modifiche del giorno e dell'orario delle adunanze e aggiorna automaticamente il profilo corrente.

Funziona solo per i profili aggiunti con la ricerca della congregazione e il cui nome della congregazione non è stato modificato manualmente. Se la sincronizzazione è stata disabilitata perché il nome della congregazione è cambiato, usa **Abilita sincronizzazione degli orari** per ricollegare il profilo.

#### Abilita sincronizzazione degli orari {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Ricollega il profilo corrente alla ricerca della congregazione, in modo che gli aggiornamenti automatici del giorno e dell'orario delle adunanze possano riprendere. Viene mostrato solo dopo che il nome della congregazione è stato modificato manualmente, perché è proprio questo a interrompere il collegamento.

#### Aggiorna il programma delle adunanze {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Sincronizza manualmente il programma delle adunanze attuale e futuro con le informazioni del sito ufficiale.

### Aiuta a configurare Zoom per i partecipanti da remoto {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Chi presenta una parte da Zoom si vede sulla TV nella finestra di Zoom, che di solito è nascosta dietro la finestra multimediale: nascondi la finestra multimediale per mostrarla. Prima di ogni adunanza, M³ chiede se qualcuno presenterà una delle parti del giorno da Zoom (prima dell'adunanza del fine settimana, se l'oratore sarà su Zoom). In tal caso, ti aiuta a preparare la finestra di Zoom sulla TV: nasconde per un momento la finestra multimediale così puoi controllare che la finestra di Zoom sia sulla TV e occupi tutto lo schermo, spiega come metterla a schermo intero se non lo occupa (fai doppio clic al centro della finestra di Zoom), mostra di nuovo la finestra multimediale sopra la finestra di Zoom, ti indica i pulsanti che nascondono e mostrano la finestra multimediale quando è il momento di mostrare la finestra di Zoom, poi ti avvisa quando è tutto pronto.

Con l'opzione **Meeting window view** di Zoom impostata su **Dual window**, Zoom mostra i partecipanti in una seconda finestra che può restare sulla TV. Con [Zoom Meeting Manager](#zoom-meeting-manager) attivo, M³ sposta anche quella finestra sulla TV e la mette a schermo intero al posto tuo.

M³ fa la domanda una volta per adunanza, da poco più di un'ora prima dell'inizio fino all'inizio, e solo mentre la finestra multimediale occupa uno schermo tutto per sé. Per disattivare la domanda, scegli **Non chiedermelo più**, poi **Disattiva**.

Dopo aver risposto **Sì**, M³ chiede anche quali parti saranno presentate da Zoom e aggiunge all'elenco dei media un passaggio **Nascondi finestra multimediale** e un passaggio **Mostra finestra multimediale** per ciascuna di esse: vedi [Passaggi delle parti da Zoom](/user-guide#zoom-part-steps). Puoi anche [provare la configurazione di Zoom](/zoom-display-setup-demo) nel tuo browser.

**Predefinito**: `true`

## Media e riproduzione {#media-retrieval-and-playback}

### Connessione a consumo {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Abilita questa opzione se hai una connessione dati limitata per ridurre l'uso della banda.

**Predefinito**: `false`

### Finestra multimediale {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Abilita la funzione della finestra multimediale. È necessaria per presentare i media su un secondo monitor.

**Predefinito**: `false`

#### Abilita l'anteprima dei media {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Mostra un'anteprima dal vivo della finestra multimediale mentre viene mostrata un'immagine o un video.

**Predefinito**: `true`

#### Avvia la riproduzione in pausa {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Avvia i video in stato di pausa quando inizia la riproduzione.

**Predefinito**: `false`

### Musica di sottofondo {#settings-guide-background-music}

#### Abilita la musica {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Abilita la funzione della musica di sottofondo.

**Predefinito**: `true`

#### Avvio automatico della musica {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Avvia automaticamente la musica di sottofondo all'avvio di M³ quando opportuno.

**Predefinito**: `true`

#### Margine di arresto prima dell'adunanza {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Quanti secondi prima dell'orario di inizio dell'adunanza fermare la musica di sottofondo.

**Intervallo**: 0-300 secondi

**Predefinito**: 60 secondi

#### Volume della musica {#music-volume}

<!-- **Setting**: `musicVolume` -->

Livello del volume della musica di sottofondo (1-100%).

**Predefinito**: 100%

### Opzioni di riproduzione e download {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Abilita le transizioni in dissolvenza della finestra multimediale {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Abilita le transizioni in dissolvenza in entrata/uscita quando si mostra o si nasconde la finestra multimediale.

**Predefinito**: `true`

#### Abilita il controllo della velocità di riproduzione {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Consente di regolare la velocità di riproduzione di audio e video dal menu contestuale dell'elemento multimediale.

**Predefinito**: `false`

#### Nascondi il logo nei media {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Nasconde il logo nella finestra multimediale.

**Predefinito**: `false`

#### Risoluzione massima {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Risoluzione massima per i file multimediali scaricati.

**Opzioni**: 240p, 360p, 480p, 720p, 1080p

**Predefinito**: 720p

#### Includi i media stampati {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Includi i media delle pubblicazioni stampate nei download dei media.

**Predefinito**: `true`

#### Escludi le note in calce {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Escludi le immagini delle note in calce dai download dei media quando possibile.

**Predefinito**: `false`

#### Escludi i video aggiuntivi dello Studio Torre di Guardia {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Escludi i video aggiuntivi a cui si fa riferimento nei paragrafi dello Studio Torre di Guardia.

**Predefinito**: `false`

#### Escludi i video dello Studio biblico di congregazione {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Scegli le pubblicazioni i cui video citati non devono essere mostrati durante lo Studio biblico di congregazione. Cerca per titolo o simbolo della pubblicazione.

**Predefinito**: Cammina coraggiosamente con Dio (`wcg`)

#### Escludi i media dell'opuscolo Insegna {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Escludi dai download dei media i media dell'opuscolo Insegna (th).

**Predefinito**: `true`

### Sottotitoli {#subtitles}

#### Abilita i sottotitoli {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Abilita il supporto dei sottotitoli per la riproduzione dei media.

**Predefinito**: `false`

#### Lingua dei sottotitoli {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Lingua dei sottotitoli (può essere diversa dalla lingua dei media).

**Opzioni**: tutte le lingue disponibili sul sito ufficiale dei Testimoni di Geova

**Predefinito**: Nessuna

### Gestione della cache {#cache-management}

#### Memorizza nella cache i video del libro dei cantici {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Memorizza in anticipo nella cache tutti i video del libro dei cantici per prestazioni migliori. Nota che questo aumenta le dimensioni della cache dei media.

**Predefinito**: `false`

#### Cartella della cache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Posizione personalizzata per archiviare i file multimediali nella cache.

**Predefinito**: posizione predefinita del sistema

#### Abilita la cancellazione automatica della cache {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Cancella automaticamente i vecchi file nella cache per risparmiare spazio su disco.

**Predefinito**: `true`

### Titoli dei cantici in pinyin {#pinyin-song-titles}

#### Preferisci i cantici in pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Quando nella cartella dei cantici in pinyin viene trovata una versione pinyin di un cantico dell'adunanza, viene usata al posto del cantico standard.

**Predefinito**: `false`

#### Cartella dei cantici in pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Cartella contenente i video dei cantici in pinyin (ad es. `sjjm_s-Pi_CHS_066_r720P.mp4`). Quando viene trovato un file pinyin corrispondente al numero del cantico dell'adunanza, verrà riprodotto al posto del cantico standard.

**Predefinito**: vuoto

### Esportazione dei media {#settings-guide-media-export}

#### Abilita l'esportazione automatica dei media {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Esporta automaticamente i file multimediali in una cartella specificata.

**Predefinito**: `false`

#### Cartella di esportazione dei media {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Percorso della cartella in cui i file multimediali verranno esportati automaticamente.

**Predefinito**: vuoto

#### Converti i file in MP4 {#convert-files-to-mp4}

**Impostazione**: `convertFilesToMp4`

Converte i file multimediali esportati in formato MP4 per una migliore compatibilità.

**Predefinito**: `false`

### Cartella condivisa (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Queste impostazioni si trovano nella categoria **Integrazioni**.

M³ può aggiungere media alle tue adunanze da una cartella mantenuta sincronizzata da un'app di archiviazione cloud, come Dropbox, OneDrive, iCloud Drive o Google Drive. È utile quando altri preparano i media per le loro parti e li condividono con te, oppure quando M³ viene usato su più di un computer. Funziona anche con una cartella su questo computer o sulla tua rete.

M³ crea una cartella all'interno della cartella condivisa per ogni adunanza in programma, con il nome della data dell'adunanza scritta nel formato anno-mese-giorno, seguita dal giorno della settimana (ad esempio, `2026-03-25 Mercoledì`). Metti foto, video, file audio o playlist di JW Library nella cartella di un'adunanza e verranno aggiunti automaticamente all'elenco dei media di quell'adunanza. Per aggiungere file per un altro giorno, crea una cartella anche per quel giorno, con un nome nello stesso formato. Tutto il resto presente nella cartella condivisa viene ignorato.

:::tip Suggerimento

Crea una nuova cartella usata solo per questo scopo, ad esempio "Media adunanze", e nella tua app di archiviazione cloud impostala in modo che rimanga sempre su questo computer (spesso questa opzione si chiama "disponibile offline"), così i file saranno pronti prima che inizi l'adunanza.

:::

#### Aggiungi media da una cartella condivisa {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Aggiunge automaticamente all'adunanza giusta i file inseriti nella cartella condivisa.

**Predefinito**: `false`

#### Cartella condivisa {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

La cartella da cui aggiungere i media. La configurazione guidata si offre di impostarla per te.

**Predefinito**: vuoto

#### Elimina le cartelle delle adunanze passate {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Quando una settimana è finita, elimina le cartelle datate di quella settimana, insieme ai file che contengono, per mantenere ordinata la cartella condivisa. Dato che la cartella è condivisa, vengono eliminate anche per tutti gli altri che la usano. Disattiva questa opzione per conservarle.

**Predefinito**: `true`

## Timer dell'adunanza {#meeting-timer}

### Abilita il timer dell'adunanza {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Abilita una finestra timer separata per cronometrare le parti dell'adunanza. Questa è una funzione beta e dovrebbe essere abilitata solo se approvata localmente.

**Predefinito**: `false`

### Comportamento della finestra del timer {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configura se la finestra del timer si apre automaticamente, se i timer dei partecipanti contano in avanti o alla rovescia per impostazione predefinita, se l'orologio usa il formato a 12 o 24 ore e se il valore corrente del timer viene mostrato sul pulsante del timer nell'isola di azione.

### Orologio {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Scegli come l'orologio mostra l'ora, nella finestra del timer e nella vista remota:

- **Mostra AM/PM sull'orologio**: mostra AM o PM accanto all'ora. Disattivalo per un orologio più corto che mostra solo l'ora. È disponibile solo quando l'orologio usa il formato a 12 ore.
- **Mostra i secondi sull'orologio**: mostra i secondi dell'ora, o la lancetta dei secondi sull'orologio analogico. Il timer delle parti e i conti alla rovescia mostrano sempre i loro secondi.

Entrambe le opzioni sono attive per impostazione predefinita.

Quando i secondi sono visibili, **Mostra i secondi più piccoli** li rende più piccoli e tenui, rialzati accanto ai minuti, per far risaltare le ore e i minuti. È disattivata per impostazione predefinita e non cambia l'orologio analogico.

### Accesso rapido al timer {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Scegli come accedere al timer dalla finestra principale:

- **Controlli rapidi al passaggio del mouse sul pulsante del timer**: passando il mouse sul pulsante del timer nell'isola di azione viene mostrata la parte cronometrata, con i pulsanti Inizia, Pausa, Ferma e Prossima parte, senza aprire il popup completo del timer. Attivo per impostazione predefinita.
- **Mostra un pannello timer nella finestra principale**: mantiene l'intero elenco delle parti dell'adunanza e i comandi del timer in un pannello agganciato sul lato destro della finestra principale, sempre visibile. Il popup completo resta disponibile dall'isola di azione per le impostazioni della finestra e della visualizzazione.

### Cronometra i consigli separatamente {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Cronometra come una parte a sé il minuto di consigli dopo la lettura biblica e ogni parte di Efficaci nel ministero. Compare sotto la parte a cui segue, e **Prossima parte** passa dalla parte dello studente ai consigli, poi alla parte successiva. In questo modo il presidente può vedere quanto resta del minuto, mentre il tempo dello studente continua a essere registrato per il rapporto dei tempi, dove i consigli hanno una riga a parte.

I consigli durano sempre un minuto. Il programma dell'adunanza, gli orari di inizio previsti e l'indicatore di anticipo o ritardo restano gli stessi di quando questa impostazione è disattivata.

**Predefinito**: `false`

### Timer remoto {#timer-remote}

Il timer remoto ora è la [vista remota](#remote-view), con una sezione tutta sua nelle Impostazioni: oltre al timer, può mostrare il conto alla rovescia per l'adunanza e le mani alzate in Zoom. I profili che avevano il timer remoto attivo hanno la vista remota attiva, con il timer, sulla stessa porta. Il tablet si associa una sola volta con un codice (vedi [Associare i dispositivi](#remote-view-pairing)).

### Formati di visualizzazione del timer {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Scegli formati di visualizzazione analogici o digitali per l'ora del giorno e i timer del conto alla rovescia. L'indicatore di avviso del conto alla rovescia può spostare l'anello analogico del conto alla rovescia verso un colore di avviso durante l'ultimo minuto.

Il formato di conto alla rovescia **Orologio analogico con arco temporale** mostra il tempo rimasto per una parte come uno spicchio sul quadrante di un orologio analogico, dalla lancetta dei minuti alla fine prevista, così con un solo sguardo vedi sia l'ora sia il tempo rimasto. Il tempo superato viene mostrato come un secondo spicchio nel colore del tempo superato. Si applica anche al conto alla rovescia prima dell'adunanza e funziona in modalità conto in avanti.

### Conto alla rovescia dell'adunanza e stato del programma {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Mostra un conto alla rovescia prima delle adunanze programmate e, se vuoi, indica se l'adunanza è in anticipo o in ritardo sul programma. Il conto alla rovescia dell'adunanza appare solo sul display del timer, non nella finestra multimediale principale.

### Accorcia uno studio che inizia in ritardo {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

In modalità conto alla rovescia, il conto alla rovescia dello Studio biblico di congregazione e dello Studio Torre di Guardia arriva fino alla loro ora di fine prevista, così uno studio che inizia in ritardo viene accorciato e l'adunanza può comunque terminare in orario. Ad esempio, uno studio che inizia con 5 minuti di ritardo dura 25 minuti invece di 30. Uno studio che inizia in orario o in anticipo mantiene tutto il suo tempo: non dura mai più del previsto. Le altre parti mantengono sempre tutto il loro tempo.

Senza questa impostazione, uno studio mantiene tutto il suo tempo per quanto tardi inizi, a meno che tu non cambi la sua ora di fine nel popup del timer. Un'ora di fine modificata lì viene sempre usata, che questa impostazione sia attiva o no.

**Predefinito**: `false`

### Aspetto del timer e tempo superato {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personalizza la dimensione e i colori del testo del timer e configura gli indicatori di tempo superato, come colori alternati, lampeggiamento e la visualizzazione del solo tempo superato trascorso in modalità conto in avanti.

Per avere le cifre più grandi possibile, imposta **Dimensione timer** su **Riempi la finestra**. L'ora, il timer delle parti e il conto alla rovescia diventano allora grandi quanto lo permette la finestra del timer, qualunque sia la sua dimensione.

## Vista remota {#remote-view}

### Vista remota {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Quando è attiva, M³ rende disponibile sulla rete locale uno schermo di sola lettura per un tablet o un telefono sul leggio, così l'oratore vede il tempo senza che compaia sullo schermo della congregazione o nella condivisione Zoom. Tutti i controlli restano in M³, e solo i [dispositivi associati](#remote-view-pairing) possono vederla.

Ogni cosa che mostra ha una sua impostazione:

- **Mostra il timer dell'adunanza**: la parte cronometrata, il tempo rimanente e il tempo di superamento, durante l'adunanza. È disponibile solo quando il timer dell'adunanza è attivo.
- **Mostra il conto alla rovescia per l'adunanza**: prima dell'adunanza, un conto alla rovescia fino all'orario di inizio, in base al programma delle adunanze. **Avvia il conto alla rovescia questi minuti prima** stabilisce quando compare.
- **Mostra le mani alzate in Zoom**: i partecipanti Zoom che hanno la mano alzata, nell'ordine in cui l'hanno alzata (Windows). Appare in grigio finché l'[assistente per le mani alzate](#zoom-meeting-manager-hand-alert) dello Zoom Meeting Manager non è attivo, con un link all'impostazione da attivare prima.
- **Mostra sempre le mani alzate in un elenco**: mostra quelle mani alzate nell'elenco numerato accanto al timer anche senza il **Layout mirato** e senza un'immagine o un video, al posto della grande mano gialla e della riga dei nomi. È disattivata per impostazione predefinita. È disponibile solo quando **Mostra le mani alzate in Zoom** è attiva e il **Layout mirato**, che le elenca sempre, è disattivato.
- **Mostra la finestra multimediale** (beta): le immagini e i video mostrati dalla finestra multimediale (vedi [Finestra multimediale](#remote-view-media)).

Quando non c'è nient'altro da mostrare, lo schermo mostra l'ora. Con **Mantieni lo schermo acceso** (attivo per impostazione predefinita), la pagina mantiene acceso lo schermo del dispositivo finché è aperta, così un tablet sul leggio non si blocca né si oscura a metà parte. Si imposta qui, in M³, non sul dispositivo. Dove il browser non lo consente sull'indirizzo HTTP semplice della pagina, riproduce un video silenzioso per tenere acceso lo schermo.

**Predefinito**: `false`; quando è attiva, vengono mostrati il timer, il conto alla rovescia (da 10 minuti prima) e le mani alzate.

### Finestra multimediale (beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Mostra l'immagine o il video mostrato dalla finestra multimediale, così l'oratore vede ciò che vede la congregazione, con il tempo rimanente di un video. Per un cantico, mostra il titolo e il tempo rimanente. Il timer si sposta in una scheda accanto, con le mani alzate sotto, e su un telefono tenuto in verticale tutto viene impilato. Quando non viene mostrato nient'altro, il contenuto multimediale occupa tutto lo schermo.

Il dispositivo riproduce il file da sé, senza audio, quindi questo computer non ha lavoro in più: un'immagine segue M³ quando viene ingrandita e spostata, e un video parte appena viene davvero riprodotto nella finestra multimediale, poi segue la posizione e la velocità di M³. Il dispositivo si allinea all'orologio di M³ misurando il ritardo della rete, così un video non resta indietro del tempo necessario ad arrivare; una piccola differenza viene recuperata riproducendo un po' più veloce o più lento, e una di oltre mezzo secondo con un salto. M³ avvisa il dispositivo solo quando qualcosa cambia (riproduzione, pausa, stop, velocità, un salto a un altro punto) e controlla la posizione del video ogni 5 secondi. Un sito web mostrato nella finestra multimediale non compare sul dispositivo. Ogni file è raggiungibile solo dai dispositivi associati, a un indirizzo creato apposta che smette di funzionare quando il file non viene più mostrato. Un dispositivo che non riesce a riprodurre il formato di un video ne mostra invece il titolo e il tempo rimanente.

**Predefinito**: `false`.

### Layout mirato {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Mostra il tempo in un grande anello di avanzamento al posto del tempo semplice: verde acqua finché c'è tempo in abbondanza, giallo nell'ultimo minuto, poi rosso con il tempo di superamento (`+02:18`). Accanto sono elencate le mani alzate, nell'ordine in cui sono state alzate, le prime quattro con il nome e le altre con un numero, e ogni nuova mano fa comparire per qualche secondo un banner "Mano alzata".

**Predefinito**: `true`

### Associare i dispositivi {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Un tablet o un telefono deve essere associato una volta prima di poter vedere la vista remota; fino ad allora vede solo una schermata che chiede un codice. Il pulsante della vista remota sull'isola di azione (o **Associa un dispositivo** qui) apre il popup della vista remota, con un codice QR, l'indirizzo da aprire e un codice di 6 cifre:

- Scansiona il codice QR con la fotocamera del dispositivo, e viene associato subito.
- Oppure apri l'indirizzo nel browser del dispositivo e digita il codice. Il codice cambia ogni minuto, e quello precedente funziona ancora per un altro minuto.

I codici funzionano solo mentre quel popup è aperto in M³. Dopo 5 codici errati in un minuto, un dispositivo deve attendere un minuto, e M³ ti avvisa se qualcuno continua a provare. Un dispositivo associato viene ricordato su questo computer e la volta successiva si connette da solo. Lo stesso popup elenca i dispositivi associati, indica quali sono connessi in quel momento e ti permette di rinominarli o di dimenticarne uno, che viene subito disconnesso. Un dispositivo che non si connette da 90 giorni viene dimenticato.

Con **Mostra la schermata di associazione prima di ogni adunanza** attivo, M³ apre questo popup da solo nei giorni di adunanza, dopo i passaggi di Zoom e il controllo dei cantici, a meno che un dispositivo associato non si sia già connesso quel giorno.

Su un iPad o un iPhone, una vista remota aggiunta alla schermata Home conserva i propri dati separati da quelli di Safari: associala da lì, digitando il codice.

**Predefinito**: `true` (mostrata prima di ogni adunanza)

### Porta e rete {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

La porta di rete su cui viene servita la vista remota. Cambiala solo se un altro programma la usa già. Gli indirizzi da aprire sul dispositivo sono elencati sotto questa impostazione, con un pulsante per copiarli, per primo quello con cui questo computer è in rete (non quello di un adattatore virtuale, come quello di WSL, di una macchina virtuale o di una VPN).

Se la pagina si apre su questo computer ma non sul tablet, probabilmente la sta bloccando Windows Firewall. Windows chiede una sola volta se M³ può accettare connessioni e, se quella domanda è stata chiusa, o se M³ è stato consentito solo sulle reti private mentre la rete del computer è pubblica, continua a bloccarla senza chiedere di nuovo. Su Windows, M³ lo segnala sotto gli indirizzi, e **Consenti in Windows Firewall** lascia passare la pagina dopo che Windows ha chiesto l'autorizzazione di un amministratore. La versione del Microsoft Store la consente fin dall'installazione.

**Predefinito**: `8787`

## Integrazioni {#integrations}

Questa categoria contiene anche le impostazioni della [cartella condivisa](#settings-guide-folder-monitoring), per aggiungere media da Dropbox, OneDrive, iCloud Drive o Google Drive.

### Integrazione con Zoom {#settings-guide-zoom-integration}

#### Abilita Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Attiva le funzioni di integrazione con le adunanze Zoom.

**Predefinito**: `false`

#### Scorciatoia per la condivisione dello schermo {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Scorciatoia da tastiera per attivare la condivisione dello schermo di Zoom.

**Predefinito**: Nessuna

#### Primo piano automatico della finestra multimediale {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Metti automaticamente in primo piano la finestra multimediale dopo l'avvio della condivisione dello schermo di Zoom. Di solito non è necessario, ma su alcuni sistemi può essere utile se la finestra multimediale perde spesso il primo piano dopo l'avvio della condivisione dello schermo di Zoom.

**Predefinito**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

Zoom Meeting Manager (beta, solo Windows) gestisce l'app desktop di Zoom al posto tuo per ogni adunanza. Il suo assistente di configurazione, proposto quando lo attivi, ti guida passo passo in ciascuna automazione.

#### Mentre M³ gestisce Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom non offre un'interfaccia di automazione adeguata, quindi M³ controlla l'app Zoom tramite la sua interfaccia di accessibilità, che funziona senza spostare il mouse, anche quando Zoom nasconde la sua barra degli strumenti. Zoom porta comunque in primo piano la propria finestra per un momento quando M³ ne preme i pulsanti, e il mouse si sposta solo come ultima risorsa, se Zoom non risponde in nessun altro modo. Ogni volta che M³ gestisce Zoom, copre la propria finestra con un avviso "M³ sta gestendo Zoom" che indica cosa sta succedendo, con un pulsante **Annulla questa automazione**. Lo stesso avviso viene mostrato durante i controlli dell'assistente di configurazione e durante l'autotest. Una scorciatoia da tastiera globale (predefinita `Ctrl+Alt+Escape`), attiva solo mentre un'automazione è in esecuzione, la annulla da qualsiasi punto, anche quando Zoom è in primo piano. L'annullamento ferma M³ immediatamente; Zoom potrebbe quindi restare a metà operazione, perciò controllalo.

**Predefinito**: `Ctrl+Alt+Escape`

#### Assistente per le mani alzate {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Durante un'adunanza, M³ controlla ogni secondo l'elenco dei partecipanti di Zoom per vedere le mani alzate. Mentre condividi in Zoom, Zoom nasconde la finestra dell'adunanza e con essa l'elenco: M³ allora apre l'elenco in una finestra a parte dalla barra degli strumenti di condivisione di Zoom, per continuare a leggerlo. Quando qualcuno alza la mano, una notifica in M³ ti permette di **riattivare l'audio** di quel partecipante con un clic e, quando ha finito di parlare, di **disattivargli di nuovo l'audio e abbassargli la mano** con un altro clic. Il pulsante Zoom nell'isola di azione elenca le mani alzate con gli stessi pulsanti. Ogni azione viene eseguita sulla riga di quel partecipante in Zoom, in base al suo nome esatto; se due partecipanti hanno lo stesso nome, M³ non interviene su nessuno dei due.

Se il [timer dell'adunanza](#meeting-timer) è abilitato, sul display del timer per il presidente appare anche una grande mano con il nome del partecipante, e un pulsante **Avviso mano** nei popup del timer e di Zoom permette di mostrarla manualmente. Questa parte ha bisogno del display del timer; le notifiche e i pulsanti funzionano senza di esso.

Zoom indica le mani alzate nella propria lingua, quindi M³ deve prima impararlo: con la tua adunanza aperta in Zoom, fai clic su **Apri l'assistente di configurazione** e poi, al suo passaggio sulle mani alzate, su **Alza e abbassa la mia mano**. M³ alza la tua mano, rileva come Zoom la indica nell'elenco dei partecipanti e quale voce di menu la abbassa, poi la abbassa di nuovo.

**Predefinito**: `false`

#### Disposizione delle finestre {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ può mettere la finestra dell'adunanza Zoom, e la propria finestra principale, dove vuoi tu sui tuoi schermi. L'assistente di configurazione ti chiede dove in due passaggi, che il pulsante **Scegli la disposizione** qui riapre in qualsiasi momento:

1. Su una mappa dei tuoi schermi, disposti come sono, scegli lo schermo per l'adunanza Zoom. Lo schermo occupato dalla finestra multimediale non viene mai proposto. Se lo schermo di Zoom non è quello su cui si trova M³, scegli se Zoom lo ha tutto per sé o lo condivide con M³ (M³ allora si sposta anch'esso lì).
2. Su un disegno di quello schermo con la sua forma reale, trascina il divisore per dividerlo tra M³ e Zoom. Si aggancia alle proporzioni più comuni (metà, un terzo, un quarto e così via); tieni premuto `Alt` per trascinarlo liberamente. Il divisore non rende mai una finestra più piccola della sua dimensione minima: Zoom ha bisogno di più spazio quando il suo elenco dei partecipanti è aperto. Su uno schermo verticale, le due finestre vanno una sopra l'altra.

Appena l'adunanza si apre, M³ apre l'elenco dei partecipanti di Zoom se gliel'hai chiesto, poi mette al loro posto entrambe le finestre. Da quel momento tiene Zoom al suo posto: quando Zoom sposta o ridimensiona la sua finestra da solo, dopo una condivisione dello schermo o quando il suo elenco dei partecipanti si apre o si chiude, M³ lo rimette al suo posto. Se sposti o ridimensioni Zoom tu stesso, M³ lo lascia dove l'hai messo fino alla prossima adunanza. Ogni volta che M³ sposta Zoom di sua iniziativa, una notifica lo segnala, con due pulsanti nel caso desse fastidio: **Lascia stare Zoom** lo ferma finché M³ non viene riavviato, e **Disattiva** disattiva la disposizione delle finestre finché non la riattivi qui. Quando vengono collegati o scollegati degli schermi, M³ dispone di nuovo le finestre; se lo schermo di Zoom non c'è più, Zoom condivide lo schermo di M³ e M³ te lo segnala.

Mentre Zoom condivide la finestra multimediale, nasconde la propria finestra dell'adunanza, elenco dei partecipanti compreso. Con **Mostra l'elenco dei partecipanti durante la condivisione** attivo, M³ apre allora l'elenco dei partecipanti di Zoom in una finestra a parte, al posto di Zoom, così continui a vedere chi alza la mano per commentare. Se lo chiudi, resta chiuso fino alla prossima condivisione; Zoom lo chiude da solo quando la condivisione termina, e la sua finestra dell'adunanza torna al suo posto.

Con l'opzione **Meeting window view** di Zoom impostata su **Dual window** (**Use dual monitors** nelle versioni precedenti di Zoom), Zoom apre una seconda finestra (che mostra lo schermo condiviso o chi parla). M³ la mette a schermo intero sullo schermo della finestra multimediale, dietro la finestra multimediale: nascondi la finestra multimediale per vederla, per esempio per vedere i partecipanti.

Quando **Affiancale con Windows** è attivo, M³ affianca le due finestre con la funzione di affiancamento di Windows stesso, come se le avessi trascinate ai bordi dello schermo, quindi trascinando il bordo tra le due si ridimensionano entrambe. Per farlo, M³ porta ogni finestra in primo piano per un momento.

Il pulsante **Disponi finestre** nel popup di Zoom rimette tutto al suo posto in qualsiasi momento. La disposizione delle finestre viene salvata per ogni computer, perché dipende dai suoi schermi.

**Predefinito**: disattivato

### Integrazione con OBS Studio {#settings-guide-obs-integration}

#### Abilita OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Abilita l'integrazione con OBS Studio per il cambio automatico di scena.

**Predefinito**: `false`

:::warning Nota importante

**Configurazione audio necessaria**: l'integrazione con OBS Studio gestisce solo la condivisione dello schermo. L'audio dei media di M³ **non viene trasmesso automaticamente** ai partecipanti su Zoom quando si usa OBS Studio. Devi configurare le impostazioni dell'Audio originale di Zoom o usare "Condividi audio del computer" per garantire che i partecipanti all'adunanza possano sentire i media. Consulta la [Guida utente](/user-guide#audio-configuration) per istruzioni dettagliate sulla configurazione dell'audio.

**Nota**: l'integrazione con Zoom usa la condivisione dello schermo nativa di Zoom, che gestisce l'audio in modo più fluido rispetto all'integrazione con OBS Studio.

:::

#### Porta OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Il numero di porta per connettersi al WebSocket di OBS Studio.

**Predefinito**: Nessuna

#### Password OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

La password per la connessione WebSocket di OBS Studio.

**Predefinito**: Nessuna

#### Scene OBS {#obs-scenes}

Configura quali scene di OBS usare per scopi diversi:

- **Scena videocamera**: scena che mostra la videocamera/il leggìo
- **Scena media**: scena per mostrare i media
- **Scena immagini**: scena per mostrare le immagini (ad esempio una scena PIP che mostra sia i media sia l'oratore)

#### Opzioni avanzate OBS {#obs-advanced-options}

- **Non condividere automaticamente le immagini**: ritarda la condivisione delle immagini su OBS finché non viene avviata manualmente
- **Attivazione rapida**: abilita l'attivazione/disattivazione rapida dell'integrazione con OBS
- **Cambia scena dopo il media**: torna automaticamente alla scena precedente dopo il media
- **Ricorda la scena precedente**: ricorda e ripristina la scena precedente
- **Nascondi le icone**: nascondi le icone relative a OBS nell'interfaccia
- **Controlli di registrazione**: mostra i controlli che avviano e fermano la registrazione di OBS da M³

:::warning Nota importante

**Configurazione audio necessaria**: l'integrazione con OBS Studio gestisce solo il video/il cambio di scena. L'audio dei media di M³ **non viene trasmesso automaticamente** a Zoom o OBS. Il flusso video funziona come una videocamera virtuale senza audio, proprio come una webcam. Devi configurare le impostazioni dell'Audio originale di Zoom o usare "Condividi audio del computer" per garantire che i partecipanti all'adunanza possano sentire i media. Consulta la [Guida utente](/user-guide#audio-configuration) per istruzioni dettagliate sulla configurazione dell'audio.

**Alternativa**: valuta di usare invece l'integrazione con Zoom, poiché usa la condivisione dello schermo nativa di Zoom che gestisce l'audio in modo più fluido.

:::

### Eventi personalizzati {#custom-events}

#### Abilita gli eventi personalizzati {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Abilita scorciatoie personalizzate che verranno attivate quando viene rilevato un evento specifico (ad es. quando un media viene riprodotto, messo in pausa o fermato).

**Predefinito**: `false`

#### Scorciatoie per gli eventi personalizzati {#custom-event-shortcuts}

##### Scorciatoia riproduci media {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Scorciatoia che viene attivata quando un media viene riprodotto.

**Predefinito**: Nessuna

##### Scorciatoia pausa media {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Scorciatoia che viene attivata quando un media viene messo in pausa.

**Predefinito**: Nessuna

##### Scorciatoia ferma media {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Scorciatoia che viene attivata quando un media viene fermato.

**Predefinito**: Nessuna

##### Scorciatoia ultimo cantico {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Scorciatoia che viene attivata quando viene riprodotto l'ultimo cantico durante un'adunanza.

**Predefinito**: Nessuna

### Registrazioni delle adunanze {#meeting-recordings}

#### Abilita l'integrazione con app di registrazione esterne {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Consenti a M³ di controllare un'applicazione di registrazione separata con scorciatoie da tastiera. Questo non registra all'interno di M³; invia le scorciatoie configurate quando premi **Avvia registrazione** o **Ferma registrazione** nel popup delle registrazioni delle adunanze.

Questa opzione è nascosta quando i controlli di registrazione OBS sono abilitati. Se usi OBS Studio, usa invece i controlli di registrazione OBS nell'integrazione con OBS.

**Predefinito**: `false`

#### Scorciatoie e cartella di registrazione {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configura la scorciatoia da tastiera che avvia la registrazione, la scorciatoia facoltativa che la ferma e la cartella in cui l'app esterna salva le registrazioni. Se non viene fornita una scorciatoia di arresto, M³ riutilizza la scorciatoia di avvio. Quando è configurata una cartella, M³ mostra un pulsante per aprirla.

## Interfaccia e scorciatoie {#interface-shortcuts}

### Scorciatoie da tastiera {#settings-guide-keyboard-shortcuts}

#### Abilita le scorciatoie da tastiera {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Abilita scorciatoie da tastiera personalizzabili per il controllo dei media.

**Predefinito**: `false`

#### Scorciatoie per il controllo dei media {#media-control-shortcuts}

Configura le scorciatoie per la riproduzione dei media:

- **Finestra multimediale**: apri/chiudi la finestra multimediale
- **Media precedente**: vai all'elemento multimediale precedente
- **Media successivo**: vai all'elemento multimediale successivo
- **Pausa/Riprendi**: metti in pausa o riprendi la riproduzione dei media
- **Ferma il media**: ferma la riproduzione dei media
- **Attiva/disattiva musica**: attiva o disattiva la musica di sottofondo

### Pulsante Aggiungi altri media {#add-more-media-button}

#### Sezioni con un pulsante Aggiungi media {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Scegli in quali sezioni dell'adunanza mostrare un pulsante dedicato per aggiungere i tuoi media, oltre al pulsante "Aggiungi media" nella barra degli strumenti in alto, che funziona sempre per tutte le sezioni.

**Predefinito**: Discorso pubblico, Vita cristiana, Visita del sorvegliante di circoscrizione e sezioni personalizzate

#### Pulsante Aggiungi media compatto {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Mostra solo un'icona per il pulsante "Aggiungi altri media"/"Aggiungi un cantico" nelle intestazioni delle sezioni. Quando è disattivato, il pulsante mostra anche un testo accanto all'icona se c'è abbastanza spazio.

**Predefinito**: `true`

### Maniglia di trascinamento dei media {#media-drag-handle}

#### Mostra la maniglia di trascinamento {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Mostra una piccola maniglia su ogni elemento multimediale per trascinarlo e riordinarlo. Gli elementi multimediali possono sempre essere riordinati trascinandoli da qualsiasi punto; questa opzione determina solo se mostrare l'icona della maniglia.

**Predefinito**: `true`

### Note dei media {#media-notes}

#### Note sugli elementi multimediali {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Aggiungi una breve nota a qualsiasi elemento multimediale con **Aggiungi una nota** nel suo menu: ad esempio, la parola o la frase che l'oratore userà come segnale per mostrare un'immagine o un video durante il discorso pubblico. La nota compare sotto il nome dell'elemento, solo in M³. Non viene mai mostrata nella finestra multimediale né nella vista remota, non viene mai usata nei nomi dei file esportati e non viene mai inclusa nelle segnalazioni di errore. Il nome dell'elemento resta invariato. Disattivando questa impostazione, le note vengono nascoste senza essere eliminate.

**Predefinito**: `false`

### Immagini ingrandite {#image-zoom-pan}

Una volta ingrandita un'immagine, trascinandone la miniatura si sposta l'immagine. Queste impostazioni aiutano a spostarla esattamente in orizzontale o in verticale, cosa difficile da ottenere trascinando, soprattutto quando è molto ingrandita. Vedi [Zoom e Pan](/user-guide#zoom-pan).

#### Mostra le frecce sulle immagini ingrandite {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Mostra i pulsanti freccia in alto a destra della miniatura di un'immagine ingrandita mentre la punti, per muoversi nell'immagine in linea retta: in alto, in basso, a sinistra o a destra. Fai clic su una freccia per spostarti di poco, oppure tienila premuta per continuare a spostarti. Anche il trascinamento della miniatura continua a funzionare. Le frecce compaiono anche su un'immagine ingrandita nella [vista Prepara](/user-guide#prepare-media).

**Predefinito**: `false`

#### Tieni premuto Maiusc per spostare le immagini ingrandite in linea retta {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Mentre trascini la miniatura di un'immagine ingrandita, tieni premuto Maiusc per spostare l'immagine solo in orizzontale o solo in verticale, a seconda della direzione in cui l'hai trascinata di più da quando hai iniziato a trascinarla. Rilascia Maiusc per spostarla di nuovo liberamente. Maiusc + clic seleziona ancora un intervallo di elementi multimediali, e Maiusc + rotellina del mouse continua a regolare lo zoom. Funziona allo stesso modo quando trascini un'immagine nella [vista Prepara](/user-guide#prepare-media).

**Predefinito**: `false`

### Annullamento {#undo}

#### Consenti di annullare le modifiche all'elenco dei media {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Dopo che hai nascosto, eliminato o spostato elementi multimediali, M³ mostra per alcuni secondi una notifica con un pulsante **Annulla**. Lo spostamento comprende il trascinamento degli elementi in un nuovo ordine o in un'altra sezione, **Sposta nella sezione**, **Sposta in alto**/**Sposta in basso** e **Reimposta ordine**.

Puoi anche premere Ctrl+Z (Cmd+Z su un Mac) nell'elenco multimediale per annullare le modifiche recenti una alla volta, fino alle ultime 20. Le modifiche possono essere annullate finché non passi a un altro giorno o cambi profilo. In un campo di testo, Ctrl+Z annulla la digitazione, come al solito. Se hai assegnato Ctrl+Z a una delle [scorciatoie da tastiera](#settings-guide-keyboard-shortcuts), questa scorciatoia viene per prima: usa invece il pulsante **Annulla**.

Se nel frattempo l'elenco dei media è cambiato, ad esempio perché i media di un'adunanza sono stati aggiornati e un elemento che verrebbe ripristinato non c'è più, M³ avvisa che la modifica non può più essere annullata e lascia l'elenco così com'è.

**Predefinito**: `false`

### Azioni rapide prima/dopo l'adunanza {#before-after-meeting-quick-actions}

#### Mostra le azioni rapide per l'adunanza {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Mostra un pannello prima dell'adunanza e un pannello dopo l'adunanza con comandi utili (musica di sottofondo, registrazione) e una lista di controllo personalizzabile per ciascuno.

**Predefinito**: `true`

Le categorie e le attività delle liste di controllo per i pannelli prima e dopo l'adunanza si gestiscono da questa stessa sezione delle impostazioni: aggiungi, rinomina, riordina o elimina categorie e attività secondo le esigenze della tua congregazione.

## Avanzate {#advanced-settings}

### Trasferimento delle impostazioni del profilo {#profile-settings-transfer}

Esporta le impostazioni del profilo corrente in un file JSON o importa un file di impostazioni del profilo esportato in precedenza. L'importazione sostituisce le impostazioni del profilo corrente.

### Ora esatta {#correct-time}

<!-- **Setting**: `correctClock` -->

Se l'orologio di questo computer è indietro o avanti da 30 secondi a 15 minuti, M³ si basa invece sull'ora esatta, che controlla online, e ti avvisa. Il conto alla rovescia dell'adunanza, il timer dell'adunanza, la musica di sottofondo, le automazioni di Zoom e la vista remota seguono tutti l'ora esatta. Non devi fare nulla, e M³ non modifica mai l'orologio del computer.

Se l'orologio è sfasato di più, la data, l'ora o il fuso orario non è impostato correttamente: in tal caso M³ ti avvisa e si basa sull'orologio del computer. Anche senza connessione a internet M³ si basa sull'orologio del computer.

Questa impostazione è condivisa da tutti i profili, quindi è contrassegnata da **Tutti i profili**. Nelle impostazioni di M³ si trova nella scheda **Preferenze globali**.

**Predefinito**: `true`

### Zona critica {#danger-zone}

:::warning Attenzione

Queste impostazioni dovrebbero essere modificate solo se ne comprendi le implicazioni.

:::

L'impostazione dell'accelerazione grafica qui sotto è condivisa da tutti i profili, quindi è contrassegnata da **Tutti i profili**. Nelle impostazioni di M³ si trova nella scheda **Preferenze globali**.

#### URL di base {#base-url}

<!-- **Setting**: `baseUrl` -->

Dominio di base usato per scaricare pubblicazioni e media.

**Predefinito**: `jw.org`

#### Accelerazione grafica {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Scegli come M³ usa la GPU su questo computer. È un'impostazione valida per l'intero computer, non per singolo profilo, e modificarla richiede un riavvio. È sicuro modificarla: scegli il modo che funziona meglio su questo computer.

**Opzioni**:

- **Accelerazione completa**: tutto viene disegnato e decodificato dalla GPU. Prestazioni ottimali; usala a meno che tu non veda problemi grafici.
- **Interfaccia software, video hardware**: l'interfaccia viene disegnata dalla CPU mentre la decodifica e la presentazione dei video restano sulla GPU. Mantiene il video fluido, ma lo scorrimento e lo spostamento delle finestre possono essere più lenti. È la soluzione consigliata per problemi grafici, sfarfallii o schermate nere.
- **Tutto software**: nessun uso della GPU. È l'opzione più lenta per il video; usala solo se gli altri modi mostrano ancora problemi.

**Predefinito**: Accelerazione completa

#### Nascondi il promemoria dell'accelerazione hardware {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Nasconde il promemoria che un modo grafico software è attivo. Il promemoria riporta all'impostazione grafica, dove l'accelerazione può essere riattivata.

**Predefinito**: `false`

#### Disabilita il recupero dei media {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Disabilita completamente i download automatici dei media. Usa questa opzione solo per i profili che verranno usati per eventi speciali o altre configurazioni personalizzate.

**Predefinito**: `false`

## Consigli per una configurazione ottimale {#configuration-tips}

### Per i nuovi utenti {#new-users}

1. Inizia con la configurazione guidata per definire le impostazioni di base
2. Attiva "Abilita riproduzione multimediale" per accedere alle funzionalità di presentazione
3. Configura con precisione il programma delle adunanze
4. Configura l'integrazione con OBS se fai adunanze ibride

### Per gli utenti esperti {#advanced-users}

1. Usa una cartella condivisa per aggiungere media da un servizio di archiviazione cloud, come Dropbox o OneDrive
2. Abilita l'esportazione automatica dei media a scopo di backup
3. Configura le scorciatoie da tastiera per un uso efficiente
4. Configura l'integrazione con Zoom per la condivisione automatica dello schermo

### Ottimizzazione delle prestazioni {#performance-optimization}

1. Memorizza nella cache i video del libro dei cantici per prestazioni migliori
2. Usa una risoluzione massima adeguata alle tue esigenze
3. Configura la cancellazione automatica della cache per gestire lo spazio su disco
4. Valuta l'impostazione della connessione a consumo se hai una banda limitata

### Risoluzione dei problemi {#settings-guide-troubleshooting}

- Se i media non si scaricano, controlla le impostazioni del programma delle adunanze
- Se l'integrazione con OBS non funziona, verifica le impostazioni della porta e della password
- Se le prestazioni sono lente, prova ad abilitare la cache extra o a ridurre la risoluzione
- Se hai problemi con le lingue, controlla le impostazioni della lingua sia dell'interfaccia sia dei media
- Se i partecipanti su Zoom non riescono a sentire l'audio dei media, configura le impostazioni dell'Audio originale di Zoom o usa "Condividi audio del computer"
- **Suggerimento**: valuta di usare l'integrazione con Zoom invece di OBS Studio per una gestione dell'audio più semplice
