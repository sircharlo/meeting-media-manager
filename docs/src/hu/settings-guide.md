# Útmutató a beállításokhoz {#settings-guide}

Ez az átfogó útmutató kategóriák szerint csoportosítva ismerteti az M³-ban elérhető összes beállítást. Ezen beállítások megértése segít abban, hogy az M³-at úgy konfigurálja, hogy az tökéletesen megfeleljen a gyülekezet szükségleteinek.

A legtöbb beállítás ahhoz a profilhoz tartozik, amelyet éppen használ. Az M³ beállításaiban **Minden profil** jelöléssel ellátott néhány beállítást minden profil közösen használja: ha ezek közül egyet módosít, az minden profilnál módosul.

## Általános {#application-configuration}

### Alkalmazás megjelenítési nyelve {#display-language}

<!-- **Setting**: `localAppLang` -->

Válassza ki az M³ felületének nyelvét. Ez független a média letöltéséhez használt nyelvtől.

**Opciók**: Minden elérhető felületnyelv (angol, spanyol, francia stb.)

**Alapértelmezett**: angol

### Sötét mód {#dark-mode}

<!-- **Setting**: `darkMode` -->

Az M³ külső megjelenésének vezérlése.

**Opciók**:

- Automatikus váltás a rendszerbeállítások alapján
- Mindig használjon sötét módot
- Mindig használjon világos módot

**Alapértelmezett**: Automatikus

### A hét első napja {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Állítsa be, hogy a beállítások dátummezőiben, például a körzetfelvigyázó látogatásának dátumánál, melyik napot kell a hét első napjának tekinteni. Az ablak tetején lévő naptár mindig hétfőtől vasárnapig mutatja a heteket, az összejöveteli hetekhez hasonlóan.

**Opciók**: vasárnaptól szombatig

**Alapértelmezett**: hétfő

### Dátumformátum {#date-format}

<!-- **Setting**: `localDateFormat` -->

Az alkalmazásban a dátumok megjelenítéséhez használt formátum.

**Példa**: D MMMM YYYY

**Alapértelmezett**: D MMMM YYYY

### Automatikus indítás bejelentkezéskor {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Automatikusan indítsa el az M³ programot a számítógép indításakor.

**Alapértelmezett**: `false`

## Gyülekezeti összejövetelek {#congregation-meetings}

### Gyülekezet neve {#congregation-name}

<!-- **Setting**: `congregationName` -->

A gyülekezet neve. Ez szervezési és megjelenítési célt szolgál.

**Alapértelmezett**: Üres (a beállítás során kell megadni)

### Média nyelve {#meeting-language}

<!-- **Setting**: `lang` -->

A média letöltéséhez használt elsődleges nyelv. Ennek meg kell felelnie a gyülekezet összejövetelein használt nyelvnek.

**Opciók**: Az összes elérhető nyelv Jehova Tanúi hivatalos weboldaláról

**Alapértelmezett**: angol (E)

### Média másodlagos nyelve {#fallback-language}

<!-- **Setting**: `langFallback` -->

Egy másodlagos nyelv, amelyet akkor kell használni, ha az elsődleges nyelven nem áll rendelkezésre média.

**Opciók**: Az összes elérhető nyelv Jehova Tanúi hivatalos weboldaláról

**Alapértelmezett**: Nincs

### Helyi nyelvváltozat {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Néhány videó a média nyelvének egy regionális változatában is elérhető, például francia nyelvhez kanadai francia. Ez a beállítás választja ki ezt a változatot, és csak akkor látható, ha a média nyelvének van ilyen változata.

Ha egy videó elérhető a változatban, az M³ akkor használja, ha olyan hosszú, mint a szokásos: ilyenkor ugyanaz a film, csak a saját hangsávjával. Ha a kettő nem egyforma hosszú, a változat verziója a videó régebbi vagy újabb kiadása lehet, ezért az M³ megtartja a szokásosat, és narancssárga gombbal jelöli meg a videót a médialistában. Kattintson rá a két változat egymás melletti összehasonlításához, mindkettőből ugyanazokból a pillanatokból származó képekkel, és válassza ki, melyiket használja. Az M³ megjegyzi ezt a választást a videóhoz.

Ha a helyi változat ugyanaz a film (vagy kézzel választotta), az M³ először azt keresi meg, majd a média nyelvét, majd a média másodlagos nyelvét. Ellenkező esetben az M³ először a média nyelvén, majd a változatban, majd a média másodlagos nyelvén keres.

**Opciók**: Automatikus, a média nyelvének egyik változata vagy Semmi. Az Automatikus a számítógép régiójának változatát választja ki, az időzónája és regionális beállításai alapján. A számítógép helyét az M³ nem kérdezi le, és nem küldi sehová.

**Alapértelmezett**: Automatikus az új profiloknál, Nincs a beállítás megjelenése előtt létrehozott profiloknál

### Hét közbeni összejövetel napja {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

A nap, amikor a hét közbeni összejövetel megtartására kerül sor.

**Opciók**: vasárnaptól szombatig

**Alapértelmezett**: Nincs (a beállítás során kell megadni)

### Hét közbeni összejövetel időpontja {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

A hét közbeni összejövetel kezdési időpontja.

**Formátum**: HH:MM (24 órás formátum)

**Alapértelmezett**: Nincs (a beállítás során kell megadni)

### Hétvégi összejövetel napja {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

A hét azon napja, amikor a hétvégi összejövetel megtartásra kerül.

**Opciók**: vasárnaptól szombatig

**Alapértelmezett**: Nincs (a beállítás során kell megadni)

### Hétvégi összejövetel időpontja {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

A hétvégi összejövetel kezdési időpontja.

**Formátum**: HH:MM (24 órás formátum)

**Alapértelmezett**: Nincs (a beállítás során kell megadni)

### A körzetfelvigyázó látogatásának hete {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

A körzetfelvigyázó következő látogatásának hete.

**Formátum**: HH/NN/ÉÉÉÉ

**Alapértelmezett**: Nincs

### Emlékünnep dátuma {#memorial-date}

<!-- **Setting**: `memorialDate` -->

A következő emlékünnep dátuma.

**Formátum**: HH/NN/ÉÉÉÉ

**Alapértelmezett**: Automatikus, időszakos lekérés

### Az összejövetelek időpontjának módosítása {#meeting-schedule-changes}

Ezekkel a beállításokkal ideiglenes módosításokat végezhet az összejövetelek ütemezésében:

- **Az időpontváltozás dátuma**: Mikortól érvényes a változás
- **Az időpontváltozás csak egy hétre vonatkozik**: Ideiglenes vagy állandó-e a változás
- **Hét közbeni összejövetel új napja**: Az új nap, amelyen a hét közbeni összejövetelt tartják
- **Hét közbeni összejövetel új időpontja**: A hét közbeni összejövetel új kezdési időpontja
- **Hétvégi összejövetel új napja**: Az új nap, amelyen a hétvégi összejövetelt tartják
- **Hétvégi összejövetel új időpontja**: A hétvégi összejövetel új kezdési időpontja

### Az összejövetelek időpontjainak automatikus frissítése {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Ha ez a funkció engedélyezve van, az M³ rendszeresen ellenőrzi Jehova Tanúi hivatalos honlapját, hogy van-e változás a gyülekezeti összejövetelek napjában és időpontjában, és automatikusan frissíti az aktuális profilt.

Ez csak azoknál a profiloknál működik, amelyeket a gyülekezet-kereső segítségével adtak hozzá, és amelyek gyülekezetének nevét nem módosították kézzel. Ha a szinkronizálás a gyülekezet nevének megváltoztatása miatt lett letiltva, akkor az **Ütemezés szinkronizálásának engedélyezése** opcióval kapcsolhatja össze újra a profilt.

#### Ütemezés szinkronizálásának engedélyezése {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Újra összekapcsolja az aktuális profilt a gyülekezetkeresővel, hogy az összejövetelek napjának és időpontjának automatikus frissítése folytatódhasson. Csak akkor jelenik meg, ha a gyülekezet nevét kézzel módosították, mivel éppen ez szakítja meg a kapcsolatot.

#### Összejövetel ütemezésének frissítése {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Kézzel szinkronizálja az aktuális és a jövőbeli összejövetelek ütemezését a hivatalos honlapon szereplő információkkal.

### Segítség a Zoom beállításához a távoli résztvevők számára {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Aki a Zoomon keresztül tart programrészt, azt a tévén a Zoom ablakában látják, amely általában a médiamegjelenítés mögött rejtőzik: rejtse el a médiamegjelenítést, hogy megjelenjen. Az M³ minden összejövetel előtt megkérdezi, hogy tart-e aznap valaki programrészt a Zoomon keresztül (a hétvégi összejövetel előtt azt, hogy az előadó a Zoomon keresztül csatlakozik-e). Ha igen, segít előkészíteni a Zoom ablakát a tévén: egy pillanatra elrejti a médiamegjelenítést, hogy ellenőrizhesse, a Zoom ablaka a tévén van-e, és kitölti-e a teljes képernyőt, elmondja, hogyan teheti teljes képernyőre, ha nem (kattintson duplán a Zoom ablakának közepére), újra megjeleníti a médiamegjelenítést a Zoom ablaka fölött, megmutatja azokat a gombokat, amelyekkel elrejtheti és megjelenítheti, amikor a Zoom ablakát kell mutatni, végül pedig jelzi, amikor minden készen áll.

Ha a Zoomban a **Meeting window view** beállítás értéke **Dual window**, a Zoom egy második ablakban mutatja a résztvevőket, amely a tévén maradhat. Ha a [Zoom-értekezletkezelő](#zoom-meeting-manager) be van kapcsolva, az M³ ezenfelül Ön helyett áthelyezi ezt az ablakot a tévére, és teljes képernyőre teszi.

Az M³ összejövetelenként egyszer kérdez, a kezdés előtt valamivel több mint egy órától a kezdésig, és csak akkor, ha a médiamegjelenítés egy saját képernyőt tölt ki. A kérdés kikapcsolásához válassza a **Ne kérdezze többé**, majd a **Kikapcsolás** lehetőséget.

Az **Igen** után az M³ azt is megkérdezi, mely programrészeket tartják a Zoomon keresztül, és mindegyikhez hozzáad a médialistához egy **Médiamegjelenítés elrejtése** és egy **Médiamegjelenítés megjelenítése** lépést (lásd: [Zoomos programrészek lépései](/user-guide#zoom-part-steps)). A böngészőjében [ki is próbálhatja a Zoom beállítását](/zoom-display-setup-demo).

**Alapértelmezett**: `true`

## Média és lejátszás {#media-retrieval-and-playback}

### Korlátozott adatkapcsolat {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Ha korlátozott adatkapcsolattal rendelkezik, engedélyezze ezt a funkciót a sávszélesség-használat csökkentése érdekében.

**Alapértelmezett**: `false`

### Médiamegjelenítés {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

A médiamegjelenítés funkció engedélyezése. Ez szükséges a média második kijelzőn való megjelenítéséhez.

**Alapértelmezett**: `false`

#### Média-előnézet engedélyezése {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Kép vagy videó kivetítése közben mutassa a médiaablak élő előnézetét.

**Alapértelmezett**: `true`

#### Lejátszás megkezdése szüneteltetve {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

A lejátszás megkezdésekor a videókat szüneteltetett állapotba állítja.

**Alapértelmezett**: `false`

### Háttérzene {#settings-guide-background-music}

#### Zene engedélyezése {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Engedélyezi a háttérzenét.

**Alapértelmezett**: `true`

#### Zene automatikus indítása {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

A háttérzene automatikus elindítása az M³ indításakor, ha szükséges.

**Alapértelmezett**: `true`

#### A háttérzene leállítása az összejövetel előtt {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Hány másodperccel az összejövetel kezdete előtt kell leállítani a háttérzenét.

**Tartomány**: 0–300 másodperc

**Alapértelmezett**: 60 másodperc

#### Zene hangereje {#music-volume}

<!-- **Setting**: `musicVolume` -->

A háttérzene hangereje (1-100%).

**Alapértelmezett**: 100%

### Lejátszási és letöltési beállítások {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Halványítási átmenetek engedélyezése a médiaablaknál {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Engedélyezze az elsötétülést/kivilágosodást a médiaablak megjelenítésekor vagy elrejtésekor.

**Alapértelmezett**: `true`

#### A lejátszási sebesség szabályozásának engedélyezése {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Lehetővé teszi a hang- és videofájlok lejátszási sebességének módosítását a médiaelem helyi menüjéből.

**Alapértelmezett**: `false`

#### Logó elrejtése a médiaablakban {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Rejtse el a logót a médiaablakban.

**Alapértelmezett**: `false`

#### Maximális felbontás {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

A letöltött médiafájlok maximális felbontása.

**Opciók**: 240p, 360p, 480p, 720p, 1080p

**Alapértelmezett**: 720p

#### A nyomtatott média szerepeltetése {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

A nyomtatott kiadványokban szereplő média is bekerül a letöltött média közé.

**Alapértelmezett**: `true`

#### Lábjegyzetek kizárása {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Ha lehetséges, a lábjegyzetekben szereplő képek kimaradnak a letöltött médiából.

**Alapértelmezett**: `false`

#### További Őrtorony-tanulmányozási videók kizárása {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Kizárja azokat a további videókat, amelyekre az Őrtorony-tanulmányozás bekezdései hivatkoznak.

**Alapértelmezett**: `false`

#### A gyülekezeti bibliatanulmányozás videóinak kizárása {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Válassza ki azokat a kiadványokat, amelyekből hivatkozott videók ne jelenjenek meg a gyülekezeti bibliatanulmányozás alatt. Kereshet a kiadvány címe vagy rövidítése alapján.

**Alapértelmezett**: Walk Courageously With God (`wcg`)

#### Média kizárása a Tanítás füzetből {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Kihagyja a letöltésekből a Tanítás (th) füzetben szereplő médiát.

**Alapértelmezett**: `true`

### Feliratok {#subtitles}

#### Feliratok bekapcsolása {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Engedélyezi a feliratok megjelenítését a média lejátszásakor.

**Alapértelmezett**: `false`

#### Feliratok nyelve {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Feliratok nyelve (eltérhet a média nyelvétől).

**Opciók**: Az összes elérhető nyelv Jehova Tanúi hivatalos weboldaláról

**Alapértelmezett**: Nincs

### Gyorsítótár-kezelés {#cache-management}

#### Énekeskönyv videófájlok gyorsítótárba helyezése {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Az összes énekeskönyv-videó előzetes gyorsítótárba helyezése a jobb teljesítmény érdekében. Vegye figyelembe, hogy ez megnöveli a média gyorsítótárának méretét.

**Alapértelmezett**: `false`

#### Gyorsítótár helye {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Egyedi hely a gyorsítótárban tárolt médiafájlok tárolásához.

**Alapértelmezett**: A rendszer alapértelmezett helye

#### Automatikus gyorsítótár-törlés engedélyezése {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

A régi gyorsítótárfájlok automatikus törlése a lemezterület megtakarítása érdekében.

**Alapértelmezett**: `true`

### Pinyin énekek {#pinyin-song-titles}

#### Pinyin énekek előnyben részesítése {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Ha egy összejöveteli ének pinyin változata megtalálható a pinyin-énekek mappájában, az M³ a szokásos ének helyett azt használja.

**Alapértelmezett**: `false`

#### Pinyin-énekek mappája {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

A pinyin videós énekeket tartalmazó mappa (pl. `sjjm_s-Pi_CHS_066_r720P.mp4`). Ha az M³ talál az összejöveteli ének számának megfelelő pinyin-fájlt, a szokásos ének helyett azt játssza le.

**Alapértelmezett**: Üres

### Média exportálása {#settings-guide-media-export}

#### Automatikus exportálás engedélyezése {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

A médiafájlok automatikus exportálása egy megadott mappába.

**Alapértelmezett**: `false`

#### Auto-exportálási mappa {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

A mappa útvonala, ahová a médiafájlok automatikusan exportálásra kerülnek.

**Alapértelmezett**: Üres

#### Exportált fájlok átalakítása MP4-re {#convert-files-to-mp4}

**Beállítás**: `convertFilesToMp4`

Konvertálja az exportált médiafájlokat MP4 formátumba a jobb kompatibilitás érdekében.

**Alapértelmezett**: `false`

### Megosztott mappa (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Ezek a beállítások az **Integrációk** kategóriában találhatók.

Az M³ egy felhőtárhely-alkalmazás, például a Dropbox, a OneDrive, az iCloud Drive vagy a Google Drive által szinkronizált mappából is hozzá tud adni médiát az összejövetelekhez. Ez akkor hasznos, ha mások készítik elő a programrészeikhez tartozó médiát, és megosztják Önnel, vagy ha az M³-at több számítógépen is használják. Egy ezen a számítógépen vagy a hálózaton lévő mappa is megfelel.

Az M³ a megosztott mappán belül minden közelgő összejövetelhez létrehoz egy mappát, amelynek neve az összejövetel dátuma év-hónap-nap formában, majd a hét napja (például `2026-03-25 szerda`). Tegyen fényképeket, videókat, hangfájlokat vagy JW Library-lejátszási listákat egy összejövetel mappájába, és ezek automatikusan bekerülnek az adott összejövetel médialistájába. Ha egy másik napra szeretne fájlokat hozzáadni, hozzon létre neki egy ugyanígy elnevezett mappát. A megosztott mappában lévő minden más tartalmat az M³ figyelmen kívül hagy.

:::tip Tipp

Hozzon létre egy új mappát, amelyet csak erre használ, például „Összejöveteli média” néven, és a felhőtárhely-alkalmazásban állítsa be, hogy mindig ezen a számítógépen maradjon (ezt gyakran „offline is elérhető” beállításnak hívják), így a fájlok már az összejövetel kezdete előtt készen állnak.

:::

#### Média hozzáadása megosztott mappából {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

A megosztott mappába tett fájlok automatikus hozzáadása a megfelelő összejövetelhez.

**Alapértelmezett**: `false`

#### Megosztott mappa {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Az a mappa, amelyből az M³ a médiát hozzáadja. A beállítási varázsló felajánlja, hogy beállítja Ön helyett.

**Alapértelmezett**: Üres

#### Korábbi összejövetelek mappáinak törlése {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Ha egy hét véget ért, az adott hét dátummal ellátott mappái a bennük lévő fájlokkal együtt törlődnek, hogy a megosztott mappa rendezett maradjon. Mivel a mappa meg van osztva, ezek mindenki más számára is törlődnek, aki használja. Ha meg szeretné tartani őket, kapcsolja ki ezt a beállítást.

**Alapértelmezett**: `true`

## Összejöveteli időzítő {#meeting-timer}

### Összejöveteli időzítő engedélyezése {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Külön időzítőablakot engedélyez az összejövetel programrészeinek időméréséhez. Ez egy kísérleti funkció, amelyet csak akkor szabad engedélyezni, ha azt helyi szinten jóváhagyták.

**Alapértelmezett**: `false`

### Az időzítőablak viselkedése {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Beállíthatja, hogy az időzítőablak automatikusan megnyíljon-e, hogy a programot tartók időzítője alapértelmezés szerint felfelé számoljon vagy visszaszámoljon, hogy az óra 12 vagy 24 órás formátumot használjon, valamint hogy az időzítő aktuális értéke megjelenjen-e a műveleti panel időzítőgombján.

### Óra {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Válassza ki, hogyan mutassa az óra az időt az időzítőablakban és a távoli nézetben:

- **De./du. megjelenítése az órán**: a napszakot (de. vagy du.) is megjeleníti az idő mellett. Kapcsolja ki egy rövidebb óráért, amely csak az időt mutatja. Csak akkor érhető el, ha az óra 12 órás formátumot használ.
- **Másodpercek megjelenítése az órán**: megjeleníti az idő másodperceit, illetve az analóg órán a másodpercmutatót. A programrészek időzítője és a visszaszámlálások mindig mutatják a másodperceket.

Alapértelmezés szerint mindkettő be van kapcsolva.

Amikor a másodpercek láthatók, a **Kisebb másodpercek megjelenítése** beállítás kisebbé és halványabbá teszi őket, a percek mellett megemelve, hogy az óra és a perc kiemelkedjen. Alapértelmezés szerint ki van kapcsolva, és az analóg órát nem változtatja meg.

### Gyors hozzáférés az időzítőhöz {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Válassza ki, hogyan érhető el az időzítő a főablakból:

- **Gyorsvezérlők az időzítőgomb fölé víve az egeret**: ha a műveleti panel időzítőgombja fölé viszi az egeret, megjelenik az éppen mért programrész az Indítás, Szünet, Leállítás és Következő programrész gombokkal, a teljes időzítő felugró ablak megnyitása nélkül. Alapértelmezés szerint be van kapcsolva.
- **Időzítőpanel megjelenítése a főablakban**: az összejövetel programrészeinek teljes listája és az időzítő vezérlői a főablak jobb oldalán rögzített panelen maradnak, mindig szem előtt. Az ablak- és megjelenítési beállításokhoz a teljes felugró ablak továbbra is elérhető a műveleti panelről.

### A tanácsadás külön mérése {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

A bibliaolvasás és a „Fejlődjünk a szolgálatban” rész minden programrésze utáni egy perc tanácsadást külön programrészként méri. A tanácsadás az előtte lévő programrész alatt jelenik meg, a **Következő programrész** pedig a tanuló programrészétől a tanácsadásra, majd a következő programrészre lép. Így az elnök láthatja, mennyi van még hátra a percből, a tanuló saját ideje pedig továbbra is rögzül az időmérési jelentéshez, amelyben a tanácsadás külön sort kap.

A tanácsadás mindig egy percig tart. Az összejövetel ütemezése, a tervezett kezdési időpontok és az előrehaladást vagy lemaradást jelző kijelzés ugyanaz marad, mint amikor ez a beállítás ki van kapcsolva.

**Alapértelmezett**: `false`

### Távoli időzítő {#timer-remote}

A távoli időzítőből [távoli nézet](#remote-view) lett, saját szakasszal a Beállításokban: az időzítő mellett megjelenítheti az összejövetel kezdetéig tartó visszaszámlálást és a Zoomban felemelt kezeket. Azokban a profilokban, ahol a távoli időzítő be volt kapcsolva, a távoli nézet is be van kapcsolva, az időzítőt mutatja, ugyanazon a porton. A táblagépet egyszer kell párosítani egy kóddal (lásd: [Eszközök párosítása](#remote-view-pairing)).

### Az időzítő megjelenítési formátumai {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Válasszon analóg vagy digitális megjelenítési formátumot a pontos időhöz és a visszaszámláló időzítőkhöz. A visszaszámlálás figyelmeztető jelzése az utolsó percben fokozatosan figyelmeztető színűre változtathatja az analóg visszaszámláló gyűrűt.

Az **Analóg óra időívvel** visszaszámlálási formátum a programrészből hátralévő időt körcikkként mutatja egy analóg óra számlapján, a percmutatótól a tervezett befejezésig, így egyetlen pillantással látható a pontos idő és a hátralévő idő is. Az időtúllépés egy második körcikként jelenik meg az időtúllépés színében. Ez az összejövetel előtti visszaszámlálásra is vonatkozik, és felfelé számláló módban is működik.

### Összejöveteli visszaszámlálás és ütemezési állapot {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Visszaszámlálás megjelenítése a tervezett összejövetelek előtt, és igény szerint annak jelzése, hogy az összejövetel előrébb jár-e vagy le van-e maradva az ütemezéshez képest. Az összejöveteli visszaszámlálás csak az időzítő kijelzőjén jelenik meg, a médiamegjelenítésen nem.

### A késve kezdődő tanulmányozás lerövidítése {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

Visszaszámláló módban a gyülekezeti bibliatanulmányozás és az Őrtorony-tanulmányozás visszaszámlálása a tervezett befejezési időpontjukig tart, így a késve kezdődő tanulmányozás lerövidül, és az összejövetel mégis időben véget érhet. Egy 5 perc késéssel kezdődő tanulmányozás például 30 helyett 25 percet kap. Az időben vagy korábban kezdődő tanulmányozás megkapja a teljes idejét: sosem tart tovább a tervezettnél. A többi programrész mindig megkapja a teljes idejét.

E beállítás nélkül a tanulmányozás a teljes idejét kapja, bármennyivel később kezdődik is, hacsak nem módosítja a befejezési időpontját az időzítő felugró ablakában. Az ott módosított befejezési időpont mindig érvényes, akár be van kapcsolva ez a beállítás, akár ki.

**Alapértelmezett**: `false`

### Az időzítő megjelenése és az időtúllépés {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Testreszabhatja az időzítő szövegméretét és színeit, valamint beállíthatja az időtúllépés jelzéseit, például az eltérő színeket, a villogást, illetve azt, hogy felfelé számláló módban csak a túllépés mértéke jelenjen meg.

A lehető legnagyobb számjegyekhez **Az időzítő mérete** beállításnál válassza ezt: **Ablak kitöltése**. Az idő, a programrészek időzítője és a visszaszámlálás ekkor olyan nagy lesz, amekkorát az időzítőablak megenged, bármekkora is az ablak.

## Távoli nézet {#remote-view}

### Távoli nézet {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Bekapcsolva az M³ csak olvasható képernyőt tesz elérhetővé a helyi hálózaton egy pulpitusnál lévő táblagép vagy telefon számára, így az előadó látja az időt anélkül, hogy az a gyülekezet képernyőjén vagy a Zoom-megosztásban megjelenne. Minden vezérlő az M³-ban marad, és csak a [párosított eszközök](#remote-view-pairing) láthatják.

Mindennek, amit mutat, saját beállítása van:

- **Az összejöveteli időzítő megjelenítése**: az összejövetel alatt a mért programrész, a hátralévő idő és a túllépés. Csak akkor érhető el, ha az összejöveteli időzítő be van kapcsolva.
- **Visszaszámlálás megjelenítése az összejövetel kezdetéig**: az összejövetel előtt visszaszámlálás a kezdési időpontig, az összejöveteli ütemezés alapján. **A visszaszámlálás ennyi perccel előtte induljon** határozza meg, mikor jelenik meg.
- **A Zoomban felemelt kezek megjelenítése**: azok a Zoom-résztvevők, akiknek fel van emelve a kezük, abban a sorrendben, ahogy felemelték (Windows). Szürkén jelenik meg, amíg a Zoom-értekezletkezelő [kézfelemelés-segédje](#zoom-meeting-manager-hand-alert) nincs bekapcsolva, és egy hivatkozás vezet ahhoz a beállításhoz, amelyet előbb be kell kapcsolni.
- **A felemelt kezek megjelenítése mindig listában**: a felemelt kezeket a **Fókuszált elrendezés**, illetve kép vagy videó nélkül is az időzítő melletti számozott listában jeleníti meg, a nagy sárga kéz és a nevek sora helyett. Alapértelmezés szerint ki van kapcsolva. Csak akkor érhető el, ha **A Zoomban felemelt kezek megjelenítése** be van kapcsolva, a **Fókuszált elrendezés** pedig, amely mindig listázza őket, ki van kapcsolva.
- **A médiaablak megjelenítése** (béta): a médiaablakban látható képek és videók (lásd: [Médiaablak](#remote-view-media)).

Ha nincs más megjelenítendő, a képernyő a pontos időt mutatja. A **Képernyő ébren tartása** beállítással (alapértelmezés szerint bekapcsolva) az oldal ébren tartja az eszköz képernyőjét, amíg nyitva van, hogy a pulpitusnál lévő táblagép egy programrész közben ne záródjon le és ne sötétedjen el. Ez itt, az M³-ban állítható be, nem az eszközön. Ahol a böngésző ezt az oldal egyszerű HTTP-címén nem engedi, néma videót játszik le a képernyő bekapcsolva tartásához.

**Alapértelmezett**: `false`; bekapcsolva az időzítő, a visszaszámlálás (10 perccel előtte kezdve) és a felemelt kezek láthatók.

### Médiaablak (béta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

A médiaablakban látható képet vagy videót mutatja, így az előadó azt látja, amit a gyülekezet, videónál a hátralévő idővel. Éneknél a címét és a hátralévő időt mutatja. Az időzítő egy mellette lévő kártyára kerül, alatta a felemelt kezekkel, álló helyzetben tartott telefonon pedig minden egymás alá kerül. Ha semmi más nem látható, a média kitölti az egész képernyőt.

Az eszköz maga játssza le a fájlt, némítva, így ennek a számítógépnek nincs vele többletmunkája: a kép követi az M³-at, amikor nagyítják vagy mozgatják, a videó pedig akkor indul, amikor a médiaablakban valóban elindul, majd követi az M³ pozícióját és sebességét. Az eszköz az M³ órájához igazodik, és méri a hálózat késését, így a videó nem késik annyival, amennyi idő alatt az adat odaér; a kis eltérést kicsit gyorsabb vagy lassabb lejátszással hozza be, a fél másodpercnél nagyobbat pedig ugrással. Az M³ csak akkor szól az eszköznek, ha valami változik (lejátszás, szünet, leállítás, sebesség, ugrás egy másik pontra), és 5 másodpercenként ellenőrzi a videó pozícióját. A médiaablakban megjelenített weboldal nem jelenik meg az eszközön. Minden fájl csak a párosított eszközök számára érhető el, egy erre a célra létrehozott címen, amely megszűnik működni, amint a fájl már nem látható. Az az eszköz, amely nem tudja lejátszani a videó formátumát, ehelyett a címét és a hátralévő időt mutatja.

**Alapértelmezett**: `false`.

### Fókuszált elrendezés {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

A sima idő helyett egy nagy folyamatjelző gyűrűben mutatja az időt: kékeszöld, amíg bőven van idő, sárga az utolsó percben, majd piros a túllépés mértékével (`+02:18`). Mellette láthatók a felemelt kezek, a felemelésük sorrendjében, az első négy névvel, a többi pedig számmal, és minden új kéznél néhány másodpercre megjelenik egy „Kéz felemelve” sáv.

**Alapértelmezett**: `true`

### Eszközök párosítása {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Egy táblagépet vagy telefont egyszer párosítani kell, mielőtt láthatná a távoli nézetet; addig csak egy kódot kérő képernyőt lát. A műveleti panel távoli nézet gombja (vagy itt az **Eszköz párosítása**) megnyitja a távoli nézet felugró ablakát egy QR-kóddal, a megnyitandó címmel és egy 6 jegyű kóddal:

- Olvassa be a QR-kódot az eszköz kamerájával, és az eszköz azonnal párosítva lesz.
- Vagy nyissa meg a címet az eszköz böngészőjében, és írja be a kódot. A kód percenként változik, az előző pedig még egy percig működik.

A kódok csak addig működnek, amíg ez a felugró ablak nyitva van az M³-ban. Ha egy percen belül 5 hibás kódot írnak be, az eszköznek egy percet várnia kell, és az M³ figyelmezteti Önt, ha valaki tovább próbálkozik. A párosított eszközt ez a számítógép megjegyzi, és legközelebb magától csatlakozik. Ugyanez a felugró ablak felsorolja a párosított eszközöket és azt, hogy melyik csatlakozik éppen, és lehetővé teszi, hogy átnevezze őket, vagy elfelejtsen egyet, amelynek a kapcsolata ekkor azonnal megszakad. Az M³ elfelejti azt az eszközt, amely 90 napja nem csatlakozott.

Ha **A párosítási képernyő megjelenítése minden összejövetel előtt** be van kapcsolva, az M³ az összejövetelek napján magától megnyitja ezt a felugró ablakot a Zoom-lépések és az énekek ellenőrzése után, hacsak egy párosított eszköz aznap már nem csatlakozott.

iPaden vagy iPhone-on a Főképernyőhöz adott távoli nézet a Safaritól elkülönítve tárolja az adatait: onnan párosítsa, a kód beírásával.

**Alapértelmezett**: `true` (minden összejövetel előtt megjelenik)

### Port és hálózat {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

A hálózati port, amelyen a távoli nézet elérhető. Csak akkor módosítsa, ha egy másik program már használja. Az eszközön megnyitandó címek ez alatt a beállítás alatt láthatók, egy másolás gombbal, elöl azzal, amellyel ez a számítógép a hálózaton van (nem egy virtuális adapterével, például a WSL-ével, egy virtuális gépével vagy egy VPN-ével).

Ha az oldal ezen a számítógépen megnyílik, de a táblagépen nem, valószínűleg a Windows tűzfal blokkolja. A Windows csak egyszer kérdezi meg, hogy az M³ fogadhat-e kapcsolatokat, és ha ezt a kérdést elutasították, vagy az M³-at csak magánhálózatokon engedélyezték, miközben a számítógép hálózata nyilvános, akkor újabb kérdés nélkül továbbra is blokkolja. Windowson az M³ figyelmeztet erre a címek alatt, és az **Engedélyezés a Windows tűzfalban** gomb átengedi az oldalt, miután a Windows rendszergazdai engedélyt kért. A Microsoft Store-verzió a telepítéskor engedélyezi.

**Alapértelmezett**: `8787`

## Integrációk {#integrations}

Ebben a kategóriában találhatók a [megosztott mappa](#settings-guide-folder-monitoring) beállításai is, amelyekkel a Dropboxból, a OneDrive-ból, az iCloud Drive-ból vagy a Google Drive-ból adhat hozzá médiát.

### Zoom-integráció {#settings-guide-zoom-integration}

#### Zoom engedélyezése {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

A Zoom-értekezletekkel való integráció funkcióinak engedélyezése.

**Alapértelmezett**: `false`

#### Billentyűparancs a Zoom-képernyőmegosztáshoz {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

A Zoom-képernyőmegosztás elindításához használt billentyűparancs.

**Alapértelmezett**: Nincs

#### A médiaablak automatikus fókuszba helyezése {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

A Zoom-képernyőmegosztás elindítása után a médiaablak automatikusan fókuszba kerül. Erre általában nincs szükség, de egyes rendszereken segíthet, ha a médiaablak a képernyőmegosztás elindítása után rendszeresen elveszíti a fókuszt.

**Alapértelmezett**: `false`

### Zoom-értekezletkezelő {#zoom-meeting-manager}

A Zoom-értekezletkezelő (béta, csak Windowson) minden összejövetelnél Ön helyett kezeli a Zoom asztali alkalmazást. A beállítási segéd, amelyet a funkció bekapcsolásakor felajánl, végigvezeti Önt az egyes automatizálásokon.

#### Amikor az M³ vezérli a Zoomot {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

A Zoom nem kínál megfelelő automatizálási felületet, ezért az M³ az akadálymentesítési felületén keresztül vezérli a Zoom alkalmazást, ami az egér mozgatása nélkül működik, még akkor is, ha a Zoom elrejti az eszköztárát. A Zoom ugyanakkor egy pillanatra előtérbe hozza az ablakát, amikor az M³ megnyomja a gombjait, az egér pedig csak végső esetben mozdul meg, ha a Zoom semmilyen más módra nem reagál. Amikor az M³ vezérli a Zoomot, a saját ablakát egy „Az M³ vezérli a Zoomot” értesítéssel takarja le, amely megnevezi, mi történik, és **Az automatizálás megszakítása** gombot is tartalmazza. Ugyanez az értesítés jelenik meg a beállítási segéd ellenőrzései és az öntesztelés közben is. Egy globális billentyűparancs (alapértelmezés szerint `Ctrl+Alt+Escape`), amely csak egy automatizálás futása közben aktív, bárhonnan megszakítja azt, akkor is, ha a Zoom van fókuszban. A megszakítás azonnal leállítja az M³ műveletét; a Zoom ilyenkor félkész állapotban maradhat, ezért ellenőrizze.

**Alapértelmezett**: `Ctrl+Alt+Escape`

#### Kézfelemelés-segéd {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Összejövetel közben az M³ másodpercenként figyeli a Zoom résztvevőlistáját, hogy észlelje a felemelt kezeket. Amíg Ön a Zoomban megoszt, a Zoom elrejti az értekezletablakát, és vele a listát is: az M³ ilyenkor a Zoom megosztási eszköztáráról egy külön ablakban nyitja meg a listát, hogy tovább olvashassa. Amikor valaki felemeli a kezét, az M³ értesítésében egy kattintással feloldhatja a résztvevő némítását (**Némítás feloldása**), majd amikor befejezte a hozzászólást, egy újabb kattintással ismét némíthatja, és leengedheti a kezét (**Némítás és kéz leengedése**). A műveleti panel Zoom-gombja ugyanezekkel a gombokkal sorolja fel a felemelt kezeket. Minden művelet az adott résztvevő saját sorára vonatkozik a Zoomban, a pontos neve alapján; ha két résztvevőnek ugyanaz a neve, az M³ egyikükhöz sem nyúl.

Ha az [összejöveteli időzítő](#meeting-timer) engedélyezve van, az elnök számára az időzítő kijelzőjén is megjelenik egy nagy kéz a résztvevő nevével, az időzítő és a Zoom felugró ablakában pedig a **Kézfelemelés-jelzés** gombbal kézzel is megjeleníthető. Ehhez a részhez szükség van az időzítő kijelzőjére; az értesítések és a gombok nélküle is működnek.

A Zoom a saját nyelvén jelöli a felemelt kezeket, ezért az M³-nak először meg kell tanulnia, hogyan: miközben az értekezlet meg van nyitva a Zoomban, kattintson a **Beállítási segéd megnyitása** gombra, majd a felemelt kezek lépésénél a **Kezem felemelése és leengedése** gombra. Az M³ felemeli az Ön kezét, kiolvassa, hogyan jelöli ezt a Zoom a résztvevőlistában, és melyik menüpont engedi le, majd újra leengedi.

**Alapértelmezett**: `false`

#### Ablakelrendezés {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

Az M³ oda teheti a Zoom értekezletablakát és a saját főablakát a képernyőin, ahová szeretné. A beállítási segéd két lépésben kérdezi meg, hová, és ezeket az itteni **Elrendezés kiválasztása** gomb bármikor újra megnyitja:

1. A képernyők elhelyezkedését mutató térképen válassza ki a Zoom-értekezlet képernyőjét. A médiaablak által kitöltött képernyő soha nem választható. Ha a Zoom képernyője nem az, amelyen az M³ van, válassza ki, hogy a Zoom egymagában van-e rajta, vagy osztozik rajta az M³-mal (ilyenkor az M³ is oda kerül).
2. A képernyő valódi alakú rajzán húzza el az elválasztót, hogy felossza a képernyőt az M³ és a Zoom között. Az elválasztó a szokásos arányokhoz igazodik (fél, harmad, negyed és így tovább); szabad húzáshoz tartsa lenyomva az `Alt` billentyűt. Az elválasztó soha nem tesz egy ablakot kisebbé a legkisebb méreténél: a Zoomnak több hely kell, amíg a résztvevőlistája nyitva van. Álló helyzetű képernyőn a két ablak egymás alá kerül.

Amint az értekezlet megnyílik, az M³ megnyitja a Zoom résztvevőlistáját, ha ezt kérte, majd mindkét ablakot a helyére teszi. Attól kezdve a helyén tartja a Zoomot: amikor a Zoom magától elmozdítja vagy átméretezi az ablakát, képernyőmegosztás után vagy amikor a résztvevőlistája megnyílik vagy bezárul, az M³ visszahelyezi. Ha Ön mozgatja el vagy méretezi át a Zoomot, az M³ a következő összejövetelig ott hagyja, ahová tette. Valahányszor az M³ magától mozgatja el a Zoomot, egy értesítés jelzi ezt, két gombbal arra az esetre, ha ez zavarna: **A Zoom békén hagyása** az M³ újraindításáig leállítja, a **Kikapcsolás** pedig kikapcsolja az ablakelrendezést, amíg itt újra be nem kapcsolja. Amikor képernyőket csatlakoztatnak vagy eltávolítanak, az M³ újra elrendezi az ablakokat; ha a Zoom képernyője már nincs ott, a Zoom az M³ képernyőjén osztozik, és az M³ ezt jelzi Önnek.

Amíg a Zoom megosztja a médiaablakot, elrejti a saját értekezletablakát, a résztvevőlistával együtt. Ha **A résztvevőlista megjelenítése megosztás közben** be van kapcsolva, az M³ ilyenkor a Zoom résztvevőlistáját egy külön ablakban nyitja meg, a Zoom helyén, így továbbra is látja, ki emeli fel a kezét, hogy hozzászóljon. Ha bezárja, a következő megosztásig zárva marad; a Zoom magától bezárja, amikor a megosztás leáll, és az értekezletablaka visszakerül a helyére.

Ha a Zoomban a **Meeting window view** beállítás értéke **Dual window** (a Zoom régebbi verzióiban **Use dual monitors**), a Zoom megnyit egy második ablakot (amely a megosztott képernyőt vagy az előadót mutatja). Az M³ teljes képernyőre teszi a médiaablak képernyőjén, a médiaablak mögé: rejtse el a médiaablakot, hogy megjelenjen, például hogy lássa a résztvevőket.

Ha az **Illesztés a Windows-zal** be van kapcsolva, az M³ a Windows saját illesztésével egymás mellé illeszti a két ablakot, mintha a képernyő széleihez húzta volna őket, így a köztük lévő határ húzása mindkettőt átméretezi. Ehhez az M³ egy pillanatra előtérbe hozza mindkét ablakot.

A Zoom felugró ablakában lévő **Ablakok elrendezése** gomb bármikor mindent visszahelyez. Az ablakelrendezés számítógépenként tárolódik, mivel a számítógép képernyőitől függ.

**Alapértelmezett**: ki

### OBS Studio-integráció {#settings-guide-obs-integration}

#### OBS engedélyezése {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Az OBS Studio-integráció engedélyezése az automatikus jelenetváltáshoz.

**Alapértelmezett**: `false`

:::warning Fontos megjegyzés

**Hangbeállítás szükséges**: Az OBS Studio-integráció csak a képernyőmegosztást kezeli. Az OBS Studio használatakor az M³ által lejátszott média hangja **nem jut el automatikusan** a Zoom-résztvevőkhöz. Be kell állítania a Zoom Original Audio beállításait, vagy használnia kell a „Share Computer Sound” (Számítógép hangjának megosztása) funkciót, hogy az összejövetel résztvevői hallhassák a médiát. A hang beállításának részletes leírását a [Felhasználói útmutatóban](/user-guide#audio-configuration) találja.

**Megjegyzés**: A Zoom-integráció a Zoom saját képernyőmegosztását használja, amely az OBS Studio-integrációnál gördülékenyebben kezeli a hangot.

:::

#### OBS-port {#obs-port}

<!-- **Setting**: `obsPort` -->

Az OBS Studio WebSockethez való csatlakozás portszáma.

**Alapértelmezett**: Nincs

#### OBS-jelszó {#obs-password}

<!-- **Setting**: `obsPassword` -->

Az OBS Studio WebSocket-kapcsolat jelszava.

**Alapértelmezett**: Nincs

#### OBS-jelenetek {#obs-scenes}

Állítsa be, hogy mely OBS-jeleneteket szeretné különböző célokra használni:

- **Kamerajelenet**: A kamera, illetve a pulpitus képét mutató jelenet
- **Médiajelenet**: A média megjelenítésére szolgáló jelenet
- **Képjelenet**: Képek megjelenítésére szolgáló jelenet (például egy PIP (kép a képben) jelenet, amely egyszerre mutatja a médiát és az előadót)

#### Haladó OBS-beállítások {#obs-advanced-options}

- **Ne osszon meg automatikusan képeket**: A képek csak kézi indításra kerülnek megosztásra az OBS-ben
- **Gyors kapcsoló**: Az OBS-integráció gyors be- és kikapcsolásának engedélyezése
- **Jelenetváltás a média után**: A média lejátszása után automatikusan visszatér az előző jelenethez
- **Előző jelenet megjegyzése**: Megjegyzi az előző jelenetet és visszaállítja azt
- **Ikonok elrejtése**: Az OBS-hez kapcsolódó ikonok elrejtése a felületen
- **Felvételvezérlők**: Olyan vezérlők megjelenítése, amelyekkel az M³-ból elindítható és leállítható az OBS-felvétel

:::warning Fontos megjegyzés

**Hangbeállítás szükséges**: Az OBS Studio-integráció csak a videót, illetve a jelenetváltást kezeli. Az M³ média hangja **nem kerül automatikusan továbbításra** a Zoom vagy az OBS alkalmazásba. A videofolyam úgy működik, mint egy hang nélküli virtuális kamera, akárcsak egy webkamera. Be kell állítania a Zoom Original Audio beállításait, vagy használnia kell a „Share Computer Sound” (Számítógép hangjának megosztása) funkciót, hogy az összejövetel résztvevői hallhassák a médiát. A hang beállításának részletes leírását a [Felhasználói útmutatóban](/user-guide#audio-configuration) találja.

**Alternatíva**: Fontolja meg inkább a Zoom-integráció használatát, mivel az a Zoom saját képernyőmegosztását használja, amely gördülékenyebben kezeli a hangot.

:::

### Egyéni események {#custom-events}

#### Egyéni események engedélyezése {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Egyéni billentyűparancsok engedélyezése, amelyek egy adott esemény észlelésekor aktiválódnak (pl. a média lejátszásakor, szüneteltetésekor vagy leállításakor).

**Alapértelmezett**: `false`

#### Egyéni események billentyűparancsai {#custom-event-shortcuts}

##### Médialejátszás esemény billentyűparancsa {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

A média lejátszásakor aktiválódó billentyűparancs.

**Alapértelmezett**: Nincs

##### Média szüneteltetve esemény billentyűparancsa {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

A média szüneteltetésekor aktiválódó billentyűparancs.

**Alapértelmezett**: Nincs

##### Média leállítva esemény billentyűparancsa {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

A média leállításakor aktiválódó billentyűparancs.

**Alapértelmezett**: Nincs

##### Utolsó összejöveteli ének esemény billentyűparancsa {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Billentyűparancs, amely akkor aktiválódik, amikor az összejövetel utolsó éneke lejátszásra kerül.

**Alapértelmezett**: Nincs

### Összejövetel-felvételek {#meeting-recordings}

#### Külső felvételi alkalmazás integrációjának engedélyezése {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Megengedi, hogy az M³ billentyűparancsokkal vezéreljen egy külső felvételi alkalmazást. Ez nem az M³-on belül készít felvételt; a beállított billentyűparancsokat küldi el, amikor az Összejövetel-felvételek felugró ablakban a **Felvétel indítása** vagy a **Felvétel leállítása** gombra kattint.

Ez az opció el van rejtve, ha az OBS felvételi vezérlői engedélyezve vannak. Ha az OBS Studio programot használja, akkor inkább az OBS-integrációban található OBS-felvételi vezérlőket érdemes használni.

**Alapértelmezett**: `false`

#### Felvételi billentyűparancsok és mappa {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Állítsa be a felvétel elindításához szükséges billentyűparancsot, a felvétel leállításához szükséges opcionális billentyűparancsot, valamint azt a mappát, ahová a külső alkalmazás a felvételeket menti. Ha nem ad meg leállítási billentyűparancsot, az M³ az indítási billentyűparancsot használja újra. Ha egy mappa be van állítva, az M³ megjeleníti a mappa megnyitásához szükséges gombot.

## Felület és billentyűparancsok {#interface-shortcuts}

### Billentyűparancsok {#settings-guide-keyboard-shortcuts}

#### Billentyűparancsok engedélyezése {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Engedélyezze a testreszabható billentyűparancsokat a média vezérléséhez.

**Alapértelmezett**: `false`

#### Médiavezérlési billentyűparancsok {#media-control-shortcuts}

Billentyűparancsok beállítása a médialejátszáshoz:

- **Médiaablak**: Médiaablak megnyitása/bezárása
- **Előző média**: Ugrás az előző médiaelemre
- **Következő média**: Ugrás a következő médiaelemre
- **Szünet/Folytatás**: A média lejátszásának szüneteltetése vagy folytatása
- **Média leállítása**: A média lejátszásának leállítása
- **Zene be-/kikapcsolása**: Háttérzene be-/kikapcsolása

### További média hozzáadása gomb {#add-more-media-button}

#### „További média hozzáadása” gombbal rendelkező szakaszok {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Válassza ki, mely összejöveteli szakaszokban jelenjen meg saját gomb a saját média hozzáadásához, a felső eszköztár „Média hozzáadása” gombja mellett, amely mindig minden szakasznál működik.

**Alapértelmezett**: Nyilvános előadás, Keresztényi életünk, a körzetfelvigyázó látogatása és az egyéni szakaszok

#### Kompakt mód a média hozzáadása gombhoz {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

A szakaszfejlécekben csak ikon jelenjen meg a „További média hozzáadása”/„Ének hozzáadása” gombhoz. Ha ki van kapcsolva, a gomb elég hely esetén szöveget is mutat az ikon mellett.

**Alapértelmezett**: `true`

### Húzási fogantyú a médiaelemeken {#media-drag-handle}

#### Húzási fogantyú megjelenítése {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Kis fogantyú megjelenítése minden médiaelemen az átrendezéshez. A médiaelemek bárhol megfogva mindig átrendezhetők húzással; ez a beállítás csak azt befolyásolja, hogy maga a fogantyúikon megjelenik-e.

**Alapértelmezett**: `true`

### Médiajegyzetek {#media-notes}

#### Jegyzetek a médiaelemekhez {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Bármelyik médiaelemhez rövid jegyzetet adhat a menüjében található **Jegyzet hozzáadása** paranccsal: például azt a szót vagy kifejezést, amellyel az előadó a nyilvános előadás alatt jelzi, hogy meg kell jeleníteni egy képet vagy videót. A jegyzet az elem neve alatt jelenik meg, csak az M³-ban. Soha nem jelenik meg a médiamegjelenítésen vagy a távoli nézetben, soha nem kerül bele az exportált fájlok nevébe, és soha nem szerepel a hibajelentésekben. Magának az elemnek a neve nem változik. A beállítás kikapcsolása elrejti a jegyzeteket, de nem törli őket.

**Alapértelmezett**: `false`

### Nagyított képek {#image-zoom-pan}

Ha egy kép nagyítva van, a miniatűrje húzásával mozgathatja a képet. Ezek a beállítások segítenek pontosan oldalirányban vagy pontosan fel-le mozgatni, ami kézi húzással nehezen sikerül pontosan, főleg erős nagyításnál. Lásd: [Nagyítás és mozgatás](/user-guide#zoom-pan).

#### Nyilak megjelenítése a nagyított képeken {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Nyílgombok megjelenítése a nagyított kép miniatűrjének jobb felső sarkában, amíg az egérmutató rajta van, hogy egyenes vonalban mozgathassa a képet: fel, le, balra vagy jobbra. Kattintson egy nyílra egy kis elmozduláshoz, vagy tartsa lenyomva a folyamatos mozgatáshoz. A miniatűr húzása továbbra is működik. A nyilak az [előkészítő nézetben](/user-guide#prepare-media) is megjelennek a nagyított kép fölött.

**Alapértelmezett**: `false`

#### Nagyított képek egyenes vonalú mozgatása a Shift lenyomva tartásával {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Ha egy nagyított kép miniatűrjének húzása közben lenyomva tartja a Shift billentyűt, a kép csak oldalirányban vagy csak fel-le mozog, attól függően, hogy a húzás kezdete óta melyik irányba húzta leginkább. Ha felengedi a Shift billentyűt, a kép ismét szabadon mozgatható. A Shift + kattintás továbbra is médiaelemek egy tartományát jelöli ki, a Shift + egérgörgő pedig továbbra is a nagyításra szolgál. Ugyanígy működik, amikor egy képet az [előkészítő nézetben](/user-guide#prepare-media) húz.

**Alapértelmezett**: `false`

### Visszavonás {#undo}

#### Médialista módosításainak visszavonása {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Médiaelemek elrejtése, törlése vagy áthelyezése után az M³ néhány másodpercig egy értesítést jelenít meg a **Visszavonás** gombbal. Áthelyezésnek számít az elemek új sorrendbe vagy másik szakaszba húzása, valamint az **Áthelyezés szakaszba**, a **Felfelé mozgat**/**Lefelé mozgat** és a **Sorrend visszaállítása** is.

A médialistában a Ctrl+Z (Macen Cmd+Z) billentyűkombinációval is visszavonhatja a legutóbbi módosításait egyenként, legfeljebb az utolsó 20-at. A módosítások addig vonhatók vissza, amíg másik napra nem lép vagy profilt nem vált. Szövegmezőben a Ctrl+Z a szokásos módon a gépelést vonja vissza. Ha a Ctrl+Z-t hozzárendelte az M³ egyik [billentyűparancsához](#settings-guide-keyboard-shortcuts), az a billentyűparancs élvez elsőbbséget: használja helyette a **Visszavonás** gombot.

Ha a médialista időközben megváltozott, például mert frissült egy összejövetel médiája, és egy elem, amelyet a visszavonás visszahozna, már nincs meg, az M³ jelzi, hogy a módosítás már nem vonható vissza, és a listát változatlanul hagyja.

**Alapértelmezett**: `false`

### Összejövetel előtti/utáni gyorsműveletek {#before-after-meeting-quick-actions}

#### Összejöveteli gyorsműveletek megjelenítése {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Összejövetel előtti és utáni panel megjelenítése hasznos vezérlőkkel (háttérzene, felvétel), mindkettőhöz testreszabható ellenőrzőlistával.

**Alapértelmezett**: `true`

Az összejövetel előtti és utáni panel ellenőrzőlistáinak kategóriái és feladatai ugyanebben a beállításszakaszban kezelhetők: a gyülekezet igényei szerint hozzáadhat, átnevezhet, átrendezhet vagy törölhet kategóriákat és feladatokat.

## Haladó {#advanced-settings}

### Profilbeállítások átvitele {#profile-settings-transfer}

Exportálja az aktuális profil beállításait JSON-fájlba, vagy importáljon egy korábban exportált profilbeállítás-fájlt. Az importálás felülírja az aktuális profil beállításait.

### Pontos idő {#correct-time}

<!-- **Setting**: `correctClock` -->

Ha ennek a számítógépnek az órája 30 másodperc és 15 perc közötti értékkel késik vagy siet, az M³ helyette a pontos időt veszi alapul, amelyet az interneten ellenőriz, és erről tájékoztatja Önt. Az összejövetelig tartó visszaszámlálás, az összejöveteli időzítő, a háttérzene, a Zoom-automatizálások és a távoli nézet mind ezt követi. Önnek nincs teendője, és az M³ soha nem állítja át a számítógép óráját.

Ha az óra ennél többet téved, akkor a dátum, az idő vagy az időzóna rosszul van beállítva: az M³ ilyenkor tájékoztatja Önt, és a számítógép óráját veszi alapul. Internetkapcsolat nélkül az M³ szintén a számítógép óráját veszi alapul.

Ezt a beállítást minden profil közösen használja, ezért a **Minden profil** jelölés látható rajta. Az M³ beállításaiban a **Globális beállítások** kártyán található.

**Alapértelmezett**: `true`

### Veszélyes zóna {#danger-zone}

:::warning Figyelmeztetés

Ezeket a beállításokat csak akkor módosítsa, ha tisztában van azok következményeivel.

:::

Az alábbi grafikus gyorsítási beállítást minden profil közösen használja, ezért a **Minden profil** jelölés látható rajta. Az M³ beállításaiban a **Globális beállítások** kártyán található.

#### Alap-URL {#base-url}

<!-- **Setting**: `baseUrl` -->

A kiadványok és média letöltésére használt fő domain.

**Alapértelmezett**: `jw.org`

#### Grafikus gyorsítás {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Válassza ki, hogyan használja az M³ a GPU-t ezen a számítógépen. Ez egy számítógépszintű beállítás, nem profilonkénti, és a módosítása újraindítást igényel. Biztonságos módosítani: válassza azt a módot, amelyik a legjobban működik ezen a számítógépen.

**Opciók**:

- **Teljes gyorsítás**: mindent a GPU rajzol és dekódol. Ez nyújtja a legjobb teljesítményt; akkor használja, ha nem tapasztal grafikai problémákat.
- **Szoftveres felület, hardveres videó**: a felületet a CPU rajzolja, míg a videó dekódolása és megjelenítése a GPU-n marad. A videó folyamatos marad, de a görgetés és az ablakok mozgatása lassabb lehet. Ez a javasolt megoldás grafikai hibák, villogás vagy fekete képernyők esetén.
- **Teljesen szoftveres**: egyáltalán nem használ GPU-t. A leglassabb lehetőség videóhoz; csak akkor használja, ha a többi mód továbbra is problémákat mutat.

**Alapértelmezett**: Teljes gyorsítás

#### Hardveres gyorsítás emlékeztető elrejtése {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Elrejti az emlékeztetőt, hogy szoftveres grafikus mód aktív. Az emlékeztető a grafikai beállításra mutat, ahol a gyorsítás újra bekapcsolható.

**Alapértelmezett**: `false`

#### Média lekérésének letiltása {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Teljesen letiltja a média automatikus letöltését. Ezt csak olyan profilokhoz használja, amelyeket különleges eseményekhez vagy egyéb egyedi célokra használ.

**Alapértelmezett**: `false`

## Tippek az optimális konfigurációhoz {#configuration-tips}

### Új felhasználók számára {#new-users}

1. Az alapbeállítások megadásához kezdje a beállítási varázslóval
2. Kapcsolja be a „Médialejátszás engedélyezése” beállítást a bemutatási funkciók eléréséhez
3. Állítsa be pontosan az összejövetelek ütemezését
4. Állítsa be az OBS-integrációt, ha hibrid összejöveteleket tart

### Haladó felhasználók számára {#advanced-users}

1. Használjon megosztott mappát, ha felhőtárhelyről, például a Dropboxból vagy a OneDrive-ból szeretne médiát hozzáadni
2. Engedélyezze a média automatikus exportálását biztonsági mentés céljából
3. A hatékony működéshez konfigurálja a billentyűparancsokat
4. Konfigurálja a Zoom-integrációt az automatikus képernyőmegosztáshoz

### Teljesítményoptimalizálás {#performance-optimization}

1. A jobb teljesítmény érdekében helyezze gyorsítótárba az énekeskönyv videófájljait
2. Használja az igényeinek megfelelő maximális felbontást
3. Konfigurálja a gyorsítótár automatikus törlését, hogy tárhelyet takarítson meg
4. Korlátozott adatforgalom esetén fontolja meg a korlátozott adatkapcsolat beállítását

### Hibaelhárítás {#settings-guide-troubleshooting}

- Ha a média nem töltődik le, ellenőrizze az összejövetel ütemezésének beállításait
- Ha az OBS-integráció nem működik, ellenőrizze a port és a jelszó beállításait
- Ha gyenge a teljesítmény, próbálja meg engedélyezni az extra gyorsítótárat vagy csökkenteni a felbontást
- Ha nyelvi problémák merülnek fel, ellenőrizze mind a kezelőfelület, mind a média nyelvi beállításait
- Ha a Zoom-résztvevők nem hallják a média hangját, állítsa be a Zoom Original Audio beállításait, vagy használja a „Share Computer Sound” (Számítógép hangjának megosztása) funkciót
- **Tipp**: Az egyszerűbb hangkezelés érdekében fontolja meg a Zoom-integráció használatát az OBS Studio helyett
