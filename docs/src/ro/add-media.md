# Adaugă și pregătește conținut media {#add-media}

M³ găsește singur conținutul media pentru întrunirile obișnuite. Iată cum adaugi restul și cum îl pregătești înainte să îl vadă cineva.

## Adaugă ceva {#add}

Alege ziua în partea de sus a ferestrei, apoi fă clic pe `app:extra-media`:

- `app:song`: din cartea de cântări.
- `app:video`: de pe site-ul oficial.
- `app:publication-media`: imaginile și videoclipurile dintr-o revistă, o broșură sau o carte.
- `app:study-bible`: imaginile, videoclipurile și hărțile unui capitol din Biblie.
- `app:audio-bible`: versete citite cu voce tare.
- `app:pt-media`: conținutul media al unui discurs public. [Vezi mai jos](#public-talk).

Poți și să tragi în listă fișiere de pe computer: imagini, videoclipuri, fișiere audio, fișiere PDF, fișiere JWPUB și liste de redare din JW Library.

## Discursul public {#public-talk}

M³ nu are de unde să știe ce discurs va fi ținut, așa că tu îi adaugi conținutul media:

1. Află numărul schiței vorbitorului și ia fișierul S-34 sau S-34mp al congregației.
2. Alege ziua întrunirii de la sfârșitul săptămânii, apoi `app:extra-media`, apoi `app:pt-media`.
3. Prima dată, selectează fișierul. M³ îl păstrează pentru discursurile următoare.
4. Fă clic pe discurs ca să îi adaugi conținutul media.

Dacă vorbitorul vine cu propriile imagini sau videoclipuri, trage fișierele în listă.

## Un dosar partajat {#shared-folder}

Cu un dosar din Dropbox, OneDrive, iCloud Drive sau Google Drive poți pregăti conținutul media de acasă sau îl poți primi de la alții:

1. În setări, la `app:integrations`, activează opțiunea [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) și alege un dosar. Cel mai bine este să alegi unul nou, folosit doar pentru asta.
2. M³ creează în el câte un dosar pentru fiecare întrunire care urmează, denumit după data ei, de exemplu `2026-03-25 miercuri`.
3. Pune fișiere în dosarul unei întruniri, de pe orice computer. Ele se adaugă singure la acea întrunire.

Dacă se schimbă data unei întruniri, M³ îi mută dosarul la noua dată, cu tot cu fișierele din el.

Setează dosarul să rămână pe computerul din sală, „disponibil offline”, pentru ca fișierele să fie acolo chiar dacă nu merge internetul.

Când se încheie o săptămână, M³ șterge dosarele acelei săptămâni **pentru toți cei cu care sunt partajate**. Ca să le păstrezi, dezactivează opțiunea [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Pune lista în ordine {#order}

- **Mută un element**: trage-l sau alege `app:more-options`, apoi `app:move-to-section`.
- **Readu totul în ordinea inițială**: fă clic pe `app:reset-sort-order` în partea de sus a ferestrei.
- **Ascunde un element pe care nu îl vei folosi**: alege `app:hide-from-list` în meniul lui. Ca să îl readuci, alege `app:extra-media`, apoi `app:show-hidden-media`.
- **Elimină ceva ce ai adăugat**: alege `app:delete-media` în meniul elementului.
- **Amintește-ți când trebuie afișat**: cu opțiunea [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) activată, scrie o notă pe care o vezi doar tu, de exemplu ultimele cuvinte ale vorbitorului înainte de videoclip.
- **Anulează o greșeală**: cu opțiunea [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) activată, apasă **Ctrl+Z**.

<AppPicture name="item-menu" />

Într-o zi fără întrunire, `app:edit-sections` îți permite să împarți lista cum vrei, de exemplu pentru un program special.

## Redă doar o parte dintr-un videoclip {#trim}

1. Alege `app:media-prepare` în meniul elementului sau fă clic pe durata de pe miniatura lui.
2. Mergi la momentul în care trebuie să înceapă și fă clic pe `app:media-prepare-start-here`.
3. Mergi la momentul în care trebuie să se termine și fă clic pe `app:media-prepare-end-here`.

Nimeni altcineva nu vede și nu aude ce faci acolo. Tastele săgeți te mută câte un cadru sau, cu **Shift**, câte o secundă. Poți scrie și un timp exact, de exemplu `1:05.5`.

Ca să redai din nou tot videoclipul, fă clic pe `app:reset` în același loc.

## Mărește o imagine dinainte {#zoom-in}

Alege `app:media-prepare` în meniul imaginii. Mărește cu rotița mouse-ului, apoi trage imaginea până la partea care contează. Pe televizor va apărea exact așa.

<AppPicture name="prepare" />

## Salvează conținutul media într-un dosar {#export}

Ca să ai o copie a conținutului media de la fiecare întrunire, de exemplu pe un stick USB, activează opțiunea [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ ține dosarul la zi, cu câte un subdosar pentru fiecare zi.

Acolo, M³ poate și să transforme imaginile în videoclipuri, ca să [redai totul din Zoom](/everyone-on-zoom) când întreaga întrunire este pe Zoom.
