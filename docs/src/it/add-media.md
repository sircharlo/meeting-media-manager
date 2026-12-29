# Aggiungere e preparare i media {#add-media}

M³ trova da solo i media delle normali adunanze. Ecco come aggiungere il resto e prepararlo prima che qualcuno lo veda.

## Aggiungere qualcosa {#add}

Scegli il giorno in alto nella finestra, poi fai clic su `app:extra-media`:

- `app:song`: dal libro dei cantici.
- `app:video`: dal sito ufficiale.
- `app:publication-media`: le immagini e i video di una rivista, di un opuscolo o di un libro.
- `app:study-bible`: le immagini, i video e le cartine di un capitolo della Bibbia.
- `app:audio-bible`: versetti letti ad alta voce.
- `app:pt-media`: i media di un discorso pubblico. [Vedi sotto](#public-talk).

Puoi anche trascinare sull'elenco i file del tuo computer: immagini, video, file audio, file PDF, file JWPUB e playlist di JW Library.

## Il discorso pubblico {#public-talk}

M³ non può sapere quale discorso verrà pronunciato, quindi i suoi media li devi aggiungere tu:

1. Procurati il numero dello schema dell'oratore e il file S-34 o S-34mp della congregazione.
2. Scegli il giorno dell'adunanza del fine settimana, poi `app:extra-media`, poi `app:pt-media`.
3. La prima volta, seleziona il file. M³ lo conserva per i discorsi successivi.
4. Fai clic sul discorso per aggiungerne i media.

Se l'oratore porta immagini o video suoi, trascina i file sull'elenco.

## Una cartella condivisa {#shared-folder}

Una cartella in Dropbox, OneDrive, iCloud Drive o Google Drive ti permette di preparare i media a casa, o permette ad altri di mandarti i loro:

1. Nelle impostazioni, nella sezione `app:integrations`, attiva l'opzione [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) e scegli una cartella. L'ideale è una cartella nuova, usata solo per questo.
2. M³ vi crea una cartella per ogni adunanza in arrivo, con la data come nome, per esempio `2026-03-25 Mercoledì`.
3. Metti i file nella cartella di un'adunanza, da qualsiasi computer. Vengono aggiunti da soli a quell'adunanza.

Se la data di un'adunanza cambia, M³ sposta la sua cartella alla nuova data, con i file che contiene.

Imposta la cartella in modo che resti sul computer della sala, "disponibile offline", così i suoi file ci sono anche quando manca internet.

Quando una settimana è finita, M³ elimina le cartelle di quella settimana **per tutti quelli che le condividono**. Per conservarle, disattiva l'opzione [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Mettere in ordine l'elenco {#order}

- **Spostare un elemento**: trascinalo, oppure scegli `app:more-options`, poi `app:move-to-section`.
- **Rimettere tutto in ordine**: fai clic su `app:reset-sort-order` in alto nella finestra.
- **Nascondere un elemento che non userai**: scegli `app:hide-from-list` nel suo menu. Per farlo ricomparire, scegli `app:extra-media`, poi `app:show-hidden-media`.
- **Togliere qualcosa che hai aggiunto**: scegli `app:delete-media` nel suo menu.
- **Ricordarti quando mostrarlo**: con l'opzione [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) attivata, scrivi una nota che vedi solo tu, come le ultime parole dell'oratore prima del video.
- **Rimediare a un errore**: con l'opzione [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) attivata, premi **Ctrl+Z**.

<AppPicture name="item-menu" />

In un giorno senza adunanza, `app:edit-sections` ti permette di dividere l'elenco come vuoi, per esempio per un programma speciale.

## Riprodurre solo una parte di un video {#trim}

1. Scegli `app:media-prepare` nel menu dell'elemento, oppure fai clic sulla durata nella sua miniatura.
2. Vai al punto in cui deve iniziare e fai clic su `app:media-prepare-start-here`.
3. Vai al punto in cui deve finire e fai clic su `app:media-prepare-end-here`.

Nessun altro vede o sente quello che fai lì. I tasti freccia si spostano di un fotogramma alla volta, o di un secondo con **Maiusc**. Puoi anche scrivere un tempo preciso, come `1:05.5`.

Per riprodurre di nuovo tutto il video, fai clic su `app:reset` nello stesso punto.

## Ingrandire un'immagine in anticipo {#zoom-in}

Scegli `app:media-prepare` nel menu dell'immagine. Ingrandiscila con la rotellina del mouse, poi trascinala fino a inquadrare quello che conta. Sulla TV si vedrà esattamente così.

<AppPicture name="prepare" />

## Salvare i media in una cartella {#export}

Per avere una copia dei media di ogni adunanza, per esempio su una chiavetta USB, attiva l'opzione [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ tiene aggiornata la cartella, con una cartella per ogni giorno.

Lì M³ può anche trasformare le immagini in video, per [riprodurre tutto da Zoom](/everyone-on-zoom) quando l'intera adunanza è su Zoom.
