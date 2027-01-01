# Časovnik in tablica {#timer}

M³ lahko meri čas posameznih točk na zaslonu, ki ga vidi govornik, ali na tablici na govorniškem pultu. Časovnik je še v beta različici, zato ga uporabljaj samo, če so to odobrili starešine.

## Vklopi časovnik {#turn-on}

1. V nastavitvah pod `app:meetingTimer` vklopi [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer).
2. Klikni gumb časovnika na dnu okna. Prikaže se seznam točk shoda za izbrani dan.
3. Prikaži okno časovnika. Izberi `app:full-screen` in zaslon, ki ga vidi govornik, ali `app:windowed`, da okno sam postaviš na želeno mesto.

## Merjenje časa med shodom {#time}

- **Za shod med tednom** M³ pridobi točke iz delovnega zvezka za tekoči teden, skupaj z njihovimi naslovi in trajanjem. Če teh podatkov ne more prebrati, te vpraša, koliko točk je v posameznem razdelku, nato pa mednje enakomerno razdeli razpoložljivi čas.
- **Če želiš spremeniti trajanje točke**, uporabi gumba **+** in **−**. Opozorilo te obvesti, kadar seštevek trajanja točk ne ustreza času, dodeljenemu razdelku.
- **Začni meriti čas**, ko se točka začne. Na naslednjo točko lahko preideš z enim klikom.
- **Če želiš imeti seznam točk vedno pred očmi**, vklopi [`app:timerDockedPanel`](/settings-guide#timer-docked-panel). Seznam točk in kontrolniki časovnika bodo nato prikazani na desni strani okna namesto gumba časovnika. Če želiš spremeniti širino plošče, povleci njen rob.
- **Za poseben program** izberi `app:add-custom-part`.

M³ shrani zabeležene čase za vsak dan posebej. Na istem mestu jih lahko izvoziš kot poročilo PDF.

[Nastavitve časovnika](/settings-guide#meeting-timer) omogočajo prilagajanje barv, ure, odštevanja do začetka shoda in ločenega časa za svetovanje.

## Pritegni pozornost predsedujočega {#hand}

Gumb z roko na časovniku prikaže veliko roko na zaslonu, ki ga vidi govornik. M³ jo lahko prikaže tudi samodejno, ko [nekdo v Zoomu dvigne roko](/zoom-obs#raised-hands).

## Uporaba tablice ali telefona {#tablet}

Tablica na govorniškem pultu lahko prikazuje časovnik, odštevanje do začetka shoda, dvignjene roke ter slike in videoposnetke. Ne omogoča pa spreminjanja nastavitev ali upravljanja M³.

1. Poveži tablico v isto omrežje kot računalnik.
2. V nastavitvah pod `app:remoteView` vklopi [`app:remoteViewEnable`](/settings-guide#remote-view-enable).
3. Klikni gumb za oddaljeni prikaz na dnu okna in nato `app:remote-view-pair-open`.
4. S kamero tablice optično preberi kodo ali pa v njenem brskalniku odpri navedeni naslov in vnesi kodo.

M³ si tablico zapomni. Naslednjič samo odpri isto spletno stran.

Če se stran ne odpre, jo morda blokira požarni zid računalnika. M³ te o tem obvesti v istem oknu in lahko v sistemu Windows samodejno omogoči dostop.
