# Ghidul utilizatorului {#user-guide}

Acest ghid cuprinzător al utilizatorului te va ajuta să stăpânești toate funcțiile M³, de la configurarea de bază până la tehnici avansate de prezentare a media.

## Primii pași {#getting-started}

### Descărcare și instalare {#download-and-install}

Obține cea mai recentă versiune de pe [pagina de descărcare](download). Recomandă cea mai bună versiune pentru dispozitivul tău și arată cea mai recentă versiune.

### Prima lansare {#first-launch}

Când lansezi M³ pentru prima dată, vei fi ghidat printr-un asistent de configurare care va seta opțiunile esențiale pentru congregația ta:

1. **Alege limba interfeței** – Aceasta determină limba în care vor fi afișate meniurile și butoanele M³
2. **Selectează tipul de profil** – Alege „Obișnuit” pentru folosirea obișnuită la congregație sau „Altul” pentru evenimente speciale
3. **Configurează informațiile congregației** – Introdu detaliile congregației sau folosește funcția de căutare automată
4. **Setează programul întrunirilor** – Configurează orele întrunirilor din timpul săptămânii și de la sfârșitul săptămânii
5. **Funcții opționale** – Configurează integrarea OBS, muzica de fundal și alte funcții avansate

:::tip Sfat

Ia-ți timpul necesar în timpul configurării – dar poți modifica oricând aceste setări din meniul Setări.

:::

### Prezentarea generală a interfeței principale {#main-interface}

Interfața principală a M³ cuprinde mai multe zone importante:

- **Meniul de navigare** – Accesează diferite secțiuni și setări
- **Vizualizarea calendarului** – Răsfoiește media după dată
- **Lista elementelor media** – Vezi și gestionează media pentru datele selectate
- **Bara de instrumente** – Acces rapid la funcțiile frecvente
- **Bara de stare** – Arată progresul descărcărilor și starea conexiunii muzicii de fundal și a OBS Studio

## Gestionarea media {#user-guide-media-management}

### Înțelegerea vizualizării calendarului {#calendar-view}

Fă clic pe data din partea de sus a ferestrei pentru a deschide calendarul. Afișează fiecare săptămână pentru care M³ pregătește media, începând cu cea curentă:

- **Săptămâni** – Fiecare rând este o săptămână de luni până duminică, numită „Săptămâna aceasta”, „Săptămâna viitoare”, „Peste 2 săptămâni” și așa mai departe, cu datele ei
- **Zilele întrunirilor** – Zilele de întrunire sunt colorate după starea lor: verde când media este pregătită, portocaliu când nu este încă pregătită și roșu dacă nu a putut fi obținută. Zilele cu media adăugată de tine sunt violet. O legendă de sub calendar explică culorile
- **Săptămâni speciale** – În timpul vizitei supraveghetorului de circumscripție și în săptămâna Comemorării, zilele de întrunire din acea săptămână preiau culoarea săptămânii, iar săptămâna este numită sub datele ei. O etichetă de lângă data din partea de sus a ferestrei spune ce este diferit în ziua selectată
- **Tastatură** – Folosește tastele cu săgeți pentru a te deplasa între zile și Enter pentru a selecta o zi

### Organizarea media {#organizing-media}

M³ organizează automat media după tipul întrunirii și secțiune:

- **Secțiuni ale întrunirii** – Media este grupată pe părți ale întrunirii (Discurs public, Comori din Cuvântul lui Dumnezeu etc.)
- **Secțiuni personalizate** – Poți crea secțiuni personalizate pentru media suplimentară dacă nu este programată nicio întrunire în ziua respectivă
- **Sortare manuală** – Trage elementele media în ordinea de care ai nevoie sau resetează ordinea când este necesar
- **Anulează** – Activează **Anulează modificările listei elementelor media** în setări pentru a anula ascunderea, ștergerea sau mutarea media, cu butonul **Anulează** pe care M³ îl afișează câteva secunde sau cu Ctrl+Z (Cmd+Z pe Mac)
- **Redare repetată** – Rulează în buclă un singur element media sau repetă fiecare element dintr-o secțiune până când redarea este oprită manual
- **Note pentru operator** – Cu **Note pe elementele media** activat în Setări, adaugă o notă scurtă unui element media din meniul său, cum ar fi cuvântul pe care îl va spune vorbitorul când este momentul să îl arăți. Nota apare sub numele elementului, doar în M³: publicul nu o vede niciodată

### Media ascunsă și lipsă {#hidden-and-missing-media}

Media poate fi ascunsă din lista întrunirii fără a șterge fișierele descărcate automat. Dacă media a fost ascunsă din greșeală, folosește **Afișează conținutul media ascuns** pentru ziua selectată sau anulează imediat dacă este activat **Anulează modificările listei elementelor media**.

Dacă M³ raportează media lipsă, verifică mai întâi dacă elementul este de așteptat să devină disponibil mai aproape de data întrunirii. Poți adăuga și manual elementul lipsă din meniul **Adaugă conținut media** sau trăgându-l în lista elementelor media.

## Prezentarea media {#media-presentation}

### Deschiderea playerului media {#opening-media-player}

Pentru a prezenta media în timpul unei întruniri:

1. Selectează data și elementul media pe care dorești să îl prezinți
2. Fă clic pe butonul de redare sau folosește scurtătura de tastatură
3. Media va începe să se redea pe ecranul media
4. Folosește controalele pentru a reda, a pune pe pauză sau a naviga prin media

### Controalele playerului media {#media-player-controls}

Playerul media oferă controale complete:

- **Redare/Pauză** – Pornește sau pune pe pauză redarea media
- **Oprește** – Oprește redarea

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/Deplasare** – Ține apăsat Ctrl sau Shift și folosește rotița mouse-ului sau apropie cu două degete pe touchpad pentru a mări, apoi trage pentru a deplasa (pentru imagini; vezi [Zoom și deplasare](#zoom-pan) pentru deplasarea în linie dreaptă)
- **Previzualizare live** – Când este activată, afișează în aplicația principală o previzualizare a ferestrei media pentru public
- **Viteza de redare** – Când este activată în setări, ajustează viteza audio și video din meniul contextual al elementului media

### Funcții de prezentare avansate {#advanced-presentation}

#### Cronometrare personalizată {#custom-timing}

Setează ore de început și de sfârșit personalizate pentru videoclipuri și fișiere audio, astfel încât doar o parte din ele să se redea pe ecran. Acest lucru se face în vizualizarea Pregătește (vezi [Pregătește media înainte de a o afișa](#prepare-media)):

1. Fă clic pe durata din stânga sus a miniaturii elementului sau alege **Pregătește** din meniul său
2. Setează începutul și sfârșitul: trage mânerele barei verzi, tastază orele sau mergi la cadrul dorit și fă clic pe **Începe aici** sau **Sfârșește aici**
3. Închide vizualizarea. Modificările se aplică pe măsură ce le faci: **Anulează modificările** readuce starea elementului de la deschiderea vizualizării, iar **Resetează** redă din nou întregul fișier

Durata de pe miniatură arată apoi orele de început și de sfârșit.

#### Zoom și deplasare {#zoom-pan}

Pentru imagini:

- **Mărire/Micșorare** – Ține apăsat Ctrl sau Shift și folosește rotița mouse-ului, apropie cu două degete pe touchpad sau folosește controalele de zoom de pe miniatură
- **Deplasare** – După ce ai mărit, fă clic și trage miniatura pentru a mișca imaginea (trage restul rândului pentru a reordona elementul)
- **Deplasare în linie dreaptă** – Pentru a mișca o imagine mărită exact lateral sau în sus și în jos, activează una sau ambele dintre aceste setări, la Interfață și scurtături:
  - [**Ține apăsat Shift pentru a muta imaginile mărite în linie dreaptă**](/settings-guide#enable-image-pan-axis-lock): ține apăsat Shift în timp ce tragi miniatura, iar imaginea se mișcă doar în direcția în care o tragi cel mai mult
  - [**Afișează săgeți pe imaginile mărite**](/settings-guide#show-image-pan-buttons): săgețile apar în dreapta sus a miniaturii când arăți spre ea. Fă clic pe una pentru a te mișca puțin în acea direcție sau ține-o apăsată pentru a continua deplasarea
- **Resetează zoomul** – Fă clic pentru a reveni la zoomul inițial

#### Pregătește media înainte de a o afișa {#prepare-media}

Un videoclip, un fișier audio sau o imagine poate fi pregătit în fereastra principală înainte ca cineva să îl vadă. Alege **Pregătește** din meniul său (butonul său **…** sau clic dreapta pe el) sau fă clic pe durata de pe miniatură. Vizualizarea care se deschide este marcată **Nu este live**, cu un cadru verde întrerupt: nimic din ea nu ajunge pe ecranul media, iar videoclipurile se redau acolo fără sunet.

Pentru videoclipuri și fișiere audio:

- **Bară de timp** – Trage-o pentru a găsi un moment din media
- **Cadrul anterior/următor** – Mergi înapoi sau înainte câte un cadru cu butoanele cu săgeți sau cu tastele **←** și **→** (ține apăsat **Shift** pentru a te mișca o secundă). Fișierele audio se mișcă puțin câte puțin în schimb
- **Bară verde** – Partea care se redă pe ecran. Trage mânerele ei pentru a muta începutul sau sfârșitul, iar media arată unde sunt. Un mâner care are focalizarea se mișcă cu un cadru cu **←** și **→** (o secundă cu **Shift**)
- **Începe aici / Sfârșește aici** – Stabilește poziția curentă ca locul unde media începe sau se oprește pe ecran
- **Câmpurile Început / Sfârșit** – Tastază o oră exactă, cum ar fi `1:05.5` (sau `65.5` secunde), apoi apasă **Enter**. Un început după sfârșit se redă până la capătul fișierului, iar un sfârșit înainte de început se redă de la început. O oră pe care media nu o poate avea este restabilită
- **Durată** – Cât timp media se redă pe ecran. **Resetează** redă din nou întregul fișier
- **Rata cadrelor** – Până când un videoclip a fost redat în această vizualizare pentru un moment, M³ presupune că are 24 de cadre pe secundă. Redă-l scurt, iar butoanele de cadre avansează exact câte unul dintre cadrele sale

Modificările se aplică pe măsură ce le faci, iar durata de pe miniatură urmează. **Anulează modificările** readuce începutul, sfârșitul, zoomul și deplasarea pe care le avea elementul la deschiderea vizualizării. Dacă lipsește un fișier, începutul și sfârșitul său pot fi totuși setate, tastându-le sau cu bara verde.

Pentru imagini, mărește cu rotița mouse-ului, cu apropierea pe touchpad sau cu butoanele de zoom și trage imaginea pentru a o mișca. Miniatura imaginii urmează, la fel și ecranul media după ce imaginea este afișată. Cu setările pentru deplasarea imaginilor mărite în linie dreaptă activate (vezi [Zoom și deplasare](#zoom-pan)), săgețile apar și aici în dreapta sus a imaginii mărite, iar ținerea apăsată a Shift în timp ce tragi o menține mișcându-se lateral sau în sus și în jos.

**Afișează pe ecran** închide vizualizarea și afișează elementul, la fel cum face butonul său de redare. Nu este disponibilă în timp ce se redă un videoclip sau un fișier audio: oprește-l mai întâi. Elementul care este în prezent pe ecran nu poate fi pregătit, deoarece modificările sale s-ar afișa imediat.

#### Scurtături de tastatură {#user-guide-keyboard-shortcuts}

Configurează scurtături de tastatură personalizate pentru acces rapid. Reține că nu există nicio scurtătură de tastatură setată implicit.

**Controale media integrate** (când fereastra principală este activă și afișează lista elementelor media):

- **Tab/Shift+Tab** – Navighează între elementele media
- **Săgeată sus/jos** – Navighează între elementele media
- **Spațiu** – Redă/pune pe pauză media
- **Escape** – Oprește media

**Scurtături personalizabile** (când sunt activate în setări):

- **Fereastra media** – Deschide/închide fereastra media
- **Media anterioară/următoare** – Navighează între elementele media
- **Pauză/Continuă** – Controlează redarea media
- **Oprește conținutul media** – Oprește redarea media
- **Comutare muzică** – Controlează muzica de fundal

**Notă (\*):** Scurtătură globală – disponibilă chiar când aplicația nu este activă

## Instrumente de afișare {#display-tools}

### Fereastra media {#media-display-window}

Fereastra media este fereastra destinată publicului. Poate fi plasată pe un ecran extern sau folosită într-o configurare cu fereastră, în funcție de echipamentul tău.

Folosește fereastra pop-up de afișare pentru a:

- Afișa sau ascunde ecranul media
- Alege ecranul sau tipul de fereastră
- Selecta un fundal personalizat temporar în locul textului anului
- Folosi o cameră disponibilă ca fundal. Acest lucru este folosit în principal în congregațiile cu limbajul semnelor.

Reține că fundalurile personalizate sunt temporare și nu sunt salvate după închiderea M³.

### Cronometrul întrunirii {#user-guide-meeting-timer}

Când cronometrul întrunirii este activat, M³ poate afișa o fereastră separată de cronometrare pentru cronometrarea părților participanților. Cronometrul poate număra crescător sau descrescător, poate afișa ora curentă, o numărătoare inversă până la întrunirile programate și, opțional, poate indica depășirea timpului sau dacă întrunirea este înainte sau în urma programului.

Cronometrul este o funcție beta și trebuie folosit doar când este aprobat la nivel local.

#### Părțile întrunirii {#user-guide-timer-parts}

Fereastra pop-up a cronometrului de pe insula de acțiuni listează părțile întrunirii zilei selectate. Pentru întrunirile din timpul săptămânii, alege câte părți din Să fim mai eficienți în predicare și Viața de creștin există; minutele secțiunii sunt împărțite în mod egal, iar apoi fiecare parte poate fi ajustată liber cu butoanele **+** și **−** sau făcând clic pe parte. Orice parte poate fi setată la orice număr de minute, inclusiv 0 pentru a o omite. O pictogramă de avertizare indică secțiunile ale căror părți nu însumează timpul alocat acestora, dar nu modifică niciodată nimic singură.

Dacă numărul de părți nu a fost stabilit încă atunci când se începe o parte a unei întruniri din timpul săptămânii, M³ îl cere mai întâi, o dată pentru fiecare întrunire. Partea este cronometrată din momentul în care a fost începută, chiar dacă M³ întreabă.

Cu [**Cronometrează sfaturile separat**](/settings-guide#timer-separate-counsel) activat, minutul de sfaturi de după Citirea Bibliei și după fiecare parte din Să fim mai eficienți în predicare este listat sub partea respectivă și cronometrat separat, astfel încât președintele întrunirii să poată vedea cât mai rămâne din el.

**Părți personalizate** pot fi adăugate în orice zi, pentru actualizări de la Corpul de Guvernare, programe speciale sau orice altceva care nu face parte din programul obișnuit. În zilele fără întrunire, cronometrul începe cu o parte personalizată pentru fiecare secțiune de media personalizată.

Numărul de părți, duratele modificate, părțile personalizate și cronometrările înregistrate sunt păstrate pentru fiecare zi, astfel încât supraviețuiesc repornirii M³ și nu amestecă niciodată cronometrările unei întruniri cu cele ale alteia. Cronometrările înregistrate ale unei zile pot fi șterse dintr-o dată cu **Resetează toate cronometrările pentru această zi**, iar un raport de cronometrare PDF poate fi exportat oricând.

#### Alertă mână ridicată {#user-guide-timer-hand-alert}

Un buton **Alertă mână ridicată** din fereastra pop-up a cronometrului afișează o mână mare pe ecranul cronometrului, pentru a atrage atenția președintelui întrunirii, de exemplu când cineva de pe Zoom are mâna ridicată. Cu [ajutorul pentru mâinile ridicate al managerului întrunirilor Zoom](/settings-guide#zoom-meeting-manager-hand-alert), M³ îl afișează automat ori de câte ori cineva își ridică mâna în Zoom, împreună cu numele persoanei, și îți permite să îi activezi microfonul, apoi să îl dezactivezi și să îi cobori mâna, cu câte un clic.

#### Cronometrul pe o tabletă {#user-guide-timer-remote}

Opțiunea [vizualizare de la distanță](/settings-guide#remote-view) arată cronometrul, numărătoarea inversă până la întrunire, mâinile ridicate din Zoom și, în beta, imaginile și videoclipurile pe care le afișează fereastra media pe o tabletă sau un telefon de la pupitru, astfel încât vorbitorul să vadă în privat timpul rămas, în timp ce toate controalele rămân în M³. Împerechează dispozitivul o dată scanând codul QR afișat de M³ sau tastându-i codul: butonul de vizualizare de la distanță de pe insula de acțiuni deschide fereastra sa pop-up, iar M³ o deschide singur înainte de întruniri până când se conectează un dispozitiv împerecheat. Aranjamentul său focalizat afișează ora într-un inel de progres, cu numele participanților Zoom care au ridicat mâna listate lângă el; o setare poate păstra tot timpul aceste nume în listă. Pagina menține de asemenea ecranul tabletei aprins cât timp este deschisă, astfel încât acesta să nu se blocheze în timpul părții.

#### Acces rapid {#user-guide-timer-quick-access}

Trecând cu cursorul peste butonul cronometrului de pe insula de acțiuni se afișează partea cronometrată, împreună cu butoanele Începe, Pauză, Oprește și Partea următoare. O setare poate fixa și un panou de cronometrare în partea dreaptă a ferestrei principale, cu întreaga listă de părți și controalele cronometrului, mereu vizibile. Vezi [Ghidul setărilor](/settings-guide#timer-quick-access).

## Muzică de fundal {#user-guide-background-music}

### Configurarea muzicii de fundal {#background-music-setup}

Muzica de fundal pornește automat înainte de întruniri și se oprește la momentul potrivit:

1. **Activează muzica** – Pornește muzica de fundal din setări
2. **Pornire automată** – Muzica va porni automat la lansarea M³, dacă este potrivit
3. **Oprire la întrunire** – Muzica se oprește automat înainte de ora de începere a întrunirii
4. **Control manual** – Folosește butonul de muzică din bara de stare pentru a porni/opri manual
5. **Repornire** – Reia muzica după întruniri cu un singur clic

## Integrarea cu Zoom {#user-guide-zoom-integration}

M³ se poate integra cu Zoom pentru partajarea automată a ecranului:

1. **Activează integrarea** – Pornește integrarea Zoom din setări
2. **Configurează scurtătura** – Setează scurtătura de tastatură pentru partajarea ecranului configurată în Zoom. Asigură-te că bifa „global” este selectată în Zoom.
3. **Control automat** – M³ va comuta automat partajarea ecranului în Zoom, după cum este necesar
4. **Control manual** – Poți controla în continuare manual partajarea ecranului folosind Zoom, dacă este necesar

### Pașii pentru părțile de pe Zoom {#zoom-part-steps}

Cine prezintă o parte de pe Zoom este văzut pe televizor prin fereastra Zoom, în spatele ecranului media. Pentru fiecare parte prezentată de pe Zoom, M³ poate adăuga doi pași în lista elementelor media: **Ascunde ecranul media**, pe care faci clic când începe partea, ca televizorul să afișeze Zoom, și **Afișează ecranul media**, pe care faci clic după ce partea s-a încheiat. După ce faci clic pe primul, al doilea este marcat cu **Următorul**. Pentru a vedea cum funcționează, [încearcă configurarea Zoom](/zoom-display-setup-demo) în browser.

- **Înainte de întrunire** – Când M³ întreabă dacă cineva va fi pe Zoom, răspunde **Da**, apoi alege părțile. **Selectează toate părțile obișnuite** și **Toate părțile elevilor** aleg mai multe părți deodată, iar **Adaugă altă parte** adaugă o parte personalizată, cum ar fi un interviu. Înainte de întrunirea de la sfârșitul săptămânii, discursul public este deja ales. Părțile sunt numerotate ca în caietul pentru întrunire: de la 1 la 3 pentru părțile secțiunii **Comori din Cuvântul lui Dumnezeu** și de la 4 pentru părțile elevilor. **Studiul Bibliei în congregație** și părțile secțiunii **Viața de creștin** sunt numerotate după ce numărul de părți al săptămânii este stabilit în cronometrul întrunirii.
- **Ce elemente media aparțin unei părți** – La întrunirea din timpul săptămânii, o secțiune are mai multe părți, așa că M³ întreabă ce elemente media ale secțiunii aparțin fiecărei părți alese și îi pune pașii în jurul lor. Alege **Niciunul dintre acestea** pentru a pune pașii la sfârșitul elementelor media ale secțiunii. M³ nu întreabă acest lucru pentru discursul public, Studiul Turnului de veghe sau discursurile supraveghetorului de circumscripție, care au propria secțiune, nici pentru Studiul Bibliei în congregație, ale cărui elemente media le cunoaște.
- **Unde sunt puși** – Pașii discursului public sunt puși după cântarea de deschidere, în jurul elementelor media ale discursului. Trage un pas sau folosește-i săgețile pentru a-l muta oriunde: pasul **Afișează ecranul media** al unei părți rămâne întotdeauna după pasul ei **Ascunde ecranul media**.
- **Reluarea configurării** – Pentru a relua configurarea pentru întrunirea de azi, de exemplu când se dovedește că vorbitorul va fi pe Zoom, alege **Adaugă conținut media** › **Configurează Zoom pentru participanții de la distanță** sau **Mai multe opțiuni** › **Configurează Zoom pentru participanții de la distanță** în fereastra managerului întrunirilor Zoom. Începe cu părțile.
- **În orice zi** – Pentru a schimba părțile întrunirii din ziua selectată, alege **Adaugă conținut media** › **Pașii pentru părțile de pe Zoom**. Debifarea unei părți îi elimină cei doi pași; o parte bifată își primește pașii la sfârșitul secțiunii sale. Coșul de gunoi de pe un pas elimină și ambii pași ai părții sale.

## Integrarea cu OBS Studio {#user-guide-obs-integration}

### Configurarea integrării cu OBS {#user-guide-obs-setup}

Pentru a folosi M³ cu OBS Studio pentru întruniri hibride:

1. **Instalează OBS Studio** – Descarcă și instalează OBS Studio
2. **Activează WebSocket** – Instalează pluginul WebSocket în OBS
3. **Configurează M³** – Introdu portul și parola OBS în setările M³
4. **Configurează scenele** – Creează scene pentru cameră, media și alt conținut
5. **Testează** – Verifică dacă redarea funcționează corect

### Gestionarea scenelor OBS {#obs-scene-management}

M³ comută automat scenele OBS în timpul prezentărilor:

- **Scena de cameră** – Arată imaginea de la pupitru/cameră
- **Scena media** – Afișează conținut media
- **Scena de imagine** – Arată imagini (poate fi amânată dacă este activată opțiunea)
- **Comutare automată** – Scenele se schimbă în funcție de tipul de media și de setări
- **Controale de înregistrare** – Dacă este activată opțiunea, M³ poate porni și opri înregistrarea OBS din fereastra pop-up OBS

### Funcții OBS avansate {#advanced-obs}

#### Nu partaja automat imaginile {#user-guide-postpone-images}

Activează această opțiune pentru a amâna partajarea imaginilor către OBS până când este declanșată manual:

1. Activează „Nu partaja automat imaginile” în setările OBS
2. Imaginile vor fi partajate doar când faci clic pe butonul **Afișează imaginea pentru participanții la Zoom** de pe imaginea afișată. Acest lucru este util pentru a arăta mai întâi imaginile publicului prezent în persoană.

#### Comportamentul la schimbarea scenelor {#user-guide-scene-switching}

Configurează modul în care M³ gestionează schimbările de scenă:

- **Comută după media** – Revino automat la scena anterioară
- **Reține scena anterioară** – Restabilește scena care era activă înainte de media

### Configurarea audio pentru întrunirile hibride {#audio-configuration}

Când folosești M³ cu OBS Studio pentru întrunirile hibride (în persoană + Zoom), trebuie să configurezi setările audio pentru a te asigura că participanții la întrunire pot auzi media:

#### Setările audio Zoom {#zoom-audio-settings}

**Înainte de fiecare întrunire, trebuie să activezi Original Audio în Zoom:**

1. **Deschide Zoom** și mergi la Setări
2. **Mergi la Audio** → **Avansat**
3. **Activează „Show in-meeting option to 'Enable Original Sound'”**
4. **Bifează „Disable echo cancellation”** (prima casetă de bifat)
5. **Bifează „Disable noise suppression”** (a doua casetă de bifat)
6. **Debifează „Disable high-fidelity music mode”** (a treia casetă de bifat)
7. **Înainte de a începe fiecare întrunire**, fă clic pe butonul „Original Audio” din controalele întrunirii

**Alternativă: Share Computer Sound**
Dacă Original Audio nu funcționează bine în configurația ta:

1. **Înainte de a reda media**, mergi la fila **Avansat** din opțiunile de partajare a ecranului din Zoom
2. **Bifează „Share computer sound”**
3. **Notă**: Această opțiune trebuie activată de fiecare dată când pornești o nouă sesiune Zoom

**Cea mai bună alternativă**: Ia în considerare folosirea integrării Zoom a M³ în locul OBS Studio, deoarece folosește partajarea nativă a ecranului din Zoom, care gestionează sunetul mai fără probleme și nu necesită o configurare audio complexă.

#### De ce este necesară configurarea audio {#why-audio-config}

M³ redă media cu sunet pe computerul tău, dar acest sunet **nu este transmis automat** prin fluxul video către OBS Studio. Acesta este același comportament pe care l-ai întâlni cu orice alt player media.

**Problema audio nu are legătură cu M³** – este o limitare a modului în care funcționează transmisia video OBS Studio cu Zoom. Fluxul video acționează ca o cameră virtuală fără sunet, la fel ca o webcam, așa că trebuie să configurezi explicit Zoom pentru a capta sunetul computerului. Aceasta presupune ca computerul tău să aibă două plăci de sunet, iar dacă nu este cazul, probabil nu vei putea folosi integrarea OBS Studio cu succes.

**Soluție alternativă**: Ia în considerare folosirea integrării Zoom în schimb, deoarece folosește partajarea nativă a ecranului și sunetului din Zoom, care gestionează sunetul mai fără probleme.

#### Remedierea problemelor audio {#audio-troubleshooting}

**Probleme frecvente:**

- **Fără sunet în Zoom**: Verifică dacă Original Audio este activat și configurat corect
- **Calitate slabă a sunetului**: Verifică dacă cele trei casete de bifat pentru Original Audio sunt setate corect
- **Sunetul nu funcționează după repornirea Zoom**: Setările Original Audio trebuie reactivate pentru fiecare nouă sesiune Zoom

**Bune practici:**

- Testează configurarea și partajarea audio înainte de întruniri
- Creează o listă de verificare pentru configurarea audio
- Ia în considerare folosirea „Share Computer Sound” ca opțiune de rezervă
- **Ia în considerare folosirea integrării Zoom în locul OBS Studio** pentru o gestionare mai simplă a sunetului
- Asigură-te că toți operatorii AV cunosc aceste setări

## Importul și gestionarea media {#media-import}

### Importul media personalizate {#importing-custom-media}

Adaugă propriile fișiere media în M³:

1. **Import de fișiere** – Folosește butonul de import pentru a adăuga videoclipuri, imagini sau fișiere audio
2. **Trage și plasează** – Trage fișierele direct în M³
3. **Dosar partajat** – Adaugă automat media dintr-un dosar sincronizat prin Dropbox, OneDrive, iCloud Drive sau Google Drive
4. **Fișiere JWPUB și liste de redare** – Importă publicații și liste de redare
5. **Media pentru discursuri publice (S-34 / S-34mp)** – Importă media pentru discursuri publice folosind fișiere JWPUB S‑34 sau S‑34mp
6. **Videoclipuri de pe site-ul oficial** – Caută videoclipuri și adaugă-le la data selectată
7. **Media din Biblia de studiu și din Biblia în limbajul semnelor** – Adaugă imagini, videoclipuri, hărți, referințe istorice sau videoclipuri din Biblia în limbajul semnelor pentru pasajele selectate

### Gestionarea media importate {#managing-imported-media}

- **Organizează după dată** – Atribuie media importată unor date specifice
- **Secțiuni personalizate** – Creează secțiuni personalizate pentru organizare
- **Editează proprietățile** – Modifică titlurile, descrierile și cronometrarea
- **Elimină media** – Șterge elementele media nedorite

### Importul Bibliei audio {#audio-bible-import}

Importă înregistrări audio ale versetelor din Biblie:

1. Fă clic pe butonul „Biblia audio”
2. Selectează cartea și capitolul din Biblie
3. Alege versete sau pasaje de versete specifice
4. Descarcă fișierele audio
5. Folosește-le

### Importul și exportul setărilor profilului {#profile-settings-import-export}

Setările fiecărui profil pot fi exportate într-un fișier JSON din Setări. Importarea unui fișier de setări ale profilului înlocuiește setările profilului curent, ceea ce este util atunci când muți o configurare pe alt computer sau restaurezi o configurare cunoscută.

## Dosarul partajat și exportul {#user-guide-folder-monitoring}

### Configurarea unui dosar partajat {#folder-monitoring-setup}

Adaugă media dintr-un dosar menținut sincronizat de o aplicație de stocare în cloud, precum Dropbox, OneDrive, iCloud Drive sau Google Drive:

1. **Activează-l** – Răspunde „Da” când asistentul de configurare întreabă despre aplicațiile de stocare în cloud sau mergi la **Setări** > **Integrări** > **Dosar partajat** și activează **Adaugă media dintr-un dosar partajat**
2. **Alege dosarul** – Alege un dosar din aplicația ta de stocare în cloud, ideal unul nou folosit doar pentru aceasta
3. **Dosare cu data** – M³ creează în interiorul lui un dosar pentru fiecare întrunire viitoare, numit cu data întrunirii scrisă ca an-lună-zi, urmată de ziua săptămânii (de exemplu, `2026-03-25 miercuri`)
4. **Adaugă fișiere** – Pune fotografii, videoclipuri, fișiere audio sau liste de redare JW Library în dosarul unei întruniri și acestea vor fi adăugate automat în lista elementelor media a întrunirii respective. Pentru altă zi, creează un dosar numit la fel
5. **Dosarele trecute** – Când se încheie o săptămână, M³ șterge dosarele săptămânii respective și fișierele lor, pentru toți cei care folosesc dosarul partajat. Dezactivează **Șterge dosarele întrunirilor trecute** pentru a le păstra

### Exportul conținutului media {#user-guide-media-export}

Exportă automat media în dosare organizate:

1. **Activează exportul automat** – Pornește exportul media din setări
2. **Selectează dosarul de export** – Alege unde să salvezi fișierele exportate
3. **Organizare automată** – Fișierele sunt organizate după dată și secțiune
4. **Opțiuni de format** – Convertește fișierele în MP4 pentru o compatibilitate mai bună

## Prezentarea site-ului web {#website-presentation}

### Prezentarea site-ului oficial {#presenting-the-website}

Partajează site-ul oficial pe ecrane externe:

1. **Deschide modul site web** – Fă clic pe butonul de prezentare a site-ului web
2. **Ecran extern** – Site-ul web se deschide într-o fereastră nouă
3. **Navigare** – Folosește controalele browserului pentru a naviga

### Controalele site-ului web {#website-controls}

- **Deschide site-ul web** – Deschide o fereastră separată pentru site-ul web
- **Începe oglindirea** – Afișează fereastra site-ului web pe ecranul media pentru public
- **Oprește oglindirea** – Oprește afișarea site-ului web și revino la textul anului sau la fundalul ecranului media
- **Navigare** – Controale de navigare standard ale browserului
- **Reîmprospătează** – Reîncarcă pagina curentă
- **Închide** – Ieși din modul de prezentare a site-ului web
- **Revenire automată** – Revino opțional automat la lista elementelor media după oprirea oglindirii site-ului web

## Înregistrările întrunirilor {#meeting-recordings}

M³ poate ajuta la controlul înregistrării întrunirii, dar nu include o funcție de înregistrare integrată.

- **Înregistrare OBS** – Dacă controalele de înregistrare OBS sunt activate, folosește fereastra pop-up OBS pentru a porni și opri înregistrarea OBS
- **Aplicație externă de înregistrare** – Configurează scurtături de tastatură pentru o aplicație separată de înregistrare, apoi folosește fereastra pop-up pentru înregistrările întrunirii pentru a trimite acele scurtături
- **Dosar de înregistrare** – Configurează un dosar de înregistrare pentru a afișa un buton rapid care deschide dosarul în care sunt salvate înregistrările

## Funcții avansate {#user-guide-advanced-features}

### Mai multe congregații {#user-guide-multiple-congregations}

Gestionează mai multe congregații sau grupuri:

1. **Creează profiluri** – Configurează profiluri separate pentru diferite congregații
2. **Comută profilurile** – Folosește selectorul de congregație pentru a comuta între profiluri
3. **Setări separate** – Fiecare profil are propriile setări și media
4. **Resurse partajate** – Fișierele media sunt partajate între profiluri ori de câte ori este posibil

### Scurtături de tastatură {#keyboard-shortcuts-guide}

Configurează scurtături de tastatură personalizate pentru o utilizare eficientă:

1. **Activează scurtăturile** – Pornește scurtăturile de tastatură din setări
2. **Configurează scurtăturile** – Setează scurtături pentru acțiunile frecvente
3. **Exersează** – Învață-ți scurtăturile pentru o utilizare mai rapidă
4. **Personalizează** – Ajustează scurtăturile în funcție de preferințele tale

## Remedierea problemelor {#troubleshooting-guide}

### Probleme frecvente {#common-issues}

#### Media nu se descarcă {#user-guide-media-not-downloading}

- Verifică setările programului întrunirilor
- Verifică conexiunea la internet
- Verifică dacă media este disponibilă în limba selectată

#### Integrarea OBS nu funcționează {#user-guide-obs-not-working}

- Verifică dacă pluginul OBS WebSocket este instalat
- Verifică setările portului și ale parolei
- Asigură-te că OBS rulează

#### Probleme audio în Zoom/OBS {#audio-issues}

- **Fără sunet în Zoom**: Activează Original Audio în setările Zoom și înainte de fiecare întrunire
- **Calitate slabă a sunetului**: Verifică cele trei casete de bifat pentru Original Audio (primele două activate, a treia dezactivată)
- **Sunetul nu funcționează după repornire**: Original Audio trebuie reactivat pentru fiecare nouă sesiune Zoom
- **Soluție alternativă**: Folosește opțiunea „Share Computer Sound” din partajarea ecranului Zoom

#### Probleme de performanță {#user-guide-performance-issues}

- Salvează în cache videoclipurile din cartea de cântări
- Reduce rezoluția maximă
- Șterge fișierele vechi din cache
- Verifică spațiul disponibil pe disc
- Dacă aplicația are probleme grafice sau se blochează, alege alt mod la [**Accelerare grafică**](/settings-guide#disable-hardware-acceleration) și repornește M³

#### Probleme de limbă {#user-guide-language-issues}

- Verifică setarea limbii pentru media
- Asigură-te că limba este disponibilă pe JW.org
- Încearcă o limbă secundară pentru conținutul media
- Verifică setarea limbii interfeței

#### PIN uitat pentru setări {#user-guide-forgotten-settings-pin}

Doar cineva autorizat să modifice setările M³ ar trebui să facă acest lucru. După trei încercări greșite, M³ oferă **Ai uitat PIN-ul?** oriunde cere PIN-ul. Pentru a elimina PIN-ul:

1. Selectează **Ai uitat PIN-ul?** și lasă fereastra care se deschide în M³. Aceasta arată un dosar de pe acest computer.
2. În managerul de fișiere al computerului tău, mergi la acel dosar.
3. Deschide fișierul text numit `M3 settings PIN reset code.txt`, pe care M³ tocmai l-a creat acolo.
4. Introdu codul din șase cifre din acel fișier în M³, apoi confirmă.

Apoi M³ elimină PIN-ul și șterge fișierul. Pentru a proteja din nou setările, setează un PIN nou în **Setări** > **Avansat**.

### Obținerea ajutorului {#getting-help}

Dacă întâmpini probleme:

1. **Consultă documentația** – Răsfoiește acest ghid și alte documentații disponibile
2. **Caută problemele** – Caută probleme similare pe GitHub
3. **Raportează problemele** – Creează o problemă nouă cu informații detaliate

## Bune practici {#best-practices}

### Înainte de întruniri {#before-meetings}

1. **Verifică descărcările** – Asigură-te că toată media este descărcată
2. **Testează echipamentul** – Verifică dacă ecranele și sunetul funcționează
3. **Pregătește media** – Verifică și organizează media pentru întrunire; asigură-te că nu lipsesc fișiere media
4. **Configurează sunetul** – Pentru întrunirile hibride, activează Original Audio în Zoom sau configurează „Share Computer Sound”

### În timpul întrunirilor {#during-meetings}

1. **Rămâi concentrat** – Folosește interfața curată și fără distrageri
2. **Folosește scurtăturile** – Stăpânește scurtăturile de tastatură pentru o funcționare fluidă
3. **Monitorizează sunetul** – Urmărește nivelurile de volum, dacă aceasta face parte din responsabilitățile tale
4. **Fii pregătit** – Ai pregătit următorul element media
5. **Verifică sunetul** – Pentru întrunirile hibride, asigură-te că participanții Zoom pot auzi media

### După întruniri {#after-meetings}

1. **Pornește muzica de fundal** – Începe redarea muzicii de fundal
2. **Planifică din timp** – Pregătește-te pentru următoarea întrunire asigurându-te că totul este la locul său
3. **Fă curățenie** – Închide playerul media când ești gata să pleci

### Întreținere obișnuită {#regular-maintenance}

1. **Actualizează M³** – Menține aplicația actualizată
2. **Golește cache-ul** – Șterge periodic fișierele vechi din cache
3. **Verifică setările** – Examinează și actualizează setările după cum este necesar
