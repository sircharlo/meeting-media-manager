# Kasuta koosolekul {#run-a-meeting}

Mida teha enne koosolekut, selle ajal ja pärast seda, õiges järjekorras.

## Enne koosolekut {#before}

Ava M³ piisavalt vara, näiteks pool tundi enne koosolekut, et jõuaksid puuduva korda teha. See avaneb koosoleku päeva peal.

1. **Vaata loend üle.** Iga elemendi juures on selle pilt ja esitusnupp. Kui M³ ütleb, et midagi on puudu, [vaata siit, mida teha](/fix-a-problem#media-missing).
2. **Vaata telerit.** Seal peaks olema aastatekst.
3. **Lase muusikal mängida.** Taustamuusika hakkab enne koosolekut ise mängima ja lõpeb vahetult enne koosoleku algust. Akna allosas olev muusikanupp näitab, kui palju aega on jäänud.
4. **Käi kontrollnimekiri läbi.** M³ näitab paneeli, kus on kirjas, mida on enne koosolekut veel vaja teha. Saad [selle ülesandeid muuta](/settings-guide#before-after-meeting-quick-actions), et need sobiksid sinu saaliga.

## Näita midagi {#show}

Klõpsa elemendi esitusnuppu. See ilmub kohe telerisse.

<AppPicture name="main-window" />

- **Video või laulu** lõppedes tuleb aastatekst tagasi. Kui tahad selle varem lõpetada, klõpsa peatamisnuppu.
- **Pilt** jääb ekraanile, kuni sa selle peatad või järgmist elementi näitad.
- **Pildi suurendamiseks** kasuta selle pisipildil olevaid nuppe või hoia all klahvi **Ctrl** ja keera hiireratast. Seejärel lohista pisipilti, et pilti liigutada.

Kui tahad klaviatuuriga ühelt elemendilt teisele liikuda ning meediat esitada, pausile panna ja peatada, lülita sisse [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) ja vali klahvid. Need töötavad ka siis, kui ees on mõni muu programm.

## Peida meediaaken {#hide}

Kui tahad teleris näidata seda, mis on M³ taga, näiteks Zoomi akent, klõpsa akna allosas ekraani kujutisega nuppu ja siis `app:hide-media-display`. Sama nupuga saad aastateksti tagasi tuua.

Kui keegi esitab oma osa Zoomi kaudu, [saab M³ rohkem aidata](/zoom-obs#remote-part).

## Esitle veebisaiti {#website}

1. Klõpsa vasakul `app:titles.presentWebsite`.
2. Klõpsa `app:open-website`. Veebisait avaneb eraldi aknas, mida näed ainult sina.
3. Mine lehele, mida sul on vaja.
4. Klõpsa `app:start-mirroring`. Teler näitab nüüd seda akent koos suure kursoriga, mida on lihtne jälgida.
5. Kui oled lõpetanud, klõpsa `app:stop-mirroring`.

Esitleda saab ainult Jehoova tunnistajate ametlikku veebisaiti.

## Pärast koosolekut {#after}

Pärast lõpupalvet lülita muusika uuesti sisse nupuga, mida M³ näitab, või akna allosas oleva muusikanupuga. Teine kontrollnimekiri aitab sul saali korda jätta.

## Salvesta koosolek {#record}

M³ ise ei salvesta, kuid see saab käivitada ja peatada programmi, mis seda teeb:

- **OBS Studio**: lülita sisse [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls).
- **Mõni muu programm**: lülita sisse [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration) ja sisesta kiirklahvid, mis selle käivitavad ja peatavad.
