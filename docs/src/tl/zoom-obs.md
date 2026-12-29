# Zoom at OBS Studio {#zoom-obs}

Kayang ipakita ng M³ ang media sa mga dumadalo sa Zoom kasabay ng pagpapakita nito sa TV. Depende ang paraan sa ginagamit sa Kingdom Hall ninyo.

## Alin ang kailangan mo? {#which}

- **Zoom lang, sa Windows**: gamitin ang [Zoom Meeting Manager](#zoom-manager). Ito ang nagse-share ng video at tunog, at ito rin ang bahala sa Zoom bago, habang, at pagkatapos ng pulong.
- **Zoom lang, sa Mac**: gamitin ang [Zoom Meeting Manager](#zoom-manager) para i-share ang media at asikasuhin ang Zoom bago, habang, at pagkatapos ng pulong, o ang [shortcut para sa pagse-share](#zoom-shortcut).
- **Zoom lang, sa Linux**: gamitin ang [shortcut para sa pagse-share](#zoom-shortcut).
- **OBS Studio ang nagpapadala ng video ng Kingdom Hall sa Zoom**: [ikonekta ang M³ sa OBS Studio](#obs). Ito ang magpapalit ng mga scene para sa iyo, pero hindi nito ipinapadala ang tunog.
- **OBS Studio, pero putol-putol o walang tunog ang mga video sa Zoom**: gamitin ang dalawa. [OBS Studio ang nagpapakita ng mga larawan at Zoom ang nagse-share ng mga video](#both).

Kung walang tao sa Kingdom Hall, baka hindi mo kailangan ang alinman dito: tingnan ang [Kapag nasa Zoom ang lahat](/everyone-on-zoom).

## Zoom Meeting Manager {#zoom-manager}

Sa Windows at macOS, kaya ng M³ na pindutin ang mga button ng Zoom para sa iyo: buksan ang meeting, i-on ang mikropono at camera, i-mute ang lahat kapag nagsimula ang pulong, payagan silang mag-unmute pagkatapos, i-share ang media, at sabihin sa iyo kapag may nagtaas ng kamay. Sa Windows lang puwedeng ayusin ang mga window. Sa unang pagse-share ng Zoom ng tunog sa Mac, baka hingin nito ang administrator password ng Mac para ma-install ang audio device nito. Bago ito at beta pa.

1. Buksan sa Zoom ang meeting ng kongregasyon mo, bilang host nito.
2. Sa mga setting, sa ilalim ng `app:integrations`, i-on ang [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Sundin ang assistant. Susubukan nito ang lahat kasama mo, saka itatanong kung ano ang dapat gawin ng M³.

Bago ang bawat pulong, puwedeng tingnan ng M³ kung gumagana pa ang lahat. Kung may hindi gumagana, sasabihin nito kung ano, at ikaw na ang bahala sa Zoom. Habang pinipindot ng M³ ang mga button ng Zoom, huwag galawin ang mouse: ilang segundo lang ito.

Kapag na-update ang Zoom o binago ang wika nito, baka hilingin ng M³ na ulitin mo ang mga hakbang ng assistant.

## Mag-share gamit ang shortcut {#zoom-shortcut}

Sa anumang system, kayang pindutin ng M³ ang shortcut ng Zoom para simulan at ihinto ang pagse-share:

1. Sa mga setting ng Zoom, sa ilalim ng **Keyboard shortcuts**, hanapin ang nagsisimula at naghihinto ng pagse-share ng screen. I-on ang **Global shortcut** para dito.
2. Sa mga setting ng M³, sa ilalim ng `app:integrations`, i-on ang [`app:zoomEnable`](/settings-guide#enable-zoom) at ilagay ang shortcut ding iyon.
3. Mag-play ng video. Sa unang pagkakataon, itatanong ng Zoom kung ano ang ise-share: piliin ang screen o window na nagpapakita ng media, at i-on ang **Share sound**.

Sa Mac, kailangan ding payagan ng macOS ang M³ na pumindot ng mga key sa ibang program. Kung walang nangyayari sa Zoom, buksan ang **System Settings**, pagkatapos ang **Privacy & Security**:

- **macOS 27.3 at mas bago**: buksan ang **System & App Protection Override**, i-click ang **+**, idagdag ang Meeting Media Manager, i-click ang **Choose Apps**, at piliin ang Zoom.
- **macOS 27.0 hanggang 27.2**: buksan ang **Device Control and Data Access** at i-on ang Meeting Media Manager.
- **macOS 26 at mas luma**: buksan ang **Accessibility** at i-on ang Meeting Media Manager.

Pagkatapos, isara ang M³ at buksan ulit ito.

Habang nagpupulong, hayaang M³ ang maghinto ng pagse-share. Kung ikaw mismo ang maghihinto nito sa Zoom, hindi iyon malalaman ng M³, at kabaligtaran ng inaasahan mo ang mangyayari sa susunod na item.

## OBS Studio {#obs}

1. Sa OBS Studio, buksan ang **Tools**, saka ang **WebSocket Server Settings**. I-on ang server at kopyahin ang port at password nito. Walang kailangang i-install: bahagi na ito ng OBS Studio mula noong bersiyon 28.
2. Sa OBS Studio, dapat na may di-bababa sa dalawang scene: isa na nagpapakita ng stage, at isa na kumukuha sa media window ng M³.
3. Sa mga setting ng M³, sa ilalim ng `app:integrations`, i-on ang [`app:obsEnable`](/settings-guide#enable-obs). Ilagay ang port at ang password.
4. Piliin ang mga scene. Pupunta ang M³ sa scene ng media kapag may nagpe-play, saka babalik sa stage.

Para maipakita muna ang isang larawan sa Kingdom Hall, at sa Zoom kapag gusto mo na, i-on ang [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Ang tunog ng mga video {#sound}

- **Kapag Zoom ang nagse-share ng media**, sine-share din nito ang tunog, basta naka-on ang **Share sound** sa window ng Zoom para sa pagse-share.
- **Kapag OBS Studio ang nagpapakita ng media**, video na walang tunog ang natatanggap ng Zoom, gaya ng mula sa anumang camera. Dapat dumaan ang tunog sa mikropono ng Zoom: karaniwan nang ang sound mixer ng Kingdom Hall ang nagpapadala nito roon.

Kung pangit o putol-putol ang musikang naririnig ng mga nasa Zoom, itinuturing itong ingay ng Zoom. Sa mga setting ng Zoom, sa ilalim ng **Audio**, piliin ang **Original sound for musicians**. Tatandaan ng Zoom ang napili mo.

Kung dalawang beses nila itong naririnig o may echo, i-on ang [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), o i-mute sa Zoom ang mikropono ng Kingdom Hall habang may video.

## Pagsamahin ang dalawa {#both}

Kapag nakakonekta na ang M³ sa OBS Studio at naka-set up nang mag-share sa Zoom, i-on ang [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). OBS Studio na ang magpapakita ng mga larawan, at Zoom ang magse-share ng mga video kasama ang tunog ng mga ito.

## Kapag may bahagi ang isang nasa Zoom {#remote-part}

Naghihintay sa TV ang window ng Zoom, sa likod ng media display. Kapag itinago ang media display, makikita ito.

1. Bago ang pulong, itatanong ng M³ kung may gaganap ng bahagi mula sa Zoom. Sumagot ng oo, at piliin ang mga bahagi.
2. Gagawing full-screen ng M³ sa TV ang window ng Zoom.
3. Kapag nagsimula ang bahagi, i-click ang `app:zoom-on-tv-show` sa tabi ng pamagat nito sa listahan ng media. Para sa pahayag pangmadla o sa Pag-aaral sa Bantayan, nasa tabi ng pamagat ng seksiyon ang button. Ipinapakita ng TV ang Zoom, at sinasabi iyon ng isang orange na bar sa ibaba ng window ng M³.
4. Kapag tapos na ito, i-click ang `app:show-media-display`, sa tabi ng pamagat o sa bar.

Kapag nag-play ka ng larawan o video ng bahagi, ipapakita ito ng TV, at saka babalik sa Zoom. Kapag nag-play ka ng awit, o ng media ng ibang bahagi, tapos na ang bahagi mula sa Zoom.

[Subukan ito sa browser mo](/zoom-display-setup-demo) para makita kung paano ito gumagana.

Kapag naka-set up na ang Zoom sa M³, may ganitong button ang bawat bahagi, kahit walang media, kaya magagamit mo rin ito para sa bahaging hindi mo pinili. Kung walang gumaganap ng bahagi mula sa Zoom sa kongregasyon ninyo, i-off ang `app:zoomDisplaySetupHelp`: lalabas lang ang mga button sa mga araw na may pinili kang mga bahagi. Para piliin ang mga bahagi sa alinmang araw, piliin ang `app:extra-media`, saka ang `app:zoom-parts`.

Kung sa huling sandali ay malaman mong nasa Zoom ang tagapagsalita at wala pa sa TV ang window ng Zoom, piliin ang `app:extra-media`, saka ang `app:zoom-display-setup-run-again`.

Pinakamahusay itong gumagana kapag dalawa ang window ng Zoom. Sa mga setting ng Zoom, i-set ang **Meeting window view** sa **Dual window**.

## Mga nakataas na kamay {#raised-hands}

Gamit ang Zoom Meeting Manager, masasabi sa iyo ng M³ kung sino ang nagtaas ng kamay, puwede mo siyang i-unmute sa isang click, at pagkatapos ay i-mute at ibaba ang kamay niya. I-on ang [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Puwede ring lumabas ang mga pangalan sa [timer at sa tablet](/timer) sa stage.

Binabasa ng M³ ang mga nakataas na kamay sa listahan ng mga participant sa Zoom, kaya panatilihing nakabukas ang window ng Zoom at ang listahang iyon. Puwedeng manatili ang window sa likod ng M³. Kapag in-minimize mo ang Zoom o isinara mo ang listahan, hahayaan lang iyon ng M³ at sasabihin nito sa iyo na hindi nito makita ang mga nakataas na kamay.
