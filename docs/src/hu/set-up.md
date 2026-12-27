# Az M³ beállítása a teremben {#set-up}

Körülbelül tíz percet vesz igénybe. Legyen kéznél a gyülekezete neve, és először csatlakoztassa a tévét vagy a projektort.

## Az M³ telepítése {#install}

[Töltse le az M³-at](/download) arra a számítógépre, amely a médiát megjeleníti, majd nyissa meg. Ha a számítógépet többen használják saját fiókkal, minden felhasználó számára telepítse az M³-at.

## Válaszoljon a kérdéseire {#first-questions}

Az első megnyitáskor az M³ feltesz néhány kérdést. Később bármelyik választ módosíthatja a [beállításokban](/settings-guide).

1. **Az M³ nyelve**: a gombok és a menük nyelve. Ez eltérhet a média nyelvétől.
2. **A profil típusa**: gyülekezethez válassza a `app:regular` lehetőséget. Az `app:other` típus kongresszushoz vagy iskolához való, ahol minden médiát Ön ad hozzá.
3. **A gyülekezete**: kattintson a `app:congregation-lookup` gombra, és írja be a nevét és a települését. Az M³ ezután kitölti a nyelvét, valamint az összejövetelek napját és idejét. Ha nem találja a gyülekezetet, írja be ezeket Ön.
4. **A média nyelve**: a videók, az énekek és a képek nyelve.
5. **Az összejövetelek napja és ideje**: ellenőrizze őket, mert az M³ ezek alapján készíti elő a médiát, a zenét és a visszaszámlálást.
6. **Az énekeskönyv videói**: ha mindet előre letölti, hamarabb elkészül az egyes hetek médiája. Ehhez néhány gigabájttal több hely kell a lemezen.
7. **Megosztott mappa**: válaszoljon igennel, ha a gyülekezete a Dropboxban, a OneDrive-on, az iCloud Drive-on vagy a Google Drive-on tárolja az összejövetelekhez szükséges fájlokat. [Így működik](/add-media#shared-folder).
8. **Zoom és OBS Studio**: válaszoljon igennel arra, amelyiket a teremben használják, vagy állítsa be később. [Melyikre van szüksége?](/zoom-obs)

Az M³ ezután letölti a következő összejövetelek médiáját.

## A média megjelenítése a tévén {#tv}

1. A számítógép kijelzőbeállításaiban állítsa be, hogy a tévé vagy a projektor **kiterjessze** az asztalt, ne pedig megkettőzze.
2. Az M³-ban kattintson az ablak alján a képernyőt ábrázoló gombra.
3. Az `app:window-type` alatt válassza a `app:full-screen` lehetőséget. Ha kettőnél több képernyő van, azt is válassza ki, amelyiken a média megjelenjen.

<AppPicture name="media-display" />

A tévén most az éviszöveg látható. Két elem között mindenki ezt látja.

Ha nincs ilyen gomb, kapcsolja be a [`app:enableMediaDisplayButton`](/settings-guide#media-display-button) beállítást.

## Adja meg azokat a dátumokat, amelyeket az M³ nem tudhat {#dates}

A beállításokban, a `app:congregationMeetings` alatt:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): azon a héten az M³ keddre teszi át a hét közbeni összejövetelt, és kihagyja a gyülekezeti bibliatanulmányozást és a záróénekeket.
- [`app:memorialDate`](/settings-guide#memorial-date): az M³ előkészíti az emlékünnep alatt megjelenítendő képet.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): az összejövetelek új napja vagy ideje, ettől a dátumtól kezdve. Ha csak egyetlen hétről van szó, kapcsolja be ezt is: `app:meetingScheduleChangeOnce`.

## Próbálja ki az összejövetel előtt {#try-it}

1. Nyissa meg a következő összejövetel napját. A médiának már ott kell lennie, figyelmeztetések nélkül.
2. Játsszon le egy videót, és ellenőrizze a képet a tévén és a hangot a teremben.
3. Jelenítsen meg egy képet, majd állítsa le. Ekkor újra az éviszövegnek kell megjelennie.
4. Ha a Zoomot is használják, kérdezzen meg valakit, aki otthon van, hogy látja és hallja-e a videót.

## Több gyülekezet vagy számítógép {#more}

- **Több gyülekezet vagy csoport**: kattintson a bal alsó sarokban a `app:titles.profileSelection` gombra. Mindegyiknek saját profilja van, saját összejövetelekkel és beállításokkal.
- **Másik számítógép**: a beállításokban, a `app:advanced` alatt válassza a `app:export-profile-settings` lehetőséget. A másik számítógépen már az első kérdésnél válassza a `app:import-profile-settings` lehetőséget.
- **Beállítások, amelyeket nem szabad módosítani**: a `app:advanced` alatt a [`app:settings-pin-title`](/settings-guide#settings-pin).

## Macen {#mac}

A weboldal bemutatásához az M³-nak engedélyre van szüksége a képernyő felvételéhez. Ha a tévé közben fekete marad, pedig egy frissítés előtt még működött:

1. Nyissa meg a Macen a **Rendszerbeállítások** alkalmazást, majd az **Adatvédelem és biztonság**, végül a **Képernyőfelvétel** részt.
2. A mínusz gombbal távolítsa el az M³-at a listáról, majd a plusz gombbal adja hozzá újra.
3. Nyissa meg újra az M³-at.
