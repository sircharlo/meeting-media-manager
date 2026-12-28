# Configurează M³ în sala ta {#set-up}

Durează cam zece minute. Pregătește numele congregației tale și conectează mai întâi televizorul sau proiectorul.

## Instalează M³ {#install}

[Descarcă M³](/download) pe computerul care afișează conținutul media, apoi deschide-l. Dacă mai multe persoane folosesc acel computer, fiecare cu contul ei, instalează M³ pentru toți utilizatorii.

## Răspunde la întrebări {#first-questions}

Când îl deschizi prima dată, M³ îți pune câteva întrebări. Poți schimba mai târziu orice răspuns în [setări](/settings-guide).

1. **Limba M³**: limba butoanelor și a meniurilor. Poate fi diferită de limba conținutului media.
2. **Tipul profilului**: alege `app:regular` pentru o congregație. `app:other` este pentru un congres sau o școală, unde adaugi chiar tu tot conținutul media.
3. **Congregația ta**: fă clic pe `app:congregation-lookup` și scrie numele și orașul ei. M³ completează apoi limba, zilele și orele întrunirilor. Dacă nu este găsită, scrie-le tu.
4. **Limba conținutului media**: limba videoclipurilor, a cântărilor și a imaginilor.
5. **Zilele și orele întrunirilor**: verifică-le, pentru că în funcție de ele pregătește M³ conținutul media, muzica și numărătoarea inversă.
6. **Videoclipurile din cartea de cântări**: dacă le descarci pe toate dinainte, conținutul media din fiecare săptămână este gata mai repede. Ocupă câțiva gigaocteți în plus pe disc.
7. **Dosarul partajat**: răspunde cu da dacă congregația ta păstrează fișiere pentru întruniri în Dropbox, OneDrive, iCloud Drive sau Google Drive. [Iată cum funcționează](/add-media#shared-folder).
8. **Zoom și OBS Studio**: răspunde cu da la ce se folosește în sala ta sau configurează mai târziu. [De care ai nevoie?](/zoom-obs)

Apoi M³ descarcă conținutul media pentru întrunirile următoare.

## Afișează conținutul media pe televizor {#tv}

1. În setările de afișare ale computerului, alege ca televizorul sau proiectorul să **extindă** desktopul, nu să îl dubleze.
2. În M³, fă clic pe butonul cu un ecran din partea de jos a ferestrei.
3. La `app:window-type`, alege `app:full-screen`. Dacă ai mai mult de două ecrane, alege și ecranul pentru conținutul media.

<AppPicture name="media-display" />

Televizorul afișează acum textul anului. Asta văd toți între două elemente.

Dacă nu există un astfel de buton, activează opțiunea [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Adaugă datele pe care M³ nu le poate ști {#dates}

În setări, la `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): în săptămâna aceea, M³ mută întrunirea din timpul săptămânii pe marți și lasă deoparte Studiul Bibliei în congregație și cântările de încheiere.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ pregătește imaginea care va fi afișată în timpul Comemorării.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): noile zile sau ore ale întrunirilor, începând cu acea dată. Dacă este vorba de o singură săptămână, activează și `app:meetingScheduleChangeOnce`.

## Fă o probă înainte de întrunire {#try-it}

1. Deschide ziua următoarei întruniri. Conținutul ei media ar trebui să fie acolo, fără avertismente.
2. Redă un videoclip și verifică imaginea de pe televizor și sunetul din sală.
3. Afișează o imagine, apoi oprește-o. Ar trebui să reapară textul anului.
4. Dacă folosiți Zoom, întreabă pe cineva care este acasă dacă vede și aude videoclipul.

## Mai multe congregații sau computere {#more}

- **Mai multe congregații sau grupe**: fă clic pe `app:titles.profileSelection` în stânga jos. Fiecare are profilul ei, cu propriile întruniri și setări.
- **Alt computer**: în setări, la `app:advanced`, alege `app:export-profile-settings`. Pe celălalt computer, alege `app:import-profile-settings` la prima întrebare.
- **Setări care nu trebuie schimbate**: la `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Pe un Mac {#mac}

Pentru a prezenta site-ul web, M³ are nevoie de permisiunea de a înregistra ecranul. Dacă televizorul rămâne negru în timp ce prezinți site-ul, chiar dacă înainte de o actualizare funcționa:

1. Deschide **Setările sistemului** pe Mac, apoi **Confidențialitate și securitate**, apoi **Înregistrarea ecranului**.
2. Elimină M³ din listă cu butonul minus, apoi adaugă-l din nou cu butonul plus.
3. Deschide din nou M³.
