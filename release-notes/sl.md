<!-- markdownlint-disable no-duplicate-heading -->

# Kaj je novega

Za celoten seznam sprememb med različicami si oglej našo datoteko CHANGELOG.md na GitHubu.

## v26.12.6

### ✨ Nove funkcije

- ✨ **Upravitelj Zoom shodov**: Zdaj lahko tudi v sistemu macOS s pomočjo čarovnika za nastavitev odpreš shod, deliš multimedijsko vsebino, vklapljaš in izklapljaš mikrofon ter kamero, utišaš vse udeležence in upravljaš dvignjene roke v Zoomu ne glede na jezik Zoomovega vmesnika. Samodejno razporejanje oken je še vedno na voljo samo v sistemu Windows. _(beta)_
- ✨ **Časovnik shodov**: Točke shoda med tednom se zdaj samodejno pridobijo iz delovnega zvezka za tekoči teden, skupaj z njihovimi naslovi, številom in trajanjem. Tako ni več treba ročno določati števila točk v posameznem razdelku. Ročno spremenjeno trajanje in število točk se ohranita.
- ✨ **Seznam multimedijske vsebine**: Multimedijska vsebina za shod med tednom je zdaj razvrščena glede na točke iz delovnega zvezka, pri čemer sta prikazana naslov in trajanje posamezne točke. Vsaka točka, tudi Občinsko preučevanje Biblije, ima barvo svojega razdelka, vsebina, ki jo uporablja več točk, pa je navedena pod vsako od njih.
- ✨ **Seznam multimedijske vsebine**: Slike za Preučevanje Stražnega stolpa so razvrščene pod odstavke, h katerim spadajo, tako kot točke shoda med tednom. Slike, ki ne spadajo k nobenemu odstavku, na primer slike iz okvirja, so pod naslovom **Okvirji in druga multimedijska vsebina**.
- ✨ **Seznam multimedijske vsebine**: Razdelek za Preučevanje Stražnega stolpa je zdaj obarvan enako kot članek za tekoči teden v reviji.
- ✨ **Točke prek Zooma**: Točko, predstavljeno prek Zooma, lahko na televizorju prikažeš z gumbom **Prikaži Zoom na televizorju** ob njenem naslovu na seznamu multimedijske vsebine, nato pa z istim gumbom znova prikažeš multimedijski zaslon. Ta možnost nadomešča koraka **Skrij multimedijski zaslon** in **Prikaži multimedijski zaslon**. Ko je Zoom nastavljen v M³, ima vsaka točka ta gumb, tudi če nima multimedijske vsebine. Pri javnem govoru in Preučevanju Stražnega stolpa je gumb ob naslovu razdelka.
- ✨ **Točke, predstavljene prek Zooma**: Ko je na televizorju prikazan Zoom, se na dnu okna prikaže oranžna vrstica z imenom točke, časom, koliko časa je že prikazana, in gumbom za ponovni prikaz multimedijskega zaslona.

## v26.12.5

### ✨ Nove funkcije

- ✨ **OBS Studio in Zoom**: Nova nastavitev **Deli slike prek programa OBS Studio, videoposnetke pa prek Zooma** omogoča, da obe povezavi delujeta skupaj, kadar sta obe nastavljeni. Slike se v Zoomu prikazujejo prek programa OBS Studio, in sicer v prizoru za slike ali multimedijsko vsebino, medtem ko se videoposnetki in druga multimedijska vsebina delijo neposredno v Zoomu, OBS Studio pa ostane na prizoru kamere. Privzeto je izklopljena, najdeš pa jo v Nastavitvah, pod OBS Studio.
- ✨ **Oddaljeni prikaz**: Z novo nastavitvijo **Dvignjene roke vedno prikaži kot seznam** so udeleženci Zooma, ki imajo dvignjeno roko, vedno na oštevilčenem seznamu ob časovniku, namesto velike rumene roke in vrstice z imeni, tudi brez osrednjega prikaza in brez slike ali videoposnetka. Privzeto je izklopljena, najdeš pa jo v Nastavitvah, pod Oddaljeni prikaz.
- ✨ **Lokalna jezikovna različica**: Uporabi regionalno različico videoposnetka, kadar je na voljo na uradnem spletnem mestu, na primer kanadsko francoščino za francosko govorečo občino v Kanadi. M³ jo uporabi, če je enako dolga kot običajna različica, saj gre v tem primeru za isti videoposnetek z drugačnim zvokom. Če se dolžina razlikuje, gre za drug videoposnetek: M³ obdrži običajno različico in označi videoposnetek na seznamu multimedijske vsebine. Ta gumb odpre vzporedno primerjavo obeh različic s sličicami, zajetimi v istih trenutkih, da lahko izbereš želeno različico. Nova nastavitev **Lokalna jezikovna različica**, ki je na voljo pod jezikom multimedijske vsebine, izbere različico na podlagi časovnega pasu in regionalnih nastavitev računalnika, ne da bi preverjala njegovo lokacijo. Pri novih profilih je privzeto vklopljena. Pri obstoječih profilih ostane izklopljena, M³ pa predlaga njen vklop, kadar je za njihovo regijo na voljo ustrezna različica. Tudi brskalnik videoposnetkov označuje videoposnetke, ki so na voljo v lokalni jezikovni različici.
- ✨ **Časovnik shodov**: Nova nastavitev **Skrajšaj preučevanje, ki se začne z zamudo** odšteva čas Občinskega preučevanja Biblije in Preučevanja Stražnega stolpa do trenutka, ko naj bi se po urniku končali, tako da se preučevanje, ki se začne z zamudo, skrajša, shod pa se lahko kljub temu konča pravočasno. Preučevanje nikoli ne dobi več časa, kot je načrtovano. Privzeto je izklopljena, najdeš pa jo v nastavitvah pod Časovnik shodov.
- ✨ **Koraki za točke prek Zooma**: Za vsako točko, ki je predstavljena prek Zooma, na seznam multimedijske vsebine dodaj korak **Skrij multimedijski zaslon** in korak **Prikaži multimedijski zaslon**. Prvega klikni, ko se točka začne, da televizor prikaže Zoom, drugega pa, ko je točke konec. Ko te M³ pred shodom vpraša, ali bo kdo na Zoomu, te odgovor **Da** pripelje do izbire točk, kjer lahko hitro izbereš običajne točke ali vse naloge učencev, dodaš pa lahko tudi svoje točke. Pri točki shoda med tednom, ki je v istem delu kot druge točke, M³ vpraša, katera multimedijska vsebina spada k njej, in njena koraka postavi okoli te vsebine. Koraka javnega govora se postavita za njegovo uvodno pesem, okoli njegove multimedijske vsebine. Korake lahko povlečeš kamor koli, vendar korak **Prikaži multimedijski zaslon** posamezne točke vedno ostane za njenim korakom **Skrij multimedijski zaslon**, vsak korak pa pokaže, kaj bo klik nanj prikazal na televizorju: udeleženca na Zoomu, ki predstavlja točko, ali multimedijski zaslon. Točke so oštevilčene kot v delovnem zvezku. Točke lahko kateri koli dan spremeniš v meniju **Dodaj multimedijo** › **Koraki za točke prek Zooma**, celotno nastavitev za današnji shod pa lahko znova opraviš v meniju **Dodaj multimedijo** › **Nastavi Zoom za udeležence na daljavo**.
- ✨ **Diagnostični paketi**: Ko gre kaj narobe, razvijalcem M³ pošlji diagnostični paket iz okna »O tej aplikaciji«: podatke o tvojem sistemu, dnevnik M³ za zadnjih 5 sej, njegove nastavitve in to, kar je počel. Izberi, kaj od tega boš poslal, in si najprej natančno oglej, kaj vsebuje posamezen del. M³ izpusti vse, kar bi lahko identificiralo tebe ali tvojo občino, na primer imena, opombe, gesla ter imena tvojih map in datotek, paket pa lahko vidijo samo razvijalci. Paket dobi kratko kodo: gumb **Prijavi težavo na GitHubu** odpre obrazec za prijavo napake, v katerem so ta koda, različica M³ in tvoj operacijski sistem že vneseni. Gumb **Prijavi težavo**, ki je prav tako v oknu »O tej aplikaciji«, enkrat na sejo predlaga, da najprej pošlješ paket.

## v26.12.3

### ✨ Nove funkcije

- ✨ **Točen čas**: Če ura računalnika zaostaja ali prehiteva za 30 sekund do 15 minut, M³ zdaj upošteva točen čas, ki ga sam preveri na spletu, in te o tem obvesti. Po točnem času se ravnajo odštevanje do shoda, časovnik shodov, glasba v ozadju, Zoom avtomatizacije in oddaljeni prikaz. Ura računalnika se ne spremeni. Če je odstopanje večje, datum, čas ali časovni pas ni pravilno nastavljen: M³ te takrat o tem obvesti in kot doslej upošteva uro računalnika. Če želiš vedno uporabljati uro računalnika, v razdelku **Globalne nastavitve** izklopi možnost **Popravi čas, kadar ura tega računalnika ni točna**.
- ✨ **Jeziki**: M³ je zdaj na voljo v japonščini, romunščini in svahiliju.

## v26.12.1

### ✨ Nove funkcije

- ✨ **Opombe k multimedijski vsebini**: Nova nastavitev **Opombe k multimedijskim datotekam** ti omogoča, da kateri koli multimedijski datoteki iz njenega menija dodaš kratko opombo, na primer besedo ali besedno zvezo, ki jo bo govornik med javnim govorom izrekel kot iztočnico za prikaz slike ali videoposnetka. Opomba je prikazana pod imenom datoteke v manjši ležeči pisavi, v celoti se prikaže, ko se s kazalcem pomakneš nanjo, najde pa jo tudi iskanje na seznamu multimedijske vsebine. Namenjena je samo tebi, v M³: nikoli ni prikazana na multimedijskem zaslonu ali v oddaljenem prikazu, nikoli ni uporabljena v imenih izvoženih datotek in nikoli ni vključena v poročila o napakah, datoteka pa obdrži svoje ime. Opombe ostanejo pri svojih datotekah, ko so te premaknjene, razvrščene ali znova prenesene, izklop nastavitve pa jih samo skrije. Privzeto je izklopljena, najdeš pa jo v Nastavitvah, pod Vmesnik in bližnjice.
- ✨ **Povečava/Premik pogleda**: Dve novi nastavitvi ti pomagata, da povečano sliko premakneš točno vodoravno ali navpično, kar je pri vlečenju sličice težko zadeti, zlasti ko je slika zelo povečana. Nastavitev **Prikaži puščice na povečanih slikah** vrne puščice na vrhu sličice povečane slike, poleg vlečenja: klikni eno, da se malo premakneš, ali jo pridrži, da se premikaš neprekinjeno, z miško ali s prstom. Z nastavitvijo **Drži Shift, da povečane slike premikaš v ravni črti** se slika, ko med vlečenjem sličice držiš Shift, premika samo v smeri, v katero jo najbolj vlečeš. Shift + klik še vedno izbere več zaporednih multimedijskih datotek, Shift + kolešček miške pa še vedno spreminja povečavo. Privzeto sta obe izklopljeni, najdeš pa ju v Nastavitvah, pod Vmesnik in bližnjice.
- ✨ **Razveljavljanje na seznamu multimedijske vsebine**: Nova nastavitev **Razveljavi spremembe na seznamu multimedijske vsebine** omogoča, da skrivanje, brisanje in premikanje multimedijskih datotek preprosto razveljaviš, na primer po napačnem kliku med shodom. Po vsaki taki spremembi M³ za nekaj sekund prikaže gumb **Razveljavi**, Ctrl+Z (Cmd+Z na Macu) pa nedavne spremembe razveljavi eno za drugo, do zadnjih 20, dokler ni prikazan drug dan ali profil. Med premike spadajo nov vrstni red (z vlečenjem ali z **Premakni gor**/**Premakni dol**), **Premakni v razdelek** in **Ponastavi vrstni red**. V besedilnih poljih Ctrl+Z še vedno razveljavi tipkanje. Privzeto je izklopljena, najdeš pa jo v Nastavitvah, pod Vmesnik in bližnjice.
- ✨ **Priprava multimedijske vsebine**: Multimedijski element lahko zdaj pripraviš v glavnem oknu M³, preden ga kdo vidi. **Pripravi** v meniju vsakega videoposnetka, zvočne datoteke in slike ter trajanje na sličici videoposnetka ali zvočne datoteke ga odpreta v lastnem pogledu, ki je z zelenim črtkanim okvirjem označen, da ni v živo, in iz katerega nič ne pride na multimedijski zaslon. Ta pogled nadomesti okno za nastavitev začetnega in končnega časa po meri. Videoposnetek se tam predvaja brez zvoka, s časovnim trakom in gumboma (ali tipkama ← in →) za premik za eno sličico nazaj ali naprej. Začetek in konec nastaviš z vlečenjem ročic zelenega traku (slika jima sledi), z gumboma **Začetek tukaj** in **Konec tukaj** ali z vnosom natančnega časa, pogled pa prikaže, kako dolgo se bo posnetek predvajal na zaslonu. Sliko lahko tam povečaš in premikaš, pri čemer je večja kot na sličici, ki se sproti posodablja; ko sta vklopljeni novi nastavitvi za povečavo/premik pogleda, lahko uporabiš tudi puščice in vlečenje ob držanju tipke Shift. Spremembe veljajo takoj, **Razveljavi spremembe** pa vrne, kar je imel element ob odprtju pogleda. **Prikaži na zaslonu** nato prikaže element, tako kot njegov gumb za predvajanje.

## v26.12.0

### ✨ Nove funkcije

- ✨ **Oddaljeni prikaz**: Oddaljeni časovnik je zdaj oddaljeni prikaz, z lastnim razdelkom v Nastavitvah. Poleg časovnika lahko prikazuje odštevanje do začetka shoda (glede na urnik shodov), imena udeležencev Zooma, ki so dvignili roko, in v različici beta slike in videoposnetke, ki jih prikazuje multimedijsko okno (naprava jih predvaja sama, brez zvoka in usklajeno z M³, pri videoposnetkih s preostalim časom), vsako s svojim stikalom. Zaslon naprave ostane vklopljen, razen če je v M³ izklopljena možnost **Zaslon naj ostane vklopljen**, prikaz pa je črn, ne glede na barve okna časovnika. Tablico ali telefon je treba zdaj najprej seznaniti, šele nato lahko kar koli vidi: skeniraj kodo QR, ki jo prikaže M³, ali odpri naslov in vnesi 6-mestno kodo, ki se spremeni vsako minuto in deluje le, dokler jo M³ prikazuje. Seznanjene naprave si M³ zapomni, lahko jih preimenuješ ali pozabiš, nov gumb oddaljenega prikaza v orodni vrstici pa pokaže, ali je katera povezana, in odpre njegovo pojavno okno s kodo QR, kodo in seznanjenimi napravami. Na dneve shodov M³ to pojavno okno odpre sam po korakih za Zoom in preverjanju pesmi, dokler se ne poveže seznanjena naprava. Profili, ki so uporabljali oddaljeni časovnik, ga obdržijo vklopljenega na istih vratih; njihovo tablico je treba seznaniti samo enkrat.

## v26.11.6

### ✨ Nove funkcije

- ✨ **Zoom na televizorju**: Pred vsakim shodom M³ zdaj vpraša, ali bo kdo katero od točk tistega dne predstavil prek Zooma (pri javnem shodu pa, ali bo govornik govoril prek Zooma). Če je tako, ti pomaga pripraviti okno Zooma na televizorju, tako da bodo vsi v dvorani udeleženca na Zoomu videli, ko bo na vrsti s svojo točko: za trenutek skrije multimedijski zaslon, da lahko preveriš, ali je okno Zooma na televizorju in zapolnjuje cel zaslon, pove, kako okno prikažeš čez cel zaslon, če ga še ne zapolnjuje, znova prikaže multimedijski zaslon čez okno Zooma, pokaže gumbe, s katerimi multimedijski zaslon skriješ in znova prikažeš, ko je treba pokazati okno Zooma, nato pa ti sporoči, ko je vse pripravljeno. Ko je vklopljen Upravitelj Zoom shoda, M³ drugo okno Zooma tudi sam premakne na televizor in ga prikaže čez cel zaslon. Če ne želiš več tega vprašanja, izberi **Ne sprašuj me več** ali pa izklopi **Pomoč pri nastavitvi Zooma za udeležence na daljavo** v Nastavitvah, pod Občinski shodi.
- ✨ **Preverjanje pesmi pred shodom**: Na dan shoda M³ zdaj preveri pesmi tega dne, ko je multimedijska vsebina pripravljena, in znova ob vsaki spremembi, vse do začetka shoda. Če je kakšna pesem na shodu več kot enkrat, če za javni govor na shodu ob koncu tedna še ni pesmi ali če med obiskom okrajnega nadzornika pesem po njegovem govoru še ni dodana, to pokaže na zaslonu čez celo okno. Od tam **Pokaži mi** odpre pesem, **To je namerno** in **Ta teden ni javnega govora** poskrbita, da tisti dan ne vpraša več o tem, **Dodaj pesem** pa odpre izbiro pesmi za ta del shoda. Zaslon ostane, dokler ne odgovoriš, tudi če se shod začne. Po **Kasneje** še enkrat vpraša 5 minut pred shodom, če nekaj še vedno ni popravljeno. Če dodaš pesem, ki je že na shodu, zdaj najprej vpraša, opozorilo o pesmih, ki se pojavijo večkrat, pa je zdaj prikazano tudi za shod med tednom.
- ✨ **Časovnik za nasvete**: Nova nastavitev **Ločeno meri čas za nasvete** meri minuto nasvetov po branju Svetega pisma in vsaki točki v delu Izurimo se v oznanjevanju kot samostojno točko in jo navede pod točko, ki ji sledi. Gumb **Naslednja točka** preide z učenčeve točke na nasvete in nato na naslednjo točko, tako da predsedujoči vidi, koliko minute je še ostalo, čas samega učenca pa se še vedno beleži za poročilo o časovnem poteku, kjer imajo nasveti svojo vrstico. Urnik shoda, načrtovani začetki točk in prikaz, ali je shod pred urnikom ali za njim, se ne spremenijo. Privzeto je izklopljena, najdeš pa jo v nastavitvah pod Časovnik shodov.

## v26.11.5

### ✨ Nove funkcije

- ✨ **Obisk okrajnega nadzornika in teden spominske slovesnosti**: Med obiskom okrajnega nadzornika in v tednu spominske slovesnosti na to opozori oznaka poleg datuma na vrhu okna. Ko se z miško ustaviš na njej, vidiš, kaj je na izbrani dan drugače, na primer da je shod med tednom prestavljen na torek, katero multimedijsko vsebino M³ takrat skrije ali kateri shod nadomesti spominska slovesnost. Na običajni dan shoda med tednom v tednu obiska ali na dan shoda, ki ga nadomesti spominska slovesnost, prazna stran zdaj pojasni, zakaj ni shoda, gumb pa te popelje na torek ali na spominsko slovesnost. V koledarju so dnevi shodov v takem tednu obarvani v barvi tedna, pod datumi tedna pa je napisano, za kateri teden gre.
- ✨ **Linux na ARM**: M³ je zdaj na voljo tudi za računalnike z Linuxom in 64-bitnim procesorjem ARM (arm64), kot je Raspberry Pi 4 ali 5 s 64-bitnim sistemom ali prenosnik s procesorjem Snapdragon, na katerem teče Linux: kot AppImage, ki se sam posodablja tako kot tisti za x86_64, in v trgovini Snap Store. To je novost, zato sporoči vse, kar na tvojem računalniku ne deluje.

## v26.11.4

### ✨ Nove funkcije

- ✨ **Premik v drug razdelek**: Meni multimedijskega elementa ima zdaj podmeni **Premakni** z možnostmi Premakni gor, Premakni dol in drugimi razdelki dneva, tako da element z enim klikom pošlješ v drug razdelek, namesto da ga povlečeš tja. Če je izbranih več elementov, jih **Premakni v razdelek** zbere na koncu razdelka, ki ga izbereš; razdelek, v katerem so že vsi, ni ponujen.

## v26.11.3

### ✨ Nove funkcije

- ✨ **Multimedija, ki je tvoj računalnik ne more predvajati**: Nekateri videoposnetki se na določenih računalnikih predvajajo brez slike ali brez zvoka: videoposnetek HEVC na grafični kartici, ki ga ne zna dekodirati, star videoposnetek AVI ali MPEG-4 ali film z zvokom AC-3 ali DTS. M³ te zdaj opozori takoj, ko najde takšen videoposnetek, in sicer pri multimedijski datoteki in v obvestilu, plošča pred shodom pa te na to spomni, tako da lahko težavo odpraviš pravočasno, še preden ga potrebuješ. Za takšen videoposnetek tudi ne predlaga več, da onemogočiš strojno pospeševanje, kar bi stanje le še poslabšalo. »Pretvori« ustvari kopijo, ki jo je mogoče predvajati na vsakem računalniku, in pri tem po možnosti uporabi tvojo grafično kartico, da M³ in shod tečeta gladko. Napredek je prikazan pri multimedijski datoteki in v pojavnem oknu za sinhronizacijo multimedijske vsebine, kjer lahko pretvorbo tudi prekličeš. Uvoženo datoteko nadomesti njena pretvorjena kopija; datoteka iz mape v skupni rabi ostane nespremenjena, M³ pa predvaja pretvorjeno kopijo, shranjeno na tem računalniku.

## v26.11.2

### ✨ Nove funkcije

- ✨ **Koda PIN za nastavitve**: Nastavitve profila je zdaj mogoče zaščititi s kodo PIN, da se po nesreči ne bi nič spremenilo. Nastaviš jo lahko v Nastavitve > Napredno. Potrebna je tudi za brisanje profila. Če jo kdo pozabi, jo lahko nekdo, ki ima dovoljenje za spreminjanje nastavitev, odstrani po korakih iz uporabniškega priročnika.

## v26.11.0

### ✨ Nove funkcije

- ✨ **Oddaljeni časovnik**: Stran s časovnikom za tablico na govorniškem pultu ima izbirni osrednji prikaz, ki ga vklopiš v Nastavitvah. Čas prikazuje v velikem krogu napredka, ki v zadnji minuti postane rumen, nato pa rdeč s časom prekoračitve (+02:18), ob njem pa našteje udeležence Zooma, ki so dvignili roko, po vrstnem redu, kot so jo dvignili: prve štiri po imenu, ostale pa s štvilko. Vsaka nova roka za tri sekunde utripne »Roka dvignjena«, seznam pa se posodablja, ko se roke dvigujejo in spuščajo. Trenutni prikaz ostane privzeti.
- ✨ **Upravitelj Zoom shoda (beta, Windows)**: Dvignjene roke je zdaj mogoče samo spremljati, brez upravljanja udeležencev. Ko je vključena možnost »Samo obvesti me o dvignjenih rokah« (v nastavitvah pod pomočnikom za dvignjene roke), M³ še vedno zazna, kdo je dvignil roko, v svojih obvestilih in na prikazu časovnika za predsedujočega, vendar ne prikaže gumbov za vklop mikrofona udeležencu ali za spuščanje njegove roke; to mora narediti avdio/video operater v Zoomu. To je koristno tam, kjer Zoom ne prikazuje kontrolnikov za udeležence, ki jih potrebuje M³, ali kjer želi operater sam ohraniti nadzor.

## v26.10.2

### ✨ Nove funkcije

- ✨ **Predlogi funkcij**: M³ občasno predlaga funkcijo, ki je profil še ne uporablja, v kratkem oknu »Ali veš?«, ki pojasni, kaj funkcija počne. Ob vsakem odprtju profila pokaže največ en predlog, nikoli od 15 minut pred shodom do njegovega konca, in si zapomni vsak odgovor: »Opomni me kasneje« predlog premakne na konec vrste, »Ne, hvala« ga trajno skrije, »Ne predlagaj več funkcij« pa za ta profil izklopi vse predloge. Upošteva se tudi odgovor »Ne« v čarovniku za nastavitev, odgovore pa lahko ponastaviš v Nastavitvah, v razdelku Napredno.
- ✨ **Upravitelj Zoom shoda (beta, Windows)**: M³ lahko zdaj na tvojih zaslonih razporedi svoje okno in okno Zoom shoda. Dva nova koraka v Zoomovem pomočniku za nastavitev vprašata, kam naj gre Zoom shod. Na zemljevidu svojih zaslonov izbereš zaslon za Zoom (nikoli tistega, ki ga zapolnjuje multimedijsko okno) in ali je Zoom na njem sam ali si ga deli z M³. Nato na risbi tega zaslona v njegovi resnični obliki povlečeš ločilnik, da zaslon razdeliš med obe okni; ločilnik se zaskoči pri običajnih razmerjih. Takoj ko se shod odpre, M³ odpre Zoomov seznam udeležencev, če si to želel, nato obe okni postavi na njuno mesto in od takrat drži Zoom tam: ko Zoom sam od sebe premakne svoje okno ali mu spremeni velikost (po deljenju zaslona ali ko se njegov seznam udeležencev odpre ali zapre), ga M³ vrne na mesto, okno, ki ga premakneš sam, pa ostane tam, kamor si ga postavil, do naslednjega shoda. Vsakič ko M³ sam od sebe premakne Zoom, te o tem obvesti obvestilo, ki ti omogoča, da to takoj ustaviš, do ponovnega zagona M³ ali za vedno. Medtem ko Zoom deli multimedijsko okno, kar skrije okno Zoom shoda, M³ na njegovem mestu odpre Zoomov seznam udeležencev, da še naprej vidiš, kdo dviguje roko za komentar. Ko je v Zoomu nastavitev »Meeting window view« nastavljena na »Dual window« (v starejših različicah Zooma »Use dual monitors«), se drugo okno Zooma prikaže čez cel zaslon za multimedijskim oknom, zato ga vidiš, ko skriješ multimedijsko okno. M³ lahko obe okni tudi pripne drugo ob drugo z Windowsovim lastnim pripenjanjem, tako da vlečenje meje med njima spremeni velikost obeh. Gumb »Razporedi okna« v Zoomovem pojavnem oknu kadar koli vse vrne na mesto, postavitev pa lahko pozneje spremeniš v Nastavitvah, pod Upravitelj Zoom shoda. Shranjena je za vsak računalnik posebej, saj je odvisna od njegovih zaslonov.

## v26.10.1

### ✨ Nove funkcije

- ✨ **Upravitelj Zoom shoda (beta, Windows)**: Nova funkcija, ki ob vsakem shodu upravlja Zoom namesto tebe. Lahko odpre občinski Zoom shod, ko se pred shodom začne predvajati glasba v ozadju. Ko se glasba tik pred začetkom shoda ustavi, se poveže z računalniškim zvokom, vklopi mikrofon, vklopi video gostitelja in utiša vse, ne da bi jim dovolil vklop mikrofona. Ko se glasba predvaja pred shodom ali po njem, naredi obratno: odstrani povezavo z računalniškim zvokom, izklopi video gostitelja in znova dovoli vklop mikrofonov (udeležence pozove, naj to storijo). Samodejno lahko deli multimedijsko okno v Zoomu, medtem ko je prikazana multimedijska vsebina, in poskrbi, da je vedno deljeno pravo okno — nikoli nič drugega na tvojem zaslonu. Nov gumb Zoom v orodni vrstici pokaže, ali je bilo okno Zoom shoda zaznano, in ti omogoča, da te korake izvedeš ročno. Pomočnik za nastavitev, ki se ponudi, ko vklopiš to možnost (začetni čarovnik za nastavitev ga v Windows zdaj ponudi namesto zaslonskega deljenja s tipkovno bližnjico) in je vedno na voljo prek gumba Zoom ali Nastavitev, preveri tvoj Zoom, se nauči imen njegovih gumbov za mikrofon in kamero v izbranem jeziku ter skupaj s tabo preizkusi vsak korak. Ko se M³ zažene, tudi preveri, ali vse, kar v Zoomu avtomatizira, deluje. Ob dnevih shodov po potrebi odpre shod v uri in četrt pred začetkom (če so drugi že povezani na shod, samo pogleda, brez pritiskanja gumbov). Če kaj ne deluje, te M³ o tem obvesti in začasno ustavi svoje Zoom avtomatizacije, dokler se ne znova zažene ali dokler nov preizkus ne uspe, da med shodom ne bi prišlo do napak. Ta preizkus je privzeto vklopljen in ga je mogoče izklopiti v Nastavitvah. Ko je posamezen korak uspešno izveden, se ustrezni opomniki na seznamih opravil pred in po shodu v hitrih dejanjih shoda odkljukajo kot opravljeni samodejno v Zoomu. Ker tega ni mogoče uporabljati skupaj z zaslonskim deljenjem prek tipkovne bližnjice, v Nastavitvah to jasno piše pri tisti od obeh možnosti, ki je trenutno nedostopna, in je navedeno, katero je treba izklopiti. Deluje ne glede na jezik Zooma in ne zahteva nameščanje nobenih dodatnih programov, samo Zoom.

- ✨ **Časovnik shodov**: Prilagojene točke je zdaj mogoče dodati tudi na dneve shodov — za poročila Vodstvenega organa, posebne programe in vse drugo, kar ni na rednem urniku. Vsaka se meri enako kot druge točke, njeno ime in trajanje pa je mogoče spremeniti v pojavnem oknu časovnika ali na seznamu točk.

- ✨ **Časovnik shodov**: Hitrejši dostop do časovnika. Ko se z miško ustaviš na gumbu časovnika v orodni vrstici, se prikaže točka, ki se trenutno meri, skupaj z gumbi Začni, Premor, Ustavi in Naslednja točka — brez odpiranja pojavnega okna (nastavitev, privzeto vklopljena). Nova nastavitev omogoča tudi, da sta celoten seznam točk in kontrole časovnika prikazana v panelu, pripetem na desni strani glavnega okna, vedno vidna.

- ✨ **Časovnik shodov**: Nov prikaz odštevanja (»Analogna ura z lokom trajanja«) pokaže preostali čas točke kot segment na analogni uri — od minutnega kazalca do načrtovanega konca — tako da en sam pogled pokaže tako uro kot preostanek časa. Prekoračitev se prikaže kot rdeč segment. Prikaz deluje tudi pri odštevanju pred shodom in v načinu štetja navzgor.

- ✨ **Časovnik shodov**: Odštevanje pred shodom je zdaj označeno s »Shod se začne čez«, prikaz časovnika pa pokaže ime točke, ki se meri, tako da »4:59« ne more biti več zamenjano za uro v dnevu.

- ✨ **Časovnik shodov**: Zabeležene čase posameznega dne je mogoče izbrisati naenkrat — po potrditvi — iz pojavnega okna časovnika ali iz pripetega panela.

- ✨ **Upravitelj Zoom shoda (beta, Windows)**: Novi pomočnik za dvignjene roke. Med shodom M³ spremlja Zoomov seznam udeležencev in išče dvignjene roke. Ko nekdo dvigne roko, M³ operaterju pošlje obvestilo, s katerim lahko tega udeleženca z enim klikom povabi, naj si vklopi mikrofon, in ko konča, ga z drugim klikom znova utiša ter spusti njegovo roko; gumb za Zoom na orodni vrstici prikazuje dvignjene roke z enakimi gumbi. Vsako dejanje se izvede v vrstici tega udeleženca v Zoomu, po njegovem natančnem imenu, in M³ se nikogar ne dotakne, če imata dva udeleženca enako ime. Če je časovnik shodov omogočen, se na prikazu časovnika za predsedujočega pojavi velika roka z imenom udeleženca, ki jo je mogoče ročno vklopiti iz časovnika ali iz pojavnih oken Zooma. M³ se nauči, kako Zoom označuje dvignjene roke z enim samim gumbom (za trenutek dvigne in spusti tvojo roko), ki je na voljo tudi v nastavitvenem pomočniku.

- ✨ **Časovnik shodov**: Nov, neobvezen oddaljeni časovnik. Ko je vklopljen, M³ streže kopijo prikaza časovnika kot spletno stran v lokalnem omrežju, tako da lahko tablica ali telefon na govorniškem pultu pokaže govorniku preostali čas, ne da bi bil prikazan na občinskem zaslonu ali deljen prek Zooma. Stran sledi časovniku v realnem času (točke, odštevanje pred shodom, ura, barve za prekoračitev, opozorilo glede dvignjene roke), vse kontrole pa ostanejo v M³. Naslovi za odpiranje so prikazani v pojavnem oknu časovnika, skupaj z gumbom za kopiranje.

- ✨ **Čarovnik za nastavitev**: Čarovnik za nastavitev zdaj vpraša, ali shranjuješ datoteke za shode v aplikaciji za shranjevanje v oblaku, kot je Dropbox, OneDrive, iCloud Drive ali Google Drive. Če jih, ti pomaga izbrati mapo v skupni rabi in ti pokaže, kako deluje: M³ ustvari mapo za vsak prihajajoči shod, poimenovano z datumom shoda, in datoteke, ki jih daš vanjo, so samodejno dodane k temu shodu na vsakem računalniku, ki uporablja to mapo.

## v26.9.0

### ✨ Nove funkcije

- ✨ **Hitri koraki pred in po shodu**: Nova plošča z velikimi gumbi pomaga pri pripravi na shod in takoj po njem — vključno z živim odštevanjem, enotnim gumbom za začetek/ustavitev glasbe v ozadju, začetkom/ustavitvijo snemanja ter kontrolnim seznamom, razdeljenim v kategorije, ki ga je mogoče urejati v Nastavitvah. Plošča pred shodom se samodejno zapre, ko se shod začne in je kontrolni seznam dokončan (ali po kratkem odlogu), vedno pa jo je mogoče zapreti tudi ročno.

## v26.8.0

### ✨ Nove funkcije

- ✨ **Celostna prenova aplikacije**: Obsežna vizualna in interakcijska osvežitev pogovornih oken, seznama multimedijske vsebine/glave, nastavitev in čarovnika za začetno nastavitev. Čarovnik za začetno nastavitev je zdaj zasnovan kot potek z enim vprašanjem na zaslon in s prikazom napredka. Vsa pozivna okna so bila zamenjana z enotnim, označenim pogovornim oknom, izbira obsega strani PDF (pri publikacijah in uvozu s povleci‑in‑spusti) pa zdaj uporablja izbirnik s predoglednimi sličicami namesto prostega vnosa besedila. Dodan je nov vodnik za hitri začetek po zaključku čarovnika. Vključuje tudi osvežen slog kartic/glav s sencami, prilagojenimi temnemu načinu, ter več popravkov kontrasta v temnem načinu (oznake aktivnih polj, odstotki napredka pri prenosu).
- ✨ **Stran z nastavitvami**: Preoblikovana v dvopanelno postavitev z novim razdelkom za globalne nastavitve za stikala samodejnih/beta posodobitev, ki so bila premaknjena iz pogovornega okna »O programu« (to je zdaj izključno informativno).
- ✨ **Gumb »Dodaj več multimedijske vsebine«**: Dodana nastavitev za izbiro tega, kateri razdelki shodov prikazujejo gumb »Dodaj več multimedijske vsebine«, skupaj z nastavitvijo za kompaktni način (samo ikona).
- ✨ **Seznam multimedijske vsebine**: Postavke zdaj med dodajanjem prikazujejo okostja nalaganja namesto praznih mest. Skupine multimedijske vsebine prikazujejo število skritih postavk v znački (npr. »9 postavk (2 skriti)«). Podrejene postavke v skupini je mogoče razvrščati s povleci‑in‑spusti. Pri zelo ozkih širinah okna se postavke skrčijo v kompaktne oznake z namigi (tooltipi), da se vrstica ne preobremeni.

## v26.7.7

### ✨ Nove funkcije

- ✨ **Kakovost predogleda multimedijske vsebine**: Predogled multimedijske vsebine zdaj izrisuje sličice videoposnetkov prek platna (canvas) z visokokakovostnim pomanjševanjem, kar odpravi nazobčane ali zamegljene predoglede (zlasti pri vsebini z veliko besedila, kot so pesmi). Predogled se tudi samodejno izklopi, če mora pri enem videoposnetku večkrat popravljati zamik predvajanja, pri čemer je na voljo možnost za ponovno vklop z enim klikom.

## v26.7.6

### ✨ Nove funkcije

- ✨ **Izključitev videoposnetkov za OPB**: Dodana je nastavitev za izključitev videoposnetkov za Občinsko preučevanje Biblije iz določenih publikacij (privzeto iz knjige **Pogumno hodi z Bogom**). Na voljo je tudi iskalnik za izbiro publikacije po naslovu ali simbolu.
- ✨ **Številke strani dokumentov**: Seznam multimedijske vsebine v publikacijah ter uvoz JWPUB datotek zdaj prikazujeta številko strani vsakega dokumenta (ali več številk, če je dokument na več straneh). To pomaga hitreje najti določeno multimedijsko datoteko, če veš, na kateri strani se nahaja.

## v26.7.4

### ✨ Nove funkcije

- ✨ **Obnovitev manjkajočih multimedijskih datotek**: Multimedijske datoteke, katerih lokalna datoteka je izginila (npr. izbrisana zaradi samodejnega čiščenja predpomnilnika ali odstranjena ročno), zdaj prikažejo onemogočen gumb za predvajanje, oznako »manjka« z imenom datoteke, ki jo je treba poiskati, ter novo možnost »Poišči datoteko« za ponovno povezavo z datoteko na disku.
- ✨ **Opozorilo o združljivosti**: Dodana je pasica z opozorilom za uporabnike, ki uporabljajo kombinacije sistema/arhitekture (macOS 12 Monterey in 32-bitni Windows), ki kmalu ne bodo več podprte. Opozorilo priporoča nadgradnjo, preden bodo prihodnje posodobitve zahtevale novejšo sistemsko podporo.

## v26.7.0

### ✨ Nove funkcije

- ✨ **Povezano predvajanje avdioposnetka**: Dodana je podpora za predvajanje avdioposnetka iz ene datoteke skupaj z videoposnetkom iz druge datoteke. To je uporabno pri predvajanju video predstavitev z glasbeno spremljavo.
- ✨ **Postavitve spremljanih multimedijskih datotek**: M³ si zdaj zapomni, kako imaš razporejene multimedijske datoteke v spremljanih mapah — vključno z vrstnim redom razdelkov in označenimi datotekami. Zato bo seznam multimedijske vsebine videti enako na vseh napravah, ki uporabljajo isto spremljano mapo.

## v26.6.1

### ✨ Nove funkcije

- ✨ **Predogled multimedijske vsebine**: Dodan je prekrivni sloj za predogled multimedijske vsebine v živo, ki ga lahko vklopiš ali izklopiš v nastavitvah ali iz pojavnega okna zaslona.
- ✨ **Iskanje multimedijske vsebine**: V seznam multimedijske vsebine je dodano hitro iskalno polje, ki omogoča hitro iskanje multimedijske vsebine po naslovu. Če želiš začeti iskati, preprosto uporabi standardno tipkovno bližnjico za iskanje (Ctrl+F ali Cmd+F).
- ✨ **Filtriranje nastavitev**: Na strani z nastavitvami je dodano filtrirno polje, ki omogoča iskanje nastavitev po ključni besedi ali kategoriji. Za uporabo klikni gumb »Iskanje« v zgornjem desnem kotu strani z nastavitvami ali uporabi standardno tipkovno bližnjico za iskanje (Ctrl+F ali Cmd+F).
- ✨ **Opozorilo o prekrivanju s predvajano glasbo**: Dodano je opozorilo, ki se prikaže, ko se med predvajanjem glasbe v ozadju zažene multimedijska vsebina. Uporabnik lahko v obvestilu izbere možnost zaustavitve glasbe v ozadju.

## v26.6.0

### ✨ Nove funkcije

- ✨ **Časovnik**: Dodani analogni načini prikaza in stanje poročila o časovniku.
- ✨ **Profili**: Dodana možnost uvoza in izvoza nastavitev profila v Naprednih nastavitvah in v Čarovniku za nastavitev.
- ✨ **Multimedijsko okno**: Dodana podpora za samodejno skrivanje multimedijskega okna po končanem predvajanju, če je bilo okno ob začetku skrito. Na primer, to je praktično, ko želi oddaljeni govornik prikazati slike.

## v26.5.0

### ✨ Nove funkcije

- ✨ **Uvoz PDF**: Dodan je nov postopek uvoza PDF‑datotek v pogovornem oknu za medije iz publikacij, ki omogoča, da se PDF‑različica publikacije po želji samodejno uvozi kot posamezne slike.

## v26.4.8

### ✨ Nove funkcije

- ✨ **JW Stream**: JW Stream je bil dodan k seznamu spletnih strani, ki jih je mogoče zrcaliti.

## v26.4.0

### ✨ Nove funkcije

- ✨ **Časovnik shodov**: Dodana je bila nova funkcija za merjenje časa na shodih. Ta možnost je neobvezna in jo lahko vklopiš v naprednih nastavitvah, če to želiš. Merilnik časa se lahko uporabi, da upravljalec multimedijske vsebine spremlja čas, porabljen za posamezne dele shoda, ali da se čas, porabljen za trenutni del shoda, prikaže na posebnem zaslonu, ki je viden le govorniku.

## v26.3.0

### ✨ Nove funkcije

- ✨ **Multimedijska vsebina za spominsko slovesnost**: Samodejno pridobivanje multimedijske vsebine za spominsko slovesnost je zdaj iz beta faze! Aplikacija bo samodejno prenesla uvodni videoposnetek in sliko spominske slovesnosti, ki se bosta predvajala med slovesnostjo, če bosta na voljo v izbranem jeziku.
- ✨ **Hitrost predvajanja**: Dodana je bila možnost nastavitve hitrosti predvajanja z vizualnim indikatorjem in ročno ponastavitvijo. Ta funkcija je vidna le, če je omogočena v naprednih nastavitvah.
- ✨ **Pesmi v pinjinu**: Dodana je bila možnost vklopa ali izklopa zamenjave pesmi v pinjinu za shode v kitajščini.

## v26.2.0

### ✨ Nove funkcije

- ✨ **Preverjanje prostora na disku**: Dodana funkcionalnost za spremljanje in obveščanje, ko je prostora na disku malo.

## v26.1.5

### ✨ Nove funkcije

- ✨ **Multimedija za spominsko slovesnost**: Samodejno prikaže sliko in uvodni videoposnetek za spominsko slovesnost v podprtih jezikih, ko je izbran datum spominske slovesnosti.

## v26.1.0

### ✨ Nove funkcije

- ✨ **Samodejna sinhronizacija urnika shodov**: Dodana je bila možnost samodejne sinhronizacije datumov in časov shodov z uradnim spletnim mestom. Ta funkcija je privzeto omogočena in jo je mogoče ročno sprožiti ali onemogočiti v naprednih nastavitvah.
- ✨ **Prihodnje spremembe urnika**: Aplikacija zdaj vključuje prihodnje spremembe urnika pri ustvarjanju občine z iskanjem na spletnem mestu, če je ta na voljo.
- ✨ **Skupni predpomnilnik za sistemsko namestitev**: Sistemska namestitev zdaj privzeto uporablja skupno podatkovno mapo, kar optimizira porabo prostora in pasovne širine med več uporabniki na istem računalniku.

## v25.12.2

### ✨ Nove funkcije

- ✨ **Gumbi za povečavo/premikanje**: Dodana je bila možnost, da gumbe za povečavo in premikanje pritisneš in pridržiš za neprekinjeno nastavljanje.

## v25.12.0

### ✨ Nove funkcije

- ✨ **Kontekstni meni z več možnostmi izbire**: Dodana podpora za dejanja v meniju ob desnem kliku, ko je izbranih več medijskih elementov.
- ✨ **Bližnjice na tipkovnici**: Dodane bližnjice `Ctrl/Cmd+A` za izbor vseh medijev, `H` za skrivanje izbranih medijev ter `Shift+Puščica gor/dol` za navigacijo po izboru s tipkovnico.
- ✨ **Nastavitve za videoposnetke pri Preučevanju Stražnega stolpa**: Dodana je bila nastavitev za izključitev dodatnih videoposnetkov pri Preučevanju Stražnega stolpa.
- ✨ **Zložljivi razdelki**: Dodana možnost zlaganja razdelkov za dneve brez shodov za čistejši prikaz.
- ✨ **Spletno mesto JW Events**: Dodana možnost predstavitve spletnega mesta JW Events poleg glavnega uradnega spletnega mesta.
- ✨ **Prilagoditev uvoza seznamov predvajanja**: Dodana možnost prilagoditve predpone, ki se doda medijskim elementom ob uvozu seznamov predvajanja JW.
- ✨ **Navigacija po zrcaljenju spletnega mesta**: Dodano stikalo za samodejno preusmeritev na seznam medijev po končanem zrcaljenju spletnega mesta.
- ✨ **Kontrole snemanja v OBS**: Dodana možnost upravljanja snemanja v OBS.
- ✨ **Predogled letnega stavka**: Dodana možnost predogleda letnega stavka za naslednje leto od decembra dalje.
- ✨ **Obvestila o posodobitvah**: Dodana opozorilna obvestila ob uporabi beta različice ali če so posodobitve onemogočene, ter izboljšan prikaz napredka prenosa posodobitev.
- ✨ **Nastavitve strojnega pospeševanja**: Dodana možnost trajne deaktivacije strojnega pospeševanja, če je potrebno.

## v25.11.0

### ✨ Nove funkcije

- ✨ **Izbor multimedijske vsebine iz JWPUB**: Dodana možnost izbire posamezne multimedijske vsebine iz datotek JWPUB.
- ✨ **Samodejno usmerjanje na multimedijsko okno**: Dodana neobvezna nastavitev za samodejno usmerjanje pozornosti na multimedijsko okno po začetku deljenja zaslona v Zoomu.
- ✨ **Prekrivanje miškinega kazalca za TV zaslonu**: Izboljšano prekrivanje kazalca v oknu spletne strani za boljšo vidnost miškinega kazalca na TV zaslonih.
- ✨ **Snemanje shodov**: Dodana nova funkcija snemanja shodov za nadzor zunanje aplikacije za snemanje.
- ✨ **Iskanje po spletnem mestu**: Dodana možnost pametnega iskanja multimedijske vsebine ali publikacij na spletnem mestu.
- ✨ **Enostaven ročni uvoz publikacij**: Dodana je možnost za preprost uvoz publikacij z uradnega spletnega mesta, kot so revije, knjige, programi in vabila.
- ✨ **Izboljšave za znakovni jezik**: Dodano potrjevanje pred predvajanjem celotnih datotek v znakovnem jeziku in podpora za izbiro več posnetkov, na primer kadar je treba zapored prebrati več odstavkov.
- ✨ **Navigacija med posnetki**: Dodan prikaz trajanja pri elementih seznama posnetkov in izboljšana navigacija.
- 🛠️ **Multimedijski zaslon**: Poskrbljeno, da se multimedijski zaslon ob začetku predvajanja prikaže, tudi če je bil prej skrit.

## v25.10.1

### ✨ Nove funkcije

- ✨ **Čarovnik za nastavitev – korak za Zoom**: V čarovniku za nastavitev je bil dodan korak za povezavo z Zoomom, kar omogoča lažjo začetno nastavitev.
- ✨ **Izboljšave izbirnika zaslona**: V pojavnem oknu za prikaz se zdaj prikaže natančna vizualna predstavitev vseh zaslonov ter trenutna velikost in položaj glavnega okna. To olajša izbiro ustreznega zaslona za prikaz multimedijskega okna.
- ✨ **Prednostni zaslon za multimedijsko vsebino**: Aplikacija si bo zdaj zapomnila prednostni zaslon za prikaz multimedijskega okna, če ga uporabnik določi.

## v25.10.0

### ✨ Nove funkcije

- ✨ **Začni predvajanje v začasno ustavljenem načinu**: Dodana je nova nastavitev, ki omogoča začetek predvajanja v začasno ustavljenem načinu, kar je lahko koristno za AV upravljavce, da pripravijo vse potrebno (na primer začetek deljenja Zooma) pred začetkom predvajanja multimedijske vsebine.
- ✨ **Obvestila o posodobitvah**: Uporabniki bodo odslej obveščeni o posodobitvah prek pasice v aplikaciji, ki jim bo omogočila tudi takojšnjo namestitev posodobitev, namesto da bi morali čakati na naslednji zagon aplikacije.
- ✨ **Dogodki po meri**: Dodani so bili izbirni dogodki, ki lahko sprožijo bližnjice na tipkovnici, ko se zaznajo določeni dogodki. To je lahko koristno za AV upravljavce, da lahko dejanja izvajajo samodejno zunaj aplikacije. Na primer, pametne luči se lahko vklopijo in izklopijo pred in po predvajanju multimedijske vsebine v dvoranah, kjer se uporabljajo projektorji; ali pa se po predvajanju zadnje pesmi na shodu lahko zažene program, ki avtomatizira različne postopke na videokonferenci v Zoomu.

## v25.9.1

### ✨ Nove funkcije

- ✨ **Multimedijsko okno vedno na vrhu in delovanje v polnem zaslonu**: Popravljeno in izboljšano delovanje mulzimedijskega okna, ki je vedno na vrhu, in se dinamično prilagaja glede na stanje polnega zaslona.
- ✨ **Nastavitev formata prikaza datuma**: Dodana je bila uporabniška nastavitev za konfiguracijo formata prikaza datuma.
- ✨ **Prehod med multimedijsko vsebino**: Namesto ostrega prehoda v črno se zdaj uporablja prelivanje za bolj prijeten vizualni učinek.
- ✨ **Samodejno ustavljanje glasbe**: Optimizirano delovanje samodejnega ustavljanja glasbe v ozadju, da se obnaša enako, ne glede na to, ali je bila glasba samodejno zagnana ali ne.
- ✨ **Podpora za klike skozi neaktivna okna v macOS**: Glavno okno aplikacije zdaj sprejema miškine klike tudi, ko ni aktivno, kar omogoča bolj tekoče upravljanje.

## v25.9.0

### ✨ Nove funkcije

- ✨ **Izboljšave pojavnega okna za prenose**: Dodan gumb za osvežitev in razvrščanje prenosov po datumu v pojavnem oknu za prenose.
- ✨ **Pomnjenje vrstnega reda ogledane multimedijske vsebine**: Dodano pomnjenje vrstnega reda razdelkov za že ogledano multimedijsko vsebino.

## v25.8.3

### ✨ Nove funkcije

- ✨ **Prehodi pri prikazovanju multimedijskega okna**: Dodana je nova napredna nastavitev, ki omogoča pojavljanje in izginjanje multimedijskega okna, kar zagotavlja bolj gladke vizualne prehode.
- ✨ **Nadzor časa trajanja slike in sledenje napredka**: Dodana sta bila nadzor časa trajanja slike in sledenje napredka za ponavljajoče se dele.

## v25.8.1

### ✨ Nove funkcije

- ✨ **Prilagojeni multimedijski razdelki**: Popoln sistem za ustvarjanje, urejanje in upravljanje razdelkov z možnostjo barvne prilagoditve in razvrščanja z vlečenjem.
- ✨ **Medijski ločilniki**: Dodaj naslovljene ločilnike znotraj seznama multimedijske vsebine za boljšo organizacijo, z možnostjo pozicioniranja zgoraj ali spodaj.
- ✨ **Način ponavljanja razdelka**: Omogoči neprekinjeno predvajanje znotraj določenih razdelkov za nemoteno predvajanje multimedije v zanki.
- ✨ **Povezava z Zoomom**: Samodejna uskladitev začetka in konca deljenja zaslona predvajanjem multimedije.

## v25.7.0

### ✨ Nove funkcije

- Ta izdaja ne prinaša novih funkcij!

## 25.6.0

### ✨ Nove funkcije

- ✨ **Nastavitev omejene povezave**: Dodana je bila nova nastavitev za zmanjšanje porabe pasovne širine za prenos pri omejenih povezavah.
- ✨ **Izboljšano upravljanje pretakanih medijev**: Boljša podpora za pretakane medije, kar zmanjšuje težave, povezane z zakasnitvijo.

## 25.5.0

### ✨ Nove funkcije

- 🖼️ **Možnost zakasnitve za slike v programu OBS**: Dodaj nastavitev programa OBS Studio za zakasnitev spreminjanja scen pri prikazovanju slik, kar izboljša prehode.
- 🔊 **Podpora za avdio format `.m4a`**: Dodajanje združljivosti za avdio datoteke `.m4a` za razširitev podprtih vrst multimedijskih datotek.

## 25.4.0

### ✨ Nove funkcije

- 🇵🇭 **Nov jezik: tagalščina**: Dodana je bila podpora za tagalščino, s čimer so se razširile večjezične možnosti aplikacije.
- 🎞 **Podpora za `.m4v` video format**: Zdaj podpira predvajanje datotek `.m4v`, s čimer je izboljšana združljivost multimedijskih vsebin.

## 25.3.1

### ✨ Nove funkcije

- 🌏 **Nov jezik: korejščina**: Dodana podpora za korejski jezik, s čimer se širi dostopnost za več uporabnikov.

## 25.3.0

### ✨ Nove funkcije

- 🎵 **Predvajanje glasbe v ozadju z videoposnetki**: Omogoči, da se glasba v ozadju predvaja tudi med ogledom videoposnetkov.
- 🎥 **Signal od kamere za multimedijsko vsebino znakovnega jezika**: Dodaj možnost, da je za uporabnike znakovnega jezika v multimedijskem oknu prikazan signal od kamere.
- 📅 **Samodejni datum spominske slovesnosti in ozadje**: Samodejno zaznavanje in nastavitev datuma spominske slovesnosti ter priprava slike za prikaz na zaslonu med spominsko slovenostjo.
- 📜 **V aplikaciji prikaži opombe ob izdaji**: Prikaz opomb ob izdaji neposredno v aplikaciji, tako da lahko uporabniki po posodobitvi enostavno pregledajo spremembe.

## 25.2.1

### ✨ Nove funkcije

- 🔄 **Dovoli poskuse ponovne povezave z OBS**: Omogoča ročno sprožitev ponovne povezave OBS, kadar je to potrebno.
- 🗑 **Samodejno čiščenje starih izvoznih map po datumih**: Samodejno odstrani zastarele izvozne mape po datumih in tako ohranja urejen prostor za shranjevanje.

## 25.2.0

### ✨ Nove funkcije

- 🌍 **Privzeta uporaba sistemske jezikovne oznake (locale)**: M³ samodejno zazna in uporabi jezikovno okolje tvojega sistema za bolj prilagojeno izkušnjo.
- 🏷 **Podpora oznakam za izvoženo multimedijsko vsebino**: Izvoženim datotekam se dodajo metapodatki za lažjo organizacijo.
- 🔄 **Samodejni prehod iz beta različice na stabilno**: Omogoča samodejni prehod iz beta različic na stabilne izdaje, kadar je to potrebno.
- 🌐 **Pridobivanje najnovejših MEPS jezikovnih indeksov**: M³ pridobi najnovejše MEPS jezikovne indekse neposredno z uradnega spletnega mesta, kar zagotavlja posodobljeno jezikovno podporo.

## 25.1.0

### ✨ Nove funkcije

- 📅 **Odpri pretekle datume**: Omogoča odpiranje preteklih dni v tekočem tednu, kar je uporabno, kadar je shod izjemoma prestavljen na kasnejši dan v tednu.
- 🛑 **Opozorilni trak za OBS Studio**: Prikaže opozorilni trak, kadar OBS Studio na dan shoda ni povezan, da uporabnik to takoj opazi.
- 📚 **Združevanje multimedijske vsebine po publikaciji**: Združi multimedijsko vsebino iz iste navedene publikacije za bolj čist in organiziran pregled.
- 🎵 **Opozorilo o podvojenih pesmih**: Prikaže opozorilo, če so pesmi za konec tedna v seznamu navedene več kot enkrat.
- 🔄 **Načrtovanje prihodnjih sprememb urnika**: Omogoča načrtovanje prihodnjih sprememb urnika shodov, kar je uporabno pri letnih spremembah urnika ali ob obisku okrajnega nadzornika v sosednji občini.

## 24.11.0

### ✨ Nove funkcije

- 🖥️ **Predvajanje spletnega mesta v macOS**: Predvajanje spletnega mesta je zdaj podprto tudi v macOS 🚀
- ⌨️ **Bližnjice za predvajanje**: Dodane so tipkovne bližnjice za ustavitev, premor in nadaljevanje predvajanja multimedijske vsebine 🚀
- 🌐 **Naslov za prenos multimedijske vsebine po meri**: Dodana je možnost nastavitve spletnega naslova, s katerega naj se prenaša multimedijska vsebina 🚀
- 🎬 **Hitri izbirnik prizorov za OBS**: Dodan je takojšnji izbirnik prizorov za OBS Studio in prenovljena funkcionalnost izbirnika prizorov v nastavitvah
- 📖 **Več jezikov dokumentacije**: Spletno mesto z dokumentacijo je razširjeno tako, da podpira več jezikov

## 24.10.10

### ✨ Nove funkcije

- ⌨️ **Bližnjice za krmarjenje po multimedijski vsebini**: Dodane so tipkovne bližnjice za prehod na naslednjo/prejšnjo multimedijsko vsebino
- 🖱️ **Meni ob desnem kliku na multimedijsko vsebino**: Dodan je meni ob desnem kliku na multimedijsko vsebino za skrivanje in preimenovanje multimedijske vsebine
- ✂️ **Obrezan uvoz seznama predvajanja**: Obrezani časi videoposnetkov v seznamu predvajanj JW Library se zdaj upoštevajo pri uvozu

## 24.10.9

### ✨ Nove funkcije

- 🗑️ **Izbriši dodatno multimedijsko vsebino za dan**: Dodana je možnost za izbris vse dodatne multimedijske vsebine za trenutno izbrani dan
