# Politica de confidențialitate {#privacy-policy}

Data intrării în vigoare: 26 decembrie 2026

Meeting Media Manager (M³) este o aplicație gratuită și cu cod sursă deschis, creată de voluntari. Această politică explică ce date prelucrează M³ și unde ajung acestea. Se aplică tuturor versiunilor M³: instalatoarelor și versiunii portabile de pe acest site web, precum și versiunilor din Microsoft Store și Snap Store.

**Pe scurt:** M³ nu are conturi, reclamă și nici instrumente de urmărire publicitară sau de marketing. Setările și media dumneavoastră rămân pe computer. Pentru a găsi și rezolva problemele, M³ le trimite dezvoltatorilor săi date de diagnosticare: rapoarte de eroare și informații despre fiecare sesiune și despre cât de repede rulează M³. M³ face tot posibilul să omită din acestea tot ce ar putea să vă identifice pe dumneavoastră sau congregația, iar adresa dumneavoastră IP nu este stocată.

## Ce rămâne pe computerul dumneavoastră {#on-your-computer}

M³ păstrează următoarele în dosarul său de date de pe computerul dumneavoastră:

- setările fiecărei congregații sau ale fiecărui grup, cum ar fi numele, programul întrunirilor, limba și integrările;
- media și publicațiile pe care le descarcă, precum și media pe care o adăugați;
- parola pentru OBS Studio, dacă îl folosiți. M³ o criptează cu stocarea de parole a sistemului dumneavoastră de operare atunci când aceasta este disponibilă; când nu este, M³ o stochează ca text simplu și vă spune acest lucru;
- setările integrării Zoom, dacă o folosiți;
- un jurnal cu ce a făcut M³ în ultimele 5 sesiuni, pentru pachetele de depanare (vedeți mai jos). M³ omite din acesta numele dosarelor și fișierelor dumneavoastră, adresele web pe care nu le folosește el însuși, precum și numele computerului și numele dumneavoastră de utilizator.

Rapoartele de eroare includ unele dintre aceste setări (vedeți mai jos), dar niciodată pe cele care ar putea să vă identifice pe dumneavoastră sau congregația.

Dacă afișați imaginea de la o cameră în fereastra media (o opțiune pentru congregațiile cu limbajul semnelor), aceasta este doar afișată: M³ nu o înregistrează, nu o salvează și nu o trimite. Previzualizarea ferestrei media pe care M³ v-o arată este capturată pe computerul dumneavoastră și nici nu este salvată, nici trimisă.

Puteți șterge toate aceste date oricând, ștergând dosarul de date al M³. Pe Windows, dezinstalarea M³ îl șterge și pe acesta. Versiunea din Snap Store o păstrează când o dezinstalați, cu excepția cazului în care îi cereți să nu o facă (`snap remove --purge`).

## Date de diagnosticare {#error-reports}

M³ trimite date de diagnosticare către [Sentry](https://sentry.io), serviciul folosit de dezvoltatorii săi pentru a găsi și rezolva erori.

**Rapoarte de eroare**, când ceva nu funcționează corect în M³. Un raport poate conține:

- eroarea și locul din codul M³ unde a apărut;
- versiunea M³ și modul în care ați instalat-o, sistemul dumneavoastră de operare și versiunea acestuia, limba și fusul orar și informații de bază despre hardware, cum ar fi placa grafică;
- pașii care au dus la eroare, cum ar fi paginile deschise în M³ și fișierele pe care le descărca;
- starea M³ la momentul respectiv: setările sale și ce făcea, cum ar fi media care se reda sau întrunirea pe care o pregătea;
- când o parte din M³ se blochează, un raport de eroare al acelei părți, care poate include o parte din memoria ei în momentul blocării.

**Informații despre sesiune**, de fiecare dată când rulează M³: când a pornit și dacă s-a încheiat normal sau s-a blocat, împreună cu versiunea M³ și sistemul dumneavoastră de operare.

**Informații despre performanță**, în fiecare sesiune: cât durează deschiderea paginilor M³ și cât durează cererile sale către serverele de mai jos, împreună cu adresele acestora.

**Pachete de depanare**, doar când trimiteți unul, cu **Trimite un pachet de depanare** din fereastra Despre a M³. Un pachet poate conține informații despre sistemul dumneavoastră, ecranele și grafica acestuia, jurnalul M³ din ultimele 5 sesiuni, setările și ce făcea M³; dumneavoastră alegeți care dintre acestea să fie trimise, iar M³ vă arată exact ce conține fiecare înainte de a trimite pachetul. Pe lângă ce este enumerat mai jos, M³ omite dintr-un pachet ce ați denumit sau ați scris în M³: numele secțiunilor personalizate, ale separatoarelor și ale elementelor din listele de verificare, titlurile conținutului media pe care îl adăugați, notele dumneavoastră, numele dispozitivelor asociate și numele scenelor din OBS Studio, care devin „scene 1”, „scene 2” și așa mai departe. Fiecare pachet primește un cod scurt, pe care îl puteți comunica atunci când raportați o problemă, pentru ca dezvoltatorii să îl poată găsi. Doar responsabilii de întreținere ai M³ îl pot vedea: nu este publicat în niciun loc public.

### Ce omite M³ {#left-out}

Înainte de a trimite datele de diagnosticare, M³ elimină tot ce ar putea să vă identifice pe dumneavoastră sau congregația:

- numele congregației, ID-ul întrunirii Zoom și numele participanților Zoom;
- PIN-ul pentru setări și parola OBS Studio;
- numele dosarelor și fișierelor de pe computerul dumneavoastră: rămân doar unitatea sau dosarul principal al unui dosar și tipul unui fișier;
- notele pe care le adăugați elementelor media;
- adresa din setarea Site web, când nu este cea implicită;
- numele dumneavoastră de utilizator, din căile dosarelor din rapoarte.

Există o excepție. Când apare o problemă cu Zoom, un raport poate arăta și ce afișa Zoom pe ecran, cum ar fi ferestrele și numele butoanelor sale, pentru ca problema să poată fi înțeleasă. M³ face tot posibilul să omită de acolo tot ce ar putea identifica pe cineva: omite ce afișează Zoom în liste, cum ar fi participanții, mesajele din chat și ferestrele oferite pentru partajare, și ascunde numerele lungi, cum ar fi ID-urile întrunirilor, codurile de acces și numerele de telefon. Zoom poate afișa un nume și în alte locuri, de exemplu într-o notificare că cineva a ridicat mâna, așa că M³ nu poate garanta că niciun nume nu va fi inclus vreodată în acea parte a unui raport.

Datele nu conțin niciun nume, adresă de e-mail sau cont, deoarece M³ nu are niciunul dintre acestea. M³ cere Sentry să nu vă înregistreze adresa IP, iar Sentry este configurat să nu o stocheze.

Responsabilii de întreținere ai M³ folosesc aceste date doar pentru a găsi și rezolva problemele. Sentry le stochează în Statele Unite și le șterge după o perioadă limitată de timp. [Politica de confidențialitate a Sentry](https://sentry.io/privacy/) explică modul în care le gestionează.

## Serverele la care se conectează M³ {#connections}

Pentru a-și face treaba, M³ se conectează la serverele de mai jos. Ca în cazul oricărui site web pe care îl vizitați, aceste servere pot vedea adresa IP a computerului dumneavoastră.

- **Site-ul oficial al Martorilor lui Iehova** și serverele sale de descărcare, pentru a descărca media și publicațiile pentru întruniri, precum și informațiile despre acestea. Acelui site i se aplică propria politică de confidențialitate pentru ceea ce primește.
- **GitHub**, unde este publicat M³, pentru a verifica și descărca actualizări ale M³, pentru a arăta ce este nou în acesta și anunțurile dezvoltatorilor săi și pentru a afla data Comemorării. Versiunile din Microsoft Store și Snap Store își primesc actualizările de la magazinul lor.
- **jsDelivr**, pentru a descărca fonturile de care au nevoie unele limbi și componenta folosită de M³ pentru a citi fișierele PDF.
- **Apple, Cloudflare, icanhazip.com și ipify.org**, pentru a verifica dacă computerul dumneavoastră este conectat la internet.
- **Cloudflare sau Apple, dacă Cloudflare nu poate fi contactat**, pentru a obține ora corectă, în cazul în care ceasul computerului dumneavoastră este greșit. Puteți dezactiva această opțiune din setările M³.
- **ip-api.com**, doar când o descărcare eșuează, pentru a afla în ce țară se află computerul dumneavoastră. Astfel, M³ poate deosebi o problemă previzibilă de o eroare.
- **Sentry**, pentru a trimite datele de diagnosticare de mai sus.

Dacă le folosiți, M³ funcționează și cu următoarele, pe computerul dumneavoastră sau în rețeaua locală:

- **Zoom:** M³ controlează aplicația Zoom de pe computerul dumneavoastră. Nu trimite nimic către serverele Zoom.
- **OBS Studio:** M³ se conectează la OBS Studio de pe computerul dumneavoastră.
- **Vizualizarea de la distanță:** M³ rulează un mic server web în rețeaua dumneavoastră locală, astfel încât o tabletă sau un telefon pe care l-ați împerecheat cu M³ să poată afișa cronometrul întrunirii, numărătoarea inversă până la întrunire, mâinile ridicate ale participanților Zoom și, dacă o activați, imaginea sau videoclipul afișate în fereastra media (doar acel fișier, doar către dispozitivele împerecheate, cât timp este afișat). Dispozitivele împerecheate sunt memorate doar pe computerul dumneavoastră.

Când afișați site-ul oficial al Martorilor lui Iehova în fereastra de site web a M³, aceasta funcționează ca într-un browser web.

## Magazine {#stores}

Dacă instalați M³ din Microsoft Store sau Snap Store, magazinul respectiv gestionează instalarea și actualizările, conform propriei politici de confidențialitate. M³ în sine funcționează la fel în fiecare versiune.

## Modificări ale acestei politici {#changes}

Dacă M³ începe să gestioneze datele diferit, această pagină va fi actualizată, cu o dată nouă în partea de sus. Istoricul său este pe [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md).

## Întrebări {#questions}

Dacă aveți o întrebare despre această politică sau despre datele dumneavoastră, [deschideți o problemă pe GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
