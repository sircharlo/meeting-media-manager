# Összejövetel lebonyolítása {#run-a-meeting}

Teendők az összejövetel előtt, alatt és után, abban a sorrendben, ahogy szükség lesz rájuk.

## Az összejövetel előtt {#before}

Nyissa meg az M³-at jó előre, például fél órával korábban, hogy legyen ideje pótolni, ami esetleg hiányzik. Az összejövetel napjánál nyílik meg.

1. **Nézze át a listát.** Minden elemnél látható a képe és a lejátszás gombja. Ha az M³ azt jelzi, hogy valami hiányzik, [itt találja a teendőket](/fix-a-problem#media-missing).
2. **Nézzen rá a tévére.** Az éviszövegnek kell rajta lennie.
3. **Hagyja szólni a zenét.** A háttérzene az összejövetel előtt magától elindul, és közvetlenül a kezdés előtt leáll. Az ablak alján lévő gombján látható a hátralévő idő.
4. **Menjen végig az ellenőrzőlistán.** Az M³ egy panelen mutatja, mi a teendő még az összejövetel előtt. [A feladatokat módosíthatja](/settings-guide#before-after-meeting-quick-actions), hogy megfeleljenek a saját termüknek.

## Valaminek a megjelenítése {#show}

Kattintson egy elem lejátszás gombjára. Azonnal megjelenik a tévén.

<AppPicture name="main-window" />

- **Egy videó vagy ének** végén újra az éviszöveg jelenik meg. Ha hamarabb szeretné befejezni, kattintson a leállítás gombra.
- **Egy kép** addig marad látható, amíg le nem állítja, vagy meg nem jeleníti a következő elemet.
- **Kép nagyításához** használja a miniatűrjén lévő gombokat, vagy tartsa lenyomva a **Ctrl** billentyűt, és görgessen az egérrel. Ezután a miniatűr húzásával mozgathatja a képet.

Ha a billentyűzettel szeretne az elemek között lépkedni, lejátszani, szüneteltetni és leállítani, kapcsolja be a [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) beállítást, és válassza ki a billentyűket. Ezek akkor is működnek, ha egy másik program van előtérben.

## A médiamegjelenítés elrejtése {#hide}

Ha azt szeretné megmutatni a tévén, ami az M³ mögött van, például a Zoom ablakát, kattintson az ablak alján a képernyőt ábrázoló gombra, majd a `app:hide-media-display` gombra. Ugyanezzel a gombbal hozhatja vissza az éviszöveget.

Ha valaki a Zoomon keresztül mutat be egy programrészt, [az M³ még többet tud segíteni](/zoom-obs#remote-part).

## A weboldal bemutatása {#website}

1. A bal oldalon kattintson a `app:titles.presentWebsite` gombra.
2. Kattintson a `app:open-website` gombra. A weboldal külön ablakban nyílik meg, amelyet csak Ön lát.
3. Lépjen arra az oldalra, amelyikre szüksége van.
4. Kattintson a `app:start-mirroring` gombra. A tévén most ez az ablak látható, egy nagy, könnyen követhető mutatóval.
5. Ha végzett, kattintson a `app:stop-mirroring` gombra.

Csak Jehova Tanúi hivatalos weboldalát lehet bemutatni.

## Az összejövetel után {#after}

A záróima után indítsa el újra a zenét az M³ által megjelenített gombbal vagy az ablak alján lévő zene gombbal. Egy második ellenőrzőlista segít, hogy mindent rendben hagyjon a teremben.

## Az összejövetel felvétele {#record}

Az M³ maga nem készít felvételt, de el tudja indítani és le tudja állítani az erre szolgáló programot:

- **OBS Studio**: kapcsolja be ezt a beállítást: [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls).
- **Másik program**: kapcsolja be az [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration) beállítást, majd adja meg a felvételt elindító és leállító billentyűparancsokat.
