# Ayusin ang isang problema {#fix-a-problem}

Hanapin sa ibaba ang nakikita mo. Kapag may pulong, magsimula sa unang hakbang para sa bawat problema: ito ang pinakamabilis.

## May kulang na media {#media-missing}

1. I-click ang button na may ulap sa ibaba ng window, saka ang `app:refresh-all-meeting-media`.
2. Kung nasa iyo ang file, i-drag ito sa listahan, o piliin ang `app:locate-missing-media` sa menu ng item.
3. Suriin ang Internet connection ng computer.
4. Sa mga setting, suriin ang [`app:lang`](/settings-guide#meeting-language) at ang mga araw ng pulong ninyo. Kung madalas na walang available na media sa wika mo, pumili ng [`app:langFallback`](/settings-guide#fallback-language).

Baka hindi pa inilalabas ang media para sa susunod na mga linggo. Hinahanap uli ito ng M³ tuwing bubuksan ito.

**Kung wala sa listahan ang isang item na inaasahan mo**, baka nakatago ito: piliin ang `app:extra-media`, saka ang `app:show-hidden-media`. Kapag dumadalaw ang tagapangasiwa ng sirkito, sadyang hindi isinasama ang ilang item. [Ikaw ang magdadagdag](/add-media#public-talk) ng media ng pahayag pangmadla.

## Walang lumalabas sa TV, o mali ang lumalabas {#tv}

1. I-click ang button na may screen sa ibaba ng window. Kung makita mo ang `app:show-media-display`, i-click ito.
2. **Nasa maling screen ang media**: piliin ang kabilang screen sa lugar ding iyon.
3. **Hindi ka makapili ng screen**: isa lang ang nakikita ng computer. Tingnan ang cable at kung naka-on ang TV, saka i-set ang computer para i-**extend** ang desktop nito. Sa Windows, pindutin ang **Windows+P**.
4. **Desktop ng computer ang nasa TV**: nakatago ang media display, o naka-window ito. Piliin ang `app:full-screen`.
5. **Itim o kumukurap ang TV**: pumili ng ibang mode sa [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), saka i-restart ang M³.
6. **Itim lang ito kapag ipinapakita mo ang website, sa Mac**: [ibigay uli sa M³ ang pahintulot nito](/set-up#mac).

## Walang tunog sa Kingdom Hall {#hall-sound}

1. Tingnan ang volume ng computer at ng sound mixer.
2. Sa sound settings ng computer, piliin ang output na papunta sa sound mixer. Madalas itong nagbabago kapag nagkonekta ng TV.
3. I-restart ang M³ pagkatapos baguhin ang output.

## Hindi makita ng mga nasa Zoom ang media {#zoom-picture}

- **Kung gamit ang Zoom Meeting Manager**: i-click ang button nito sa ibaba ng window, saka ang `app:zoom-check-test-again`. Sasabihin ng M³ kung ano ang mali.
- **Kung gamit ang shortcut para sa pagse-share**: ihinto ang pagse-share sa Zoom, ihinto ang media sa M³, saka i-play uli ito. Dapat na pareho ang shortcut sa dalawa, at dapat na naka-on ang **Global shortcut** sa Zoom. Sa Mac, [kailangan ding payagan ng macOS ang M³ na pumindot ng mga key](/zoom-obs#zoom-shortcut).
- **Kung gamit ang OBS Studio**: tiyaking **OBS Virtual Camera** ang camera ng Zoom, at na sinimulan na ito sa OBS Studio.

## Hindi marinig ng mga nasa Zoom ang media {#zoom-sound}

1. Kung Zoom ang nagse-share ng media, ihinto ang pagse-share, simulan uli ito, at i-on ang **Share sound**.
2. Kung OBS Studio ang nagpapakita ng media, kailangang manggaling ang tunog sa mikropono ng Zoom. [Ito ang dahilan, at ang dapat gawin](/zoom-obs#sound).
3. Kung pangit o putol-putol ang naririnig nila, piliin ang **Original sound for musicians** sa mga setting ng Zoom, sa ilalim ng **Audio**.

## Hindi makakonekta ang M³ sa OBS Studio {#obs}

1. Buksan ang OBS Studio. Kung hindi kumonekta ang M³ sa loob ng ilang segundo, i-click ang button ng OBS Studio sa ibaba ng window ng M³: susubukan nito uli.
2. Sa OBS Studio, buksan ang **Tools**, saka ang **WebSocket Server Settings**. Dapat na naka-on ang server.
3. Ihambing ang port at password nito sa nasa [mga setting ng M³](/settings-guide#settings-guide-obs-integration).
4. Kung hindi nagpapalit ang mga scene, piliin uli ang mga ito sa mga setting ng M³. Baka pinalitan ang pangalan ng mga ito o na-delete.

## Ayaw mag-play ng isang video o audio file {#wont-play}

May mga file mula sa phone na nasa format na hindi kayang i-play ng lahat ng computer. Piliin ang `app:convert-media-to-play` sa menu ng item.

Kung nasa cloud folder ang file, baka wala pa ito sa computer. Sa OneDrive, Dropbox, iCloud Drive, o Google Drive, gawin itong available offline.

## Hindi bumubukas ang M³ pagkatapos ng update {#update}

Malamang na naputol ang update, halimbawa dahil na-off ang computer. Naroon pa rin ang mga setting mo.

1. [I-download](/download) uli ang M³.
2. Patakbuhin ang installer. Aayusin nito ang M³ at mananatili ang mga setting mo.

**Huwag munang i-uninstall ang M³**: mabubura ang mga setting nito.

Kung hindi maka-online ang computer, kadalasan ay naroon pa rin ang installer. Sa Windows, pindutin ang **Windows+R**, ilagay ang `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, saka patakbuhin ang installer sa folder na bubukas.

## Bina-block ng antivirus ang M³ {#antivirus}

Kung minsan, inaalis ng antivirus ang mga file na kailangan ng M³ para makontrol ang Zoom, o pinipigilan nito ang pag-update ng M³. Payagan ang M³ sa antivirus, saka i-install uli ito nang hindi inaalis ang bersiyong mayroon ka.

## Mabagal ang M³ {#slow}

1. Isara ang mga program na hindi mo kailangan, lalo na ang browser.
2. Hayaang matapos ang mga download bago ang pulong: buksan nang mas maaga ang M³.
3. Pumili ng mas mababang [`app:maxRes`](/settings-guide#maximum-resolution).
4. Tiyaking hindi puno ang disk. Sa mga setting, makakabawas sa nagagamit na espasyo ang `app:remove-unused-cache`.
5. I-off ang [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Nakalimutan mo ang PIN ng mga setting {#pin}

Ang may pahintulot lang na magbago ng mga setting ng M³ ang dapat gumawa nito.

1. Maglagay ng maling PIN nang tatlong beses, saka piliin ang `app:settings-pin-forgot`. Magpapakita ang M³ ng isang folder sa computer na ito. Hayaang nakabukas ang window na iyon.
2. Pumunta sa folder na iyon at buksan ang file na `M3 settings PIN reset code.txt`.
3. I-type sa M³ ang code na naroon.

Aalisin ng M³ ang PIN at ide-delete nito ang file. Puwede kang mag-set ng bagong PIN sa ilalim ng `app:advanced`.

## Iba pang problema {#report}

1. I-click ang logo ng M³ sa itaas na kaliwa, saka ang `app:debug-package`. Sinasabi nito sa mga developer kung ano ang ginagawa ng M³, nang walang anumang magpapakilala sa iyo o sa kongregasyon mo. Puwede mo itong tingnan bago mo ipadala. Pagkatapos, bibigyan ka ng M³ ng maikling code.
2. I-click ang `app:debug-package-report-on-github`. Ilarawan kung ano ang nangyari at kung ano ang inaasahan mo.

Puwede mo ring [basahin ang mga itinanong ng iba](https://github.com/sircharlo/meeting-media-manager/discussions).
