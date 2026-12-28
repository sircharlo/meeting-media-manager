# Probléma megoldása {#fix-a-problem}

Keresse meg alább, mit tapasztal. Összejövetel közben mindig az első lépéssel kezdje: az a leggyorsabb.

## Hiányzik valamilyen média {#media-missing}

1. Kattintson az ablak alján a felhőt ábrázoló gombra, majd az `app:refresh-all-meeting-media` gombra.
2. Ha megvan a fájl, húzza a listára, vagy válassza az elem menüjében a `app:locate-missing-media` lehetőséget.
3. Ellenőrizze a számítógép internetkapcsolatát.
4. A beállításokban ellenőrizze a [`app:lang`](/settings-guide#meeting-language) beállítást és az összejövetelek napjait. Ha a média gyakran nem érhető el az Ön nyelvén, adja meg a [`app:langFallback`](/settings-guide#fallback-language) beállítást.

Lehet, hogy a későbbi hetek médiája még nem jelent meg. Az M³ minden megnyitáskor újra megkeresi.

**Ha egy várt elem nincs a listában**, lehet, hogy el van rejtve: válassza a `app:extra-media`, majd a `app:show-hidden-media` lehetőséget. A körzetfelvigyázó látogatása alatt néhány elem szándékosan kimarad. A nyilvános előadás médiáját [Önnek kell hozzáadnia](/add-media#public-talk).

## Semmi sem látható a tévén, vagy nem az, aminek kellene {#tv}

1. Kattintson az ablak alján a képernyőt ábrázoló gombra. Ha a `app:show-media-display` gombot látja, kattintson rá.
2. **A média rossz képernyőn jelenik meg**: válassza ki ugyanitt a másikat.
3. **Nem lehet képernyőt választani**: a számítógép csak egyet lát. Ellenőrizze a kábelt, és hogy be van-e kapcsolva a tévé, majd állítsa be a számítógépen az asztal **kiterjesztését**. Windowson nyomja le a **Windows+P** billentyűket.
4. **A tévén a számítógép asztala látható**: a médiamegjelenítés el van rejtve, vagy ablakban van. Válassza a `app:full-screen` lehetőséget.
5. **A tévé fekete vagy villog**: válasszon másik módot a [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) alatt, majd indítsa újra az M³-at.
6. **Csak akkor fekete, amikor Macen a weboldalt mutatja be**: [adja meg újra az engedélyt az M³-nak](/set-up#mac).

## Nincs hang a teremben {#hall-sound}

1. Ellenőrizze a számítógép és a keverőpult hangerejét.
2. A számítógép hangbeállításaiban válassza ki azt a kimenetet, amely a keverőpulthoz megy. Egy tévé csatlakoztatása gyakran megváltoztatja.
3. A kimenet módosítása után indítsa újra az M³-at.

## A Zoomon részt vevők nem látják a médiát {#zoom-picture}

- **A Zoom-értekezletkezelővel**: kattintson az ablak alján a gombjára, majd az `app:zoom-check-test-again` gombra. Az M³ jelzi, mi a baj.
- **A megosztás billentyűparancsával**: állítsa le a megosztást a Zoomban, állítsa le a médiát az M³-ban, majd játssza le újra. A billentyűparancsnak mindkét programban ugyanannak kell lennie, és a Zoomban be kell kapcsolni a **Global shortcut** (globális billentyűparancs) lehetőséget. Macen [a macOS-nek is engedélyeznie kell, hogy az M³ billentyűket nyomjon le](/zoom-obs#zoom-shortcut).
- **Az OBS Studióval**: ellenőrizze, hogy a Zoomban az **OBS Virtual Camera** van-e kiválasztva kameraként, és hogy el van-e indítva az OBS Studióban.

## A Zoomon részt vevők nem hallják a médiát {#zoom-sound}

1. Ha a Zoom osztja meg a médiát, állítsa le a megosztást, indítsa el újra, és kapcsolja be a **Share sound** (hang megosztása) lehetőséget.
2. Ha az OBS Studio mutatja a médiát, a hangnak a Zoom mikrofonjából kell jönnie. [Itt olvashat az okáról és a teendőkről](/zoom-obs#sound).
3. Ha rosszul vagy szaggatottan hallják, válassza az **Original sound for musicians** (eredeti hang zenészeknek) lehetőséget a Zoom beállításaiban, az **Audio** (hang) alatt.

## Az M³ nem tud csatlakozni az OBS Studióhoz {#obs}

1. Nyissa meg az OBS Studiót. Ha az M³ néhány másodpercen belül nem csatlakozik, kattintson az M³ ablakának alján az OBS Studio gombjára: ekkor újra megpróbálja.
2. Az OBS Studióban nyissa meg az **Eszközök** menüt, majd a **WebSocket-kiszolgáló beállításai** menüpontot. A kiszolgálónak bekapcsolva kell lennie.
3. Hasonlítsa össze a portját és a jelszavát [az M³ beállításaiban](/settings-guide#settings-guide-obs-integration) megadottakkal.
4. Ha a jelenetek nem váltanak, válassza ki őket újra az M³ beállításaiban. Lehet, hogy átnevezték vagy törölték őket.

## Egy videó vagy hangfájl nem játszható le {#wont-play}

A telefonokról származó fájlok némelyike olyan formátumú, amelyet nem minden számítógép tud lejátszani. Válassza az elem menüjében ezt: `app:convert-media-to-play`.

Ha a fájl egy felhőmappában van, lehet, hogy még nincs a számítógépen. A OneDrive-on, a Dropboxban, az iCloud Drive-on vagy a Google Drive-on állítsa be offline elérhetőként.

## Az M³ nem nyílik meg egy frissítés után {#update}

A frissítés valószínűleg félbeszakadt, például azért, mert kikapcsolták a számítógépet. A beállításai továbbra is megvannak.

1. [Töltse le az M³-at](/download) újra.
2. Futtassa a telepítőt. Ez megjavítja az M³-at, és megőrzi a beállításait.

**Ne távolítsa el előbb az M³-at**: azzal a beállításai is törlődnek.

Ha a számítógép nem tud csatlakozni az internethez, a telepítő általában még megtalálható rajta. Windowson nyomja le a **Windows+R** billentyűket, írja be a `%LOCALAPPDATA%\meeting-media-manager-updater\pending` szöveget, majd futtassa a telepítőt a megnyíló mappában.

## Egy vírusirtó blokkolja az M³-at {#antivirus}

Egy vírusirtó néha eltávolítja azokat a fájlokat, amelyekre az M³-nak a Zoom vezérléséhez van szüksége, vagy megakadályozza a frissítését. Engedélyezze az M³-at a vírusirtóban, majd telepítse újra a meglévő verzióra.

## Az M³ lassú {#slow}

1. Zárja be azokat a programokat, amelyekre nincs szüksége, mindenekelőtt a böngészőt.
2. Várja meg, hogy a letöltések még az összejövetel előtt befejeződjenek: nyissa meg korábban az M³-at.
3. Válasszon alacsonyabb értéket a [`app:maxRes`](/settings-guide#maximum-resolution) beállításnál.
4. Ellenőrizze, hogy nincs-e tele a lemez. A beállításokban a `app:remove-unused-cache` gombbal felszabadíthat némi helyet.
5. Kapcsolja ki a [`app:enableMediaPreview`](/settings-guide#enable-media-preview) beállítást.

## Elfelejtette a beállítások PIN-kódját {#pin}

Ezt csak olyan személy tegye, aki módosíthatja az M³ beállításait.

1. Adjon meg háromszor hibás PIN-kódot, majd válassza ezt: `app:settings-pin-forgot`. Az M³ megjelenít egy mappát ezen a számítógépen. Hagyja nyitva azt az ablakot.
2. Lépjen abba a mappába, és nyissa meg a `M3 settings PIN reset code.txt` fájlt.
3. Írja be a benne lévő kódot az M³-ba.

Az M³ eltávolítja a PIN-kódot, és törli a fájlt. Új PIN-kódot a `app:advanced` alatt állíthat be.

## Valami más {#report}

1. Kattintson a bal felső sarokban az M³ logójára, majd a `app:debug-package` gombra. A csomagból a fejlesztők megtudják, mit csinált az M³, de semmi olyan nincs benne, ami alapján Önt vagy a gyülekezetét azonosítani lehetne. Küldés előtt megnézheti. Az M³ ezután megad Önnek egy rövid kódot.
2. Kattintson a `app:debug-package-report-on-github` gombra. Írja le, mi történt, és mire számított.

Azt is [elolvashatja, mit kérdeztek mások](https://github.com/sircharlo/meeting-media-manager/discussions).
