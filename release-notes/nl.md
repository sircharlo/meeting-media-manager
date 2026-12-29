<!-- markdownlint-disable no-duplicate-heading -->

# Wat is er nieuw

Voor de volledige lijst van wijzigingen tussen versies, zie ons CHANGELOG.md bestand op GitHub.

## AANKOMENDE VERSIE

### ✨ Nieuwe functies

- ✨ **Zoom-vergaderbeheerder**: Open de vergadering, deel media, zet de microfoon en de camera aan of uit, demp iedereen en reageer op opgestoken handen in Zoom, nu ook op macOS, in welke taal Zoom ook staat, met hulp van de configuratieassistent. De vensterindeling blijft alleen op Windows beschikbaar. _(bèta)_
- ✨ **Vergadertimer**: De onderdelen van de doordeweekse vergadering komen uit het werkboek van de week, met hun titels, aantal en tijden, in plaats van dat er wordt gevraagd hoeveel onderdelen elke sectie heeft. Tijden en aantallen onderdelen die met de hand zijn aangepast, blijven behouden.
- ✨ **Medialijst**: De media van de doordeweekse vergadering staan gegroepeerd onder de titel en de tijd van het onderdeel uit het werkboek waar ze bij horen. Elk onderdeel, ook de Gemeentebijbelstudie, heeft de kleur van zijn sectie, en media die bij meerdere onderdelen horen, staan onder elk daarvan.
- ✨ **Medialijst**: De afbeeldingen van de Wachttoren-studie staan gegroepeerd onder de paragrafen waar ze bij horen, net als de onderdelen van de doordeweekse vergadering. Afbeeldingen die bij geen enkele paragraaf horen, zoals die van een kader, staan onder **Kaders en andere media**.
- ✨ **Medialijst**: De Wachttoren-studie krijgt de kleur van het artikel van de week, net als in het tijdschrift.
- ✨ **Onderdelen via Zoom**: Een onderdeel dat via Zoom wordt verzorgd, toon je op de tv met één knop naast de titel in de medialijst, **Zoom op tv tonen**, en met dezelfde knop haal je het mediavenster terug. Die knop vervangt de stappen **Mediavenster verbergen** en **Mediavenster tonen**. Zodra Zoom in M³ is ingesteld, heeft elk onderdeel de knop, ook zonder media; bij de openbare lezing en de Wachttoren-studie staat hij naast de titel van de sectie.
- ✨ **Onderdelen via Zoom**: Terwijl de tv Zoom toont, laat een oranje balk onder in het venster zien welk onderdeel bezig is en hoelang al, met een knop om het mediavenster terug te halen.

## v26.12.5

### ✨ Nieuwe functies

- ✨ **OBS Studio en Zoom**: Met een nieuwe instelling, **Afbeeldingen delen via OBS Studio en video's via Zoom**, werken beide integraties samen wanneer ze allebei zijn ingesteld: afbeeldingen worden in Zoom getoond via de afbeeldings- of mediascène van OBS Studio, terwijl video's en andere media rechtstreeks in Zoom worden gedeeld en OBS Studio op zijn camerascène blijft. De instelling staat standaard uit, onder OBS Studio in Instellingen.
- ✨ **Weergave op afstand**: Met een nieuwe instelling, **Opgestoken handen altijd als lijst tonen**, staan de Zoom-deelnemers die hun hand hebben opgestoken altijd in de genummerde lijst naast de timer, in plaats van de grote gele hand en de regel met namen, ook zonder Focusindeling en zonder foto of video. De instelling staat standaard uit, onder Weergave op afstand in Instellingen.
- ✨ **Lokale taalvariant**: Gebruik de regionale versie van een video als de officiële website er een heeft, zoals Canadees-Frans voor een Franse gemeente in Canada. M³ gebruikt die versie als ze even lang is als de gebruikelijke versie, want dan is het dezelfde film met een eigen soundtrack. Als de lengte verschilt, is het een andere film: M³ houdt de gebruikelijke versie en markeert de video in de medialijst. Die knop opent een vergelijking naast elkaar van beide versies, met beelden uit beide op dezelfde momenten, om te kiezen welke je gebruikt. De nieuwe instelling **Lokale taalvariant**, onder de mediataal, kiest de variant op basis van de tijdzone en de regionale instellingen van de computer, zonder de locatie op te zoeken. De instelling staat aan voor nieuwe profielen. Bestaande profielen houden de instelling uit, en M³ stelt haar voor wanneer hun regio een variant heeft. De videobrowser markeert ook de video's die beschikbaar zijn in de lokale variant.
- ✨ **Vergadertimer**: Met een nieuwe instelling, **Studie inkorten bij een late start**, telt de timer de Gemeentebijbelstudie en de Wachttoren-studie af tot hun geplande eindtijd, zodat een studie die te laat begint, wordt ingekort en de vergadering toch op tijd kan eindigen. Een studie krijgt nooit meer dan de geplande tijd. De instelling staat standaard uit, onder Vergadertimer in Instellingen.
- ✨ **Stappen voor onderdelen via Zoom**: Voeg voor elk onderdeel via Zoom een stap **Mediavenster verbergen** en een stap **Mediavenster tonen** toe aan de medialijst. Klik op de eerste als het onderdeel begint, zodat de tv Zoom toont, en op de tweede zodra het voorbij is. Als M³ vóór een vergadering vraagt of iemand een onderdeel via Zoom heeft, leidt het antwoord **Ja** naar een keuze van onderdelen, met snelkeuzes voor de gebruikelijke onderdelen en alle leerlingtoewijzingen, en ruimte voor eigen onderdelen. Bij een doordeweeks onderdeel waarvan de sectie nog andere onderdelen heeft, vraagt M³ welke media erbij horen en zet het de stappen ervan eromheen. De stappen van de openbare lezing komen na het openingslied, rond de media van de lezing. De stappen kunnen overal naartoe gesleept worden, maar de stap **Mediavenster tonen** van een onderdeel blijft altijd na de bijbehorende stap **Mediavenster verbergen**, en elke stap laat zien wat een klik erop op de tv brengt: wie het onderdeel via Zoom heeft, of het mediavenster. De onderdelen zijn genummerd zoals in het werkboek. Wijzig de onderdelen op elke dag via **Media toevoegen** › **Stappen voor onderdelen via Zoom**, of doorloop de hele configuratie opnieuw voor de vergadering van vandaag via **Media toevoegen** › **Zoom instellen voor deelnemers op afstand**.
- ✨ **Diagnosepakketten**: Als er iets misgaat, stuur de ontwikkelaars van M³ dan vanuit het venster "Over deze app" een diagnosepakket: informatie over je systeem, het logboek van de laatste 5 sessies van M³, zijn instellingen en waar het mee bezig was. Kies welke van deze onderdelen je verstuurt, en bekijk eerst precies wat elk ervan bevat. M³ laat weg wat jou of je gemeente zou kunnen identificeren, zoals namen, notities, wachtwoorden en de namen van je mappen en bestanden, en alleen de ontwikkelaars kunnen het pakket zien. Het pakket krijgt een korte code: **Probleem op GitHub melden** opent het formulier voor bugmeldingen, met die code, de versie van M³ en je besturingssysteem al ingevuld. **Probleem melden**, ook in het venster "Over deze app", stelt één keer per sessie voor om eerst een pakket te versturen.

## v26.12.3

### ✨ Nieuwe functies

- ✨ **Juiste tijd**: Als de klok van de computer 30 seconden tot 15 minuten achter- of voorloopt, gaat M³ nu uit van de juiste tijd, die het zelf online controleert, en laat het je dat weten. Het aftellen tot de vergadering, de vergadertimer, de achtergrondmuziek, de Zoom-automatiseringen en de weergave op afstand volgen allemaal die tijd. De klok van de computer zelf wordt niet veranderd. Als die meer afwijkt, is de datum, tijd of tijdzone niet goed ingesteld: M³ laat je dat dan weten en gaat net als voorheen uit van de klok van de computer. Wil je altijd de klok van de computer gebruiken, schakel dan **De tijd corrigeren als de klok van deze computer niet goed staat** uit bij de **Algemene voorkeuren**.
- ✨ **Talen**: M³ is nu beschikbaar in het Japans, Roemeens en Swahili.

## v26.12.1

### ✨ Nieuwe functies

- ✨ **Medianotities**: Met een nieuwe instelling, **Notities bij media-items**, kun je via het menu van een media-item een korte notitie toevoegen, zoals het woord of de zin waarmee de spreker tijdens de openbare lezing aangeeft dat het tijd is om een afbeelding of video te tonen. De notitie staat in kleinere, cursieve tekst onder de naam van het item; houd je de muisaanwijzer erop, dan zie je de volledige notitie, en ook de zoekfunctie van de medialijst vindt haar. Ze is alleen voor jou, in M³: ze wordt nooit getoond in het mediavenster of de weergave op afstand, nooit gebruikt voor de namen van geëxporteerde bestanden en nooit opgenomen in foutrapporten, en het item behoudt zijn eigen naam. Notities blijven bij hun items als die worden verplaatst, gesorteerd of opnieuw opgehaald, en als je de instelling uitschakelt, worden ze alleen verborgen. De instelling staat standaard uit, onder Interface en sneltoetsen in Instellingen.
- ✨ **Zoomen/verschuiven**: Twee nieuwe instellingen helpen om een ingezoomde afbeelding precies opzij of omhoog en omlaag te verschuiven, wat bij het slepen van de miniatuur lastig precies lukt, vooral als je ver hebt ingezoomd. **Pijlen tonen op ingezoomde afbeeldingen** brengt de pijlen bovenaan de miniatuur van een ingezoomde afbeelding terug, naast het slepen: klik op een pijl om een stukje te verschuiven, of houd hem ingedrukt om te blijven verschuiven, met de muis of met een vinger. Met **Shift ingedrukt houden om ingezoomde afbeeldingen in een rechte lijn te verschuiven** beweegt de afbeelding, als je Shift ingedrukt houdt tijdens het slepen van de miniatuur, alleen in de richting waarin je het meest sleept. Shift + klik selecteert nog steeds een reeks media-items, en Shift + muiswiel zoomt nog steeds. Beide instellingen staan standaard uit, onder Interface en sneltoetsen in Instellingen.
- ✨ **Ongedaan maken in de medialijst**: Met een nieuwe instelling, **Wijzigingen in de medialijst ongedaan maken**, kun je het verbergen, verwijderen en verplaatsen van media-items gemakkelijk terugdraaien, bijvoorbeeld na een verkeerde klik tijdens een vergadering. Na elk van deze wijzigingen toont M³ een paar seconden de knop **Ongedaan maken**, en Ctrl+Z (Cmd+Z op een Mac) maakt de recente wijzigingen één voor één ongedaan, tot de laatste 20, zolang er geen andere dag of ander profiel wordt getoond. Onder verplaatsen valt ook een nieuwe volgorde, door te slepen of met **Naar boven verplaatsen**/**Naar beneden verplaatsen**, **Naar sectie verplaatsen** en **Volgorde resetten**. In tekstvelden maakt Ctrl+Z nog steeds het typen ongedaan. De instelling staat standaard uit, onder Interface en sneltoetsen in Instellingen.
- ✨ **Media voorbereiden**: Een media-item kan nu in het hoofdvenster van M³ klaargezet worden voordat iemand het ziet. **Voorbereiden** in het menu van elke video, elk audiobestand en elke afbeelding, en de tijdsduur op de miniatuur van een video of audiobestand openen het in een eigen weergave, gemarkeerd als niet live met een gestreepte groene rand, waarin niets het mediavenster bereikt. Die vervangt het venster voor het instellen van aangepaste start- en eindtijden. Een video speelt daar zonder geluid af, met een tijdbalk en knoppen (of de toetsen ← en →) om één frame per keer terug of vooruit te gaan. De start en het einde stel je in door de grepen van een groene balk te slepen (het beeld volgt ze), met **Start hier** en **Einde hier**, of door exacte tijden te typen, en de weergave toont hoe lang het item op het scherm wordt afgespeeld. Een afbeelding kun je daar inzoomen en verschuiven, groter dan op de miniatuur, die meebeweegt, met de pijlen en het slepen met Shift van de nieuwe instellingen voor zoomen/verschuiven als die aan staan. Wijzigingen worden meteen toegepast, en **Wijzigingen ongedaan maken** zet terug wat het item had toen de weergave openging. **Op het scherm tonen** toont het item daarna, net als de afspeelknop ervan.

## v26.12.0

### ✨ Nieuwe functies

- ✨ **Weergave op afstand**: De timer op afstand is nu de weergave op afstand, met een eigen sectie in Instellingen. Naast de timer kan die het aftellen tot de vergadering (volgens het vergaderschema), de namen van Zoom-deelnemers die hun hand hebben opgestoken en, in bèta, de foto's en video's van het mediavenster tonen (het apparaat speelt ze zelf af, zonder geluid en gelijk met M³, met de resterende tijd bij video's), elk met een eigen schakelaar. Die houdt het scherm van het apparaat aan, tenzij **Scherm aan houden** in M³ uit staat, en is zwart, welke kleuren het timervenster ook gebruikt. Een tablet of telefoon moet nu eerst gekoppeld worden voordat die iets kan zien: scan de QR-code die M³ toont, of open het adres en typ de 6-cijferige code, die elke minuut verandert en alleen werkt zolang M³ hem toont. Gekoppelde apparaten worden onthouden en kunnen een andere naam krijgen of vergeten worden, en een nieuwe knop van de weergave op afstand op de actiebalk toont of er een verbonden is en opent het pop-upvenster, met de QR-code, de code en de gekoppelde apparaten. Op vergaderdagen opent M³ dat pop-upvenster vanzelf na de Zoom-stappen en de controle van de liederen, tot er een gekoppeld apparaat verbinding maakt. Profielen die de timer op afstand gebruikten, houden hem aan, op dezelfde poort; hun tablet hoeft maar één keer gekoppeld te worden.

## v26.11.6

### ✨ Nieuwe functies

- ✨ **Zoom op de tv**: Vóór elke vergadering vraagt M³ nu of iemand die dag een onderdeel via Zoom heeft (bij de weekendvergadering: of de spreker de lezing via Zoom houdt). Zo ja, dan helpt M³ je om het Zoom-venster op de tv klaar te zetten, zodat iedereen in de zaal kan zien wie er via Zoom aan de beurt is: het verbergt het mediavenster even, zodat je kunt controleren of het Zoom-venster op de tv staat en het hele scherm vult, legt uit hoe je het schermvullend maakt als dat niet zo is, toont het mediavenster weer over het Zoom-venster, wijst je op de knoppen die het verbergen en tonen als het tijd is om het Zoom-venster te tonen, en laat je dan weten wanneer alles klaarstaat. Als de Zoom-vergaderbeheerder is ingeschakeld, verplaatst M³ het tweede venster van Zoom ook zelf naar de tv en maakt het schermvullend. Wil je de vraag niet meer krijgen, kies dan **Niet meer vragen**, of zet **Hulp bij het instellen van Zoom voor deelnemers op afstand** uit in Instellingen, onder Gemeentevergaderingen.
- ✨ **Liederen controleren vóór de vergadering**: Op een vergaderdag controleert M³ nu de liederen van die dag zodra de media binnen zijn, en opnieuw telkens als ze veranderen, tot de vergadering begint. Als een lied meer dan één keer in de vergadering staat, als de weekendvergadering nog geen lied voor de openbare lezing heeft, of als tijdens het bezoek van de kringopziener het lied na zijn lezing nog niet is toegevoegd, meldt M³ dat op een scherm over het hele venster. Vanaf daar gaat **Tonen** naar het lied, zorgen **Dat is de bedoeling** en **Er is deze week geen openbare lezing** ervoor dat M³ er die dag niet meer naar vraagt, en opent **Lied toevoegen** de liedkeuze voor dat deel van de vergadering. Het scherm blijft staan tot je het beantwoordt, ook als de vergadering begint. Na **Later** vraagt M³ het 5 minuten voor de vergadering nog één keer als er nog iets niet is opgelost. Een lied toevoegen dat al in de vergadering staat, vraagt nu eerst om bevestiging, en de waarschuwing over liederen die meer dan één keer voorkomen, verschijnt nu ook bij de doordeweekse vergadering.
- ✨ **Timer voor de raad**: Een nieuwe instelling, **Raad apart timen**, timet de minuut raad na het bijbellezen en elk onderdeel bij Leg je toe op de velddienst als een apart onderdeel, onder het onderdeel waarop hij volgt. **Volgend onderdeel** gaat van het onderdeel van de leerling naar de raad en dan naar het volgende onderdeel, zodat de voorzitter kan zien hoeveel van de minuut er nog over is, terwijl de tijd van de leerling zelf nog steeds wordt vastgelegd voor het tijdrapport, waarin de raad een eigen regel krijgt. Het schema van de vergadering, de geplande begintijden en de indicator voor voor- of achterstand blijven hetzelfde. De instelling staat standaard uit, onder Vergadertimer in Instellingen.

## v26.11.5

### ✨ Nieuwe functies

- ✨ **Bezoek van de kringopziener en Herdenkingsweek**: Tijdens het bezoek van de kringopziener en in de week van de Herdenking geeft een label naast de datum bovenaan het venster dat aan. Houd de muisaanwijzer erop om te zien wat er op de geselecteerde dag anders is, zoals de doordeweekse vergadering die naar dinsdag verschuift, de media die M³ dan verbergt, of de vergadering die door de Herdenking wordt vervangen. Op de gebruikelijke doordeweekse vergaderdag tijdens het bezoek, of op de vergaderdag die door de Herdenking wordt vervangen, legt de lege pagina nu uit waarom er geen vergadering is, met een knop die naar dinsdag of naar de Herdenking gaat. In de kalender krijgen de vergaderdagen van die week de kleur van die week, en staat de naam van de week onder de datums.
- ✨ **Linux op ARM**: M³ is er nu ook voor Linux-computers met een 64-bits ARM-processor (arm64), zoals een Raspberry Pi 4 of 5 met zijn 64-bits systeem, of een laptop met een Snapdragon-processor waarop Linux draait: als AppImage, die zichzelf bijwerkt net als die voor x86_64, en in de Snap Store. Het is nieuw, dus meld alles wat op jouw computer niet werkt.

## v26.11.4

### ✨ Nieuwe functies

- ✨ **Naar een andere sectie verplaatsen**: Het menu van een media-item heeft nu een submenu **Verplaatsen** met Naar boven verplaatsen, Naar beneden verplaatsen en de andere secties van de dag, zodat je het item met één klik naar een andere sectie stuurt in plaats van het erheen te slepen. Als er meerdere items geselecteerd zijn, zet **Naar sectie verplaatsen** ze allemaal aan het einde van de gekozen sectie; een sectie waar ze allemaal al in staan, wordt niet aangeboden.

## v26.11.3

### ✨ Nieuwe functies

- ✨ **Media die je computer niet kan afspelen**: Sommige video's worden op bepaalde computers zonder beeld of zonder geluid afgespeeld: een HEVC-video op een videokaart die de video niet kan decoderen, een oude AVI- of MPEG-4-video, of een film met AC-3- of DTS-geluid. M³ laat het je nu weten zodra het er een vindt, bij het media-item en in een melding, en het paneel vóór de vergadering herinnert je eraan, zodat je het probleem ruim van tevoren kunt oplossen. Ook raadt M³ bij zo'n video niet langer aan om hardwareversnelling uit te schakelen, wat het alleen maar erger zou maken. "Omzetten" maakt een kopie die op elke computer kan worden afgespeeld, en gebruikt daarbij zo mogelijk je videokaart, zodat M³ en de vergadering soepel blijven lopen. De voortgang is te zien bij het media-item en in het pop-upvenster van de mediasynchronisatie, waar je het omzetten ook kunt annuleren. Een bestand dat je hebt geïmporteerd, wordt vervangen door de omgezette kopie; een bestand uit je gedeelde map blijft zoals het is, en M³ speelt een omgezette kopie af die op deze computer wordt bewaard.

## v26.11.2

### ✨ Nieuwe functies

- ✨ **Pincode voor instellingen**: De instellingen van een profiel kunnen nu met een pincode worden beschermd, zodat er niet per ongeluk iets wordt gewijzigd. Stel er een in onder Instellingen > Geavanceerd. De pincode is ook nodig om het profiel te verwijderen. Is de pincode vergeten, dan kan iemand die bevoegd is om de instellingen te wijzigen, hem verwijderen door de stappen in de gebruikershandleiding te volgen.

## v26.11.0

### ✨ Nieuwe functies

- ✨ **Timer op afstand**: De timerpagina voor de tablet op de lessenaar heeft een optionele focusindeling, die je aanzet in Instellingen. Die toont de tijd in een grote voortgangsring die in de laatste minuut geel wordt en daarna rood met de hoeveelheid over tijd (+02:18), en toont ernaast de Zoom-deelnemers die hun hand hebben opgestoken, in de volgorde waarin ze dat deden: de eerste vier bij naam, met een telling van de rest. Elke nieuwe hand knippert drie seconden met "Hand opgestoken", en de lijst wordt bijgewerkt wanneer handen omhoog- en omlaaggaan. De huidige weergave blijft de standaard.
- ✨ **Zoom-vergaderbeheerder (bèta, Windows)**: Opgestoken handen kunnen nu worden gemeld zonder enige controle over de deelnemers. Als "Alleen opgestoken handen melden" is ingeschakeld (onder Hulp bij opgestoken handen in de Instellingen), ziet M³ nog steeds wie de hand opsteekt, in de melding en op de timerweergave voor de voorzitter, maar worden er geen knoppen getoond om het dempen van een deelnemer op te heffen of de hand te laten zakken: dat wordt overgelaten aan de mediabediener in Zoom zelf. Handig als Zoom de deelnemersknoppen die M³ nodig heeft niet toont, of als de bediener liever zelf de controle houdt.

## v26.10.2

### ✨ Nieuwe functies

- ✨ **Functiesuggesties**: Af en toe stelt M³ een functie voor die een profiel nog niet gebruikt, in een kort venster "Wist je dat?" dat uitlegt wat de functie doet. Er wordt hoogstens één suggestie getoond telkens als een profiel wordt geopend, nooit vanaf 15 minuten voor een vergadering tot het einde ervan, en elk antwoord wordt onthouden: "Later herinneren" zet een suggestie achteraan in de rij, "Nee, bedankt" verbergt die voorgoed, en "Geen functies meer voorstellen" zet ze voor het profiel allemaal uit. Een "Nee" in de installatiewizard telt ook mee, en de antwoorden kunnen worden gereset in Instellingen, onder Geavanceerd.
- ✨ **Zoom-vergaderbeheerder (bèta, Windows)**: M³ kan nu zijn eigen venster en het vergadervenster van Zoom op je schermen schikken. Twee nieuwe stappen in de configuratieassistent van Zoom vragen waar de Zoom-vergadering moet komen. Op een kaart van je schermen kies je het scherm voor Zoom (nooit het scherm dat het mediavenster vult) en of Zoom het voor zichzelf heeft of het deelt met M³. Daarna versleep je op een tekening van dat scherm in zijn echte vorm een scheidingslijn om het te verdelen tussen de twee vensters; die springt naar de gebruikelijke verhoudingen. Zodra de vergadering opent, opent M³ de deelnemerslijst van Zoom als je daarom hebt gevraagd, zet daarna beide vensters op hun plek en houdt Zoom vanaf dan daar: als Zoom zijn venster uit zichzelf verplaatst of van grootte verandert (na schermdeling, of als de deelnemerslijst opent of sluit), zet M³ het terug, terwijl een venster dat je zelf verplaatst blijft waar je het neerzet tot de volgende vergadering. Elke keer dat M³ Zoom uit zichzelf verplaatst, laat een melding dat weten, en kun je het meteen stoppen, tot M³ opnieuw start of voorgoed. Terwijl Zoom het mediavenster deelt, waardoor het vergadervenster van Zoom verborgen is, opent M³ de deelnemerslijst van Zoom op die plek, zodat je blijft zien wie de hand opsteekt om commentaar te geven. Als "Meeting window view" in Zoom op "Dual window" staat ("Use dual monitors" in oudere versies van Zoom), gaat het tweede venster van Zoom schermvullend achter het mediavenster, dus als je het mediavenster verbergt, zie je het. M³ kan de twee vensters ook naast elkaar uitlijnen met de uitlijnfunctie van Windows zelf, zodat ze allebei van grootte veranderen als je de rand tussen ze versleept. Een knop "Vensters schikken" in het Zoom-pop-upvenster zet op elk moment alles terug op zijn plek, en de indeling kan later worden gewijzigd in Instellingen, onder Zoom-vergaderbeheerder. Die wordt per computer bewaard, omdat die van de schermen afhangt.

## v26.10.1

### ✨ Nieuwe functies

- ✨ **Zoom-vergaderbeheerder (bèta, Windows)**: Een nieuwe integratie die Zoom rond elke vergadering voor je bedient. Die kan de Zoom-vergadering van je gemeente starten wanneer de achtergrondmuziek vóór de vergadering begint. Wanneer de muziek vlak voor het begin van de vergadering stopt, verbindt de integratie met de computeraudio, heft het dempen van de microfoon op, zet de video van de host aan en dempt iedereen, zonder dat ze het dempen zelf kunnen opheffen. Wanneer er vóór of na een vergadering muziek speelt, doet de integratie het omgekeerde: de computeraudio wordt verbroken, de video van de host wordt uitgeschakeld en iedereen mag het dempen weer opheffen (met het verzoek dat ook te doen). Ook kan de integratie het mediavenster automatisch in Zoom delen terwijl er media wordt getoond, waarbij altijd het mediavenster wordt gedeeld en nooit iets anders op je scherm. Een nieuwe Zoom-knop op de actiebalk laat zien of er een venster van een Zoom-vergadering is gevonden, en laat je deze stappen handmatig uitvoeren. Een configuratieassistent, die wordt aangeboden als je de optie inschakelt (de installatiewizard biedt die op Windows nu aan in plaats van scherm delen via een sneltoets) en altijd beschikbaar is via de Zoom-knop of Instellingen, controleert je Zoom, leert de namen van de microfoon- en cameraknoppen in jouw taal en probeert elke stap samen met je uit. Bij het starten van M³ wordt ook gecontroleerd of alles wat in Zoom wordt geautomatiseerd werkt, waarbij de vergadering op vergaderdagen zo nodig wordt geopend in de vijf kwartier voordat die begint (er wordt alleen gekeken, zonder iets aan te klikken, als anderen al in de vergadering zijn); als iets niet werkt, laat M³ dat weten en pauzeert het de Zoom-automatiseringen tot M³ opnieuw is gestart of een nieuwe controle slaagt, zodat er tijdens de vergadering niets misgaat. Deze controle staat standaard aan en kan in Instellingen worden uitgeschakeld. Telkens als een van deze stappen slaagt, worden de bijbehorende herinneringen in de checklists vóór en na de vergadering van de snelle acties voor vergaderingen voor je afgevinkt, met de markering dat ze automatisch in Zoom zijn uitgevoerd. Omdat de integratie niet samen met scherm delen via een sneltoets kan worden gebruikt, staat dat in Instellingen vermeld bij de optie die niet beschikbaar is, met de naam van de optie die je moet uitschakelen. De integratie werkt in elke taal van Zoom en vereist niets anders dan Zoom zelf.

- ✨ **Vergadertimer**: Aangepaste onderdelen kunnen nu ook op vergaderdagen worden toegevoegd, voor updates van het Besturende Lichaam, speciale programma's en alles wat niet op het gewone schema staat. Elk ervan wordt getimed zoals elk ander onderdeel, en de naam en lengte kunnen worden gewijzigd vanuit het pop-upvenster van de timer of de lijst met onderdelen.

- ✨ **Vergadertimer**: Snellere toegang tot de timer. Als je de muisaanwijzer op de timerknop op de actiebalk houdt, zie je nu het onderdeel dat getimed wordt, met de knoppen Starten, Pauzeren, Stoppen en Volgend onderdeel, zonder het pop-upvenster te openen (een instelling die standaard aan staat). Met een nieuwe instelling blijven de hele lijst met onderdelen en de timerbediening bovendien altijd in beeld, in een paneel dat rechts in het hoofdvenster is vastgezet.

- ✨ **Vergadertimer**: Een nieuwe aftelweergave "Analoge klok met tijdboog" toont de resterende tijd van een onderdeel als een taartpunt op een analoge wijzerplaat, van de minutenwijzer tot het geplande einde, zodat je in één oogopslag zowel de huidige tijd als de resterende tijd ziet. Overschrijding wordt als een rode taartpunt getoond. Dit werkt ook voor het aftellen vóór de vergadering en in optelmodus.

- ✨ **Vergadertimer**: Het aftellen vóór de vergadering heeft nu het label "De vergadering begint over", en de timerweergave toont de naam van het onderdeel dat getimed wordt, zodat "4:59" niet meer voor de huidige tijd kan worden aangezien.

- ✨ **Vergadertimer**: De geregistreerde tijden van een dag kunnen na bevestiging in één keer worden gewist vanuit het pop-upvenster van de timer of het vastgezette paneel.

- ✨ **Zoom-vergaderbeheerder (bèta, Windows)**: Een nieuwe hulp bij opgestoken handen. Tijdens een vergadering houdt M³ de deelnemerslijst van Zoom in de gaten voor opgestoken handen. Als iemand de hand opsteekt, kan de bediener via een melding in M³ met één klik het dempen van die deelnemer opheffen, en als die klaar is met spreken, met nog een klik de deelnemer weer dempen en de hand laten zakken; de Zoom-knop op de actiebalk toont de opgestoken handen met dezelfde knoppen. Elke actie gaat naar de eigen rij van die deelnemer in Zoom, op basis van de exacte naam, en M³ doet niets als twee deelnemers dezelfde naam hebben. Als de vergadertimer is ingeschakeld, verschijnt er voor de voorzitter ook een grote hand met de naam van de deelnemer op de timerweergave, die ook zelf kan worden ingeschakeld vanuit de pop-upvensters van de timer of Zoom. M³ leert met één knop hoe Zoom opgestoken handen in jouw taal aangeeft (je eigen hand wordt daarbij opgestoken en weer neergelaten), en die stap wordt ook in de configuratieassistent aangeboden.

- ✨ **Vergadertimer**: Een nieuwe, optionele timer op afstand. Als die is ingeschakeld, biedt M³ een alleen-lezen kopie van de timerweergave aan als webpagina op het lokale netwerk, zodat een tablet of telefoon bij het spreekgestoelte de spreker de resterende tijd kan laten zien zonder dat die op het scherm van de gemeente of in een gedeeld Zoom-scherm te zien is. De pagina volgt de timer in realtime (onderdelen, aftellen vóór de vergadering, klok, kleuren voor overschrijding, handsignaal) en alle bediening blijft in M³. De adressen die je moet openen, worden getoond in het pop-upvenster van de timer, met een kopieerknop.

- ✨ **Installatiewizard**: De installatiewizard vraagt nu of je bestanden voor vergaderingen bewaart in een cloudopslag-app zoals Dropbox, OneDrive, iCloud Drive of Google Drive. Is dat zo, dan helpt de wizard je daar een gedeelde map te kiezen en laat hij zien hoe het werkt: M³ maakt een map aan voor elke komende vergadering, met de datum van de vergadering als naam, en de bestanden die je erin zet, worden automatisch aan die vergadering toegevoegd, op elke computer die de map gebruikt.

## v26.9.0

### ✨ Nieuwe functies

- ✨ **Snelle acties vóór en na de vergadering**: Een nieuw paneel met grote knoppen helpt bij de aanloop naar elke vergadering en direct daarna — met live aftellen, achtergrondmuziek starten/stoppen met één tik, opname starten/stoppen, en een checklist per gemeente, ingedeeld in categorieën en te bewerken via Instellingen. Het paneel vóór de vergadering verdwijnt automatisch zodra de vergadering begint en de checklist is afgerond (of na een korte wachttijd), en kan altijd handmatig worden gesloten.

## v26.8.0

### ✨ Nieuwe functies

- ✨ **Vernieuwd ontwerp van de hele app**: Een brede visuele en interactieve vernieuwing van de dialoogvensters, de medialijst en de koptekst, de instellingen en de installatiewizard. De installatiewizard stelt nu één vraag per scherm, met een voortgangsbalk. Alle prompts zijn vervangen door een consistent dialoogvenster in de huisstijl, en voor het kiezen van paginabereiken in PDF's (bij het importeren van publicaties en bij slepen en neerzetten) wordt nu een kiezer met miniaturen gebruikt in plaats van een invoerveld voor vrije tekst. Nieuwe rondleiding als snelstartgids toegevoegd, die start nadat de installatiewizard is voltooid. Bevat ook een vernieuwde stijl voor kaarten en kopteksten met schaduwen die zich aanpassen aan de donkere modus, en diverse contrastverbeteringen in de donkere modus (labels van actieve velden, percentages van de downloadvoortgang).
- ✨ **Instellingenpagina**: Omgebouwd tot een indeling met twee panelen, met een nieuwe sectie Algemene voorkeuren voor de schakelaars voor automatische updates en bèta-updates, die zijn verplaatst uit het venster Over deze app (dat nu alleen nog informatie geeft).
- ✨ **Knop "Meer media toevoegen"**: Instelling toegevoegd om precies te kiezen welke vergadersecties de snelknop "Meer media toevoegen" tonen, plus een instelling voor een compacte modus (alleen een pictogram).
- ✨ **Medialijst**: Items tonen nu een laadweergave terwijl ze worden toegevoegd, in plaats van leeg te lijken; mediagroepen tonen het aantal verborgen items in hun badge (bijv. "9 items (2 verborgen)"); items binnen een groep kunnen met slepen en neerzetten van volgorde worden veranderd; en bij heel smalle vensters worden items samengevouwen tot compacte chips met tooltip, in plaats van de rij te overvullen.

## v26.7.7

### ✨ Nieuwe functies

- ✨ **Kwaliteit van het mediavoorbeeld**: Het mediavoorbeeld geeft videobeelden nu weer via canvas met hoogwaardige verkleining, waardoor gekartelde of wazige voorbeelden verholpen zijn (vooral bij inhoud met veel tekst, zoals liederen). Het voorbeeld schakelt zichzelf ook automatisch uit als het bij één video herhaaldelijk een afwijking in het afspelen moet corrigeren; met één klik zet je het weer aan.

## v26.7.6

### ✨ Nieuwe functies

- ✨ **Video's uitsluiten bij de Gemeentebijbelstudie**: Instelling toegevoegd om video's uit specifieke publicaties uit te sluiten bij de Gemeentebijbelstudie (standaard het boek **Wees moedig en vertrouw op Jehovah**), met een doorzoekbare publicatiekiezer.
- ✨ **Paginanummers van documenten**: In de lijsten van Publicatiemedia en JWPUB-import staat nu na de titel het paginanummer van elk document (of de paginanummers als er meerdere pagina's zijn). Zo kun je specifieke media snel vinden als je weet op welke pagina ze staan.

## v26.7.4

### ✨ Nieuwe functies

- ✨ **Herstel van ontbrekende media**: Media-items waarvan het lokale bestand ontbreekt (bijv. verwijderd door het automatisch wissen van de cache of handmatig verwijderd), tonen nu een uitgeschakelde afspeelknop, een bijschrift "ontbreekt" met de naam van het bestand dat je moet zoeken, en een nieuwe actie "Bestand zoeken" om het item opnieuw aan een bestand op de schijf te koppelen.
- ✨ **Compatibiliteitswaarschuwing**: Sluitbare banner toegevoegd die gebruikers van binnenkort niet meer ondersteunde combinaties van besturingssysteem en architectuur (macOS 12 Monterey en 32-bits Windows) waarschuwt om te upgraden voordat toekomstige app-updates een nieuwer systeem vereisen.

## v26.7.0

### ✨ Nieuwe functies

- ✨ **Gekoppeld audio afspelen**: Ondersteuning toegevoegd om audio uit het ene bestand samen met video uit een ander bestand af te spelen. Dit kan handig zijn om diavoorstellingen op video met begeleidende muziek af te spelen.
- ✨ **Indeling van media uit de gedeelde map**: De volgorde van media-items en secties uit gedeelde mappen blijft nu bewaard. Zo wordt de medialijst op dezelfde manier weergegeven, zelfs als de gedeelde map tussen apparaten wordt gesynchroniseerd.

## v26.6.1

### ✨ Nieuwe functies

- ✨ **Mediavoorbeeld**: Live mediavoorbeeld toegevoegd dat je kunt in- of uitschakelen via de instellingen of het pop-upvenster voor het mediavenster.
- ✨ **Media zoeken**: Zoekvak toegevoegd in de medialijst waarmee je media snel op titel kunt vinden. Gebruik daarvoor gewoon de standaardsneltoets voor zoeken (Ctrl+F of Cmd+F).
- ✨ **Instellingen filteren**: Filtervak toegevoegd op de instellingenpagina waarmee je instellingen op trefwoord of categorie kunt vinden. Klik daarvoor op de knop Zoeken in de rechterbovenhoek van de instellingenpagina, of gebruik de standaardsneltoets voor zoeken (Ctrl+F of Cmd+F).
- ✨ **Waarschuwing bij overlap met achtergrondmuziek**: Er verschijnt een waarschuwing als media wordt gestart terwijl er achtergrondmuziek speelt. Gebruikers kunnen de achtergrondmuziek vanuit de melding stoppen.

## v26.6.0

### ✨ Nieuwe functies

- ✨ **Timer**: Analoge weergavemodi en status in het tijdrapport toegevoegd.
- ✨ **Profielen**: Importeren en exporteren van profielinstellingen toegevoegd in de geavanceerde instellingen en de installatiewizard.
- ✨ **Mediavenster**: Ondersteuning toegevoegd om het mediavenster na het afspelen automatisch te verbergen als het eerst verborgen was. Dat is praktisch wanneer een externe spreker bijvoorbeeld afbeeldingen wil laten zien.

## v26.5.0

### ✨ Nieuwe functies

- ✨ **PDF importeren**: Nieuwe manier toegevoegd om PDF's te importeren in het dialoogvenster Publicatiemedia, zodat de PDF-versie van een publicatie desgewenst automatisch als afzonderlijke afbeeldingen kan worden geïmporteerd.

## v26.4.8

### ✨ Nieuwe functies

- ✨ **JW Stream**: JW Stream toegevoegd aan de lijst met websites die gepresenteerd kunnen worden.

## v26.4.0

### ✨ Nieuwe functies

- ✨ **Vergadertimer**: Er is een nieuwe vergadertimer toegevoegd. Deze functie is optioneel en kan desgewenst worden ingeschakeld in de geavanceerde instellingen. Met de timer kan de mediabediener de tijd van vergaderonderdelen bijhouden, of kan de tijd van het huidige onderdeel worden getoond op een apart scherm dat alleen de spreker ziet.

## v26.3.0

### ✨ Nieuwe functies

- ✨ **Media voor de Herdenking**: Het automatisch ophalen van media voor de Herdenking is nu uit de bètafase! De app downloadt automatisch de welkomstvideo voor de Herdenking en de afbeelding die tijdens de Herdenking wordt getoond, als die beschikbaar zijn in de ingestelde taal.
- ✨ **Afspeelsnelheid**: Snelheidsregeling voor afspelen met visuele indicator en handmatige reset toegevoegd. Deze functie is alleen zichtbaar als deze is ingeschakeld in de geavanceerde instellingen.
- ✨ **Pinyin-liederen**: Schakelaar toegevoegd om liederen te vervangen door pinyinversies bij vergaderingen in het Chinees.

## v26.2.0

### ✨ Nieuwe functies

- ✨ **Controle op schijfruimte**: Functionaliteit toegevoegd om te controleren op weinig schijfruimte en een melding te geven.

## v26.1.5

### ✨ Nieuwe functies

- ✨ **Avondmaalsmedia**: Haalt automatisch de Avondmaalsbanner en introductievideo op in ondersteunde talen wanneer de Avondmaalsdatum is geselecteerd.

## v26.1.0

### ✨ Nieuwe functies

- ✨ **Automatische synchronisatie van vergaderschema**: Mogelijkheid toegevoegd om vergaderdata en -tijden automatisch te synchroniseren met de officiële website. Deze functie staat standaard aan en kan handmatig worden uitgevoerd of uitgeschakeld in de geavanceerde instellingen.
- ✨ **Toekomstige schemawijzigingen**: De app neemt nu ook toekomstige schemawijzigingen mee bij het aanmaken van een gemeente via de website-zoekfunctie, indien beschikbaar.
- ✨ **Gedeelde cache voor systeembrede installaties**: Systeembrede installaties delen nu standaard één gemeenschappelijke gegevensmap, wat opslag- en bandbreedtegebruik optimaliseert voor meerdere gebruikers op dezelfde computer.

## v25.12.2

### ✨ Nieuwe functies

- ✨ **Zoom-/pan-knoppen**: Mogelijkheid toegevoegd om zoom- en pan-knoppen ingedrukt te houden voor continue aanpassing.

## v25.12.0

### ✨ Nieuwe functies

- ✨ **Contextmenu met meervoudige selectie**: Ondersteuning toegevoegd voor rechtermuisknopacties wanneer meerdere media-items zijn geselecteerd.
- ✨ **Sneltoetsen**: `Ctrl/Cmd+A` toegevoegd om alle media te selecteren, `H` om geselecteerde media te verbergen en `Shift+Omhoog/Omlaag` voor toetsenbordnavigatie in selecties.
- ✨ **Instelling voor video's van Wachttoren-studie**: Instelling toegevoegd om extra video's van de Wachttoren-studie uit te sluiten.
- ✨ **Inklapbare secties**: Mogelijkheid toegevoegd om secties in te klappen op dagen zonder vergadering voor een overzichtelijkere weergave.
- ✨ **JW Events-website**: Mogelijkheid toegevoegd om naast de hoofdwebsite ook de JW Events-website te presenteren.
- ✨ **Aanpasbare afspeellijstimport**: Mogelijkheid toegevoegd om het voorvoegsel aan te passen dat wordt toegevoegd aan media-items bij het importeren van JW-afspeellijsten.
- ✨ **Navigatie na websiteweergave**: Schakelaar toegevoegd om automatisch naar de medialijst te gaan nadat websiteweergave is gestopt.
- ✨ **OBS-opnamebediening**: Mogelijkheid toegevoegd om OBS-opnames te bedienen.
- ✨ **Jaartekstvoorvertoning**: Mogelijkheid toegevoegd om vanaf december alvast de jaartekst van het volgende jaar te bekijken.
- ✨ **Updatemeldingen**: Waarschuwingsmeldingen toegevoegd voor bètaversies of uitgeschakelde updates, en de voortgangsweergave van updates is verbeterd.
- ✨ **Instellingen voor hardwareversnelling**: Optie toegevoegd om hardwareversnelling permanent uit te schakelen indien nodig.

## v25.11.0

### ✨ Nieuwe functies

- ✨ **JWPUB-mediaselectie**: Mogelijkheid toegevoegd om individuele media uit JWPUB-bestanden te selecteren.
- ✨ **Automatische focus op mediavenster**: Optionele instelling toegevoegd om het mediavenster automatisch te focussen na Zoom-schermdeling.
- ✨ **Cursoroverlay voor tv-schermen**: Cursoroverlay in het websitevenster verbeterd, zodat de muisaanwijzer beter zichtbaar is op tv-schermen.
- ✨ **Vergaderopname**: Nieuwe functie toegevoegd om een externe opname-app te bedienen.
- ✨ **Zoeken op website**: Mogelijkheid toegevoegd om met slim zoeken media of publicaties op de website te vinden.
- ✨ **Eenvoudig publicaties handmatig importeren**: Functionaliteit toegevoegd om eenvoudig publicaties van de officiële website te importeren, zoals tijdschriften, boeken, programma's en uitnodigingen.
- ✨ **Verbeteringen voor gebarentaal**: Bevestiging toegevoegd vóór het afspelen van volledige bestanden in gebarentaal en ondersteuning voor het selecteren van meerdere clips, bijvoorbeeld wanneer meerdere alinea's achter elkaar gelezen moeten worden.
- ✨ **Clipnavigatie**: Weergave van duur toegevoegd aan clips in de lijst en de clipnavigatie verbeterd.
- 🛠️ **Mediavenster**: Zorgt ervoor dat het mediavenster zichtbaar wordt zodra het afspelen begint, zelfs als het eerder verborgen was.

## v25.10.1

### ✨ Nieuwe functies

- ✨ **Installatiewizard – Zoom-stap**: Een Zoom-integratiestap toegevoegd aan de installatiewizard voor eenvoudiger eerste configuratie.
- ✨ **Verbeterde schermkiezer**: Toont in de weergavepopup een nauwkeurige visuele weergave van alle schermen, inclusief de huidige grootte en locatie van het hoofdvenster. Hierdoor kun je gemakkelijker het juiste scherm kiezen voor het mediavenster.
- ✨ **Voorkeurscherm voor mediavenster**: De app onthoudt nu het voorkeurscherm waarop het mediavenster moet worden weergegeven, als de gebruiker dit heeft ingesteld.

## v25.10.0

### ✨ Nieuwe functies

- ✨ **Afspelen gepauzeerd starten**: Er is een nieuwe instelling toegevoegd om afspelen te laten beginnen in gepauzeerde toestand, wat nuttig kan zijn voor AV-operators om hun setup voor te bereiden (zoals het starten van Zoom delen) voordat de media begint te spelen in het mediavenster.
- ✨ **Update Meldingen**: Gebruikers worden nu op de hoogte gebracht van updates via een banner in de app, die ook de gebruiker toelaat om updates onmiddellijk te installeren, in plaats van te wachten op de volgende app herstart.
- ✨ **Aangepaste Gebeurtenissen**: Er zijn optionele gebeurtenishaken toegevoegd die sneltoetsen kunnen activeren wanneer bepaalde gebeurtenissen worden gedetecteerd. Dit kan nuttig zijn voor AV-operators om acties automatisch buiten de app uit te voeren. Bijvoorbeeld, slimme lichten kunnen worden aangezet en uitgezet voor en na het afspelen van media in auditoria waar projectors worden gebruikt; of een script kan worden aangeroepen nadat het laatste lied van een vergadering is afgespeeld om verschillende acties in een Zoom-vergadering te automatiseren.

## v25.9.1

### ✨ Nieuwe functies

- ✨ **Mediavenster Altijd Boven & Volledig Scherm Gedrag**: Het altijd-boven-gedrag voor het mediavenster is opgelost en verbeterd, met dynamische aanpassingen gebaseerd op de volledig-scherm-status.
- ✨ **Datumweergave Indelingsinstelling**: Er is een gebruikersinstelling toegevoegd om een datumweergave-indeling te configureren.
- ✨ **Media Overvloeien**: Er zijn overvloei-overgangen geïmplementeerd voor het mediavenster, in plaats van de meer abrupte vervagen-naar-zwart overgang die eerder aanwezig was.
- ✨ **Muziek automatisch stoppen**: Het automatisch stoppen van de achtergrondmuziek werkt nu hetzelfde, of de muziek nu automatisch is gestart of niet
- ✨ **macOS Klikken Door op Inactieve Vensters**: Muisklikken doorgang ingeschakeld op het hoofdvenster voor macOS, wat het eenvoudiger moet maken om de app te bedienen zelfs wanneer het niet gefocust is.

## v25.9.0

### ✨ Nieuwe functies

- ✨ **Download Popup Verbeteringen**: Er is een vernieuwingsknop toegevoegd en downloads gegroepeerd op datum in de download popup.
- ✨ **Bekeken Media Volgorde Geheugen**: Sectie volgorde geheugen toegevoegd voor bekeken media items.

## v25.8.3

### ✨ Nieuwe functies

- ✨ **Mediavenster Vervagingsovergangen**: Er is een nieuwe geavanceerde instelling toegevoegd om het mediavenster in en uit te laten vervagen, waardoor vloeiendere visuele overgangen worden geboden.
- ✨ **Afbeelding Duur Controle en Voortgang Bijhouden**: Afbeelding duur controle en voortgang bijhouden mogelijkheden toegevoegd voor herhaalde secties.

## v25.8.1

### ✨ Nieuwe functies

- ✨ **Aangepaste Media Secties**: Compleet systeem voor het maken, bewerken en beheren van aangepaste media secties met kleur aanpassing en slepen en neerzetten herschikking.
- ✨ **Media Scheidingen**: Voeg getitelde scheidingen toe binnen medialijsten voor betere organisatie met boven/onder positioneringsopties.
- ✨ **Sectie Herhaal Modus**: Schakel continue afspelen in binnen specifieke secties voor naadloze media loops.
- ✨ **Zoom Integratie**: Automatische scherm delen start/stop coördinatie met media afspelen.

## v25.7.0

### ✨ Nieuwe functies

- Geen nieuwe functies voor deze release!

## 25.6.0

### ✨ Nieuwe functies

- ✨ **Betaalde verbindingsinstelling**: Een nieuwe instelling toegevoegd om het gebruik van de downloadbandbreedte voor datalimiet te verminderen.
- ✨ **Verbeterde streaming van media**: Betere ondersteuning voor het streamen van media, minder problemen in verband met vertraging.

## 25.5.0

### ✨ Nieuwe functies

- 🖼️ **OBS Vertraging optie voor Afbeeldingen**: Voeg een OBS Studio instelling toe om scène wijzigingen te vertragen bij het weergeven van afbeeldingen, waardoor overgangen worden verbeterd.
- 🔊 **Ondersteuning voor `.m4a` Audio Formaat**: Voeg compatibiliteit toe voor `.m4a` audio bestanden om ondersteunde media types uit te breiden.

## 25.4.0

### ✨ Nieuwe functies

- 🇵🇭 **Nieuwe taal: Tagalog**: Ondersteuning toegevoegd voor Tagalog, waardoor de meertalige mogelijkheden van de app worden uitgebreid.
- 🎞️ **Ondersteuning voor `.m4v` Video Formaat**: Ondersteuning voor het afspelen van `.m4v` bestanden om de compatibiliteit met de media te verbeteren.

## 25.3.1

### ✨ Nieuwe functies

- 🌏 **Nieuwe Taal: Koreaans**: Ondersteun de Koreaanse taal, waardoor de toegankelijkheid voor meer gebruikers toeneemt.

## 25.3.0

### ✨ Nieuwe functies

- 🎵 **Speel achtergrondmuziek af met video's**: Toestaan dat achtergrondmuziek blijft afspelen terwijl video's worden bekeken.
- 🎥 **Camera stream voor gebarentaal**: Voeg de mogelijkheid toe om een camera stream in het mediavenster weer te geven, specifiek voor gebarentaal gebruikers.
- 📅 **Automatische Avondmaal datum & achtergrond**: Automatisch detecteren en instellen van de datum en klaarzetten van de achtergrondafbeelding voor het Avondmaal.
- 📜 **Laat release-notities in de app zien**: Laat release-notities direct in de app zien, zodat gebruikers wijzigingen gemakkelijk kunnen inzien na een update.

## 25.2.1

### ✨ Nieuwe functies

- 🔄 **Opnieuw verbinden met OBS**: Mogelijkheid toegevoegd om OBS handmatig opnieuw verbinding te laten maken wanneer dat nodig is.
- 🗑 **Oude exportmappen automatisch opruimen**: Verouderde exportmappen per datum worden automatisch verwijderd om de opslag overzichtelijk te houden.

## 25.2.0

### ✨ Nieuwe functies

- 🌍 **Standaard de systeemtaal gebruiken**: De landinstelling van het systeem wordt automatisch gedetecteerd en gebruikt voor een persoonlijkere ervaring.
- 🏷 **Tags voor geëxporteerde media**: Metadatatags toegevoegd aan geëxporteerde mediabestanden voor een betere organisatie.
- 🔄 **Automatisch terug van bèta naar stabiel**: Automatisch terugschakelen van bètaversies naar stabiele versies toegestaan wanneer dat nodig is.
- 🌐 **Nieuwste MEPS-taalindexen ophalen**: De meest recente MEPS-taalindexen worden rechtstreeks van de officiële website opgehaald, zodat de taalondersteuning altijd actueel is.

## 25.1.0

### ✨ Nieuwe functies

- 📅 **Eerdere datums openen**: Eerdere datums van de huidige week kunnen nu worden geopend, wat handig is als de vergaderdag later in de week wordt verplaatst.
- 🛑 **Foutmelding voor OBS Studio**: Er verschijnt een foutbanner als OBS Studio op een vergaderdag niet verbonden is, zodat gebruikers gewaarschuwd worden.
- 📚 **Media groeperen per publicatie**: Media uit dezelfde publicatie waarnaar verwezen wordt, worden gegroepeerd voor een overzichtelijker mediaoverzicht.
- 🎵 **Waarschuwing voor dubbele liederen**: Er wordt een waarschuwing getoond als liederen meer dan één keer in de medialijst van de weekendvergadering staan.
- 🔄 **Toekomstige schemawijzigingen plannen**: Toekomstige wijzigingen in het vergaderschema kunnen nu worden gepland, wat handig is voor jaarlijkse schemawijzigingen of voor het bezoek van de kringopziener aan een naburige gemeente.

## 24.11.0

### ✨ Nieuwe functies

- 🖥️ **Website presenteren op macOS**: Het presenteren van de website wordt nu ondersteund op macOS 🚀
- ⌨️ **Sneltoetsen voor afspelen**: Sneltoetsen toegevoegd om het afspelen van media te stoppen, te pauzeren en te hervatten 🚀
- 🌐 **Aangepast downloadadres voor media**: Ondersteuning toegevoegd om het webadres in te stellen waarvandaan media wordt gedownload 🚀
- 🎬 **Directe scènewisselaar voor OBS**: Directe scènewisselaar voor OBS Studio toegevoegd en de scènekiezer in de instellingen vernieuwd
- 📖 **Meer talen voor de documentatie**: De documentatiewebsite ondersteunt nu meer talen

## 24.10.10

### ✨ Nieuwe functies

- ⌨️ **Sneltoetsen voor medianavigatie**: Sneltoetsen toegevoegd om naar het volgende/vorige media-item te gaan
- 🖱️ **Contextmenu voor media-items**: Contextmenu (rechtermuisknop) toegevoegd aan media-items om ze te verbergen en een andere naam te geven
- ✂️ **Ingekorte JWL-afspeellijsten importeren**: Ingekorte videotijden worden nu gerespecteerd in geïmporteerde JWL-afspeellijsten

## 24.10.9

### ✨ Nieuwe functies

- 🗑️ **Extra media van een dag verwijderen**: Optie toegevoegd om alle extra mediabestanden van de geselecteerde dag te verwijderen
