# Média hozzáadása és előkészítése {#add-media}

Az M³ a szokásos összejövetelek médiáját magától megtalálja. Itt megtudhatja, hogyan adhatja hozzá a többit, és hogyan készítheti elő, mielőtt bárki látná.

## Valaminek a hozzáadása {#add}

Az ablak tetején válassza ki a napot, majd kattintson a `app:extra-media` gombra:

- `app:song`: az énekeskönyvből.
- `app:video`: a hivatalos weboldalról.
- `app:publication-media`: egy folyóirat, füzet vagy könyv képei és videói.
- `app:study-bible`: egy bibliai fejezet képei, videói és térképei.
- `app:audio-bible`: felolvasott bibliaversek.
- `app:pt-media`: egy nyilvános előadás médiája. [Lásd lejjebb](#public-talk).

A számítógépéről is húzhat fájlokat a listára: képeket, videókat, hangfájlokat, PDF-fájlokat, JWPUB-fájlokat és a JW Library lejátszási listáit.

## A nyilvános előadás {#public-talk}

Az M³ nem tudhatja, melyik előadás hangzik majd el, ezért ennek a médiáját Önnek kell hozzáadnia:

1. Tudja meg az előadó vázlatának a számát, és kérje el a gyülekezet S-34- vagy S-34mp-fájlját.
2. Válassza ki a hétvégi összejövetel napját, majd a `app:extra-media`, azután a `app:pt-media` lehetőséget.
3. Első alkalommal válassza ki a fájlt. Az M³ megőrzi a következő előadásokhoz.
4. Kattintson az előadásra, hogy hozzáadja a médiáját.

Ha az előadó saját képeket vagy videókat hoz, húzza a fájlokat a listára.

## Megosztott mappa {#shared-folder}

Egy Dropboxban, OneDrive-on, iCloud Drive-on vagy Google Drive-on lévő mappa segítségével otthon is előkészítheti a médiát, vagy mások is elküldhetik Önnek a sajátjukat:

1. A beállításokban, az `app:integrations` alatt kapcsolja be a [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) beállítást, és válasszon egy mappát. A legjobb egy új, csak erre használt mappa.
2. Az M³ minden közelgő összejövetelhez létrehoz benne egy mappát, amelynek a neve a dátum, például `2026-03-25 szerda`.
3. Tegyen fájlokat egy összejövetel mappájába, bármelyik számítógépről. Ezek maguktól hozzáadódnak ahhoz az összejövetelhez.

Ha egy összejövetel dátuma megváltozik, az M³ áthelyezi a mappáját az új dátumhoz, a benne lévő fájlokkal együtt.

Állítsa be, hogy a mappa mindig a terem számítógépén maradjon („offline elérhető”), így a fájljai akkor is meglesznek, ha nincs internet.

Amikor egy hét véget ér, az M³ törli annak a hétnek a mappáit **mindenkinél, akivel meg vannak osztva**. Ha meg szeretné tartani őket, kapcsolja ki a [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders) beállítást.

## A lista rendezése {#order}

- **Elem áthelyezése**: húzza a helyére, vagy válassza a `app:more-options`, majd az `app:move-to-section` lehetőséget.
- **Az eredeti sorrend visszaállítása**: kattintson az ablak tetején a `app:reset-sort-order` gombra.
- **Olyan elem elrejtése, amelyre nem lesz szükség**: válassza az elem menüjében az `app:hide-from-list` lehetőséget. Ha vissza szeretné hozni, válassza a `app:extra-media`, majd a `app:show-hidden-media` lehetőséget.
- **Saját hozzáadott elem eltávolítása**: válassza a menüjében a `app:delete-media` lehetőséget.
- **Emlékeztető arra, mikor kell megjeleníteni**: ha a [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) beállítás be van kapcsolva, írhat egy csak Ön által látható jegyzetet, például az előadó utolsó szavait a videó előtt.
- **Egy hiba visszavonása**: ha a [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) beállítás be van kapcsolva, nyomja le a **Ctrl+Z** billentyűket.

<AppPicture name="item-menu" />

Olyan napon, amikor nincs összejövetel, a `app:edit-sections` gombbal tetszés szerint feloszthatja a listát, például egy különleges programhoz.

## Egy videónak csak egy részét játssza le {#trim}

1. Válassza az elem menüjében az `app:media-prepare` lehetőséget, vagy kattintson a miniatűrjén az időtartamra.
2. Lépjen oda, ahol a videónak kezdődnie kell, és kattintson a `app:media-prepare-start-here` gombra.
3. Lépjen oda, ahol a videónak véget kell érnie, és kattintson a `app:media-prepare-end-here` gombra.

Senki más nem látja és nem hallja, amit itt csinál. A nyílbillentyűkkel képkockánként léphet, a **Shift** billentyűt is lenyomva pedig másodpercenként. Pontos időpontot is beírhat, például `1:05.5`.

Ha újra a teljes videót szeretné lejátszani, kattintson ugyanebben a nézetben a `app:reset` gombra.

## Kép nagyítása előre {#zoom-in}

Válassza a kép menüjében az `app:media-prepare` lehetőséget. Nagyítson az egér görgőjével, majd húzza a képet a lényeges részhez. A tévén is pontosan így fog megjelenni.

<AppPicture name="prepare" />

## A média mentése mappába {#export}

Ha szeretné, hogy minden összejövetel médiájáról legyen másolata, például egy USB-meghajtón, kapcsolja be az [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export) beállítást. Az M³ naprakészen tartja a mappát, minden naphoz külön almappával.

Az M³ ott a képeket is videóvá tudja alakítani, hogy [mindent a Zoomból játsszon le](/everyone-on-zoom), amikor az egész összejövetel Zoomon van.
