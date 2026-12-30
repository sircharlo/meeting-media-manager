# Időzítő és táblagép {#timer}

Az M³ mérni tudja az egyes programrészek idejét, és megjeleníti egy olyan képernyőn, amelyet az előadó lát, vagy a pulpitusnál lévő táblagépen. Az időzítő béta állapotban van: csak akkor használja, ha a vének jóváhagyták.

## Az időzítő bekapcsolása {#turn-on}

1. A beállításokban, az `app:meetingTimer` alatt kapcsolja be az [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer) beállítást.
2. Kattintson az ablak alján az időzítő gombjára. Itt láthatók az aznapi összejövetel programrészei.
3. Jelenítse meg az ablakát. Válassza a `app:full-screen` lehetőséget és azt a képernyőt, amelyet az előadó lát, vagy az `app:windowed` lehetőséget, ha Ön szeretné elhelyezni.

## Egy összejövetel időmérése {#time}

- **A hét közbeni összejövetelnél** az M³ a heti munkafüzetből veszi a programrészeket, a címükkel és a hosszukkal együtt. Ha nem tudja beolvasni őket, megkérdezi, hány programrész van az egyes szakaszokban, és elosztja közöttük a perceket.
- **Egy programrész hosszának módosításához** használja a **+** és a **−** gombját. Figyelmeztetés jelzi, ha egy szakasz programrészeinek az ideje nem jön ki pontosan.
- **Indítson el egy programrészt**, amikor elkezdődik. A következő már csak egy kattintás.
- **Ha mindig látni szeretné a programrészeket**, kapcsolja be az [`app:timerDockedPanel`](/settings-guide#timer-docked-panel) beállítást. They then stay on the right of the window, in place of the timer button. Drag the panel's edge to change its width.
- **Különleges programhoz** válassza az `app:add-custom-part` lehetőséget.

Az M³ megőrzi az egyes napok időadatait. Ugyanitt PDF-jelentésként is mentheti őket.

[Az időzítő összes beállítása](/settings-guide#meeting-timer) között megtalálja a színeket, az órát, az összejövetel kezdetéig tartó visszaszámlálást és a tanácsadás külön idejét is.

## Az elnök figyelmének felhívása {#hand}

Az időzítő kéz gombja egy nagy kezet jelenít meg az előadó képernyőjén. Az M³ magától is meg tudja jeleníteni, amikor [valaki felemeli a kezét a Zoomban](/zoom-obs#raised-hands).

## Táblagép vagy telefon használata {#tablet}

A pulpitusnál lévő táblagépen megjelenhet az időzítő, az összejövetel kezdetéig tartó visszaszámlálás, a felemelt kezek, valamint a képek és a videók. Az M³-ban semmit sem tud módosítani.

1. Csatlakoztassa a táblagépet ugyanahhoz a hálózathoz, amelyhez a számítógép is csatlakozik.
2. A beállításokban, a `app:remoteView` alatt kapcsolja be a [`app:remoteViewEnable`](/settings-guide#remote-view-enable) beállítást.
3. Kattintson az ablak alján a távoli nézet gombjára, majd az `app:remote-view-pair-open` gombra.
4. Olvassa be a kódot a táblagép kamerájával, vagy nyissa meg a címet a böngészőjében, és írja be a kódot.

Az M³ megjegyzi a táblagépet: legközelebb csak nyissa meg ugyanazt az oldalt.

Ha az oldal nem nyílik meg, lehet, hogy a számítógép tűzfala blokkolja. Az M³ ezt ugyanabban az ablakban jelzi, és Windowson engedélyezni is tudja Ön helyett.
