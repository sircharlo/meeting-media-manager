<!-- markdownlint-disable no-duplicate-heading -->

# Novità

Per l'elenco completo delle modifiche tra le versioni, consulta il file CHANGELOG.md su GitHub.

## PROSSIMA VERSIONE

### ✨ Nuove funzionalità

- ✨ **Zoom Meeting Manager**: apri l'adunanza, condividi i media, attiva o disattiva il microfono e la videocamera, silenzia tutti e gestisci le mani alzate in Zoom anche su macOS, in qualunque lingua sia Zoom, con l'aiuto dell'assistente di configurazione. La disposizione delle finestre resta solo su Windows. _(beta)_
- ✨ **Timer dell'adunanza**: le parti dell'adunanza infrasettimanale vengono prese dalla guida della settimana, con i loro titoli, il loro numero e le loro durate, invece di chiedere quante parti ha ogni sezione. Le durate e i numeri di parti modificati a mano vengono mantenuti.
- ✨ **Elenco dei media**: i media dell'adunanza infrasettimanale sono raggruppati sotto il titolo e la durata della parte della guida a cui si riferiscono. Ogni parte, compreso lo Studio biblico di congregazione, ha il colore della sua sezione, e i media usati in più parti compaiono sotto ognuna di esse.
- ✨ **Elenco dei media**: le immagini dello Studio Torre di Guardia sono raggruppate sotto i paragrafi a cui si riferiscono, come le parti dell'adunanza infrasettimanale. Le immagini che non si riferiscono a nessun paragrafo, come quelle di un riquadro, sono sotto **Riquadri e altri media**.
- ✨ **Elenco dei media**: lo Studio Torre di Guardia prende il colore dell'articolo della settimana, come nella rivista.
- ✨ **Parti da Zoom**: una parte presentata da Zoom si mostra sulla TV con un solo pulsante accanto al suo titolo nell'elenco dei media, **Mostra Zoom sulla TV**, e con lo stesso pulsante si torna alla finestra multimediale. Sostituisce i passaggi **Nascondi finestra multimediale** e **Mostra finestra multimediale**. Una volta configurato Zoom in M³, ogni parte ha il pulsante, anche senza media; per il discorso pubblico e lo Studio Torre di Guardia si trova accanto al titolo della sezione.
- ✨ **Parti da Zoom**: mentre la TV mostra Zoom, una barra arancione in fondo alla finestra indica la parte e da quanto tempo è in corso, con un pulsante per tornare alla finestra multimediale.

## v26.12.5

### ✨ Nuove funzionalità

- ✨ **OBS Studio e Zoom**: una nuova impostazione, **Condividi le immagini con OBS Studio e i video con Zoom**, permette alle due integrazioni di lavorare insieme quando sono configurate entrambe: le immagini vengono mostrate in Zoom tramite la scena delle immagini o multimediale di OBS Studio, mentre i video e gli altri media vengono condivisi direttamente in Zoom e OBS Studio resta sulla sua scena della videocamera. È disattivata per impostazione predefinita, nelle Impostazioni, sotto OBS Studio.
- ✨ **Vista remota**: una nuova impostazione, **Mostra sempre le mani alzate in un elenco**, tiene in ogni momento i partecipanti Zoom che hanno la mano alzata nell'elenco numerato accanto al timer, al posto della grande mano gialla e della riga dei nomi, anche senza il Layout mirato e senza un'immagine o un video. È disattivata per impostazione predefinita, nelle Impostazioni, sotto Vista remota.
- ✨ **Variante linguistica locale**: usa la versione regionale di un video quando il sito ufficiale ne ha una, come il francese canadese per una congregazione francese in Canada. M³ la usa quando è lunga come la versione abituale, perché allora è lo stesso film con la propria colonna sonora. Se la durata è diversa, è un film diverso: M³ tiene la versione abituale e segnala il video nell'elenco dei media. Quel pulsante apre un confronto affiancato delle due versioni, con immagini prese da entrambe negli stessi momenti, per scegliere quella da usare. La nuova impostazione **Variante linguistica locale**, sotto la lingua dei media, sceglie la variante in base al fuso orario e alle impostazioni regionali del computer, senza cercarne la posizione. È attiva per i nuovi profili. I profili esistenti la tengono disattivata, e M³ la suggerisce quando la loro regione ha una variante. Anche il browser dei video segnala i video disponibili nella variante locale.
- ✨ **Timer dell'adunanza**: una nuova impostazione, **Accorcia uno studio che inizia in ritardo**, fa arrivare il conto alla rovescia dello Studio biblico di congregazione e dello Studio Torre di Guardia fino alla loro ora di fine prevista, così uno studio che inizia in ritardo viene accorciato e l'adunanza può comunque terminare in orario. Uno studio non riceve mai più tempo del previsto. È disattivata per impostazione predefinita, in Impostazioni, sotto Timer dell'adunanza.
- ✨ **Passaggi delle parti da Zoom**: aggiungi un passaggio **Nascondi finestra multimediale** e un passaggio **Mostra finestra multimediale** all'elenco dei media per ogni parte presentata da Zoom. Fai clic sul primo quando inizia la parte, così la TV mostra Zoom, e sul secondo quando è finita. Quando prima di un'adunanza M³ chiede se qualcuno sarà su Zoom, rispondendo **Sì** si passa alla scelta delle parti, con selezioni rapide per le parti abituali e per tutte le parti degli studenti, e la possibilità di aggiungere parti proprie. Per una parte dell'adunanza infrasettimanale la cui sezione ha altre parti, M³ chiede quali media vanno con essa e mette i suoi passaggi intorno a essi. I passaggi del discorso pubblico vanno dopo il suo cantico iniziale, intorno ai suoi media. I passaggi possono essere trascinati ovunque, ma il passaggio **Mostra finestra multimediale** di una parte resta sempre dopo il suo passaggio **Nascondi finestra multimediale**, e ciascuno indica cosa mostra sulla TV il suo clic: chi presenta la parte in Zoom, o la finestra multimediale. Le parti sono numerate come nella Guida per l'adunanza. Cambia le parti in qualsiasi giorno da **Aggiungi media** › **Passaggi delle parti da Zoom**, oppure ripeti tutta la configurazione per l'adunanza di oggi da **Aggiungi media** › **Configura Zoom per i partecipanti da remoto**.
- ✨ **Pacchetti diagnostici**: quando qualcosa va storto, invia agli sviluppatori di M³ un pacchetto diagnostico dalla finestra Informazioni: informazioni sul tuo sistema, il log delle ultime 5 sessioni di M³, le sue impostazioni e ciò che stava facendo. Scegli quali di queste parti inviare e guarda prima esattamente cosa contiene ciascuna. M³ esclude ciò che potrebbe identificare te o la tua congregazione, come nomi, note, password e i nomi delle tue cartelle e dei tuoi file, e solo gli sviluppatori possono vedere il pacchetto. Il pacchetto riceve un breve codice: **Segnala il problema su GitHub** apre il modulo di segnalazione dei bug con quel codice, la versione di M³ e il tuo sistema operativo già compilati. **Segnala un problema**, anch'esso nella finestra Informazioni, suggerisce di inviare prima un pacchetto, una volta per sessione.

## v26.12.3

### ✨ Nuove funzionalità

- ✨ **Ora esatta**: Se l'orologio del computer è indietro o avanti da 30 secondi a 15 minuti, M³ ora si basa sull'ora esatta, che controlla da solo online, e ti avvisa. Il conto alla rovescia dell'adunanza, il timer dell'adunanza, la musica di sottofondo, le automazioni di Zoom e la vista remota seguono tutti l'ora esatta. L'orologio del computer non viene modificato. Se è sfasato di più, la data, l'ora o il fuso orario non è impostato correttamente: in tal caso M³ ti avvisa e si basa sull'orologio del computer, come prima. Per usare sempre l'orologio del computer, disattiva **Correggi l'ora quando l'orologio di questo computer è sbagliato** nelle **Preferenze globali**.
- ✨ **Lingue**: M³ è ora disponibile in giapponese, rumeno e swahili.

## v26.12.1

### ✨ Nuove funzionalità

- ✨ **Note dei media**: una nuova impostazione, **Note sugli elementi multimediali**, ti permette di aggiungere una breve nota a qualsiasi elemento multimediale dal suo menu, come la parola o la frase che l'oratore userà come segnale per mostrare un'immagine o un video durante il discorso pubblico. La nota compare sotto il nome dell'elemento, in caratteri più piccoli e in corsivo; passandoci sopra con il mouse si vede per intero, e anche la ricerca nell'elenco dei media la trova. È solo per te, in M³: non viene mai mostrata nella finestra multimediale né nella vista remota, non viene mai usata nei nomi dei file esportati né inclusa nelle segnalazioni di errore, e l'elemento mantiene il suo nome. Le note restano legate ai loro elementi quando vengono spostati, ordinati o scaricati di nuovo, e disattivare l'impostazione si limita a nasconderle. È disattivata per impostazione predefinita, nelle Impostazioni, sotto Interfaccia e scorciatoie.
- ✨ **Zoom/Pan**: due nuove impostazioni aiutano a spostare un'immagine ingrandita esattamente in orizzontale o in verticale, cosa difficile da ottenere trascinandone la miniatura, soprattutto quando è molto ingrandita. **Mostra le frecce sulle immagini ingrandite** reintroduce le frecce in alto nella miniatura di un'immagine ingrandita, accanto al trascinamento: fai clic su una freccia per spostarti di poco, oppure tienila premuta per continuare a spostarti, con il mouse o con un dito. Con **Tieni premuto Maiusc per spostare le immagini ingrandite in linea retta**, tenendo premuto Maiusc mentre trascini la miniatura, l'immagine si sposta solo nella direzione in cui la stai trascinando di più. Maiusc + clic seleziona ancora un intervallo di elementi multimediali, e Maiusc + rotellina del mouse continua a regolare lo zoom. Entrambe sono disattivate per impostazione predefinita, nelle Impostazioni, sotto Interfaccia e scorciatoie.
- ✨ **Annullamento nell'elenco dei media**: una nuova impostazione, **Consenti di annullare le modifiche all'elenco dei media**, permette di annullare facilmente le azioni di nascondere, eliminare e spostare elementi multimediali, ad esempio dopo un clic sbagliato durante un'adunanza. Dopo ognuna di queste modifiche, M³ mostra un pulsante **Annulla** per alcuni secondi, e Ctrl+Z (Cmd+Z su un Mac) annulla le modifiche recenti una alla volta, fino alle ultime 20, finché non viene mostrato un altro giorno o un altro profilo. Lo spostamento comprende un nuovo ordine, tramite trascinamento o con **Sposta in alto**/**Sposta in basso**, **Sposta nella sezione** e **Reimposta ordine**. Nei campi di testo, Ctrl+Z annulla ancora la digitazione. È disattivata per impostazione predefinita, nelle Impostazioni, sotto Interfaccia e scorciatoie.
- ✨ **Preparazione dei media**: ora un elemento multimediale può essere preparato nella finestra principale di M³ prima che qualcuno lo veda. **Prepara**, nel menu di ogni video, file audio e immagine, e la durata sulla miniatura di un video o di un file audio lo aprono in una vista dedicata, contrassegnata come non in onda da una cornice verde tratteggiata, da cui nulla arriva alla finestra multimediale. Sostituisce la finestra per impostare gli orari di inizio e fine personalizzati. Lì un video viene riprodotto senza audio, con una barra del tempo e pulsanti (o i tasti ← e →) per andare indietro o avanti di un fotogramma alla volta. Il suo inizio e la sua fine sono impostati trascinando le maniglie di una barra verde (la foto li segue), con **Inizia qui** e **Termina qui**, o digitando orari esatti, e la vista mostra quanto tempo gioca sullo schermo. Lì un'immagine può essere ingrandita e spostata, più grande che nella sua miniatura, che si aggiorna di conseguenza, con le frecce e il trascinamento con Maiusc delle nuove impostazioni Zoom/Pan quando sono attive. Le modifiche si applicano subito, e **Annulla modifiche** rimette ciò che l'elemento aveva quando la vista è aperta. **Mostra sullo schermo** quindi mostra l'elemento, come fa il suo pulsante play.

## v26.12.0

### ✨ Nuove funzionalità

- ✨ **Vista remota**: Il timer remoto ora è la vista remota, con una sezione tutta sua nelle Impostazioni. Oltre al timer, può mostrare il conto alla rovescia per l'adunanza (in base al programma delle adunanze), i nomi dei partecipanti Zoom che hanno alzato la mano e, in versione beta, le immagini e i video mostrati dalla finestra multimediale (il dispositivo li riproduce da sé, senza audio e in sincronia con M³, con il tempo rimanente dei video), ognuno con il proprio interruttore. Mantiene acceso lo schermo del dispositivo, a meno che **Mantieni lo schermo acceso** non sia disattivato in M³, ed è nera, qualunque siano i colori della finestra del timer. Ora un tablet o un telefono deve essere associato prima di poter vedere qualcosa: scansiona il codice QR mostrato da M³, oppure apri l'indirizzo e digita il codice di 6 cifre, che cambia ogni minuto e funziona solo mentre M³ lo mostra. I dispositivi associati vengono ricordati e possono essere rinominati o dimenticati, e un nuovo pulsante della vista remota sull'isola di azione mostra se uno è connesso e apre il suo popup, con il codice QR, il codice e i dispositivi associati. Nei giorni di adunanza, M³ apre quel popup da solo dopo i passaggi di Zoom e il controllo dei cantici, finché non si connette un dispositivo associato. I profili che usavano il timer remoto lo mantengono attivo, sulla stessa porta; il loro tablet si associa una sola volta.

## v26.11.6

### ✨ Nuove funzionalità

- ✨ **Zoom sulla TV**: prima di ogni adunanza, M³ ora chiede se qualcuno presenterà una delle parti del giorno da Zoom (all'adunanza del fine settimana, se l'oratore sarà su Zoom). In tal caso, ti aiuta a preparare la finestra di Zoom sulla TV, così tutti in sala vedranno chi interviene da Zoom quando sarà il momento della sua parte: nasconde per un momento la finestra multimediale così puoi controllare che la finestra di Zoom sia sulla TV e occupi tutto lo schermo, spiega come metterla a schermo intero se non lo occupa, mostra di nuovo la finestra multimediale sopra la finestra di Zoom, ti indica i pulsanti che nascondono e mostrano la finestra multimediale quando è il momento di mostrare la finestra di Zoom, poi ti avvisa quando è tutto pronto. Con Zoom Meeting Manager attivo, M³ sposta anche la seconda finestra di Zoom sulla TV e la mette a schermo intero da solo. Per non ricevere più la domanda, scegli **Non chiedermelo più** oppure disattiva **Aiuta a configurare Zoom per i partecipanti da remoto** nelle Impostazioni, sotto Adunanze della congregazione.
- ✨ **Controllo dei cantici prima dell'adunanza**: nei giorni di adunanza, M³ ora controlla i cantici del giorno appena i media sono pronti, e di nuovo ogni volta che cambiano, fino all'inizio dell'adunanza. Se un cantico è presente più di una volta nell'adunanza, se nell'adunanza del fine settimana manca ancora il cantico per il discorso pubblico o se, durante la visita del sorvegliante di circoscrizione, il cantico dopo il suo discorso non è ancora stato aggiunto, lo segnala in una schermata che copre tutta la finestra. Da lì, **Mostrami** porta al cantico, **È voluto** e **Questa settimana non c'è il discorso pubblico** fanno sì che non lo chieda più per quel giorno, e **Aggiungi il cantico** apre la scelta dei cantici per quella parte dell'adunanza. La schermata resta finché non rispondi, anche se l'adunanza inizia. Dopo **Più tardi**, lo chiede ancora una volta 5 minuti prima dell'adunanza se qualcosa non è ancora sistemato. Aggiungere un cantico già presente nell'adunanza ora chiede prima una conferma, e l'avviso sui cantici che compaiono più di una volta ora appare anche per l'adunanza infrasettimanale.
- ✨ **Timer dei consigli**: Una nuova impostazione, **Cronometra i consigli separatamente**, cronometra come una parte a sé il minuto di consigli dopo la lettura biblica e ogni parte di Efficaci nel ministero, mostrandolo sotto la parte a cui segue. **Prossima parte** passa dalla parte dello studente ai consigli, poi alla parte successiva, così che il presidente veda quanto resta del minuto, mentre il tempo dello studente continua a essere registrato per il rapporto dei tempi, dove i consigli hanno una riga a parte. Il programma dell'adunanza, gli orari di inizio previsti e l'indicatore di anticipo o ritardo restano invariati. È disattivata per impostazione predefinita, in Impostazioni, sotto Timer dell'adunanza.

## v26.11.5

### ✨ Nuove funzionalità

- ✨ **Visita del sorvegliante di circoscrizione e settimana della Commemorazione**: durante la visita del sorvegliante di circoscrizione e la settimana della Commemorazione, un'etichetta accanto alla data in alto nella finestra lo segnala. Passaci sopra il mouse per vedere cosa cambia nel giorno selezionato, come l'adunanza infrasettimanale spostata al martedì, i media che M³ nasconde in quei giorni o l'adunanza sostituita dalla Commemorazione. Nel giorno in cui di solito si tiene l'adunanza infrasettimanale durante la visita, o nel giorno dell'adunanza sostituita dalla Commemorazione, la pagina vuota ora spiega perché non c'è l'adunanza, con un pulsante che porta al martedì o alla Commemorazione. Nel calendario, i giorni delle adunanze di quella settimana prendono il colore della settimana e sotto le date compare il nome della settimana.
- ✨ **Linux su ARM**: M³ ora è disponibile anche per i computer Linux con processore ARM a 64 bit (arm64), come un Raspberry Pi 4 o 5 con il suo sistema a 64 bit, o un portatile con processore Snapdragon che usa Linux: come AppImage, che si aggiorna da sola come quella per x86_64, e nello Snap Store. È una novità, quindi segnala qualsiasi cosa non funzioni sul tuo.

## v26.11.4

### ✨ Nuove funzionalità

- ✨ **Sposta in un'altra sezione**: il menu di un elemento multimediale ora ha un sottomenu **Sposta** con Sposta in alto, Sposta in basso e le altre sezioni del giorno, per mandare l'elemento in un'altra sezione con un clic invece di trascinarlo. Con più elementi selezionati, **Sposta nella sezione** li raccoglie tutti alla fine della sezione che scegli; una sezione in cui si trovano già tutti non viene proposta.

## v26.11.3

### ✨ Nuove funzionalità

- ✨ **Media che il tuo computer non riesce a riprodurre**: su alcuni computer certi video vengono riprodotti senza immagine o senza audio: un video HEVC su una scheda grafica che non riesce a decodificarlo, un vecchio video AVI o MPEG-4, o un film con audio AC-3 o DTS. Ora M³ te lo segnala appena ne trova uno, sull'elemento multimediale e con una notifica, e il pannello prima dell'adunanza te lo ricorda, così puoi risolvere il problema ben prima che ti serva. Inoltre non suggerisce più di disabilitare l'accelerazione hardware per un video del genere, cosa che peggiorerebbe solo la situazione. La conversione crea una copia che si può riprodurre su qualsiasi computer, usando la scheda grafica quando possibile, così M³ e l'adunanza procedono senza intoppi. L'avanzamento è visibile sull'elemento multimediale e nel popup di sincronizzazione multimediale, dove puoi anche annullarla. Un file che hai importato viene sostituito dalla sua copia convertita; un file della tua cartella condivisa resta com'è, e M³ riproduce una copia convertita conservata su questo computer.

## v26.11.2

### ✨ Nuove funzionalità

- ✨ **PIN delle impostazioni**: ora le impostazioni di un profilo si possono proteggere con un PIN, così niente viene modificato per errore. Puoi impostarne uno in Impostazioni > Avanzate. Serve anche per eliminare il profilo. Se viene dimenticato, chi è autorizzato a modificare le impostazioni può rimuoverlo seguendo i passaggi della Guida utente.

## v26.11.0

### ✨ Nuove funzionalità

- ✨ **Timer Remote**: La pagina del timer per il tablet al lectern ha un layout di messa a fuoco opzionale, attivato in Impostazioni. Mostra il tempo in un grande anello di avanzamento che diventa giallo nell'ultimo minuto, poi rosso con la quantità di straordinari (+02:18), ed elenca i partecipanti Zoom la cui mano è alzata accanto ad esso, nell'ordine li alzarono: i primi quattro per nome, con un conto del resto. Ogni nuova mano lampeggia "la mano alzata" per tre secondi, e gli aggiornamenti della lista come mani su e giù. Il display attuale rimane il predefinito.
- ✨ **Zoom Meeting Manager (beta, Windows)**: ora le mani alzate possono essere segnalate senza alcun controllo sui partecipanti. Con l'opzione "Avvisami solo delle mani alzate" attiva (sotto l'assistente per le mani alzate, nelle Impostazioni), M³ rileva comunque chi alza la mano, nella notifica e sul display del timer per il presidente, ma non mostra i pulsanti per riattivare l'audio di un partecipante o abbassargli la mano: queste azioni restano all'operatore audio/video, direttamente in Zoom. Utile quando Zoom non mostra i controlli dei partecipanti di cui M³ ha bisogno, o quando l'operatore preferisce mantenere il controllo.

## v26.10.2

### ✨ Nuove funzionalità

- ✨ **Suggerimenti sulle funzioni**: di tanto in tanto M³ suggerisce una funzione che un profilo non usa ancora, in una breve finestra "Lo sapevi?" che spiega a cosa serve. Mostra al massimo un suggerimento ogni volta che si apre un profilo, mai nei 15 minuti prima di un'adunanza né durante l'adunanza, e ricorda ogni risposta: "Ricordamelo più tardi" sposta il suggerimento in fondo alla coda, "No, grazie" lo nasconde definitivamente e "Non suggerire più funzioni" li disattiva tutti per quel profilo. Conta anche un "No" dato nella procedura guidata di configurazione, e le risposte possono essere ripristinate nelle Impostazioni, alla voce Avanzate.
- ✨ **Zoom Meeting Manager (beta, Windows)**: ora M³ può disporre la propria finestra e la finestra dell'adunanza Zoom sui tuoi schermi. Due nuovi passaggi nell'assistente di configurazione di Zoom chiedono dove deve andare l'adunanza Zoom. Su una mappa dei tuoi schermi scegli lo schermo di Zoom (mai quello occupato dalla finestra multimediale) e se Zoom lo ha tutto per sé o lo condivide con M³. Poi, su un disegno di quello schermo con la sua forma reale, trascini un divisore per dividerlo tra le due finestre; si aggancia alle proporzioni più comuni. Appena l'adunanza si apre, M³ apre l'elenco dei partecipanti di Zoom se gliel'hai chiesto, poi mette al loro posto entrambe le finestre e da quel momento tiene Zoom lì: quando Zoom sposta o ridimensiona la sua finestra da solo (dopo una condivisione dello schermo, o quando il suo elenco dei partecipanti si apre o si chiude), M³ lo rimette al suo posto, mentre una finestra che sposti tu stesso resta dove l'hai messa fino alla prossima adunanza. Ogni volta che M³ sposta Zoom di sua iniziativa, una notifica lo segnala e ti permette di fermarlo subito, finché M³ non viene riavviato o per sempre. Mentre Zoom condivide la finestra multimediale, cosa che nasconde la finestra dell'adunanza Zoom, M³ apre al suo posto l'elenco dei partecipanti di Zoom, così continui a vedere chi alza la mano per commentare. Con l'opzione "Meeting window view" di Zoom impostata su "Dual window" ("Use dual monitors" nelle versioni precedenti di Zoom), la seconda finestra di Zoom va a schermo intero dietro la finestra multimediale, quindi basta nascondere la finestra multimediale per vederla. M³ può anche affiancare le due finestre con la funzione di affiancamento di Windows stesso, così trascinando il bordo tra le due si ridimensionano entrambe. Un pulsante "Disponi finestre" nel popup di Zoom rimette tutto al suo posto in qualsiasi momento, e la disposizione si può cambiare in seguito nelle Impostazioni, sotto Zoom Meeting Manager. Viene salvata per ogni computer, perché dipende dai suoi schermi.

## v26.10.1

### ✨ Nuove funzionalità

- ✨ **Zoom Meeting Manager (beta, Windows)**: una nuova integrazione che gestisce Zoom al posto tuo per ogni adunanza. Può avviare l'adunanza Zoom della tua congregazione quando la musica di sottofondo parte prima dell'adunanza. Quando la musica si ferma poco prima dell'inizio dell'adunanza, si collega all'audio del computer, riattiva il microfono, accende il video dell'host e disattiva l'audio a tutti senza consentire loro di riattivarlo. Quando la musica viene riprodotta prima o dopo un'adunanza, fa il contrario: si disconnette dall'audio del computer, spegne il video dell'host e consente a tutti di riattivare l'audio (invitandoli a farlo). Può anche condividere la finestra multimediale in Zoom automaticamente durante la visualizzazione dei media, assicurandosi che la finestra multimediale sia ciò che viene condiviso e mai nient'altro sullo schermo. Un nuovo pulsante Zoom nell'isola di azione mostra se è stata trovata una finestra dell'adunanza Zoom e consente di eseguire manualmente questi passaggi. Un assistente di configurazione, proposto quando attivi l'opzione (la configurazione guidata iniziale ora lo propone su Windows al posto della condivisione dello schermo tramite scorciatoia da tastiera) e disponibile in qualsiasi momento dal pulsante Zoom o dalle Impostazioni, controlla Zoom, impara i nomi dei pulsanti del microfono e della videocamera nella tua lingua e prova ogni passaggio insieme a te. All'avvio, M³ controlla anche che tutto ciò che automatizza in Zoom funzioni, aprendo se necessario l'adunanza nei giorni di adunanza, nell'ora e un quarto che precede l'inizio (limitandosi a guardare, senza premere nulla, se altri sono già nell'adunanza); se qualcosa non funziona, te lo segnala e sospende le sue automazioni di Zoom finché non viene riavviato o un nuovo controllo non ha esito positivo, così nulla va storto durante l'adunanza. Questo controllo è attivo per impostazione predefinita e può essere disattivato nelle Impostazioni. Man mano che ciascuno di questi passaggi va a buon fine, i promemoria corrispondenti nelle liste di controllo prima e dopo l'adunanza delle azioni rapide vengono spuntati per te, contrassegnati come eseguiti automaticamente in Zoom. Poiché non può essere usato insieme alla condivisione dello schermo tramite scorciatoia da tastiera, le Impostazioni lo segnalano sotto quella delle due opzioni che non è disponibile, indicando quale disattivare. Funziona con Zoom in qualsiasi lingua e non richiede di installare nient'altro oltre a Zoom.

- ✨ **Timer dell'adunanza**: ora è possibile aggiungere parti personalizzate anche nei giorni di adunanza, per gli aggiornamenti del Corpo Direttivo, programmi speciali e qualsiasi altra cosa che non faccia parte del programma regolare. Ognuna è cronometrata come qualsiasi altra parte, e il nome e la durata possono essere modificati dal popup del timer o dall'elenco delle parti.

- ✨ **Timer dell'adunanza**: accesso più rapido al timer. Passando il mouse sul pulsante del timer nell'isola di azione ora viene mostrata la parte cronometrata con i pulsanti Inizia, Pausa, Ferma e Prossima parte, senza aprire il popup (un'impostazione, attiva per impostazione predefinita). Una nuova impostazione consente inoltre di mantenere l'intero elenco delle parti e i comandi del timer in un pannello agganciato sul lato destro della finestra principale, sempre visibile.

- ✨ **Timer dell'adunanza**: una nuova visualizzazione del conto alla rovescia, "Orologio analogico con arco temporale", mostra il tempo rimasto per una parte come uno spicchio sul quadrante di un orologio analogico, dalla lancetta dei minuti alla fine prevista, così con un solo sguardo vedi sia l'ora sia il tempo rimasto. Il tempo superato viene mostrato come uno spicchio rosso. Funziona anche per il conto alla rovescia prima dell'adunanza e in modalità conto in avanti.

- ✨ **Timer dell'adunanza**: il conto alla rovescia prima dell'adunanza ora è etichettato "L'adunanza inizia tra" e il display del timer mostra il nome della parte cronometrata, così "4:59" non può più essere scambiato per l'ora del giorno.

- ✨ **Timer dell'adunanza**: i tempi registrati di ciascun giorno possono essere cancellati in un'unica operazione, previa conferma, dal popup del timer o dal pannello agganciato.

- ✨ **Zoom Meeting Manager (beta, Windows)**: un nuovo assistente per le mani alzate. Durante un'adunanza, M³ controlla l'elenco dei partecipanti di Zoom per individuare le mani alzate. Quando qualcuno alza la mano, una notifica in M³ consente all'operatore di riattivare l'audio di quel partecipante con un clic e, quando ha finito di parlare, di disattivargli di nuovo l'audio e abbassargli la mano con un altro clic; il pulsante Zoom nell'isola di azione elenca le mani alzate con gli stessi pulsanti. Ogni azione viene eseguita sulla riga di quel partecipante in Zoom, in base al suo nome esatto, e M³ non interviene su nessuno quando due partecipanti hanno lo stesso nome. Se il timer dell'adunanza è attivo, sul display del timer per il presidente compare anche una grande mano con il nome del partecipante, che può essere attivata manualmente dai popup del timer o di Zoom. M³ impara come Zoom indica le mani alzate nella tua lingua tramite un solo pulsante (che alza e abbassa la tua mano), proposto anche nell'assistente di configurazione.

- ✨ **Timer dell'adunanza**: un nuovo timer remoto, opzionale. Quando è attivato, M³ rende disponibile una copia di sola lettura del display del timer come pagina web sulla rete locale, così un tablet o un telefono sul leggio può mostrare all'oratore il tempo rimanente senza che compaia sullo schermo della congregazione o nella condivisione Zoom. La pagina segue il timer in tempo reale (parti, conto alla rovescia prima dell'adunanza, orologio, colori del tempo superato, avviso della mano) e tutti i comandi restano in M³. Gli indirizzi da aprire sono mostrati nel popup del timer, con un pulsante per copiarli.

- ✨ **Configurazione guidata**: la configurazione guidata ora chiede se conservi i file per le adunanze in un'app di archiviazione cloud come Dropbox, OneDrive, iCloud Drive o Google Drive. In tal caso, ti aiuta a scegliere lì una cartella condivisa e mostra come funziona: M³ crea una cartella per ogni adunanza in programma, con il nome della data dell'adunanza, e i file inseriti vengono aggiunti automaticamente a quell'adunanza, su ogni computer che usa la cartella.

## v26.9.0

### ✨ Nuove funzionalità

- ✨ **Azioni rapide prima/dopo l'adunanza**: un nuovo pannello con pulsanti grandi aiuta nei momenti che precedono e seguono immediatamente ogni adunanza: conto alla rovescia in tempo reale, avvio/arresto della musica di sottofondo con un tocco, avvio/arresto della registrazione e una lista di controllo per congregazione, suddivisa in categorie e modificabile dalle Impostazioni. Il pannello prima dell'adunanza si chiude automaticamente quando l'adunanza inizia e la lista di controllo è completata (o dopo un breve periodo di tolleranza), e può sempre essere chiuso manualmente.

## v26.8.0

### ✨ Nuove funzionalità

- ✨ **Nuovo design dell'intera app**: un ampio rinnovamento grafico e dell'interazione che riguarda le finestre di dialogo, l'elenco e l'intestazione dei media, le Impostazioni e la configurazione guidata. La configurazione guidata ora presenta una domanda per schermata, con una barra di avanzamento. Tutte le richieste sono state sostituite da una finestra di dialogo uniforme con lo stile dell'app, e la selezione dell'intervallo di pagine dei PDF (per le importazioni da pubblicazioni e tramite trascinamento) ora usa un selettore a griglia di miniature invece di un campo di testo libero. Aggiunto un nuovo tour della Guida rapida al termine della configurazione guidata. Include anche uno stile rinnovato per schede e intestazioni, con ombre adatte alla modalità scura, e diverse correzioni del contrasto in modalità scura (etichette dei campi attivi, percentuali di avanzamento dei download).
- ✨ **Pagina Impostazioni**: riorganizzata in un layout a due pannelli, con una nuova sezione globale Preferenze in cui sono stati spostati gli interruttori degli aggiornamenti automatici e beta, prima presenti nella finestra Informazioni (che ora è puramente informativa).
- ✨ **Pulsante Aggiungi altri media**: aggiunta un'impostazione per scegliere esattamente in quali sezioni dell'adunanza mostrare il pulsante di scelta rapida "aggiungi altri media", insieme a un'impostazione per una modalità compatta (solo icona).
- ✨ **Elenco dei media**: durante l'aggiunta, gli elementi ora mostrano dei segnaposto di caricamento invece di apparire vuoti, i gruppi di media indicano nel badge il numero di elementi nascosti (es. "9 elementi (2 nascosti)"), gli elementi all'interno di un gruppo possono essere riordinati trascinandoli e, con finestre molto strette, gli elementi si riducono a chip compatti con descrizione comando invece di affollare la riga.

## v26.7.7

### ✨ Nuove funzionalità

- ✨ **Qualità dell'anteprima dei media**: l'anteprima dei media ora disegna i fotogrammi video tramite canvas con un ridimensionamento di alta qualità, eliminando le anteprime seghettate o sfocate (soprattutto con contenuti ricchi di testo, come i cantici). L'anteprima si disattiva anche automaticamente se deve correggere ripetutamente lo sfasamento della riproduzione di uno stesso video, e puoi riattivarla con un clic.

## v26.7.6

### ✨ Nuove funzionalità

- ✨ **Esclusione dei video dello Studio biblico di congregazione**: aggiunta un'impostazione per escludere i video dello Studio biblico di congregazione provenienti da pubblicazioni specifiche (per impostazione predefinita il libro **Cammina coraggiosamente con Dio**), con un selettore di pubblicazioni in cui è possibile cercare.
- ✨ **Numeri di pagina dei documenti**: gli elenchi dei media delle pubblicazioni e dell'importazione JWPUB ora mostrano dopo il titolo il numero di pagina di ogni documento (o i numeri, se le pagine sono più di una). Questo può aiutarti a trovare rapidamente un media specifico quando conosci il numero della pagina in cui si trova.

## v26.7.4

### ✨ Nuove funzionalità

- ✨ **Recupero dei media mancanti**: gli elementi multimediali il cui file locale è andato perso (ad es. eliminato dalla cancellazione automatica della cache, o rimosso manualmente) mostrano ora un pulsante di riproduzione disabilitato, una didascalia "mancante" che indica il file da cercare e una nuova azione "Individua file" per ricollegare l'elemento a un file sul disco.
- ✨ **Avviso di compatibilità**: aggiunto un banner ignorabile che avvisa gli utenti con combinazioni di sistema operativo/architettura presto non più supportate (macOS 12 Monterey e Windows a 32 bit) di aggiornare prima che i futuri aggiornamenti dell'app richiedano un sistema più recente.

## v26.7.0

### ✨ Nuove funzionalità

- ✨ **Riproduzione audio collegata**: aggiunto il supporto per riprodurre l'audio di un file insieme al video di un altro file. Può essere utile per riprodurre presentazioni video con musica di accompagnamento.
- ✨ **Layout dei media monitorati**: aggiunta la persistenza degli elementi multimediali monitorati e dell'ordine delle sezioni tra le cartelle monitorate. Questo garantisce che l'elenco dei media venga mostrato allo stesso modo anche quando la cartella monitorata è sincronizzata tra più dispositivi.

## v26.6.1

### ✨ Nuove funzionalità

- ✨ **Anteprima dei media**: aggiunto un overlay di anteprima dei media dal vivo che può essere attivato o disattivato dalle impostazioni o dal popup di visualizzazione.
- ✨ **Cerca media**: aggiunta una casella di ricerca rapida nell'elenco dei media che consente di trovare rapidamente i media per titolo. Per usarla, basta usare la scorciatoia da tastiera standard per la ricerca (Ctrl+F o Cmd+F).
- ✨ **Filtra le impostazioni**: aggiunta una casella di filtro alla pagina delle impostazioni che consente di trovare le impostazioni per parola chiave o categoria. Per usarla, basta fare clic sul pulsante Cerca nell'angolo in alto a destra della pagina delle impostazioni, oppure usare la scorciatoia da tastiera standard per la ricerca (Ctrl+F o Cmd+F).
- ✨ **Avviso di sovrapposizione della musica di sottofondo**: aggiunta una notifica di avviso quando si avvia un media mentre è in riproduzione la musica di sottofondo. Gli utenti possono scegliere di fermare la musica di sottofondo dalla notifica.

## v26.6.0

### ✨ Nuove funzionalità

- ✨ **Timer**: aggiunte modalità di visualizzazione analogica e lo stato del resoconto dei tempi.
- ✨ **Profili**: aggiunte l'importazione e l'esportazione delle impostazioni del profilo nelle impostazioni avanzate e nella configurazione guidata.
- ✨ **Finestra multimediale**: aggiunto il supporto per nascondere automaticamente la finestra multimediale dopo la riproduzione quando era inizialmente nascosta. Questo è pratico quando, ad esempio, un oratore in collegamento vuole mostrare delle immagini.

## v26.5.0

### ✨ Nuove funzionalità

- ✨ **Importazione PDF**: aggiunto un nuovo flusso di importazione PDF alla finestra Media delle pubblicazioni, che consente di importare automaticamente la versione PDF di una pubblicazione come singole immagini quando desiderato.

## v26.4.8

### ✨ Nuove funzionalità

- ✨ **JW Stream**: aggiunto JW Stream all'elenco dei siti web di cui è possibile eseguire il mirroring.

## v26.4.0

### ✨ Nuove funzionalità

- ✨ **Timer dell'adunanza**: è stata aggiunta una nuova funzione di timer per l'adunanza. È facoltativo e può essere abilitato nelle impostazioni avanzate, se lo si desidera. Il timer consente all'operatore multimediale di tenere traccia del tempo impiegato per le parti dell'adunanza, oppure di mostrare il tempo trascorso sulla parte in corso su uno schermo dedicato visibile solo all'oratore.

## v26.3.0

### ✨ Nuove funzionalità

- ✨ **Media della Commemorazione**: il recupero automatico dei media della Commemorazione non è più in beta! L'app scaricherà automaticamente il video di benvenuto e l'immagine da mostrare durante la Commemorazione, quando disponibili nella lingua configurata.
- ✨ **Velocità di riproduzione**: aggiunto il controllo della velocità di riproduzione con indicatore visivo e ripristino manuale. Questa funzione è visibile solo se abilitata nelle impostazioni avanzate.
- ✨ **Cantici in pinyin**: aggiunta un'opzione per sostituire i cantici con la versione in pinyin per le adunanze tenute in cinese.

## v26.2.0

### ✨ Nuove funzionalità

- ✨ **Controllo dello spazio su disco**: aggiunta una funzione che monitora lo spazio su disco e avvisa quando sta per esaurirsi.

## v26.1.5

### ✨ Nuove funzionalità

- ✨ **Media della Commemorazione**: recupera automaticamente il banner e il video introduttivo della Commemorazione nelle lingue supportate quando viene selezionata la data della Commemorazione.

## v26.1.0

### ✨ Nuove funzionalità

- ✨ **Sincronizzazione automatica del programma delle adunanze**: aggiunta la possibilità di sincronizzare automaticamente date e orari delle adunanze con il sito ufficiale. Questa funzione è abilitata per impostazione predefinita e può essere attivata manualmente o disabilitata nelle impostazioni avanzate.
- ✨ **Modifiche future del programma**: l'app include ora le modifiche future del programma quando si crea una congregazione usando la ricerca sul sito web, se disponibili.
- ✨ **Cache condivisa per le installazioni a livello di macchina**: le installazioni a livello di macchina condividono ora una cartella dati comune per impostazione predefinita, ottimizzando l'uso dello spazio di archiviazione e della banda tra più utenti sullo stesso computer.

## v25.12.2

### ✨ Nuove funzionalità

- ✨ **Pulsanti zoom/panoramica**: aggiunta la possibilità di tenere premuti i pulsanti di zoom e panoramica per una regolazione continua.

## v25.12.0

### ✨ Nuove funzionalità

- ✨ **Menu contestuale multi-selezione**: aggiunto il supporto per le azioni del menu tasto destro quando sono selezionati più elementi multimediali.
- ✨ **Scorciatoie da tastiera**: aggiunte `Ctrl/Cmd+A` per selezionare tutti i media, `H` per nascondere i media selezionati e `Shift+Up/Down` per la navigazione della selezione da tastiera.
- ✨ **Impostazioni dei video dello Studio Torre di Guardia**: aggiunta un'impostazione per escludere i video extra dello Studio Torre di Guardia.
- ✨ **Sezioni comprimibili**: aggiunta la possibilità di comprimere le sezioni nei giorni senza adunanza per una vista più pulita.
- ✨ **Sito web JW Events**: aggiunta la possibilità di presentare il sito web JW Events oltre al sito ufficiale principale.
- ✨ **Personalizzazione dell'importazione delle playlist**: aggiunta la possibilità di personalizzare il prefisso che viene aggiunto agli elementi multimediali quando si importano le playlist di JW.
- ✨ **Navigazione del mirroring del sito web**: aggiunto un interruttore per passare automaticamente all'elenco dei media dopo che il mirroring del sito web è stato interrotto.
- ✨ **Controlli di registrazione OBS**: aggiunta la possibilità di controllare le registrazioni di OBS.
- ✨ **Anteprima del testo dell'anno**: aggiunta la possibilità di vedere l'anteprima del testo dell'anno successivo a partire da dicembre di ogni anno.
- ✨ **Notifiche di aggiornamento**: aggiunte notifiche di avviso se si esegue una versione beta o se gli aggiornamenti sono disabilitati, e migliorata la visualizzazione dell'avanzamento del download degli aggiornamenti.
- ✨ **Impostazioni dell'accelerazione hardware**: aggiunta un'opzione per disabilitare permanentemente l'accelerazione hardware se necessario.

## v25.11.0

### ✨ Nuove funzionalità

- ✨ **Selezione dei media JWPUB**: aggiunto un modo per selezionare singoli media dai file JWPUB.
- ✨ **Focus automatico della finestra multimediale**: aggiunta un'impostazione facoltativa per mettere automaticamente a fuoco la finestra multimediale dopo la condivisione dello schermo su Zoom.
- ✨ **Overlay del cursore per la visualizzazione su TV**: migliorato l'overlay del cursore nella finestra del sito web per una migliore visibilità del puntatore del mouse sugli schermi TV.
- ✨ **Registrazione dell'adunanza**: aggiunta una nuova funzione di registrazione dell'adunanza, per controllare un'app di registrazione esterna.
- ✨ **Ricerca sul sito**: aggiunta la possibilità di cercare media o pubblicazioni sul sito usando la ricerca intelligente.
- ✨ **Importazione manuale semplice delle pubblicazioni**: aggiunta la funzione per importare facilmente pubblicazioni da JW.org, come riviste, libri, programmi e inviti.
- ✨ **Miglioramenti per la lingua dei segni**: aggiunta una conferma prima di riprodurre interi file per le lingue dei segni e il supporto per selezionare più clip, ad esempio quando più paragrafi devono essere letti consecutivamente.
- ✨ **Navigazione delle clip**: aggiunta la visualizzazione della durata agli elementi dell'elenco delle clip e migliorata la navigazione delle clip.
- 🛠️ **Finestra multimediale**: garantito che la finestra multimediale diventi visibile quando inizia la riproduzione, anche se era nascosta prima.

## v25.10.1

### ✨ Nuove funzionalità

- ✨ **Configurazione guidata – Passaggio Zoom**: aggiunto un passaggio di integrazione con Zoom alla configurazione guidata per una configurazione iniziale più semplice.
- ✨ **Miglioramenti al selettore di schermi**: mostra una rappresentazione visiva accurata di tutti gli schermi, oltre alla dimensione e posizione attuali della finestra principale, nel popup di visualizzazione. Questo rende più facile scegliere lo schermo corretto su cui mostrare la finestra multimediale.
- ✨ **Preferenza della finestra multimediale**: l'app ricorderà ora lo schermo preferito su cui mostrare la finestra multimediale, se specificato dall'utente.

## v25.10.0

### ✨ Nuove funzionalità

- ✨ **Avvia la riproduzione in pausa**: aggiunta una nuova impostazione per consentire alla riproduzione di iniziare in pausa, utile agli operatori audio/video per preparare la loro configurazione (come avviare la condivisione su Zoom) prima che il media inizi a essere riprodotto nella finestra multimediale.
- ✨ **Notifiche di aggiornamento**: gli utenti verranno ora avvisati degli aggiornamenti tramite un banner nell'app, che permetterà anche di installare gli aggiornamenti immediatamente, invece di aspettare il successivo riavvio dell'app.
- ✨ **Eventi personalizzati**: aggiunti hook di eventi facoltativi che possono attivare scorciatoie da tastiera quando vengono rilevati determinati eventi. Può essere utile agli operatori audio/video per eseguire automaticamente azioni al di fuori dell'app. Ad esempio, le luci smart potrebbero essere accese e spente prima e dopo la riproduzione dei media negli auditorium in cui si usano proiettori; oppure si può richiamare uno script dopo la riproduzione dell'ultimo cantico di un'adunanza per automatizzare varie azioni in un'adunanza Zoom.

## v25.9.1

### ✨ Nuove funzionalità

- ✨ **Finestra multimediale sempre in primo piano e comportamento a schermo intero**: corretto e migliorato il comportamento sempre-in-primo-piano della finestra multimediale, adattandolo dinamicamente in base allo stato a schermo intero.
- ✨ **Impostazione del formato di visualizzazione della data**: aggiunta un'impostazione utente per configurare un formato di visualizzazione della data.
- ✨ **Dissolvenza incrociata dei media**: implementate transizioni in dissolvenza incrociata per la visualizzazione dei media, al posto della più brusca transizione con dissolvenza al nero presente in precedenza.
- ✨ **Arresto automatico della musica**: ottimizzato l'arresto automatico della musica di sottofondo, che ora si comporta allo stesso modo sia che la musica sia stata avviata automaticamente sia che non lo sia
- ✨ **Click-through su finestre inattive in macOS**: abilitato il passaggio dei clic del mouse sulla finestra principale in macOS, il che dovrebbe rendere più facile controllare l'app anche quando non è in primo piano.

## v25.9.0

### ✨ Nuove funzionalità

- ✨ **Miglioramenti del popup di download**: aggiunti il pulsante di aggiornamento e il raggruppamento dei download per data nel popup di download.
- ✨ **Memoria dell'ordine dei media monitorati**: aggiunta la memoria dell'ordine delle sezioni per gli elementi multimediali monitorati.

## v25.8.3

### ✨ Nuove funzionalità

- ✨ **Transizioni in dissolvenza della finestra multimediale**: aggiunta una nuova impostazione avanzata per far comparire e scomparire in dissolvenza la finestra multimediale, offrendo transizioni visive più morbide.
- ✨ **Controllo della durata delle immagini e monitoraggio dell'avanzamento**: aggiunte le funzioni di controllo della durata delle immagini e di monitoraggio dell'avanzamento per le sezioni ripetute.

## v25.8.1

### ✨ Nuove funzionalità

- ✨ **Sezioni multimediali personalizzate**: sistema completo per creare, modificare e gestire sezioni multimediali personalizzate, con personalizzazione del colore e riordinamento tramite trascinamento.
- ✨ **Separatori dei media**: aggiunge separatori con titolo negli elenchi dei media per una migliore organizzazione, con opzioni di posizionamento in alto/in basso.
- ✨ **Modalità ripetizione sezione**: abilita la riproduzione continua all'interno di sezioni specifiche per loop dei media senza interruzioni.
- ✨ **Integrazione con Zoom**: avvio e arresto automatici della condivisione dello schermo coordinati con la riproduzione dei media.

## v25.7.0

### ✨ Nuove funzionalità

- Nessuna nuova funzionalità per questa versione!

## 25.6.0

### ✨ Nuove funzionalità

- ✨ **Impostazione per connessioni a consumo**: aggiunta una nuova impostazione per ridurre l'uso della banda di download sulle connessioni a consumo.
- ✨ **Gestione migliorata dei media in streaming**: supporto migliore per i media in streaming, con meno problemi legati alla latenza.

## 25.5.0

### ✨ Nuove funzionalità

- 🖼️ **Opzione di ritardo OBS per le immagini**: aggiunge un'impostazione di OBS Studio per ritardare i cambi di scena quando si mostrano le immagini, migliorando le transizioni.
- 🔊 **Supporto per il formato audio `.m4a`**: aggiunge la compatibilità con i file audio `.m4a` per ampliare i tipi di media supportati.

## 25.4.0

### ✨ Nuove funzionalità

- 🇵🇭 **Nuova lingua: tagalog**: aggiunto il supporto per il tagalog, ampliando le capacità multilingue dell'app.
- 🎞 **Supporto per il formato video `.m4v`**: ora supporta la riproduzione dei file `.m4v` per migliorare la compatibilità dei media.

## 25.3.1

### ✨ Nuove funzionalità

- 🌏 **Nuova lingua: coreano**: aggiunge il supporto per la lingua coreana, ampliando l'accessibilità per più utenti.

## 25.3.0

### ✨ Nuove funzionalità

- 🎵 **Riproduci la musica di sottofondo con i video**: consente alla musica di sottofondo di continuare a suonare mentre si guardano i video.
- 🎥 **Feed della videocamera per i media nella lingua dei segni**: aggiunge la possibilità di mostrare un feed della videocamera nella finestra multimediale specificamente per gli utenti della lingua dei segni.
- 📅 **Data e sfondo automatici della Commemorazione**: rileva e imposta automaticamente la data della Commemorazione e prepara l'immagine di sfondo della Commemorazione.
- 📜 **Mostra le note di rilascio nell'app**: mostra le note di rilascio direttamente nell'applicazione così gli utenti possono rivedere facilmente le modifiche dopo un aggiornamento.

## 25.2.1

### ✨ Nuove funzionalità

- 🔄 **Consenti tentativi di riconnessione a OBS**: introdotta la possibilità di forzare manualmente la riconnessione di OBS quando necessario.
- 🗑 **Pulizia automatica delle vecchie cartelle di esportazione per data**: rimuove automaticamente le cartelle di esportazione per data obsolete per mantenere organizzato lo spazio di archiviazione.

## 25.2.0

### ✨ Nuove funzionalità

- 🌍 **Usa la lingua di sistema per impostazione predefinita**: rileva e usa automaticamente le impostazioni locali del sistema per un'esperienza più personalizzata.
- 🏷 **Supporto dei tag per i media esportati**: aggiunge tag di metadati ai file multimediali esportati per una migliore organizzazione.
- 🔄 **Downgrade automatico da beta a stabile**: consente il downgrade automatico dalle versioni beta alle versioni stabili quando necessario.
- 🌐 **Estrai gli indici di lingua MEPS più recenti**: recupera gli indici di lingua MEPS più recenti direttamente dal sito ufficiale, garantendo un supporto linguistico aggiornato.

## 25.1.0

### ✨ Nuove funzionalità

- 📅 **Apri date precedenti**: consente di aprire le date precedenti della settimana corrente, utile quando il giorno dell'adunanza viene spostato più avanti nella settimana.
- 🛑 **Banner di errore per OBS Studio**: aggiunto un banner di errore quando OBS Studio non è connesso in un giorno di adunanza, così che gli utenti vengano avvisati.
- 📚 **Raggruppa i media per pubblicazione**: raggruppa i media della stessa pubblicazione di riferimento per una panoramica più pulita e ordinata.
- 🎵 **Avviso cantici duplicati**: mostra un avviso se dei cantici compaiono più di una volta nell'elenco dei media per le adunanze del fine settimana.
- 🔄 **Pianificazione dei programmi futuri**: consente di pianificare le future modifiche al programma delle adunanze, utile per i cambi di orario annuali o per la visita del sorvegliante di circoscrizione a una congregazione vicina.

## 24.11.0

### ✨ Nuove funzionalità

- 🖥️ **Presentazione del sito web su macOS**: La presentazione del sito web è ora supportata su macOS 🚀
- ⌨️ **Scorciatoie da tastiera per la riproduzione**: introdotte scorciatoie da tastiera per fermare, mettere in pausa e riprendere la riproduzione dei media 🚀
- 🌐 **Indirizzo personalizzato per il download dei media**: aggiunta la possibilità di impostare l'indirizzo web da cui scaricare i media 🚀
- 🎬 **Selettore istantaneo delle scene OBS**: aggiunto il selettore istantaneo delle scene di OBS Studio e rinnovata la funzione di selezione delle scene nelle impostazioni
- 📖 **Più lingue per la documentazione**: il sito web della documentazione ora supporta più lingue

## 24.10.10

### ✨ Nuove funzionalità

- ⌨️ **Scorciatoie per spostarsi tra i media**: aggiunte scorciatoie da tastiera per passare all'elemento multimediale successivo/precedente
- 🖱️ **Menu contestuale degli elementi multimediali**: aggiunto un menu, accessibile con il tasto destro del mouse, per nascondere e rinominare gli elementi multimediali
- ✂️ **Importazione di playlist JWL con tagli**: i tagli dei video ora vengono rispettati nelle playlist JWL importate

## 24.10.9

### ✨ Nuove funzionalità

- 🗑️ **Eliminazione dei media aggiuntivi di un giorno**: aggiunta un'opzione per eliminare tutti i file multimediali aggiuntivi del giorno attualmente selezionato
