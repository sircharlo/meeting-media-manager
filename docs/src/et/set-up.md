# Seadista M³ oma saalis {#set-up}

Selleks kulub umbes kümme minutit. Hoia oma koguduse nimi käepärast ning ühenda kõigepealt teler või projektor.

## Paigalda M³ {#install}

[Laadi M³ alla](/download) arvutisse, mis meediat näitab, ja ava see siis. Kui seda arvutit kasutab mitu inimest oma kontoga, paigalda M³ kõigile kasutajatele.

## Vasta küsimustele {#first-questions}

Esimesel avamisel esitab M³ mõned küsimused. Kõiki vastuseid saad hiljem [seadetes](/settings-guide) muuta.

1. **M³ keel**: nuppude ja menüüde keel. See võib olla teistsugune kui meedia keel.
2. **Profiili tüüp**: koguduse jaoks vali `app:regular`. `app:other` on mõeldud kokkutuleku või kooli jaoks, kus lisad kogu meedia ise.
3. **Sinu kogudus**: klõpsa `app:congregation-lookup` ning kirjuta koguduse nimi ja linn. M³ täidab siis ise koguduse keele ning koosolekute päevad ja kellaajad. Kui kogudust ei leita, kirjuta need ise.
4. **Meedia keel**: videote, laulude ja piltide keel.
5. **Koosolekute päevad ja kellaajad**: kontrolli need üle, sest nende järgi valmistab M³ ette meedia, muusika ja tagasilugemise.
6. **Lauliku videod**: kui laadid need kõik ette alla, on iga nädala meedia varem valmis. Selleks on kettal vaja veel paar gigabaiti ruumi.
7. **Jagatud kaust**: vasta jah, kui sinu kogudus hoiab koosolekute faile Dropboxis, OneDrive’is, iCloud Drive’is või Google Drive’is. [Loe, kuidas see töötab](/add-media#shared-folder).
8. **Zoom ja OBS Studio**: vasta jah selle kohta, mida sinu saalis kasutatakse, või seadista see hiljem. [Kumba sul on vaja?](/zoom-obs)

Seejärel laadib M³ alla eelseisvate koosolekute meedia.

## Näita meediat teleris {#tv}

1. Määra arvuti kuvaseadetes, et teler või projektor **laiendaks** arvuti töölauda, mitte ei näitaks sama pilti.
2. Klõpsa M³ akna allosas ekraani kujutisega nuppu.
3. Vali jaotises `app:window-type` variant `app:full-screen`. Kui ekraane on rohkem kui kaks, vali ka see, millel meediat näidata.

<AppPicture name="media-display" />

Teler näitab nüüd aastateksti. Seda näevad kõik ka siis, kui parajasti midagi muud ei näidata.

Kui sellist nuppu pole, lülita sisse [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Lisa kuupäevad, mida M³ ei saa teada {#dates}

Seadete jaotises `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): sel nädalal viib M³ nädalasisese koosoleku teisipäevale ning jätab välja koguduse piibliuurimise ja lõpulaulud.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ valmistab ette pildi, mida mälestusõhtu ajal näidata.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): uued koosolekupäevad või kellaajad alates sellest kuupäevast. Kui muudatus kehtib ainult ühel nädalal, lülita sisse ka `app:meetingScheduleChangeOnce`.

## Proovi enne koosolekut järele {#try-it}

1. Ava järgmise koosoleku päev. Selle meedia peaks olema olemas, ilma hoiatusteta.
2. Esita mõni video ning kontrolli pilti teleris ja heli saalis.
3. Näita mõnda pilti ja peata see siis. Aastatekst peaks tagasi tulema.
4. Kui kasutate Zoomi, küsi kelleltki, kes on kodus, kas ta näeb ja kuuleb videot.

## Mitu kogudust või arvutit {#more}

- **Mitu kogudust või gruppi**: klõpsa all vasakul `app:titles.profileSelection`. Igaühel on oma profiil, millel on oma koosolekud ja seaded.
- **Teine arvuti**: vali seadete jaotises `app:advanced` toiming `app:export-profile-settings`. Teises arvutis vali esimese küsimuse juures `app:import-profile-settings`.
- **Seaded, mida ei tohiks muuta**: jaotises `app:advanced` on [`app:settings-pin-title`](/settings-guide#settings-pin).

## Maci arvutis {#mac}

Veebisaidi esitlemiseks vajab M³ luba ekraani salvestada. Kui teler jääb veebisaidi esitlemise ajal mustaks, kuigi enne uuendust see töötas:

1. Ava Macis **System Settings**, siis **Privacy & Security** ja siis **Screen Recording**.
2. Eemalda M³ miinusnupuga loendist ja lisa see plussnupuga uuesti.
3. Ava M³ uuesti.
