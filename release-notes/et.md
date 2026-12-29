<!-- markdownlint-disable no-duplicate-heading -->

# Mis on uut

Täielik nimekiri versioonide vahelistest muudatustest on esitatud failis CHANGELOG.md GitHubis.

## TULEVANE VERSIOON

### ✨ Uued funktsioonid

- ✨ **Zoomi koosolekuhaldur**: Ava koosolek, jaga meediat, lülita mikrofoni ja kaamerat, vaigista kõik ja reageeri tõstetud kätele Zoomis ka macOS-is, ükskõik mis keeles Zoom on, seadistusabilise abiga. Akende paigutus jääb ainult Windowsi. _(beeta)_
- ✨ **Koosoleku taimer**: Nädalasisese koosoleku osad võetakse nädala töövihikust koos nende pealkirjade, arvu ja kestustega, selle asemel et küsida, mitu osa igas jaotises on. Käsitsi muudetud kestused ja osade arv jäävad alles.
- ✨ **Meedialoend**: Nädalasisese koosoleku meedia on rühmitatud selle töövihiku osa pealkirja ja kestuse alla, mille juurde see kuulub. Igal osal, ka koguduse piibliuurimisel, on oma jaotise värv, ja mitme osa juurde kuuluv meedia on näha neist igaühe all.
- ✨ **Meedialoend**: Vahitorni-uurimise pildid on rühmitatud nende lõikude alla, mille juurde need kuuluvad, nagu nädalasisese koosoleku osadki. Pildid, mis ei kuulu ühegi lõigu juurde, näiteks kasti pildid, on pealkirja **Kastid ja muu meedia** all.
- ✨ **Meedialoend**: Vahitorni-uurimine on nädala artikli värvi, nagu ajakirjas.
- ✨ **Parts From Zoom**: Show a part presented from Zoom on the TV with one button beside its title in the media list, **Show Zoom on TV**, then bring the media display back with the same button. It replaces the **Hide media display** and **Show media display** steps. Once Zoom is set up in M³, every part has the button, even without media, and the public talk and the Watchtower Study have it beside their section's title.
- ✨ **Parts From Zoom**: While the TV shows Zoom, show an orange bar at the bottom of the window with the part, how long it has been on, and a button to bring the media display back.

## v26.12.5

### ✨ Uued funktsioonid

- ✨ **OBS Studio ja Zoom**: Uus seade **Jaga pilte OBS Studio kaudu ja videoid Zoomi kaudu** võimaldab mõlemal integratsioonil koos töötada, kui mõlemad on seadistatud: pilte näidatakse Zoomis OBS Studio pildi- või meediastseeni kaudu, samal ajal kui videoid ja muud meediat jagatakse otse Zoomis ning OBS Studio jääb oma kaamerastseeni. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest OBS Studio.
- ✨ **Kaugkuva**: Uus seade **Näita tõstetud käsi alati loendina** hoiab Zoomi osalejad, kelle käsi on tõstetud, alati taimeri kõrval nummerdatud loendis, suure kollase käe ja nimede rea asemel, ka ilma fookusvaateta ning ilma pildi või videota. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest Kaugkuva.
- ✨ **Kohalik keelevariant**: Kasuta video piirkondlikku versiooni, kui ametlikul veebisaidil see olemas on, näiteks Kanada prantsuse keeles prantsuskeelse koguduse jaoks Kanadas. M³ kasutab seda, kui see on tavalisest versioonist sama pikk, sest siis on see sama film oma heliribaga. Kui pikkus erineb, on see erinev film: M³ jätab tavalise versiooni alles ja märgib video meedialoendis. See nupp avab mõlema versiooni kõrvuti võrdluse, kus on mõlemast samadel hetkedel võetud pildid, et valida, millist kasutada. Uus seade **Kohalik keelevariant** meedia keele all valib variandi arvuti ajavööndi ja piirkondlike seadete järgi, ilma selle asukohta otsimata. Uutes profiilides on see sees. Olemasolevates profiilides jääb see välja, ja M³ soovitab seda, kui nende piirkonnas on variant olemas. Videote valikuaken märgib ka videod, mis on kohalikus variandis saadaval.
- ✨ **Koosoleku taimer**: Uus seade **Lühenda hilja alanud uurimist** lõpetab koguduse piibliuurimise ja Vahitorni-uurimise tagasilugemise nende planeeritud lõpuajal, nii et hilja alanud uurimist lühendatakse ja koosolek saab siiski õigel ajal lõppeda. Uurimine ei saa kunagi rohkem aega, kui on planeeritud. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest Koosoleku taimer.
- ✨ **Zoomi osade sammud**: Lisa iga Zoomi kaudu esitatava osa jaoks meedialoendisse sammud **Peida meediaaken** ja **Näita meediaakent**. Klõpsa esimesel osa alguses, et teler näitaks Zoomi, ja teisel, kui osa on lõppenud. Kui M³ küsib enne koosolekut, kas keegi esineb Zoomi kaudu, viib vastus **Jah** osade valikuni, kus on kiirvalikud tavapäraste osade ja kõigi õpilaste ülesannete jaoks ning võimalus lisada ka oma osi. Nädalasisese koosoleku osa puhul, mille jaotises on ka teisi osi, küsib M³, milline meedia selle juurde kuulub, ja paneb osa sammud selle ümber. Avaliku kõne sammud lähevad pärast selle avalaulu, kõne meedia ümber. Samme saab lohistada kuhu tahes, kuid osa samm **Näita meediaakent** jääb alati tema sammu **Peida meediaaken** järele ja kummalgi on kirjas, mida teler pärast sellel klõpsamist näitab: osa esitajat Zoomis või meediaakent. Osad on nummerdatud nagu töövihikus. Muuda osi igal päeval menüüst **Lisa meediafail** › **Zoomi osade sammud** või läbi tänase koosoleku jaoks kogu seadistus uuesti menüüst **Lisa meediafail** › **Seadista Zoom kaugosalejate jaoks**.
- ✨ **Diagnostikapaketid**: Kui midagi läheb valesti, saada aknast „Sellest rakendusest“ M³ arendajatele diagnostikapakett: teave sinu süsteemi kohta, M³ logi viimase 5 seansi kohta, M³ seaded ja see, mida M³ parajasti tegi. Vali, milliseid neist saata, ja vaata enne täpselt, mida igaüks neist sisaldab. M³ jätab välja selle, mis võiks tuvastada sind või sinu kogudust, näiteks nimed, märkmed, salasõnad ning sinu kaustade ja failide nimed, ja paketti näevad ainult arendajad. Pakett saab lühikese koodi: **Teata probleemist GitHubis** avab veateate vormi, kuhu on juba sisestatud see kood, M³ versioon ja sinu operatsioonisüsteem. Nupp **Teata probleemist**, mis on samuti aknas „Sellest rakendusest“, soovitab üks kord seansi jooksul kõigepealt paketi saata.

## v26.12.3

### ✨ Uued funktsioonid

- ✨ **Õige aeg**: Kui arvuti kell on 30 sekundit kuni 15 minutit taga või ees, lähtub M³ nüüd õigest ajast, mida ta ise internetist kontrollib, ja annab sulle sellest teada. Õigest ajast lähtuvad koosoleku tagasilugemine, koosoleku taimer, taustamuusika, Zoomi automatiseerimised ja kaugkuva. Arvuti enda kella ei muudeta. Kui see eksib rohkem, pole kuupäev, kellaaeg või ajavöönd õigesti seadistatud: sel juhul annab M³ sulle sellest teada ja lähtub nagu varemgi arvuti kellast. Kui soovid alati kasutada arvuti kella, lülita kaardil **Globaalsed eelistused** välja säte **Paranda aega, kui selle arvuti kell on vale**.
- ✨ **Keeled**: M³ on nüüd saadaval jaapani, rumeenia ja suahiili keeles.

## v26.12.1

### ✨ Uued funktsioonid

- ✨ **Meediamärkmed**: Uus seade **Meediaelementide märkmed** võimaldab lisada mis tahes meediaelemendile selle menüüst lühikese märkme, näiteks sõna või fraasi, mille kõneleja avaliku kõne ajal ütleb ja mis on sulle märguandeks pildi või video näitamiseks. Märge kuvatakse elemendi nime all väiksemas kaldkirjas, hiirekursori viimisel selle kohale näed kogu märget ning meedialoendi otsing leiab ka märkmed. See on ainult sinu jaoks, M³-s: seda ei näidata kunagi meediaaknas ega kaugkuval, seda ei kasutata kunagi eksporditud failide nimedes ega lisata kunagi veaaruannetesse ning element säilitab oma nime. Märkmed jäävad oma elementide juurde, kui neid liigutatakse, sorteeritakse või uuesti alla laaditakse, ja seade väljalülitamine ainult peidab need. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest Kasutajaliides & kiirklahvid.
- ✨ **Suumimine/nihutamine**: Kaks uut seadet aitavad suurendatud pilti liigutada täpselt külgsuunas või üles-alla, mida on pisipilti lohistades raske täpselt tabada, eriti kui pilt on palju suurendatud. **Näita suurendatud piltidel nooli** toob lohistamise kõrvale tagasi nooled suurendatud pildi pisipildi ülaosas: klõpsa ühel neist, et veidi liikuda, või hoia seda all, et liikumist jätkata, kas hiire või sõrmega. Kui seade **Hoia all Shift-klahvi, et liigutada suurendatud pilte sirgjooneliselt** on sisse lülitatud, liigub pilt pisipilti lohistades Shift-klahvi all hoides ainult selles suunas, kuhu sa seda kõige rohkem lohistad. Shift + klõps valib endiselt meediaelementide vahemiku ja Shift + hiirerullik suumib endiselt. Vaikimisi on mõlemad välja lülitatud; need leiad seadetest jaotisest Kasutajaliides & kiirklahvid.
- ✨ **Tagasivõtmine meedialoendis**: Uus seade **Meedialoendi muudatuste tagasivõtmine** muudab meediaelementide peitmise, kustutamise ja liigutamise lihtsalt tagasivõetavaks, näiteks pärast valet klõpsu koosoleku ajal. Pärast iga sellist muudatust näitab M³ mõne sekundi jooksul nuppu **Võta tagasi** ning Ctrl+Z (Macis Cmd+Z) võtab viimased muudatused ükshaaval tagasi, kõige rohkem 20 viimast, kuni avatakse teine päev või profiil. Liigutamine hõlmab uut järjestust, kas lohistades või valikutega **Liiguta üles**/**Liiguta alla**, ning valikuid **Liiguta jaotisesse** ja **Lähtesta järjestus**. Tekstiväljades võtab Ctrl+Z endiselt sisestatud teksti tagasi. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest Kasutajaliides & kiirklahvid.
- ✨ **Meedia ettevalmistamine**: Meediaelemendi saab nüüd M³ peaaknas valmis seada enne, kui keegi seda näeb. Iga video, helifaili ja pildi menüüs olev **Valmista ette** ning video või helifaili pisipildil olev kestus avavad selle eraldi vaates, mis on tähistatud märkega, et see pole eetris, ja rohelise katkendjoonega raamiga ning kust miski meediaaknasse ei jõua. See asendab akna, kus määrati kohandatud algus- ja lõpuajad. Video mängib seal ilma helita ning seal on ajariba ja nupud (või klahvid ← ja →), et liikuda ühe kaadri kaupa tagasi või edasi. Selle algus ja lõpp määratakse rohelise riba käepidemeid lohistades (pilt järgib neid), nuppudega **Alusta siit** ja **Lõpeta siin** või täpseid aegu sisestades ning vaade näitab, kui kaua see ekraanil mängib. Pilti saab seal suurendada ja liigutada, pisipildist suuremana, ning pisipilt muutub kaasa; kui uued suumimise/nihutamise seaded on sisse lülitatud, saab kasutada ka nende nooli ja Shift-klahviga lohistamist. Muudatused rakenduvad kohe ja **Võta muudatused tagasi** taastab selle, mis elemendil oli vaate avamisel. Seejärel näitab **Näita ekraanil** elementi, nagu seda teeb selle esitamisnupp.

## v26.12.0

### ✨ Uued funktsioonid

- ✨ **Kaugkuva**: Taimeri kaugkuva on nüüd kaugkuva, millel on seadetes oma jaotis. Lisaks taimerile saab see näidata tagasilugemist koosoleku alguseni (koosolekute ajakava järgi), Zoomi osalejate nimesid, kes on käe tõstnud, ja beetaversioonina pilte ja videoid, mida meediaaken näitab (seade esitab neid ise, vaigistatult ja M³-ga samas tempos, videote puhul koos järelejäänud ajaga), igaüht oma lülitiga. See hoiab seadme ekraani sees, kui M³-s pole valikut **Hoia ekraan sees** välja lülitatud, ja on must, olenemata taimeri akna värvidest. Tahvelarvuti või telefon tuleb nüüd enne millegi nägemist siduda: skanni QR-kood, mida M³ näitab, või ava aadress ja sisesta 6-kohaline kood, mis muutub iga minuti järel ja töötab ainult siis, kui M³ seda näitab. Seotud seadmed jäetakse meelde, neid saab ümber nimetada või unustada ning tegevussaarel olev uus kaugkuva nupp näitab, kas mõni neist on ühendatud, ja avab selle hüpikakna QR-koodi, koodi ja seotud seadmetega. Koosolekupäevadel avab M³ selle hüpikakna pärast Zoomi samme ja laulude kontrolli ise, kuni mõni seotud seade ühendub. Profiilid, mis kasutasid taimeri kaugkuva, jätavad selle sisse samas pordis; nende tahvelarvuti tuleb siduda vaid üks kord.

## v26.11.6

### ✨ Uued funktsioonid

- ✨ **Zoom teleris**: Enne iga koosolekut küsib M³ nüüd, kas keegi esitab sel päeval mõne osa Zoomi kaudu (nädalavahetuse koosolekul, kas kõneleja esineb Zoomi kaudu). Kui jah, aitab see Zoomi akna teleris valmis seada, et kõik saalis olijad näeksid teda, kui on tema osa aeg: see peidab hetkeks meediaakna, et saaksid kontrollida, kas Zoomi aken on teleris ja täidab kogu ekraani, ütleb, kuidas aken täisekraanile panna, kui see ekraani ei täida, näitab meediaakent uuesti Zoomi akna peal, juhib tähelepanu nuppudele, millega meediaakent peita ja näidata, kui on aeg Zoomi akent näidata, ning annab siis teada, kui kõik on valmis. Kui Zoomi koosolekuhaldur on sisse lülitatud, liigutab M³ ka Zoomi teise akna teleriekraanile ja paneb selle ise täisekraanile. Et M³ seda enam ei küsiks, vali **Ära enam küsi** või lülita seadetes jaotises Koguduse koosolekud välja **Abi Zoomi seadistamisel kaugosalejate jaoks**.
- ✨ **Laulude kontroll enne koosolekut**: Koosoleku päeval kontrollib M³ nüüd selle päeva laule kohe, kui meedia on olemas, ja uuesti iga muudatuse järel, kuni koosolek algab. Kui mõni laul on koosolekul rohkem kui üks kord, kui nädalavahetuse koosolekul pole veel avaliku kõne laulu või kui ringkonnaülevaataja külastuse ajal pole tema kõnele järgnevat laulu veel lisatud, annab M³ sellest teada kogu akent katval ekraanil. Sealt viib **Näita mulle** laulu juurde, **See on meelega** ja **Sel nädalal avalikku kõnet ei ole** lõpetavad selle kohta küsimise sel päeval ning **Lisa laul** avab laulu valiku selle koosolekuosa jaoks. Ekraan jääb alles, kuni sa vastad, isegi kui koosolek algab. Pärast nuppu **Hiljem** küsib see 5 minutit enne koosolekut veel korra, kui midagi pole ikka parandatud. Laulu lisamisel, mis on koosolekul juba olemas, küsitakse nüüd kõigepealt kinnitust ja hoiatus mitu korda esinevate laulude kohta kuvatakse nüüd ka nädalasisese koosoleku puhul.
- ✨ **Nõuannete taimer**: Uus seade **Ajasta nõuanded eraldi** ajastab Piibli lugemise ja iga „Valmistume kuulutustööks“ osa järel antavate nõuannete minuti eraldi osana ning näitab seda selle osa all, millele need järgnevad. **Järgmine osa** liigub õpilase osalt nõuannetele ja siis järgmise osa juurde, nii et juhataja näeb, kui palju minutist on veel jäänud, samal ajal kui õpilase enda aeg salvestatakse endiselt ajaarvestuse aruande jaoks, kus nõuanded on eraldi real. Koosoleku ajakava, planeeritud algusajad ja graafikust ees või maas olemise näidik jäävad samaks. Vaikimisi on see välja lülitatud; selle leiad seadetest jaotisest Koosoleku taimer.

## v26.11.5

### ✨ Uued funktsioonid

- ✨ **Ringkonnaülevaataja külastus ja mälestusõhtu nädal**: Ringkonnaülevaataja külastuse ajal ja mälestusõhtu nädalal annab sellest märku silt akna ülaosas kuupäeva kõrval. Kui viid hiirekursori selle kohale, näed, mis on valitud päeval teisiti, näiteks et nädalasisene koosolek nihkub teisipäevale, millise meedia M³ siis peidab või millise koosoleku mälestusõhtu asendab. Külastuse ajal tavapärasel nädalasisese koosoleku päeval või koosolekupäeval, mille mälestusõhtu asendab, selgitab tühi leht nüüd, miks koosolekut ei toimu, ja nupp viib teisipäevale või mälestusõhtu päevale. Kalendris saavad selle nädala koosolekupäevad nädala värvi ning nädala nimi on kirjas selle kuupäevade all.
- ✨ **Linux ARM-il**: M³ on nüüd saadaval ka 64-bitise ARM-protsessoriga (arm64) Linuxi arvutitele, näiteks 64-bitise süsteemiga Raspberry Pi 4 või 5 või Linuxit kasutav Snapdragoni protsessoriga sülearvuti: AppImage'ina, mis uuendab end ise nagu x86_64 oma, ja Snap Store'is. See on uus, seega anna palun teada kõigest, mis sinu arvutis ei tööta.

## v26.11.4

### ✨ Uued funktsioonid

- ✨ **Teise jaotisesse liigutamine**: Meediaelemendi menüüs on nüüd alammenüü **Liiguta**, kus on Liiguta üles, Liiguta alla ja päeva teised jaotised, et saaksid elemendi ühe klõpsuga teise jaotisesse saata, selle asemel et seda sinna lohistada. Kui valitud on mitu elementi, koondab **Liiguta jaotisesse** need kõik selle jaotise lõppu, mille valid; jaotist, kus need kõik juba on, ei pakuta.

## v26.11.3

### ✨ Uued funktsioonid

- ✨ **Meedia, mida sinu arvuti ei suuda esitada**: Mõnes arvutis esitatakse osa videoid ilma pildita või ilma helita: HEVC-video graafikakaardil, mis ei suuda seda dekodeerida, vana AVI- või MPEG-4-video või AC-3- või DTS-heliga film. M³ annab nüüd kohe teada, kui leiab sellise faili, nii meediaelemendil kui ka teavituses, ja koosolekueelne paneel tuletab seda meelde, nii et saad probleemi lahendada aegsasti enne, kui faili vaja läheb. Samuti ei soovita M³ sellise video puhul enam riistvaralist kiirendust keelata, mis teeks olukorra ainult hullemaks. „Teisenda“ teeb koopia, mida saab esitada igas arvutis, ja kasutab võimaluse korral sinu graafikakaarti, et M³ ja koosolek kulgeksid sujuvalt. Edenemist näeb meediaelemendil ja meediafailide sünkroniseerimise hüpikaknas, kus saad teisendamise ka tühistada. Sinu imporditud fail asendatakse selle teisendatud koopiaga; jagatud kaustast pärit fail jääb muutmata ja M³ esitab selles arvutis hoitavat teisendatud koopiat.

## v26.11.2

### ✨ Uued funktsioonid

- ✨ **Seadete PIN-kood**: Profiili seadeid saab nüüd kaitsta PIN-koodiga, et midagi kogemata ei muutuks. Määra see jaotises Seaded > Lisavalikud. Seda on vaja ka profiili kustutamiseks. Kui see ununeb, saab see, kellel on õigus seadeid muuta, selle eemaldada kasutusjuhendis toodud sammude järgi.

## v26.11.0

### ✨ Uued funktsioonid

- ✨ **Taimeri kaugkuva**: Kõnepuldi tahvelarvuti taimerilehel on valikuline fookusvaade, mille saad sisse lülitada seadetes. See näitab aega suures edenemisrõngas, mis muutub viimasel minutil kollaseks ja seejärel üleaja korral punaseks koos üleaja näiduga (+02:18), ning loetleb selle kõrval Zoomi osalejad, kes on käe tõstnud, selles järjekorras, nagu nad seda tegid: esimesed neli nimepidi, ülejäänud arvuna. Iga uus käsi vilgub kolm sekundit tekstiga „Käsi tõstetud“ ja loend uueneb, kui käed tõusevad ja langevad. Praegune vaade jääb vaikeväärtuseks.
- ✨ **Zoomi koosolekuhaldur (beeta, Windows)**: Nüüd on võimalik tõstetud käsi märkida ilma osalejate üle kontrolli omamata. Kui valik „Näita ainult käe tõstmisi“ on sisse lülitatud (seadete jaotises „Käe tõstmise abivahend“), märkab M³ endiselt, kes tõstab käe – nii teavituses kui ka juhatajale mõeldud taimeri ekraanil –, kuid ei näita nuppe, millega osaleja mikrofoni sisse lülitada või käsi alla lasta: need ülesanded jäävad Zoomis endas audio-video operaatori ülesandeks. See on kasulik juhul, kui Zoom ei kuva M³-le vajalikke osalejate juhtnuppe või kui operaator eelistab ise juhtimist enda käes hoida.

## v26.10.2

### ✨ Uued funktsioonid

- ✨ **Funktsioonisoovitused**: Aeg-ajalt soovitab M³ lühikeses aknas „Kas teadsid?“ mõnda funktsiooni, mida profiil veel ei kasuta, ja selgitab, mida see teeb. See näitab iga kord, kui profiil avatakse, kõige rohkem ühte soovitust, mitte kunagi ajavahemikus 15 minutit enne koosolekut kuni selle lõpuni, ning jätab iga vastuse meelde: „Tuleta mulle hiljem meelde“ viib soovituse järjekorra lõppu, „Ei, aitäh“ peidab selle jäädavalt ja „Lõpeta funktsioonide soovitamine“ lülitab profiili jaoks kõik soovitused välja. Arvesse läheb ka seadistusviisardis antud vastus „Ei“ ning vastused saab lähtestada seadetes jaotises „Lisavalikud“.
- ✨ **Zoomi koosolekuhaldur (beeta, Windows)**: M³ saab nüüd sinu ekraanidel paigutada oma akna ja Zoomi koosolekuakna. Zoomi seadistusabilise kaks uut sammu küsivad, kuhu Zoomi koosolek peaks minema. Oma ekraanide kaardil valid Zoomi ekraani (mitte kunagi seda, mida täidab meediaaken) ja selle, kas Zoom on sellel üksi või jagab seda M³-ga. Seejärel lohistad selle ekraani tegelikku kuju näitaval joonisel eraldajat, et jagada ekraan kahe akna vahel; eraldaja kinnitub tavapärastele suhetele. Kohe kui koosolek avaneb, avab M³ Zoomi osalejate loendi, kui seda palusid, paneb seejärel mõlemad aknad paika ja hoiab sellest hetkest Zoomi seal: kui Zoom ise oma akent liigutab või selle suurust muudab (pärast ekraani jagamist või kui osalejate loend avaneb või sulgub), paneb M³ selle tagasi, samas kui aken, mida liigutad ise, jääb kuni järgmise koosolekuni sinna, kuhu selle panid. Iga kord, kui M³ Zoomi omal algatusel liigutab, annab teavitus sellest teada ja laseb sul selle kohe peatada, kuni M³ taaskäivitumiseni või jäädavalt. Kui Zoom jagab meediaakent, mis peidab Zoomi koosolekuakna, avab M³ selle asemel Zoomi osalejate loendi, et näeksid ikka, kes tõstab kommenteerimiseks käe. Kui Zoomi seade „Meeting window view“ on väärtusel „Dual window“ (Zoomi vanemates versioonides „Use dual monitors“), läheb Zoomi teine aken täisekraanil meediaakna taha, seega näed seda, kui meediaakna peidad. M³ saab ka kaks akent Windowsi enda kinnitamisfunktsiooniga kõrvuti paigutada, nii et nendevahelise piiri lohistamine muudab mõlema suurust. Zoomi hüpikakna nupp „Paiguta aknad“ paneb igal ajal kõik tagasi paika ja paigutust saab hiljem muuta seadetes jaotises Zoomi koosolekuhaldur. See salvestatakse iga arvuti jaoks eraldi, kuna see sõltub selle ekraanidest.

## v26.10.1

### ✨ Uued funktsioonid

- ✨ **Zoomi koosolekuhaldur (beeta, Windows)**: Uus integratsioon, mis juhib iga koosoleku eel ja järel Zoomi sinu eest. See saab käivitada sinu koguduse Zoomi koosoleku, kui enne koosolekut algab taustamuusika. Kui muusika vahetult enne koosoleku algust peatub, ühendab see arvuti heli, lülitab sisse mikrofoni ja korraldaja video ning vaigistab kõik, lubamata neil oma heli sisse lülitada. Kui muusika mängib enne või pärast koosolekut, teeb see vastupidist: katkestab arvuti heli ühenduse, lülitab korraldaja video välja ja lubab kõigil oma heli uuesti sisse lülitada (paludes neil seda teha). Samuti saab see meedia näitamise ajal meediaakent Zoomis automaatselt jagada, tagades, et jagatakse just meediaakent ja mitte kunagi midagi muud sinu ekraanilt. Tegevussaare uus Zoomi nupp näitab, kas Zoomi koosoleku aken leiti, ja võimaldab neid samme käsitsi käivitada. Seadistusabiline, mida pakutakse valiku sisselülitamisel (esialgne seadistusviisard pakub seda nüüd Windowsis kiirklahviga ekraani jagamise asemel) ja mis on igal ajal saadaval Zoomi nupu või seadete kaudu, kontrollib sinu Zoomi, õpib selgeks selle mikrofoni- ja kaameranuppude nimed sinu keeles ning proovib kõik sammud koos sinuga läbi. Kui M³ käivitub, kontrollib see ka, kas kõik, mida see Zoomis automatiseerib, töötab, avades koosolekupäevadel vajaduse korral koosoleku tunni ja veerandi jooksul enne selle algust (kui teised on juba koosolekul, ainult vaadates ja midagi vajutamata); kui miski ei tööta, annab see sulle teada ja peatab oma Zoomi automatiseeringud, kuni M³ taaskäivitatakse või uus kontroll õnnestub, et koosoleku ajal midagi valesti ei läheks. See kontroll on vaikimisi sisse lülitatud ja selle saab seadetes välja lülitada. Iga sellise sammu õnnestumisel märgitakse koosoleku kiirtoimingute koosolekueelses ja -järgses kontrollnimekirjas vastavad meeldetuletused sinu eest tehtuks märkega „Zoomis automaatselt tehtud“. Kuna seda ei saa kasutada koos kiirklahviga ekraani jagamisega, kuvatakse seadetes selle valiku all, mis pole saadaval, märkus, milline valik tuleb välja lülitada. See töötab olenemata Zoomi keelest ega vaja peale Zoomi enda midagi muud installida.

- ✨ **Koosoleku taimer**: Kohandatud osi saab nüüd lisada ka koosolekupäevadel – juhtiva kogu teadaannete, eriprogrammide ja kõige muu jaoks, mida tavapärases ajakavas pole. Igaüht neist ajastatakse nagu iga teist osa ning selle nime ja pikkust saab muuta taimeri hüpikaknas või osade loendis.

- ✨ **Koosoleku taimer**: Kiirem juurdepääs taimerile. Kui viid hiirekursori tegevussaare taimerinupu kohale, näed nüüd ajastatavat osa ning nuppe Käivita, Paus, Peata ja Järgmine osa, ilma hüpikakent avamata (seade, mis on vaikimisi sisse lülitatud). Uus seade hoiab ka kogu osade loendi ja taimeri juhtnupud alati nähtaval põhiakna paremas servas olevas paneelis.

- ✨ **Koosoleku taimer**: Uus tagasilugemise kuva „Analoogkell ajakaarega“ näitab osale jäänud aega analoogkella sihverplaadil sektorina, alates minutiosutist kuni planeeritud lõpuni, nii et ühe pilguga näeb nii kellaaega kui ka seda, kui palju aega on jäänud. Ületatud aega näidatakse punase sektorina. See töötab ka koosolekueelse tagasilugemise ajal ja üleslugemise režiimis.

- ✨ **Koosoleku taimer**: Koosolekueelse tagasilugemise silt on nüüd „Koosoleku alguseni“ ja taimeri ekraanil näidatakse ajastatava osa nime, nii et „4:59“ ei saa enam kellaajaga segi ajada.

- ✨ **Koosoleku taimer**: Iga päeva salvestatud ajad saab pärast kinnitust korraga kustutada taimeri hüpikaknas või põhiakna taimeripaneelis.

- ✨ **Zoomi koosolekuhaldur (beeta, Windows)**: Uus tõstetud käte abiline. Koosoleku ajal jälgib M³ Zoomi osalejate loendis tõstetud käsi. Kui keegi tõstab käe, saab operaator M³-s kuvatava teate abil selle osaleja heli ühe klõpsuga sisse lülitada ning, kui ta on rääkimise lõpetanud, teise klõpsuga tema heli uuesti vaigistada ja käe langetada; tegevussaare Zoomi nupp loetleb tõstetud käed samade nuppudega. Iga toiming suunatakse Zoomis just selle osaleja reale tema täpse nime järgi ja kui kahel osalejal on sama nimi, ei puuduta M³ kumbagi. Kui koosoleku taimer on lubatud, ilmub juhataja jaoks taimeri ekraanile ka suur käsi koos osaleja nimega ning seda saab ka käsitsi sisse lülitada taimeri või Zoomi hüpikaknast. M³ õpib ühe nupuga selgeks, kuidas Zoom sinu keeles tõstetud käsi märgib (see tõstab ja langetab sinu enda käe); seda pakutakse ka seadistusabilises.

- ✨ **Koosoleku taimer**: Uus valikuline taimeri kaugkuva. Kui see on sisse lülitatud, pakub M³ kohalikus võrgus veebilehena taimeri ekraani koopiat, mida saab ainult vaadata, nii et kõnepuldi juures olev tahvelarvuti või telefon saab näidata kõnelejale järelejäänud aega, ilma et see oleks koguduse ekraanil või Zoomi jagamises. Leht järgib taimerit reaalajas (osad, koosolekueelne tagasilugemine, kell, ületatud aja värvid, käetõstmise märguanne) ning kõik juhtnupud jäävad M³-sse. Avatavad aadressid on näidatud taimeri hüpikaknas koos kopeerimisnupuga.

- ✨ **Seadistusviisard**: Seadistusviisard küsib nüüd, kas hoiad koosolekute faile mõnes pilvesalvestuse rakenduses, näiteks Dropboxis, OneDrive'is, iCloud Drive'is või Google Drive'is. Kui jah, aitab see seal jagatud kausta valida ja näitab, kuidas see töötab: M³ loob iga eelseisva koosoleku jaoks kausta, mille nimeks on koosoleku kuupäev, ja sinna pandud failid lisatakse sellele koosolekule automaatselt igas arvutis, mis seda kausta kasutab.

## v26.9.0

### ✨ Uued funktsioonid

- ✨ **Koosolekueelsed ja -järgsed kiirtoimingud**: Uus suurte nuppudega paneel aitab koosoleku eel ja vahetult pärast seda – reaalajas tagasilugemine, taustamuusika käivitamine ja peatamine ühe klõpsuga, salvestamise alustamine ja lõpetamine ning iga koguduse oma kontrollnimekiri, mis on jaotatud kategooriatesse ja mida saab muuta seadetes. Koosolekueelne paneel suletakse automaatselt, kui koosolek algab ja kontrollnimekiri on täidetud (või pärast lühikest ooteaega), ning selle saab alati ka käsitsi sulgeda.

## v26.8.0

### ✨ Uued funktsioonid

- ✨ **Kogu rakenduse ümberkujundus**: Ulatuslik visuaalne ja kasutuskogemuse värskendus dialoogiakendes, meedialoendis/-pealkirjas, seadetes ja seadistusviisardis. Seadistusviisard on nüüd üles ehitatud nii, et igal ekraanil kuvatakse üks küsimus ning ekraani allosas on edenemisriba. Kõik sisestusaknad asendati ühtse, rakenduse kujundusega dialoogiaknaga ning PDF-i lehekülgede vahemiku valimiseks (väljaannetest ja lohistamise teel importimisel) kasutatakse nüüd vaba teksti sisestamise asemel pisipiltide ruudustikuga valijat. Lisati uus kiirjuhendi ringkäik, mis algab pärast seadistusviisardi lõpetamist. Samuti on värskendatud kaartide ja päiste kujundust koos tumedat režiimi arvestavate varjudega ning parandatud mitut tumeda režiimi kontrastiprobleemi (aktiivsete väljade sildid, allalaadimise edenemise protsendid).
- ✨ **Seadete leht**: Leht on ümber kujundatud kahepaneeliliseks ning sellel on uus jaotis „Globaalsed eelistused“, kuhu tõsteti automaatse uuendamise ja beetauuenduste lülitid dialoogiaknast „Sellest rakendusest“ (mis on nüüd puhtalt informatiivne).
- ✨ **Nupp „Lisa juurde meediafaile“**: Lisati seade, millega saab täpselt valida, millistes koosoleku jaotistes kuvatakse kiirnupp „Lisa juurde meediafaile“, ning seade nupu kompaktse (ainult ikooniga) režiimi jaoks.
- ✨ **Meedialoend**: Lisatavad elemendid näitavad nüüd tühja ala asemel laadimise kohatäiteid, meediarühmade märgil näidatakse peidetud elementide arvu (nt „9 kirjet (2 peidetud)“), rühma sees olevaid elemente saab lohistades ümber järjestada ning väga kitsa akna korral muutuvad elemendid kompaktseteks kohtspikriga kiipideks, et rida ei oleks liiga täis.

## v26.7.7

### ✨ Uued funktsioonid

- ✨ **Meedia eelvaate kvaliteet**: Meedia eelvaade kuvab videokaadreid, kasutades kõrgekvaliteedilist vähendamist, mis kõrvaldab ebaühtlased ja udused eelvaated (eriti tekstirohke sisu puhul, nagu laulud). Eelvaade lülitub ka automaatselt välja, kui see peab ühe video puhul korduvalt korrigeerima taasesituse nihkeid, kuid seda saab ühe klõpsuga uuesti sisse lülitada.

## v26.7.6

### ✨ Uued funktsioonid

- ✨ **Koguduse piibliuurimise videote välistamine**: Lisati seade, mis võimaldab välistada koguduse piibliuurimise videod teatud väljaannetest (vaikimisi on valitud raamat **Julgelt koos Jumalaga**), koos otsingufunktsiooniga väljaannete valikuga.
- ✨ **Dokumendi leheküljenumbrid**: Väljaannete jaotises ja JWPUB-i imporditud nimekirjades kuvatakse nüüd iga dokumendi pealkirja järel selle leheküljenumber (või numbrid, kui dokumendil on mitu lehekülge). See aitab sul kiiresti leida konkreetset meediat, kui tead leheküljenumbrit, millel see asub.

## v26.7.4

### ✨ Uued funktsioonid

- ✨ **Puuduva meedia taastamine**: Meediaelementidel, mille kohalik fail on puudu (nt kustutatud vahemälu automaatse tühjendamise käigus või käsitsi eemaldatud), kuvatakse nüüd keelatud esitusnupp, märge „kadunud“, milles on nimetatud otsitav fail, ning uus tegevus „Leia fail“, mille abil saab elemendi uuesti seostada kettal oleva failiga.
- ✨ **Ühilduvushoiatus**: Lisati sulgev bänner, mis hoiatab kasutajaid peagi toetamata jäävatest operatsioonisüsteemi ja arhitektuuri kombinatsioonidest (macOS 12 Monterey ja Windows 32-bit), et nad saaksid uuendada enne, kui tulevased rakenduse värskendused nõuavad uuemat süsteemi toetust.

## v26.7.0

### ✨ Uued funktsioonid

- ✨ **Seotud heliesitus**: Lisati tugi ühe faili heli ja teise faili video üheaegseks esitamiseks. See võib olla kasulik muusikaga saadetud slaidide esitamisel.
- ✨ **Vaadatud meedia paigutused**: Lisati vaadatud meediaelementide ja jaotiste järjekorra salvestamine vaadatud kaustade vahel. See tagab, et meedialoend kuvatakse ühtmoodi ka siis, kui jälgitav kaust sünkroonitakse eri seadmete vahel.

## v26.6.1

### ✨ Uued funktsioonid

- ✨ **Meedia eelvaade**: Lisati reaalajas töötav meedia eelvaate kiht, mida saab sisse ja välja lülitada seadete menüüs või ekraanil kuvatavas hüpikaknas.
- ✨ **Meedia otsimine**: Meedialoendisse on lisatud kiirotsingukast, mis võimaldab meediat pealkirja järgi kiiresti üles leida. Selle kasutamiseks piisab, kui kasutada otsingu jaoks tavapärast kiirklahvi (Ctrl+F või Cmd+F).
- ✨ **Seadete filtreerimine**: Seadete lehele on lisatud filtri lahter, mis võimaldab seadeid otsida märksõna või kategooria järgi. Selle kasutamiseks klõpsa lihtsalt seadete lehe paremas ülemises nurgas asuvat otsingunuppu või kasuta otsinguks tavapärast kiirklahvi (Ctrl+F või Cmd+F). See võimaldab sul leida seadeid märksõna või kategooria järgi.
- ✨ **Hoiatus taustamuusika kattumise kohta**: Lisati hoiatus, kui meedia käivitatakse ajal, mil taustamuusika juba mängib. Kasutajad saavad teate kaudu taustamuusika peatada.

## v26.6.0

### ✨ Uued funktsioonid

- ✨ **Taimer**: Lisati analoogkuva režiimid ja ajastamise aruande staatus.
- ✨ **Profiilid**: Lisati profiili seadete import ja eksport täpsemates seadetes ja seadistusviisardis.
- ✨ **Meediaaken**: Lisati tugi meediaakna automaatseks peitmiseks pärast taasesitust, kui see oli algselt peidetud. See on kasulik näiteks siis, kui kaugjuhtimispulti kasutav esineja soovib pilte näidata.

## v26.5.0

### ✨ Uued funktsioonid

- ✨ **PDF-failide import**: Dialoogiaknasse „Väljaande meedia“ on lisatud uus PDF-failide importimise protsess, mis võimaldab soovi korral importida väljaande PDF-versiooni automaatselt eraldi piltidena.

## v26.4.8

### ✨ Uued funktsioonid

- ✨ **JW Stream**: Lisasime JW Streami peegeldatavate veebisaitide nimekirja.

## v26.4.0

### ✨ Uued funktsioonid

- ✨ **Koosoleku taimer**: Lisatud on uus koosoleku taimeri funktsioon. See on vabatahtlik ja soovi korral saab selle lülitada sisse täpsemates seadetes. Taimerit saab kasutada selleks, et meediaoperaator saaks jälgida koosoleku osade kestust, või selleks, et kuvada praeguse koosoleku osa kestus spetsiaalsel ekraanil, mida näeb ainult kõnepidaja.

## v26.3.0

### ✨ Uued funktsioonid

- ✨ **Mälestusõhtu Media**: Mälestusõhtu meedia automaatne allalaadimine on nüüd beetaversioonist väljas! Rakendus laadib automaatselt alla mälestusõhtu tervitusvideo ja pildi, mida näidatakse mälestusõhtu ajal, kui need on saadaval valitud keeles.
- ✨ **Taasesituskiirus**: Lisati taasesituskiiruse reguleerimine koos visuaalse indikaatoriga ja käsitsi taastamise funktsiooniga. See funktsioon on nähtav ainult juhul, kui see on täpsemates seadetes sisse lülitatud.
- ✨ **Pinyini laulud**: Lisati lüliti, millega saab hiina keeles peetavatel koosolekutel laule pinyini lauludega asendada.

## v26.2.0

### ✨ Uued funktsioonid

- ✨ **Kettaruumi kontroll** – Lisatud funktsioon, mis jälgib kettaruumi ja annab märku, kui vaba ruumi on vähe.

## v26.1.5

### ✨ Uued funktsioonid

- ✨ **Mälestusõhtu meedia**: Vali mälestusõhtu päev ja rakendus laadib alla automaatselt taustapildi ja sissejuhatava video toetatud keeltes.

## v26.1.0

### ✨ Uued funktsioonid

- ✨ **Koosolekute ajakava automaatne sünkroniseerimine**: Lisatud on võimalus sünkroniseerida koosolekute kuupäevad ja kellaajad automaatselt ametliku veebisaidiga. See funktsioon on vaikimisi sisse lülitatud ja seda saab käsitsi käivitada või välja lülitada täpsemates seadetes.
- ✨ **Tulevased muudatused ajakavas**: Rakendus sisaldab nüüd tulevasi muudatusi ajakavas, kui lood koguduse veebisaidi otsingut kasutades, kui see on saadaval.
- ✨ **Masinaüleste installatsioonide jagatud vahemälu**: Masinaüleste installatsioonide puhul kasutatakse nüüd vaikimisi ühist andmekaustu, mis optimeerib salvestusruumi ja ribalaiuse kasutamist sama arvuti mitme kasutaja vahel.

## v25.12.2

### ✨ Uued funktsioonid

- ✨ **Suumimis-/panorameerimisnupud**: Lisatud võimalus suumimis- ja panorameerimisnuppe pidevaks reguleerimiseks alla vajutada ja hoida.

## v25.12.0

### ✨ Uued funktsioonid

- ✨ **Mitme valiku kontekstimenüü**: Lisatud tugi parema hiireklõpsuga menüü toimingutele, kui on valitud mitu meediaelementi.
- ✨ **Kiirklahvid**: Lisatud `Ctrl/Cmd+A` kõigi meediumite valimiseks, `H` valitud meediumite peitmiseks ja `Shift+Üles/Alla` klaviatuuri valikute navigeerimiseks.
- ✨ **Vahitorni-uurimise videote seaded**: Lisatud säte, mis võimaldab välistada Vahitorni-uurimise lisavideod.
- ✨ **Ahendatavad jaotised**: Lisatud võimalus ahendada jaotised, mis ei ole seotud koosolekute päevadega, et saada selgem ülevaade.
- ✨ **JW Events veebisait**: Lisati võimalus esitada JW Events veebisait lisaks peamisele ametlikule veebisaidile.
- ✨ **Esitusloendi importimise kohandamine**: võimaldab kohandada eesliidet, mis lisatakse meediaelementidele JW esitusloendite importimisel.
- ✨ **Veebisaidi peegeldamise navigeerimine**: Lisatud lüliti, mis navigeerib automaatselt meedialoendisse pärast veebisaidi peegeldamise peatamist.
- ✨ **OBS salvestamise juhtimisfunktsioonid**: Lisatud võimalus juhtida OBS salvestusi.
- ✨ **Aasta teksti eelvaade**: Lisati võimalus vaadata eelvaadet järgmise aasta tekstile alates iga aasta detsembrist.
- ✨ **Uuendusteated**: Lisatud hoiatusteated, kui kasutatakse beetaversiooni või kui uuendused on keelatud, ning parandatud uuenduste allalaadimise edenemise kuvamine.
- ✨ **Riistvarakiirenduse seaded**: Lisatud on võimalus riistvarakiirenduse vajadusel püsivalt välja lülitada.

## v25.11.0

### ✨ Uued funktsioonid

- ✨ **JWPUB meedia valik**: Lisatud võimalus valida JWPUB failidest üksikuid meediafaile.
- ✨ **Meediaakna automaatne teravustamine**: Lisatud valikuline seade, mis teravustab meediaakna automaatselt pärast ekraani jagamist Zoomis.
- ✨ **Kursori ülekanne teleriekraanile**: täiustatud veebisaidi akna kursori ülekanne, mis tagab hiirekursori parema nähtavuse teleriekraanil.
- ✨ **Koosoleku salvestamine**: Lisatud uus koosoleku salvestamise funktsioon, millega saab juhtida välist salvestusrakendust.
- ✨ **Saidi otsing**: Lisatud võimalus otsida saidil meediat või väljaandeid nutika otsingu abil.
- ✨ **Lihtne väljaannete käsitsi importimine**: Lisati võimalus importida hõlpsalt väljaandeid ametlikult veebisaidilt, näiteks ajakirju, raamatuid, kavasid ja kutseid.
- ✨ **Viipekeele parandused**: Lisatud kinnitus enne viipekeele failide terviklikku esitamist ja tugi mitme klippi valimiseks, näiteks kui mitu lõiku tuleb järjest lugeda.
- ✨ **Klipi navigeerimine**: Lisati klippide loendi elementidele kestuse kuvamine ja parandati klippide navigeerimist.
- 🛠️ **Meediaaken**: tagab, et meedia kuvatakse taasesituse alguses, isegi kui see oli varem peidetud.

## v25.10.1

### ✨ Uued funktsioonid

- ✨ **Seadistusviisard – suumimise samm**: Seadistusviisardisse lisati suumimise integreerimise samm, et hõlbustada esialgset konfigureerimist.
- ✨ **Ekraanivalija täiustused**: Näita ekraani hüpikaknas täpne visuaalne esitus kõigist ekraanidest, samuti peaakna praegune suurus ja asukoht. See lihtsustab õige ekraani valimist, millel meediaaken peaks kuvatama.
- ✨ **Meediaakna eelistus**: Rakendus mäletab nüüd eelistatud ekraani, millel meediaaken peaks kuvatama, kui kasutaja on selle määranud.

## v25.10.0

### ✨ Uued funktsioonid

- ✨ **Alusta taasesitust pausitud olekus**: Lisati uus seade, mis võimaldab esitust alustada pausiga, mis võib olla kasulik AV-operaatoritele, et nad saaksid enne meedia esituse alustamist meediaaknas oma seadistused valmis seada (nt alustada Zoomi jagamist).
- ✨ **Uuenduste teated**: kasutajad saavad nüüd uuendustest teateid rakenduse siseselt kuvatava bänneri kaudu, mis võimaldab kasutajal uuendused kohe installida, selle asemel et oodata rakenduse järgmist taaskäivitamist.
- ✨ **Kohandatud sündmused**: Lisatud valikulised sündmuste jaoks ühendused, mis võivad käivitada kiirklahve, kui tuvastatakse teatud sündmused. See võib olla kasulik AV-operaatoritele, et teha automaatselt toiminguid väljaspool rakendust. Näiteks võiks projektoreid kasutavates auditooriumides lülitada nutikad tuled sisse ja välja enne ja pärast meedia esitamist või käivitada pärast koosoleku viimase laulu esitamist skript, et automatiseerida erinevad toimingud Zoom-koosolekul.

## v25.9.1

### ✨ Uued funktsioonid

- ✨ **Meediaaken alati esikohal ja täisekraani režiim**: parandatud ja täiustatud meediaakna alati esikohal olemise funktsioon, mis kohandub dünaamiliselt vastavalt täisekraani režiimile.
- ✨ **Kuupäeva kuvamise formaadi seadistus**: Lisatud seadistus kuupäeva kuvamise formaadi määramiseks.
- ✨ **Meedia üleminekud**: Rakendatud on meediaakna üleminekud, mis asendavad varem kasutatud järsemaid üleminekuid mustaks.
- ✨ **Muusika automaatne peatamine**: Optimeeritud taustamuusika automaatse peatamise toimimine, et see toimiks ühtmoodi olenemata sellest, kas muusika käivitati automaatselt või mitte
- ✨ **macOS klõpsamine mitteaktiivsetel akendel**: lubatud hiireklõpsamine macOS-i peaaknas, mis peaks lihtsustama rakenduse juhtimist isegi siis, kui see ei ole fookuses.

## v25.9.0

### ✨ Uued funktsioonid

- ✨ **Allalaadimise hüpikakna täiustused**: Lisati värskendamise nupp ja allalaadimise hüpikaknas allalaadimiste rühmitamine kuupäeva järgi.
- ✨ **Vaadatud meedia järjekorra mälu**: Lisati vaadatud meediaelementide järjekorra mälu.

## v25.8.3

### ✨ Uued funktsioonid

- ✨ **Meediaakna üleminekud**: Lisatud on uus täiustatud säte, mis võimaldab meediaaknal sujuvalt sisse ja välja tuhmuda, pakkudes sõbralikumat visuaalseid üleminekuid.
- ✨ **Pildi kestuse kontroll ja esituse jälgimine**: Lisatud pildi kestuse kontroll ja esituse jälgimise võimalus korduvate jaotiste jaoks.

## v25.8.1

### ✨ Uued funktsioonid

- ✨ **Kohandatud meediajaotised**: Täielik süsteem kohandatud meediajaotiste loomiseks, redigeerimiseks ja haldamiseks, värvide kohandamise ja drag-and-drop-funktsiooniga ümberjärjestamise võimalusega.
- ✨ **Meedia eraldajad**: Lisa meedialoenditesse pealkirjadega eraldajad, et neid paremini organiseerida, kasutades ülemise/alumise paigutuse valikuid.
- ✨ **Jaotise kordusrežiim**: võimaldab pidevat taasesitust kindlate jaotiste piires, et saavutada sujuv meedia esitus.
- ✨ **Zoom-koostöö**: ekraani jagamise automaatne käivitamine/peatamine kooskõlas meedia taasesitusega.

## v25.7.0

### ✨ Uued funktsioonid

- Uusi funktsioone ei ole selles uuenduses!

## 25.6.0

### ✨ Uued funktsioonid

- ✨ **Mobiilse ühenduse seaded**: Lisatud uus säte, mis vähendab allalaadimisribalaiuse kasutust mobiilsetel internetiühendustel.
- ✨ **Parandatud voogesituse meediahaldus**: Parem tugi voogesituse meediale, vähendades viivitustega seotud probleeme.

## 25.5.0

### ✨ Uued funktsioonid

- 🖼️ **OBS viivitusvalik piltide jaoks**: Lisa OBS Studio seadistus, et viivitada stseeni muutusi piltide kuvamisel, parandades üleminekuid.
- 🔊 **.m4a audioformaadi toetus**: Lisatud ühilduvus `.m4a` audiofailidele, et laiendada toetatud meediatüüpe.

## 25.4.0

### ✨ Uued funktsioonid

- 🇵🇭 **Uus keel: Tagalog**: Lisati tugi tagalogi keelele, mis laiendab rakenduse mitmekeelsuse võimekust.
- 🎞 **.m4v-videoformaadi toetus**: Programm toetab meedia ühilduvuse parandamiseks `.m4v` failide taasesitamist.

## 25.3.1

### ✨ Uued funktsioonid

- 🌏 **Uus keel: Korea**: Lisatud toetus korea keelele, laiendades ligipääsetavust rohkematele kasutajatele.

## 25.3.0

### ✨ Uued funktsioonid

- 🎵 **Taustamuusika mängimine koos videotega**: Luba taustamuusika mängimist videote vaatamise ajal jätkata.
- 🎥 **Kaamerapilt viipekeelse meedia jaoks**: Lisa võimalus kuvada meediaaknas kaameravoogu spetsiaalselt viipekeelsetele kasutajatele.
- 📅 **Automaatne mälestusõhtu kuupäev ja taust**: Automaatselt tuvastab ja seab mälestusõhtupäeva ning valmistab ette mälestusõhtu koosoleku taustapildi.
- 📜 **Ekraaniväljaande märkuste kuvamine rakenduses**: Näita väljaande märkusi otse rakenduses, et kasutajad saaksid pärast uuendust hõlpsasti muudatusi üle vaadata.

## 25.2.1

### ✨ Uued funktsioonid

- 🔄 **OBS-i taasühendamise katsed**: Lisati võimalus sundida OBS vajaduse korral käsitsi uuesti ühenduma.
- 🗑 **Vanade kuupäevapõhiste ekspordikaustade automaatne kustutamine**: Aegunud kuupäevapõhised ekspordikaustad eemaldatakse automaatselt, et salvestusruum püsiks korras.

## 25.2.0

### ✨ Uued funktsioonid

- 🌍 **Süsteemi keeleseadete kasutamine vaikimisi**: Rakendus tuvastab ja kasutab automaatselt süsteemi keeleseadeid, et kasutuskogemus oleks isikupärasem.
- 🏷 **Siltide tugi eksporditud meedia jaoks**: Eksporditud meediafailidele lisatakse metaandmete sildid, et neid oleks lihtsam korrastada.
- 🔄 **Automaatne üleminek beetaversioonilt stabiilsele**: Vajaduse korral saab beetaversioonilt automaatselt stabiilsele versioonile tagasi minna.
- 🌐 **Uusimate MEPS-i keeleindeksite hankimine**: Uusimad MEPS-i keeleindeksid hangitakse otse ametlikult veebisaidilt, et keeletugi oleks alati ajakohane.

## 25.1.0

### ✨ Uued funktsioonid

- 📅 **Varasemate kuupäevade avamine**: Võimaldab avada jooksva nädala varasemaid kuupäevi, mis on kasulik, kui koosolekupäev on nädala sees hilisemaks nihutatud.
- 🛑 **Veabänner OBS Studio jaoks**: Kui OBS Studio pole koosolekupäeval ühendatud, kuvatakse veabänner, et kasutajad saaksid sellest kohe teada.
- 📚 **Meedia rühmitamine väljaannete kaupa**: Samale viidatud väljaandele kuuluv meedia rühmitatakse kokku, et meedia ülevaade oleks selgem ja paremini korrastatud.
- 🎵 **Hoiatus korduvate laulude kohta**: Kui nädalavahetuse koosoleku meedialoendis on mõni laul rohkem kui üks kord, kuvatakse hoiatus.
- 🔄 **Tulevaste ajakavamuudatuste planeerimine**: Võimaldab planeerida koosolekute ajakava tulevasi muudatusi, mis on kasulik iga-aastaste ajakavamuudatuste puhul või siis, kui ringkonnaülevaataja külastab naaberkogudust.

## 24.11.0

### ✨ Uued funktsioonid

- 🖥️ **Veebisaidi esitlus macOS-is**: Veebisaidi esitlemine on nüüd macOS-is toetatud 🚀
- ⌨️ **Taasesituse kiirklahvid**: Lisati kiirklahvid meedia taasesituse lõpetamiseks, pausile panemiseks ja jätkamiseks 🚀
- 🌐 **Kohandatud meedia allalaadimise aadress**: Lisati võimalus määrata veebiaadress, kust meediat alla laaditakse 🚀
- 🎬 **OBS-i kiire stseenivalija**: Lisati OBS Studio kiire stseenivalija ja uuendati põhjalikult seadetes oleva stseenivalija funktsionaalsust
- 📖 **Rohkem dokumentatsiooni keeli**: Dokumentatsiooni veebisait toetab nüüd rohkem keeli

## 24.10.10

### ✨ Uued funktsioonid

- ⌨️ **Meedias liikumise kiirklahvid**: Lisati kiirklahvid järgmisele/eelmisele meediaelemendile liikumiseks
- 🖱️ **Meediaelemendi paremklõpsumenüü**: Lisati meediaelementidele paremklõpsumenüü, mille kaudu saab elemente peita ja ümber nimetada
- ✂️ **Kärbitud JWL-i esitusloendite import**: Imporditud JWL-i esitusloendites arvestatakse nüüd videote kärbitud aegu

## 24.10.9

### ✨ Uued funktsioonid

- 🗑️ **Päeva lisameedia kustutamine**: Lisati võimalus kustutada kõik valitud päevale käsitsi lisatud meediafailid
