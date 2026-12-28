# Lahenda probleem {#fix-a-problem}

Otsi altpoolt üles see, mida näed. Koosoleku ajal alusta iga probleemi esimesest sammust: see on kõige kiirem.

## Osa meediat on puudu {#media-missing}

1. Klõpsa akna allosas pilve kujutisega nuppu ja siis `app:refresh-all-meeting-media`.
2. Kui sul on see fail olemas, lohista see loendisse või vali elemendi menüüst `app:locate-missing-media`.
3. Kontrolli arvuti internetiühendust.
4. Kontrolli seadetes, kas [`app:lang`](/settings-guide#meeting-language) ja koosolekupäevad on õiged. Kui meediat pole sinu keeles sageli saadaval, vali [`app:langFallback`](/settings-guide#fallback-language).

Hilisemate nädalate meedia ei pruugi veel avaldatud olla. M³ otsib seda uuesti iga kord, kui selle avad.

**Kui mõnda oodatud elementi loendis pole**, võib see olla peidetud: vali `app:extra-media` ja siis `app:show-hidden-media`. Ringkonnaülevaataja külastuse ajal jäetakse mõned elemendid meelega välja. Avaliku kõne meedia [pead lisama ise](/add-media#public-talk).

## Teleris pole midagi või on vale asi {#tv}

1. Klõpsa akna allosas ekraani kujutisega nuppu. Kui näed nuppu `app:show-media-display`, klõpsa seda.
2. **Meedia on valel ekraanil**: vali samas kohas teine ekraan.
3. **Ekraani ei saa valida**: arvuti näeb ainult ühte. Kontrolli kaablit ja seda, kas teler on sisse lülitatud, ning määra siis, et arvuti **laiendaks** töölauda. Windowsis vajuta **Windows+P**.
4. **Teler näitab arvuti töölauda**: meediaaken on peidetud või aknarežiimis. Vali `app:full-screen`.
5. **Teler on must või vilgub**: vali seades [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) teine režiim ja taaskäivita M³.
6. **Teler on must ainult siis, kui esitled Macis veebisaiti**: [anna M³-le uuesti luba](/set-up#mac).

## Saalis pole heli {#hall-sound}

1. Kontrolli arvuti ja helipuldi helitugevust.
2. Vali arvuti heliseadetes väljund, mis läheb helipulti. Teleri ühendamine muudab seda sageli.
3. Pärast väljundi muutmist taaskäivita M³.

## Zoomis ei nähta meediat {#zoom-picture}

- **Zoomi koosolekuhalduri puhul**: klõpsa akna allosas selle nuppu ja siis `app:zoom-check-test-again`. M³ ütleb, mis on valesti.
- **Jagamise kiirklahvi puhul**: lõpeta Zoomis jagamine, peata M³-s meedia ja esita see siis uuesti. Kiirklahv peab mõlemas olema sama ja Zoomis peab olema sisse lülitatud **Global shortcut**. Macis [peab ka macOS lubama M³-l klahve vajutada](/zoom-obs#zoom-shortcut).
- **OBS Studio puhul**: kontrolli, kas Zoomi kaameraks on **OBS Virtual Camera** ja kas see on OBS Studios käivitatud.

## Zoomis ei kuulda meediat {#zoom-sound}

1. Kui meediat jagab Zoom, lõpeta jagamine, alusta seda uuesti ja lülita sisse **Share sound**.
2. Kui meediat näitab OBS Studio, peab heli tulema Zoomi mikrofonist. [Loe, miks see nii on ja mida teha](/zoom-obs#sound).
3. Kui heli on halb või katkendlik, vali Zoomi seadete jaotises **Audio** säte **Original sound for musicians**.

## M³ ei saa OBS Studioga ühendust {#obs}

1. Ava OBS Studio. Kui M³ mõne sekundi jooksul ühendust ei saa, klõpsa M³ akna allosas OBS Studio nuppu: siis proovib see uuesti.
2. Ava OBS Studios **Tools** ja siis **WebSocket Server Settings**. Server peab olema sisse lülitatud.
3. Võrdle selle porti ja salasõna nendega, mis on [M³ seadetes](/settings-guide#settings-guide-obs-integration).
4. Kui stseenid ei vahetu, vali need M³ seadetes uuesti. Võib-olla on need ümber nimetatud või kustutatud.

## Video või helifail ei hakka mängima {#wont-play}

Mõned telefonist pärit failid on vormingus, mida iga arvuti esitada ei saa. Vali elemendi menüüst `app:convert-media-to-play`.

Kui fail on pilvekaustas, ei pruugi see veel arvutis olla. Tee see OneDrive’is, Dropboxis, iCloud Drive’is või Google Drive’is võrguühenduseta kättesaadavaks.

## M³ ei avane pärast uuendust {#update}

Uuendamine jäi tõenäoliselt pooleli, näiteks sellepärast, et arvuti lülitati välja. Sinu seaded on alles.

1. [Laadi M³](/download) uuesti alla.
2. Käivita installifail. See teeb M³ korda ja jätab sinu seaded alles.

**Ära enne seda M³-i eemalda**: see kustutab ka seaded.

Kui arvutil pole internetiühendust, on installifail tavaliselt ikkagi arvutis olemas. Vajuta Windowsis **Windows+R**, sisesta `%LOCALAPPDATA%\meeting-media-manager-updater\pending` ja käivita avanevas kaustas olev installifail.

## Viirusetõrje blokeerib M³-i {#antivirus}

Mõnikord eemaldab viirusetõrje failid, mida M³ vajab Zoomi juhtimiseks, või takistab M³ uuendamist. Luba M³ viirusetõrjes ja paigalda see siis uuesti olemasoleva versiooni peale.

## M³ on aeglane {#slow}

1. Sulge programmid, mida sul vaja pole, eelkõige brauser.
2. Lase allalaadimistel enne koosolekut lõpule jõuda: ava M³ varem.
3. Vali väiksem [`app:maxRes`](/settings-guide#maximum-resolution).
4. Kontrolli, et ketas poleks täis. Ruumi saad juurde, kui valid seadetes `app:remove-unused-cache`.
5. Lülita välja [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Unustasid seadete PIN-koodi {#pin}

Seda peaks tegema ainult see, kellel on lubatud M³ seadeid muuta.

1. Sisesta kolm korda vale PIN-kood ja vali siis `app:settings-pin-forgot`. M³ näitab ühte selle arvuti kausta. Jäta see aken avatuks.
2. Mine sellesse kausta ja ava fail `M3 settings PIN reset code.txt`.
3. Sisesta selles olev kood M³-s.

M³ eemaldab PIN-koodi ja kustutab faili. Uue PIN-koodi saad määrata jaotises `app:advanced`.

## Midagi muud {#report}

1. Klõpsa üleval vasakul M³ logo ja siis `app:debug-package`. See annab arendajatele teada, mida M³ tegi, kuid ei sisalda midagi, mis võiks tuvastada sind või sinu kogudust. Saad selle enne saatmist üle vaadata. Seejärel annab M³ sulle lühikese koodi.
2. Klõpsa `app:debug-package-report-on-github`. Kirjelda, mis juhtus ja mida sa ootasid.

Võid ka [lugeda, mida teised on küsinud](https://github.com/sircharlo/meeting-media-manager/discussions).
