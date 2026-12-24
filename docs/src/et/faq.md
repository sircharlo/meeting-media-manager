# Korduma kippuvad küsimused {#frequently-asked-questions}

## Üldised küsimused {#general-questions}

### :earth_americas: Kas see rakendus kasutab väljaannete ja koosolekute meedia allalaadimiseks väliseid saite, allikaid või „kuraatoreid“? {#external-dependencies}

**Ei.** See rakendus töötab sarnaselt JW Library rakendusele. Väljaanded ja meedia laetakse alla Jw. org ametlikult lehelt ja serveritest. Rakendus määrab automaatselt kindlaks, mida on vaja alla laadida ja millal varem alla laaditud sisu ei ole enam ajakohane ja tuleks uuesti alla laadida.

:::info Märkus

Selle rakenduse lähtekood on kõigile kättesaadav, et uurida ja kontrollida, mis toimub nö. kapoti all.

:::

### :thinking: Kas see rakendus rikub Jehoova tunnistajate ametliku veebisaidi kasutustingimusi? {#terms-of-use}

**Ei.** Jehoova tunnistajate ametliku veebisaidi [kasutustingimused](https://www.jw.org/finder?docid=1011511&prefer=content) lubavad selgesõnaliselt sellist kasutamist, mida me teeme. Siin on väljavõte nendest mõtetest (tsiteeritult):

> Te ei tohi:
>
> Luua levitamise eesmärgil tarkvararakendusi, tööriistu või muid tehnilisi lahendusi, mis võimaldavad koguda, kaasa arvatud scraping ja harvesting, kopeerida, alla laadida või lahti pakkida andmeid, HTML-i, pilte või teksti sellelt saidilt. (Keeld **ei kehti** tasuta, mitteärilistel eesmärkidel loodud rakenduste kohta, mille eesmärk on võimaldada alla laadida elektroonilisi faile, näiteks EPUB-, PDF-, MP3- ja MP4-vormingus faile selle saidi avalikust osast.)

### :question: Milliseid operatsioonisüsteeme M³ toetab? {#operating-systems}

M³ toetab Windowsit, macOS-i ja Linuxit:

- **Windows**: Windows 10 ja uuemad (64-bitine). Viimane versioon 32-bitisele Windowsile on v26.10.1, mille leiad [allalaadimiste lehelt](download).
- **macOS**: macOS 13 (Ventura) ja uuemad (universaalne versioon). Viimane versioon macOS 12 (Monterey) jaoks on v26.10.1, mille leiad [allalaadimiste lehelt](download).
- **Linux**: enamik kaasaegseid Linuxi distributsioone (AppImage-vorming)

### :globe_with_meridians: Kas M³ töötab minu keeles? {#language-support}

**Jah!** M³ pakub laiaulatuslikku mitmekeelset tuge:

- **Meedia**: Lae alla meedia sadades keeltes, mis on saadaval Jehoova tunnistajate ametlikul veebisaidil
- **Rakenduse liides**: Kasuta M³ liidest paljudes erinevates keeltes
- **Sõltumatud seaded**: saad kasutada liidest ühes keeles, samal ajal kui meedia alla laadid teises keeles
- **Teisene meedia keel**: vali keel, mida kasutada, kui meedia ei ole meedia keeles saadaval
- **Subtiitrite tugi**: erinevates keeltes subtiitrite allalaadimine ja kuvamine

## Paigaldamine ja seadistamine {#installation-setup}

### :computer: Kuidas saan M³ alla laadida ja paigaldada? {#installation}

Lae alla sobiv versioon [alla laadimise lehelt](download) ja järgi [kasutusjuhendis](user-guide) toodud juhiseid.

### :gear: Kuidas seadistada M³ esimest korda? {#first-time-setup}

M³ sisaldab seadistusviisardit, mis juhendab sind oluliste seadistuste tegemisel:

1. Vali oma kasutajaliidese keel
2. Vali profiili tüüp (regulaarne või muu)
3. Konfigureeri koguduse andmed
4. Koosta koosolekute ajakava
5. Seadista valikulised funktsioonid, nagu OBS-iga koostöö

## Põhimeedia haldus {#faq-media-management}

### :desktop_computer: Kuidas M³ meediat alla laadib? {#media-download}

M³ laadib automaatselt alla meedia eelseisvate koosolekute jaoks järgmiselt:

1. Kontrollib koosolekute ajakava
2. Määrab kindlaks millist meediaüksusi on vaja
3. Laeb alla meediaüksused Jehoova tunnistajate ametlikult veebilehelt valitud keeles
4. Organiseerib meediaüksused vatavalt kuupäevale ja koosolekule
5. Failide salvestamine offline-kasutamiseks

### :calendar: Kas ma saan alla laadida meediat kindlate kuupäevade jaoks? {#specific-dates}

Jah! M³ võimaldab sul:

- Laadida automaatselt alla eelseisvate koosolekute meediafailid
- Importida kohandatud meedia mis tahes kuupäeva jaoks

### :open_file_folder: Kuidas importida oma meediafailid? {#import-media}

Sa saad importida kohandatud meediat mitmel viisil:

- **Failide importimine**: Kasuta importimise nuppu, et lisada videoid, pilte või helifaile
- **Lohistamine ja kleepimine**: Lohista failid otse M³-e
- **Kausta jälgimine**: seadista jälgitav kaust automaatseks importimiseks
- **JWPUB-failid ja esitusloendid**: impordi väljaanded ja esitusloendid
- **Avaliku kõne meedia**: S-34 või S-34mp JWPUB-failide importimine avaliku kõne meedia jaoks
- **Piibel ja piiblitööriistad**: Lisa piibli helisalvestusi, õppepiibli meediafailid või viipekeele piiblimaterjale

### :speaker: Kas ma saan importida audiopiibli osi? {#audio-bible}

Jah! M³ sisaldab audiopiibli funktsiooni, mis võimaldab sul:

1. Valida piibli raamatuid ja peatükke
2. Valida konkreetseid salme või salmide hulka
3. Laadida alla helisalvestisi
4. Kasutada neid koosolekutel

## Meedia esitluse funktsioonid {#faq-presentation-features}

### :tv: Kuidas esitada koosolekute ajal meediafaile? {#present-media}

Et esitada meediat:

1. Vali kuupäev
2. Klõpsa esitleda soovitud meediaelemendi esitusnuppu või kasuta klaviatuuril kiirklahve
3. Kasuta meediapleieri juhtnuppe, et pausile panna, navigeerida või taasesitamine peatada
4. Kasuta piltide suumimise/panorameerimise funktsioone
5. Vajadusel seadista kohandatud ajastus

### :keyboard: Millised klaviatuurikombinatsioonid on saadaval? {#faq-keyboard-shortcuts}

M³ toetab kohandatavaid klaviatuurikombinatsioone järgmisteks toiminguteks:

- Meediaakna avamine/sulgemine
- Eelmise/järgmise meedia navigeerimine
- Esita/paus/peata nupud
- Taustamuusika lülitamine

<!-- - Fullscreen mode -->

### :notes: Kuidas taustamuusika toimib? {#faq-background-music}

Taustamuusika funktsioon hõlmab:

- Automaatne taasesitus, kui M³ käivitub, enne koosoleku algust
- Automaatne peatamine enne koosolekute algust
- Ühe klõpsuga taaskäivitamine pärast koosolekuid
- Eraldi helitugevusregulaator
- Konfigureeritav peatuspuhvri aeg

### :stopwatch: Kas M³-s on koosolekute taimer? {#faq-meeting-timer}

Jah. Kui see funktsioon on sisse lülitatud, võib M³ kuvada osalejate aja mõõtmiseks eraldi taimeri akna. See suudab aega üles- või allapoole loendada, näidata praegust kellaaega, kuvada koosoleku alguseni jäänud aega ning vajaduse korral näidata, kas koosolek kestab üle aja või on ajakavast ees. Osade kestust saab vabalt muuta, eriprogrammide jaoks saab lisada kohandatud osi ning taimerit saab juhtida tegevussaarelt (ka siis, kui hiirekursor on selle kohal) või põhiaknasse kinnitatud paneelilt.

Taimer on beetafunktsioon ja seda tuleks lubada ainult heakskiidu korral.

### :video_camera: Kuidas seadistada Zoomiga koostöö? {#zoom-setup}

Zoomiga koostöö:

1. Luba Zoomiga koostöö M³ seadetes
2. Seadista Zoomis ekraani jagamise otsetee. Veendu, et kiirklahv on Zoomi seadetes „globaalne“.
3. M³ käivitab ja peatab automaatselt Zoomi ekraani jagamise meedia esitluste ajal

## Koostöö OBS Studioga {#faq-obs-integration}

### :video_camera: Kuidas seadistada OBS Studio-ga koostöö? {#faq-obs-setup}

Et teha koostööd OBS Studio-ga:

1. Installi OBS Studio ja WebSocket plugin (kui see on vajalik)
2. Luba OBS Studio-ga koostöö M³ seadetes
3. Sisesta OBS Studio port ja salasõna
4. Seadista stseenid kaamera, meedia ja piltide jaoks
5. Testi meedia esitlust

### :arrows_counterclockwise: Kuidas töötab automaatne stseeni vahetamine? {#faq-scene-switching}

M³ lülitab OBS Studio-stseene automaatselt ümber järgmiste kriteeriumide alusel:

- Meedia tüüp (video, pilt jne)
- Sinu stseeni seadistus
- Seaded nagu „Ära jaga automaatselt pilte“
- Kas pärast meedia esitamist naasta eelmisele stseenile või mitte

### :pause_button: Mida teeb seade „Ära jaga automaatselt pilte“? {#faq-postpone-images}

See seade lükkab piltide jagamise OBS-i edasi, kuni käivitad selle ise. See on kasulik kui:

- Pilte näidatakse esmalt kohapeal viibivale kuulajaskonnale
- On vaja suuremat kontrolli ajastuse üle
- Enneaegsete stseenivahetuste vältimiseks

### :record_button: Kas M³ suudab koosolekuid salvestada? {#faq-recordings}

M³-l pole sisseehitatud salvestusseadet, kuid see aitab salvestamist juhtida kahel viisil:

- Kui kasutad OBS Studiot, lülita sisse OBS-i salvestusfunktsioonid ja alusta või lõpeta OBS-i salvestamine OBS-i hüpikaknas
- Kui kasutad mõnda muud salvestusrakendust, seadista klahvikombinatsioonid nii, et M³ saaks saata koosolekute salvestuste hüpikaknas käsklusi salvestamise alustamiseks ja lõpetamiseks

## Lisasätted {#faq-advanced-features}

### :cloud: Kuidas jagatud kaust töötab? {#faq-folder-monitoring}

Kui hoiad koosolekute faile pilvesalvestusrakenduses, nagu Dropbox, OneDrive, iCloud Drive või Google Drive, saab M³ need automaatselt õige koosoleku juurde lisada:

1. Vali pilvesalvestusrakenduses kaust – seadistusviisardis või jaotises **Seaded** > **Koostöö** > **Jagatud kaust**. Kõige parem on kasutada uut kausta, mis on ainult selleks mõeldud.
2. M³ loob selle sisse iga eesseisva koosoleku jaoks kausta, mille nimi on koosoleku kuupäev kujul aasta-kuu-päev, millele järgneb nädalapäev (näiteks `2026-03-25 Kolmapäev`).
3. Pane fotod, videod, helifailid või JW Library esitusloendid koosoleku kausta alati, kui vaja. Need lisatakse selle koosoleku meedialoendisse igas arvutis, mis kasutab sama kausta.
4. Mõne muu päeva jaoks failide lisamiseks loo selle jaoks samamoodi nimetatud kaust.

Kui nädal on läbi, kustutab M³ selle nädala kuupäevadega kaustad ja neis olevad failid kõigi jaoks, kes jagatud kausta kasutavad. Kui soovid need alles jätta, lülita välja **Kustuta möödunud koosolekute kaustad**.

### :file_folder: Mis on meedia automaatne eksport? {#faq-media-export}

Meedia automaatne eksport:

1. Ekspordib meediafailid kindlasse ettemääratud kausta
2. Organiseerib failid kuupäeva ja koosoleku jaotise järgi
3. Muudab failid MP4 formaati (valikuline)
4. Säilitab organiseeritud tagavarakoopia koosoleku meediafailidest

### :family: Kas ma saan kasutada rakenduses mitut kogudust? {#faq-multiple-congregations}

Jah! M³-s saab kasutada erinevaid profiile:

- Erinevate koguduste tarvis
- Eriüritusteks
- Erinevate keelegruppide jaoks
- Et kasutada iga kasutaja jaoks vajaminevaid sätteid ja meediat

Profiile saab eksportida ka JSON-failina ning importida teise arvutisse või teise profiili. Importimine asendab praeguse profiili seaded.

## Probleemide lahendamine {#faq-troubleshooting}

### :warning: Meedia ei lae alla. Mida peaksin kontrollima? {#faq-media-not-downloading}

Kontrolli järgmisi põhjuseid:

1. **Koosolekute ajakava**: Kontrolli, kas koosolekute päevad ja kellaajad on õiged
2. **Keelesätted**: Veendu, et meedia keel on õigesti seadistatud
3. **Internetiühendus**: Kontroll internetiühendust
4. **Keelte kättesaadavus**: Kontrolli, kas meedia on saadaval sinu valitud keeles

<!-- 5. **Manual Refresh**: Try manually refreshing to check for new media -->

### :video_camera: OBS Studio koostöö ei toimi. Mida peaksin kontrollima? {#faq-obs-not-working}

Kontrolli järgmisi OBS Studio põhjuseid:

1. **OBSi installimine**: Veendu, et OBS Studio on installitud ja töötab
2. **WebSocket plugin**: kontrolli, kas WebSocket-pistikprogramm on installitud
3. **Port ja salasõna**: Kontrolli OBS Studio porti ja salasõna seadeid
4. **Tulemüür**: Veendu, et tulemüür ei blokeeri ühendust

### :speaker: Kas Meeting Media Manager saadab OBS Studio kasutamisel meediaheli automaatselt Zoomile? {#audio-to-zoom}

**Ei.** M³ ei saada meediaheli automaatselt Zoomile ega OBS Studiole. Videovoog töötab nagu virtuaalne kaamera ilma helita, täpselt nagu veebikaamera. Et muusika/video heli oleks Zoomis automaatselt kättesaadav, pead tagama, et Zoom „kuuleb“ arvutist tulevat helisignaali, ning seejärel peaksid Zoomis aktiveerima **Original Audio** (originaalheli) sätte.

**Olulised märkused:**

- Enne Zoom-koosoleku alustamist pead **iga kord** lubama originaalheli
- See seade ei ole seotud M³-ga – sama heliprobleem tekib ka siis, kui kasutad mõnda muud meediamängijat ja ei kasuta Zoomi ekraani ja heli jagamise funktsioone
- Originaalhelil on kolm alavalikut - tavaliselt peaksid kaks esimest olema sisse lülitatud ja kolmas välja lülitatud, et saavutada optimaalne helikvaliteet
- Kui heliprobleemid püsivad, võib olla vaja kasutada Zoomi valikut „Jaga arvuti heli“
- Alternatiivina võid kaaluda Zoomiga koostöö kasutamist, kuna see kasutab Zoomi enda ekraani jagamise funktsiooni.

**Miks on see vajalik?**
M³ mängib sinu arvutis heli sisaldavat meediat, kuid OBS Studio kasutamisel ei edastata seda heli automaatselt videovoogude kaudu Zoomile. Originaalheli võimaldab Zoomil salvestada ekraani jagamise ajal sinu arvutis mängivat heli, kui sinu arvuti on õigesti seadistatud (näiteks: arvutil on teine helikaart, mida kasutatakse meedia taasesituseks ja mida Zoom kuulab mikrofoni rollis)

### :snail: M³ töötab aeglaselt. Kuidas saan parandada jõudlust? {#performance-issues}

Proovi järgmisi jõudluse optimeerimisi:

1. **Laulude videofailide vahemälu**: Salvesta seadetes kõik laulikuvideod eelnevalt vahemällu
2. **Sulge muud rakendused**: Sulge mittevajalikud rakendused
3. **Kontrolli kettaruumi**: veendu, et sul on piisavalt vaba kettaruumi
4. **Vähenda resolutsiooni**: vähenda maksimaalset resolutsiooni seadet

### :speech_balloon: Mul on keelega probleeme. Mida peaksin kontrollima? {#faq-language-issues}

Kontrolli neid keelesätteid:

1. Kasutajaliidese keel: Kontrolli oma ekraani keele seadeid
2. **Meedia keel**: Kontrolli meedia allalaadimise keelt
3. **Keelte kättesaadavus**: Veendu, et meedia keel on kättesaadav Jehoova tunnistajate ametlikul veebisaidil
4. **Teisene meedia keel**: proovi määrata teisene meedia keel

### :wrench: M³ ei avane pärast uuendust. Mida peaksin tegema? {#faq-update-interrupted}

Kui arvuti lülitati välja või taaskäivitati sel ajal, kui M³ uuendust installis, võis installimine poole peal katkeda ja M³ ei avane enam. Sinu seaded ja meedia on endiselt alles. M³ parandamiseks tee nii:

1. Lae alla uusim versioon [alla laadimise lehelt](download).
2. Käivita installifail. See paneb M³ tagasi paika ja säilitab sinu seaded.

**Ära desinstalli M³-e enne**: desinstallimine kustutab ka selle seaded.

Kui arvuti ei saa internetiga ühendust, on installifail, mille M³ oli alla laadinud, tavaliselt veel alles: vajuta `Win+R`, sisesta `%LOCALAPPDATA%\meeting-media-manager-updater\pending` ja käivita seejärel avanevas kaustas olev installifail.

Sellise katkestuse vältimiseks installib M³ Windowsis alla laaditud uuenduse järgmisel avamisel, mitte sulgemisel. Kui M³ on installitud arvuti kõigile kasutajatele, küsib Windows kõigepealt luba, seega ootab M³, kuni sa valid uuenduse installimise.

## Tugi ja kogukond {#support-community}

### :radioactive: Kuidas ma saan probleemist teada anda? {#how-do-i-report-an-issue}

1. Klõpsa M³ vasakus ülanurgas oleval M³ logol, et avada aken „Sellest rakendusest“.
2. Klõpsa **Saada diagnostikapakett**. Diagnostikapakett annab M³ arendajatele teada, mida M³ tegi, kuid ei sisalda midagi, mis võiks tuvastada sind või sinu kogudust. Enne saatmist näed täpselt, mida see sisaldab, ja seda näevad ainult arendajad. Kui pakett on saadetud, annab M³ sulle lühikese koodi.
3. Klõpsa **Teata probleemist GitHubis**. See avab GitHubis veateate vormi, kuhu on juba sisestatud sinu M³ versioon, operatsioonisüsteem ja kood. Kui teatad probleemist hiljem, klõpsa aknas „Sellest rakendusest“ **Teata probleemist** või [esita probleem](https://github.com/sircharlo/meeting-media-manager/issues/new?template=bug_report.yml) ja kleebi kood väljale **Debug package code** (diagnostikapaketi kood).
4. Kirjelda, mis juhtus ja kuidas seda uuesti esile kutsuda, ning lisa ekraanipildid või veateated, kui sul neid on.

### :new: Kuidas saan taotleda uut funktsiooni või täiustust? {#how-can-i-request-a-new-feature-or-enhancement}

Kui tead, mida sa tahaksid, et M³ teeks, [esita funktsioonitaotlus](https://github.com/sircharlo/meeting-media-manager/issues/new?template=feature_request.yml) GitHubis. Kirjelda probleemi, mille see lahendaks, ja seda, kuidas see sinu arvates töötama peaks.

Kui sul on idee, mida tahaksid kõigepealt arutada, [ava ideearutelu](https://github.com/sircharlo/meeting-media-manager/discussions/new?category=ideas). Ka esialgne idee sobib: teised saavad aidata seda välja arendada.

### :handshake: Kuidas saan ma panustada koodi arendamisse? {#how-can-i-contribute-some-code}

Palun [vaata koostöö juhendit](https://github.com/sircharlo/meeting-media-manager/blob/master/CONTRIBUTING.md) ametlikus GitHubi repositooriumis. Ootame koodipanuseid ja Pull Requests-e!

### :globe_with_meridians: Kuidas saan ma tõlkimisega aidata? {#translations}

M³ kasutab tõlkehalduseks Crowdin keskkonda. Saad tõlkeid lisada järgmiselt:

1. Külastades [Crowdin projekti](https://crowdin.com/project/meeting-media-manager)
2. Valides keele
3. Tõlkides fraasid, mis vajavad tõlkimist
4. Vaadates üle olemasolevad tõlked

### :x: Kas ma saan teha projektile annetuse? {#can-i-make-a-donation-to-the-project}

Täname sind sinu huvi eest projekti toetamise vastu! Matteuse 10:8 vaimus **ei võeta vastu** annetusi ning ei võeta ka edaspidi. See rakendus on loodud armastusest ja vabast ajast. Palun naudi! :tada:

:::tip :book: Matteuse 10:8

„Tasuta olete saanud, tasuta andke“.

:::

## Tehnilised küsimused {#technical-questions}

### :computer: Millised on M³ riist- ja tarkvaranõuded? {#hardware-and-software-requirements}

M³ on loodud töötama paljude erinevate operatsioonisüsteemidega:

- **Windows**: Windows 10 ja uuemad (64-bitine). Viimane versioon 32-bitisele Windowsile on v26.10.1, mille leiad [allalaadimiste lehelt](download).
- **macOS**: macOS 13 (Ventura) ja uuemad (universaalne versioon). Viimane versioon macOS 12 (Monterey) jaoks on v26.10.1, mille leiad [allalaadimiste lehelt](download).
- **Linux**: enamik kaasaegseid Linuxi distributsioone (AppImage-vorming)

M³-l on järgmised riistvaranõuded:

- **Minimaalselt**: 4 GB RAM, 6 GB vaba kettaruumi
- **Soovitatav**: 8 GB RAM, 15 GB vaba kettaruumi meedia puhverdamiseks
- **Internetiühendus**: Internetiühendus meedia allalaadimiseks

Sõltuvalt kasutatavatest funktsioonidest vajab M³ ka järgmist lisatarkvara:

- **Zoom**: vajalik ainult Zoomi koostöö kasutamisel
- **OBS Studio**: vajalik ainult OBS Studio koostöö kasutamisel

### :floppy_disk: Kui palju kettaruumi kasutab M³? {#disk-space}

Kettaruumi kasutamine sõltub järgmistest teguritest:

- **Meedia resolutsioon**: Kõrgem resolutsioon võtab rohkem ruumi
- **Vahemällu salvestatud sisu**: Meediafailid salvestatakse kohalikku vahemällu
- **Lisa vahemälu**: Lisavõimalus kasutada vahemälu võib suurendada kasutamist
- **Eksporditud meedia**: automaatse ekspordi funktsioonid kasutavad lisaruumi

Tüüpiline kasutus ulatub 2–10Gb-ni, sõltuvalt seadistustest ja kasutusest.

### :shield: Kas M³ on turvaline ja privaatne? {#security-privacy}

Jah! M³ on loodud turvalisust ja privaatsust silmas pidades:

- **Kohalik salvestus**: Kõik koosoleku andmed salvestatakse kohalikult sinu arvutisse
- **Otsene allalaadimine**: Meedia allalaadimine toimub otse Jehoova tunnistajate ametlikult veebilehelt
- **Avatud lähtekood**: Kood on avatud läbivaatamiseks ja kontrollimiseks
- **Veateated**: Veateadete esitamiseks võidakse koguda piiratud hulgal andmeid

Üksikasju loe M³ [privaatsuspoliitikast](privacy).

### :arrows_clockwise: Kui tihti kontrollib M³ uuendusi? {#update-frequency}

M³ kontrollib uuendusi:

- **Rakenduse värskendused**: kontrollib automaatselt uute versioonide olemasolu iga kord, kui rakendus avatakse
- **Meedia uuendused**: kontrollib automaatselt iga kord, kui rakendus avatakse, kas on olemas uusi koosoleku meediafaile
- **Keele uuendused**: uute keelte dünaamiline tuvastamine vastavalt vajadusele
