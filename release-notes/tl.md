<!-- markdownlint-disable no-duplicate-heading -->

# Ano'ng Bago

Para makita ang buong listahan ng mga pagbabago sa pagitan ng mga bersiyon, tingnan ang CHANGELOG.md file namin sa GitHub.

## SUSUNOD NA BERSYON

### ✨ Mga Bagong Feature

- ✨ **Zoom Meeting Manager**: Buksan ang meeting, i-share ang media, i-on o i-off ang mikropono at camera, i-mute ang lahat, at tugunan ang mga nakataas na kamay sa Zoom sa macOS din, anuman ang wika ng Zoom, sa tulong ng setup assistant. Sa Windows pa rin lang available ang layout ng window. _(beta)_
- ✨ **Timer ng Pulong**: Kinukuha ang mga bahagi ng pulong sa gitnang sanlinggo mula sa workbook para sa linggong iyon, kasama ang mga pamagat, bilang, at haba ng mga ito, sa halip na itanong kung ilan ang bahagi sa bawat seksiyon. Pinananatili ang haba at bilang ng mga bahagi na manu-manong binago.
- ✨ **Listahan ng Media**: Nakagrupo ang media ng pulong sa gitnang sanlinggo sa ilalim ng pamagat at haba ng bahagi sa workbook kung saan ito kabilang. Ang bawat bahagi, pati na ang Pag-aaral ng Kongregasyon sa Bibliya, ay may kulay ng seksiyon nito, at ang media na ginagamit sa ilang bahagi ay nakalista sa ilalim ng bawat isa sa mga ito.
- ✨ **Listahan ng Media**: Nakagrupo ang mga larawan ng Pag-aaral sa Bantayan sa ilalim ng mga parapo kung saan kabilang ang mga ito, gaya ng mga bahagi ng pulong sa gitnang sanlinggo. Ang mga larawang hindi kabilang sa anumang parapo, gaya ng nasa isang kahon, ay nasa ilalim ng **Mga kahon at iba pang media**.
- ✨ **Listahan ng Media**: Ginagamit ng Pag-aaral sa Bantayan ang kulay ng artikulo para sa linggong iyon, gaya ng nasa magasin.
- ✨ **Mga Bahagi Mula sa Zoom**: Ipakita sa TV ang isang bahaging ginagampanan mula sa Zoom gamit ang iisang button sa tabi ng pamagat nito sa listahan ng media, **Ipakita ang Zoom sa TV**, at saka ibalik ang media display gamit ang button ding iyon. Pinapalitan nito ang mga hakbang na **Itago ang media display** at **Ipakita ang media display**. Kapag naka-set up na ang Zoom sa M³, may ganitong button ang bawat bahagi, kahit walang media, at nasa tabi ito ng pamagat ng seksiyon para sa pahayag pangmadla at sa Pag-aaral sa Bantayan.
- ✨ **Mga Bahagi Mula sa Zoom**: Habang ipinapakita ng TV ang Zoom, makikita sa orange na bar sa ibaba ng window ang bahagi, kung gaano na ito katagal, at ang isang button para ibalik ang media display.

## v26.12.5

### ✨ Mga Bagong Feature

- ✨ **OBS Studio at Zoom**: Ang bagong setting na **I-share ang mga larawan sa pamamagitan ng OBS Studio at ang mga video sa Zoom** ay nagpapahintulot sa dalawang integration na magtrabaho nang sabay kapag naka-set up ang dalawa: ang mga larawan ay ipinapakita sa Zoom sa pamamagitan ng image o media scene ng OBS Studio, habang ang mga video at iba pang media ay direktang iko-share sa Zoom at mananatili ang OBS Studio sa camera scene nito. Naka-off ito bilang default, sa ilalim ng OBS Studio sa Mga Setting.
- ✨ **Remote View**: Sa bagong setting na **Laging ipakita ang mga nakataas na kamay bilang listahan**, laging nasa listahang may numero sa tabi ng timer ang mga participant sa Zoom na nakataas ang kamay, sa halip na ang malaking dilaw na kamay at ang linya ng mga pangalan, kahit walang Focus layout at walang larawan o video. Naka-off ito bilang default, sa ilalim ng Remote View sa Mga Setting.
- ✨ **Lokal na Variant ng Wika**: Gamitin ang regional na version ng isang video kapag mayroon nito ang opisyal na website, gaya ng Canadian French para sa isang kongregasyong Pranses sa Canada. Ginagamit ito ng M³ kapag kasinghaba ito ng karaniwang version, dahil pareho noon ang film na ito na may sarili nitong soundtrack. Kung magkaiba ang haba, ibang film ito: pinapanatili ng M³ ang karaniwang version at minarkahan ang video sa listahan ng media. Binubuksan ng button na iyon ang side-by-side na paghahambing ng dalawang version, na may mga larawan mula sa dalawa sa parehong mga sandali, para piliin ang gagamitin. Pinipili ng bagong setting na **Lokal na variant ng wika**, na nasa ilalim ng wika ng media, ang variant batay sa time zone at regional settings ng computer, nang hindi hinahanap ang lokasyon nito. Naka-on ito para sa mga bagong profile. Naka-off ito para sa mga existing na profile, at iminumungkahi ito ng M³ kapag may variant ang rehiyon nila. Minarkahan din ng video browser ang mga video na available sa lokal na variant.
- ✨ **Timer ng Pulong**: Sa bagong setting na **Paikliin ang pag-aaral na nahuling magsimula**, tatakbo lang ang countdown ng Pag-aaral ng Kongregasyon sa Bibliya at ng Pag-aaral sa Bantayan hanggang sa nakaiskedyul na oras ng pagtatapos ng mga ito, para mapaikli ang pag-aaral na nahuling magsimula at matapos pa rin sa oras ang pulong. Hindi kailanman binibigyan ang isang pag-aaral ng higit sa nakaplanong oras nito. Naka-off ito bilang default, sa ilalim ng Timer ng Pulong sa Mga Setting.
- ✨ **Mga Hakbang Para sa Bahagi sa Zoom**: Magdagdag ng hakbang na **Itago ang media display** at **Ipakita ang media display** sa listahan ng media para sa bawat bahaging gagampanan mula sa Zoom. I-click ang una kapag nagsimula ang bahagi, para makita ang Zoom sa TV, at ang ikalawa kapag tapos na ito. Kapag itinanong ng M³ bago ang pulong kung may gaganap mula sa Zoom, ang pagsagot ng **Oo** ay magdadala sa pagpili ng mga bahagi, na may mabilisang pagpili ng mga karaniwang bahagi at ng lahat ng atas ng estudyante, at puwede ring magdagdag ng sarili mong mga bahagi. Para sa isang bahagi ng pulong sa gitnang sanlinggo na may iba pang bahagi sa seksiyon nito, itinatanong ng M³ kung aling media ang para dito at inilalagay nito ang mga hakbang ng bahagi sa paligid ng mga iyon. Inilalagay ang mga hakbang ng pahayag pangmadla pagkatapos ng pambukas na awit nito, sa paligid ng media nito. Puwedeng i-drag kahit saan ang mga hakbang, pero laging nananatili ang hakbang na **Ipakita ang media display** ng isang bahagi pagkatapos ng hakbang na **Itago ang media display** nito, at ipinapakita ng bawat isa kung ano ang lalabas sa TV kapag na-click ito: ang gumaganap ng bahagi sa Zoom, o ang media display. May numero ang mga bahagi gaya ng sa workbook. Baguhin ang mga bahagi anumang araw mula sa **Magdagdag ng media** › **Mga hakbang para sa bahagi sa Zoom**, o ulitin ang buong setup para sa pulong ngayong araw mula sa **Magdagdag ng media** › **I-set up ang Zoom para sa mga remote participant**.
- ✨ **Mga Debug Package**: Kapag may nangyaring mali, magpadala ng debug package sa mga developer ng M³ mula sa window na "Tungkol sa app na ito": impormasyon tungkol sa system mo, ang log ng M³ sa huling 5 session nito, ang mga setting nito, at ang ginagawa nito. Piliin kung alin sa mga ito ang ipapadala, at tingnan muna kung ano mismo ang laman ng bawat isa. Hindi isinasama ng M³ ang anumang puwedeng magpakilala sa iyo o sa kongregasyon mo, gaya ng mga pangalan, note, password, at ang mga pangalan ng mga folder at file mo, at ang mga developer lang ang makakakita nito. Nagkakaroon ng maikling code ang package: binubuksan ng **I-report ang problema sa GitHub** ang form para sa bug report, at nakalagay na roon ang code na iyon, ang bersiyon ng M³, at ang operating system mo. Iminumungkahi ng **Mag-report ng problema**, na nasa window rin na "Tungkol sa app na ito", na magpadala muna ng package, isang beses bawat session.

## v26.12.3

### ✨ Mga Bagong Feature

- ✨ **Tamang Oras**: Kung huli o abante nang 30 segundo hanggang 15 minuto ang orasan ng computer, ang tamang oras na kusang tinitingnan ng M³ online ang susundin na nito ngayon, at sasabihin nito iyon sa iyo. Susunod sa tamang oras ang countdown bago ang pulong, ang timer ng pulong, ang background music, ang mga automation sa Zoom, at ang remote view. Hindi binabago ang mismong orasan ng computer. Kung mas malaki pa ang diperensiya, hindi tama ang pagkaka-set ng petsa, oras, o time zone: sasabihin ito sa iyo ng M³, at ang orasan ng computer ang susundin nito, gaya ng dati. Para laging gamitin ang orasan ng computer, i-off ang **Itama ang oras kapag mali ang orasan ng computer na ito** sa **Mga setting para sa buong app**.
- ✨ **Mga Wika**: Available na ang M³ sa wikang Japanese, Romanian, at Swahili.

## v26.12.1

### ✨ Mga Bagong Feature

- ✨ **Mga Note sa Media**: Sa bagong setting na **Mga note sa mga media item**, puwede kang magdagdag ng maikling note sa anumang media item mula sa menu nito, gaya ng salita o pariralang gagamitin ng tagapagsalita bilang hudyat para magpakita ng larawan o video sa pahayag pangmadla. Lumalabas ang note sa ilalim ng pangalan ng item, sa mas maliit at naka-italic na text, makikita ang buong note kapag itinapat mo rito ang mouse, at nahahanap din ito kapag naghanap ka sa listahan ng media. Para sa iyo lang ito, sa M³: hindi ito kailanman ipinapakita sa media display o sa remote view, hindi kailanman ginagamit sa pangalan ng mga na-export na file, at hindi kailanman isinasama sa mga error report; hindi rin nagbabago ang sariling pangalan ng item. Nananatili ang mga note sa kani-kanilang item kapag inilipat, inayos ang pagkakasunod-sunod, o na-download uli ang mga item, at itinatago lang ang mga note kapag in-off ang setting. Naka-off ito bilang default, sa ilalim ng Interface at mga Shortcut sa Mga Setting.
- ✨ **Zoom/Pan**: Nakakatulong ang dalawang bagong setting para maigalaw ang naka-zoom in na larawan nang eksaktong pakaliwa't pakanan o pataas at pababa, na mahirap gawin nang tama kapag dina-drag ang thumbnail nito, lalo na kapag malaki ang pagka-zoom in nito. Ibinabalik ng **Ipakita ang mga arrow sa mga naka-zoom in na larawan** ang mga arrow sa itaas ng thumbnail ng naka-zoom in na larawan, kasabay ng pag-drag: i-click ang isa para gumalaw nang kaunti, o pindutin ito nang matagal para tuloy-tuloy na gumalaw, gamit ang mouse o daliri. Sa **Pindutin nang matagal ang Shift para maigalaw nang diretso ang mga naka-zoom in na larawan**, kapag pinindot nang matagal ang Shift habang dina-drag ang thumbnail, gagalaw lang ang larawan sa direksiyon kung saan mo ito mas dina-drag. Pumipili pa rin ang Shift + click ng range ng mga media item, at pang-zoom pa rin ang Shift + mouse wheel. Parehong naka-off ang mga ito bilang default, sa ilalim ng Interface at mga Shortcut sa Mga Setting.
- ✨ **Pag-undo sa Listahan ng Media**: Sa bagong setting na **I-undo ang mga pagbabago sa listahan ng media**, madali nang bawiin ang pagtatago, pag-delete, at paglilipat ng mga media item, halimbawa pagkatapos ng maling pag-click habang may pulong. Pagkatapos ng bawat isa sa mga pagbabagong ito, magpapakita ang M³ ng button na **I-undo** sa loob ng ilang segundo, at ina-undo ng Ctrl+Z (Cmd+Z sa Mac) nang isa-isa ang mga kamakailang pagbabago, hanggang sa huling 20, hangga't walang ibang araw o profile na ipinapakita. Kasama sa paglilipat ang bagong pagkakasunod-sunod, sa pag-drag o gamit ang **Ilipat pataas**/**Ilipat pababa**, ang **Ilipat sa seksiyon**, at ang **I-reset ang pagkakasunod-sunod**. Sa mga text field, ina-undo pa rin ng Ctrl+Z ang tina-type. Naka-off ito bilang default, sa ilalim ng Interface at mga Shortcut sa Mga Setting.
- ✨ **Paghahanda ng Media**: Puwede nang ihanda ang isang media item sa pangunahing window ng M³ bago pa ito makita ng sinuman. Binubuksan ito ng **Ihanda**, na nasa menu ng bawat video, audio file, at larawan, at ng haba sa thumbnail ng video o audio file, sa sarili nitong view, na may markang hindi live at may berdeng putol-putol na border, kung saan walang anumang umaabot sa media display. Ito na ang pumapalit sa window para sa pagtatakda ng custom na oras ng simula at pagtatapos. Nagpe-play doon ang video nang walang tunog, na may time bar at mga button (o ang mga key na ← at →) para umatras o umabante nang isang frame sa bawat pagkakataon. Itinatakda ang simula at katapusan nito sa pag-drag sa mga handle ng isang berdeng bar (sumusunod sa mga ito ang larawan), gamit ang **Simulan dito** at **Tapusin dito**, o sa pag-type ng eksaktong oras, at ipinapakita ng view kung gaano ito katagal ipe-play sa screen. Puwede ring i-zoom in at igalaw doon ang isang larawan, nang mas malaki kaysa sa thumbnail nito, na sumusunod din, gamit ang mga arrow at ang pag-drag nang may Shift ng mga bagong setting sa Zoom/Pan kapag naka-on ang mga ito. Nagkakabisa agad ang mga pagbabago, at ibinabalik ng **I-undo ang mga pagbabago** ang dating nasa item nang buksan ang view. Pagkatapos, ipinapakita ng **Ipakita sa screen** ang item, gaya ng ginagawa ng play button nito.

## v26.12.0

### ✨ Mga Bagong Feature

- ✨ **Remote View**: Remote view na ngayon ang timer remote, na may sariling seksiyon sa Mga Setting. Bukod sa timer, maipapakita nito ang countdown bago ang pulong (mula sa iskedyul ng pulong), ang pangalan ng mga participant sa Zoom na nagtaas ng kamay, at, bilang beta, ang mga larawan at video na ipinapakita ng media window (ang device mismo ang nagpe-play sa mga ito, naka-mute at kasabay ng M³, may natitirang oras ang mga video), at may sariling switch ang bawat isa. Pinapanatili nitong naka-on ang screen ng device, maliban kung naka-off ang **Panatilihing naka-on ang screen** sa M³, at itim ito, anuman ang kulay na gamit ng timer window. Kailangan na ngayong i-pair ang isang tablet o phone bago ito makakita ng kahit ano: i-scan ang QR code na ipinapakita ng M³, o buksan ang address at i-type ang 6-digit na code, na nagbabago bawat minuto at gumagana lang habang ipinapakita ito ng M³. Tinatandaan ang mga naka-pair na device, puwedeng palitan ang pangalan o kalimutan ang mga ito, at ipinapakita ng bagong button ng remote view sa action island kung may nakakonekta at binubuksan nito ang popup nito, kasama ang QR code, ang code, at ang mga naka-pair na device. Sa mga araw ng pulong, kusang binubuksan ng M³ ang popup na iyon pagkatapos ng mga hakbang sa Zoom at ng pagsusuri sa mga awit, hanggang may kumonektang naka-pair na device. Mananatiling naka-on ito sa mga profile na gumamit ng timer remote, sa parehong port; minsan lang kailangang i-pair ang tablet nila.

## v26.11.6

### ✨ Mga Bagong Feature

- ✨ **Zoom sa TV**: Bago ang bawat pulong, itinatanong na ng M³ kung may bahagi sa araw na iyon na gagampanan ng isang nasa Zoom (sa pulong sa dulong sanlinggo, kung nasa Zoom ang tagapagsalita). Kung mayroon, tutulungan ka nitong ihanda ang window ng Zoom sa TV, para makita siya ng lahat ng nasa Kingdom Hall pagdating ng bahagi niya: itatago nito sandali ang media display para matiyak mo na nasa TV ang window ng Zoom at sakop nito ang buong screen, sasabihin kung paano ito gagawing full-screen kung hindi, ipapakita uli ang media display sa ibabaw ng window ng Zoom, ituturo ang mga button na nagtatago at nagpapakita nito kapag oras nang ipakita ang window ng Zoom, at saka sasabihin sa iyo kapag handa na ang lahat. Kapag naka-on ang Zoom Meeting Manager, ang M³ na rin mismo ang maglilipat ng ikalawang window ng Zoom sa TV at gagawin itong full-screen. Para hindi na ito itanong, piliin ang **Huwag nang itanong uli**, o i-off ang **Tumulong sa pag-set up ng Zoom para sa mga remote participant** sa Mga Setting, sa ilalim ng Mga Pulong ng Kongregasyon.
- ✨ **Pagsusuri sa mga Awit Bago ang Pulong**: Sa araw ng pulong, sinusuri na ng M³ ang mga awit sa araw na iyon kapag nakuha na ang media nito, at uli tuwing may magbabago, hanggang magsimula ang pulong. Kung mahigit sa isang beses na nasa pulong ang isang awit, kung wala pang awit para sa pahayag pangmadla sa pulong sa dulong sanlinggo, o kung, sa dalaw ng tagapangasiwa ng sirkito, hindi pa naidaragdag ang awit pagkatapos ng pahayag niya, sasabihin ito ng M³ sa isang screen na sasaklaw sa buong window. Mula roon, dadalhin ka ng **Ipakita sa akin** sa awit, hindi na iyon itatanong sa araw na iyon kapag pinili ang **Sinadya ito** o **Walang pahayag pangmadla sa linggong ito**, at bubuksan ng **Idagdag ang awit** ang song picker para sa bahaging iyon ng pulong. Mananatili ang screen hanggang sagutin mo ito, kahit magsimula na ang pulong. Kapag pinili ang **Mamaya**, magtatanong itong muli 5 minuto bago ang pulong kung may hindi pa rin naaayos. Kapag nagdagdag ng awit na nasa pulong na, magtatanong na muna ito, at lumalabas na rin para sa pulong sa gitnang sanlinggo ang babala tungkol sa mga awit na mahigit sa isang beses na nakalista.
- ✨ **Timer Para sa Payo**: Inoorasan ng bagong setting na **Orasan nang hiwalay ang payo** ang isang minutong payo pagkatapos ng Pagbabasa ng Bibliya at ng bawat bahagi sa Maging Mahusay sa Ministeryo bilang hiwalay na bahagi, na nakalista sa ilalim ng bahaging sinusundan nito. Lilipat ang **Susunod na bahagi** mula sa bahagi ng estudyante papunta sa payo, at saka sa susunod na bahagi, para makita ng chairman kung gaano pa katagal ang natitira sa isang minuto, habang naitatala pa rin ang sariling oras ng estudyante para sa ulat sa oras ng pulong, kung saan may sariling linya ang payo. Hindi nagbabago ang iskedyul ng pulong, ang mga nakaplanong oras ng pagsisimula, at ang indicator kung maaga o atrasado ang pulong. Naka-off ito bilang default, sa ilalim ng Timer ng Pulong sa Mga Setting.

## v26.11.5

### ✨ Mga Bagong Feature

- ✨ **Dalaw ng Tagapangasiwa ng Sirkito at Linggo ng Memoryal**: Habang may dalaw ang tagapangasiwa ng sirkito at sa linggo ng Memoryal, may label sa tabi ng petsa sa itaas ng window na nagsasabi nito. Itapat dito ang mouse para makita kung ano ang naiiba sa napiling araw, gaya ng paglipat ng pulong sa gitnang sanlinggo sa Martes, ang media na itinatago ng M³ sa araw na iyon, o ang pulong na papalitan ng Memoryal. Sa karaniwang araw ng pulong sa gitnang sanlinggo sa linggo ng dalaw, o sa araw ng pulong na papalitan ng Memoryal, ipinapaliwanag na ng blangkong page kung bakit walang pulong, na may button na pupunta sa Martes o sa Memoryal. Sa kalendaryo, may kulay ng linggong iyon ang mga araw ng pulong nito, at nakasulat sa ilalim ng mga petsa nito ang pangalan ng linggo.
- ✨ **Linux sa ARM**: Mayroon na ring M³ para sa mga Linux computer na may 64-bit ARM processor (arm64), gaya ng Raspberry Pi 4 o 5 na may 64-bit na system nito, o laptop na may Snapdragon processor na nagpapatakbo ng Linux: bilang AppImage, na kusang nag-a-update gaya ng sa x86_64, at sa Snap Store. Bago pa ito, kaya pakisuyong i-report ang anumang hindi gumagana sa computer mo.

## v26.11.4

### ✨ Mga Bagong Feature

- ✨ **Ilipat sa Ibang Seksiyon**: May submenu na **Ilipat** na ngayon ang menu ng media item, na may Ilipat pataas, Ilipat pababa, at ang iba pang seksiyon sa araw na iyon, para mailipat ang item sa ibang seksiyon sa isang click sa halip na i-drag ito roon. Kapag maraming item ang napili, tinitipon ng **Ilipat sa seksiyon** ang lahat ng ito sa dulo ng seksiyong pipiliin mo; hindi iniaalok ang seksiyon kung saan naroon na silang lahat.

## v26.11.3

### ✨ Mga Bagong Feature

- ✨ **Media na Hindi Ma-play ng Computer Mo**: Sa ilang computer, may mga video na nagpe-play nang walang larawan, o walang tunog: isang HEVC video sa graphics card na hindi ito kayang i-decode, isang lumang AVI o MPEG-4 video, o isang pelikulang may AC-3 o DTS na tunog. Sasabihin na ito sa iyo ng M³ sa sandaling may makita itong ganito, sa media item at sa isang abiso, at ipapaalala ito sa iyo ng panel para bago ang pulong, para maayos mo ito bago mo pa ito kailanganin. Hindi na rin nito imumungkahing i-off ang hardware acceleration para sa ganitong video, dahil lalo lang itong lalala. Gumagawa ang button na I-convert ng kopyang nape-play sa anumang computer, gamit ang graphics card mo kapag kaya nito, para manatiling maayos ang takbo ng M³ at ng pulong mo. Makikita ang progreso nito sa media item at sa popup ng Pag-sync ng media, kung saan puwede mo rin itong kanselahin. Ang file na in-import mo ay papalitan ng na-convert na kopya nito; ang file mula sa naka-share na folder mo ay hindi gagalawin, at ipe-play ng M³ ang na-convert na kopyang nakatabi sa computer na ito.

## v26.11.2

### ✨ Mga Bagong Feature

- ✨ **PIN ng mga Setting**: Puwede nang protektahan ng PIN ang mga setting ng isang profile, para walang mabago nang hindi sinasadya. Magtakda nito sa Mga Setting > Advanced. Kailangan din ito para i-delete ang profile. Kung makalimutan ito, puwede itong alisin ng isang may pahintulot na magbago ng mga setting sa pamamagitan ng pagsunod sa mga hakbang sa gabay sa paggamit.

## v26.11.0

### ✨ Mga Bagong Feature

- ✨ **Timer Remote**: May opsiyonal nang focus layout ang page ng timer para sa tablet sa lectern, na ino-on sa Mga Setting. Ipinapakita nito ang oras sa isang malaking progress ring na nagiging dilaw sa huling minuto, at pagkatapos ay pula kasama ang tagal ng paglampas sa oras (+02:18), at inililista sa tabi nito ang mga participant sa Zoom na nakataas ang kamay, ayon sa pagkakasunod-sunod ng pagtataas nila: ang unang apat ayon sa pangalan, at ang bilang ng iba pa. Sa bawat bagong kamay, kumikislap ang "Nakataas ang kamay" sa loob ng tatlong segundo, at nag-a-update ang listahan habang may nagtataas at nagbababa ng kamay. Ang kasalukuyang display pa rin ang default.
- ✨ **Zoom Meeting Manager (beta, Windows)**: Puwede nang ipaalam ang mga nakataas na kamay nang walang anumang kontrol sa mga participant. Kapag naka-on ang "Sabihan lang ako tungkol sa mga nakataas na kamay" (sa ilalim ng Pagbabantay sa nakataas na kamay sa Mga Setting), napapansin pa rin ng M³ kung sino ang nagtataas ng kamay, sa notification nito at sa timer display para sa chairman, pero walang ipinapakitang button para i-unmute ang participant o ibaba ang kamay niya: ang A/V operator na ang gagawa niyon sa mismong Zoom. Kapaki-pakinabang ito kapag hindi ipinapakita ng Zoom ang mga kontrol sa participant na kailangan ng M³, o kapag mas gusto ng operator na siya ang may kontrol.

## v26.10.2

### ✨ Mga Bagong Feature

- ✨ **Mga Mungkahing Feature**: Paminsan-minsan, nagmumungkahi ang M³ ng feature na hindi pa ginagamit ng isang profile, sa isang maikling window na "Alam Mo Ba?" na nagpapaliwanag kung ano ang ginagawa nito. Hanggang isang mungkahi lang ang ipinapakita nito tuwing bubuksan ang isang profile, hindi kailanman mula 15 minuto bago ang pulong hanggang matapos ito, at tinatandaan nito ang bawat sagot: inililipat ng "Ipaalala mamaya" ang mungkahi sa hulihan ng pila, permanenteng itinatago ito ng "Hindi na, salamat", at ino-off ng "Huwag nang magmungkahi ng feature" ang lahat ng mungkahi para sa profile. Binibilang din ang "Hindi" sa setup wizard, at puwedeng i-reset ang mga sagot sa Mga Setting, sa ilalim ng Advanced.
- ✨ **Zoom Meeting Manager (beta, Windows)**: Kaya na ng M³ na ayusin ang sarili nitong window at ang meeting window ng Zoom sa mga screen mo. Sa dalawang bagong hakbang sa setup assistant para sa Zoom, itinatanong kung saan dapat ilagay ang meeting ng Zoom. Sa isang mapa ng mga screen mo, pipiliin mo ang screen ng Zoom (hindi kailanman ang screen na sakop ng media window) at kung sa Zoom lang ito o kahati nito ang M³. Pagkatapos, sa isang drawing ng screen na iyon ayon sa totoong hugis nito, ida-drag mo ang isang divider para hatiin ito sa dalawang window; kusa itong lumalapat sa karaniwang mga proporsiyon. Sa sandaling magbukas ang meeting, bubuksan ng M³ ang listahan ng mga participant sa Zoom kung hiniling mo ito, at saka ilalagay sa puwesto ang dalawang window, at mula noon ay pananatilihin nito roon ang Zoom: kapag kusang inilipat o binago ng Zoom ang laki ng window nito (pagkatapos ng pagse-share ng screen, o kapag bumukas o nagsara ang listahan ng mga participant nito), ibabalik ito ng M³, pero ang window na ikaw mismo ang naglipat ay mananatili kung saan mo ito inilagay hanggang sa susunod na pulong. Tuwing kusang ililipat ng M³ ang Zoom, may notification na nagsasabi nito at puwede mo itong ihinto agad, hanggang mag-restart ang M³ o nang permanente. Habang isine-share ng Zoom ang media window, na nagtatago sa meeting window ng Zoom, bubuksan ng M³ ang listahan ng mga participant sa Zoom sa puwesto nito, para makita mo pa rin kung sino ang nagtataas ng kamay para magkomento. Kapag naka-set sa "Dual window" ang "Meeting window view" ng Zoom ("Use dual monitors" sa mas lumang mga bersiyon ng Zoom), nagiging full-screen ang ikalawang window ng Zoom sa likod ng media window, kaya lumilitaw ito kapag itinago ang media window. Puwede ring pagtabihin ng M³ ang dalawang window gamit ang sariling snapping ng Windows, para magbago ang laki ng dalawa kapag ida-drag mo ang border sa pagitan nila. Sa Zoom popup, may button na "Ayusin ang mga window" na nagbabalik sa puwesto ng lahat anumang oras, at puwedeng baguhin ang layout mamaya sa Mga Setting, sa ilalim ng Zoom Meeting Manager. Naka-save ito nang hiwalay sa bawat computer, dahil nakadepende ito sa mga screen nito.

## v26.10.1

### ✨ Mga Bagong Feature

- ✨ **Zoom Meeting Manager (beta, Windows)**: Isang bagong integration na kumokontrol sa Zoom para sa iyo sa bawat pulong. Puwede nitong buksan ang Zoom meeting ng kongregasyon mo kapag nagsimula ang background music bago ang pulong. Kapag huminto ang musika bago mismo magsimula ang pulong, kumokonekta ito sa computer audio, ina-unmute ang mikropono, ino-on ang video ng host, at mina-mute ang lahat nang hindi sila pinapayagang mag-unmute. Kapag nagpe-play ang musika bago o pagkatapos ng pulong, kabaligtaran ang ginagawa nito: umaalis ito sa computer audio, ino-off ang video ng host, at pinapayagan uli ang lahat na mag-unmute (at hinihiling sa kanila na gawin ito). Puwede rin nitong awtomatikong i-share ang media window sa Zoom habang may ipinapakitang media, at tinitiyak nito na ang media window ang naise-share at hindi kailanman ang anumang iba pa sa screen mo. Ipinapakita ng bagong button ng Zoom sa action island kung may nakitang meeting window ng Zoom, at mula roon ay puwede mong patakbuhin nang manu-mano ang mga hakbang na ito. May setup assistant na iniaalok kapag in-on mo ang opsiyon (iniaalok na ito ng setup wizard sa Windows sa halip na ang pagse-share ng screen gamit ang keyboard shortcut) at mabubuksan anumang oras mula sa button ng Zoom o sa Mga Setting; sinusuri nito ang Zoom mo, inaalam ang pangalan ng mga button ng mikropono at camera nito sa wika mo, at sinusubukan ang bawat hakbang kasama mo. Pagbukas ng M³, sinusuri rin nito kung gumagana ang lahat ng ina-automate nito sa Zoom, at binubuksan nito ang meeting kung kailangan sa mga araw ng pulong sa loob ng isang oras at labinlimang minuto bago ito magsimula (tumitingin lang ito, nang walang pinipindot, kung may iba nang nasa meeting); kapag may hindi gumana, sasabihin nito sa iyo at ipo-pause nito ang mga automation sa Zoom hanggang ma-restart ang M³ o may pumasang bagong pagsusuri, para walang magkaproblema habang may pulong. Naka-on ang pagsusuring ito bilang default, at puwede itong i-off sa Mga Setting. Sa bawat hakbang na nagtagumpay, kusang nalalagyan ng check para sa iyo ang katugmang paalala sa mga checklist bago at pagkatapos ng pulong sa mga quick action sa pulong, at minamarkahan itong awtomatikong ginagawa sa Zoom. Dahil hindi ito puwedeng gamitin kasabay ng pagse-share ng screen gamit ang keyboard shortcut, sinasabi ito ng Mga Setting sa ilalim ng alinman sa dalawa na hindi available, at sinasabi kung alin ang dapat i-off. Gumagana ito anuman ang wika ng Zoom, at walang kailangang i-install bukod sa Zoom mismo.

- ✨ **Timer ng Pulong**: Puwede na ring magdagdag ng mga custom na bahagi sa mga araw ng pulong, para sa mga update mula sa Lupong Tagapamahala, mga espesyal na programa, at anumang iba pa na wala sa regular na iskedyul. Inoorasan ang bawat isa gaya ng ibang bahagi, at puwedeng baguhin ang pangalan at haba nito mula sa popup ng timer o sa listahan ng mga bahagi.

- ✨ **Timer ng Pulong**: Mas mabilis na access sa timer. Kapag itinapat ang mouse sa button ng timer sa action island, makikita na ang bahaging inoorasan kasama ang mga button na Simulan, I-pause, Ihinto, at Susunod na bahagi, nang hindi binubuksan ang popup (isang setting na naka-on bilang default). May bagong setting din na naglalagay sa buong listahan ng mga bahagi at sa mga kontrol ng timer sa isang panel na nakakabit sa gawing kanan ng pangunahing window, na laging nakikita.

- ✨ **Timer ng Pulong**: Ipinapakita ng bagong countdown display na "Analog na orasan na may arc ng oras" ang natitirang oras ng isang bahagi bilang isang hiwa sa mukha ng analog na orasan, mula sa minute hand hanggang sa nakaplanong pagtatapos, kaya sa isang tingin lang, makikita mo na ang kasalukuyang oras at kung gaano pa katagal ang natitira. Pulang hiwa ang makikita kapag lumampas sa oras. Gumagana rin ito sa countdown bago ang pulong at kapag nagbibilang pataas ang timer.

- ✨ **Timer ng Pulong**: May label na ngayon ang countdown bago ang pulong na "Magsisimula ang pulong sa loob ng", at ipinapakita ng timer display ang pangalan ng bahaging inoorasan, kaya hindi na mapagkakamalang kasalukuyang oras ang "4:59".

- ✨ **Timer ng Pulong**: Puwede nang burahin nang minsanan ang lahat ng naitalang oras sa bawat araw, pagkatapos kumpirmahin, mula sa popup ng timer o sa nakakabit na panel.

- ✨ **Zoom Meeting Manager (beta, Windows)**: Bagong feature na Pagbabantay sa nakataas na kamay. Habang may pulong, binabantayan ng M³ ang listahan ng mga participant sa Zoom para makita ang mga nakataas na kamay. Kapag may nagtaas ng kamay, may notification sa M³ para ma-unmute ng operator ang participant na iyon sa isang click, at, kapag tapos na siyang magsalita, ma-mute siya uli at maibaba ang kamay niya sa isa pang click; inililista ng button ng Zoom sa action island ang mga nakataas na kamay, na may parehong mga button. Bawat aksiyon ay ginagawa sa mismong row ng participant na iyon sa Zoom, ayon sa eksaktong pangalan niya, at walang gagalawin ang M³ kapag may dalawang participant na magkapareho ng pangalan. Kung naka-enable ang timer ng pulong, lalabas din sa timer display ang isang malaking kamay na may pangalan ng participant para sa chairman, at puwede rin itong i-on nang manu-mano mula sa popup ng timer o sa Zoom popup. Inaalam ng M³ kung paano minamarkahan ng Zoom ang nakataas na kamay sa wika mo sa pamamagitan ng iisang button (itinataas at ibinababa nito ang sarili mong kamay), na iniaalok din sa setup assistant.

- ✨ **Timer ng Pulong**: Isang bago at opsiyonal na timer remote. Kapag naka-on, nagbibigay ang M³ ng read-only na kopya ng timer display bilang web page sa local network, para maipakita ng isang tablet o phone sa lectern sa tagapagsalita ang natitirang oras nang hindi ito lumalabas sa screen ng kongregasyon o sa isine-share sa Zoom. Sinusundan ng page ang timer nang real time (mga bahagi, countdown bago ang pulong, orasan, mga kulay ng paglampas sa oras, alerto ng nakataas na kamay), at nasa M³ pa rin ang lahat ng kontrol. Makikita sa popup ng timer ang mga address na bubuksan, kasama ang button para kopyahin ang mga ito.

- ✨ **Setup Wizard**: Itinatanong na ngayon ng setup wizard kung nagtatabi ka ng mga file para sa mga pulong sa isang cloud storage app gaya ng Dropbox, OneDrive, iCloud Drive o Google Drive. Kung oo, tutulungan ka nitong pumili ng naka-share na folder doon at ipapakita kung paano ito gumagana: gumagawa ang M³ ng folder para sa bawat darating na pulong, na nakapangalan sa petsa ng pulong, at awtomatikong idinadagdag sa pulong na iyon ang mga file na inilagay roon, sa bawat computer na gumagamit ng folder.

## v26.9.0

### ✨ Mga Bagong Feature

- ✨ **Mga Quick Action Bago at Pagkatapos ng Pulong**: Isang bagong panel na may malalaking button ang tumutulong sa paghahanda bago ang bawat pulong at kaagad pagkatapos nito — live na countdown, pagsisimula at paghinto ng background music sa isang pindot, pagsisimula at paghinto ng pagre-record, at checklist para sa bawat kongregasyon na nakapangkat sa mga kategorya at puwedeng i-edit sa Mga Setting. Kusang nagsasara ang panel para bago ang pulong kapag nagsimula na ang pulong at tapos na ang checklist (o pagkalipas ng maikling palugit), at puwede itong isara nang manu-mano anumang oras.

## v26.8.0

### ✨ Mga Bagong Feature

- ✨ **Bagong Disenyo ng Buong App**: Malawakang pagbabago sa hitsura at paggamit ng mga dialog, ng listahan ng media at header nito, ng Mga Setting, at ng Setup Wizard. Isang tanong na lang sa bawat screen ang Setup Wizard, na may progress bar. Pinalitan ang lahat ng prompt ng iisang dialog na may disenyo ng app, at sa pagpili ng range ng pahina sa PDF (sa pag-import ng publikasyon at sa pag-import gamit ang drag-and-drop), may grid na ng mga thumbnail na mapagpipilian sa halip na prompt kung saan ita-type ang range. Nagdagdag ng bagong tour na Mabilisang Gabay sa Pagsisimula pagkatapos makumpleto ang Setup Wizard. Kasama rin ang binagong istilo ng mga card at header na may mga anino na akma sa dark mode, at ilang pag-aayos sa contrast sa dark mode (mga label ng naka-focus na field, mga porsiyento ng progreso ng pagda-download).
- ✨ **Page ng mga Setting**: Dalawang pane na ang layout nito, at may bagong seksiyong Mga setting para sa buong app kung saan inilipat ang mga on/off na setting para sa auto-update at beta update mula sa dialog na Tungkol sa app na ito (na para na lang sa impormasyon ngayon).
- ✨ **Button na Magdagdag pa ng Media**: Nagdagdag ng setting para mapili kung aling mga seksiyon ng pulong ang may shortcut button na "Magdagdag pa ng media", pati ng setting para sa compact na mode (icon lang).
- ✨ **Listahan ng Media**: Habang idinadagdag, may loading skeleton na ang mga item sa halip na magmukhang walang laman; ipinapakita ng badge ng mga grupo ng media kung ilan ang nakatagong item (halimbawa, "9 item (2 ang nakatago)"); puwede nang ayusin ang pagkakasunod-sunod ng mga item sa loob ng isang grupo gamit ang drag-and-drop; at kapag napakakitid ng window, nagiging maliliit na chip na may tooltip ang mga item sa halip na magsiksikan sa row.

## v26.7.7

### ✨ Mga Bagong Feature

- ✨ **Kalidad ng Preview ng Media**: Nire-render na ng preview ng media ang mga frame ng video gamit ang canvas na may de-kalidad na downscaling, kaya naayos na ang magaspang o malabong preview (lalo na sa mga content na maraming text, gaya ng mga awit). Kusa ring nadi-disable ang preview kapag paulit-ulit nitong kinailangang itama ang pagkahuli ng playback sa iisang video, at puwede itong i-on uli sa isang click.

## v26.7.6

### ✨ Mga Bagong Feature

- ✨ **Huwag Isama ang mga Video sa Pag-aaral ng Kongregasyon sa Bibliya**: Nagdagdag ng setting para hindi isama ang mga video sa Pag-aaral ng Kongregasyon sa Bibliya mula sa partikular na mga publikasyon (bilang default, ang aklat na **Lakas-Loob na Lumakad Kasama ng Diyos**), na may listahan ng publikasyon na puwedeng hanapan.
- ✨ **Numero ng Pahina ng mga Dokumento**: Sa mga listahan ng Media ng publikasyon at ng pag-import ng JWPUB, ipinapakita na ang numero ng pahina ng bawat dokumento (o ang mga numero kapag maraming pahina) pagkatapos ng pamagat nito. Makakatulong ito para mabilis mong mahanap ang isang partikular na media kapag alam mo ang numero ng pahina kung saan ito makikita.

## v26.7.4

### ✨ Mga Bagong Feature

- ✨ **Pagbawi sa Nawawalang Media**: Kapag nawala ang local file ng isang media item (halimbawa, na-delete ng awtomatikong paglilinis ng cache, o manu-manong inalis), may naka-disable na itong play button, caption na "nawawala" na nagsasabi kung anong file ang hahanapin, at bagong aksiyon na "Hanapin ang file" para i-link uli ang item sa isang file sa disk.
- ✨ **Babala sa Compatibility**: Nagdagdag ng banner na puwedeng isara, na nagbababala sa mga user na gumagamit ng kombinasyon ng OS at architecture na malapit nang hindi suportahan (macOS 12 Monterey at Windows 32-bit) na mag-upgrade bago mangailangan ng mas bagong system ang mga susunod na update ng app.

## v26.7.0

### ✨ Mga Bagong Feature

- ✨ **Pag-play ng Naka-link na Audio**: Puwede nang i-play ang audio mula sa isang file kasabay ng video mula sa ibang file. Makakatulong ito sa pagpe-play ng mga video slideshow na may kasamang musika.
- ✨ **Layout ng Binabantayang Media**: Nase-save na ang mga media item at ang pagkakasunod-sunod ng mga seksiyon sa mga binabantayang folder. Tinitiyak nito na pareho ang hitsura ng listahan ng media kahit naka-sync ang binabantayang folder sa iba't ibang device.

## v26.6.1

### ✨ Mga Bagong Feature

- ✨ **Preview ng Media**: Nagdagdag ng live na preview ng media na puwedeng i-on o i-off sa mga setting o sa popup ng media display.
- ✨ **Maghanap ng media**: Nagdagdag ng mabilisang search box sa listahan ng media para mabilis mong mahanap ang media ayon sa pamagat. Para gamitin ito, gamitin lang ang karaniwang keyboard shortcut sa paghahanap (Ctrl+F o Cmd+F).
- ✨ **I-filter ang mga setting**: Nagdagdag ng filter box sa page ng Mga Setting para mahanap mo ang mga setting ayon sa keyword o kategorya. Para gamitin ito, i-click lang ang button na Hanapin sa kanang itaas na sulok ng page ng Mga Setting, o gamitin ang karaniwang keyboard shortcut sa paghahanap (Ctrl+F o Cmd+F).
- ✨ **Babala Kapag Sabay ang Background Music**: Nagdagdag ng babala kapag may sinimulang media habang nagpe-play ang background music. Puwedeng piliin ng mga user na ihinto ang background music mula sa notification.

## v26.6.0

### ✨ Mga Bagong Feature

- ✨ **Timer**: Nagdagdag ng mga analog na display mode at ng status sa ulat sa oras ng pulong.
- ✨ **Mga Profile**: Puwede nang mag-import at mag-export ng mga setting ng profile sa mga Advanced na setting at sa Setup Wizard.
- ✨ **Media Window**: Puwede nang awtomatikong itago ang media window pagkatapos ng playback kung nakatago ito sa simula. Praktikal ito, halimbawa, kapag may remote na tagapagsalita na gustong magpakita ng mga larawan.

## v26.5.0

### ✨ Mga Bagong Feature

- ✨ **Pag-import ng PDF**: Nagdagdag ng bagong paraan ng pag-import ng PDF sa dialog na Media ng publikasyon, para puwedeng awtomatikong i-import ang PDF na bersiyon ng isang publikasyon bilang hiwa-hiwalay na larawan kung gusto.

## v26.4.8

### ✨ Mga Bagong Feature

- ✨ **JW Stream**: Idinagdag ang JW Stream sa listahan ng mga website na puwedeng i-mirror.

## v26.4.0

### ✨ Mga Bagong Feature

- ✨ **Timer ng Pulong**: Nagdagdag ng bagong feature na timer ng pulong. Opsiyonal ito at puwedeng i-enable sa mga advanced na setting, kung gusto mo. Magagamit ang timer para masubaybayan ng media operator ang oras na nagamit sa mga bahagi ng pulong, o para ipakita ang oras na nagamit sa kasalukuyang bahagi sa isang hiwalay na screen na ang tagapagsalita lang ang nakakakita.

## v26.3.0

### ✨ Mga Bagong Feature

- ✨ **Media ng Memoryal**: Hindi na beta ang awtomatikong pagkuha ng media para sa Memoryal! Awtomatikong ida-download ng app ang video na pambungad sa Memoryal at ang larawang ipapakita sa Memoryal, kapag available ang mga ito sa naka-set na wika.
- ✨ **Bilis ng Playback**: Nagdagdag ng kontrol sa bilis ng playback na may visual indicator, at puwede itong manu-manong i-reset. Makikita lang ang feature na ito kapag in-enable sa mga advanced na setting.
- ✨ **Mga Awit sa Pinyin**: Nagdagdag ng setting na puwedeng i-on o i-off para gamitin ang mga awit sa pinyin sa halip na ang karaniwang awit sa mga pulong na Chinese ang wika.

## v26.2.0

### ✨ Mga Bagong Feature

- ✨ **Pagsusuri sa Disk Space**: Binabantayan na ng app ang disk space at nag-aabiso ito kapag kaunti na lang ang natitira.

## v26.1.5

### ✨ Mga Bagong Feature

- ✨ **Media ng Memoryal**: Awtomatikong kinukuha ang banner at pambungad na video ng Memoryal sa mga suportadong wika kapag napili ang petsa ng Memoryal.

## v26.1.0

### ✨ Mga Bagong Feature

- ✨ **Awtomatikong Pag-sync ng Iskedyul ng Pulong**: Puwede nang awtomatikong i-sync ang mga petsa at oras ng pulong sa opisyal na website. Naka-enable ito bilang default, at puwede itong manu-manong patakbuhin o i-disable sa mga advanced na setting.
- ✨ **Mga Darating na Pagbabago sa Iskedyul**: Kapag gumawa ng kongregasyon gamit ang paghahanap sa website, isinasama na ng app ang mga darating na pagbabago sa iskedyul, kung mayroon.
- ✨ **Shared Cache Para sa mga Installation sa Buong Computer**: Bilang default, iisang data folder na ang ginagamit ng mga installation sa buong computer, kaya mas matipid ang storage at bandwidth para sa maraming user sa iisang computer.

## v25.12.2

### ✨ Mga Bagong Feature

- ✨ **Mga button ng Zoom/Pan**: Puwede nang pindutin nang matagal ang mga button ng zoom at pan para tuloy-tuloy ang pag-adjust.

## v25.12.0

### ✨ Mga Bagong Feature

- ✨ **Context Menu Para sa Maraming Napili**: Puwede nang gamitin ang mga aksiyon sa right-click menu kapag maraming media item ang napili.
- ✨ **Mga Keyboard Shortcut**: Idinagdag ang `Ctrl/Cmd+A` para piliin ang lahat ng media, `H` para itago ang napiling media, at `Shift+Up/Down` para ilipat ang pagpili gamit ang keyboard.
- ✨ **Mga Setting sa Video ng Pag-aaral sa Bantayan**: Nagdagdag ng setting para hindi isama ang mga karagdagang video sa Pag-aaral sa Bantayan.
- ✨ **Mga Seksiyong Puwedeng I-collapse**: Puwede nang i-collapse ang mga seksiyon sa mga araw na walang pulong para mas malinis tingnan.
- ✨ **Website ng JW Events**: Puwede nang ipakita ang website ng JW Events bukod sa pangunahing opisyal na website.
- ✨ **Pag-customize sa Pag-import ng Playlist**: Puwede nang i-customize ang prefix na idinadagdag sa mga media item kapag nag-i-import ng mga JW playlist.
- ✨ **Pag-navigate Pagkatapos ng Pagmi-mirror ng Website**: Nagdagdag ng setting na puwedeng i-on o i-off para awtomatikong pumunta sa listahan ng media pagkatapos ihinto ang pagmi-mirror ng website.
- ✨ **Mga Kontrol sa Pagre-record sa OBS**: Puwede nang kontrolin ang pagre-record sa OBS.
- ✨ **Preview ng Taunang Teksto**: Simula sa Disyembre ng bawat taon, puwede nang i-preview ang taunang teksto para sa susunod na taon.
- ✨ **Mga Notification ng Update**: Nagdagdag ng mga babala kapag beta na bersiyon ang ginagamit o kapag naka-disable ang mga update, at pinahusay ang pagpapakita ng progreso ng pagda-download ng update.
- ✨ **Mga Setting sa Hardware Acceleration**: Nagdagdag ng opsiyon para permanenteng i-disable ang hardware acceleration kung kailangan.

## v25.11.0

### ✨ Mga Bagong Feature

- ✨ **Pagpili ng Media sa JWPUB**: Puwede nang pumili ng isa-isang media mula sa mga JWPUB file.
- ✨ **Awtomatikong I-focus ang Media Window**: Nagdagdag ng opsiyonal na setting para awtomatikong i-focus ang media window pagkasimula ng pagse-share ng screen sa Zoom.
- ✨ **Cursor Overlay sa Screen ng TV**: Pinahusay ang cursor overlay sa window ng website para mas makita ang cursor ng mouse sa mga screen ng TV.
- ✨ **Pagre-record ng Pulong**: Nagdagdag ng bagong feature sa pagre-record ng pulong, para makontrol ang isang external na app sa pagre-record.
- ✨ **Paghahanap sa Site**: Puwede nang maghanap ng media o publikasyon sa site gamit ang smart search.
- ✨ **Madaling Manu-manong Pag-import ng Publikasyon**: Puwede nang madaling mag-import ng mga publikasyon mula sa opisyal na website, gaya ng magasin, aklat, programa, at imbitasyon.
- ✨ **Mga Pagpapahusay sa Sign Language**: Para sa mga sign language, nagtatanong na muna ang app bago i-play ang buong file, at puwede nang pumili ng maraming clip, gaya ng kapag magkakasunod na babasahin ang ilang parapo.
- ✨ **Pag-navigate sa mga Clip**: Ipinapakita na ang haba ng bawat clip sa listahan ng mga clip, at pinahusay ang pag-navigate sa mga clip.
- 🛠️ **Media Display**: Tiniyak na lalabas ang media display kapag nagsimula ang playback, kahit nakatago ito dati.

## v25.10.1

### ✨ Mga Bagong Feature

- ✨ **Setup Wizard – Hakbang Para sa Zoom**: Nagdagdag ng hakbang para sa integration sa Zoom sa setup wizard para mas madali ang unang pag-set up.
- ✨ **Mga Pagpapahusay sa Pagpili ng Screen**: Ipinapakita na sa popup ng media display ang eksaktong larawan ng lahat ng screen, pati na ang kasalukuyang laki at puwesto ng pangunahing window. Dahil dito, mas madali nang piliin ang tamang screen kung saan dapat ipakita ang media window.
- ✨ **Gustong Screen ng Media Window**: Tatandaan na ng app ang gustong screen kung saan ipapakita ang media window, kung may pinili ang user.

## v25.10.0

### ✨ Mga Bagong Feature

- ✨ **Simulan ang Playback nang Naka-pause**: Nagdagdag ng bagong setting para magsimulang naka-pause ang playback, na makakatulong sa mga AV operator para maihanda muna ang setup nila (gaya ng pagsisimula ng pagse-share sa Zoom) bago magsimulang mag-play ang media sa media window.
- ✨ **Mga Notification ng Update**: Aabisuhan na ang mga user tungkol sa mga update sa pamamagitan ng banner sa app, kung saan puwede ring i-install agad ang mga update sa halip na hintayin ang susunod na pag-restart ng app.
- ✨ **Mga Custom Event**: Nagdagdag ng opsiyonal na mga event hook na puwedeng mag-trigger ng mga keyboard shortcut kapag may natukoy na partikular na mga event. Makakatulong ito sa mga AV operator para awtomatikong magawa ang mga aksiyon sa labas ng app. Halimbawa, puwedeng i-on at i-off ang mga smart light bago at pagkatapos mag-play ang media sa mga auditorium na gumagamit ng projector; o puwedeng magpatakbo ng script pagkatapos i-play ang huling awit ng pulong para i-automate ang iba't ibang aksiyon sa isang Zoom meeting.

## v25.9.1

### ✨ Mga Bagong Feature

- ✨ **Pagiging Always on Top at Full-Screen ng Media Window**: Inayos at pinahusay ang pagiging always-on-top ng media window, na awtomatikong nag-a-adjust depende kung naka-full-screen ito.
- ✨ **Setting ng Format ng Petsa**: Nagdagdag ng setting para mapili ng user ang format ng pagpapakita ng petsa.
- ✨ **Crossfade ng Media**: Gumagamit na ng crossfade transition sa pagpapakita ng media, sa halip na ang dating mas biglang fade-to-black na transition.
- ✨ **Awtomatikong Paghinto ng Musika**: Inayos ang awtomatikong paghinto ng background music para pareho ang gawi nito awtomatiko man o hindi nagsimula ang musika
- ✨ **Click-Through sa Hindi Aktibong Window sa macOS**: In-enable ang click passthrough ng mouse sa pangunahing window sa macOS, kaya dapat ay mas madali nang kontrolin ang app kahit hindi ito naka-focus.

## v25.9.0

### ✨ Mga Bagong Feature

- ✨ **Mga Pagpapahusay sa Download Popup**: Nagdagdag ng button para mag-refresh at ng pagpapangkat ng mga download ayon sa petsa sa download popup.
- ✨ **Pag-alala sa Pagkakasunod-sunod ng Binabantayang Media**: Tinatandaan na ang pagkakasunod-sunod ng mga seksiyon para sa mga media item mula sa binabantayang folder.

## v25.8.3

### ✨ Mga Bagong Feature

- ✨ **Fade Transition ng Media Window**: Nagdagdag ng bagong advanced na setting para dahan-dahang lumitaw at maglaho ang media window, para mas maayos ang mga transition.
- ✨ **Kontrol sa Haba ng Larawan at Pagsubaybay sa Progreso**: Nagdagdag ng kontrol sa haba ng pagpapakita ng larawan at pagsubaybay sa progreso para sa mga seksiyong inuulit.

## v25.8.1

### ✨ Mga Bagong Feature

- ✨ **Mga Custom na Seksiyon ng Media**: Kumpletong sistema para gumawa, mag-edit, at mag-manage ng mga custom na seksiyon ng media, na puwedeng lagyan ng sariling kulay at ayusin ang pagkakasunod-sunod gamit ang drag-and-drop.
- ✨ **Mga Divider ng Media**: Puwede nang magdagdag ng mga divider na may pamagat sa mga listahan ng media para mas organisado, na may opsiyong ilagay ang mga ito sa itaas o sa ibaba.
- ✨ **Pag-uulit ng Seksiyon**: Puwede nang i-enable ang tuloy-tuloy na playback sa mga partikular na seksiyon para paulit-ulit na mag-play ang media nang walang patlang.
- ✨ **Integration sa Zoom**: Awtomatikong sinisimulan at inihihinto ang pagse-share ng screen kasabay ng playback ng media.

## v25.7.0

### ✨ Mga Bagong Feature

- Walang bagong feature sa bersiyong ito!

## 25.6.0

### ✨ Mga Bagong Feature

- ✨ **Setting para sa metered connection**: Nagdagdag ng bagong setting para mabawasan ang bandwidth na nagagamit sa pagda-download kapag metered ang connection.
- ✨ **Pinahusay na pag-handle sa streamed media**: Mas maayos na suporta sa streamed media, kaya nabawasan ang mga problemang dulot ng latency.

## 25.5.0

### ✨ Mga Bagong Feature

- 🖼️ **Pag-delay sa OBS Para sa mga Larawan**: Nagdagdag ng setting sa OBS Studio para i-delay ang pagpapalit ng scene kapag nagpapakita ng mga larawan, para mas maayos ang mga transition.
- 🔊 **Suporta sa `.m4a` Audio Format**: Idinagdag ang compatibility sa mga `.m4a` audio file para madagdagan ang mga klase ng media na suportado.

## 25.4.0

### ✨ Mga Bagong Feature

- 🇵🇭 **Bagong Wika: Tagalog**: Idinagdag ang Tagalog, pinalawak ang paggamit ng app sa iba't ibang wika.
- 🎞 **Suporta sa `.m4v` Video Format**: Puwede nang i-play ang mga `.m4v` file para mapahusay ang compatibility ng media.

## 25.3.1

### ✨ Mga Bagong Feature

- 🌏 **Bagong Wika: Korean**: Idinagdag ang Korean, para mas maraming user ang makagamit ng app.

## 25.3.0

### ✨ Mga Bagong Feature

- 🎵 **Mag-play ng Background Music kasama ang Video**: Patuloy na pagpe-play ng background music habang tinitingnan ang mga video.
- 🎥 **Camera Feed Para sa Sign Language Media**: Magpakita ng camera feed sa media window para sa mga gumagamit ng sign language.
- 📅 **Awtomatikong Petsa ng Memoryal at Background**: Awtomatikong tukuyin at i-set ang petsa ng Memoryal at ihanda ang background image para rito.
- 📜 **Ipakita ang Release Notes sa App**: Ipakita ang release notes sa mismong app para madaling makita ng mga user ang mga binago pagkatapos ng update.

## 25.2.1

### ✨ Mga Bagong Feature

- 🔄 **Payagan ang Pagkonekta Uli sa OBS**: Puwede nang manu-manong piliting kumonekta uli ang OBS kapag kailangan.
- 🗑 **Awtomatikong Pag-alis ng mga Lumang Folder ng Petsa sa Export**: Awtomatikong inaalis ang mga lumang folder ng petsa sa export para manatiling maayos ang storage.

## 25.2.0

### ✨ Mga Bagong Feature

- 🌍 **Gamitin ang Locale ng System Bilang Default**: Awtomatikong inaalam at ginagamit ang locale ng system para mas akma sa iyo ang app.
- 🏷 **Suporta sa Tag sa Na-export na Media**: Nilalagyan na ng mga metadata tag ang mga na-export na media file para mas organisado ang mga ito.
- 🔄 **Awtomatikong Pagda-downgrade Mula sa Beta Papunta sa Stable**: Puwede nang awtomatikong mag-downgrade mula sa beta na bersiyon papunta sa stable na bersiyon kapag kailangan.
- 🌐 **Kunin ang Pinakabagong MEPS Language Index**: Direktang kinukuha ang pinakabagong mga MEPS language index mula sa opisyal na website, para laging updated ang suporta sa mga wika.

## 25.1.0

### ✨ Mga Bagong Feature

- 📅 **Buksan ang mga Naunang Petsa**: Puwede nang buksan ang mga naunang petsa sa kasalukuyang linggo, na kapaki-pakinabang kapag inilipat sa mas huling araw ng linggo ang pulong.
- 🛑 **Error Banner Para sa OBS Studio**: May lumalabas nang error banner kapag hindi nakakonekta ang OBS Studio sa araw ng pulong, para siguradong maalerto ang mga user.
- 📚 **Ipangkat ang Media Ayon sa Publikasyon**: Pinagsasama-sama ang media mula sa iisang binanggit na publikasyon para mas malinis at mas organisado ang listahan ng media.
- 🎵 **Babala sa Dobleng Awit**: May babala na kapag mahigit sa isang beses nakalista ang isang awit sa listahan ng media para sa mga pulong sa dulong sanlinggo.
- 🔄 **Pagpaplano ng mga Darating na Iskedyul**: Puwede nang iplano ang mga darating na pagbabago sa iskedyul ng pulong, na kapaki-pakinabang para sa taunang pagbabago ng iskedyul o para sa dalaw ng tagapangasiwa ng sirkito sa kalapit na kongregasyon.

## 24.11.0

### ✨ Mga Bagong Feature

- 🖥️ **Pagpapakita ng Website sa macOS**: Puwede nang ipakita ang website sa macOS 🚀
- ⌨️ **Mga Keyboard Shortcut sa Playback**: May mga keyboard shortcut na para ihinto, i-pause, at ituloy ang playback ng media 🚀
- 🌐 **Custom na Address sa Pagda-download ng Media**: Puwede nang itakda ang web address kung saan ida-download ang media 🚀
- 🎬 **Instant Scene Picker sa OBS**: Nagdagdag ng instant scene picker para sa OBS Studio at binago nang husto ang pagpili ng scene sa mga setting
- 📖 **Mas Maraming Wika sa Dokumentasyon**: Mas marami nang wika ang suportado ng website ng dokumentasyon

## 24.10.10

### ✨ Mga Bagong Feature

- ⌨️ **Mga Shortcut sa Pag-navigate sa Media**: Nagdagdag ng mga keyboard shortcut para pumunta sa susunod o naunang media item
- 🖱️ **Right-Click Menu ng Media Item**: Nagdagdag ng right-click menu sa mga media item para itago at i-rename ang mga ito
- ✂️ **Pag-import ng Na-trim na JWL Playlist**: Sinusunod na ang na-trim na oras ng video sa mga na-import na JWL playlist

## 24.10.9

### ✨ Mga Bagong Feature

- 🗑️ **I-delete ang Karagdagang Media sa Isang Araw**: Nagdagdag ng opsiyon para i-delete ang lahat ng karagdagang media file para sa kasalukuyang napiling araw
