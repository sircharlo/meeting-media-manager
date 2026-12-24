# Guida utente {#user-guide}

Questa guida completa ti aiuterà a padroneggiare tutte le funzionalità di M³, dalla configurazione di base alle tecniche avanzate di presentazione dei media.

## Per iniziare {#getting-started}

### Scaricare e installare {#download-and-install}

Scarica l'ultima versione dalla [pagina di download](download). Consiglia la versione migliore per il tuo dispositivo e mostra l'ultima versione.

### Primo avvio {#first-launch}

Quando avvii M³ per la prima volta, una configurazione guidata ti aiuterà a definire le impostazioni essenziali per la tua congregazione:

1. **Scegli la lingua dell'interfaccia** - Questo determina in quale lingua verranno visualizzati i menu e i pulsanti di M³
2. **Seleziona il tipo di profilo** - Scegli "Normale" per l'uso abituale della congregazione o "Altro" per eventi speciali
3. **Configura informazioni congregazione** - Inserisci i dettagli della tua congregazione o utilizza la funzione di ricerca automatica
4. **Imposta il programma delle adunanze** - Configura gli orari dell'adunanza infrasettimanale e di quella del fine settimana
5. **Funzioni opzionali** - Configura l'integrazione di OBS, musica di sottofondo e altre funzionalità avanzate

:::tip Suggerimento

Prenditi tutto il tempo necessario durante la configurazione, ma potrai sempre modificare queste impostazioni in seguito nel menu Impostazioni.

:::

### Panoramica dell'interfaccia principale {#main-interface}

L'interfaccia principale di M³ è composta da diverse aree chiave:

- **Pannello di navigazione** - Accedi alle diverse sezioni e impostazioni
- **Vista calendario** - Sfoglia i media per data
- **Elenco media** - Visualizza e gestisci i media per le date selezionate
- **Barra degli strumenti** - Accesso rapido alle funzioni comuni
- **Barra di stato** - Mostra l'avanzamento dei download e lo stato della musica di sottofondo e della connessione a OBS Studio

## Gestione dei media {#user-guide-media-management}

### Capire la vista calendario {#calendar-view}

Fai clic sulla data in alto nella finestra per aprire il calendario. Mostra tutte le settimane per cui M³ prepara i media, a partire da quella corrente:

- **Settimane** - Ogni riga è una settimana da lunedì a domenica, con le sue date e un nome come "Questa settimana", "Settimana prossima", "Tra 2 settimane" e così via
- **Giorni delle adunanze** - I giorni delle adunanze sono colorati in base al loro stato: verde quando i media sono pronti, arancione quando non sono ancora pronti e rosso se non è stato possibile scaricarli. I giorni con media che hai aggiunto tu sono viola. Una legenda sotto il calendario spiega i colori
- **Settimane speciali** - Durante la visita del sorvegliante di circoscrizione e la settimana della Commemorazione, i giorni delle adunanze di quella settimana prendono il colore della settimana e sotto le date compare il nome della settimana. Un'etichetta accanto alla data in alto nella finestra indica cosa cambia nel giorno selezionato
- **Tastiera** - Usa i tasti freccia per spostarti tra i giorni e Invio per selezionarne uno

### Organizzazione dei media {#organizing-media}

M³ organizza automaticamente i media per tipo di adunanza e sezione:

- **Sezioni dell'adunanza** - I media sono raggruppati per parti dell'adunanza (Discorso pubblico, Tesori della Parola di Dio, ecc.)
- **Sezioni personalizzate** - Se in un determinato giorno non è prevista alcuna adunanza, puoi creare sezioni personalizzate per media aggiuntivi
- **Ordinamento manuale** - Trascina gli elementi multimediali nell'ordine che ti serve, oppure reimposta l'ordine quando necessario
- **Annullamento** - Attiva **Consenti di annullare le modifiche all'elenco dei media** nelle impostazioni per poter annullare quando nascondi, elimini o sposti dei media, con il pulsante **Annulla** che M³ mostra per alcuni secondi o con Ctrl+Z (Cmd+Z su un Mac)
- **Riproduzione ripetuta** - Metti in loop un singolo elemento multimediale o ripeti ogni elemento di una sezione finché la riproduzione non viene interrotta manualmente
- **Note per l'operatore** - Con l'opzione **Note sugli elementi multimediali** attivata nelle Impostazioni, aggiungi una breve nota a un elemento multimediale dal suo menu, come la parola che l'oratore dirà quando è il momento di mostrarlo. La nota compare sotto il nome dell'elemento, solo in M³: l'uditorio non la vede mai

### Media nascosti e mancanti {#hidden-and-missing-media}

I media possono essere nascosti dall'elenco dell'adunanza senza eliminare i file scaricati automaticamente. Se un media viene nascosto per errore, usa **Mostra media nascosti** per il giorno selezionato, oppure annulla subito l'operazione se l'opzione **Consenti di annullare le modifiche all'elenco dei media** è attiva.

Se M³ segnala media mancanti, controlla prima se è previsto che l'elemento diventi disponibile più vicino alla data dell'adunanza. Puoi anche aggiungere manualmente l'elemento mancante con il menu **Aggiungi media** o trascinandolo nell'elenco dei media.

## Presentazione dei media {#media-presentation}

### Apertura del lettore multimediale {#opening-media-player}

Per presentare i media durante un'adunanza:

1. Seleziona la data e il media che vuoi presentare
2. Fai clic sul pulsante di riproduzione o usa la scorciatoia da tastiera
3. Il media inizierà a essere riprodotto nella finestra multimediale
4. Usa i comandi per riprodurre, mettere in pausa o scorrere i media

### Comandi del lettore multimediale {#media-player-controls}

Il lettore multimediale offre comandi completi:

- **Riproduci/Pausa** - Avvia o mette in pausa la riproduzione dei media
- **Stop** - Interrompe la riproduzione

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/Pan** - Tenere premuto Ctrl o Maiusc e utilizzare la rotellina del mouse, o pizzicare su un touchpad, per ingrandire, quindi trascinare sul pannello (per le immagini; vedere [Zoom e panoramica](#zoom-pan) per spostarsi in linea retta)
- **Anteprima dal vivo** - Quando abilitata, mostra un'anteprima della finestra multimediale destinata al pubblico nell'app principale
- **Velocità di riproduzione** - Quando abilitata nelle impostazioni, regola la velocità di audio e video dal menu contestuale dell'elemento multimediale

### Funzioni di presentazione avanzate {#advanced-presentation}

#### Tempi personalizzati {#custom-timing}

Imposta i tempi di inizio e fine personalizzati per i video e i file audio, quindi solo una parte di essi viene riprodotta sullo schermo. Questo accade nella vista Prepara (vedi [Prepara i Media prima di mostrarli](#prepare-media)):

1. Fai clic sulla durata in alto a sinistra della miniatura dell'elemento, oppure scegli **Prepara** nel suo menu
2. Imposta l'inizio e la fine: trascina le maniglie della barra verde, digita i tempi oppure vai al fotogramma giusto e fai clic su **Inizia qui** o **Termina qui**
3. Chiudi la vista. Le modifiche si applicano man mano: **Annulla modifiche** ripristina ciò che l'elemento aveva all'apertura della vista, e **Ripristina** riproduce di nuovo l'intero file

La durata della miniatura mostra quindi i tempi di inizio e di fine.

#### Zoom e panoramica {#zoom-pan}

Per le immagini:

- **Zoom In/Out** - Tenere premuto Ctrl o Maiusc e utilizzare la rotellina del mouse, pizzicare su un touchpad, o utilizzare i controlli di zoom sulla miniatura
- **Pan** - Una volta ingrandito, clicca e trascina la miniatura per spostare l'immagine (trascina il resto della riga per riordinare l'elemento)
- **Sposta in linea retta** - Per spostare un'immagine ingrandita esattamente in orizzontale o in verticale, attiva una di queste impostazioni o entrambe, sotto Interfaccia e scorciatoie:
  - [**Tieni premuto Maiusc per spostare le immagini ingrandite in linea retta**](/settings-guide#enable-image-pan-axis-lock): tieni premuto Maiusc mentre trascini la miniatura, e l'immagine si sposta solo nella direzione in cui la stai trascinando di più
  - [**Mostra le frecce sulle immagini ingrandite**](/settings-guide#show-image-pan-buttons): le frecce compaiono in alto a destra nella miniatura quando ci passi sopra con il mouse. Fai clic su una freccia per spostarti di poco in quella direzione, oppure tienila premuta per continuare a spostarti
- **Ripristina zoom** - Fai clic per tornare allo zoom originale

#### Preparare i media prima di mostrarli {#prepare-media}

Un video, un file audio o un'immagine possono essere preparati nella finestra principale prima che qualcuno lo veda. Scegli **Prepara** nel suo menu (il suo pulsante **…** o un clic destro su di esso), oppure fai clic sulla durata della miniatura. La vista che si apre è contrassegnata come **Non in onda** da una cornice verde tratteggiata: niente di ciò che contiene arriva alla finestra multimediale, e i video vi vengono riprodotti senza audio.

Per video e file audio:

- **Barra del tempo** - Trascinala per trovare un momento del media
- **Fotogramma precedente/successivo** - Vai indietro o avanti di un fotogramma alla volta con i pulsanti freccia o con i tasti **←** e **→** (tieni premuto **Maiusc** per spostarti di un secondo). I file audio si muovono un po' alla volta
- **Barra verde** - La parte riprodotta sullo schermo. Trascina le sue maniglie per spostare l'inizio o la fine, e il media mostra il punto in cui si trovano. Una maniglia selezionata si sposta di un fotogramma con **←** e **→** (di un secondo con **Maiusc**)
- **Inizia qui / Termina qui** - Rendi la posizione attuale il punto in cui il media inizia o si ferma sullo schermo
- **Campi Inizio / Fine** - Digita un tempo esatto, come `1:05.5` (o `65.5` secondi), poi premi **Invio**. Un inizio dopo la fine riproduce fino alla fine del file, e una fine prima dell'inizio riproduce dall'inizio. Un tempo che il media non può avere viene ripristinato
- **Durata** - Per quanto tempo il media viene riprodotto sullo schermo. **Ripristina** riproduce di nuovo l'intero file
- **Frequenza dei fotogrammi** - Finché un video non è stato riprodotto per un momento in questa vista, M³ presume che abbia 24 fotogrammi al secondo. Riproducilo brevemente e i pulsanti dei fotogrammi si sposteranno esattamente di uno dei suoi fotogrammi alla volta

Le modifiche si applicano man mano e la durata sulla miniatura si aggiorna. **Annulla modifiche** ripristina l'inizio, la fine, lo zoom e la panoramica che l'elemento aveva all'apertura della vista. Se un file manca, è comunque possibile impostarne l'inizio e la fine, digitandoli o con la barra verde.

Per le immagini, ingrandisci con la rotellina del mouse, pizzicando sul touchpad o con i pulsanti dello zoom, e trascina l'immagine per spostarla. La miniatura dell'immagine si aggiorna, e così anche la finestra multimediale una volta mostrata l'immagine. Con le impostazioni per spostare in linea retta le immagini ingrandite attivate (vedi [Zoom e panoramica](#zoom-pan)), anche qui le frecce compaiono in alto a destra dell'immagine ingrandita, e tenendo premuto Maiusc mentre trascini l'immagine si sposta solo in orizzontale o in verticale.

**Mostra sullo schermo** chiude la vista e mostra l'elemento, proprio come il suo pulsante di riproduzione. Non è disponibile mentre è in riproduzione un video o un file audio: prima interrompilo. L'elemento attualmente sullo schermo non può essere preparato, perché le sue modifiche si vedrebbero subito.

#### Scorciatoie da tastiera {#user-guide-keyboard-shortcuts}

Configura scorciatoie da tastiera personalizzate per un accesso rapido. Tieni presente che per impostazione predefinita non è impostata alcuna scorciatoia da tastiera.

**Comandi multimediali integrati** (quando la finestra principale è in primo piano e mostra l'elenco dei media):

- **Tab/Maiusc+Tab** - Spostati tra i media
- **Freccia su/giù** - Spostati tra i media
- **Spazio** - Riproduci/metti in pausa il media
- **Esc** - Interrompi il media

**Scorciatoie personalizzabili** (se abilitate nelle impostazioni):

- **Finestra multimediale** - Apri/chiudi la finestra multimediale
- **Media precedente/successivo** - Naviga tra gli elementi multimediali
- **Pausa/Ripresa** - Controlla la riproduzione multimediale
- **Stop Media** - Interrompi la riproduzione multimediale
- **Attiva/disattiva musica** - Controlla la musica di sottofondo

**Nota (\*):** Scorciatoia globale - disponibile anche quando l'app non è in primo piano

## Strumenti di visualizzazione {#display-tools}

### Finestra multimediale {#media-display-window}

La finestra multimediale è la finestra destinata al pubblico. Può essere posizionata su uno schermo esterno o usata in modalità finestra a seconda della tua attrezzatura.

Usa il popup di visualizzazione per:

- Mostrare o nascondere la finestra multimediale
- Scegliere il tipo di schermo o di finestra
- Selezionare uno sfondo personalizzato temporaneo al posto del testo dell'anno
- Usare una videocamera disponibile come sfondo. Viene usata principalmente nelle congregazioni di lingua dei segni.

Tieni presente che gli sfondi personalizzati sono temporanei e non vengono salvati dopo la chiusura di M³.

### Timer dell'adunanza {#user-guide-meeting-timer}

Quando il timer dell'adunanza è abilitato, M³ può mostrare una finestra timer separata per cronometrare le parti dei partecipanti. Il timer può contare in avanti o alla rovescia, mostrare l'ora corrente, mostrare un conto alla rovescia prima delle adunanze programmate e, se vuoi, indicare il tempo superato o se l'adunanza è in anticipo o in ritardo sul programma.

Il timer è una funzione beta e dovrebbe essere usato solo se approvato localmente.

#### Parti dell'adunanza {#user-guide-timer-parts}

Il popup del timer nell'isola di azione elenca le parti dell'adunanza del giorno selezionato. Per le adunanze infrasettimanali, scegli quante parti ci sono nelle sezioni Efficaci nel ministero e Vita cristiana; i minuti di ciascuna sezione vengono ripartiti in modo uniforme e ogni parte può poi essere regolata liberamente con i pulsanti **+** e **−** o facendo clic sulla parte. Qualsiasi parte può essere impostata su qualsiasi numero di minuti, compreso 0 per saltarla. Un'icona di avviso segnala le sezioni le cui parti non corrispondono al tempo loro assegnato, ma non modifica mai nulla da sola.

Se il numero di parti non è ancora stato scelto quando si avvia una parte dell'adunanza infrasettimanale, M³ lo chiede prima, una volta per ogni adunanza. La parte viene cronometrata dal momento in cui è stata avviata, anche mentre M³ lo chiede.

Con [**Cronometra i consigli separatamente**](/settings-guide#timer-separate-counsel) attivato, il minuto di consigli dopo la lettura biblica e ogni parte di Efficaci nel ministero compare sotto quella parte e viene cronometrato a sé, così che il presidente veda quanto ne resta.

Le **parti personalizzate** possono essere aggiunte in qualsiasi giorno, per gli aggiornamenti del Corpo Direttivo, programmi speciali o qualsiasi altra cosa che non faccia parte del programma regolare. Nei giorni senza adunanza, il timer inizia con una parte personalizzata per ogni sezione multimediale personalizzata.

Il numero di parti, le durate modificate, le parti personalizzate e i tempi registrati vengono salvati per ciascun giorno, quindi restano anche dopo il riavvio di M³ e i tempi di un'adunanza non si mescolano mai con quelli di un'altra. I tempi registrati di un giorno possono essere cancellati in una volta sola con **Reimposta tutti i tempi per questo giorno**, e in qualsiasi momento puoi esportare un rapporto dei tempi in PDF.

#### Avviso mano {#user-guide-timer-hand-alert}

Un pulsante **Avviso mano** nel popup del timer mostra una grande mano sul display del timer per attirare l'attenzione del presidente, ad esempio quando qualcuno su Zoom ha alzato la mano. Con l'[assistente mani alzate di Zoom Meeting Manager](/settings-guide#zoom-meeting-manager-hand-alert), M³ la mostra automaticamente, insieme al nome della persona, ogni volta che qualcuno alza la mano in Zoom, e ti permette di riattivargli l'audio e poi di disattivarglielo e abbassargli la mano, con un clic per ciascuna azione.

#### Timer su tablet {#user-guide-timer-remote}

La [vista remota](/settings-guide#remote-view) opzionale mostra su un tablet o un telefono posto sul leggio il timer, il conto alla rovescia per l'adunanza, le mani alzate in Zoom e, in versione beta, le immagini e i video mostrati dalla finestra multimediale: l'oratore vede così il tempo rimanente in modo riservato, mentre tutti i controlli restano in M³. Associa il dispositivo una sola volta scansionando il codice QR mostrato da M³ o digitando il codice indicato: il pulsante della vista remota sull'isola di azione apre il suo popup, e M³ lo apre da solo prima delle adunanze finché non si connette un dispositivo associato. Il suo layout mirato mostra il tempo in un anello di avanzamento, con i nomi dei partecipanti Zoom che hanno alzato la mano elencati accanto; un'impostazione permette di tenere sempre quei nomi in quell'elenco. La pagina inoltre mantiene acceso lo schermo del tablet finché è aperta, così non si blocca a metà parte.

#### Accesso rapido {#user-guide-timer-quick-access}

Passando il mouse sul pulsante del timer nell'isola di azione viene mostrata la parte cronometrata, con i pulsanti Inizia, Pausa, Stop e Prossima parte. Un'impostazione permette anche di agganciare un pannello del timer sul lato destro della finestra principale, con l'intero elenco delle parti e i controlli del timer, sempre visibile. Vedi la [Guida alle impostazioni](/settings-guide#timer-quick-access).

## Musica di sottofondo {#user-guide-background-music}

### Configurazione della musica di sottofondo {#background-music-setup}

La musica di sottofondo viene riprodotta automaticamente prima delle adunanze e si interrompe al momento opportuno:

1. **Abilita la musica** - Attiva la musica di sottofondo nelle impostazioni
2. **Avvio automatico** - La musica partirà automaticamente all'avvio di M³, quando opportuno
3. **Arresto per l'adunanza** - La musica si interrompe automaticamente prima dell'orario di inizio dell'adunanza
4. **Controllo manuale** - Usa il pulsante della musica nella barra di stato per avviarla o interromperla manualmente
5. **Riavvio** - Riprendi la musica dopo le adunanze con un solo clic

## Integrazione di Zoom {#user-guide-zoom-integration}

M³ può integrarsi con Zoom per la condivisione automatica dello schermo:

1. **Abilita l'integrazione** - Attiva l'integrazione con Zoom nelle impostazioni
2. **Configura la scorciatoia** - Imposta la scorciatoia da tastiera per la condivisione dello schermo configurata in Zoom. Assicurati che in Zoom sia selezionata la casella "globale".
3. **Controllo automatico** - M³ attiverà e disattiverà automaticamente la condivisione dello schermo in Zoom quando necessario
4. **Controllo manuale** - Se necessario, puoi comunque gestire manualmente la condivisione dello schermo da Zoom

### Passaggi delle parti da Zoom {#zoom-part-steps}

Chi presenta una parte da Zoom si vede sulla TV nella finestra di Zoom, dietro la finestra multimediale. Per ogni parte presentata da Zoom, M³ può aggiungere due passaggi all'elenco dei media: **Nascondi finestra multimediale**, su cui fare clic quando inizia la parte, così la TV mostra Zoom, e **Mostra finestra multimediale**, su cui fare clic quando la parte è finita. Dopo il clic sul primo, il secondo viene contrassegnato come **Prossimo**. Per vedere come funziona, [prova la configurazione di Zoom](/zoom-display-setup-demo) nel tuo browser.

- **Prima dell'adunanza** - Quando M³ chiede se qualcuno sarà su Zoom, rispondi **Sì**, poi scegli le parti. **Seleziona tutte le parti abituali** e **Tutte le parti degli studenti** ne scelgono diverse in una volta, e **Aggiungi un'altra parte** aggiunge una parte a tua scelta, come un'intervista. Prima dell'adunanza del fine settimana, il discorso pubblico è già scelto. Le parti sono numerate come nella Guida per l'adunanza: da 1 a 3 per le parti di **Tesori della Parola di Dio** e da 4 in poi per le parti degli studenti. Le parti di **Vita cristiana** e lo **Studio biblico di congregazione** vengono numerati una volta impostato nel timer dell'adunanza il numero di parti della settimana.
- **Quali media vanno con una parte** - Nell'adunanza infrasettimanale una sezione ha più parti, quindi M³ chiede quali media della sezione vanno con ciascuna parte scelta e mette i suoi passaggi intorno a essi. Scegli **Nessuno di questi** per metterli alla fine dei media della sezione. M³ non lo chiede per il discorso pubblico, lo Studio Torre di Guardia o i discorsi del sorvegliante di circoscrizione, che hanno una sezione propria, né per lo Studio biblico di congregazione, di cui conosce i media.
- **Dove vanno** - I passaggi del discorso pubblico vanno dopo il suo cantico iniziale, intorno ai media del discorso. Trascina un passaggio, o usa le sue frecce, per spostarlo ovunque: il passaggio **Mostra finestra multimediale** di una parte resta sempre dopo il suo passaggio **Nascondi finestra multimediale**.
- **Ripetere la configurazione** - Per ripetere la configurazione per l'adunanza di oggi, ad esempio quando si scopre che un oratore sarà su Zoom, scegli **Aggiungi elemento multimediale** › **Configura Zoom per i partecipanti da remoto**, oppure **Altre opzioni** › **Configura Zoom per i partecipanti da remoto** nella finestra di Zoom Meeting Manager. Inizia dalle parti.
- **In qualsiasi giorno** - Per cambiare le parti dell'adunanza del giorno selezionato, scegli **Aggiungi elemento multimediale** › **Passaggi delle parti da Zoom**. Deselezionando una parte si rimuovono i suoi due passaggi; una parte selezionata riceve i suoi passaggi alla fine della sua sezione. Anche il cestino su un passaggio rimuove entrambi i passaggi della sua parte.

## Integrazione di OBS Studio {#user-guide-obs-integration}

### Configurazione dell'integrazione con OBS {#user-guide-obs-setup}

Per usare M³ con OBS Studio nelle adunanze ibride:

1. **Installa OBS Studio** - Scarica e installa OBS Studio
2. **Abilita WebSocket** - Installa il plugin WebSocket in OBS
3. **Configura M³** - Inserisci la porta e la password di OBS nelle impostazioni di M³
4. **Configura le scene** - Crea le scene per la telecamera, i media e altri contenuti
5. **Prova** - Verifica che la riproduzione funzioni correttamente

### Gestione delle scene di OBS {#obs-scene-management}

M³ cambia automaticamente le scene di OBS durante le presentazioni:

- **Scena telecamera** - Mostra l'inquadratura del leggio/della telecamera
- **Scena media** - Mostra i contenuti multimediali
- **Scena immagini** - Mostra le immagini (può essere posticipata, se l'opzione è abilitata)
- **Cambio automatico** - Le scene cambiano in base al tipo di media e alle impostazioni
- **Controlli di registrazione** - Se abilitati, M³ può avviare e fermare la registrazione di OBS dal popup di OBS

### Funzioni avanzate di OBS {#advanced-obs}

#### Non condividere automaticamente le immagini {#user-guide-postpone-images}

Abilita questa opzione per ritardare la condivisione delle immagini su OBS finché non viene attivata manualmente:

1. Abilita "Non condividere automaticamente le immagini" nelle impostazioni di OBS
2. Le immagini verranno condivise solo quando fai clic sul pulsante **Mostra immagine per i partecipanti Zoom** sull'immagine visualizzata. È utile per mostrare le immagini prima ai presenti in sala.

#### Comportamento del cambio scena {#user-guide-scene-switching}

Configura come M³ gestisce i cambi di scena:

- **Cambia scena dopo i media** - Torna automaticamente alla scena precedente
- **Ricorda la scena precedente** - Ripristina la scena attiva prima dei media

### Configurazione audio per le adunanze ibride {#audio-configuration}

Quando usi M³ con OBS Studio per le adunanze ibride (in presenza + Zoom), devi configurare le impostazioni audio per far sì che i partecipanti all'adunanza possano sentire i media:

#### Impostazioni audio di Zoom {#zoom-audio-settings}

**Prima di ogni adunanza, devi abilitare l'Audio originale in Zoom:**

1. **Apri Zoom** e vai alle Impostazioni
2. **Vai ad Audio** → **Avanzate**
3. **Abilita "Show in-meeting option to 'Enable Original Sound'"** ("Mostra l'opzione per abilitare l'audio originale")
4. **Seleziona "Disattiva la cancellazione dell'eco"** (prima casella)
5. **Seleziona "Disattiva la soppressione del rumore"** (seconda casella)
6. **Deseleziona "Disattiva la modalità musica ad alta fedeltà"** (terza casella)
7. **Prima di iniziare ogni adunanza**, fai clic sul pulsante "Audio originale" nei comandi di Zoom

**Alternativa: condividi l'audio del computer**
Se l'Audio originale non funziona bene con la tua configurazione:

1. **Prima di riprodurre i media**, vai alla scheda **Avanzate** nelle opzioni di condivisione dello schermo di Zoom
2. **Seleziona "Condividi l'audio del computer"**
3. **Nota**: questa opzione deve essere abilitata ogni volta che avvii una nuova sessione Zoom

**Alternativa migliore**: valuta di usare l'integrazione con Zoom di M³ al posto di OBS Studio: usa la condivisione dello schermo nativa di Zoom, che gestisce l'audio in modo più semplice e non richiede una configurazione audio complessa.

#### Perché è necessaria la configurazione audio {#why-audio-config}

M³ riproduce i media con l'audio sul tuo computer, ma questo audio **non viene trasmesso automaticamente** a OBS Studio insieme al flusso video. È lo stesso comportamento che avresti con qualsiasi altro lettore multimediale.

**Il problema audio non dipende da M³**: è un limite del modo in cui lo streaming video di OBS Studio funziona con Zoom. Il flusso video si comporta come una telecamera virtuale senza audio, proprio come una webcam, quindi devi configurare esplicitamente Zoom per acquisire l'audio del computer. Questo presuppone che il computer abbia due schede audio; in caso contrario, probabilmente non riuscirai a usare con successo l'integrazione con OBS Studio.

**Soluzione alternativa**: valuta di usare l'integrazione con Zoom, che sfrutta la condivisione nativa di schermo e audio di Zoom e gestisce l'audio in modo più semplice.

#### Risoluzione dei problemi audio {#audio-troubleshooting}

**Problemi comuni:**

- **Nessun audio in Zoom**: verifica che l'Audio originale sia abilitato e configurato correttamente
- **Scarsa qualità audio**: verifica che le tre caselle dell'Audio originale siano impostate correttamente
- **L'audio non funziona dopo il riavvio di Zoom**: le impostazioni dell'Audio originale devono essere riabilitate a ogni nuova sessione Zoom

**Buone pratiche:**

- Prova la configurazione audio e la condivisione prima delle adunanze
- Crea una lista di controllo per la configurazione audio
- Valuta di usare "Condividi l'audio del computer" come opzione di riserva
- **Valuta di usare l'integrazione con Zoom invece di OBS Studio** per una gestione dell'audio più semplice
- Assicurati che tutti gli operatori audio/video conoscano queste impostazioni

## Importazione e gestione dei media {#media-import}

### Importazione di media personalizzati {#importing-custom-media}

Aggiungi i tuoi file multimediali a M³:

1. **Importa file** - Usa il pulsante di importazione per aggiungere video, immagini o file audio
2. **Trascina e rilascia** - Trascina i file direttamente in M³
3. **Cartella condivisa** - Aggiungi automaticamente media da una cartella mantenuta sincronizzata da Dropbox, OneDrive, iCloud Drive o Google Drive
4. **File JWPUB e playlist** - Importa pubblicazioni e playlist
5. **Media del discorso pubblico (S-34 / S-34mp)** - Importa i media dei discorsi pubblici usando i file JWPUB S-34 o S-34mp
6. **Video dal sito ufficiale** - Cerca video e aggiungili alla data selezionata
7. **Media della Bibbia per lo studio e della Bibbia nella lingua dei segni** - Aggiungi immagini, video, cartine, riferimenti storici o video della Bibbia nella lingua dei segni per i passi selezionati

### Gestione dei media importati {#managing-imported-media}

- **Organizza per data** - Assegna i media importati a date specifiche
- **Sezioni personalizzate** - Crea sezioni personalizzate per organizzare i media
- **Modifica proprietà** - Modifica titoli, descrizioni e tempi
- **Rimuovi media** - Elimina i media non desiderati

### Importazione della Bibbia in audio {#audio-bible-import}

Importa le registrazioni audio dei versetti biblici:

1. Fai clic sul pulsante "Bibbia in audio"
2. Seleziona il libro e il capitolo della Bibbia
3. Scegli versetti specifici o intervalli di versetti
4. Scarica i file audio
5. Usali

### Importazione ed esportazione delle impostazioni del profilo {#profile-settings-import-export}

Le impostazioni di ogni profilo possono essere esportate in un file JSON dalle Impostazioni. L'importazione di un file di impostazioni del profilo sostituisce le impostazioni del profilo corrente: è utile quando sposti una configurazione su un altro computer o ripristini una configurazione nota.

## Cartella condivisa ed esportazione {#user-guide-folder-monitoring}

### Configurare una cartella condivisa {#folder-monitoring-setup}

Aggiungi media da una cartella mantenuta sincronizzata da un'app di archiviazione cloud, come Dropbox, OneDrive, iCloud Drive o Google Drive:

1. **Attivala** - Rispondi "Sì" quando la configurazione guidata chiede delle app di archiviazione cloud, oppure vai in **Impostazioni** > **Integrazioni** > **Cartella condivisa** e attiva **Aggiungi media da una cartella condivisa**
2. **Scegli la cartella** - Seleziona una cartella all'interno della tua app di archiviazione cloud, preferibilmente una nuova usata solo per questo scopo
3. **Cartelle datate** - M³ vi crea una cartella per ogni adunanza in programma, con il nome della data dell'adunanza scritta nel formato anno-mese-giorno, seguita dal giorno della settimana (ad esempio, `2026-03-25 Mercoledì`)
4. **Aggiungi file** - Metti foto, video, file audio o playlist di JW Library nella cartella di un'adunanza e verranno aggiunti automaticamente all'elenco dei media di quell'adunanza. Per un altro giorno, crea una cartella con un nome nello stesso formato
5. **Cartelle passate** - Quando una settimana è finita, M³ elimina le cartelle di quella settimana e i relativi file, per tutti coloro che usano la cartella condivisa. Disattiva **Elimina le cartelle delle adunanze passate** per conservarle

### Esportazione dei media {#user-guide-media-export}

Esporta automaticamente i media in cartelle ordinate:

1. **Abilita l'esportazione automatica** - Attiva l'esportazione dei media nelle impostazioni
2. **Seleziona la cartella di esportazione** - Scegli dove salvare i file esportati
3. **Organizzazione automatica** - I file vengono organizzati per data e sezione
4. **Opzioni di formato** - Converti i file in MP4 per una migliore compatibilità

## Presentazione del sito web {#website-presentation}

### Presentare il sito ufficiale {#presenting-the-website}

Condividi il sito ufficiale sugli schermi esterni:

1. **Apri la modalità sito web** - Fai clic sul pulsante di presentazione del sito web
2. **Schermo esterno** - Il sito web si apre in una nuova finestra
3. **Navigazione** - Usa i comandi del browser per navigare

### Comandi del sito web {#website-controls}

- **Apri sito web** - Apre una finestra separata per il sito web
- **Avvia mirroring** - Mostra la finestra del sito web nella finestra multimediale per il pubblico
- **Ferma mirroring** - Smette di mostrare il sito web e torna al testo dell'anno o allo sfondo della finestra multimediale
- **Navigazione** - Comandi di navigazione standard del browser
- **Aggiorna** - Ricarica la pagina corrente
- **Chiudi** - Esci dalla modalità di presentazione del sito web
- **Ritorno automatico** - Se vuoi, torna automaticamente all'elenco dei media dopo aver fermato il mirroring del sito web

## Registrazioni delle adunanze {#meeting-recordings}

M³ può aiutare a controllare la registrazione dell'adunanza, ma non include un registratore integrato.

- **Registrazione OBS** - Se i controlli di registrazione OBS sono abilitati, usa il popup di OBS per avviare e fermare la registrazione di OBS
- **App di registrazione esterna** - Configura le scorciatoie da tastiera per un'app di registrazione separata, poi usa il popup delle registrazioni delle adunanze per inviare quelle scorciatoie
- **Cartella delle registrazioni** - Configura una cartella delle registrazioni per mostrare un pulsante rapido che apre la cartella dove vengono salvate le registrazioni

## Funzionalità avanzate {#user-guide-advanced-features}

### Più congregazioni {#user-guide-multiple-congregations}

Gestisci più congregazioni o gruppi:

1. **Crea profili** - Configura profili separati per congregazioni diverse
2. **Cambia profilo** - Usa il selettore della congregazione per passare da un profilo all'altro
3. **Impostazioni separate** - Ogni profilo ha le proprie impostazioni e i propri media
4. **Risorse condivise** - I file multimediali vengono condivisi tra i profili quando possibile

### Scorciatoie da tastiera {#keyboard-shortcuts-guide}

Configura scorciatoie da tastiera personalizzate per lavorare in modo efficiente:

1. **Abilita le scorciatoie** - Attiva le scorciatoie da tastiera nelle impostazioni
2. **Configura le scorciatoie** - Imposta le scorciatoie per le azioni più comuni
3. **Esercitati** - Impara le tue scorciatoie per lavorare più velocemente
4. **Personalizza** - Adatta le scorciatoie alle tue preferenze

## Risoluzione dei problemi {#troubleshooting-guide}

### Problemi comuni {#common-issues}

#### I media non vengono scaricati {#user-guide-media-not-downloading}

- Controlla le impostazioni del programma delle adunanze
- Verifica la connessione a internet
- Controlla se i media sono disponibili nella lingua selezionata

#### Integrazione OBS non funzionante {#user-guide-obs-not-working}

- Verifica che il plugin WebSocket di OBS sia installato
- Controlla le impostazioni di porta e password
- Assicurati che OBS sia in esecuzione

#### Problemi audio in Zoom/OBS {#audio-issues}

- **Nessun audio in Zoom**: abilita l'Audio originale nelle impostazioni di Zoom e prima di ogni adunanza
- **Scarsa qualità audio**: controlla le tre caselle dell'Audio originale (le prime due abilitate, la terza disabilitata)
- **L'audio non funziona dopo il riavvio**: l'Audio originale deve essere riabilitato a ogni nuova sessione Zoom
- **Soluzione alternativa**: usa l'opzione "Condividi l'audio del computer" nella condivisione dello schermo di Zoom

#### Problemi di prestazioni {#user-guide-performance-issues}

- Memorizza nella cache i video del libro dei cantici
- Riduci la risoluzione massima
- Elimina i vecchi file nella cache
- Controlla lo spazio disponibile su disco
- Se l'app mostra problemi grafici o si arresta in modo anomalo, scegli un altro modo in [**Accelerazione grafica**](/settings-guide#disable-hardware-acceleration) e riavvia M³

#### Problemi di lingua {#user-guide-language-issues}

- Controlla l'impostazione della lingua dei media
- Assicurati che la lingua sia disponibile su JW.org
- Prova una lingua media secondaria
- Verifica l'impostazione della lingua dell'interfaccia

#### PIN delle impostazioni dimenticato {#user-guide-forgotten-settings-pin}

Solo chi è autorizzato a modificare le impostazioni di M³ dovrebbe farlo. Dopo tre tentativi errati, M³ propone **Hai dimenticato il PIN?** ovunque chieda il PIN. Per rimuovere il PIN:

1. Seleziona **Hai dimenticato il PIN?** e lascia aperta la finestra che si apre in M³. Mostra una cartella su questo computer.
2. Nel gestore file del computer, vai in quella cartella.
3. Apri il file di testo `M3 settings PIN reset code.txt`, che M³ ha appena creato lì.
4. Digita in M³ il codice di sei cifre contenuto in quel file, poi conferma.

M³ rimuove quindi il PIN ed elimina il file. Per proteggere di nuovo le impostazioni, imposta un nuovo PIN in **Impostazioni** > **Avanzate**.

### Come ottenere aiuto {#getting-help}

Se riscontri dei problemi:

1. **Consulta la documentazione** - Rileggi questa guida e l'altra documentazione disponibile
2. **Cerca le segnalazioni** - Cerca problemi simili su GitHub
3. **Segnala i problemi** - Crea una nuova segnalazione con informazioni dettagliate

## Buone pratiche {#best-practices}

### Prima delle adunanze {#before-meetings}

1. **Controlla i download** - Assicurati che tutti i media siano stati scaricati
2. **Prova l'attrezzatura** - Verifica che schermi e audio funzionino
3. **Prepara i media** - Controlla e organizza i media per l'adunanza; assicurati che non manchi nessun file multimediale
4. **Configura l'audio** - Per le adunanze ibride, abilita l'Audio originale in Zoom o configura "Condividi l'audio del computer"

### Durante le adunanze {#during-meetings}

1. **Resta concentrato** - Usa l'interfaccia pulita e senza distrazioni
2. **Usa le scorciatoie** - Impara bene le scorciatoie da tastiera per lavorare senza intoppi
3. **Controlla l'audio** - Tieni d'occhio i livelli del volume, se fa parte delle tue responsabilità
4. **Sii pronto** - Tieni pronto il media successivo
5. **Verifica l'audio** - Per le adunanze ibride, assicurati che i partecipanti su Zoom sentano i media

### Dopo le adunanze {#after-meetings}

1. **Avvia la musica di sottofondo** - Avvia la riproduzione della musica di sottofondo
2. **Pianifica in anticipo** - Preparati per l'adunanza successiva assicurandoti che tutto sia pronto
3. **Riordina** - Chiudi il lettore multimediale quando sei pronto ad andare via

### Manutenzione periodica {#regular-maintenance}

1. **Aggiorna M³** - Mantieni l'applicazione aggiornata
2. **Svuota la cache** - Elimina periodicamente i vecchi file nella cache
3. **Controlla le impostazioni** - Rivedi e aggiorna le impostazioni quando necessario
