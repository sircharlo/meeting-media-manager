# Zoom ja OBS Studio {#zoom-obs}

M³ saab näidata meediat neile, kes on koosolekul Zoomi kaudu, samal ajal kui see on teleris. Kuidas see käib, sõltub sellest, mida sinu saalis kasutatakse.

## Kumba sul on vaja? {#which}

- **Ainult Zoom, Windowsis**: kasuta [Zoomi koosolekuhaldurit](#zoom-manager). See jagab pilti ja heli ning hoolitseb Zoomi eest enne koosolekut, selle ajal ja pärast seda.
- **Ainult Zoom, Macis**: kasuta [Zoomi koosolekuhaldurit](#zoom-manager), et jagada meediat ja hoolitseda Zoomi eest enne koosolekut, selle ajal ja pärast seda, või [jagamise kiirklahvi](#zoom-shortcut).
- **Ainult Zoom, Linuxis**: kasuta [jagamise kiirklahvi](#zoom-shortcut).
- **OBS Studio saadab saali video Zoomi**: [ühenda M³ OBS Studioga](#obs). See vahetab stseene sinu eest, kuid ei edasta heli.
- **OBS Studio, kuid videod on Zoomis hakitud või ilma helita**: kasuta mõlemat. [OBS Studio näitab pilte ja Zoom jagab videoid](#both).

Kui kuningriigisaalis pole kedagi, ei pruugi sul seda kõike vaja minna: vaata [Kui kõik on Zoomis](/everyone-on-zoom).

## Zoomi koosolekuhaldur {#zoom-manager}

Windowsis ja macOS-is saab M³ Zoomi nuppe sinu eest vajutada: avada koosoleku, lülitada sisse mikrofoni ja kaamera, vaigistada koosoleku alguses kõik, lubada neil hiljem heli sisse lülitada, jagada meediat ja teatada sulle tõstetud kätest. Aknaid saab paigutada ainult Windowsis. Kui Zoom jagab Macis esimest korda heli, võib see oma heliseadme paigaldamiseks küsida Maci administraatori parooli. See on uus ja veel beetaversioonis.

1. Ava Zoomis oma koguduse koosolek selle korraldajana.
2. Lülita seadete jaotises `app:integrations` sisse [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Järgi abilise juhiseid. Abiline proovib koos sinuga kõik läbi ja küsib siis, mida M³ peaks tegema.

Enne iga koosolekut saab M³ kontrollida, kas kõik ikka töötab. Kui midagi ei tööta, ütleb M³, mis see on, ja jätab Zoomi sinu juhtida. Ära puuduta hiirt ajal, mil M³ Zoomi nuppe vajutab: see kestab vaid mõne sekundi.

Pärast Zoomi uuendamist või selle keele muutmist võib M³ paluda sul abilise uuesti läbi teha.

## Jagamine kiirklahviga {#zoom-shortcut}

Igas süsteemis saab M³ vajutada Zoomi kiirklahvi, et jagamist alustada ja lõpetada:

1. Otsi Zoomi seadete jaotisest **Keyboard shortcuts** üles kiirklahv, mis alustab ja lõpetab ekraani jagamise. Lülita selle juures sisse **Global shortcut**.
2. Lülita M³ seadete jaotises `app:integrations` sisse [`app:zoomEnable`](/settings-guide#enable-zoom) ja sisesta sama kiirklahv.
3. Esita mõni video. Esimesel korral küsib Zoom, mida jagada: vali ekraan või aken, mis meediat näitab, ja lülita sisse **Share sound**.

Macis peab ka macOS lubama M³-l teistes programmides klahve vajutada. Kui Zoomis midagi ei juhtu, ava **System Settings** ja seejärel **Privacy & Security**:

- **macOS 27.3 ja uuemad**: ava **System & App Protection Override**, klõpsa **+**, lisa Meeting Media Manager, klõpsa **Choose Apps** ja vali Zoom.
- **macOS 27.0 kuni 27.2**: ava **Device Control and Data Access** ja lülita Meeting Media Manager sisse.
- **macOS 26 ja vanemad**: ava **Accessibility** ja lülita Meeting Media Manager sisse.

Seejärel sulge M³ ja ava see uuesti.

Lase koosoleku ajal jagamine lõpetada M³-l. Kui lõpetad selle ise Zoomis, ei saa M³ sellest teada ja järgmise elemendi puhul juhtub vastupidine sellele, mida ootad.

## OBS Studio {#obs}

1. Ava OBS Studios **Tools** ja siis **WebSocket Server Settings**. Lülita server sisse ning kopeeri selle port ja salasõna. Midagi pole vaja paigaldada: see on OBS Studio osa alates versioonist 28.
2. OBS Studios peaks olema vähemalt kaks stseeni: üks, mis näitab lava, ja teine, mis näitab M³ meediaakent.
3. Lülita M³ seadete jaotises `app:integrations` sisse [`app:obsEnable`](/settings-guide#enable-obs). Sisesta port ja salasõna.
4. Vali stseenid. Kui midagi esitatakse, läheb M³ meediastseenile ja pärast seda tagasi lavale.

Kui tahad pilti näidata kõigepealt saalis ja Zoomis alles siis, kui ise otsustad, lülita sisse [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Videote heli {#sound}

- **Kui meediat jagab Zoom**, jagab see ka heli, kui Zoomi jagamisaknas on sisse lülitatud **Share sound**.
- **Kui meediat näitab OBS Studio**, saab Zoom pildi ilma helita, nagu igast kaamerast. Heli peab tulema Zoomi mikrofoni kaudu: tavaliselt saadab selle sinna saali helipult.

Kui Zoomis kuuldakse muusikat halvasti ja katkendlikult, peab Zoom seda müraks. Vali Zoomi seadete jaotises **Audio** säte **Original sound for musicians**. Zoom jätab selle valiku meelde.

Kui heli kostab topelt või kajaga, lülita sisse [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) või vaigista videote ajal Zoomis saali mikrofon.

## Mõlemad koos {#both}

Kui M³ on OBS Studioga ühendatud ja seadistatud Zoomis jagama, lülita sisse [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). Siis näitab OBS Studio pilte ja Zoom jagab videoid koos heliga.

## Kui keegi esitab oma osa Zoomi kaudu {#remote-part}

Zoomi aken ootab teleris meediaakna taga. Kui meediaaken peita, tuleb see nähtavale.

1. Enne koosolekut küsib M³, kas keegi esineb Zoomi kaudu. Vasta jah ja vali osad.
2. M³ paneb Zoomi akna teleris täisekraanile.
3. Kui osa algab, klõpsa meedialoendis selle pealkirja kõrval `app:zoom-on-tv-show`. Avaliku kõne ja Vahitorni-uurimise puhul on nupp jaotise pealkirja kõrval. Teler näitab Zoomi ja M³ akna allservas olev oranž riba annab sellest märku.
4. Kui osa on läbi, klõpsa pealkirja kõrval või ribal `app:show-media-display`.

Kui esitad osa pildi või video, näitab teler seda ja läheb siis tagasi Zoomile. Kui esitad laulu või mõne muu osa meediat, on Zoomi kaudu esitatav osa läbi.

[Proovi seda oma brauseris](/zoom-display-setup-demo), et näha, kuidas see käib.

Kui Zoom on M³-s seadistatud, on see nupp igal osal, ka ilma meediata, nii et saad seda kasutada ka osa puhul, mida sa ei valinud. If nobody presents parts from Zoom in your congregation, turn off `app:zoomDisplaySetupHelp`: the buttons then only appear on days when you've chosen parts. Mis tahes päeva osade valimiseks vali `app:extra-media` ja siis `app:zoom-parts`.

Kui viimasel hetkel selgub, et kõneleja on hoopis Zoomis, ja Zoomi aken pole veel teleris, vali `app:extra-media` ja siis `app:zoom-display-setup-run-again`.

Kõige paremini töötab see kahe Zoomi aknaga. Määra Zoomi seadetes **Meeting window view** väärtuseks **Dual window**.

## Tõstetud käed {#raised-hands}

Zoomi koosolekuhalduri abil saab M³ sulle öelda, kes käe tõstab, lasta sul ühe klõpsuga tema heli sisse lülitada ning ta seejärel vaigistada ja tema käe langetada. Lülita sisse [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Nimesid saab näidata ka laval, [taimeris ja tahvelarvutis](/timer).

M³ reads the hands in Zoom's participants list, so keep Zoom's window and that list open. The window can stay behind M³. If you minimize Zoom or close the list, M³ leaves them that way and tells you that it can't see raised hands.
