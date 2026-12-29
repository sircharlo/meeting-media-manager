# Media toevoegen en voorbereiden {#add-media}

M³ vindt de media van de gewone vergaderingen vanzelf. Hier lees je hoe je de rest toevoegt en klaarzet voordat iemand het ziet.

## Iets toevoegen {#add}

Kies bovenaan het venster de dag en klik daarna op `app:extra-media`:

- `app:song`: uit de liederenbundel.
- `app:video`: van de officiële website.
- `app:publication-media`: de afbeeldingen en video's van een tijdschrift, brochure of boek.
- `app:study-bible`: de afbeeldingen, video's en kaarten bij een Bijbelhoofdstuk.
- `app:audio-bible`: voorgelezen Bijbelverzen.
- `app:pt-media`: de media van een openbare lezing. [Zie hieronder](#public-talk).

Je kunt ook bestanden van je computer naar de lijst slepen: afbeeldingen, video's, audiobestanden, pdf-bestanden, JWPUB-bestanden en afspeellijsten uit JW Library.

## De openbare lezing {#public-talk}

M³ kan niet weten welke lezing er wordt gehouden, dus die media voeg je zelf toe:

1. Zoek het schemanummer van de spreker op en zorg dat je het S-34- of S-34mp-bestand van de gemeente hebt.
2. Kies de dag van de weekendvergadering, dan `app:extra-media` en dan `app:pt-media`.
3. Selecteer de eerste keer het bestand. M³ bewaart het voor de volgende lezingen.
4. Klik op de lezing om de media ervan toe te voegen.

Brengt de spreker eigen afbeeldingen of video's mee, sleep de bestanden dan naar de lijst.

## Een gedeelde map {#shared-folder}

Met een map in Dropbox, OneDrive, iCloud Drive of Google Drive kun je de media thuis voorbereiden, of kunnen anderen jou hun media sturen:

1. Zet in de instellingen, onder `app:integrations`, [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) aan en kies een map. Het best neem je een nieuwe, die je alleen hiervoor gebruikt.
2. M³ maakt daarin een map voor elke komende vergadering, met de datum als naam, zoals `2026-03-25 Woensdag`.
3. Zet bestanden in de map van een vergadering, vanaf welke computer dan ook. Ze worden vanzelf aan die vergadering toegevoegd.

Als de datum van een vergadering verandert, verplaatst M³ de map ervan naar de nieuwe datum, met de bestanden erin.

Stel in dat de map op de computer in de zaal blijft staan ("offline beschikbaar"), zodat de bestanden er ook zijn als het internet uitvalt.

Als een week voorbij is, verwijdert M³ de mappen van die week **voor iedereen die ze deelt**. Wil je ze bewaren, zet dan [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders) uit.

## De lijst ordenen {#order}

- **Een item verplaatsen**: sleep het, of kies `app:more-options` en dan `app:move-to-section`.
- **Alles weer op volgorde zetten**: klik bovenaan het venster op `app:reset-sort-order`.
- **Een item verbergen dat je niet gebruikt**: kies `app:hide-from-list` in het menu van het item. Wil je het terug, kies dan `app:extra-media` en daarna `app:show-hidden-media`.
- **Iets verwijderen dat je hebt toegevoegd**: kies `app:delete-media` in het menu ervan.
- **Onthouden wanneer je iets moet tonen**: als [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) aanstaat, kun je een notitie schrijven die alleen jij ziet, zoals de laatste woorden van de spreker vóór de video.
- **Een vergissing herstellen**: druk op **Ctrl+Z** als [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) aanstaat.

<AppPicture name="item-menu" />

Op een dag zonder vergadering kun je met `app:edit-sections` de lijst indelen zoals je wilt, bijvoorbeeld voor een speciaal programma.

## Maar een deel van een video afspelen {#trim}

1. Kies `app:media-prepare` in het menu van het item, of klik op de duur op de miniatuur.
2. Ga naar het moment waarop de video moet beginnen en klik op `app:media-prepare-start-here`.
3. Ga naar het moment waarop de video moet eindigen en klik op `app:media-prepare-end-here`.

Niemand anders ziet of hoort wat je daar doet. Met de pijltoetsen ga je beeldje voor beeldje vooruit of achteruit, of met **Shift** een seconde per keer. Je kunt ook een exacte tijd typen, zoals `1:05.5`.

Wil je weer de hele video afspelen, klik dan in dezelfde weergave op `app:reset`.

## Vooraf inzoomen op een afbeelding {#zoom-in}

Kies `app:media-prepare` in het menu van de afbeelding. Zoom in met het muiswiel en sleep de afbeelding naar het deel waar het om gaat. Precies zo komt de afbeelding straks op de tv.

<AppPicture name="prepare" />

## De media in een map opslaan {#export}

Wil je een kopie van de media van elke vergadering hebben, bijvoorbeeld op een USB-stick, zet dan [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export) aan. M³ houdt de map bij, met een map per dag.

M³ kan daar ook de afbeeldingen omzetten in video's, om [alles vanuit Zoom af te spelen](/everyone-on-zoom) als de hele vergadering op Zoom is.
