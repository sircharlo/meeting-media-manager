# Zoom in OBS Studio {#zoom-obs}

M³ lahko multimedijsko vsebino hkrati prikazuje na televizorju in udeležencem, ki shod spremljajo prek Zooma. Način je odvisen od tega, kaj uporabljate v kraljestveni dvorani.

## Katero možnost potrebujete? {#which}

- **Samo Zoom v sistemu Windows**: uporabi [Upravitelja Zoom shodov](#zoom-manager). Ta deli sliko in zvok ter poskrbi za upravljanje Zooma pred shodom, med njim in po njem.
- **Samo Zoom na Macu**: Uporabi [Upravitelja Zoom shodov](#zoom-manager) za deljenje multimedijske vsebine in upravljanje Zooma med shodom ali pa uporabi [bližnjico za deljenje zaslona](#zoom-shortcut).
- **Samo Zoom v Linuxu**: uporabi [bližnjico za deljenje zaslona](#zoom-shortcut).
- **OBS Studio pošilja videoposnetek iz kraljestvene dvorane v Zoom**: [poveži M³ z OBS Studiem](#obs). Ta namesto tebe preklaplja med prizori, vendar ne prenaša zvoka.
- **Uporabljate OBS Studio, vendar se videoposnetki v Zoomu ne predvajajo tekoče ali so brez zvoka**: uporabi oba programa. [OBS Studio prikazuje slike, Zoom pa deli videoposnetke](#both).

Če ni nikogar v kraljestveni dvorani, morda ne potrebuješ nobene od teh možnosti. Glej razdelek [Ko so vsi na Zoomu](/everyone-on-zoom).

## Upravitelj Zoom shodov {#zoom-manager}

V sistemih Windows in macOS lahko M³ namesto tebe upravlja gumbe v Zoomu: odpre shod, vklopi mikrofon in kamero, ob začetku shoda utiša vse udeležence, jim pozneje dovoli, da si znova vklopijo mikrofon, deli multimedijsko vsebino in te obvešča o dvignjenih rokah. Samodejno razporejanje oken je na voljo samo v sistemu Windows. Ko Zoom na Macu prvič deli zvok, bo morda zahteval skrbniško geslo za namestitev zvočne naprave. To je nova funkcija, ki je še v beta različici.

1. Odpri Zoom shod svoje občine in se prijavi kot gostitelj.
2. V nastavitvah pod `app:integrations` vklopi [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Sledi navodilom pomočnika. Skupaj s tabo preizkusi vse funkcije, nato pa te vpraša, katera opravila naj M³ izvaja namesto tebe.

Pred vsakim shodom lahko M³ preveri, ali vse še vedno deluje. Če kaj ne deluje, te o tem obvesti in upravljanje Zooma prepusti tebi. Medtem ko M³ klika gumbe v Zoomu, se ne dotikaj miške: traja le nekaj sekund.

Ko se Zoom posodobi ali se spremeni njegov jezik, te lahko M³ prosi, da znova opraviš nastavitev s pomočnikom.

## Deljenje zaslona z bližnjico {#zoom-shortcut}

M³ lahko v katerem koli operacijskem sistemu uporabi Zoomovo tipkovno bližnjico za začetek in ustavitev deljenja zaslona:

1. V nastavitvah Zooma pod **Keyboard Shortcuts** poišči bližnjico za začetek in ustavitev deljenja zaslona. Zanjo vklopi **Global shortcut**.
2. V nastavitvah M³ pod `app:integrations` vklopi [`app:zoomEnable`](/settings-guide#enable-zoom) in vnesi isto bližnjico.
3. Predvajaj videoposnetek. Ob prvi uporabi te Zoom vpraša, kaj želiš deliti: izberi zaslon ali okno, ki prikazuje multimedijsko vsebino, in vklopi **Share Sound**.

V računalniku Mac mora tudi macOS dovoliti, da M³ pritiska tipke v drugih programih. Če se v Zoomu nič ne zgodi, odpri **System Settings** in nato **Privacy & Security**:

- **macOS 27.3 in novejši**: odpri **System & App Protection Override**, klikni **+**, dodaj Meeting Media Manager, klikni **Choose Apps** in izberi Zoom.
- **macOS od 27.0 do 27.2**: odpri **Device Control and Data Access** in vklopi Meeting Media Manager.
- **macOS 26 in starejši**: odpri **Accessibility** in vklopi Meeting Media Manager.

Nato zapri M³ in ga znova odpri.

Med shodom prepusti ustavitev deljenja zaslona aplikaciji M³. Če deljenje ročno ustaviš v Zoomu, M³ tega ne zazna, zato se ob naslednji multimedijski datoteki zgodi nasprotno od pričakovanega.

## OBS Studio {#obs}

1. V programu OBS Studio odpri **Tools** in nato **WebSocket Server Settings**. Vklopi strežnik ter kopiraj njegova vrata in geslo. Ničesar ni treba nameščati, saj je ta funkcija del OBS Studia od različice 28 naprej.
2. V OBS Studiu pripravi vsaj dva prizora: enega, ki prikazuje oder v kraljestveni dvorani, in drugega, ki zajema okno z multimedijsko vsebino iz M³.
3. V nastavitvah M³ pod `app:integrations` vklopi možnost [`app:obsEnable`](/settings-guide#enable-obs). Vnesi vrata in geslo.
4. Izberi prizore. Ko se začne predvajanje multimedijske vsebine, M³ preklopi na prizor z multimedijsko vsebino, nato pa se vrne na prizor z odrom.

Če želiš sliko najprej prikazati v kraljestveni dvorani, v Zoomu pa šele, ko se sam odločiš, vklopi [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Zvok videoposnetkov {#sound}

- **Ko Zoom deli multimedijsko vsebino**, deli tudi zvok, če je v Zoomovem oknu za deljenje vklopljena možnost **Share sound**.
- **Ko multimedijsko vsebino prikazuje OBS Studio**, Zoom dobi sliko brez zvoka, podobno kot pri kateri koli kameri. Zvok mora v Zoom prihajati prek mikrofonskega vhoda. Običajno se tja pošilja iz mešalne mize v kraljestveni dvorani.

Če udeleženci v Zoomu glasbo slišijo slabo ali prekinjeno, jo Zoom morda obravnava kot šum. V nastavitvah Zooma pod **Audio** izberi **Original sound for musicians**. Zoom si to izbiro zapomni.

Če udeleženci zvok slišijo dvakrat ali z odmevom, vklopi [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) ali pa med predvajanjem videoposnetkov v Zoomu utišaj mikrofon kraljestvene dvorane.

## Uporaba obeh programov skupaj {#both}

Ko je M³ povezan z OBS Studiem in nastavljen za deljenje multimedijske vsebine v Zoomu, vklopi možnost [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). OBS Studio bo nato prikazoval slike, Zoom pa bo delil videoposnetke skupaj z njihovim zvokom.

## Ko ima nekdo točko prek Zooma {#remote-part}

Zoomovo okno je na televizorju pripravljeno za prikaz, vendar ga prekriva multimedijski zaslon. Prikaže se, ko skriješ multimedijski zaslon.

1. Pred shodom te M³ vpraša, ali bo kdo imel točko prek Zooma. Odgovori z da in izberi ustrezne točke.
2. M³ prikaže Zoomovo okno na televizorju v celozaslonskem načinu.
3. Ko se točka začne, klikni `app:zoom-on-tv-show` ob njenem naslovu na seznamu multimedijske vsebine. Pri javnem govoru ali Preučevanju Stražnega stolpa je gumb ob naslovu razdelka. Na televizorju se prikaže Zoom, oranžna vrstica na dnu okna M³ pa te o tem obvesti.
4. Ko se točka konča, klikni `app:show-media-display` ob naslovu ali v oranžni vrstici.

Če predvajaš sliko ali videoposnetek, ki spada k tej točki, se na televizorju prikaže ta vsebina, nato pa se znova prikaže Zoom. Če predvajaš pesem ali multimedijsko vsebino druge točke, se točka prek Zooma šteje za končano.

[Preizkusi delovanje v svojem brskalniku](/zoom-display-setup-demo), da vidiš, kako to poteka.

Ko je Zoom nastavljen v M³, ima vsaka točka ta gumb, tudi če nima multimedijske vsebine. Zato ga lahko uporabiš tudi za točko, ki je nisi izbral. Če v tvoji občini nihče ne predstavlja točk prek Zooma, izklopi `app:zoomDisplaySetupHelp`. Gumbi se bodo nato prikazovali samo na dneve, za katere si izbral takšne točke. Če želiš izbrati točke za kateri koli dan, izberi `app:extra-media` in nato `app:zoom-parts`.

Če se tik pred shodom izkaže, da bo govornik sodeloval prek Zooma, Zoomovo okno pa še ni pripravljeno za prikaz na televizorju, izberi `app:extra-media` in nato `app:zoom-display-setup-run-again`.

Ta funkcija najbolje deluje z dvema Zoomovima oknoma. V nastavitvah Zooma nastavi **Meeting window view** na **Dual window**.

## Dvignjene roke {#raised-hands}

Z Upraviteljem Zoom shodov te lahko M³ obvesti, kdo je dvignil roko, ti omogoči, da udeležencu z enim klikom vklopiš mikrofon, nato pa ga znova utišaš in spustiš njegovo roko. Vklopi možnost [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Imena udeležencev se lahko prikažejo tudi na [časovniku in tablici](/timer) na odru.

M³ dvignjene roke prebere z Zoomovega seznama udeležencev, zato naj bosta okno Zooma in ta seznam odprta. Okno lahko ostane za M³. Če Zoom pomanjšaš ali seznam zapreš, M³ to pusti tako in ti sporoči, da ne vidi dvignjenih rok.
