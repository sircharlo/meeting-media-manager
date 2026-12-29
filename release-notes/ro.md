<!-- markdownlint-disable no-duplicate-heading -->

# Noutăți

Pentru lista completă a modificărilor dintre versiuni, vezi fișierul nostru CHANGELOG.md pe GitHub.

## VERSIUNE VIITOARE

### ✨ Funcții noi

- ✨ **Managerul întrunirilor Zoom**: deschide întrunirea, partajează conținut media, pornește sau oprește microfonul și camera, dezactivează microfoanele tuturor și răspunde la mâinile ridicate din Zoom și pe macOS, indiferent de limba în care este Zoom, cu ajutorul asistentului de configurare. Aranjamentul ferestrelor rămâne disponibil doar pe Windows. _(beta)_
- ✨ **Cronometrul întrunirii**: părțile întrunirii din timpul săptămânii sunt luate din caietul pentru întrunire al săptămânii, cu titlurile, numărul și duratele lor, în loc să se întrebe câte părți are fiecare secțiune. Duratele și numărul părților modificate manual se păstrează.
- ✨ **Lista elementelor media**: elementele media ale întrunirii din timpul săptămânii sunt grupate sub titlul și durata părții din caiet căreia îi corespund. Fiecare parte, inclusiv Studiul Bibliei în congregație, are culoarea secțiunii ei, iar elementele folosite în mai multe părți apar la fiecare dintre ele.
- ✨ **Lista elementelor media**: imaginile de la Studiul Turnului de veghe sunt grupate sub paragrafele cărora le corespund, la fel ca părțile întrunirii din timpul săptămânii. Imaginile care nu corespund niciunui paragraf, cum ar fi cele dintr-un chenar, apar sub **Chenare și alte elemente media**.
- ✨ **Lista elementelor media**: Studiul Turnului de veghe are culoarea articolului săptămânii, ca în revistă.
- ✨ **Părți de pe Zoom**: o parte prezentată de pe Zoom se afișează pe televizor cu un singur buton aflat lângă titlul ei în lista elementelor media, **Afișează Zoom pe televizor**, iar același buton readuce ecranul media. Acesta înlocuiește pașii **Ascunde ecranul media** și **Afișează ecranul media**. După ce Zoom este configurat în M³, fiecare parte are butonul, chiar și fără elemente media, iar la discursul public și la Studiul Turnului de veghe el se află lângă titlul secțiunii.
- ✨ **Părți de pe Zoom**: cât timp televizorul afișează Zoom, o bară portocalie din partea de jos a ferestrei arată partea și de cât timp este afișată, cu un buton care readuce ecranul media.

## v26.12.5

### ✨ Funcții noi

- ✨ **OBS Studio și Zoom**: o nouă setare, **Partajează imaginile prin OBS Studio și videoclipurile prin Zoom**, permite celor două integrări să lucreze împreună când ambele sunt configurate: imaginile sunt afișate în Zoom prin scena pentru imagini sau scena media a OBS Studio, în timp ce videoclipurile și restul conținutului media sunt partajate direct în Zoom, iar OBS Studio rămâne pe scena sa de cameră. Este dezactivată în mod implicit, la OBS Studio în Setări.
- ✨ **Vizualizare de la distanță**: o nouă setare, **Afișează întotdeauna mâinile ridicate ca listă**, păstrează tot timpul participanții Zoom care au mâna ridicată în lista numerotată de lângă cronometru, în locul mâinii galbene mari și al rândului cu nume, chiar și fără Aranjamentul focalizat sau o imagine ori un videoclip. Este dezactivată în mod implicit, la Vizualizare de la distanță în Setări.
- ✨ **Varianta regională a limbii**: folosește versiunea regională a unui videoclip când site-ul oficial o are, cum ar fi franceza canadiană pentru o congregație francofonă din Canada. M³ o folosește când este la fel de lungă ca versiunea obișnuită, deoarece atunci este același film cu propria coloană sonoră. Dacă durata diferă, este un alt film: M³ păstrează versiunea obișnuită și marchează videoclipul în lista elementelor media. Acest buton deschide o comparație una lângă alta a ambelor versiuni, cu imagini preluate din ambele în aceleași momente, pentru a alege versiunea de utilizat. Noua setare **Varianta regională a limbii**, de la limba conținutului media, alege varianta în funcție de fusul orar și setările regionale ale computerului, fără a-i căuta locația. Este activată pentru profilurile noi. Profilurile existente o păstrează dezactivată, iar M³ o sugerează când regiunea lor are o variantă. Fereastra de adăugare a videoclipurilor marchează de asemenea videoclipurile disponibile în varianta regională.
- ✨ **Cronometrul întrunirii**: o nouă setare, **Scurtează studiul care începe cu întârziere**, numără invers timpul Studiului Bibliei în congregație și al Studiului Turnului de veghe până la ora programată pentru încheierea lor, astfel încât un studiu care începe cu întârziere să fie scurtat, iar întrunirea să se poată încheia totuși la timp. Un studiu nu primește niciodată mai mult decât timpul planificat. Este dezactivată în mod implicit, la Cronometrul întrunirii în Setări.
- ✨ **Pașii pentru părțile de pe Zoom**: adaugă în lista elementelor media un pas **Ascunde ecranul media** și un pas **Afișează ecranul media** pentru fiecare parte prezentată de pe Zoom. Fă clic pe primul când începe partea, ca televizorul să afișeze Zoom, și pe al doilea după ce partea s-a încheiat. Când M³ întreabă înainte de o întrunire dacă cineva va fi pe Zoom, răspunsul **Da** duce la alegerea părților, cu selecții rapide pentru părțile obișnuite și pentru toate părțile elevilor și cu loc pentru părți personalizate. Pentru o parte a întrunirii din timpul săptămânii a cărei secțiune are și alte părți, M³ întreabă ce elemente media îi aparțin și îi pune pașii în jurul lor. Pașii discursului public sunt puși după cântarea de deschidere, în jurul elementelor media ale discursului. Pașii pot fi trași oriunde, dar pasul **Afișează ecranul media** al unei părți rămâne întotdeauna după pasul ei **Ascunde ecranul media**, iar fiecare pas arată ce aduce pe televizor un clic pe el: pe cel care prezintă partea în Zoom sau ecranul media. Părțile sunt numerotate ca în caietul pentru întrunire. Schimbă părțile în orice zi din **Adaugă conținut media** › **Pașii pentru părțile de pe Zoom** sau reia toată configurarea pentru întrunirea de azi din **Adaugă conținut media** › **Configurează Zoom pentru participanții de la distanță**.
- ✨ **Pachete de depanare**: când ceva nu funcționează, trimite-le dezvoltatorilor M³ un pachet de depanare din fereastra Despre: informații despre sistemul tău, jurnalul M³ din ultimele 5 sesiuni, setările și ce făcea M³. Alege care dintre acestea să fie trimise și vezi mai întâi exact ce conține fiecare. M³ omite ce te-ar putea identifica pe tine sau congregația ta, cum ar fi numele, notele, parolele și numele dosarelor și fișierelor tale, iar pachetul poate fi văzut doar de dezvoltatori. Pachetul primește un cod scurt: **Raportează problema pe GitHub** deschide formularul de raportare a erorilor cu acest cod, versiunea M³ și sistemul tău de operare deja completate. **Raportează o problemă**, tot în fereastra Despre, îți sugerează să trimiți mai întâi un pachet, o dată pe sesiune.

## v26.12.3

### ✨ Funcții noi

- ✨ **Ora corectă**: dacă ceasul computerului este cu 30 de secunde până la 15 minute în urmă sau înainte, M³ folosește acum ora corectă, pe care o verifică singur online, și te anunță despre asta. Numărătoarea inversă până la întrunire, cronometrul întrunirii, muzica de fundal, automatizările Zoom și vizualizarea de la distanță o urmează toate. Ceasul propriu al computerului nu este modificat. Dacă diferența este mai mare, data, ora sau fusul orar nu este setat corect: atunci M³ te anunță despre asta și folosește ceasul computerului, ca înainte. Pentru a folosi întotdeauna ceasul computerului, dezactivează **Corectează ora când ceasul acestui computer este greșit** în **Preferințe globale**.
- ✨ **Limbi**: M³ este acum disponibil în japoneză, română și swahili.

## v26.12.1

### ✨ Funcții noi

- ✨ **Note media**: o nouă setare, **Note pe elementele media**, îți permite să adaugi o notă scurtă oricărui element media din meniul său, cum ar fi cuvântul sau expresia pe care vorbitorul o va folosi drept semnal pentru a arăta o imagine sau un videoclip în timpul discursului public. Nota apare sub numele elementului, cu un text mai mic, italic, împreună cu nota completă când treci cu cursorul peste ea, iar căutarea din lista elementelor media o găsește și ea. Este doar pentru tine, în M³: nu este afișată niciodată pe ecranul media sau în vizualizarea de la distanță, nu este folosită niciodată pentru numele fișierelor exportate și nu este inclusă niciodată în rapoartele de erori, iar elementul își păstrează propriul nume. Notele rămân atașate elementelor atunci când acestea sunt mutate, sortate sau preluate din nou, iar dezactivarea setării doar le ascunde. Este dezactivată în mod implicit, la Interfață și scurtături în Setări.
- ✨ **Zoom și deplasare**: două noi setări ajută la mutarea unei imagini mărite exact lateral sau în sus și în jos, ceea ce este ușor de ratat când tragi miniatura ei, mai ales după ce este mărită foarte mult. **Afișează săgeți pe imaginile mărite** readuce săgețile din partea de sus a miniaturii unei imagini mărite, pe lângă tragere: fă clic pe una pentru a o muta puțin sau ține-o apăsată pentru a o muta în continuare, cu mouse-ul sau cu degetul. Cu **Ține apăsat Shift pentru a muta imaginile mărite în linie dreaptă**, ținerea apăsată a tastei Shift în timp ce tragi miniatura mută imaginea doar în direcția în care o tragi cel mai mult. Shift + clic selectează în continuare un interval de elemente media, iar Shift + rotița mouse-ului mărește în continuare. Ambele sunt dezactivate în mod implicit, la Interfață și scurtături în Setări.
- ✨ **Anularea în lista elementelor media**: o nouă setare, **Anulează modificările listei elementelor media**, face ușor de anulat ascunderea, ștergerea și mutarea elementelor media, de exemplu după un clic greșit în timpul unei întruniri. După fiecare dintre aceste modificări, M³ afișează un buton **Anulează** timp de câteva secunde, iar Ctrl+Z (Cmd+Z pe Mac) anulează modificările recente una câte una, până la ultimele 20, până când este afișată altă zi sau alt profil. Mutarea include o nouă ordonare, prin tragere sau cu **Mută în sus**/**Mută în jos**, **Mută în secțiune** și **Resetează ordinea**. În câmpurile de text, Ctrl+Z anulează în continuare tastarea. Este dezactivată în mod implicit, la Interfață și scurtături în Setări.
- ✨ **Pregătește conținutul media**: un element media poate fi acum pregătit în fereastra principală a M³ înainte ca cineva să îl vadă. **Pregătește**, din meniul fiecărui videoclip, fișier audio și imagine, și durata de pe miniatura unui videoclip sau fișier audio îl deschid într-o vizualizare proprie, marcată ca nefiind live cu un cadru verde întrerupt, unde nimic nu ajunge pe ecranul media. Înlocuiește fereastra de setare a orelor de început și de sfârșit personalizate. Un videoclip se redă acolo fără sunet, cu o bară de timp și butoane (sau tastele ← și →) pentru a merge înapoi sau înainte câte un cadru. Începutul și sfârșitul său se stabilesc trăgând mânerele unei bare verzi (imaginea le urmează), cu **Începe aici** și **Sfârșește aici**, sau tastând ore exacte, iar vizualizarea arată cât timp se redă pe ecran. O imagine poate fi mărită și mutată acolo, mai mare decât pe miniatura ei, care o urmează, cu săgețile de deplasare și tragerea cu Shift ale noilor setări de zoom și deplasare, când acestea sunt activate. Modificările se aplică imediat, iar **Anulează modificările** readuce ce avea elementul când s-a deschis vizualizarea. **Afișează pe ecran** afișează apoi elementul, la fel ca butonul său de redare.

## v26.12.0

### ✨ Funcții noi

- ✨ **Vizualizare de la distanță**: telecomanda cronometrului este acum vizualizarea de la distanță, cu o secțiune proprie în Setări. Pe lângă cronometru, poate afișa numărătoarea inversă până la întrunire (din programul întrunirii), numele participanților Zoom care au ridicat mâna și, în beta, imaginile și videoclipurile pe care le afișează fereastra media (dispozitivul le redă singur, fără sunet și în pas cu M³, cu timpul rămas al videoclipurilor), fiecare cu propriul său comutator. Menține ecranul dispozitivului pornit, dacă nu cumva **Menține ecranul pornit** este dezactivat în M³, și este negru, indiferent de culorile pe care le folosește fereastra cronometrului. O tabletă sau un telefon trebuie acum să fie asociate înainte de a putea vedea ceva: scanează codul QR pe care îl afișează M³ sau deschide adresa și introdu codul din 6 cifre, care se schimbă în fiecare minut și funcționează doar cât timp îl afișează M³. Dispozitivele asociate sunt reținute, pot fi redenumite sau uitate, iar un nou buton pentru vizualizarea de la distanță în insula de acțiuni arată dacă unul este conectat și deschide fereastra sa pop-up, cu codul QR, codul și dispozitivele asociate. În zilele de întrunire, M³ deschide singur fereastra pop-up după pașii Zoom și verificarea cântărilor, până când se conectează un dispozitiv asociat. Profilurile care foloseau telecomanda cronometrului o păstrează activă, pe același port; tableta lor se asociază o singură dată.

## v26.11.6

### ✨ Funcții noi

- ✨ **Zoom pe televizor**: înainte de fiecare întrunire, M³ întreabă acum dacă vreuna dintre părțile zilei va fi prezentată de cineva de pe Zoom (la întrunirea de la sfârșitul săptămânii, dacă vorbitorul va fi pe Zoom). Dacă da, te ajută să pregătești fereastra Zoom pe televizor, astfel încât toți cei din sală să îl poată vedea când le vine rândul la parte: ascunde pentru un moment ecranul media ca să poți verifica dacă fereastra Zoom este pe televizor și umple tot ecranul, spune cum să o faci pe tot ecranul dacă nu, arată din nou ecranul media deasupra ferestrei Zoom, indică butoanele care îl ascund și îl arată când trebuie afișată fereastra Zoom, apoi te anunță când totul este gata. Cu Managerul întrunirilor Zoom activat, M³ mută de asemenea a doua fereastră Zoom pe televizor și o face singur pe tot ecranul. Pentru a opri întrebarea, alege **Nu mă mai întreba**, sau dezactivează **Ajută la configurarea Zoom pentru participanții de la distanță** din Setări, la secțiunea Întrunirile congregației.
- ✨ **Verificarea cântărilor înainte de întrunire**: în ziua unei întruniri, M³ verifică acum cântările zilei odată ce conținutul media a sosit și din nou ori de câte ori se schimbă, până la începerea întrunirii. Dacă o cântare apare de mai multe ori în întrunire, dacă întrunirea de la sfârșitul săptămânii nu are încă o cântare pentru discursul public sau dacă, în timpul vizitei supraveghetorului de circumscripție, cântarea de după discursul său nu a fost încă adăugată, spune acest lucru pe un ecran peste întreaga fereastră. De acolo, **Arată-mi** duce la cântare, **Este intenționat** și **Nu este niciun discurs public în această săptămână** opresc întrebările pentru acea zi, iar **Adaugă cântarea** deschide selectorul de cântări pentru acea parte a întrunirii. Ecranul rămâne până când răspunzi, chiar dacă începe întrunirea. După **Mai târziu**, întreabă încă o dată, cu 5 minute înainte de întrunire, dacă ceva încă nu este remediat. Adăugarea unei cântări care este deja în întrunire întreabă acum mai întâi, iar avertismentul despre cântările care apar de mai multe ori apare acum și pentru întrunirea din timpul săptămânii.
- ✨ **Cronometrul sfaturilor**: o nouă setare, **Cronometrează sfaturile separat**, cronometrează minutul de sfaturi de după citirea Bibliei și de după fiecare parte de la Să fim mai eficienți în predicare ca pe o parte separată, listată sub partea pe care o urmează. **Partea următoare** trece de la partea elevului la sfaturi, apoi la partea următoare, astfel încât președintele întrunirii să poată vedea cât mai rămâne din minut, în timp ce timpul propriu al elevului este în continuare înregistrat pentru raportul de cronometrare, unde sfaturile primesc un rând propriu. Programul întrunirii, orele de începere planificate și indicatorul de avans sau întârziere rămân aceleași. Este dezactivată în mod implicit, la Cronometrul întrunirii în Setări.

## v26.11.5

### ✨ Funcții noi

- ✨ **Vizita supraveghetorului de circumscripție și săptămâna Comemorării**: în timpul vizitei supraveghetorului de circumscripție și în săptămâna Comemorării, o etichetă de lângă data din partea de sus a ferestrei anunță acest lucru. Treci cu cursorul peste ea pentru a vedea ce este diferit în ziua selectată, cum ar fi mutarea întrunirii din timpul săptămânii la marți, conținutul media pe care M³ îl ascunde atunci sau întrunirea pe care o înlocuiește Comemorarea. În ziua obișnuită a întrunirii din timpul săptămânii a vizitei sau în ziua întrunirii pe care o înlocuiește Comemorarea, pagina goală explică acum de ce nu există o întrunire, cu un buton care duce la marți sau la Comemorare. În calendar, zilele de întrunire din acea săptămână preiau culoarea săptămânii, iar săptămâna este numită sub datele ei.
- ✨ **Linux pe ARM**: M³ este disponibil acum și pentru computerele Linux cu un procesor ARM pe 64 de biți (arm64), cum ar fi un Raspberry Pi 4 sau 5 cu sistemul său pe 64 de biți ori un laptop cu procesor Snapdragon care rulează Linux: ca AppImage, care se actualizează singur precum cel pentru x86_64, și în Snap Store. Este nou, așa că te rugăm să raportezi orice nu funcționează pe al tău.

## v26.11.4

### ✨ Funcții noi

- ✨ **Mutarea într-o altă secțiune**: meniul unui element media are acum un submeniu **Mută** cu Mută în sus, Mută în jos și celelalte secțiuni ale zilei, pentru a trimite elementul într-o altă secțiune cu un singur clic, în loc să îl tragi acolo. Cu mai multe elemente selectate, **Mută în secțiune** le adună pe toate la sfârșitul secțiunii alese; o secțiune în care sunt deja toate nu este oferită.

## v26.11.3

### ✨ Funcții noi

- ✨ **Conținut media pe care computerul tău nu îl poate reda**: unele videoclipuri se redau fără imagine sau fără sunet pe unele computere: un videoclip HEVC pe o placă grafică ce nu îl poate decoda, un videoclip AVI sau MPEG-4 vechi sau un film cu sunet AC-3 ori DTS. M³ te anunță acum imediat ce găsește unul, pe elementul media și într-o notificare, iar panoul de dinaintea întrunirii îți reamintește, astfel încât să îl poți remedia cu mult înainte de a avea nevoie de el. De asemenea, nu mai sugerează dezactivarea accelerării hardware pentru un astfel de videoclip, ceea ce nu ar face decât să înrăutățească situația. Conversia creează o copie care se redă pe orice computer, folosind placa ta grafică atunci când poate, pentru ca M³ și întrunirea ta să rămână fluide. Progresul ei este afișat pe elementul media și în fereastra pop-up de sincronizare a conținutului media, unde o poți și anula. Un fișier importat de tine este înlocuit cu copia sa convertită; un fișier din dosarul tău partajat rămâne așa cum este, iar M³ redă o copie convertită păstrată pe acest computer.

## v26.11.2

### ✨ Funcții noi

- ✨ **PIN pentru setări**: setările unui profil pot fi acum protejate cu un PIN, astfel încât nimic să nu fie modificat din greșeală. Setează unul în Setări > Avansat. Este necesar și pentru a șterge profilul. Dacă este uitat, cineva autorizat să modifice setările îl poate elimina urmând pașii din Ghidul utilizatorului.

## v26.11.0

### ✨ Funcții noi

- ✨ **Telecomanda cronometrului**: pagina cronometrului pentru tableta de la pupitru are un aspect de focalizare opțional, activat din Setări. Afișează timpul într-un inel mare de progres care devine galben în ultimul minut, apoi roșu, cu durata depășirii (+02:18), și listează alături participanții Zoom cu mâna ridicată, în ordinea în care au ridicat mâna: primii patru după nume, cu numărul celorlalți. Fiecare mână nouă clipește „Mână ridicată” timp de trei secunde, iar lista se actualizează pe măsură ce mâinile se ridică și se coboară. Afișajul actual rămâne cel implicit.
- ✨ **Managerul întrunirilor Zoom (beta, Windows)**: mâinile ridicate pot fi acum raportate fără niciun control asupra participanților. Cu opțiunea „Doar anunță-mă despre mâinile ridicate” activată (la ajutorul pentru mâinile ridicate din Setări), M³ observă în continuare cine își ridică mâna, în notificarea sa și pe ecranul cronometrului pentru președintele întrunirii, dar nu afișează butoane pentru a activa microfonul unui participant sau pentru a-i coborî mâna: acestea rămân în sarcina operatorului audio-video din Zoom. Util unde Zoom nu afișează comenzile pentru participanți de care are nevoie M³ sau unde operatorul preferă să păstreze controlul.

## v26.10.2

### ✨ Funcții noi

- ✨ **Sugestii de funcții**: din când în când, M³ sugerează o funcție pe care un profil nu o folosește încă, într-o fereastră scurtă „Știai că?”, care explică ce face aceasta. Afișează cel mult o sugestie de fiecare dată când este deschis un profil, niciodată cu 15 minute înainte de o întrunire și până la sfârșitul acesteia, și reține fiecare răspuns: „Amintește-mi mai târziu” mută o sugestie la sfârșitul listei, „Nu, mulțumesc” o ascunde definitiv, iar „Nu mai sugera funcții” le dezactivează pe toate pentru profil. Un „Nu” din asistentul de configurare contează și el, iar răspunsurile pot fi resetate din Setări, la secțiunea Avansat.
- ✨ **Managerul întrunirilor Zoom (beta, Windows)**: M³ își poate aranja acum propria fereastră și fereastra de întrunire Zoom pe ecranele tale. Doi pași noi în asistentul de configurare Zoom întreabă unde ar trebui să meargă întrunirea Zoom. Pe o hartă a ecranelor tale, alegi ecranul Zoom (niciodată cel pe care fereastra media îl umple) și dacă Zoom îl are doar pentru el sau îl împarte cu M³. Apoi, pe un desen al acelui ecran la forma lui reală, tragi un separator pentru a-l împărți între cele două ferestre; acesta se aliniază la proporțiile obișnuite. Imediat ce întrunirea se deschide, M³ deschide lista participanților Zoom dacă i-ai cerut acest lucru, apoi așează ambele ferestre la loc și, de atunci, menține Zoom acolo: când Zoom își mută sau își redimensionează singur fereastra (după partajarea ecranului sau când lista participanților se deschide ori se închide), M³ o pune la loc, în timp ce o fereastră pe care o muți singur rămâne unde ai pus-o până la următoarea întrunire. De fiecare dată când M³ mută Zoom singur, o notificare anunță acest lucru și îți permite să oprești imediat, până la repornirea M³ sau definitiv. În timp ce Zoom partajează fereastra media, ceea ce ascunde fereastra de întrunire Zoom, M³ deschide lista participanților Zoom în locul ei, astfel încât să vezi în continuare cine ridică mâna pentru a comenta. Cu „Meeting window view” din Zoom setat la „Dual window” („Use dual monitors” în versiunile mai vechi ale Zoom), a doua fereastră Zoom trece pe tot ecranul în spatele ferestrei media, astfel încât ascunderea ferestrei media o arată pe aceasta. M³ poate, de asemenea, să fixeze cele două ferestre una lângă alta folosind funcția de fixare din Windows, astfel încât tragerea marginii dintre ele să le redimensioneze pe ambele. Un buton „Aranjează ferestrele” din fereastra pop-up Zoom pune totul la loc oricând, iar aspectul poate fi modificat ulterior din Setări, la secțiunea Managerul întrunirilor Zoom. Se păstrează pe fiecare computer, deoarece depinde de ecranele acestuia.

## v26.10.1

### ✨ Funcții noi

- ✨ **Managerul întrunirilor Zoom (beta, Windows)**: o nouă integrare care gestionează Zoom în locul tău în jurul fiecărei întruniri. Poate lansa întrunirea Zoom a congregației tale când muzica de fundal pornește înainte de întrunire. Când muzica se oprește chiar înainte de începerea întrunirii, se alătură sunetului computerului, activează microfonul, pornește videoclipul gazdei și îi dezactivează microfonul tuturor, fără a le permite să îl reactiveze. Când muzica se redă înainte sau după o întrunire, face invers: renunță la sunetul computerului, oprește videoclipul gazdei și le permite tuturor să își reactiveze microfonul (cerându-le să facă acest lucru). Poate partaja automat și fereastra media în Zoom în timp ce este afișat conținut media, asigurându-se că fereastra media este cea partajată și niciodată altceva de pe ecranul tău. Un nou buton Zoom în insula de acțiuni arată dacă a fost găsită o fereastră de întrunire Zoom și îți permite să parcurgi manual acești pași. Un asistent de configurare, oferit când activezi opțiunea (asistentul inițial de configurare îl oferă acum pe Windows în locul partajării ecranului prin scurtătură de tastatură) și disponibil oricând din butonul Zoom sau din Setări, verifică Zoom-ul, învață numele butoanelor de microfon și cameră în limba ta și încearcă fiecare pas împreună cu tine. La pornirea M³, acesta verifică și dacă tot ce automatizează în Zoom funcționează, deschizând întrunirea dacă este necesar în zilele de întrunire, cu o oră și un sfert înainte de începerea ei (doar se uită, fără a apăsa nimic, dacă alții sunt deja în întrunire); dacă ceva nu funcționează, te anunță și își suspendă automatizările Zoom până la repornirea sa sau până la trecerea cu succes a unei noi verificări, astfel încât nimic să nu meargă greșit în timpul întrunirii. Această verificare este activată în mod implicit și poate fi dezactivată din Setări. Pe măsură ce fiecare dintre acești pași reușește, mementourile corespunzătoare din listele de verificare de dinaintea și de după întrunire ale acțiunilor rapide ale întrunirii sunt bifate pentru tine, marcate ca efectuate automat în Zoom. Deoarece nu poate fi folosit împreună cu partajarea ecranului prin scurtătură de tastatură, Setările spun acest lucru sub oricare dintre cele două care nu este disponibil, numind opțiunea care trebuie dezactivată. Funcționează indiferent de limba în care este Zoom și nu necesită nimic instalat în afara Zoom-ului propriu-zis.

- ✨ **Cronometrul întrunirii**: părțile personalizate pot fi adăugate acum și în zilele de întrunire, pentru actualizări ale Corpului de Guvernare, programe speciale și orice altceva care nu face parte din programul obișnuit. Fiecare este cronometrată ca orice altă parte, iar numele și durata ei pot fi modificate din fereastra pop-up a cronometrului sau din lista părților.

- ✨ **Cronometrul întrunirii**: acces mai rapid la cronometru. Trecerea cu cursorul peste butonul cronometrului din insula de acțiuni arată acum partea cronometrată împreună cu butoanele Start, Pauză, Oprire și Partea următoare, fără a deschide fereastra pop-up (o setare, activată în mod implicit). O nouă setare păstrează, de asemenea, întreaga listă a părților și comenzile cronometrului într-un panou fixat pe partea dreaptă a ferestrei principale, mereu vizibil.

- ✨ **Cronometrul întrunirii**: o nouă afișare de numărătoare inversă „Ceas analogic cu arc de timp” arată timpul rămas pentru o parte ca o porțiune pe cadranul unui ceas analogic, de la minutar până la sfârșitul planificat, astfel încât o privire să arate atât ora curentă, cât și timpul rămas. Depășirea timpului este afișată ca o porțiune roșie. Funcționează și pentru numărătoarea inversă dinaintea întrunirii și în modul de numărare crescătoare.

- ✨ **Cronometrul întrunirii**: numărătoarea inversă dinaintea întrunirii este acum etichetată „Întrunirea începe în”, iar ecranul cronometrului arată numele părții cronometrate, astfel încât „4:59” să nu mai poată fi confundat cu ora din zi.

- ✨ **Cronometrul întrunirii**: duratele înregistrate pentru fiecare zi pot fi șterse dintr-o singură mișcare, după o confirmare, din fereastra pop-up a cronometrului sau din panoul fixat.

- ✨ **Managerul întrunirilor Zoom (beta, Windows)**: un nou ajutor pentru mâinile ridicate. În timpul unei întruniri, M³ urmărește lista participanților din Zoom pentru mâinile ridicate. Când cineva ridică mâna, o notificare în M³ îi permite operatorului să activeze microfonul acelui participant cu un singur clic și, după ce termină de vorbit, să îi dezactiveze din nou microfonul și să îi coboare mâna cu un alt clic; butonul Zoom din insula de acțiuni listează mâinile ridicate cu aceleași butoane. Fiecare acțiune merge la rândul propriu al participantului în Zoom, după numele său exact, iar M³ nu atinge pe nimeni când doi participanți au același nume. Dacă cronometrul întrunirii este activat, o mână mare cu numele participantului apare și pe ecranul cronometrului pentru președintele întrunirii și poate fi activată manual din ferestrele pop-up ale cronometrului sau Zoom. M³ învață cum marchează Zoom mâinile ridicate în limba ta cu un singur buton (îți ridică și îți coboară propria mână), oferit și în asistentul de configurare.

- ✨ **Cronometrul întrunirii**: o nouă telecomandă opțională pentru cronometru. Când este activată, M³ servește o copie doar pentru citire a ecranului cronometrului ca pagină web în rețeaua locală, astfel încât o tabletă sau un telefon de la pupitru să îi arate vorbitorului timpul rămas, fără ca acesta să fie pe ecranul congregației sau într-o partajare Zoom. Pagina urmărește cronometrul în timp real (părți, numărătoare inversă dinaintea întrunirii, ceas, culori de depășire, alertă de mână ridicată) și toate comenzile rămân în M³. Adresele de deschis sunt afișate în fereastra pop-up a cronometrului, cu un buton de copiere.

- ✨ **Asistentul de configurare**: asistentul de configurare întreabă acum dacă păstrezi fișiere pentru întruniri într-o aplicație de stocare în cloud precum Dropbox, OneDrive, iCloud Drive sau Google Drive. Dacă răspunzi da, te ajută să alegi un dosar partajat acolo și îți arată cum funcționează: M³ creează câte un dosar pentru fiecare întrunire viitoare, numit după data întrunirii, iar fișierele puse în el sunt adăugate automat acelei întruniri, pe fiecare computer care folosește dosarul.

## v26.9.0

### ✨ Funcții noi

- ✨ **Acțiuni rapide înainte și după întrunire**: un nou panou cu butoane mari ajută cu pregătirile dinaintea și imediat după fiecare întrunire: o numărătoare inversă live, pornirea sau oprirea muzicii de fundal cu o singură atingere, pornirea sau oprirea înregistrării și o listă de verificare pentru fiecare congregație, grupată pe categorii și editabilă din Setări. Panoul de dinaintea întrunirii se închide automat după ce întrunirea începe și lista de verificare este completă (sau după o scurtă perioadă de grație) și poate fi închis oricând manual.

## v26.8.0

### ✨ Funcții noi

- ✨ **Noul design al aplicației**: o reîmprospătare vizuală și de interacțiune la scară largă în dialoguri, lista și antetul conținutului media, Setări și asistentul de configurare. Asistentul de configurare este acum un flux cu o singură întrebare pe ecran și o bară de progres. Toate solicitările au fost înlocuite cu un dialog consecvent, cu identitate vizuală unitară, iar selectarea intervalului de pagini PDF (pentru importul publicațiilor și prin tragere și plasare) folosește acum un selector cu grilă de miniaturi în loc de o solicitare cu text liber. A fost adăugat un nou tur Ghid rapid după finalizarea asistentului de configurare. Include, de asemenea, stiluri reîmprospătate pentru carduri și antete, cu umbre adaptate modului întunecat și mai multe corecturi de contrast în modul întunecat (etichete de câmpuri focalizate, procente de progres ale descărcărilor).
- ✨ **Pagina Setări**: a fost reorganizată într-un aspect cu două panouri, cu o nouă secțiune globală Preferințe pentru comutatoarele de actualizare automată sau actualizare beta, mutate din dialogul Despre (care este acum doar informativ).
- ✨ **Butonul „Adaugă mai mult conținut media”**: a fost adăugată o setare pentru a alege exact ce secțiuni ale întrunirii afișează butonul de scurtătură „Adaugă mai mult conținut media”, împreună cu o setare pentru un mod compact (doar pictograme).
- ✨ **Lista elementelor media**: elementele afișează acum schelete de încărcare în timp ce sunt adăugate, în loc să apară goale, grupurile media afișează în insigna lor numărul de elemente ascunse (de exemplu, „9 elemente (2 ascunse)”), copiii dintr-un grup pot fi reordonați prin tragere și plasare, iar la lățimi foarte înguste ale ferestrei elementele se pliază în cipuri compacte cu sfaturi contextuale, în loc să aglomereze rândul.

## v26.7.7

### ✨ Funcții noi

- ✨ **Calitatea previzualizării conținutului media**: previzualizarea conținutului media redă acum cadrele video prin canvas, cu o reducere de rezoluție de înaltă calitate, reparând previzualizările zimțate sau încețoșate (în special la conținutul bogat în text, precum cântările). Previzualizarea se dezactivează automat și dacă trebuie să corecteze în mod repetat decalajul de redare la un singur videoclip, cu o modalitate de a o reactiva cu un singur clic.

## v26.7.6

### ✨ Funcții noi

- ✨ **Excluderea videoclipurilor pentru Studiul Bibliei în congregație**: a fost adăugată o setare pentru a exclude videoclipurile Studiului Bibliei în congregație din anumite publicații (implicit, cartea **Umblă cu curaj cu Dumnezeu**), cu un selector de publicații care poate fi căutat.
- ✨ **Numerele de pagină ale documentelor**: listele din Conținut media din publicații și de import JWPUB afișează acum numărul paginii (sau numerele de pagină, când sunt mai multe pagini) după titlul fiecărui document. Acest lucru te poate ajuta să găsești rapid conținutul media dorit atunci când știi numărul paginii pe care se află.

## v26.7.4

### ✨ Funcții noi

- ✨ **Recuperarea conținutului media lipsă**: elementele media al căror fișier local lipsește (de exemplu, șters de curățarea automată a cache-ului sau eliminat manual) afișează acum un buton de redare dezactivat, o legendă „lipsă” care numește fișierul căutat și o nouă acțiune „Localizează fișierul” pentru a reasocia elementul cu un fișier de pe disc.
- ✨ **Avertisment de compatibilitate**: a fost adăugat un banner care poate fi închis, pentru a avertiza utilizatorii cu combinații de sistem de operare și arhitectură care vor deveni curând neacceptate (macOS 12 Monterey și Windows pe 32 de biți) să facă actualizarea înainte ca actualizările viitoare ale aplicației să solicite un sistem mai nou.

## v26.7.0

### ✨ Funcții noi

- ✨ **Redarea audio asociată**: a fost adăugat suport pentru redarea sunetului dintr-un fișier împreună cu videoclipul din alt fișier. Acest lucru poate fi util pentru redarea prezentărilor video cu muzică de acompaniament.
- ✨ **Aspectul conținutului media vizionat**: a fost adăugată memorarea elementelor media vizionate și a ordinii secțiunilor în dosarele urmărite. Astfel, lista elementelor media este afișată la fel chiar și când dosarul urmărit este sincronizat între dispozitive.

## v26.6.1

### ✨ Funcții noi

- ✨ **Previzualizare media**: a fost adăugată o suprapunere de previzualizare live a conținutului media, care poate fi activată sau dezactivată din setări sau din fereastra pop-up de afișare.
- ✨ **Căutarea conținutului media**: a fost adăugată o casetă de căutare rapidă în lista elementelor media, care îți permite să găsești rapid conținutul media după titlu. Pentru a o folosi, este suficient să folosești scurtătura standard de tastatură pentru căutare (Ctrl+F sau Cmd+F).
- ✨ **Filtrarea setărilor**: a fost adăugată o casetă de filtrare în pagina Setări, care îți permite să găsești setări după cuvânt-cheie sau categorie. Pentru a o folosi, este suficient să faci clic pe butonul Căutare din colțul din dreapta sus al paginii Setări sau să folosești scurtătura standard de tastatură pentru căutare (Ctrl+F sau Cmd+F).
- ✨ **Avertisment pentru suprapunerea muzicii de fundal**: a fost adăugată o notificare de avertizare când conținutul media este pornit în timp ce este redată muzica de fundal. Utilizatorii pot alege să oprească muzica de fundal din notificare.

## v26.6.0

### ✨ Funcții noi

- ✨ **Cronometru**: au fost adăugate moduri de afișare analogică și starea raportului de timp.
- ✨ **Profiluri**: a fost adăugat importul și exportul setărilor profilurilor în setările avansate și în asistentul de configurare.
- ✨ **Fereastra media**: a fost adăugat suport pentru ascunderea automată a ferestrei media după redare, dacă inițial era ascunsă. Acest lucru este practic când un vorbitor de la distanță vrea să afișeze imagini, de exemplu.

## v26.5.0

### ✨ Funcții noi

- ✨ **Import PDF**: a fost adăugat un nou flux de import PDF în dialogul Conținut media din publicații, permițând importarea automată a versiunii PDF a unei publicații ca imagini individuale, când se dorește.

## v26.4.8

### ✨ Funcții noi

- ✨ **JW Stream**: a fost adăugat JW Stream în lista de site-uri web care pot fi oglindite.

## v26.4.0

### ✨ Funcții noi

- ✨ **Cronometrul întrunirii**: a fost adăugată o nouă funcție de cronometrare a întrunirii. Este opțional și poate fi activat în setările avansate, dacă se dorește. Cronometrul poate fi folosit pentru ca operatorul media să urmărească timpul petrecut pe părțile întrunirii sau pentru a afișa timpul petrecut pe partea curentă pe un ecran dedicat, vizibil doar de către vorbitor.

## v26.3.0

### ✨ Funcții noi

- ✨ **Conținut media pentru Comemorare**: descărcarea automată a conținutului media pentru Comemorare a ieșit din stadiul beta! Aplicația va descărca automat videoclipul de bun venit și imaginea pentru Comemorare, pentru a le afișa în timpul Comemorării, când sunt disponibile în limba configurată.
- ✨ **Viteza de redare**: a fost adăugat controlul vitezei de redare, cu indicator vizual și resetare manuală. Această funcție este vizibilă doar dacă este activată în setările avansate.
- ✨ **Cântări în pinyin**: a fost adăugat un comutator pentru înlocuirea cântărilor cu versiunea în pinyin, pentru întrunirile ținute în chineză.

## v26.2.0

### ✨ Funcții noi

- ✨ **Verificarea spațiului pe disc**: a fost adăugată funcționalitatea de monitorizare și notificare când spațiul pe disc este redus.

## v26.1.5

### ✨ Funcții noi

- ✨ **Conținut media pentru Comemorare**: descarcă automat bannerul și videoclipul introductiv pentru Comemorare, în limbile acceptate, când este selectată data Comemorării.

## v26.1.0

### ✨ Funcții noi

- ✨ **Sincronizarea automată a programului întrunirilor**: a fost adăugată posibilitatea de a sincroniza automat datele și orele întrunirilor cu site-ul oficial. Această funcție este activată în mod implicit și poate fi declanșată manual sau dezactivată în setările avansate.
- ✨ **Modificări viitoare ale programului**: aplicația include de acum modificările viitoare ale programului la crearea unei congregații cu ajutorul căutării pe site, dacă sunt disponibile.
- ✨ **Cache partajat pentru instalările pentru toți utilizatorii computerului**: instalările pentru toți utilizatorii computerului partajează acum implicit un dosar comun de date, optimizând stocarea și lățimea de bandă pentru mai mulți utilizatori de pe același computer.

## v25.12.2

### ✨ Funcții noi

- ✨ **Butoanele de zoom și deplasare**: a fost adăugată posibilitatea de a apăsa și menține apăsate butoanele de zoom și deplasare pentru ajustare continuă.

## v25.12.0

### ✨ Funcții noi

- ✨ **Meniul contextual pentru selecție multiplă**: a fost adăugat suport pentru acțiunile din meniul de clic dreapta atunci când sunt selectate mai multe elemente media.
- ✨ **Scurtături de tastatură**: au fost adăugate `Ctrl/Cmd+A` pentru a selecta tot conținutul media, `H` pentru a ascunde elementele media selectate și `Shift+Up/Down` pentru navigarea cu tastatura în selecție.
- ✨ **Setări pentru videoclipurile Studiului Turnului de veghe**: a fost adăugată o setare pentru a exclude videoclipurile suplimentare ale Studiului Turnului de veghe.
- ✨ **Secțiuni pliabile**: a fost adăugată posibilitatea de a plia secțiunile în zilele fără întruniri, pentru o vizualizare mai curată.
- ✨ **Site-ul JW Events**: a fost adăugată posibilitatea de a prezenta site-ul JW Events pe lângă site-ul oficial principal.
- ✨ **Personalizarea importului listelor de redare**: s-a permis personalizarea prefixului adăugat elementelor media la importarea listelor de redare JW.
- ✨ **Navigarea după oglindirea site-ului web**: a fost adăugat un comutator pentru a naviga automat la lista elementelor media după oprirea oglindirii site-ului web.
- ✨ **Comenzile de înregistrare OBS**: a fost adăugată posibilitatea de a controla înregistrările OBS.
- ✨ **Previzualizarea textului anului**: a fost adăugată posibilitatea de a previzualiza textul anului următor începând din decembrie, în fiecare an.
- ✨ **Notificări de actualizare**: au fost adăugate notificări de avertizare dacă rulează o versiune beta sau dacă actualizările sunt dezactivate, și a fost îmbunătățită afișarea progresului descărcării actualizărilor.
- ✨ **Setările de accelerare hardware**: a fost adăugată o opțiune pentru a dezactiva permanent accelerarea hardware, dacă este necesar.

## v25.11.0

### ✨ Funcții noi

- ✨ **Selectarea conținutului media din JWPUB**: a fost adăugată o modalitate de a selecta elemente media individuale din fișierele JWPUB.
- ✨ **Focalizarea automată a ferestrei media**: a fost adăugată o setare opțională pentru focalizarea automată a ferestrei media după partajarea ecranului în Zoom.
- ✨ **Suprapunerea cursorului pentru ecranul TV**: suprapunerea cursorului în fereastra site-ului web a fost îmbunătățită pentru o vizibilitate mai bună a cursorului mouse-ului pe ecranele TV.
- ✨ **Înregistrarea întrunirii**: a fost adăugată o nouă funcție de înregistrare a întrunirii, pentru controlarea unei aplicații externe de înregistrare.
- ✨ **Căutarea pe site**: a fost adăugată posibilitatea de a căuta conținut media sau publicații pe site folosind căutarea inteligentă.
- ✨ **Importul manual simplu al publicațiilor**: a fost adăugată funcționalitatea de a importa cu ușurință publicații de pe site-ul oficial, precum reviste, cărți, programe și invitații.
- ✨ **Îmbunătățiri pentru limbajul semnelor**: a fost adăugată o confirmare înainte de redarea fișierelor întregi pentru limbajele semnelor și suport pentru selectarea mai multor clipuri, de exemplu când trebuie citite mai multe paragrafe consecutiv.
- ✨ **Navigarea între clipuri**: a fost adăugată afișarea duratei la elementele din lista de clipuri și navigarea între clipuri a fost îmbunătățită.
- 🛠️ **Ecranul media**: s-a asigurat că ecranul media devine vizibil la pornirea redării, chiar dacă înainte era ascuns.

## v25.10.1

### ✨ Funcții noi

- ✨ **Asistentul de configurare – pasul Zoom**: a fost adăugat un pas de integrare Zoom în asistentul de configurare, pentru o configurare inițială mai simplă.
- ✨ **Îmbunătățiri ale selectorului de ecrane**: afișează o reprezentare vizuală exactă a tuturor ecranelor, precum și dimensiunea și poziția actuală a ferestrei principale, în fereastra pop-up de afișare. Acest lucru face mai ușoară alegerea ecranului corect pe care să fie afișată fereastra media.
- ✨ **Preferință pentru fereastra media**: aplicația va reține de acum ecranul preferat pe care să fie afișată fereastra media, dacă utilizatorul l-a specificat.

## v25.10.0

### ✨ Funcții noi

- ✨ **Începe redarea pe pauză**: a fost adăugată o nouă setare care permite pornirea redării în pauză, utilă pentru operatorii audio-video care vor să își pregătească configurația (de exemplu, pornirea partajării în Zoom) înainte ca conținutul media să înceapă să fie redat în fereastra media.
- ✨ **Notificări de actualizare**: utilizatorii vor fi notificați despre actualizări printr-un banner în aplicație, care le va permite și să instaleze actualizările imediat, în loc să aștepte următoarea repornire a aplicației.
- ✨ **Evenimente personalizate**: au fost adăugate cârlige de evenimente opționale care pot declanșa scurtături de tastatură atunci când sunt detectate anumite evenimente. Acest lucru poate fi util operatorilor audio-video pentru a executa automat acțiuni în afara aplicației. De exemplu, luminile inteligente ar putea fi pornite și oprite înainte și după redarea conținutului media în sălile unde se folosesc proiectoare; sau un script poate fi apelat după ce ultima cântare a unei întruniri a fost redată, pentru a automatiza diverse acțiuni într-o întrunire Zoom.

## v25.9.1

### ✨ Funcții noi

- ✨ **Fereastra media mereu deasupra și comportamentul la ecran complet**: comportamentul de afișare mereu deasupra a fost corectat și îmbunătățit pentru fereastra media, ajustându-se dinamic în funcție de starea ecranului complet.
- ✨ **Setarea formatului de afișare a datei**: a fost adăugată o setare pentru utilizator, care permite configurarea formatului de afișare a datei.
- ✨ **Tranziție de estompare între imagini**: au fost implementate tranziții de estompare pentru ecranul media, în locul tranziției mai bruște la negru folosite anterior.
- ✨ **Oprirea automată a muzicii**: comportamentul opririi automate a muzicii de fundal a fost optimizat astfel încât să fie același fie că muzica a fost pornită automat, fie că nu
- ✨ **Clic prin ferestrele inactive pe macOS**: a fost activată trecerea clicurilor mouse-ului prin fereastra principală pe macOS, ceea ce ar trebui să ușureze controlul aplicației chiar și când nu este activă.

## v25.9.0

### ✨ Funcții noi

- ✨ **Îmbunătățiri ale ferestrei pop-up de descărcare**: a fost adăugat un buton de reîmprospătare și gruparea descărcărilor după dată în fereastra pop-up de descărcare.
- ✨ **Memoria ordinii conținutului media vizionat**: a fost adăugată memorarea ordinii secțiunilor pentru elementele media vizionate.

## v25.8.3

### ✨ Funcții noi

- ✨ **Tranziții de estompare pentru fereastra media**: a fost adăugată o nouă setare avansată pentru ca fereastra media să apară și să dispară treptat, oferind tranziții vizuale mai fluide.
- ✨ **Controlul duratei imaginilor și urmărirea progresului**: a fost adăugat controlul duratei imaginilor și funcția de urmărire a progresului pentru secțiunile repetate.

## v25.8.1

### ✨ Funcții noi

- ✨ **Secțiuni media personalizate**: sistem complet pentru crearea, editarea și gestionarea secțiunilor media personalizate, cu personalizare de culori și reordonare prin tragere și plasare.
- ✨ **Separatoare media**: adaugă separatoare cu titlu în listele media pentru o organizare mai bună, cu opțiuni de poziționare sus sau jos.
- ✨ **Modul de repetare pe secțiuni**: permite redarea continuă în anumite secțiuni, pentru bucle media fluide.
- ✨ **Integrarea Zoom**: coordonare automată pentru pornirea și oprirea partajării ecranului în funcție de redarea conținutului media.

## v25.7.0

### ✨ Funcții noi

- Nicio funcție nouă în această versiune!

## 25.6.0

### ✨ Funcții noi

- ✨ **Setarea pentru conexiuni cu trafic limitat**: a fost adăugată o nouă setare pentru a reduce lățimea de bandă folosită la descărcări pe conexiunile cu trafic limitat.
- ✨ **Gestionarea îmbunătățită a conținutului media transmis în flux**: suport mai bun pentru conținutul media transmis în flux, reducând problemele legate de latență.

## 25.5.0

### ✨ Funcții noi

- 🖼️ **Opțiunea de întârziere OBS pentru imagini**: adaugă o setare OBS Studio pentru a întârzia schimbările de scenă la afișarea imaginilor, îmbunătățind tranzițiile.
- 🔊 **Suport pentru formatul audio `.m4a`**: adaugă compatibilitate pentru fișierele audio `.m4a`, extinzând tipurile de conținut media acceptate.

## 25.4.0

### ✨ Funcții noi

- 🇵🇭 **Limbă nouă: tagalog**: a adăugat suport pentru limba tagalog, extinzând capacitățile multilingve ale aplicației.
- 🎞 **Suport pentru formatul video `.m4v`**: acum acceptă redarea fișierelor `.m4v`, pentru o compatibilitate mai bună cu conținutul media.

## 25.3.1

### ✨ Funcții noi

- 🌏 **Limbă nouă: coreeană**: adaugă suport pentru limba coreeană, extinzând accesibilitatea pentru mai mulți utilizatori.

## 25.3.0

### ✨ Funcții noi

- 🎵 **Redă muzica de fundal împreună cu videoclipurile**: permite muzicii de fundal să continue să se audă în timp ce sunt vizionate videoclipuri.
- 🎥 **Flux video pentru conținut media în limbajul semnelor**: adaugă posibilitatea de a afișa un flux video de la cameră pe fereastra media, în special pentru utilizatorii limbajului semnelor.
- 📅 **Data și fundalul automat ale Comemorării**: detectează și setează automat data Comemorării și pregătește imaginea de fundal pentru Comemorare.
- 📜 **Afișarea notelor de versiune în aplicație**: afișează notele de versiune direct în aplicație, astfel încât utilizatorii să poată consulta cu ușurință modificările după o actualizare.

## 25.2.1

### ✨ Funcții noi

- 🔄 **Permite încercările de reconectare OBS**: introduce posibilitatea de a forța manual reconectarea OBS, când este necesar.
- 🗑 **Curățarea automată a dosarelor de export vechi**: elimină automat dosarele de export cu date vechi, pentru a menține stocarea organizată.

## 25.2.0

### ✨ Funcții noi

- 🌍 **Folosește limba sistemului în mod implicit**: detectează și folosește automat limba sistemului pentru o experiență mai personalizată.
- 🏷 **Suport pentru etichete la conținutul media exportat**: adaugă etichete de metadate fișierelor media exportate, pentru o organizare mai bună.
- 🔄 **Retrogradare automată de la versiunea beta la cea stabilă**: permite retrogradarea automată de la versiunile beta la versiunile stabile, când este necesar.
- 🌐 **Extragerea celor mai recente indexuri lingvistice MEPS**: preia cele mai recente indexuri lingvistice MEPS direct de pe site-ul oficial, asigurând suport lingvistic actualizat.

## 25.1.0

### ✨ Funcții noi

- 📅 **Deschiderea datelor anterioare**: permite deschiderea datelor anterioare din săptămâna curentă, util când ziua întrunirii este mutată mai târziu în săptămână.
- 🛑 **Banner de eroare pentru OBS Studio**: adaugă un banner de eroare când OBS Studio nu este conectat în ziua întrunirii, pentru a alerta utilizatorii.
- 📚 **Gruparea conținutului media după publicație**: grupează conținutul media din aceeași publicație referită, pentru o prezentare generală mai curată și mai organizată.
- 🎵 **Avertisment pentru cântări duplicate**: afișează un avertisment dacă cântările apar de mai multe ori în lista elementelor media pentru întrunirile de la sfârșitul săptămânii.
- 🔄 **Planificarea viitoare a programului**: permite planificarea modificărilor viitoare ale programului întrunirilor, util pentru schimbările anuale de program sau pentru vizita supraveghetorului de circumscripție la o congregație vecină.

## 24.11.0

### ✨ Funcții noi

- 🖥️ **Prezentarea site-ului web pe macOS**: prezentarea site-ului web este acum acceptată pe macOS 🚀
- ⌨️ **Scurtături de tastatură pentru redare**: au fost introduse scurtături de tastatură pentru oprirea, pauza și reluarea redării conținutului media 🚀
- 🌐 **Adresa personalizată pentru descărcarea conținutului media**: a fost adăugat suport pentru setarea adresei web de pe care să fie descărcat conținutul media 🚀
- 🎬 **Selectorul instantaneu de scene OBS**: a fost adăugat selectorul instantaneu de scene OBS Studio și funcționalitatea selectorului de scene din setări a fost reorganizată
- 📖 **Mai multe limbi pentru documentație**: site-ul de documentație a fost extins pentru a accepta mai multe limbi

## 24.10.10

### ✨ Funcții noi

- ⌨️ **Scurtături de navigare între elementele media**: au fost adăugate scurtături de tastatură pentru navigarea la elementul media următor sau anterior
- 🖱️ **Meniul de clic dreapta pentru elementele media**: a fost adăugat un meniu de clic dreapta pentru elementele media, pentru a ascunde și a redenumi elementele media
- ✂️ **Importul listelor de redare JWL decupate**: duratele decupate ale videoclipurilor sunt acum respectate în listele de redare JWL importate

## 24.10.9

### ✨ Funcții noi

- 🗑️ **Ștergerea conținutului media suplimentar pentru o zi**: a fost adăugată o opțiune pentru a șterge toate fișierele media suplimentare pentru ziua selectată curent
