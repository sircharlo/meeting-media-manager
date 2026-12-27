# Weka M³ katika jumba lako {#set-up}

Inachukua dakika kumi hivi. Uwe na jina la kutaniko lako karibu, na uunganishe TV au projekta kwanza.

## Sakinisha M³ {#install}

[Pakua M³](/download) kwenye kompyuta inayoonyesha media, kisha uifungue. Ikiwa watu kadhaa hutumia kompyuta hiyo kwa akaunti zao wenyewe, sakinisha M³ kwa watumiaji wote.

## Jibu maswali yake {#first-questions}

Inapofunguliwa mara ya kwanza, M³ huuliza maswali machache. Unaweza kubadilisha kila jibu baadaye kwenye [mipangilio](/settings-guide).

1. **Lugha ya M³**: lugha ya vitufe na menyu zake. Inaweza kuwa tofauti na lugha ya media.
2. **Aina ya wasifu**: chagua `app:regular` kwa ajili ya kutaniko. `app:other` ni kwa ajili ya kusanyiko au shule, ambapo unaongeza media yote mwenyewe.
3. **Kutaniko lako**: bofya `app:congregation-lookup` na uandike jina na jiji lake. Kisha M³ hujaza lugha yake na siku na saa za mikutano yake. Lisipopatikana, andika mambo hayo mwenyewe.
4. **Lugha ya media**: lugha ya video, nyimbo na picha.
5. **Siku na saa za mikutano**: zihakikishe, kwa kuwa M³ huzitumia kutayarisha media, muziki na hesabu kushuka.
6. **Video za kitabu cha nyimbo**: ukizipakua zote mapema, media ya kila wiki itakuwa tayari haraka zaidi. Hilo linahitaji gigabaiti chache zaidi kwenye diski.
7. **Folda inayoshirikiwa**: jibu ndiyo ikiwa kutaniko lako huhifadhi faili za mikutano kwenye Dropbox, OneDrive, iCloud Drive au Google Drive. [Hivi ndivyo inavyofanya kazi](/add-media#shared-folder).
8. **Zoom na OBS Studio**: jibu ndiyo kwa kile ambacho jumba lako hutumia, au uiweke baadaye. [Unahitaji ipi?](/zoom-obs)

Kisha M³ hupakua media ya mikutano inayokuja.

## Onyesha media kwenye TV {#tv}

1. Katika mipangilio ya skrini ya kompyuta, weka TV au projekta **ipanue** eneo-kazi la kompyuta, si kulinakili.
2. Katika M³, bofya kitufe chenye skrini kilicho chini ya dirisha.
3. Chini ya `app:window-type`, chagua `app:full-screen`. Ikiwa kuna zaidi ya skrini mbili, chagua pia skrini ya media.

<AppPicture name="media-display" />

Sasa TV inaonyesha andiko la mwaka. Hilo ndilo ambalo kila mtu huona kati ya kipengele kimoja na kingine.

Ikiwa hakuna kitufe kama hicho, washa [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Ongeza tarehe ambazo M³ haiwezi kujua {#dates}

Kwenye mipangilio, chini ya `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): wiki hiyo, M³ huhamisha mkutano wa katikati ya juma hadi Jumanne, na huacha Funzo la Biblia la Kutaniko na nyimbo za kumalizia.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ hutayarisha picha ya kuonyesha wakati wa Ukumbusho.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): siku au saa mpya za mikutano, kuanzia tarehe hiyo. Kwa wiki moja tu, washa pia `app:meetingScheduleChangeOnce`.

## Ijaribu kabla ya mkutano {#try-it}

1. Fungua siku ya mkutano unaofuata. Media yake inapaswa kuwapo, bila maonyo.
2. Cheza video, na uangalie picha yake kwenye TV na sauti yake jumbani.
3. Onyesha picha, kisha uisimamishe. Andiko la mwaka linapaswa kurudi.
4. Ikiwa mnatumia Zoom, muulize mtu aliye nyumbani kama anaona na kusikia video.

## Zaidi ya kutaniko moja au kompyuta moja {#more}

- **Makutaniko au vikundi kadhaa**: bofya `app:titles.profileSelection` chini kushoto. Kila kimoja kina wasifu wake, wenye mikutano na mipangilio yake.
- **Kompyuta nyingine**: kwenye mipangilio, chini ya `app:advanced`, chagua `app:export-profile-settings`. Kwenye kompyuta ile nyingine, chagua `app:import-profile-settings` katika swali la kwanza.
- **Mipangilio isiyopaswa kubadilishwa**: chini ya `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Kwenye Mac {#mac}

Ili kuwasilisha tovuti, M³ inahitaji ruhusa ya kurekodi skrini. Ikiwa TV inabaki nyeusi unapowasilisha tovuti, ingawa ilifanya kazi kabla ya sasisho:

1. Fungua **System Settings** za Mac, kisha **Privacy & Security**, kisha **Screen Recording**.
2. Ondoa M³ kwenye orodha kwa kitufe cha kutoa, kisha uiongeze tena kwa kitufe cha kujumlisha.
3. Fungua M³ tena.
