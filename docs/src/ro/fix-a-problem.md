# Rezolvă o problemă {#fix-a-problem}

Găsește mai jos ce observi. În timpul unei întruniri, începe cu primul pas din fiecare listă: este cel mai rapid.

## Lipsesc elemente media {#media-missing}

1. Fă clic pe butonul cu un nor din partea de jos a ferestrei, apoi pe `app:refresh-all-meeting-media`.
2. Dacă ai fișierul, trage-l în listă sau alege `app:locate-missing-media` în meniul elementului.
3. Verifică conexiunea la internet a computerului.
4. În setări, verifică [`app:lang`](/settings-guide#meeting-language) și zilele întrunirilor. Dacă se întâmplă des ca elementele media să nu fie disponibile în limba ta, alege o [`app:langFallback`](/settings-guide#fallback-language).

Conținutul media pentru săptămânile următoare poate să nu fie încă publicat. M³ îl caută din nou de fiecare dată când este deschis.

**Dacă un element la care te așteptai nu este în listă**, s-ar putea să fie ascuns: alege `app:extra-media`, apoi `app:show-hidden-media`. În timpul vizitei supraveghetorului de circumscripție, unele elemente sunt lăsate deoparte intenționat. Conținutul media al discursului public [trebuie adăugat de tine](/add-media#public-talk).

## Televizorul nu afișează nimic sau afișează ce nu trebuie {#tv}

1. Fă clic pe butonul cu un ecran din partea de jos a ferestrei. Dacă vezi `app:show-media-display`, fă clic acolo.
2. **Conținutul media apare pe ecranul greșit**: alege celălalt ecran în același loc.
3. **Nu poți alege un ecran**: computerul vede doar unul. Verifică și cablul, și dacă televizorul este pornit, apoi setează computerul să **extindă** desktopul. Pe Windows, apasă **Windows+P**.
4. **Televizorul afișează desktopul computerului**: ecranul media este ascuns sau nu este pe tot ecranul. Alege `app:full-screen`.
5. **Televizorul este negru sau pâlpâie**: alege alt mod la [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), apoi repornește M³.
6. **Este negru doar când prezinți site-ul web, pe un Mac**: [dă-i din nou permisiunea lui M³](/set-up#mac).

## Nu se aude sunetul în sală {#hall-sound}

1. Verifică volumul computerului și al mixerului audio.
2. În setările de sunet ale computerului, alege ieșirea care merge la mixerul audio. Conectarea unui televizor o schimbă adesea.
3. Repornește M³ după ce schimbi ieșirea.

## Cei de pe Zoom nu văd conținutul media {#zoom-picture}

- **Cu Managerul întrunirilor Zoom**: fă clic pe butonul lui din partea de jos a ferestrei, apoi pe `app:zoom-check-test-again`. M³ îți spune ce nu este în regulă.
- **Cu scurtătura de partajare**: oprește partajarea în Zoom, oprește elementul media în M³, apoi redă-l din nou. Scurtătura trebuie să fie aceeași în amândouă, iar **Global shortcut** trebuie să fie activată în Zoom.
- **Cu OBS Studio**: verifică dacă în Zoom este aleasă camera **OBS Virtual Camera** și dacă este pornită în OBS Studio.

## Cei de pe Zoom nu aud conținutul media {#zoom-sound}

1. Dacă Zoom partajează conținutul media, oprește partajarea, pornește-o din nou și activează **Share sound**.
2. Dacă OBS Studio afișează conținutul media, sunetul trebuie să vină din microfonul din Zoom. [Iată de ce și ce este de făcut](/zoom-obs#sound).
3. Dacă îl aud prost sau cu întreruperi, alege **Original sound for musicians** în setările Zoom, la **Audio**.

## M³ nu se poate conecta la OBS Studio {#obs}

1. Deschide OBS Studio. Dacă M³ nu se conectează în câteva secunde, fă clic pe butonul OBS Studio din partea de jos a ferestrei M³: va încerca din nou.
2. În OBS Studio, deschide **Tools**, apoi **WebSocket Server Settings**. Serverul trebuie să fie activat.
3. Compară portul și parola lui cu cele [din setările M³](/settings-guide#settings-guide-obs-integration).
4. Dacă scenele nu se schimbă, alege-le din nou în setările M³. S-ar putea să fi fost redenumite sau șterse.

## Un videoclip sau un fișier audio nu poate fi redat {#wont-play}

Unele fișiere de pe telefoane au un format pe care nu îl poate reda orice computer. Alege `app:convert-media-to-play` în meniul elementului.

Dacă fișierul se află într-un dosar din cloud, s-ar putea să nu fie încă pe computer. În OneDrive, Dropbox, iCloud Drive sau Google Drive, fă-l disponibil offline.

## M³ nu se mai deschide după o actualizare {#update}

Probabil că actualizarea s-a oprit la jumătate, de exemplu pentru că s-a închis computerul. Setările tale sunt încă acolo.

1. [Descarcă M³](/download) din nou.
2. Rulează programul de instalare. Astfel M³ este reparat, iar setările tale se păstrează.

**Nu dezinstala mai întâi M³**: astfel i se șterg setările.

Dacă computerul nu are acces la internet, programul de instalare este de obicei încă pe el. Pe Windows, apasă **Windows+R**, introdu `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, apoi rulează programul de instalare din dosarul care se deschide.

## Un antivirus blochează M³ {#antivirus}

Uneori, un antivirus șterge fișierele de care M³ are nevoie ca să controleze Zoom sau îi oprește actualizarea. Permite M³ în antivirus, apoi instalează-l din nou peste versiunea pe care o ai.

## M³ merge încet {#slow}

1. Închide programele de care nu ai nevoie, mai ales browserul.
2. Lasă descărcările să se termine înainte de întrunire: deschide M³ mai devreme.
3. Alege o valoare mai mică la [`app:maxRes`](/settings-guide#maximum-resolution).
4. Verifică dacă discul nu este plin. În setări, `app:remove-unused-cache` eliberează puțin spațiu.
5. Dezactivează opțiunea [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Ai uitat PIN-ul setărilor {#pin}

Only someone who's allowed to change M³'s settings should do this.

1. Enter a wrong PIN three times, then choose `app:settings-pin-forgot`. M³ shows a folder of this computer. Leave that window open.
2. Go to that folder and open the file `M3 settings PIN reset code.txt`.
3. Type its code in M³.

M³ removes the PIN and deletes the file. You can set a new PIN under `app:advanced`.

## Something else {#report}

1. Click the M³ logo at the top left, then `app:debug-package`. It tells the developers what M³ was doing, without anything that identifies you or your congregation. You can look at it before you send it. M³ then gives you a short code.
2. Click `app:debug-package-report-on-github`. Describe what happened and what you expected.

You can also [read what others have asked](https://github.com/sircharlo/meeting-media-manager/discussions).
