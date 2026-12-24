# Gebruikershandleiding {#user-guide}

Deze uitgebreide gebruikershandleiding helpt je om alle functies van M³ onder de knie te krijgen, van de basisinstallatie tot geavanceerde technieken voor mediapresentatie.

## Aan de slag {#getting-started}

### Downloaden en installeren {#download-and-install}

Download de nieuwste versie van de [downloadpagina](download). Daar zie je welke download het best bij je apparaat past en wat de nieuwste versie is.

### De eerste keer opstarten {#first-launch}

Wanneer je M³ voor de eerste keer opstart, word je door een installatiewizard geleid die de essentiële instellingen voor je gemeente configureert:

1. **Kies de taal van de interface** - Dit bepaalt in welke taal de menu's en knoppen van M³ worden weergegeven
2. **Selecteer het profieltype** - Kies "Regulier" voor normaal gemeentegebruik of "Overig" voor speciale evenementen
3. **Configureer de gemeentegegevens** - Voer je gemeentegegevens in of gebruik de automatische zoekfunctie
4. **Stel het vergaderschema in** - Configureer de tijden van je doordeweekse en weekendvergaderingen
5. **Optionele functies** - Configureer de OBS-integratie, achtergrondmuziek en andere geavanceerde functies

:::tip Tip

Neem de tijd tijdens de installatie — je kunt deze instellingen later altijd wijzigen in het menu Instellingen.

:::

### Overzicht van de hoofdinterface {#main-interface}

De hoofdinterface van M³ bestaat uit een aantal belangrijke onderdelen:

- **Navigatiemenu** - Toegang tot verschillende secties en instellingen
- **Kalenderweergave** - Blader door media per datum
- **Medialijst** - Bekijk en beheer media voor geselecteerde datums
- **Werkbalk** - Sneltoegang tot veelgebruikte functies
- **Statusbalk** - Toont de voortgang van downloads, en de status van achtergrondmuziek en de verbinding met OBS Studio

## Mediabeheer {#user-guide-media-management}

### De kalenderweergave begrijpen {#calendar-view}

Klik op de datum bovenaan het venster om de kalender te openen. Deze toont elke week waarvoor M³ media voorbereidt, te beginnen met de huidige:

- **Weken** - Elke rij is een week van maandag tot en met zondag, met een naam als "Deze week", "Volgende week" of "Over 2 weken" en met de datums
- **Vergaderdagen** - Vergaderdagen zijn gekleurd volgens hun status: groen als de media klaar is, oranje als die nog niet klaar is en rood als die niet kon worden opgehaald. Dagen met media die je zelf hebt toegevoegd, zijn paars. Een legenda onder de kalender legt de kleuren uit
- **Speciale weken** - Tijdens het bezoek van de kringopziener en in de week van de Herdenking krijgen de vergaderdagen van die week de kleur van die week, en staat de naam van de week onder de datums. Een label naast de datum bovenaan het venster laat zien wat er op de geselecteerde dag anders is
- **Toetsenbord** - Gebruik de pijltjestoetsen om tussen dagen te wisselen en Enter om er een te selecteren

### Media organiseren {#organizing-media}

M³ organiseert media automatisch per vergadertype en sectie:

- **Vergadersecties** - Media is gegroepeerd per vergaderonderdeel (Openbare lezing, Schatten uit Gods Woord, enz.)
- **Aangepaste secties** - Je kunt aangepaste secties maken voor extra media als er op die specifieke dag geen vergadering gepland is
- **Handmatig sorteren** - Sleep media-items in de gewenste volgorde, of reset de volgorde als dat nodig is
- **Ongedaan maken** - Schakel **Wijzigingen in de medialijst ongedaan maken** in de instellingen in om het verbergen, verwijderen of verplaatsen van media ongedaan te maken, met de knop **Ongedaan maken** die M³ een paar seconden toont, of met Ctrl+Z (Cmd+Z op een Mac)
- **Herhaald afspelen** - Herhaal één media-item of herhaal elk item in een sectie totdat het afspelen handmatig wordt gestopt
- **Notities voor de mediabediener** - Als **Notities bij media-items** is ingeschakeld in de instellingen, voeg je via het menu van een media-item een korte notitie toe, zoals het woord dat de spreker zegt wanneer het tijd is om het item te tonen. De notitie staat onder de naam van het item, alleen in M³: de toehoorders zien haar nooit

### Verborgen en ontbrekende media {#hidden-and-missing-media}

Je kunt media in de medialijst van de vergadering verbergen zonder de automatisch gedownloade bestanden te verwijderen. Is media per ongeluk verborgen, gebruik dan **Verborgen media tonen** voor de geselecteerde dag, of maak het meteen ongedaan als **Wijzigingen in de medialijst ongedaan maken** is ingeschakeld.

Als M³ meldt dat er media ontbreekt, controleer dan eerst of het item naar verwachting dichter bij de vergaderdatum beschikbaar komt. Je kunt het ontbrekende item ook zelf toevoegen via het menu **Media toevoegen** of door het naar de medialijst te slepen.

## Media presenteren {#media-presentation}

### De mediaspeler openen {#opening-media-player}

Om media te presenteren tijdens een vergadering:

1. Selecteer de datum en het media-item dat je wilt presenteren
2. Klik op de afspeelknop of gebruik de sneltoets
3. De media wordt afgespeeld in het mediavenster
4. Gebruik de bedieningselementen om media af te spelen, te pauzeren of door de media te navigeren

### Bedieningselementen van de mediaspeler {#media-player-controls}

De mediaspeler biedt uitgebreide bedieningselementen:

- **Afspelen/Pauzeren** - Start of pauzeer het afspelen van media
- **Stoppen** - Stop het afspelen

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoomen/verschuiven** - Houd Ctrl of Shift ingedrukt en gebruik het muiswiel, of knijp op een touchpad, om te zoomen, en sleep dan om te verschuiven (bij afbeeldingen; zie [Zoomen en verschuiven](#zoom-pan) om in een rechte lijn te verschuiven)
- **Livevoorbeeld** - Als dit is ingeschakeld, toont de app een voorbeeld van het mediavenster dat het publiek ziet
- **Afspeelsnelheid** - Als dit in de instellingen is ingeschakeld, pas je de snelheid van audio en video aan via het contextmenu van het media-item

### Geavanceerde presentatiefuncties {#advanced-presentation}

#### Aangepaste timing {#custom-timing}

Stel aangepaste start- en eindtijden in voor video's en audiobestanden, zodat maar een deel ervan op het scherm wordt afgespeeld. Dit gebeurt in de voorbereidingsweergave (zie [Media voorbereiden voordat je ze toont](#prepare-media)):

1. Klik op de tijdsduur linksboven op de miniatuur van het item, of kies **Voorbereiden** in het menu ervan
2. Stel de start en het einde in: sleep de grepen van de groene balk, typ de tijden, of ga naar het juiste frame en klik op **Start hier** of **Einde hier**
3. Sluit de weergave. Wijzigingen worden meteen toegepast: **Wijzigingen ongedaan maken** zet terug wat het item had toen de weergave openging, en **Resetten** speelt weer het hele bestand af

De tijdsduur op de miniatuur toont dan de start- en eindtijd.

#### Zoomen en verschuiven {#zoom-pan}

Voor afbeeldingen:

- **In-/uitzoomen** - Houd Ctrl of Shift ingedrukt en gebruik het muiswiel, knijp op een touchpad of gebruik de zoomknoppen op de miniatuur
- **Verschuiven** - Klik na het inzoomen op de miniatuur en sleep om de afbeelding te verplaatsen (sleep aan de rest van de rij om de volgorde van het item te wijzigen)
- **In een rechte lijn verschuiven** - Om een ingezoomde afbeelding precies opzij of omhoog en omlaag te verschuiven, schakel je een of beide van deze instellingen in, onder Interface en sneltoetsen:
  - [**Shift ingedrukt houden om ingezoomde afbeeldingen in een rechte lijn te verschuiven**](/settings-guide#enable-image-pan-axis-lock): houd Shift ingedrukt terwijl je de miniatuur sleept, en de afbeelding beweegt alleen in de richting waarin je het meest sleept
  - [**Pijlen tonen op ingezoomde afbeeldingen**](/settings-guide#show-image-pan-buttons): rechtsboven op de miniatuur verschijnen pijlen als je de muisaanwijzer erop houdt. Klik op een pijl om een stukje in die richting te verschuiven, of houd hem ingedrukt om te blijven verschuiven
- **Zoomniveau herstellen** - Klik om terug te gaan naar het oorspronkelijke zoomniveau

#### Media voorbereiden voordat je ze toont {#prepare-media}

Een video, audiobestand of afbeelding kan in het hoofdvenster klaargezet worden voordat iemand het ziet. Kies **Voorbereiden** in het menu ervan (via de knop **…** of met een klik met de rechtermuisknop erop), of klik op de tijdsduur op de miniatuur. De weergave die opent is gemarkeerd met **Niet live** en een gestreepte groene rand: niets daarin bereikt het mediavenster, en video's worden daar zonder geluid afgespeeld.

Voor video's en audiobestanden:

- **Tijdbalk** - Sleep eraan om een moment in de media te vinden
- **Vorig/volgend frame** - Ga één frame per keer terug of vooruit met de pijlknoppen, of met de toetsen **←** en **→** (houd **Shift** ingedrukt om één seconde te verspringen). Audiobestanden verspringen in plaats daarvan telkens een klein stukje
- **Groene balk** - Het deel dat op het scherm wordt afgespeeld. Sleep de grepen om de start of het einde te verschuiven, en de media toont waar ze staan. Een greep met de focus verschuift één frame met **←** en **→** (één seconde met **Shift**)
- **Start hier / Einde hier** - Maak van de huidige positie het punt waar de media op het scherm begint of stopt
- **Velden Start / Einde** - Typ een exacte tijd, zoals `1:05.5` (of `65.5` seconden), en druk dan op **Enter**. Een start na het einde speelt tot het einde van het bestand, en een einde vóór de start speelt vanaf het begin. Een tijd die de media niet kan hebben, wordt teruggezet
- **Duur** - Hoe lang de media op het scherm wordt afgespeeld. **Resetten** speelt weer het hele bestand af
- **Framesnelheid** - Totdat een video even in deze weergave is afgespeeld, gaat M³ uit van 24 frames per seconde. Speel hem kort af, dan verspringen de frameknoppen precies één eigen frame per keer

Wijzigingen worden meteen toegepast, en de tijdsduur op de miniatuur past zich aan. **Wijzigingen ongedaan maken** zet de start, het einde, de zoom en de verschuiving terug die het item had toen de weergave openging. Als een bestand ontbreekt, kun je de start en het einde toch instellen, door ze te typen of met de groene balk.

Bij afbeeldingen zoom je met het muiswiel, door op een touchpad te knijpen of met de zoomknoppen, en sleep je de afbeelding om haar te verschuiven. De miniatuur van de afbeelding past zich aan, en het mediavenster ook zodra de afbeelding getoond wordt. Als de instellingen om ingezoomde afbeeldingen in een rechte lijn te verschuiven zijn ingeschakeld (zie [Zoomen en verschuiven](#zoom-pan)), verschijnen de pijlen ook hier rechtsboven op de ingezoomde afbeelding, en als je Shift ingedrukt houdt tijdens het slepen, beweegt ze alleen opzij of omhoog en omlaag.

**Op het scherm tonen** sluit de weergave en toont het item, net als de afspeelknop ervan. Dit is niet beschikbaar terwijl een video of audiobestand wordt afgespeeld: stop dat eerst. Het item dat nu op het scherm staat, kan niet worden voorbereid, omdat de wijzigingen meteen zichtbaar zouden zijn.

#### Sneltoetsen {#user-guide-keyboard-shortcuts}

Configureer aangepaste sneltoetsen voor snelle toegang. Merk op dat er standaard geen sneltoetsen zijn ingesteld.

**Ingebouwde mediabediening** (wanneer het hoofdvenster actief is en de medialijst getoond wordt):

- **Tab/Shift+Tab** - Navigeren tussen media-items
- **Pijl omhoog/omlaag** - Navigeren tussen media-items
- **Spatiebalk** - Media afspelen/pauzeren
- **Escape** - Media stoppen

**Aanpasbare sneltoetsen** (indien ingeschakeld in de instellingen):

- **Mediavenster** - Mediavenster openen/sluiten
- **Vorige/Volgende media** - Navigeren tussen media-items
- **Pauzeren/Hervatten** - Het afspelen van media regelen
- **Media stoppen** - Het afspelen van media stoppen
- **Muziek in-/uitschakelen** - Achtergrondmuziek regelen

**Opmerking (\*):** Globale sneltoets - ook beschikbaar als de app niet actief is

## Weergavehulpmiddelen {#display-tools}

### Mediavenster {#media-display-window}

Het mediavenster is het venster dat het publiek ziet. Afhankelijk van je apparatuur kun je het op een extern scherm plaatsen of in venstermodus gebruiken.

Met het pop-upvenster voor het mediavenster kun je:

- Het mediavenster tonen of verbergen
- Het type scherm of venster kiezen
- Een tijdelijke aangepaste achtergrond kiezen in plaats van de jaartekst
- Een beschikbare camera als achtergrond gebruiken. Dit wordt vooral in gebarentaalgemeenten gebruikt.

Houd er rekening mee dat aangepaste achtergronden tijdelijk zijn en niet worden opgeslagen wanneer je M³ afsluit.

### Vergadertimer {#user-guide-meeting-timer}

Als de vergadertimer is ingeschakeld, kan M³ een apart timervenster tonen om de tijd van de onderdelen van sprekers bij te houden. De timer kan optellen of aftellen, de huidige tijd tonen, vóór geplande vergaderingen aftellen tot het begin, en optioneel overschrijding aangeven of laten zien of de vergadering voor of achter loopt op het schema.

De timer is een bètafunctie en mag alleen worden gebruikt als dat plaatselijk is goedgekeurd.

#### Vergaderonderdelen {#user-guide-timer-parts}

Het pop-upvenster van de timer op de actiebalk toont de onderdelen van de vergadering op de geselecteerde dag. Kies bij doordeweekse vergaderingen hoeveel onderdelen er zijn bij Leg je toe op de velddienst en Leven als Christenen; de minuten van de sectie worden gelijk verdeeld, en daarna kun je elk onderdeel vrij aanpassen met de knoppen **+** en **−** of door op het onderdeel te klikken. Elk onderdeel kan op elk gewenst aantal minuten worden ingesteld, ook op 0 om het over te slaan. Een waarschuwingspictogram wijst op secties waarvan de onderdelen niet optellen tot de tijd die ervoor staat, maar verandert zelf nooit iets.

Als het aantal onderdelen nog niet is gekozen wanneer een onderdeel van een doordeweekse vergadering wordt gestart, vraagt M³ daar eerst naar, één keer per vergadering. Het onderdeel wordt getimed vanaf het moment dat het werd gestart, ook terwijl M³ het vraagt.

Als [**Raad apart timen**](/settings-guide#timer-separate-counsel) aan staat, staat de minuut raad na het bijbellezen en elk onderdeel bij Leg je toe op de velddienst onder dat onderdeel en wordt die apart getimed, zodat de voorzitter kan zien hoeveel er nog over is.

**Aangepaste onderdelen** kunnen op elke dag worden toegevoegd, voor updates van het Besturende Lichaam, speciale programma's of iets anders dat niet op het gewone schema staat. Op dagen zonder vergadering begint de timer met één aangepast onderdeel per aangepaste mediasectie.

Het aantal onderdelen, gewijzigde tijdsduren, aangepaste onderdelen en geregistreerde tijden worden per dag opgeslagen, zodat ze een herstart van M³ overleven en de tijden van de ene vergadering nooit met die van een andere vermengd raken. De geregistreerde tijden van een dag kun je in één keer wissen met **Alle tijden van deze dag resetten**, en je kunt op elk moment een tijdrapport als PDF exporteren.

#### Handsignaal {#user-guide-timer-hand-alert}

Een knop **Handsignaal** in het pop-upvenster van de timer toont een grote hand op de timerweergave om de aandacht van de voorzitter te trekken, bijvoorbeeld als iemand in Zoom de hand heeft opgestoken. Met de [hulp bij opgestoken handen van de Zoom-vergaderbeheerder](/settings-guide#zoom-meeting-manager-hand-alert) toont M³ het signaal automatisch, met de naam erbij, zodra iemand in Zoom de hand opsteekt, en kun je met één klik het dempen van die persoon opheffen en daarna met nog één klik de persoon weer dempen en de hand laten zakken.

#### Timer op een tablet {#user-guide-timer-remote}

De optionele [weergave op afstand](/settings-guide#remote-view) toont de timer, het aftellen tot de vergadering, de opgestoken handen in Zoom en, in bèta, de foto's en video's die het mediavenster toont op een tablet of telefoon bij het spreekgestoelte, zodat de spreker voor zichzelf ziet hoeveel tijd er nog over is, terwijl alle bediening in M³ blijft. Koppel het apparaat één keer door de QR-code te scannen die M³ toont, of door de getoonde code in te typen: de knop van de weergave op afstand op de actiebalk opent het pop-upvenster, en M³ opent het vóór vergaderingen vanzelf tot er een gekoppeld apparaat verbinding maakt. De focusindeling toont de tijd in een voortgangsring, met de namen van Zoom-deelnemers die hun hand hebben opgestoken ernaast; met een instelling blijven die namen altijd in die lijst staan. De pagina houdt ook het scherm van de tablet wakker zolang hij open is, zodat het niet vergrendelt midden in een onderdeel.

#### Snelle toegang {#user-guide-timer-quick-access}

Als je de muisaanwijzer op de timerknop op de actiebalk houdt, zie je het onderdeel dat getimed wordt, met de knoppen Starten, Pauzeren, Stoppen en Volgend onderdeel. Met een instelling kun je ook een timerpaneel aan de rechterkant van het hoofdvenster vastzetten, met de hele lijst van onderdelen en de timerbediening, altijd in beeld. Zie de [Instellingengids](/settings-guide#timer-quick-access).

## Achtergrondmuziek {#user-guide-background-music}

### Achtergrondmuziek instellen {#background-music-setup}

Achtergrondmuziek wordt automatisch afgespeeld vóór vergaderingen en stopt op het juiste moment:

1. **Muziek inschakelen** - Zet achtergrondmuziek aan in de instellingen
2. **Automatisch starten** - Muziek start automatisch wanneer M³ wordt opgestart, indien van toepassing
3. **Stoppen voor vergadering** - Muziek stopt automatisch vóór de begintijd van de vergadering
4. **Handmatige bediening** - Gebruik de muziekknop in de statusbalk om handmatig te starten/stoppen
5. **Herstarten** - Hervat de muziek na de vergadering met één klik

## Zoom-integratie {#user-guide-zoom-integration}

M³ kan worden geïntegreerd met Zoom voor automatisch schermdelen:

1. **Integratie inschakelen** - Zet Zoom-integratie aan in de instellingen
2. **Sneltoets configureren** - Stel de sneltoets voor schermdelen in die in Zoom is geconfigureerd. Zorg ervoor dat het selectievakje "globaal" is aangevinkt in Zoom.
3. **Automatische bediening** - M³ zal Zoom-schermdelen automatisch aan- of uitzetten wanneer dat nodig is
4. **Handmatig ingrijpen** - Je kunt het scherm delen indien nodig nog steeds zelf in Zoom bedienen

### Stappen voor onderdelen via Zoom {#zoom-part-steps}

Wie een onderdeel via Zoom heeft, is op de tv te zien in het Zoom-venster, achter het mediavenster. Voor elk onderdeel via Zoom kan M³ twee stappen toevoegen aan de medialijst: **Mediavenster verbergen**, om op te klikken als het onderdeel begint, zodat de tv Zoom toont, en **Mediavenster tonen**, om op te klikken zodra het voorbij is. Nadat er op de eerste is geklikt, krijgt de tweede het label **Volgende**. Om te zien hoe het werkt, kun je [de Zoom-configuratie in je browser uitproberen](/zoom-display-setup-demo).

- **Vóór de vergadering** - Als M³ vraagt of iemand een onderdeel via Zoom heeft, antwoord je **Ja** en kies je daarna de onderdelen. **Alle gebruikelijke onderdelen selecteren** en **Alle leerlingtoewijzingen** kiezen er meerdere tegelijk, en **Nog een onderdeel toevoegen** voegt een eigen onderdeel toe, zoals een interview. Vóór de weekendvergadering is de openbare lezing al gekozen. De onderdelen zijn genummerd zoals in het werkboek: 1 tot en met 3 voor de onderdelen van **Schatten uit Gods Woord** en vanaf 4 voor de leerlingtoewijzingen. De onderdelen van **Leven als Christenen** en de **Gemeentebijbelstudie** worden genummerd zodra het aantal onderdelen van die week in de vergadertimer is ingesteld.
- **Welke media bij een onderdeel horen** - In de doordeweekse vergadering heeft een sectie meerdere onderdelen, dus vraagt M³ welke media van de sectie bij elk gekozen onderdeel horen, en zet het de stappen van dat onderdeel eromheen. Kies **Geen van deze** om ze aan het eind van de media van de sectie te zetten. M³ vraagt dit niet voor de openbare lezing, de Wachttoren-studie of de lezingen van de kringopziener, die een eigen sectie hebben, en ook niet voor de Gemeentebijbelstudie, waarvan M³ de media kent.
- **Waar ze komen** - De stappen van de openbare lezing komen na het openingslied, rond de media van de lezing. Sleep een stap, of gebruik de pijlen ervan, om hem ergens anders te zetten: de stap **Mediavenster tonen** van een onderdeel blijft altijd na de bijbehorende stap **Mediavenster verbergen**.
- **Opnieuw doorlopen** - Om de configuratie voor de vergadering van vandaag opnieuw te doorlopen, bijvoorbeeld als blijkt dat een spreker via Zoom spreekt, kies je **Media toevoegen** › **Zoom instellen voor deelnemers op afstand**, of **Meer opties** › **Zoom instellen voor deelnemers op afstand** in het venster van de Zoom-vergaderbeheerder. Die begint bij de onderdelen.
- **Op elke dag** - Om de onderdelen van de vergadering van de geselecteerde dag te wijzigen, kies je **Media toevoegen** › **Stappen voor onderdelen via Zoom**. Als je een onderdeel uitvinkt, worden de twee stappen ervan verwijderd; een aangevinkt onderdeel krijgt zijn stappen aan het eind van zijn sectie. Ook de prullenbak op een stap verwijdert beide stappen van het onderdeel.

## OBS Studio-integratie {#user-guide-obs-integration}

### OBS-integratie instellen {#user-guide-obs-setup}

Om M³ met OBS Studio te gebruiken voor hybride vergaderingen:

1. **Installeer OBS Studio** - Download en installeer OBS Studio
2. **WebSocket inschakelen** - Installeer de WebSocket-plugin in OBS
3. **Configureer M³** - Voer de OBS-poort en het wachtwoord in de instellingen van M³ in
4. **Scènes instellen** - Maak scènes voor camera, media en andere inhoud
5. **Testen** - Controleer of het afspelen goed werkt

### Beheer van OBS-scènes {#obs-scene-management}

M³ schakelt automatisch tussen OBS-scènes tijdens presentaties:

- **Camerascène** - Toont het spreekgestoelte/camera-aanzicht
- **Mediascène** - Toont media-inhoud
- **Afbeeldingsscène** - Toont afbeeldingen (kan worden uitgesteld indien ingeschakeld)
- **Automatisch schakelen** - Scènes veranderen op basis van mediatype en instellingen
- **Opnamebediening** - Als dit is ingeschakeld, kan M³ de OBS-opname starten en stoppen vanuit het OBS-pop-upvenster

### Geavanceerde OBS-functies {#advanced-obs}

#### Deel afbeeldingen niet automatisch {#user-guide-postpone-images}

Schakel deze optie in om het delen van afbeeldingen naar OBS uit te stellen tot het handmatig wordt geactiveerd:

1. Schakel "Deel afbeeldingen niet automatisch" in bij de OBS-instellingen
2. Afbeeldingen worden pas gedeeld als je bij de afbeelding die wordt getoond op de knop **Plaatje tonen voor de Zoom-deelnemers** klikt. Dit is handig om afbeeldingen eerst aan het aanwezige publiek te tonen.

#### Gedrag bij scènewisselingen {#user-guide-scene-switching}

Configureer hoe M³ scènewisselingen afhandelt:

- **Omschakelen na media** - Keer automatisch terug naar de vorige scène
- **Vorige scène onthouden** - Herstel de scène die actief was vóór de media

### Audioconfiguratie voor hybride vergaderingen {#audio-configuration}

Wanneer je M³ met OBS Studio gebruikt voor hybride vergaderingen (fysiek + Zoom), moet je de audio-instellingen configureren om ervoor te zorgen dat de deelnemers de media kunnen horen:

#### Audio-instellingen in Zoom {#zoom-audio-settings}

**Vóór elke vergadering moet je "Origineel geluid" inschakelen in Zoom:**

1. **Open Zoom** en ga naar Instellingen
2. **Navigeer naar Audio** → **Geavanceerd**
3. **Schakel "Optie in vergadering weergeven om 'Origineel geluid' in te schakelen" in**
4. **Vink "Echo-onderdrukking uitschakelen" aan** (eerste selectievakje)
5. **Vink "Ruisonderdrukking uitschakelen" aan** (tweede selectievakje)
6. **Vink "Muziekmodus met hoge getrouwheid uitschakelen" uit** (derde selectievakje)
7. **Vóór het begin van elke vergadering** klik je op de knop "Origineel geluid" in de vergaderbediening

**Alternatief: Computergeluid delen**
Als Origineel geluid niet goed werkt in jouw opstelling:

1. **Voordat je media afspeelt**, ga je naar het tabblad **Geavanceerd** in de opties voor scherm delen van Zoom
2. **Vink "Computergeluid delen" aan**
3. **Opmerking**: Deze optie moet elke keer dat je een nieuwe Zoom-sessie start worden ingeschakeld

**Beste alternatief**: Overweeg de Zoom-integratie van M³ te gebruiken in plaats van OBS Studio, omdat die de ingebouwde schermdeling van Zoom gebruikt, die audio soepeler verwerkt en geen ingewikkelde audioconfiguratie vereist.

#### Waarom audioconfiguratie nodig is {#why-audio-config}

M³ speelt media met geluid af op je computer, maar dit geluid wordt **niet automatisch doorgestuurd** via de videostream naar OBS Studio. Dit is hetzelfde gedrag dat je zou ervaren met elke andere mediaspeler.

**Het audioprobleem ligt niet aan M³** - het is een beperking van de manier waarop videostreaming vanuit OBS Studio met Zoom werkt. De videostream fungeert als een virtuele camera zonder geluid, net als een webcam, dus je moet Zoom expliciet configureren om de audio van de computer vast te leggen. Dit betekent dat je computer twee geluidskaarten moet hebben; is dat niet het geval, dan kun je de OBS Studio-integratie waarschijnlijk niet goed gebruiken.

**Alternatieve oplossing**: Overweeg in plaats daarvan de Zoom-integratie te gebruiken, omdat die de ingebouwde scherm- en audiodeling van Zoom gebruikt, die audio soepeler verwerkt.

#### Problemen met audio oplossen {#audio-troubleshooting}

**Veelvoorkomende problemen:**

- **Geen audio in Zoom**: Controleer of Origineel geluid is ingeschakeld en correct is geconfigureerd
- **Slechte audiokwaliteit**: Controleer of de drie selectievakjes voor Origineel geluid correct zijn ingesteld
- **Audio werkt niet na herstart van Zoom**: Instellingen voor Origineel geluid moeten voor elke nieuwe Zoom-sessie opnieuw worden ingeschakeld

**Best practices:**

- Test de audioconfiguratie en het delen vóór de vergaderingen
- Maak een checklist voor de audio-installatie
- Overweeg om "Computergeluid delen" als reserveoptie te gebruiken
- **Overweeg om de Zoom-integratie te gebruiken in plaats van OBS Studio** voor een eenvoudigere audio-afhandeling
- Zorg ervoor dat alle AV-operators bekend zijn met deze instellingen

## Media importeren en beheren {#media-import}

### Aangepaste media importeren {#importing-custom-media}

Voeg je eigen mediabestanden toe aan M³:

1. **Bestandsimport** - Gebruik de importknop om video's, afbeeldingen of audiobestanden toe te voegen
2. **Slepen en neerzetten** - Sleep bestanden rechtstreeks naar M³
3. **Gedeelde map** - Voeg automatisch media toe uit een map die door Dropbox, OneDrive, iCloud Drive of Google Drive gesynchroniseerd wordt
4. **JWPUB-bestanden en afspeellijsten** - Importeer publicaties en afspeellijsten
5. **Media voor de openbare lezing (S-34 / S-34mp)** - Importeer media voor openbare lezingen met JWPUB-bestanden van de S‑34 of S‑34mp
6. **Video's van de officiële website** - Zoek naar video's en voeg ze toe aan de geselecteerde datum
7. **Media uit de Studiebijbel en de Bijbel in gebarentaal** - Voeg afbeeldingen, video's, kaarten, historische verwijzingen of video's uit de Bijbel in gebarentaal toe voor geselecteerde passages

### Geïmporteerde media beheren {#managing-imported-media}

- **Organiseren op datum** - Wijs geïmporteerde media toe aan specifieke datums
- **Aangepaste secties** - Maak aangepaste secties om je media te ordenen
- **Eigenschappen bewerken** - Wijzig titels, beschrijvingen en timing
- **Media verwijderen** - Verwijder ongewenste media-items

### Audio-opnamen van de Bijbel importeren {#audio-bible-import}

Importeer audio-opnames van Bijbelverzen:

1. Klik op de knop "Bijbelaudio-opname"
2. Selecteer het Bijbelboek en hoofdstuk
3. Specifieke verzen of versreeksen kunt kiezen
4. Download de audiobestanden
5. Gebruik ze

### Profielinstellingen importeren en exporteren {#profile-settings-import-export}

De instellingen van elk profiel kunnen via Instellingen worden geëxporteerd naar een JSON-bestand. Als je een bestand met profielinstellingen importeert, worden de instellingen van het huidige profiel vervangen; dat is handig als je een configuratie naar een andere computer overzet of een bekende configuratie wilt herstellen.

## Gedeelde map en export {#user-guide-folder-monitoring}

### Een gedeelde map instellen {#folder-monitoring-setup}

Voeg media toe uit een map die gesynchroniseerd wordt door een cloudopslag-app, zoals Dropbox, OneDrive, iCloud Drive of Google Drive:

1. **Inschakelen** - Antwoord "Ja" als de installatiewizard naar cloudopslag-apps vraagt, of ga naar **Instellingen** > **Integraties** > **Gedeelde map** en schakel **Media toevoegen uit een gedeelde map** in
2. **Kies de map** - Kies een map in je cloudopslag-app, het liefst een nieuwe die je alleen hiervoor gebruikt
3. **Gedateerde mappen** - M³ maakt daarin een map aan voor elke komende vergadering, met de datum van de vergadering als naam in de vorm jaar-maand-dag, gevolgd door de dag van de week (bijvoorbeeld `2026-03-25 Woensdag`)
4. **Bestanden toevoegen** - Zet foto's, video's, audiobestanden of JW Library-afspeellijsten in de map van een vergadering, en ze worden automatisch toegevoegd aan de medialijst van die vergadering. Maak voor een andere dag een map aan met een naam in dezelfde vorm
5. **Eerdere mappen** - Als een week voorbij is, verwijdert M³ de mappen van die week en de bestanden erin, voor iedereen die de gedeelde map gebruikt. Schakel **Mappen van eerdere vergaderingen verwijderen** uit om ze te bewaren

### Media-export {#user-guide-media-export}

Exporteer media automatisch naar georganiseerde mappen:

1. **Automatisch exporteren inschakelen** - Zet media-export aan in de instellingen
2. **Exportmap selecteren** - Kies waar je geëxporteerde bestanden wilt opslaan
3. **Automatische organisatie** - Bestanden worden georganiseerd op datum en sectie
4. **Formaatopties** - Converteer bestanden naar MP4 voor betere compatibiliteit

## Website presenteren {#website-presentation}

### De officiële website presenteren {#presenting-the-website}

Deel de officiële website op externe schermen:

1. **Websitemodus openen** - Klik op de knop om een website te presenteren
2. **Extern scherm** - De website wordt geopend in een nieuw venster
3. **Navigatie** - Gebruik de browserknoppen om te navigeren

### Bediening van de website {#website-controls}

- **Website openen** - Open een apart websitevenster
- **Beginnen met presenteren** - Toon het websitevenster in het mediavenster voor het publiek
- **Stoppen met presenteren** - Stop met het tonen van de website en ga terug naar de jaartekst of de achtergrond van het mediavenster
- **Navigatie** - Standaard navigatieknoppen van een browser
- **Vernieuwen** - Laad de huidige pagina opnieuw
- **Sluiten** - Sluit de modus voor websitepresentatie af
- **Automatisch terugkeren** - Ga desgewenst automatisch terug naar de medialijst nadat je bent gestopt met het presenteren van de website

## Vergaderopnames {#meeting-recordings}

M³ kan helpen om de opname van vergaderingen te bedienen, maar heeft geen ingebouwde recorder.

- **OBS-opname** - Als de OBS-opnamebediening is ingeschakeld, start en stop je de OBS-opname vanuit het OBS-pop-upvenster
- **Externe opname-app** - Stel sneltoetsen in voor een aparte opname-app en gebruik dan het pop-upvenster voor vergaderopnames om die sneltoetsen te versturen
- **Opnamemap** - Stel een opnamemap in om een knop te tonen waarmee je snel de map opent waarin opnamen worden opgeslagen

## Geavanceerde functies {#user-guide-advanced-features}

### Meerdere gemeenten {#user-guide-multiple-congregations}

Beheer meerdere gemeenten of groepen:

1. **Profielen aanmaken** - Maak afzonderlijke profielen voor verschillende gemeenten
2. **Wisselen van profiel** - Gebruik de gemeenteselector om tussen profielen te wisselen
3. **Afzonderlijke instellingen** - Elk profiel heeft zijn eigen instellingen en media
4. **Gedeelde bronnen** - Mediabestanden worden waar mogelijk gedeeld tussen profielen

### Sneltoetsen {#keyboard-shortcuts-guide}

Configureer aangepaste sneltoetsen voor een efficiënte werking:

1. **Sneltoetsen inschakelen** - Zet sneltoetsen aan in de instellingen
2. **Sneltoetsen configureren** - Stel sneltoetsen in voor veelvoorkomende acties
3. **Oefenen** - Leer je sneltoetsen voor een snellere bediening
4. **Aanpassen** - Pas sneltoetsen aan je eigen voorkeuren aan

## Problemen oplossen {#troubleshooting-guide}

### Veelvoorkomende problemen {#common-issues}

#### Media wordt niet gedownload {#user-guide-media-not-downloading}

- Controleer de instellingen van je vergaderschema
- Controleer je internetverbinding
- Controleer of media beschikbaar is in de geselecteerde taal

#### OBS-integratie werkt niet {#user-guide-obs-not-working}

- Controleer of de OBS WebSocket-plugin is geïnstalleerd
- Controleer de poort- en wachtwoordinstellingen
- Zorg ervoor dat OBS actief is

#### Audioproblemen in Zoom/OBS {#audio-issues}

- **Geen audio in Zoom**: Schakel Origineel geluid in bij de Zoom-instellingen en vóór elke vergadering
- **Slechte audiokwaliteit**: Controleer de drie selectievakjes voor Origineel geluid (eerste twee ingeschakeld, derde uitgeschakeld)
- **Audio werkt niet na herstart**: Origineel geluid moet voor elke nieuwe Zoom-sessie opnieuw worden ingeschakeld
- **Alternatieve oplossing**: Gebruik de optie "Computergeluid delen" bij het delen van het Zoom-scherm

#### Prestatieproblemen {#user-guide-performance-issues}

- Sla alle koninkrijksliederen op in de cache
- Verlaag de maximale resolutie
- Wis oude bestanden uit de cache
- Controleer de beschikbare schijfruimte
- Als de app grafische problemen vertoont of crasht, kies dan een andere modus onder [**Grafische versnelling**](/settings-guide#disable-hardware-acceleration) en start M³ opnieuw

#### Taalproblemen {#user-guide-language-issues}

- Controleer de instelling voor de mediataal
- Zorg ervoor dat de taal beschikbaar is op JW.org
- Probeer een tweede mediataal
- Controleer de instelling voor de interfacetaal

#### Pincode van de instellingen vergeten {#user-guide-forgotten-settings-pin}

Alleen iemand die bevoegd is om de instellingen van M³ te wijzigen, mag dit doen. Na drie foute pogingen biedt M³ overal waar om de pincode wordt gevraagd **Pincode vergeten?** aan. Zo verwijder je de pincode:

1. Selecteer **Pincode vergeten?** en laat het venster dat in M³ opent openstaan. Er wordt een map op deze computer getoond.
2. Ga in de bestandsbeheerder van je computer naar die map.
3. Open het tekstbestand `M3 settings PIN reset code.txt`, dat M³ daar net heeft gemaakt.
4. Typ de code van zes cijfers uit dat bestand in M³ en bevestig.

M³ verwijdert dan de pincode en het bestand. Om de instellingen weer te beschermen, stel je een nieuwe pincode in onder **Instellingen** > **Geavanceerd**.

### Hulp krijgen {#getting-help}

Als je problemen ondervindt:

1. **Documentatie raadplegen** - Lees deze handleiding en andere beschikbare documentatie
2. **Zoeken naar issues** - Zoek naar soortgelijke problemen op GitHub
3. **Problemen melden** - Maak een nieuw issue aan met gedetailleerde informatie

## Best practices {#best-practices}

### Vóór vergaderingen {#before-meetings}

1. **Downloads controleren** - Zorg ervoor dat alle media is gedownload
2. **Apparatuur testen** - Controleer of schermen en audio werken
3. **Media voorbereiden** - Bekijk en organiseer de media voor de vergadering; zorg ervoor dat er geen mediabestanden ontbreken
4. **Audio configureren** - Schakel bij hybride vergaderingen Origineel geluid in Zoom in, of stel "Computergeluid delen" in

### Tijdens vergaderingen {#during-meetings}

1. **Gefocust blijven** - Gebruik de overzichtelijke interface zonder afleiding
2. **Sneltoetsen gebruiken** - Leer de sneltoetsen goed kennen voor een soepele bediening
3. **Audio controleren** - Houd de volumeniveaus in de gaten, als dat deel uitmaakt van je verantwoordelijkheden
4. **Voorbereid zijn** - Houd het volgende media-item gereed
5. **Audio verifiëren** - Zorg er bij hybride vergaderingen voor dat Zoom-deelnemers de media kunnen horen

### Na vergaderingen {#after-meetings}

1. **Achtergrondmuziek starten** - Start het afspelen van de achtergrondmuziek
2. **Vooruitplannen** - Bereid je voor op de volgende vergadering door ervoor te zorgen dat alles op zijn plek staat
3. **Afsluiten** - Sluit de mediaspeler af wanneer je klaar bent om te vertrekken

### Regelmatig onderhoud {#regular-maintenance}

1. **M³ bijwerken** - Houd de applicatie up-to-date
2. **Cache wissen** - Wis regelmatig oude bestanden uit de cache
3. **Instellingen controleren** - Bekijk en werk de instellingen bij indien nodig
