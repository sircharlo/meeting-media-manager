# Zoom e OBS Studio {#zoom-obs}

M³ può mostrare i media a chi assiste su Zoom nello stesso momento in cui li mostra sulla TV. Il modo dipende da quello che usa la tua sala.

## Quale ti serve? {#which}

- **Solo Zoom, su Windows**: usa [Zoom Meeting Manager](#zoom-manager). Condivide l'immagine e l'audio, e si occupa di Zoom prima e dopo l'adunanza.
- **Solo Zoom, su Mac**: usa [Zoom Meeting Manager](#zoom-manager) per condividere i media e occuparti di Zoom prima e dopo l'adunanza, oppure la [scorciatoia di condivisione](#zoom-shortcut).
- **Solo Zoom, su Linux**: usa la [scorciatoia di condivisione](#zoom-shortcut).
- **OBS Studio invia a Zoom il video della sala**: [collega M³ a OBS Studio](#obs). Cambia scena al posto tuo, ma non trasmette l'audio.
- **OBS Studio, ma su Zoom i video vanno a scatti o sono senza audio**: usa entrambi. [OBS Studio mostra le immagini e Zoom condivide i video](#both).

## Zoom Meeting Manager {#zoom-manager}

Su Windows e macOS, M³ può usare i pulsanti di Zoom al posto tuo: aprire l'adunanza, attivare il microfono e la videocamera, silenziare tutti quando l'adunanza inizia, permettere loro di riattivare l'audio in seguito, condividere i media e avvisarti delle mani alzate. Disporre le finestre è possibile solo su Windows. La prima volta che Zoom condivide l'audio su un Mac, potrebbe chiedere la password di amministratore del Mac per installare il suo dispositivo audio. È una funzione nuova e ancora in versione beta.

1. Apri l'adunanza della tua congregazione in Zoom, come host.
2. Nelle impostazioni, nella sezione `app:integrations`, attiva l'opzione [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Segui l'assistente. Prova tutto insieme a te, poi ti chiede che cosa deve fare M³.

Prima di ogni adunanza, M³ può controllare che tutto funzioni ancora. Se qualcosa non va, ti dice che cosa e lascia Zoom a te. Mentre M³ usa i pulsanti di Zoom, non toccare il mouse: ci vogliono solo pochi secondi.

Quando Zoom viene aggiornato o ne viene cambiata la lingua, M³ potrebbe chiederti di seguire di nuovo l'assistente.

## Condividere con una scorciatoia {#zoom-shortcut}

Su qualsiasi sistema, M³ può usare la scorciatoia di Zoom per avviare e interrompere la condivisione:

1. Nelle impostazioni di Zoom, in **Scorciatoie da tastiera**, trova quella che avvia e interrompe la condivisione dello schermo. Attiva **Scorciatoia globale** per quella scorciatoia.
2. Nelle impostazioni di M³, nella sezione `app:integrations`, attiva l'opzione [`app:zoomEnable`](/settings-guide#enable-zoom) e inserisci la stessa scorciatoia.
3. Riproduci un video. La prima volta, Zoom chiede che cosa condividere: scegli lo schermo o la finestra che mostra i media e attiva **Condividi audio**.

Su un Mac, anche macOS deve permettere a M³ di premere i tasti in altri programmi. Se in Zoom non succede nulla, apri **Impostazioni di sistema**, poi **Privacy e sicurezza**:

- **macOS 27.3 e successivi**: apri **System & App Protection Override**, fai clic su **+**, aggiungi Meeting Media Manager, fai clic su **Choose Apps** e scegli Zoom.
- **Da macOS 27.0 a 27.2**: apri **Device Control and Data Access** e attiva Meeting Media Manager.
- **macOS 26 e precedenti**: apri **Accessibilità** e attiva Meeting Media Manager.

Poi esci da M³ e aprilo di nuovo.

Durante l'adunanza, lascia che sia M³ a interrompere la condivisione. Se la interrompi tu in Zoom, M³ non lo sa, e l'elemento successivo fa il contrario di quello che ti aspetti.

## OBS Studio {#obs}

1. In OBS Studio, apri **Strumenti**, poi **Impostazioni server WebSocket**. Attiva il server e copiane la porta e la password. Non c'è niente da installare: fa parte di OBS Studio dalla versione 28.
2. In OBS Studio servono almeno due scene: una che mostra il palco e una che cattura la finestra multimediale di M³.
3. Nelle impostazioni di M³, nella sezione `app:integrations`, attiva l'opzione [`app:obsEnable`](/settings-guide#enable-obs). Inserisci la porta e la password.
4. Scegli le scene. M³ passa alla scena multimediale quando viene riprodotto qualcosa, poi torna al palco.

Per mostrare un'immagine prima in sala, e su Zoom solo quando lo decidi tu, attiva l'opzione [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## L'audio dei video {#sound}

- **Quando è Zoom a condividere i media**, condivide anche l'audio, purché **Condividi audio** sia attivato nella finestra di condivisione di Zoom.
- **Quando è OBS Studio a mostrare i media**, Zoom riceve un'immagine senza audio, come da qualsiasi videocamera. L'audio deve arrivare dal microfono di Zoom: di solito ce lo manda il mixer della sala.

Se chi è su Zoom sente male la musica, a pezzi, è perché Zoom la tratta come rumore. Nelle impostazioni di Zoom, in **Audio**, scegli **Audio originale per musicisti**. Zoom ricorda questa scelta.

Se la sente due volte o con l'eco, attiva l'opzione [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), oppure silenzia il microfono della sala in Zoom durante i video.

## Tutti e due insieme {#both}

Con M³ collegato a OBS Studio e configurato per condividere in Zoom, attiva l'opzione [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Così OBS Studio mostra le immagini e Zoom condivide i video con il loro audio.

## Quando qualcuno su Zoom ha una parte {#remote-part}

La finestra di Zoom aspetta sulla TV, dietro la finestra multimediale. Basta nascondere la finestra multimediale per vederla.

1. Prima dell'adunanza, M³ chiede se qualcuno presenterà una parte da Zoom. Rispondi di sì e scegli le parti.
2. M³ puts Zoom's window full screen on the TV.
3. When the part starts, click `app:zoom-on-tv-show` beside its title in the media list. For the public talk or the Watchtower Study, the button is beside the section's title. The TV shows Zoom, and an orange bar at the bottom of M³'s window says so.
4. When it's over, click `app:show-media-display`, beside the title or in the bar.

If you play a picture or video of the part, the TV shows it, then goes back to Zoom. If you play a song, or media of another part, the part from Zoom is over.

[Provalo nel tuo browser](/zoom-display-setup-demo) per vedere come funziona.

Every part has this button once Zoom is set up in M³, even without media, so you can also use it for a part you didn't choose. To choose the parts for any day, choose `app:extra-media`, then `app:zoom-parts`.

If a speaker turns out to be on Zoom at the last minute and Zoom's window isn't on the TV yet, choose `app:extra-media`, then `app:zoom-display-setup-run-again`.

Funziona meglio con due finestre di Zoom. Nelle impostazioni di Zoom, imposta **Meeting window view** su **Dual window**.

## Mani alzate {#raised-hands}

Con Zoom Meeting Manager, M³ può dirti chi alza la mano, permetterti di attivargli il microfono con un clic, poi silenziarlo e abbassargli la mano. Attiva l'opzione [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). I nomi possono comparire anche sul [timer e sul tablet](/timer) sul palco.
