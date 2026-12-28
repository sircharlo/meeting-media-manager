# Risolvere un problema {#fix-a-problem}

Trova qui sotto quello che vedi. Durante un'adunanza, inizia dal primo passaggio di ogni caso: è il più veloce.

## Mancano dei media {#media-missing}

1. Fai clic sul pulsante con una nuvola in basso nella finestra, poi su `app:refresh-all-meeting-media`.
2. Se hai il file, trascinalo sull'elenco, oppure scegli `app:locate-missing-media` nel menu dell'elemento.
3. Controlla la connessione a internet del computer.
4. Nelle impostazioni, controlla l'opzione [`app:lang`](/settings-guide#meeting-language) e i giorni delle adunanze. Se spesso i media non sono disponibili nella tua lingua, scegli una [`app:langFallback`](/settings-guide#fallback-language).

I media delle settimane successive potrebbero non essere ancora stati pubblicati. M³ li cerca di nuovo ogni volta che viene aperto.

**Se un elemento che ti aspettavi non è nell'elenco**, potrebbe essere nascosto: scegli `app:extra-media`, poi `app:show-hidden-media`. Durante la visita del sorvegliante di circoscrizione, alcuni elementi vengono tolti di proposito. I media del discorso pubblico [li devi aggiungere tu](/add-media#public-talk).

## Sulla TV non si vede niente, o si vede la cosa sbagliata {#tv}

1. Fai clic sul pulsante con uno schermo in basso nella finestra. Se vedi `app:show-media-display`, fai clic lì.
2. **I media si vedono sullo schermo sbagliato**: scegli l'altro nello stesso punto.
3. **Non puoi scegliere uno schermo**: il computer ne vede solo uno. Controlla il cavo e che la TV sia accesa, poi imposta il computer in modo da **estendere** il desktop. Su Windows, premi **Windows+P**.
4. **La TV mostra il desktop del computer**: la finestra multimediale è nascosta o non è a schermo intero. Scegli `app:full-screen`.
5. **La TV è nera o sfarfalla**: scegli un'altra modalità in [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), poi riavvia M³.
6. **È nera solo quando presenti il sito web, su un Mac**: [dai di nuovo il permesso a M³](/set-up#mac).

## Non c'è audio in sala {#hall-sound}

1. Controlla il volume del computer e del mixer.
2. Nelle impostazioni audio del computer, scegli l'uscita che va al mixer. Spesso cambia quando si collega una TV.
3. Riavvia M³ dopo aver cambiato l'uscita.

## Chi è su Zoom non vede i media {#zoom-picture}

- **Con Zoom Meeting Manager**: fai clic sul suo pulsante in basso nella finestra, poi su `app:zoom-check-test-again`. M³ ti dice che cosa non va.
- **Con la scorciatoia di condivisione**: interrompi la condivisione in Zoom, ferma il media in M³, poi riproducilo di nuovo. La scorciatoia deve essere la stessa in entrambi i programmi, e **Scorciatoia globale** deve essere attivata in Zoom. Su un Mac, [anche macOS deve permettere a M³ di premere i tasti](/zoom-obs#zoom-shortcut).
- **Con OBS Studio**: controlla che la videocamera di Zoom sia **OBS Virtual Camera** e che sia avviata in OBS Studio.

## Chi è su Zoom non sente i media {#zoom-sound}

1. Se è Zoom a condividere i media, interrompi la condivisione, avviala di nuovo e attiva **Condividi audio**.
2. Se è OBS Studio a mostrare i media, l'audio deve arrivare dal microfono di Zoom. [Ecco perché, e che cosa fare](/zoom-obs#sound).
3. Se si sente male o a pezzi, scegli **Audio originale per musicisti** nelle impostazioni di Zoom, in **Audio**.

## M³ non riesce a connettersi a OBS Studio {#obs}

1. Apri OBS Studio. Se M³ non si connette entro pochi secondi, fai clic sul pulsante di OBS Studio in basso nella finestra di M³: ci riprova.
2. In OBS Studio, apri **Strumenti**, poi **Impostazioni server WebSocket**. Il server deve essere attivato.
3. Confronta la porta e la password con quelle [nelle impostazioni di M³](/settings-guide#settings-guide-obs-integration).
4. Se le scene non cambiano, sceglile di nuovo nelle impostazioni di M³. Potrebbero essere state rinominate o eliminate.

## Un video o un file audio non parte {#wont-play}

Alcuni file dei telefoni sono in un formato che non tutti i computer riescono a riprodurre. Scegli `app:convert-media-to-play` nel menu dell'elemento.

Se il file è in una cartella cloud, potrebbe non essere ancora sul computer. In OneDrive, Dropbox, iCloud Drive o Google Drive, rendilo disponibile offline.

## M³ non si apre dopo un aggiornamento {#update}

Probabilmente l'aggiornamento si è fermato a metà, per esempio perché il computer è stato spento. Le tue impostazioni ci sono ancora.

1. [Scarica M³](/download) di nuovo.
2. Esegui il programma di installazione. Ripara M³ e conserva le tue impostazioni.

**Non disinstallare prima M³**: così si eliminano le sue impostazioni.

Se il computer non può andare su internet, di solito il programma di installazione è ancora lì. Su Windows, premi **Windows+R**, scrivi `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, poi avvia il programma di installazione nella cartella che si apre.

## Un antivirus blocca M³ {#antivirus}

A volte un antivirus rimuove i file che servono a M³ per controllare Zoom, o ne blocca l'aggiornamento. Consenti M³ nell'antivirus, poi installalo di nuovo sopra la versione che hai.

## M³ è lento {#slow}

1. Chiudi i programmi che non ti servono, soprattutto il browser.
2. Lascia finire i download prima dell'adunanza: apri M³ con più anticipo.
3. Scegli un valore più basso per [`app:maxRes`](/settings-guide#maximum-resolution).
4. Controlla che il disco non sia pieno. Nelle impostazioni, `app:remove-unused-cache` libera un po' di spazio.
5. Disattiva l'opzione [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Hai dimenticato il PIN delle impostazioni {#pin}

Dovrebbe farlo solo chi è autorizzato a cambiare le impostazioni di M³.

1. Inserisci tre volte un PIN sbagliato, poi scegli `app:settings-pin-forgot`. M³ mostra una cartella di questo computer. Lascia aperta quella finestra.
2. Vai in quella cartella e apri il file `M3 settings PIN reset code.txt`.
3. Scrivi in M³ il codice che contiene.

M³ rimuove il PIN ed elimina il file. Puoi impostare un nuovo PIN nella sezione `app:advanced`.

## Altro {#report}

1. Fai clic sul logo di M³ in alto a sinistra, poi su `app:debug-package`. Il pacchetto dice agli sviluppatori che cosa stava facendo M³, senza niente che identifichi te o la tua congregazione. Puoi guardarlo prima di inviarlo. M³ ti dà poi un breve codice.
2. Fai clic su `app:debug-package-report-on-github`. Descrivi che cosa è successo e che cosa ti aspettavi.

Puoi anche [leggere che cosa hanno chiesto altri](https://github.com/sircharlo/meeting-media-manager/discussions).
