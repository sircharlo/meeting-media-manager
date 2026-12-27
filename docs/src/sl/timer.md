# Časovnik in tablica {#timer}

M³ lahko meri čas posameznih točk na zaslonu, ki ga vidi govornik, ali na tablici na govorniškem pultu. Časovnik je še v beta različici, zato ga uporabljaj samo, če so to odobrili starešine.

## Vklopi časovnik {#turn-on}

1. V nastavitvah pod `app:meetingTimer` vklopi [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer).
2. Klikni gumb časovnika na dnu okna. Prikaže se seznam točk shoda za izbrani dan.
3. Prikaži okno časovnika. Izberi `app:full-screen` in zaslon, ki ga vidi govornik, ali `app:windowed`, da okno sam postaviš na želeno mesto.

## Merjenje časa med shodom {#time}

- **Za shod med tednom** določi, koliko točk vsebuje posamezen razdelek. M³ mednje razdeli razpoložljive minute.
- **Če želiš spremeniti trajanje točke**, uporabi gumba **+** in **−**. Opozorilo te obvesti, kadar seštevek trajanja točk ne ustreza času, dodeljenemu razdelku.
- **Začni meriti čas**, ko se točka začne. Na naslednjo točko lahko preideš z enim klikom.
- **Če želiš imeti seznam točk vedno pred očmi**, vklopi [`app:timerDockedPanel`](/settings-guide#timer-docked-panel). Seznam bo nato stalno prikazan na desni strani okna.
- **Za poseben program** izberi `app:add-custom-part`.

M³ shrani zabeležene čase za vsak dan posebej. Na istem mestu jih lahko izvoziš kot poročilo PDF.

[Nastavitve časovnika](/settings-guide#meeting-timer) omogočajo prilagajanje barv, ure, odštevanja do začetka shoda in ločenega časa za svetovanje.

## Pritegni pozornost predsedujočega {#hand}

Gumb z roko na časovniku prikaže veliko roko na zaslonu, ki ga vidi govornik. M³ jo lahko prikaže tudi samodejno, ko [nekdo v Zoomu dvigne roko](/zoom-obs#raised-hands).

## Uporaba tablice ali telefona {#tablet}

Tablica na govorniškem pultu lahko prikazuje časovnik, odštevanje do začetka shoda, dvignjene roke ter slike in videoposnetke. Ne omogoča pa spreminjanja nastavitev ali upravljanja M³.

1. Poveži tablico v isto omrežje kot računalnik.
2. In the settings, under `app:remoteView`, turn on [`app:remoteViewEnable`](/settings-guide#remote-view-enable).
3. Click the remote view button at the bottom of the window, then `app:remote-view-pair-open`.
4. Scan the code with the tablet's camera, or open the address in its browser and type the code.

M³ remembers the tablet: next time, just open the same page.

If the page doesn't open, the computer's firewall may be blocking it. M³ says so in the same window, and can allow it for you on Windows.
