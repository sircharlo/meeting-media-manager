# Zoom și OBS Studio {#zoom-obs}

M³ poate afișa conținutul media pentru cei care asistă pe Zoom în același timp ca pe televizor. Modul în care o face depinde de ce se folosește în sala ta.

## De care ai nevoie? {#which}

- **Doar Zoom, pe Windows**: folosește [Managerul întrunirilor Zoom](#zoom-manager). Partajează imaginea și sunetul și se ocupă de Zoom înainte, în timpul și după întrunire.
- **Doar Zoom, pe Mac**: folosește [Managerul întrunirilor Zoom](#zoom-manager) pentru a partaja conținutul media și a te ocupa de Zoom înainte, în timpul și după întrunire, sau [scurtătura de partajare](#zoom-shortcut).
- **Doar Zoom, pe Linux**: folosește [scurtătura de partajare](#zoom-shortcut).
- **OBS Studio trimite imaginea din sală către Zoom**: [conectează M³ la OBS Studio](#obs). M³ schimbă scenele pentru tine, dar nu transmite sunetul.
- **OBS Studio, dar videoclipurile se văd sacadat sau nu au sunet pe Zoom**: folosește-le pe amândouă. [OBS Studio afișează imaginile, iar Zoom partajează videoclipurile](#both).

Dacă nu este nimeni la Sala Regatului, poate că nu ai nevoie de nimic din toate acestea: vezi [Când toți sunt pe Zoom](/everyone-on-zoom).

## Managerul întrunirilor Zoom {#zoom-manager}

Pe Windows și macOS, M³ poate folosi butoanele din Zoom în locul tău: deschide întrunirea, pornește microfonul și camera, dezactivează microfoanele tuturor când începe întrunirea, le permite apoi să și le activeze, partajează conținutul media și te anunță când cineva ridică mâna. Aranjarea ferestrelor este posibilă doar pe Windows. Prima dată când Zoom partajează sunetul pe un Mac, poate cere parola de administrator a Mac-ului, ca să-și instaleze dispozitivul audio. Este o funcție nouă, încă în versiune beta.

1. Deschide în Zoom întrunirea congregației tale, ca gazdă.
2. În setări, la `app:integrations`, activează opțiunea [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Urmează pașii asistentului. Acesta încearcă totul împreună cu tine, apoi te întreabă ce trebuie să facă M³.

Înainte de fiecare întrunire, M³ poate verifica dacă totul funcționează în continuare. Dacă ceva nu funcționează, îți spune ce anume și lasă Zoom în grija ta. Cât timp M³ folosește butoanele din Zoom, nu atinge mouse-ul: durează doar câteva secunde.

După ce Zoom este actualizat sau i se schimbă limba, M³ s-ar putea să îți ceară să parcurgi din nou pașii asistentului.

## Partajează cu o scurtătură {#zoom-shortcut}

Pe orice sistem, M³ poate acționa scurtătura din Zoom care pornește și oprește partajarea:

1. În setările Zoom, la **Keyboard shortcuts**, găsește scurtătura care pornește și oprește partajarea ecranului. Activează pentru ea opțiunea **Global shortcut**.
2. În setările M³, la `app:integrations`, activează opțiunea [`app:zoomEnable`](/settings-guide#enable-zoom) și introdu aceeași scurtătură.
3. Redă un videoclip. Prima dată, Zoom te întreabă ce să partajeze: alege ecranul sau fereastra cu conținutul media și activează **Share sound**.

Pe un Mac, și macOS trebuie să-i permită lui M³ să apese taste în alte programe. Dacă nu se întâmplă nimic în Zoom, deschide **Setările sistemului**, apoi **Confidențialitate și securitate**:

- **macOS 27.3 și versiunile ulterioare**: deschide **System & App Protection Override**, fă clic pe **+**, adaugă Meeting Media Manager, fă clic pe **Choose Apps** și alege Zoom.
- **macOS 27.0 - 27.2**: deschide **Device Control and Data Access** și activează Meeting Media Manager.
- **macOS 26 și versiunile anterioare**: deschide **Accesibilitate** și activează Meeting Media Manager.

Apoi închide M³ și deschide-l din nou.

În timpul întrunirii, lasă M³ să oprească partajarea. Dacă o oprești tu în Zoom, M³ nu știe, iar elementul următor face opusul a ceea ce te aștepți.

## OBS Studio {#obs}

1. În OBS Studio, deschide **Tools**, apoi **WebSocket Server Settings**. Activează serverul și copiază portul și parola. Nu este nimic de instalat: face parte din OBS Studio începând cu versiunea 28.
2. În OBS Studio trebuie să ai cel puțin două scene: una care arată podiumul și una care captează fereastra media a M³.
3. În setările M³, la `app:integrations`, activează opțiunea [`app:obsEnable`](/settings-guide#enable-obs). Introdu portul și parola.
4. Alege scenele. M³ trece la scena media când se redă ceva, apoi revine la podium.

Ca să afișezi o imagine mai întâi în sală, iar pe Zoom doar când hotărăști tu, activează opțiunea [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Sunetul videoclipurilor {#sound}

- **Când Zoom partajează conținutul media**, partajează și sunetul, cu condiția ca **Share sound** să fie activat în fereastra de partajare din Zoom.
- **Când OBS Studio afișează conținutul media**, Zoom primește o imagine fără sunet, ca de la orice cameră. Sunetul trebuie să ajungă prin microfonul din Zoom: de obicei, mixerul audio din sală îl trimite acolo.

Dacă cei de pe Zoom aud muzica prost sau cu întreruperi, înseamnă că Zoom o tratează ca pe un zgomot. În setările Zoom, la **Audio**, alege **Original sound for musicians**. Zoom reține această alegere.

Dacă aud sunetul de două ori sau cu ecou, activează opțiunea [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) sau dezactivează microfonul sălii în Zoom în timpul videoclipurilor.

## Amândouă împreună {#both}

Când M³ este conectat la OBS Studio și configurat să partajeze în Zoom, activează opțiunea [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Atunci OBS Studio afișează imaginile, iar Zoom partajează videoclipurile cu tot cu sunet.

## Când cineva de pe Zoom are o parte {#remote-part}

Fereastra Zoom așteaptă pe televizor, în spatele ecranului media. Când ascunzi ecranul media, ea devine vizibilă.

1. Înainte de întrunire, M³ te întreabă dacă cineva va prezenta de pe Zoom. Răspunde cu da și alege părțile.
2. M³ pune fereastra Zoom pe tot ecranul televizorului.
3. Când începe partea, fă clic pe `app:zoom-on-tv-show` lângă titlul ei în lista elementelor media. La discursul public sau la Studiul Turnului de veghe, butonul se află lângă titlul secțiunii. Televizorul afișează Zoom, iar o bară portocalie din partea de jos a ferestrei M³ indică acest lucru.
4. Când se termină, fă clic pe `app:show-media-display`, lângă titlu sau în bară.

Dacă redai o imagine sau un videoclip al părții, televizorul îl afișează, apoi revine la Zoom. Dacă redai o cântare sau un element media al altei părți, partea de pe Zoom se consideră încheiată.

[Încearcă în browser](/zoom-display-setup-demo) ca să vezi cum funcționează.

După ce Zoom este configurat în M³, fiecare parte are acest buton, chiar și fără elemente media, așa că îl poți folosi și pentru o parte pe care nu ai ales-o. Dacă în congregația ta nimeni nu prezintă părți de pe Zoom, dezactivează `app:zoomDisplaySetupHelp`: butoanele apar atunci doar în zilele pentru care ai ales părți. Ca să alegi părțile pentru orice zi, alege `app:extra-media`, apoi `app:zoom-parts`.

Dacă afli în ultimul moment că un vorbitor va fi pe Zoom și fereastra Zoom nu este încă pe televizor, alege `app:extra-media`, apoi `app:zoom-display-setup-run-again`.

Funcționează cel mai bine cu două ferestre Zoom. În setările Zoom, setează **Meeting window view** la **Dual window**.

## Mâini ridicate {#raised-hands}

Cu Managerul întrunirilor Zoom, M³ îți poate spune cine ridică mâna, te lasă să îi activezi microfonul cu un clic, apoi îi dezactivează microfonul și îi coboară mâna. Activează opțiunea [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Numele pot apărea și pe [cronometrul și pe tableta](/timer) de pe podium.

M³ citește mâinile ridicate din lista participanților din Zoom, așa că ține deschise fereastra Zoom și această listă. Fereastra poate rămâne în spatele M³. Dacă minimizezi Zoom sau închizi lista, M³ le lasă așa și te anunță că nu poate vedea mâinile ridicate.
