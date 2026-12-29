# Zoom en OBS Studio {#zoom-obs}

M³ kan de media tegelijk op de tv tonen en aan degenen die de vergadering via Zoom volgen. Hoe dat gaat, hangt af van wat jullie in de zaal gebruiken.

## Welke heb je nodig? {#which}

- **Alleen Zoom, op Windows**: gebruik de [Zoom-vergaderbeheerder](#zoom-manager). Die deelt het beeld en het geluid, en regelt Zoom voor je rondom de vergadering.
- **Alleen Zoom, op een Mac**: gebruik de [Zoom-vergaderbeheerder](#zoom-manager) om de media te delen en Zoom rondom de vergadering te regelen, of de [sneltoets om te delen](#zoom-shortcut).
- **Alleen Zoom, op Linux**: gebruik de [sneltoets om te delen](#zoom-shortcut).
- **OBS Studio stuurt het beeld van de zaal naar Zoom**: [verbind M³ met OBS Studio](#obs). M³ wisselt dan van scène voor je, maar geeft het geluid niet door.
- **OBS Studio, maar de video's haperen of hebben geen geluid op Zoom**: gebruik beide. [OBS Studio toont de afbeeldingen en Zoom deelt de video's](#both).

Als er niemand in de Koninkrijkszaal is, heb je dit misschien allemaal niet nodig: zie [Als iedereen op Zoom is](/everyone-on-zoom).

## Zoom-vergaderbeheerder {#zoom-manager}

Op Windows en macOS kan M³ de knoppen van Zoom voor je bedienen: de vergadering openen, de microfoon en de camera aanzetten, iedereen dempen als de vergadering begint, deelnemers daarna toestaan hun dempen op te heffen, de media delen en je opgestoken handen melden. De vensters schikken kan alleen op Windows. De eerste keer dat Zoom geluid deelt op een Mac, vraagt het misschien om het beheerderswachtwoord van de Mac, om zijn audioapparaat te installeren. Deze functie is nieuw en nog in bèta.

1. Open de Zoom-vergadering van je gemeente als host.
2. Zet in de instellingen, onder `app:integrations`, [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable) aan.
3. Volg de assistent. Die probeert alles samen met je uit en vraagt daarna wat M³ moet doen.

Vóór elke vergadering kan M³ controleren of alles nog werkt. Werkt er iets niet, dan zegt M³ wat er is en laat het Zoom aan jou over. Raak de muis niet aan terwijl M³ de knoppen van Zoom bedient: het duurt maar een paar seconden.

Na een update van Zoom of als de taal van Zoom is gewijzigd, kan M³ je vragen de assistent opnieuw te doorlopen.

## Delen met een sneltoets {#zoom-shortcut}

Op elk systeem kan M³ de sneltoets van Zoom gebruiken om het delen te starten en te stoppen:

1. Zoek in de instellingen van Zoom, onder **Sneltoetsen**, de sneltoets die het delen van het scherm start en stopt. Zet daarvoor **Globale sneltoets** aan.
2. Zet in de instellingen van M³, onder `app:integrations`, [`app:zoomEnable`](/settings-guide#enable-zoom) aan en voer dezelfde sneltoets in.
3. Speel een video af. De eerste keer vraagt Zoom wat je wilt delen: kies het scherm of het venster met de media en zet **Geluid delen** aan.

Op een Mac moet ook macOS toestaan dat M³ toetsen indrukt in andere programma's. Gebeurt er niets in Zoom, open dan **Systeeminstellingen** en daarna **Privacy en beveiliging**:

- **macOS 27.3 en nieuwer**: open **System & App Protection Override**, klik op **+**, voeg Meeting Media Manager toe, klik op **Choose Apps** en kies Zoom.
- **macOS 27.0 tot en met 27.2**: open **Device Control and Data Access** en zet Meeting Media Manager aan.
- **macOS 26 en ouder**: open **Toegankelijkheid** en zet Meeting Media Manager aan.

Sluit M³ daarna af en open het opnieuw.

Laat M³ tijdens de vergadering het delen stoppen. Als je het zelf in Zoom stopt, weet M³ dat niet en gebeurt er bij het volgende item het omgekeerde van wat je verwacht.

## OBS Studio {#obs}

1. Open in OBS Studio **Extra** en dan **WebSocket-serverinstellingen**. Zet de server aan en kopieer de poort en het wachtwoord. Je hoeft niets te installeren: het zit sinds versie 28 in OBS Studio.
2. Zorg in OBS Studio voor minstens twee scènes: een die het podium toont en een die het mediavenster van M³ vastlegt.
3. Zet in de instellingen van M³, onder `app:integrations`, [`app:obsEnable`](/settings-guide#enable-obs) aan. Voer de poort en het wachtwoord in.
4. Kies de scènes. M³ gaat naar de mediascène als er iets wordt afgespeeld, en daarna terug naar het podium.

Wil je een afbeelding eerst in de zaal tonen en pas op Zoom wanneer jij dat beslist, zet dan [`app:obsPostponeImages`](/settings-guide#obs-advanced-options) aan.

## Het geluid van de video's {#sound}

- **Als Zoom de media deelt**, deelt het ook het geluid, zolang **Geluid delen** aanstaat in het deelvenster van Zoom.
- **Als OBS Studio de media toont**, krijgt Zoom beeld zonder geluid, zoals van elke camera. Het geluid moet via de microfoon van Zoom komen: meestal stuurt de mengtafel in de zaal het daarheen.

Horen de deelnemers op Zoom muziek slecht en met haperingen, dan behandelt Zoom die als ruis. Kies in de instellingen van Zoom, onder **Audio**, voor **Origineel geluid voor muzikanten**. Zoom onthoudt deze keuze.

Horen ze het dubbel of met een echo, zet dan [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) aan, of demp tijdens video's de microfoon van de zaal in Zoom.

## Allebei samen {#both}

Als M³ met OBS Studio verbonden is en ook is ingesteld om via Zoom te delen, zet je [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom) aan. OBS Studio toont dan de afbeeldingen en Zoom deelt de video's met geluid.

## Als iemand op Zoom een onderdeel heeft {#remote-part}

Het Zoom-venster staat klaar op de tv, achter het mediavenster. Als je het mediavenster verbergt, zie je het.

1. Vóór de vergadering vraagt M³ of iemand een onderdeel via Zoom heeft. Antwoord ja en kies de onderdelen.
2. M³ zet het Zoom-venster schermvullend op de tv.
3. Klik als het onderdeel begint op `app:zoom-on-tv-show` naast de titel in de medialijst. Bij de openbare lezing en de Wachttoren-studie staat de knop naast de titel van de sectie. De tv toont Zoom, en een oranje balk onder in het venster van M³ geeft dat aan.
4. Klik als het voorbij is op `app:show-media-display`, naast de titel of in de balk.

Als je een afbeelding of video van het onderdeel afspeelt, toont de tv die en daarna weer Zoom. Als je een lied of media van een ander onderdeel afspeelt, is het onderdeel via Zoom voorbij.

[Probeer het in je browser](/zoom-display-setup-demo) om te zien hoe het gaat.

Zodra Zoom in M³ is ingesteld, heeft elk onderdeel deze knop, ook zonder media, dus je kunt hem ook gebruiken voor een onderdeel dat je niet hebt gekozen. Als niemand in jouw gemeente onderdelen via Zoom verzorgt, zet dan `app:zoomDisplaySetupHelp` uit: de knoppen verschijnen dan alleen op dagen waarvoor je onderdelen hebt gekozen. Om de onderdelen voor een willekeurige dag te kiezen, kies je `app:extra-media` en daarna `app:zoom-parts`.

Blijkt een spreker op het laatste moment via Zoom mee te doen en staat het Zoom-venster nog niet op de tv, kies dan `app:extra-media` en daarna `app:zoom-display-setup-run-again`.

Dit werkt het best met twee Zoom-vensters. Zet daarvoor in de instellingen van Zoom **Meeting window view** op **Dual window**.

## Opgestoken handen {#raised-hands}

Met de Zoom-vergaderbeheerder kan M³ je laten weten wie zijn hand opsteekt. Je kunt het dempen dan met één klik opheffen, en de persoon daarna weer dempen en zijn hand laten zakken. Zet [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert) aan. De namen kunnen ook verschijnen op de [timer en de tablet](/timer) op het podium.

M³ leest de opgestoken handen in de deelnemerslijst van Zoom, dus houd het Zoom-venster en die lijst open. Het venster kan achter M³ blijven staan. Als je Zoom minimaliseert of de lijst sluit, laat M³ dat zo en meldt het dat het geen opgestoken handen kan zien.
