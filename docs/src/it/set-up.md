# Configurare M³ nella tua sala {#set-up}

Ci vogliono circa dieci minuti. Tieni a portata di mano il nome della tua congregazione e collega prima la TV o il proiettore.

## Installare M³ {#install}

[Scarica M³](/download) sul computer che mostra i media, poi aprilo. Se più persone usano quel computer con il proprio account, installa M³ per tutti gli utenti.

## Rispondere alle sue domande {#first-questions}

La prima volta che si apre, M³ fa alcune domande. Puoi cambiare ogni risposta più tardi nelle [impostazioni](/settings-guide).

1. **Lingua di M³**: la lingua dei suoi pulsanti e dei suoi menu. Può essere diversa dalla lingua dei media.
2. **Tipo di profilo**: scegli `app:regular` per una congregazione. `app:other` è per un'assemblea o una scuola, dove aggiungi tu tutti i media.
3. **La tua congregazione**: fai clic su `app:congregation-lookup` e scrivi il nome e la città. M³ inserisce poi la lingua, i giorni e gli orari delle adunanze. Se non la trova, scrivili tu.
4. **Lingua dei media**: la lingua dei video, dei cantici e delle immagini.
5. **Giorni e orari delle adunanze**: controllali, perché M³ si basa su questi per preparare i media, la musica e il conto alla rovescia.
6. **Video del libro dei cantici**: se li scarichi tutti in anticipo, i media di ogni settimana sono pronti prima. Serve qualche gigabyte in più sul disco.
7. **Cartella condivisa**: rispondi di sì se la tua congregazione tiene i file per le adunanze in Dropbox, OneDrive, iCloud Drive o Google Drive. [Ecco come funziona](/add-media#shared-folder).
8. **Zoom e OBS Studio**: rispondi di sì a quello che usa la tua sala, oppure configuralo più tardi. [Quale ti serve?](/zoom-obs)

M³ scarica poi i media delle prossime adunanze.

## Mostrare i media sulla TV {#tv}

1. Nelle impostazioni dello schermo del computer, imposta la TV o il proiettore in modo da **estendere** il desktop, non da duplicarlo.
2. In M³, fai clic sul pulsante con uno schermo in basso nella finestra.
3. In `app:window-type`, scegli `app:full-screen`. Se gli schermi sono più di due, scegli anche quello per i media.

<AppPicture name="media-display" />

Ora la TV mostra la scrittura dell'anno. È quello che tutti vedono tra un elemento e l'altro.

Se quel pulsante non c'è, attiva l'opzione [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Aggiungere le date che M³ non può conoscere {#dates}

Nelle impostazioni, nella sezione `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): quella settimana M³ sposta l'adunanza infrasettimanale al martedì e toglie lo Studio biblico di congregazione e i cantici finali.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ prepara l'immagine da mostrare durante la Commemorazione.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): i nuovi giorni o orari delle adunanze, a partire da quella data. Per una sola settimana, attiva anche l'opzione `app:meetingScheduleChangeOnce`.

## Fare una prova prima dell'adunanza {#try-it}

1. Apri il giorno della prossima adunanza. I suoi media dovrebbero esserci, senza avvisi.
2. Riproduci un video e controlla che si veda sulla TV e che si senta in sala.
3. Mostra un'immagine, poi interrompila. Dovrebbe tornare la scrittura dell'anno.
4. Se usi Zoom, controlla con qualcuno a casa che veda e senta il video.

## Più di una congregazione o di un computer {#more}

- **Più congregazioni o gruppi**: fai clic su `app:titles.profileSelection` in basso a sinistra. Ciascuno ha il proprio profilo, con le proprie adunanze e impostazioni.
- **Un altro computer**: nelle impostazioni, nella sezione `app:advanced`, scegli `app:export-profile-settings`. Sull'altro computer, scegli `app:import-profile-settings` alla prima domanda.
- **Impostazioni che non vanno cambiate**: nella sezione `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Su un Mac {#mac}

Per presentare il sito web, M³ ha bisogno del permesso di registrare lo schermo. Se la TV resta nera mentre lo presenti, anche se prima di un aggiornamento funzionava:

1. Apri le **Impostazioni di Sistema** del Mac, poi **Privacy e sicurezza**, poi **Registrazione schermo**.
2. Togli M³ dall'elenco con il pulsante meno, poi aggiungilo di nuovo con il pulsante più.
3. Riapri M³.
