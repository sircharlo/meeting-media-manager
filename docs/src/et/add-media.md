# Lisa ja valmista ette meediat {#add-media}

M³ leiab tavaliste koosolekute meedia ise. Siit saad teada, kuidas lisada ülejäänu ja valmistada see ette, enne kui keegi seda näeb.

## Lisa midagi {#add}

Vali akna ülaosas päev ja klõpsa siis `app:extra-media`:

- `app:song`: laulikust.
- `app:video`: ametlikult veebisaidilt.
- `app:publication-media`: ajakirja, brošüüri või raamatu pildid ja videod.
- `app:study-bible`: piiblipeatüki pildid, videod ja kaardid.
- `app:audio-bible`: ette loetud piiblisalmid.
- `app:pt-media`: avaliku kõne meedia. [Vaata altpoolt](#public-talk).

Võid ka faile oma arvutist loendisse lohistada: pilte, videoid, helifaile, PDF-faile, JWPUB-faile ja JW Library esitusloendeid.

## Avalik kõne {#public-talk}

M³ ei saa teada, milline kõne esitatakse, seega pead selle meedia ise lisama:

1. Küsi kõnelejalt kõnekonspekti number ja hangi koguduse S-34 või S-34mp fail.
2. Vali nädalavahetuse koosoleku päev, siis `app:extra-media` ja siis `app:pt-media`.
3. Esimesel korral vali fail. M³ jätab selle järgmiste kõnede jaoks alles.
4. Klõpsa kõnel, et selle meedia lisada.

Kui kõneleja toob kaasa oma pildid või videod, lohista failid loendisse.

## Jagatud kaust {#shared-folder}

Dropboxis, OneDrive’is, iCloud Drive’is või Google Drive’is oleva kausta abil saad meedia kodus ette valmistada või lasta teistel sulle oma faile saata:

1. Lülita seadete jaotises `app:integrations` sisse [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) ja vali kaust. Kõige parem on uus kaust, mida kasutatakse ainult selleks.
2. M³ loob selles iga eelseisva koosoleku jaoks kausta, mille nimeks on koosoleku kuupäev, näiteks `2026-03-25 Kolmapäev`.
3. Pane failid koosoleku kausta mis tahes arvutist. Need lisatakse sellele koosolekule automaatselt.

Kui koosoleku kuupäev muutub, tõstab M³ selle kausta koos seal olevate failidega uuele kuupäevale.

Määra, et kaust oleks alati saali arvutis olemas ehk „võrguühenduseta kättesaadav“, et selle failid oleksid seal ka siis, kui internetti pole.

Kui nädal on läbi, kustutab M³ selle nädala kaustad **kõigi jaoks, kellega neid jagatakse**. Kui tahad need alles jätta, lülita välja [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Sea loend järjekorda {#order}

- **Elemendi liigutamine**: lohista seda või vali `app:more-options` ja siis `app:move-to-section`.
- **Algse järjekorra taastamine**: klõpsa akna ülaosas `app:reset-sort-order`.
- **Mittevajaliku elemendi peitmine**: vali selle menüüst `app:hide-from-list`. Et see tagasi tuua, vali `app:extra-media` ja siis `app:show-hidden-media`.
- **Enda lisatud elemendi eemaldamine**: vali selle menüüst `app:delete-media`.
- **Meeldetuletus, millal midagi näidata**: kui [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) on sisse lülitatud, saad kirjutada märkme, mida näed ainult sina, näiteks kõneleja viimased sõnad enne videot.
- **Vea tagasivõtmine**: kui [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) on sisse lülitatud, vajuta **Ctrl+Z**.

<AppPicture name="item-menu" />

Päeval, mil koosolekut pole, saad valikuga `app:edit-sections` jagada loendi osadeks nii, nagu soovid, näiteks eriprogrammi jaoks.

## Esita ainult osa videost {#trim}

1. Vali elemendi menüüst `app:media-prepare` või klõpsa selle pisipildil olevat kestust.
2. Mine kohta, kust video peaks algama, ja klõpsa `app:media-prepare-start-here`.
3. Mine kohta, kus video peaks lõppema, ja klõpsa `app:media-prepare-end-here`.

Keegi teine ei näe ega kuule, mida sa seal teed. Nooleklahvid liiguvad ühe kaadri kaupa, koos klahviga **Shift** ühe sekundi kaupa. Võid ka täpse aja sisse kirjutada, näiteks `1:05.5`.

Kui tahad jälle kogu videot esitada, klõpsa samas vaates `app:reset`.

## Suurenda pilti ette {#zoom-in}

Vali pildi menüüst `app:media-prepare`. Suurenda hiirerattaga ja lohista siis pilti nii, et oluline oleks näha. Täpselt nii ilmub see ka telerisse.

<AppPicture name="prepare" />

## Salvesta meedia kausta {#export}

Kui tahad iga koosoleku meediast koopiat, näiteks USB-mälupulgale, lülita sisse [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ hoiab kausta ajakohasena ja iga päeva jaoks on seal eraldi kaust.

M³ saab seal ka pildid videoteks teha, et [kõik Zoomist esitada](/everyone-on-zoom), kui kogu koosolek on Zoomis.
