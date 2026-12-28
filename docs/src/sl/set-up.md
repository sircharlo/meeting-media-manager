# Nastavitev M³ v kraljestveni dvorani {#set-up}

Nastavitev traja približno deset minut. Pripravi ime svoje občine in najprej poveži televizor ali projektor.

## Namestitev M³ {#install}

[Prenesi M³](/download) na računalnik, ki bo prikazoval multimedijsko vsebino, in ga zaženi. Če več ljudi uporablja ta računalnik s svojimi uporabniškimi računi, namesti M³ za vse uporabnike.

## Odgovori na vprašanja {#first-questions}

M³ ti ob prvem zagonu zastavi nekaj vprašanj. Vse odgovore lahko pozneje spremeniš v [nastavitvah](/settings-guide).

1. **Jezik M³**: jezik gumbov in menijev aplikacije. Lahko se razlikuje od jezika multimedijske vsebine.
2. **Vrsta profila**: za občino izberi `app:regular`. Možnost `app:other` je namenjena zborom ali šolam, kjer vso multimedijsko vsebino dodaš sam.
3. **Tvoja občina**: klikni `app:congregation-lookup` ter vnesi ime občine in kraj. M³ nato samodejno izpolni jezik ter dneve in ure shodov. Če občine ne najde, podatke vnesi ročno.
4. **Jezik multimedijske vsebine**: jezik videoposnetkov, pesmi in slik.
5. **Dnevi in ure shodov**: preveri jih, saj M³ na njihovi podlagi pripravlja multimedijsko vsebino, glasbo in odštevanje.
6. **Videoposnetki pesmi iz pesmarice**: če jih vse preneseš vnaprej, bo multimedijska vsebina za posamezne tedne hitreje pripravljena. To zahteva nekaj dodatnih gigabajtov prostora na disku.
7. **Mapa v skupni rabi**: izberi Da, če tvoja občina shranjuje datoteke za shode v Dropboxu, OneDrivu, iCloud Drivu ali Google Drivu. [Tukaj je opisano, kako to deluje](/add-media#shared-folder).
8. **Zoom in OBS Studio**: izberi Da pri programih, ki jih uporabljate v kraljestveni dvorani, ali pa jih nastavi pozneje. [Katerega potrebuješ?](/zoom-obs)

M³ nato prenese multimedijsko vsebino za prihajajoče shode.

## Prikaz multimedijske vsebine na televizorju {#tv}

1. V nastavitvah zaslona računalnika nastavi televizor ali projektor tako, da **razširi** namizje računalnika, ne pa da ga podvaja.
2. V M³ klikni gumb z ikono zaslona na dnu okna.
3. Pod `app:window-type` izberi `app:full-screen`. Če uporabljaš več kot dva zaslona, izberi tudi zaslon za prikaz multimedijske vsebine.

<AppPicture name="media-display" />

Na televizorju je zdaj prikazan letni stavek. To občinstvo vidi med prikazovanjem posameznih multimedijskih datotek.

Če takšnega gumba ni, vklopi [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Dodaj datume, ki jih M³ ne more poznati {#dates}

V nastavitvah pod `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): v tem tednu M³ prestavi shod med tednom na torek ter izpusti Občinsko preučevanje Biblije in sklepne pesmi.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ pripravi sliko za prikaz med spominsko slovesnostjo.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): novi dnevi ali ure shodov, ki veljajo od izbranega datuma naprej. Če sprememba velja samo en teden, vklopi tudi `app:meetingScheduleChangeOnce`.

## Preizkusi pred shodom {#try-it}

1. Odpri dan naslednjega shoda. Vsa multimedijska vsebina bi morala biti na voljo, brez opozoril.
2. Predvajaj videoposnetek ter preveri sliko na televizorju in zvok v kraljestveni dvorani.
3. Prikaži sliko in jo nato izklopi. Znova bi se moral prikazati letni stavek.
4. Če uporabljaš Zoom, skupaj z nekom, ki je povezan od doma, preveri, ali vidi in sliši videoposnetek.

## Več občin ali računalnikov {#more}

- **Več občin ali skupin**: spodaj levo klikni `app:titles.profileSelection`. Vsaka občina ali skupina ima svoj profil z lastnimi shodi in nastavitvami.
- **Drug računalnik**: v nastavitvah pod `app:advanced` izberi `app:export-profile-settings`. Na drugem računalniku pri prvem vprašanju izberi `app:import-profile-settings`.
- **Nastavitve, ki jih ne bi smeli spreminjati**: pod `app:advanced` izberi [`app:settings-pin-title`](/settings-guide#settings-pin).

## Na Macu {#mac}

Za prikaz spletnega mesta M³ potrebuje dovoljenje za snemanje zaslona. Če televizor med prikazovanjem spletnega mesta ostane črn, čeprav je pred posodobitvijo vse delovalo:

1. Odpri **sistemske nastavitve** Maca, nato **Privacy & Security**, potem pa **Screen Recording**.
2. Odstrani M³ s seznama z gumbom minus, nato ga znova dodaj z gumbom plus.
3. Znova zaženi M³.
