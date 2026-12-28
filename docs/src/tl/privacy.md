# Patakaran sa privacy {#privacy-policy}

Epektibo simula: Disyembre 26, 2026

Ang Meeting Media Manager (M³) ay isang libre at open-source na app na ginawa ng mga boluntaryo. Ipinapaliwanag ng patakarang ito kung anong data ang hinahawakan ng M³ at kung saan ito napupunta. Saklaw nito ang bawat bersiyon ng M³: ang mga installer at portable na bersiyon mula sa website na ito, at ang mga bersiyon sa Microsoft Store at Snap Store.

**Sa madaling sabi:** Walang account, walang ad, at walang tracker para sa advertising o marketing ang M³. Nananatili sa computer mo ang mga setting at media mo. Para mahanap at maayos ang mga problema, nagpapadala ang M³ ng diagnostic data sa mga developer nito: mga error report, at impormasyon tungkol sa bawat session at kung gaano kabilis tumatakbo ang M³. Ginagawa ng M³ ang lahat ng makakaya nito para hindi maisama ang anumang puwedeng magpakilala sa iyo o sa kongregasyon mo, at hindi ini-store ang IP address mo.

## Ano ang nananatili sa computer mo {#on-your-computer}

Ini-store ng M³ ang sumusunod sa data folder nito sa computer mo:

- ang mga setting ng bawat kongregasyon o grupo, gaya ng pangalan nito, iskedyul ng pulong, wika, at mga integration;
- ang media at mga publikasyon na dina-download nito, at ang media na idinadagdag mo;
- ang password para sa OBS Studio, kung ginagamit mo ito. Ine-encrypt ito ng M³ gamit ang password storage ng operating system mo kapag available ito; kapag hindi, ini-store ito ng M³ bilang plain text at sinasabi ito sa iyo;
- ang mga setting ng integration sa Zoom, kung ginagamit mo ito;
- isang log ng ginawa ng M³ sa huling 5 session nito, para sa mga debug package (tingnan sa ibaba). Hindi isinasama rito ng M³ ang mga pangalan ng mga folder at file mo, ang mga web address na hindi nito mismo ginagamit, at ang pangalan ng computer mo at ng user mo.

Kasama sa mga error report ang ilan sa mga setting na ito (tingnan sa ibaba), pero hindi kailanman ang mga puwedeng magpakilala sa iyo o sa kongregasyon mo.

Kung ipapakita mo ang feed ng isang camera sa media window (isang opsiyon para sa mga kongregasyon sa sign language), ipinapakita lang ito: hindi ito nire-record, sine-save, o ipinapadala ng M³. Ang preview ng media window na ipinapakita sa iyo ng M³ ay kinukuha sa computer mo, at hindi rin ito sine-save o ipinapadala.

Puwede mong i-delete ang lahat ng ito anumang oras, sa pamamagitan ng pag-delete sa data folder ng M³. Sa Windows, nade-delete din ito kapag in-uninstall mo ang M³. Sa bersiyon ng Snap Store, hindi ito nabubura kapag in-uninstall mo ito, maliban kung hilingin mong burahin ito (`snap remove --purge`).

## Diagnostic data {#error-reports}

Nagpapadala ang M³ ng diagnostic data sa [Sentry](https://sentry.io), ang serbisyong ginagamit ng mga developer nito para mahanap at maayos ang mga bug.

**Mga error report**, kapag may nangyaring mali sa M³. Puwedeng maglaman ang isang report ng:

- ang error, at kung saan sa code ng M³ ito nangyari;
- ang bersiyon ng M³ at kung paano mo ito in-install, ang operating system mo at ang bersiyon nito, ang wika at time zone mo, at basic na impormasyon tungkol sa hardware mo, gaya ng graphics card mo;
- ang mga hakbang na humantong sa error, gaya ng mga page na binuksan sa M³ at ng mga file na dina-download nito;
- ang kalagayan ng M³ nang panahong iyon: ang mga setting nito, at kung ano ang ginagawa nito, gaya ng media na nagpe-play o ng pulong na inihahanda nito;
- kapag nag-crash ang isang bahagi ng M³, isang crash report ng bahaging iyon, na puwedeng magsama ng ilang bahagi ng memory nito nang mag-crash ito.

**Impormasyon tungkol sa session**, tuwing tumatakbo ang M³: kung kailan ito nagsimula at kung normal itong natapos o nag-crash, kasama ang bersiyon ng M³ at ang operating system mo.

**Impormasyon tungkol sa performance**, sa bawat session: kung gaano katagal bago magbukas ang mga page ng M³, at kung gaano katagal ang mga request nito sa mga server sa ibaba, kasama ang mga address nila.

**Mga debug package**, kapag nagpadala ka lang ng isa, gamit ang **Magpadala ng debug package** sa window na "Tungkol sa app na ito" ng M³. Puwedeng maglaman ang isang package ng impormasyon tungkol sa system mo, sa mga screen nito, at sa graphics nito, ng log ng M³ sa huling 5 session nito, ng mga setting nito, at ng ginagawa nito; ikaw ang pipili kung alin sa mga ito ang ipapadala, at ipapakita sa iyo ng M³ kung ano mismo ang laman ng bawat isa bago mo ito ipadala. Bukod sa nakalista sa ibaba, hindi isinasama ng M³ sa isang package ang mga pinangalanan o isinulat mo sa M³: ang mga pangalan ng mga custom na seksiyon, divider, at item sa checklist, ang mga pamagat ng media na idinadagdag mo, ang mga note mo, ang mga pangalan ng mga naka-pair na device, at ang mga pangalan ng mga scene sa OBS Studio, na nagiging "scene 1", "scene 2", at iba pa. Nagkakaroon ng maikling code ang isang package, na puwede mong ibigay kapag nag-report ka ng problema para mahanap ito ng mga developer. Ang mga maintainer lang ng M³ ang makakakita nito: hindi ito ipo-post kahit saan na makikita ng publiko.

### Ano ang hindi isinasama ng M³ {#left-out}

Bago ipadala ang diagnostic data nito, inaalis ng M³ ang anumang puwedeng magpakilala sa iyo o sa kongregasyon mo:

- ang pangalan ng kongregasyon, ang Zoom meeting ID nito, at ang mga pangalan ng mga participant sa Zoom;
- ang PIN ng mga setting at ang password ng OBS Studio;
- ang mga pangalan ng mga folder at file sa computer mo: ang drive o pinakamataas na folder lang ng isang folder, at ang uri ng isang file, ang natitira;
- ang mga note na idinadagdag mo sa mga media item;
- ang address sa setting na "Address ng website", kapag hindi ito ang default;
- ang user name mo, sa mga folder path ng mga report nito.

May isang pagbubukod. Kapag may problema sa Zoom, puwede ring sabihin ng isang report kung ano ang ipinakita ng Zoom sa screen, gaya ng mga window nito at ng mga pangalan ng mga button nito, para maintindihan ang problema. Ginagawa ng M³ ang lahat ng makakaya nito para hindi maisama roon ang anumang puwedeng magpakilala sa isang tao: hindi nito isinasama ang inililista ng Zoom, gaya ng mga participant, mga chat message, at mga window na puwedeng i-share, at itinatago nito ang mahahabang numero, gaya ng mga meeting ID, passcode, at numero ng telepono. Puwede ring magpakita ang Zoom ng pangalan sa ibang lugar, gaya ng sa isang notice na may nagtaas ng kamay, kaya hindi magagarantiyahan ng M³ na hinding-hindi maisasama ang anumang pangalan sa bahaging iyon ng isang report.

Walang pangalan, email address, o account sa data, dahil wala namang ganito ang M³. Hinihiling ng M³ sa Sentry na huwag i-record ang IP address mo, at naka-set ang Sentry na huwag itong i-store.

Ginagamit lang ng mga maintainer ng M³ ang data na ito para mahanap at maayos ang mga problema. Ini-store ito ng Sentry sa United States at binubura ito pagkalipas ng limitadong panahon. Ipinapaliwanag ng [patakaran sa privacy ng Sentry](https://sentry.io/privacy/) kung paano nito hinahawakan ang data.

## Mga server na kinokonektahan ng M³ {#connections}

Para magawa ang trabaho nito, kumokonekta ang M³ sa mga server sa ibaba. Gaya ng anumang website na binibisita mo, nakikita ng mga server na ito ang IP address ng computer mo.

- **Ang opisyal na website ng mga Saksi ni Jehova** at ang mga download server nito, para i-download ang media at mga publikasyon para sa pulong, at ang impormasyon tungkol sa mga ito. Ang sariling patakaran sa privacy ng website na iyon ang sumasaklaw sa natatanggap nito.
- **GitHub**, kung saan inilalabas ang M³, para tingnan kung may update ang M³ at i-download ang mga ito, para ipakita kung ano ang bago rito at ang mga patalastas ng mga developer nito, at para malaman ang petsa ng Memoryal. Ang mga bersiyon sa Microsoft Store at Snap Store naman ay kumukuha ng mga update mula sa store nila.
- **jsDelivr**, para i-download ang mga font na kailangan ng ilang wika, at ang component na ginagamit ng M³ para magbasa ng mga PDF file.
- **Apple, Cloudflare, icanhazip.com, at ipify.org**, para tingnan kung nakakonekta sa internet ang computer mo.
- **Cloudflare, o Apple kung hindi ma-access ang Cloudflare**, para makuha ang tamang oras, sakaling mali ang orasan ng computer mo. Puwede mo itong i-off sa mga setting ng M³.
- **ip-api.com**, kapag may hindi na-download lang, para malaman kung nasaang bansa ang computer mo. Tumutulong ito sa M³ na makita ang pagkakaiba ng inaasahang problema at ng error.
- **Sentry**, para ipadala ang diagnostic data na nabanggit sa itaas.

Kung ginagamit mo ang mga ito, gumagana rin ang M³ kasama ng mga sumusunod, sa computer mo o sa local network mo:

- **Zoom:** Kinokontrol ng M³ ang Zoom app sa computer mo. Wala itong ipinapadala mismo sa mga server ng Zoom.
- **OBS Studio:** Kumokonekta ang M³ sa OBS Studio sa computer mo.
- **Ang remote view:** Nagpapatakbo ang M³ ng isang maliit na web server sa local network mo, para maipakita ng tablet o phone na na-pair mo rito ang timer ng pulong, ang countdown bago ang pulong, ang mga nakataas na kamay sa Zoom, at, kung i-o-on mo ito, ang larawan o video na ipinapakita ng media window (ang file lang na iyon, sa mga naka-pair na device lang, habang ipinapakita ito). Sa computer mo lang tinatandaan ang mga naka-pair na device.

Kapag ipinakita mo ang opisyal na website ng mga Saksi ni Jehova sa website window ng M³, gumagana ito gaya sa isang web browser.

## Mga store {#stores}

Kung i-install mo ang M³ mula sa Microsoft Store o sa Snap Store, ang store na iyon ang bahala sa pag-install at mga update nito, ayon sa sarili nitong patakaran sa privacy. Pareho ang paggana ng M³ mismo sa bawat bersiyon.

## Mga pagbabago sa patakarang ito {#changes}

Kung magbabago ang paraan ng paghawak ng M³ sa data, ia-update ang page na ito, at may bagong petsa sa itaas. Nasa [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md) ang history nito.

## Mga tanong {#questions}

Kung may tanong ka tungkol sa patakarang ito o sa data mo, [mag-open ng issue sa GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
