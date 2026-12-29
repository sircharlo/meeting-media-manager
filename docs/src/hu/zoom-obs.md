# Zoom és OBS Studio {#zoom-obs}

Az M³ a tévével egy időben azoknak is meg tudja mutatni a médiát, akik a Zoomon vesznek részt. Hogy hogyan, az attól függ, mit használnak a teremben.

## Melyikre van szüksége? {#which}

- **Csak Zoom, Windowson**: használja a [Zoom-értekezletkezelőt](#zoom-manager). Megosztja a képet és a hangot, és az összejövetel előtt, alatt és után is kezeli a Zoomot.
- **Csak Zoom, Macen**: használja a [Zoom-értekezletkezelőt](#zoom-manager) a média megosztásához és a Zoom kezeléséhez az összejövetel előtt, alatt és után, vagy a [megosztás billentyűparancsát](#zoom-shortcut).
- **Csak Zoom, Linuxon**: használja a [megosztás billentyűparancsát](#zoom-shortcut).
- **Az OBS Studio küldi a terem videóját a Zoomba**: [csatlakoztassa az M³-at az OBS Studióhoz](#obs). Az M³ ilyenkor vált a jelenetek között Ön helyett, de a hangot nem továbbítja.
- **OBS Studio, de a videók akadoznak, vagy nincs hangjuk a Zoomon**: használja mindkettőt. [Az OBS Studio mutatja a képeket, a Zoom pedig megosztja a videókat](#both).

Ha senki sincs a Királyság-teremben, lehet, hogy ezek egyikére sincs szüksége: lásd [Amikor mindenki Zoomon van](/everyone-on-zoom).

## Zoom-értekezletkezelő {#zoom-manager}

Windowson és macOS-en az M³ kezelni tudja Ön helyett a Zoom gombjait: megnyitja az értekezletet, bekapcsolja a mikrofont és a kamerát, az összejövetel kezdetén mindenkit elnémít, utána engedélyezi a némítás feloldását, megosztja a médiát, és jelzi a felemelt kezeket. Az ablakok elrendezése csak Windowson lehetséges. Amikor a Zoom először oszt meg hangot egy Macen, kérheti a Mac rendszergazdai jelszavát, hogy telepítse a hangeszközét. Ez a funkció új, és még béta állapotban van.

1. Nyissa meg házigazdaként a gyülekezete Zoom-értekezletét.
2. A beállításokban, az `app:integrations` alatt kapcsolja be a [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable) beállítást.
3. Kövesse a segéd utasításait. Mindent kipróbál Önnel együtt, majd megkérdezi, mit tegyen az M³.

Az M³ minden összejövetel előtt ellenőrizheti, hogy továbbra is minden működik-e. Ha valami nem működik, jelzi, mi az, és Önre bízza a Zoomot. Amíg az M³ a Zoom gombjait kezeli, ne nyúljon az egérhez: ez csak néhány másodpercig tart.

Ha a Zoom frissül, vagy megváltozik a nyelve, az M³ megkérheti, hogy menjen végig újra a segéd lépésein.

## Megosztás billentyűparanccsal {#zoom-shortcut}

Az M³ bármelyik rendszeren használni tudja a Zoom billentyűparancsát a megosztás elindításához és leállításához:

1. A Zoom beállításaiban, a **Keyboard shortcuts** (billentyűparancsok) alatt keresse meg azt, amelyik elindítja és leállítja a képernyőmegosztást. Kapcsolja be hozzá a **Global shortcut** (globális billentyűparancs) lehetőséget.
2. Az M³ beállításaiban, az `app:integrations` alatt kapcsolja be a [`app:zoomEnable`](/settings-guide#enable-zoom) beállítást, és adja meg ugyanazt a billentyűparancsot.
3. Játsszon le egy videót. Az első alkalommal a Zoom megkérdezi, mit osszon meg: válassza ki azt a képernyőt vagy ablakot, amelyen a média látható, és kapcsolja be a **Share sound** (hang megosztása) lehetőséget.

Macen a macOS-nek is engedélyeznie kell, hogy az M³ más programokban billentyűket nyomjon le. Ha a Zoomban nem történik semmi, nyissa meg a **Rendszerbeállítások**, majd az **Adatvédelem és biztonság** részt:

- **macOS 27.3 és újabb**: nyissa meg a(z) **System & App Protection Override** részt, kattintson a **+** gombra, adja hozzá a Meeting Media Manager alkalmazást, kattintson a **Choose Apps** gombra, és válassza ki a Zoomot.
- **macOS 27.0–27.2**: nyissa meg a **Device Control and Data Access** részt, és kapcsolja be a Meeting Media Manager alkalmazást.
- **macOS 26 és régebbi**: nyissa meg a **Kisegítő lehetőségek** részt, és kapcsolja be a Meeting Media Manager alkalmazást.

Ezután lépjen ki az M³-ból, és nyissa meg újra.

Az összejövetel alatt hagyja, hogy az M³ állítsa le a megosztást. Ha Ön állítja le a Zoomban, az M³ nem tud róla, és a következő elemnél az ellenkezője történik annak, amit várna.

## OBS Studio {#obs}

1. Az OBS Studióban nyissa meg az **Eszközök** menüt, majd a **WebSocket-kiszolgáló beállításai** menüpontot. Kapcsolja be a kiszolgálót, és másolja ki a portját és a jelszavát. Semmit sem kell telepíteni: a 28-as verzió óta az OBS Studio része.
2. Az OBS Studióban legyen legalább két jelenet: egy, amely a színpadot mutatja, és egy, amely az M³ médiaablakát rögzíti.
3. Az M³ beállításaiban, az `app:integrations` alatt kapcsolja be az [`app:obsEnable`](/settings-guide#enable-obs) beállítást. Adja meg a portot és a jelszót.
4. Válassza ki a jeleneteket. Az M³ a médiajelenetre vált, amikor valami lejátszás alatt van, majd vissza a színpadra.

Ha egy képet először csak a teremben szeretne megmutatni, a Zoomon pedig csak akkor, amikor Ön úgy dönt, kapcsolja be a [`app:obsPostponeImages`](/settings-guide#obs-advanced-options) beállítást.

## A videók hangja {#sound}

- **Amikor a Zoom osztja meg a médiát**, a hangot is megosztja, ha a Zoom megosztási ablakában be van kapcsolva a **Share sound** (hang megosztása) lehetőség.
- **Amikor az OBS Studio mutatja a médiát**, a Zoom hang nélküli képet kap, mint bármelyik kamerától. A hangnak a Zoom mikrofonján keresztül kell megérkeznie: általában a terem keverőpultja küldi oda.

Ha a Zoomon részt vevők rosszul, szaggatottan hallják a zenét, a Zoom zajként kezeli. A Zoom beállításaiban, az **Audio** (hang) alatt válassza az **Original sound for musicians** (eredeti hang zenészeknek) lehetőséget. A Zoom megjegyzi ezt a választást.

Ha duplán vagy visszhangosan hallják, kapcsolja be ezt a beállítást: [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), vagy a videók alatt némítsa el a terem mikrofonját a Zoomban.

## A kettő együtt {#both}

Ha az M³ csatlakozik az OBS Studióhoz, és a Zoomban való megosztás is be van állítva, kapcsolja be a [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom) beállítást. Ekkor az OBS Studio mutatja a képeket, a Zoom pedig hanggal együtt megosztja a videókat.

## Ha valaki a Zoomról mutat be egy programrészt {#remote-part}

A Zoom ablaka a tévén, a médiamegjelenítés mögött várakozik. Ha elrejti a médiamegjelenítést, láthatóvá válik.

1. Az összejövetel előtt az M³ megkérdezi, hogy lesz-e valaki, aki a Zoomról mutat be programrészt. Válaszoljon igennel, és válassza ki a programrészeket.
2. Az M³ teljes képernyőre teszi a Zoom ablakát a tévén.
3. Amikor a programrész elkezdődik, kattintson a médialistában a címe mellett a `app:zoom-on-tv-show` gombra. A nyilvános előadásnál és az Őrtorony-tanulmányozásnál a gomb a szakasz címe mellett van. A tévén a Zoom látható, és ezt az M³ ablakának alján egy narancssárga sáv jelzi.
4. Amikor véget ért, kattintson a `app:show-media-display` gombra a cím mellett vagy a sávban.

Ha lejátssza a programrész egy képét vagy videóját, az látható a tévén, utána pedig ismét a Zoom. Ha egy éneket vagy egy másik programrész médiaelemét játssza le, a Zoomon keresztül tartott programrész véget ért.

[Próbálja ki a böngészőjében](/zoom-display-setup-demo), hogy lássa, hogyan zajlik.

Ha a Zoom be van állítva az M³-ban, minden programrésznél ott van ez a gomb, médiaelemek nélkül is, így olyan programrésznél is használhatja, amelyet nem választott ki. Ha a gyülekezetében senki sem tart programrészt a Zoomon keresztül, kapcsolja ki a `app:zoomDisplaySetupHelp` beállítást: a gombok ekkor csak azokon a napokon jelennek meg, amelyekre programrészeket választott ki. Ha bármelyik nap programrészeit ki szeretné választani, válassza a `app:extra-media`, majd a `app:zoom-parts` lehetőséget.

Ha az utolsó pillanatban derül ki, hogy egy előadó a Zoomon lesz, és a Zoom ablaka még nincs a tévén, válassza a `app:extra-media`, majd a `app:zoom-display-setup-run-again` lehetőséget.

Ez két Zoom-ablakkal működik a legjobban. A Zoom beállításaiban állítsa a **Meeting window view** beállítást **Dual window** értékre.

## Felemelt kezek {#raised-hands}

A Zoom-értekezletkezelővel az M³ jelezni tudja, ki emeli fel a kezét, Ön pedig egy kattintással feloldhatja a némítását, majd újra elnémíthatja, és leengedheti a kezét. Kapcsolja be a [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert) beállítást. A nevek a színpadon lévő [időzítőn és táblagépen](/timer) is megjelenhetnek.

Az M³ a Zoom résztvevőlistájából olvassa ki a felemelt kezeket, ezért tartsa nyitva a Zoom ablakát és ezt a listát. Az ablak maradhat az M³ mögött. Ha kis méretre állítja a Zoomot, vagy bezárja a listát, az M³ úgy hagyja, és jelzi Önnek, hogy nem látja a felemelt kezeket.
