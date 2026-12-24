# Kasutusjuhend {#user-guide}

See põhjalik kasutusjuhend aitab sul omandada kõik M³ funktsioonid, alates põhilistest seadistustest kuni keerukate meedia esitamise tehnikateni.

## Alustamine {#getting-started}

### Lae alla ja installi {#download-and-install}

Laadi uusim versioon alla [allalaadimise lehelt](download). See soovitab sinu seadmele parima versiooni ja näitab viimast versiooni.

### Esimene käivitus {#first-launch}

Kui käivitad M³ esimest korda, juhendab sind seadistusviisard, mis konfigureerib sinu koguduse jaoks olulised seaded:

1. **Vali oma kasutajaliidese keel** – see määrab, millises keeles kuvatakse M³ menüüd ja nupud
2. **Vali profiili tüüp** – vali „Regulaarne“ tavapäraseks koguduse kasutamiseks või „Muu“ erakorraliste sündmuste jaoks
3. **Koguduse andmete konfigureerimine** – Sisesta oma koguduse andmed või kasuta automaatset otsingufunktsiooni
4. **Koosolekute ajakava seadistamine** – seadista oma nädala keskel ja nädalavahetusel toimuvate koosolekute ajad
5. **Valikulised funktsioonid** – OBS-i koostöö, taustamuusika ja muude täiustatud funktsioonide konfigureerimine

:::tip Nõuanne

Võta seadistamiseks aega - kuid saad seadeid alati hiljem menüüs „Seaded“ muuta.

:::

### Kasutajaliidese ülevaade {#main-interface}

M³ kasutajaliides koosneb mitmest põhivaldkonnast:

- **Navigatsioonimenüü** – juurdepääs erinevatele osadele ja seadistustele
- **Kalendri vaade** – sirvi meediat kuupäeva järgi
- **Meedialoend** – valitud kuupäevade meedia vaatamine ja haldamine
- **Tööriistariba** – kiire juurdepääs tavalistele funktsioonidele
- **Staatusriba** – Näitab allalaadimise edenemist, taustamuusika ja OBS Studio ühenduse staatust

## Põhimeedia haldus {#user-guide-media-management}

### Kalendri vaate mõistmine {#calendar-view}

Kalendri avamiseks klõpsa akna ülaosas oleval kuupäeval. See näitab kõiki nädalaid, mille jaoks M³ meediat ette valmistab, alates praegusest:

- **Nädalad** – iga rida on üks nädal esmaspäevast pühapäevani koos selle kuupäevadega ja nimega „See nädal“, „Järgmine nädal“, „2 nädala pärast“ ja nii edasi
- **Koosolekute päevad** – koosolekupäevad on olekust sõltuvalt värvitud: rohelised, kui nende meedia on valmis, oranžid, kui see pole veel valmis, ja punased, kui seda ei õnnestunud alla laadida. Päevad, millele oled ise meediat lisanud, on lillad. Kalendri all olev legend selgitab värve
- **Erilised nädalad** – ringkonnaülevaataja külastuse ajal ja mälestusõhtu nädalal saavad selle nädala koosolekupäevad nädala värvi ning nädala nimi on kirjas selle kuupäevade all. Akna ülaosas kuupäeva kõrval olev silt näitab, mis on valitud päeval teisiti
- **Klaviatuur** – päevade vahel liikumiseks kasuta nooleklahve ja päeva valimiseks Enter-klahvi

### Meedia organiseerimine {#organizing-media}

M³ korraldab meedia automaatselt koosoleku tüübi ja jaotise järgi:

- **Koosoleku jaotised** – Meedia on rühmitatud koosoleku osade järgi (avalik kõne, Aarded Jumala sõnast jne)
- **Kohandatud jaotised** – võid luua kohandatud jaotised täiendavate meediafailide jaoks, kui sellel konkreetsel päeval ei ole ühtegi koosolekut plaanis
- **Käsitsi sorteerimine** – lohista meediaelemendid soovitud järjekorda või taasta vajaduse korral algne järjekord
- **Võta tagasi** – Lülita seadetes sisse **Meedialoendi muudatuste tagasivõtmine**, et võtta meedia peitmine, kustutamine või liigutamine tagasi nupuga **Võta tagasi**, mida M³ näitab mõne sekundi jooksul, või klahvidega Ctrl+Z (Macis Cmd+Z)
- **Kordus** – ühe meediaelemendi kordamine või jaotises olevate elementide kordamine, kuni taasesitus käsitsi peatatakse
- **Märkmed operaatorile** – Kui seadetes on **Meediaelementide märkmed** sisse lülitatud, lisa meediaelemendile selle menüüst lühike märge, näiteks sõna, mille kõneleja ütleb, kui on aeg seda näidata. Märge on näha elemendi nime all ainult M³-s: kuulajad ei näe seda kunagi

### Peidetud ja puuduvad meediaelemendid {#hidden-and-missing-media}

Meediafailid saab koosolekute nimekirjast peita, ilma et automaatselt alla laaditud faile kustutataks. Kui meedia on kogemata peidetud, kasuta valitud päeva puhul funktsiooni **Näita peidetud meediafaile** või võta peitmine kohe tagasi, kui **Meedialoendi muudatuste tagasivõtmine** on sisse lülitatud.

Kui M³ teatab puuduvatest materjalidest, kontrolli esmalt, kas need peaksid saadaval olema lähemalt koosoleku kuupäevale. Võid puuduva elemendi lisada ka käsitsi menüüvaliku **Lisa meediafail** kaudu või lohistades selle meedialoendisse.

## Meedia esitlemine {#media-presentation}

### Meedia mängija avamine {#opening-media-player}

Meedia esitamine koosoleku ajal:

1. Vali kuupäev ja meedia, mida soovid esitada
2. Klõpsa nuppu „Esita“ või kasuta klaviatuuril kiirklahvi
3. Meedia hakkab mängima meediaaknas
4. Kasuta juhtnuppe meedia esitamiseks, peatamiseks või navigeerimiseks

### Meediamängija juhtimispaneel {#media-player-controls}

Meediamängija pakub põhjalikke juhtnuppe:

- **Esita/Peata** – Alusta või peata meedia taasesitust
- **Peata** – Peata taasesitus

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Suumimine/nihutamine** – Suumimiseks hoia all Ctrl- või Shift-klahvi ja keera hiirerullikut või kasuta puuteplaadil näpistusžesti, seejärel lohista nihutamiseks (piltide puhul; sirgjooneliseks liigutamiseks vt [Suurenda ja liiguta](#zoom-pan))
- **Reaalajas eelvaade** – Kui see on sisse lülitatud, kuvatakse peaaknas vaatajaskonna meediaakna eelvaade
- **Taasesituskiirus** – Kui see on seadetes sisse lülitatud, saad meediaelemendi kontekstimenüüst reguleerida heli ja video taasesituskiirust

### Täiustatud esitlusfunktsioonid {#advanced-presentation}

#### Kasutaja määratud ajastus {#custom-timing}

Määra videotele ja helifailidele kohandatud algus- ja lõpuajad, et ekraanil esitataks neist ainult osa. Seda tehakse ettevalmistusvaates (vt [Meedia ettevalmistamine enne näitamist](#prepare-media)):

1. Klõpsa kestusel, mis asub elemendi pisipildi vasakus ülanurgas, või vali selle menüüst **Valmista ette**
2. Määra algus ja lõpp: lohista rohelise riba käepidemeid, sisesta ajad või mine õigele kaadrile ja klõpsa **Alusta siit** või **Lõpeta siin**
3. Sulge vaade. Muudatused rakenduvad kohe: **Võta muudatused tagasi** taastab selle, mis elemendil oli vaate avamisel, ja **Lähtesta** esitab jälle kogu faili

Seejärel näitab pisipildil olev kestus algus- ja lõpuaega.

#### Suurenda ja liiguta {#zoom-pan}

Piltide puhul:

- **Suurenda/vähenda** – Hoia all Ctrl- või Shift-klahvi ja keera hiirerullikut, kasuta puuteplaadil näpistusžesti või pisipildi suuminuppe
- **Nihuta** – Kui pilt on suurendatud, klõpsa ja lohista pisipilti, et pilti liigutada (üksuse ümberjärjestamiseks lohista rea ülejäänud osa)
- **Liiguta sirgjooneliselt** – Suurendatud pildi liigutamiseks täpselt külgsuunas või üles-alla lülita jaotises Kasutajaliides & kiirklahvid sisse üks neist seadetest või mõlemad:
  - [**Hoia all Shift-klahvi, et liigutada suurendatud pilte sirgjooneliselt**](/settings-guide#enable-image-pan-axis-lock): hoia pisipildi lohistamise ajal all Shift-klahvi ja pilt liigub ainult selles suunas, kuhu sa seda kõige rohkem lohistad
  - [**Näita suurendatud piltidel nooli**](/settings-guide#show-image-pan-buttons): kui viid hiirekursori pisipildi kohale, ilmuvad selle paremasse ülanurka nooled. Klõpsa ühel neist, et selles suunas veidi liikuda, või hoia seda all, et liikumist jätkata
- **Lähtesta suurendus** – Ühe klõpsuga algvaatele

#### Meedia ettevalmistamine enne näitamist {#prepare-media}

Video, helifaili või pildi saab peaaknas valmis seada enne, kui keegi seda näeb. Vali selle menüüst (nupp **…** või paremklõps sellel) **Valmista ette** või klõpsa selle pisipildil olevale kestusele. Avanev vaade on tähistatud sildiga **Pole eetris** ja rohelise katkendjoonega raamiga: miski selles ei jõua meediaaknasse ja videod mängivad seal ilma helita.

Videote ja helifailide puhul:

- **Ajariba** – Lohista seda, et leida meediast soovitud koht
- **Eelmine/järgmine kaader** – Liigu noolenuppudega või klahvidega **←** ja **→** ühe kaadri kaupa tagasi või edasi (hoia all **Shift**-klahvi, et liikuda ühe sekundi võrra). Helifailid liiguvad selle asemel vähehaaval
- **Roheline riba** – Osa, mida ekraanil esitatakse. Lohista selle käepidemeid, et muuta algust või lõppu, ja meedia näitab, kus need asuvad. Fookuses olev käepide liigub klahvidega **←** ja **→** ühe kaadri võrra (**Shift**-klahviga ühe sekundi võrra)
- **Alusta siit / Lõpeta siin** – Määra praegune asukoht kohaks, kus meedia ekraanil algab või lõpeb
- **Algus- ja lõpuväljad** – Sisesta täpne aeg, näiteks `1:05.5` (või `65.5` sekundit), ja vajuta **Enter**-klahvi. Kui algus on pärast lõppu, esitatakse fail lõpuni, ja kui lõpp on enne algust, esitatakse see algusest. Aeg, mida meedias olla ei saa, taastatakse
- **Kestus** – Kui kaua meediat ekraanil esitatakse. **Lähtesta** esitab jälle kogu faili
- **Kaadrisagedus** – Kuni videot pole selles vaates hetke esitatud, eeldab M³, et sellel on 24 kaadrit sekundis. Esita seda korraks ja kaadrinupud liiguvad täpselt ühe selle enda kaadri kaupa

Muudatused rakenduvad kohe ja pisipildil olev kestus muutub kaasa. **Võta muudatused tagasi** taastab alguse, lõpu, suurenduse ja nihke, mis elemendil oli vaate avamisel. Kui fail puudub, saab selle algust ja lõppu siiski määrata, sisestades need või rohelise riba abil.

Pilte saab suurendada hiirerulliku, puuteplaadi näpistusžesti või suuminuppudega ja pilti saab liigutada seda lohistades. Pildi pisipilt muutub kaasa ja pärast pildi näitamist ka meediaaken. Kui suurendatud piltide sirgjoonelise liigutamise seaded on sisse lülitatud (vt [Suurenda ja liiguta](#zoom-pan)), on nooled ka siin suurendatud pildi paremas ülanurgas ning Shift-klahvi all hoidmine lohistamise ajal hoiab pildi liikumas ainult külgsuunas või üles-alla.

**Näita ekraanil** sulgeb vaate ja näitab elementi, täpselt nagu selle esitamisnupp. See pole saadaval, kui video või helifail mängib: peata see kõigepealt. Elementi, mis on parasjagu ekraanil, ei saa ette valmistada, sest selle muudatused oleksid kohe näha.

#### Kiirklahvid {#user-guide-keyboard-shortcuts}

Määra endale sobivad kiirklahvid. Pane tähele, et vaikimisi kiirklahvid puuduvad.

**Sisseehitatud meediakontrollid** (kui põhaken on fookuses ja näitab meedialoendit):

- **Tab/Shift+Tab** – Navigeerimine meediaelementide vahel
- **Nooled Üles/Alla** – Navigeeri meedialoendis
- **Tühik** – Esita/Peata meedia
- **Escape** – Peata meedia

**Kohandatavad kiirklahvid** (kui seadetes lubatud):

- **Meediaaken** – ava/sulge meediaaken
- **Eelmine/Järgmine meedia** – Liigu meediaüksuste vahel
- **Paus/Jätka** – Juhi taasesitust
- **Peata meedia esitamine** – Peata meedia taasesitus
- **Muusika lüliti** – Juhi taustamuusikat

**Märge (\*)**: Globaalne kiirklahv – saadaval ka rakenduse fookuseta

## Kuvamisvahendid {#display-tools}

### Meediaaken {#media-display-window}

Meediaaken on vaatajale suunatud aken. Sõltuvalt sinu seadmetest saab seda kuvada välisel ekraanil või kasutada akna režiimis.

Kasuta ekraanil kuvatavat hüpikakent, et:

- Meediaakna kuvamiseks või peitmiseks
- Ekraani või akna tüübi valimiseks
- Aasta teksti asemel ajutise kohandatud tausta valimiseks
- Olemasoleva kaamera kasutamiseks taustana. Seda kasutatakse peamiselt viipekeele kogudustes.

Pane tähele, et kohandatud taustapildid on ajutised ja neid ei salvestata pärast M³ sulgemist.

### Koosoleku taimer {#user-guide-meeting-timer}

Kui koosoleku taimer on sisse lülitatud, võib M³ kuvada eraldi taimeri akent osalejate kommentaaride ajastamiseks. See suudab aega üles- või allapoole loendada, näidata praegust kellaaega, kuvada koosoleku alguseni jäänud aega ning vajaduse korral näidata, kas koosolek kestab üle aja või on ajakavast ees.

Taimer on beetafunktsioon ja seda tuleks lubada ainult heakskiidu korral.

#### Koosoleku osad {#user-guide-timer-parts}

Tegevussaare taimeri hüpikaken loetleb valitud päeva koosoleku osad. Nädalasisese koosoleku puhul vali, mitu osa on jaotistes „Valmistume kuulutustööks“ ja „Kristlik eluviis“; jaotise minutid jagatakse osade vahel võrdselt ning seejärel saab iga osa vabalt muuta nuppudega **+** ja **−** või osal klõpsates. Iga osa võib seada mis tahes arvule minutitele, ka 0-le, et see vahele jätta. Hoiatusikoon näitab jaotisi, mille osade kestus ei klapi neile eraldatud ajaga, kuid ise ei muuda see kunagi midagi.

Kui nädalasisese koosoleku osa käivitamisel pole osade arvu veel valitud, küsib M³ seda kõigepealt, iga koosoleku kohta üks kord. Osa aega mõõdetakse alates selle käivitamise hetkest, ka siis, kui M³ küsib.

Kui [**Ajasta nõuanded eraldi**](/settings-guide#timer-separate-counsel) on sisse lülitatud, on Piibli lugemise ja iga „Valmistume kuulutustööks“ osa järel antavate nõuannete minut loetletud selle osa all ja seda ajastatakse eraldi, et juhataja näeks, kui palju on veel jäänud.

**Kohandatud osi** saab lisada igal päeval – juhtiva kogu teadeteks, eriprogrammideks või millekski muuks, mida tavapärases ajakavas pole. Päevadel, mil koosolekut pole, alustab taimer iga kohandatud meediajaotise kohta ühe kohandatud osaga.

Osade arv, muudetud kestused, kohandatud osad ja salvestatud ajad hoitakse iga päeva juures eraldi, nii et need säilivad ka pärast M³ taaskäivitamist ega segune kunagi teise koosoleku aegadega. Päeva salvestatud ajad saab korraga kustutada nupuga **Lähtesta selle päeva kõik ajad** ning PDF-ajaaruande saab eksportida igal ajal.

#### Käetõstmise märguanne {#user-guide-timer-hand-alert}

Taimeri hüpikakna nupp **Käetõstmise märguanne** näitab taimeri ekraanil suurt kätt, et juhataja tähelepanu köita – näiteks kui keegi Zoomis on käe tõstnud. [Zoomi koosolekuhalduri tõstetud käte abilisega](/settings-guide#zoom-meeting-manager-hand-alert) näitab M³ seda automaatselt koos inimese nimega alati, kui keegi Zoomis käe tõstab, ning laseb sul ühe klõpsuga tema mikrofoni sisse lülitada ja hiljem ühe klõpsuga vaigistada ja käe langetada.

#### Taimer tahvelarvutis {#user-guide-timer-remote}

Valikuline [kaugkuva](/settings-guide#remote-view) näitab kõnepuldi juures olevas tahvelarvutis või telefonis taimerit, tagasilugemist koosoleku alguseni, Zoomis tõstetud käsi ja beetaversioonina meediaaknas näidatavaid pilte ja videoid – nii näeb kõneleja järelejäänud aega privaatselt, kuid kõik juhtnupud jäävad M³-sse. Seo seade ühe korra: skanni M³-s näidatav QR-kood või sisesta näidatud kood. Tegevussaarel olev kaugkuva nupp avab selle hüpikakna ja M³ avab selle enne koosolekuid ise, kuni mõni seotud seade ühendub. Selle fookusvaade kuvab aega edenemisrõngana ja loetleb selle kõrval Zoomi osalejate nimed, kes on käe tõstnud; ühe seadega saab hoida need nimed alati selles loendis. Leht hoiab avatud olles ka tahvelarvuti ekraani ärkvel, et see programmi keskel lukku ei läheks.

#### Kiirjuurdepääs {#user-guide-timer-quick-access}

Kui viid hiirekursori tegevussaare taimerinupu kohale, näed ajastatavat osa ning nuppe Käivita, Paus, Peata ja Järgmine osa. Seadega saab ka põhiakna paremasse serva kinnitada taimeripaneeli, kus on alati näha kõik osad ja taimeri juhtnupud. Vaata [seadete juhendit](/settings-guide#timer-quick-access).

## Taustamuusika {#user-guide-background-music}

### Taustamuusika seadistamine {#background-music-setup}

Taustamuusika mängib automaatselt enne koosolekuid ja peatutab end õigel ajal:

1. **Luba muusika** – Lülita taustamuusika seadetes sisse
2. **Auto-start** – M³ käivitudes alustab muusika automaatselt, kui tingimused on täidetud
3. **Koosoleku algus** – Muusika peatub automaatselt enne koosoleku algust
4. **Käsijuhtimine** – Kasuta olekuribal nuppu muusika käsitsi käivitamiseks/peatamiseks
5. **Taasesituse jätkamine** – Pärast koosolekut taaskäivita muusika ühe vajutusega

## Koostöö Zoomiga {#user-guide-zoom-integration}

M³ saab Zoomiga ühilduda automaatseks ekraani jagamiseks:

1. **Luba koostöö** – Lülita seadetes Zoomi koostöö sisse
2. **Seadista kiirklahv** – Määra Zoomis ekraani jagamise kiirklahv. Veendu, et „globaalne“ märkeruut on Zoomis märgitud.
3. **Automaatne juhtimine** – M³ lülitab Zoomis ekraani jagamise vajadusel automaatselt sisse/välja
4. **Käsijuhtimise võimalus** – Vajadusel saad Zoomis ekraanijagamist endiselt käsitsi juhtida

### Zoomi osade sammud {#zoom-part-steps}

Seda, kes esitab osa Zoomi kaudu, näeb teleris Zoomi aknas, mis on meediaakna taga. Iga Zoomi kaudu esitatava osa jaoks saab M³ lisada meedialoendisse kaks sammu: **Peida meediaaken**, millel klõpsata osa alguses, et teler näitaks Zoomi, ja **Näita meediaakent**, millel klõpsata, kui osa on lõppenud. Kui esimesel on klõpsatud, märgitakse teine sildiga **Järgmine**. Et näha, kuidas see töötab, [proovi Zoomi seadistust](/zoom-display-setup-demo) oma brauseris.

- **Enne koosolekut** – Kui M³ küsib, kas keegi esineb Zoomi kaudu, vasta **Jah** ja vali seejärel osad. Nupud **Vali kõik tavapärased osad** ja **Kõik õpilaste ülesanded** valivad korraga mitu osa ning nupp **Lisa muu osa** lisab sinu enda osa, näiteks intervjuu. Enne nädalavahetuse koosolekut on avalik kõne juba valitud. Osad on nummerdatud nagu töövihikus: jaotise **Aarded Jumala Sõnast** osad on 1–3 ja õpilaste ülesanded algavad 4-st. Jaotise **Kristlik eluviis** osad ja **Koguduse piibliuurimine** nummerdatakse siis, kui nädala osade arv on koosoleku taimeris määratud.
- **Milline meedia kuulub osa juurde** – Nädalasisesel koosolekul on jaotises mitu osa, seega küsib M³ iga valitud osa kohta, milline jaotise meedia selle juurde kuulub, ja paneb osa sammud selle ümber. Vali **Mitte ükski neist**, et panna sammud jaotise meedia lõppu. M³ ei küsi seda avaliku kõne, Vahitorni-uurimise ega ringkonnaülevaataja kõnede kohta, millel on oma jaotis, ega ka koguduse piibliuurimise kohta, mille meediat ta teab.
- **Kuhu sammud lähevad** – Avaliku kõne sammud lähevad pärast selle avalaulu, kõne meedia ümber. Lohista sammu või kasuta selle nooli, et seda kuhu tahes liigutada: osa samm **Näita meediaakent** jääb alati tema sammu **Peida meediaaken** järele.
- **Seadistuse kordamine** – Tänase koosoleku seadistuse kordamiseks, näiteks kui selgub, et kõneleja esineb Zoomi kaudu, vali **Lisa meediafail** › **Seadista Zoom kaugosalejate jaoks** või Zoomi koosolekuhalduri aknas **Rohkem valikuid** › **Seadista Zoom kaugosalejate jaoks**. Seadistus algab osade valikust.
- **Igal päeval** – Valitud päeva koosoleku osade muutmiseks vali **Lisa meediafail** › **Zoomi osade sammud**. Kui eemaldad osalt märke, eemaldatakse selle mõlemad sammud; märgitud osa sammud lisatakse tema jaotise lõppu. Sammu prügikastinupp eemaldab samuti selle osa mõlemad sammud.

## Koostöö OBS Studioga {#user-guide-obs-integration}

### OBS-i häälestus {#user-guide-obs-setup}

M³ kasutamine OBS Studioga hübriidkoosolekutel:

1. **Paigalda OBS Studio** – Laadi alla ja installi OBS Studio
2. **Luba WebSocket** – Paigalda OBS-i WebSocketi plugin, kui see pole veel olemas
3. **Seadista M³** – Sisesta M³ seadetes OBS-i port ja salasõna
4. **Seadista stseenid** – Loo stseenid kaamerale, meediale ja muule sisule
5. **Test** – Kontrolli, et taasesitus toimib korrektselt

### OBS stseenide haldamine {#obs-scene-management}

M³ vahetab ettekannete ajal OBS-i stseene automaatselt:

- **Kaamerastseen** – Näitab kõnepuldi/kaameravaadet
- **Meediastseen** – Kuvab meediasisu
- **Pildistseen** – Kuvab pilte (saab soovi korral edasi lükata)
- **Automaatne lülitumine** – Stseenid vahetuvad meediatüübi ja seadete järgi
- **Salvestamise juhtimisfunktsioonid** – Kui see on sisse lülitatud, saab M³ OBS-i hüpikaknas OBS-i salvestamist alustada ja lõpetada

### OBS täiendavad võimalused {#advanced-obs}

#### Ära jaga automaatselt pilte {#user-guide-postpone-images}

Selle lubamisel jagatakse pilte OBS-i alles käsitsi käivitamisel:

1. Lülita OBS-i seadetes sisse „Ära jaga automaatselt pilte“
2. Pilte jagatakse alles siis, kui klõpsad kuvatava pildi juures nupul **Näita pilti Zoomi osalejatele**. See on kasulik, kui soovid pilte esmalt näidata kohalolijatele.

#### Stseenivahetuse seaded {#user-guide-scene-switching}

Seadista, kuidas M³ stseenivahetust käsitleb:

- **Vaheta pärast meediat** – Pöördu automaatselt eelmise stseeni juurde
- **Pea meeles eelmine stseen** – Taasta stseen, mis oli meedia eel aktiivne

### Heli seadistamine hübriidkoosolekuteks {#audio-configuration}

Kui kasutad M³ OBS Studioga hübriidkoosolekutel (kohapeal + Zoom), tuleb seada heli nii, et osalejad kuuleksid meediat:

#### Zoomi heli seaded {#zoom-audio-settings}

**Enne igat koosolekut luba Zoomis Original Audio:**

1. **Ava Zoom** ja mine Sätted
2. **Mine vahekaardile Audio** → **Advanced**
3. **Luba „Show in-meeting option to ‘Enable Original Sound’“**
4. **Märgi „Disable echo cancellation“** (esimene märkeruut)
5. **Märgi „Disable noise suppression“** (teine märkeruut)
6. **Eemalda märge „Disable high-fidelity music mode“** (kolmas märkeruut)
7. **Enne koosolekut klõpsa** „Original Audio“ nuppu koosoleku juhtnuppudes

**Alternatiiv: Jaga arvuti heli** Kui Original Audio ei toimi sinu seadistuses hästi:

1. **Enne meedia esitamist** ava Zoomi ekraanijagamise valikutes vahekaart **Advanced**
2. **Märgi „Share computer sound“**
3. **Märkus:** Seda valikut tuleb iga uue Zoomi seansi korral uuesti lubada

**Parim alternatiiv:** Kaalu M³ Zoomi integratsiooni kasutamist OBS-i asemel; see kasutab Zoomi enda ekraanijagamist, mis käsitleb heli sujuvamalt ega vaja keerukat heliseadistust.

#### Miks heli tuleb eraldi seadistada {#why-audio-config}

M³ mängib meediaheli sinu arvutis, kuid seda **ei edastata automaatselt** OBS Studio videovoogu. Samal viisil käitub ka iga teine meediamängija.

**Probleem pole M³-s** – see tuleneb viisist, kuidas OBS Studio Zoomiga videot voogedastab. Videovoog toimib kui helita virtuaalkaamera, seega tuleb Zoomis arvuti heli selgesõnaliselt püüda. See eeldab kahte helikaarti; kui seda pole, ei pruugi OBS-i integratsioon sul hästi toimida.

**Soovituslik:** Mine üle Zoomi integratsioonile, mis lahendab heli voogedastuse loomulikult.

#### Heliprobleemide tõrkeotsing {#audio-troubleshooting}

**Levinud probleemid:**

- **Heli puudub Zoomis**: kontrolli, et Original Audio on lubatud ja õigesti seadistatud
- **Kehv helikvaliteet**: kontrolli kolme Original Audio märkeruutu (esimesed kaks sees, kolmas väljas)
- **Pärast Zoomi taaskäivitust heli ei tööta**: Original Audio tuleb igas uues sessioonis uuesti lubada

**Soovitused:**

- Testi heli seadistust ja jagamist enne koosolekut
- Koosta helisätte kontrollnimekiri
- Kasuta varuplaanina „Share Computer Sound“
- **Kaalu Zoomi koostöö kasutamist** OBS-i asemel lihtsama helihalduse nimel
- Veendu, et kõik AV-vennad tunneksid neid sätteid

## Media Import ja haldamine {#media-import}

### Oma meedia lisamine {#importing-custom-media}

Lisa oma meediafailid M³-sse:

1. **Faili import** – Kasuta importnuppu videote, piltide või helifailide lisamiseks
2. **Lohista ja aseta** – Lohista failid M³ aknasse
3. **Jagatud kaust** – Lisa automaatselt meediat kaustast, mida hoiab sünkroonis Dropbox, OneDrive, iCloud Drive või Google Drive
4. **JWPUB failid ja esitusloendid** – Impordi väljaanded ja esitusloendid
5. **Avaliku kõne meedia (S-34 / S-34mp)** – Impordi avaliku kõne meedia S‑34 või S‑34mp JWPUB-failidega
6. **Videod ametlikult veebisaidilt** – Otsi videoid ja lisa need valitud kuupäevale
7. **Õppepiibel ja viipekeelne piiblimaterjal** – Lisa valitud lõikudele pilte, videoid, kaarte, ajaloolisi viiteid või viipekeelseid piiblivideoid

### Imporditud meedia haldamine {#managing-imported-media}

- **Korralda kuupäeva järgi** – Seo imporditud meedia kindlate kuupäevadega
- **Kohandatud jaotised** – Loo kohandatud jaotised korrastamiseks
- **Muuda omadusi** – Muuda nimetusi, kirjeldusi, ajastusi
- **Kustutamine** – Kustuta soovimatud üksused

### Audiopiibli lisamine {#audio-bible-import}

Impordi Piibli salmide helisalvestised:

1. Klõpsa „Audio Bible“ nuppu
2. Vali Piibli raamat ja peatükk
3. Valida konkreetseid salme või salmide hulka
4. Laadi helifailid alla
5. Kasuta neid

### Profiili seadete import ja eksport {#profile-settings-import-export}

Iga profiili seaded saab menüüst „Seaded“ eksportida JSON-failina. Profiili seadete faili importimine asendab praeguse profiili seaded, mis on kasulik seadistuse teisele arvutile üleviimisel või teadaoleva konfiguratsiooni taastamisel.

## Jagatud kaust ja eksport {#user-guide-folder-monitoring}

### Jagatud kausta seadistamine {#folder-monitoring-setup}

Lisa meediat kaustast, mida hoiab sünkroonis pilvesalvestusrakendus, näiteks Dropbox, OneDrive, iCloud Drive või Google Drive:

1. **Lülita sisse** – Vasta „Jah“, kui seadistusviisard küsib pilvesalvestusrakenduste kohta, või ava **Seaded** > **Koostöö** > **Jagatud kaust** ja lülita sisse **Lisa meediat jagatud kaustast**
2. **Vali kaust** – Vali kaust oma pilvesalvestusrakenduses, eelistatavalt uus kaust, mida kasutad ainult selleks
3. **Kuupäevaga kaustad** – M³ loob selle sisse iga eesseisva koosoleku jaoks kausta, mille nimi on koosoleku kuupäev kujul aasta-kuu-päev, millele järgneb nädalapäev (näiteks `2026-03-25 Kolmapäev`)
4. **Lisa failid** – Pane fotod, videod, helifailid või JW Library esitusloendid koosoleku kausta ja need lisatakse automaatselt selle koosoleku meedialoendisse. Mõne muu päeva jaoks loo samamoodi nimetatud kaust
5. **Möödunud kaustad** – Kui nädal on läbi, kustutab M³ selle nädala kaustad ja neis olevad failid kõigi jaoks, kes jagatud kausta kasutavad. Kui soovid need alles jätta, lülita välja **Kustuta möödunud koosolekute kaustad**

### Meedia eksport {#user-guide-media-export}

Ekspordi failid automaatselt jaotatud kaustadesse:

1. **Luba automaatne eksport** – Lülita seadetes meedia eksport sisse
2. **Vali ekspordikaust** – Määra asukoht, kuhu salvestada
3. **Automaatne korraldus** – Failid jaotatakse kuupäeva ja jaotise järgi
4. **Vormingud** – Teisenda MP4-ks parema ühilduvuse huvides

## Veebisaidi esitlus {#website-presentation}

### Ametliku veebisaidi esitlemine {#presenting-the-website}

Ametliku veebisaidi näitamine välistel ekraanidel:

1. **Käivita veebisaidi esitlus** – Klõpsa veebisaidi esitluse nuppu
2. **Teine ekraan** – Veebisait avaneb uues aknas
3. **Navigeerimine** – Kasuta brauseri juhtnuppe liikumiseks

### Brauseri juhtnupud {#website-controls}

- **Ava veebisait** – ava eraldi veebisaidi aken
- **Alusta peegeldamist** – veebisaidi akna kuvamine publikule meediaaknas
- **Peata peegeldamine** – Lõpeta veebisaidi kuvamine ja naase aastateksti või meedia taustapildi juurde
- **Navigeerimine** – Tavalised brauseri liikumisnupud
- **Värskenda** – Laadi praegune leht uuesti
- **Sulge** – Välju veebisaidi esitluse režiimist
- **Automaatne tagasipöördumine** – soovi korral naaseb pärast veebisaidi peegeldamise lõpetamist automaatselt meedialoendisse

## Koosolekute salvestused {#meeting-recordings}

M³ aitab koosolekute salvestamist hallata, kuid sellel puudub sisseehitatud salvestusseade.

- **OBS-salvestus** – Kui OBS-salvestuse juhtnupud on sisse lülitatud, kasuta OBS-i hüpikakent, et OBS-salvestust alustada ja lõpetada
- **Väline salvestusrakendus** – seadista kiirklahvid eraldi salvestusrakendusele ja kasuta seejärel koosoleku salvestuste hüpikakent, et need kiirklahvid edastada
- **Salvestiste kaust** – Määra salvestiste kaust, et kuvada kiirnupp, mis avab kausta, kuhu salvestised salvestatakse

## Lisasätted {#user-guide-advanced-features}

### Mitme koguduse tugi {#user-guide-multiple-congregations}

Halda mitut kogudust või gruppi:

1. **Loo profiilid** – Sea eri kogudustele eraldi profiilid
2. **Vaheta profiile** – asuta koguduse valikut profiilide vahetamiseks
3. **Profiilipõhised seaded** – Igal profiilil on oma seaded ja meedia
4. **Jagatud ressursid** – Võimalusel jagatakse meediafaile profiilide vahel

### Kiirklahvid {#keyboard-shortcuts-guide}

Loo endale sobivad kiirklahvid sujuvaks kasutuseks:

1. **Luba kiirklahvid** – Lülita kiirklahvid seadetes sisse
2. **Seadista kiirklahvid** – Pane paika levinud toimingute kiirklahvid
3. **Harjuta** – Õpi oma kiirklahvid selgeks
4. **Kohanda** – Sea kiirklahvid oma eelistustele vastavaks

## Probleemide lahendamine {#troubleshooting-guide}

### Levinud probleemid {#common-issues}

#### Meedia ei laadi alla {#user-guide-media-not-downloading}

- Vaata üle koosoleku ajakava seaded
- Veendu internetiühenduses
- Kontrolli, kas meedia on sinu valitud keeles saadaval

#### OBS ei ühildu {#user-guide-obs-not-working}

- Kontrolli, kas OBS WebSocket plugin on paigaldatud
- Kontrolli pordi ja salasõna sätteid
- Veendu, et OBS töötab

#### Heliprobleemid Zoomis/OBS-is {#audio-issues}

- **Zoomis pole heli:** luba Original Audio Zoomi sätetes ja enne iga koosolekut
- **Kehv kvaliteet:** kontrolli kolme Original Audio ruutu (2 sees, 3 väljas)
- **Pärast taaskäivitust ei tööta:** Original Audio tuleb igal Zoomi sessioonil uuesti lubada
- **Alternatiiv**: kasuta Zoomis „Share Computer Sound“ ekraanijagamisel

#### Jõudlusprobleemid {#user-guide-performance-issues}

- Laulude videofailide vahemälu
- Vähenda maksimaalset eraldusvõimet
- Puhasta vanad vahemälufailid
- Veendu kettaruumi olemasolus
- Kui rakenduses esineb graafilisi häireid või see jookseb kokku, vali jaotises [**Graafiline kiirendus**](/settings-guide#disable-hardware-acceleration) mõni teine režiim ja käivita M³ uuesti

#### Keeleprobleemid {#user-guide-language-issues}

- Kontrolli meedia keelesätet
- Veendu, et keel on JW.org-is saadaval
- Proovi teisest meedia keelt
- Kontrolli kasutajaliidese keelt

#### Seadete PIN-kood ununes {#user-guide-forgotten-settings-pin}

Seda tohib teha ainult see, kellel on õigus M³-e seadeid muuta. Pärast kolme valet katset pakub M³ valikut **Unustasid PIN-koodi?** igal pool, kus ta PIN-koodi küsib. PIN-koodi eemaldamiseks tee nii:

1. Vali **Unustasid PIN-koodi?** ja jäta M³-s avanev aken avatuks. Selles on näidatud kaust selles arvutis.
2. Mine arvuti failihalduris sellesse kausta.
3. Ava tekstifail nimega `M3 settings PIN reset code.txt`, mille M³ just sinna lõi.
4. Sisesta M³-s selles failis olev kuuekohaline kood ja kinnita.

Seejärel eemaldab M³ PIN-koodi ja kustutab faili. Seadete uuesti kaitsmiseks määra uus PIN-kood jaotises **Seaded** > **Lisavalikud**.

### Abi ja tugi {#getting-help}

Kui tekib probleeme:

1. **Vaata dokumentatsiooni** – Uuri seda juhendit ja muud abi
2. **Otsi** – Otsi GitHubist sarnaseid teemasid
3. **Teata veast** – Loo uus teema ja kirjelda üksikasjad

## Soovitused {#best-practices}

### Enne koosolekuid {#before-meetings}

1. **Kontrolli allalaadimisi** – Veendu, et kogu meedia on alla laetud
2. **Testi seadmeid** – Veendu ekraanide/heli toimimises
3. **Valmista meedia** – Korrasta sisu – et ükski fail ei puuduks
4. **Seadista heli** – Hübriidkoosolekute puhul luba Zoomis Original Audio või „Share Computer Sound“

### Koosolekute ajal {#during-meetings}

1. **Püsi keskendunud** – Kasuta programmi ainult vajaliku meediaga
2. **Kasuta kiirklahve** – Kiirenda töövoogu kiirklahvidega
3. **Jälgi heli** – Hoia helitasemetel silm peal
4. **Ole valmis** – Pane järgmine üksus valmis
5. **Kontrolli heli** -Veendu Zoomi osalejate kuulmises

### Pärast koosolekuid {#after-meetings}

1. **Käivita taustamuusika** – Käivita taustamuusika uuesti
2. **Planeeri** – Valmistu järgmiseks korraks
3. **Sulge rakendus** – Lõpeta ja sulge meediamängija

### Regulaarne hooldus {#regular-maintenance}

1. **Uuenda M³** – Hoia rakendus värske
2. **Tühjenda vahemälu** – Vahemälu puhastamine regulaarselt
3. **Kontrolli sätteid** – Vaata aeg-ajalt üle ja uuenda
