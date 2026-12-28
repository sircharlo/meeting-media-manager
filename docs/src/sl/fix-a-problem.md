# Odpravi težavo {#fix-a-problem}

Spodaj poišči, kaj se dogaja. Med shodom vedno začni s prvim korakom: ta je najhitrejši.

## Nekaj multimedijske vsebine manjka {#media-missing}

1. Klikni gumb z oblakom na dnu okna in nato `app:refresh-all-meeting-media`.
2. Če imaš datoteko, jo povleci na seznam ali pa v meniju manjkajoče datoteke izberi `app:locate-missing-media`.
3. Preveri internetno povezavo računalnika.
4. V nastavitvah preveri [`app:lang`](/settings-guide#meeting-language) in dneve shodov. Če multimedijske vsebine v tvojem jeziku pogosto ni, izberi [`app:langFallback`](/settings-guide#fallback-language).

Multimedijska vsebina za poznejše tedne morda še ni objavljena. M³ jo znova poišče vsakič, ko ga odpreš.

**Če na seznamu ni nečesa, kar si pričakoval**, je morda skrito: izberi `app:extra-media` in nato `app:show-hidden-media`. Med obiskom okrajnega nadzornika so nekatere datoteke namenoma izpuščene. Multimedijsko vsebino za javni govor [dodaš sam](/add-media#public-talk).

## Na televizorju ni ničesar ali pa je nekaj napačnega {#tv}

1. Klikni gumb z zaslonom na dnu okna. Če vidiš gumb `app:show-media-display`, ga klikni.
2. **Multimedijska vsebina je na napačnem zaslonu**: na istem mestu izberi drugega.
3. **Zaslona ni mogoče izbrati**: računalnik vidi samo enega. Preveri kabel in ali je televizor vklopljen, nato računalnik nastavi tako, da **razširi** namizje. V sistemu Windows pritisni **Windows+P**.
4. **Televizor prikazuje namizje računalnika**: multimedijski zaslon je skrit ali pa je v oknu. Izberi `app:full-screen`.
5. **Televizor je črn ali utripa**: pod [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) izberi drug način, nato znova zaženi M³.
6. **Črn je samo med predstavitvijo spletnega mesta, v računalniku Mac**: [znova daj M³ dovoljenje](/set-up#mac).

## V dvorani ni zvoka {#hall-sound}

1. Preveri glasnost računalnika in mešalne mize.
2. V nastavitvah zvoka v računalniku izberi izhod, ki vodi do mešalne mize. Ko priključiš televizor, se ta pogosto spremeni.
3. Po spremembi izhoda znova zaženi M³.

## Tisti na Zoomu ne vidijo multimedijske vsebine {#zoom-picture}

- **Z Upraviteljem Zoom shoda**: klikni njegov gumb na dnu okna in nato `app:zoom-check-test-again`. M³ pove, kaj je narobe.
- **Z bližnjico za deljenje**: ustavi deljenje v Zoomu, ustavi multimedijsko vsebino v M³ in jo nato znova predvajaj. Bližnjica mora biti v obeh programih enaka, v Zoomu pa mora biti zanjo vklopljena možnost **Global shortcut**. V računalniku Mac [mora tudi macOS dovoliti, da M³ pritiska tipke](/zoom-obs#zoom-shortcut).
- **S programom OBS Studio**: preveri, ali je v Zoomu izbrana kamera **OBS Virtual Camera** in ali je zagnana v programu OBS Studio.

## Tisti na Zoomu ne slišijo multimedijske vsebine {#zoom-sound}

1. Če multimedijsko vsebino deli Zoom, ustavi deljenje, ga znova začni in vklopi **Share sound**.
2. Če multimedijsko vsebino prikazuje OBS Studio, mora zvok priti prek mikrofona v Zoomu. [Tukaj izveš, zakaj in kaj storiti](/zoom-obs#sound).
3. Če zvok slišijo slabo ali v presledkih, v Zoomovih nastavitvah izberi **Original sound for musicians** pod **Audio**.

## M³ se ne more povezati s programom OBS Studio {#obs}

1. Odpri OBS Studio. Če se M³ ne poveže v nekaj sekundah, klikni gumb OBS Studio na dnu okna M³, da poskusi znova.
2. V programu OBS Studio odpri **Tools** in nato **WebSocket Server Settings**. Strežnik mora biti vklopljen.
3. Primerjaj njegova vrata in geslo s tistimi [v nastavitvah M³](/settings-guide#settings-guide-obs-integration).
4. Če se prizori ne preklapljajo, jih v nastavitvah M³ znova izberi. Morda so bili preimenovani ali izbrisani.

## Videoposnetek ali zvočna datoteka se ne predvaja {#wont-play}

Nekatere datoteke iz telefonov so v obliki, ki je ne more predvajati vsak računalnik. V meniju datoteke izberi `app:convert-media-to-play`.

Če je datoteka v mapi v oblaku, je morda še ni v računalniku. V storitvi OneDrive, Dropbox, iCloud Drive ali Google Drive nastavi, da je na voljo brez povezave.

## M³ se po posodobitvi ne odpre {#update}

Posodobitev se je verjetno ustavila na pol poti, na primer zato, ker je bil računalnik izklopljen. Tvoje nastavitve so še vedno tam.

1. Znova [prenesi M³](/download).
2. Zaženi namestitveni program. Popravi M³ in ohrani tvoje nastavitve.

**M³ pred tem ne odstrani**: s tem se izbrišejo njegove nastavitve.

Če računalnik nima povezave z internetom, je namestitveni program običajno še vedno v njem. V sistemu Windows pritisni **Windows+R**, vpiši `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, nato v mapi, ki se odpre, zaženi namestitveni program.

## Protivirusni program blokira M³ {#antivirus}

Protivirusni program včasih odstrani datoteke, ki jih M³ potrebuje za upravljanje Zooma, ali ustavi njegovo posodobitev. V protivirusnem programu dovoli M³, nato ga znova namesti čez obstoječo različico.

## M³ deluje počasi {#slow}

1. Zapri programe, ki jih ne potrebuješ, predvsem brskalnik.
2. Naj se prenosi končajo pred shodom: M³ odpri prej.
3. Izberi nižjo vrednost za [`app:maxRes`](/settings-guide#maximum-resolution).
4. Preveri, da disk ni poln. Nekaj prostora sprostiš v nastavitvah z gumbom `app:remove-unused-cache`.
5. Izklopi možnost [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Pozabil si kodo PIN za nastavitve {#pin}

To naj naredi samo nekdo, ki sme spreminjati nastavitve M³.

1. Trikrat vnesi napačno kodo PIN, nato izberi `app:settings-pin-forgot`. M³ prikaže mapo v tem računalniku. To okno pusti odprto.
2. Pojdi v to mapo in odpri datoteko `M3 settings PIN reset code.txt`.
3. Kodo iz nje vpiši v M³.

M³ odstrani kodo PIN in izbriše datoteko. Novo kodo PIN lahko nastaviš v razdelku `app:advanced`.

## Kaj drugega {#report}

1. Klikni logotip M³ zgoraj levo in nato `app:debug-package`. Razvijalcem pove, kaj je M³ počel, ne vsebuje pa ničesar, kar bi identificiralo tebe ali tvojo občino. Preden ga pošlješ, si ga lahko ogledaš. M³ ti nato da kratko kodo.
2. Klikni `app:debug-package-report-on-github`. Opiši, kaj se je zgodilo in kaj si pričakoval.

Lahko tudi [prebereš, kaj so vprašali drugi](https://github.com/sircharlo/meeting-media-manager/discussions).
