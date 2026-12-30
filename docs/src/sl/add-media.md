# Dodajanje in priprava multimedijske vsebine {#add-media}

M³ samodejno poišče multimedijsko vsebino za redne shode. Tukaj je opisano, kako dodaš preostalo multimedijsko vsebino in jo pripraviš, preden jo vidi občinstvo.

## Dodajanje vsebine {#add}

Na vrhu okna izberi dan in nato klikni `app:extra-media`:

- `app:song`: iz pesmarice.
- `app:video`: z uradnega spletnega mesta.
- `app:publication-media`: slike in videoposnetki iz revije, brošure ali knjige.
- `app:study-bible`: slike, videoposnetki in zemljevidi iz poglavja Svetega pisma.
- `app:audio-bible`: avdioposnetki svetopisemskih vrstic.
- `app:pt-media`: multimedijska vsebina za javni govor. [Več informacij je v nadaljevanju](#public-talk).

Datoteke lahko tudi povlečeš iz računalnika na seznam: slike, videoposnetke, avdioposnetke, datoteke PDF in JWPUB ter sezname predvajanja iz JW Library.

## Javni govor {#public-talk}

M³ ne more vedeti, kateri javni govor bo na sporedu, zato moraš multimedijsko vsebino zanj dodati sam:

1. Pridobi številko govornikovega očrta ter občinsko datoteko S-34 ali S-34mp.
2. Izberi dan shoda ob koncu tedna, nato `app:extra-media` in `app:pt-media`.
3. Pri prvi uporabi izberi datoteko. M³ jo shrani za naslednje javne govore.
4. Klikni javni govor, da dodaš njegovo multimedijsko vsebino.

Če govornik prinese svoje slike ali videoposnetke, povleci datoteke na seznam.

## Mapa v skupni rabi {#shared-folder}

Mapa v Dropboxu, OneDrivu, iCloud Drivu ali Google Drivu ti omogoča, da multimedijsko vsebino pripraviš doma ali da ti drugi pošljejo svojo:

1. V nastavitvah pod `app:integrations` vklopi [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) in izberi mapo. Najbolje je uporabiti novo mapo, namenjeno samo temu.
2. M³ v njej ustvari mapo za vsak prihajajoči shod, poimenovano z datumom shoda, na primer `2026-03-25 Sreda`.
3. V mapo posameznega shoda dodaj datoteke iz katerega koli računalnika. Samodejno bodo dodane k ustreznemu shodu.

Če se datum shoda spremeni, M³ premakne njegovo mapo na novi datum, skupaj z datotekami v njej.

V aplikaciji za shranjevanje v oblaku nastavi, da je mapa vedno na voljo na računalniku v kraljestveni dvorani (»na voljo brez povezave«), da bodo datoteke dostopne tudi brez internetne povezave.

Ko se teden konča, M³ izbriše mape tega tedna **za vse, ki jih uporabljajo v skupni rabi**. Če jih želiš obdržati, izklopi možnost [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Urejanje vrstnega reda seznama {#order}

- **Premakni multimedijsko datoteko**: povleci jo ali izberi `app:more-options` in nato `app:move-to-section`.
- **Obnovi prvotni vrstni red**: na vrhu okna klikni `app:reset-sort-order`.
- **Skrij multimedijsko datoteko, ki je ne boš uporabil**: v meniju izberi `app:hide-from-list`. Če jo želiš znova prikazati, izberi `app:extra-media` in nato `app:show-hidden-media`.
- **Odstrani dodano multimedijsko datoteko**: v meniju izberi `app:delete-media`.
- **Zapiši si, kdaj jo prikazati**: ko je vklopljena možnost [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes), lahko napišeš opombo, ki jo vidiš samo ti, na primer zadnje besede govornika pred predvajanjem videoposnetka.
- **Razveljavi napako**: ko je vklopljena možnost [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo), pritisni **Ctrl+Z**.

<AppPicture name="item-menu" />

Na dan brez shoda lahko z možnostjo `app:edit-sections` seznam razdeliš po svojih željah, na primer za poseben program.

## Predvajanje samo dela videoposnetka {#trim}

1. V meniju multimedijske datoteke izberi `app:media-prepare` ali klikni trajanje na njeni predogledni sličici.
2. Premakni se na mesto, kjer naj se predvajanje začne, in klikni `app:media-prepare-start-here`.
3. Premakni se na mesto, kjer naj se predvajanje konča, in klikni `app:media-prepare-end-here`.

Nihče drug ne vidi ali sliši tega, kar počneš med pripravo. S puščičnimi tipkami se lahko premikaš po eno sličico naenkrat, s pridržano tipko **Shift** pa po eno sekundo. Vneseš lahko tudi natančen čas, na primer `1:05.5`.

Če želiš znova predvajati celoten videoposnetek, v istem prikazu klikni `app:reset`.

## Vnaprejšnja povečava slike {#zoom-in}

V meniju slike izberi `app:media-prepare`. S koleščkom miške povečaj sliko, nato pa jo povleci tako, da bo prikazovala želeni del. Na televizorju bo prikazana natanko tako, kot si jo pripravil.

<AppPicture name="prepare" />

## Shranjevanje multimedijske vsebine v mapo {#export}

Če želiš imeti kopijo multimedijske vsebine za vsak shod, na primer na ključku USB, vklopi [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ skrbi, da je vsebina mape posodobljena, in za vsak dan ustvari svojo mapo.

M³ lahko tam tudi slike pretvori v videoposnetke, tako da lahko [vso multimedijsko vsebino predvajaš iz Zooma](/everyone-on-zoom), ko ves shod poteka na Zoomu.
