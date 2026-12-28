# Een probleem oplossen {#fix-a-problem}

Zoek hieronder op wat je ziet. Begin tijdens een vergadering steeds met de eerste stap: die gaat het snelst.

## Er ontbreken media {#media-missing}

1. Klik onderaan het venster op de knop met een wolk en daarna op `app:refresh-all-meeting-media`.
2. Heb je het bestand, sleep het dan naar de lijst, of kies `app:locate-missing-media` in het menu van het item.
3. Controleer de internetverbinding van de computer.
4. Controleer in de instellingen je [`app:lang`](/settings-guide#meeting-language) en je vergaderdagen. Zijn media vaak niet beschikbaar in je taal, kies dan een [`app:langFallback`](/settings-guide#fallback-language).

Media voor latere weken zijn misschien nog niet gepubliceerd. M³ zoekt er elke keer dat je het opent opnieuw naar.

**Staat een item dat je verwachtte niet in de lijst**, dan is het misschien verborgen: kies `app:extra-media` en daarna `app:show-hidden-media`. Tijdens het bezoek van de kringopziener worden sommige items met opzet weggelaten. De media van de openbare lezing [voeg je zelf toe](/add-media#public-talk).

## Niets op de tv, of het verkeerde {#tv}

1. Klik onderaan het venster op de knop met een scherm. Zie je `app:show-media-display`, klik daar dan op.
2. **De media staan op het verkeerde scherm**: kies op dezelfde plek het andere scherm.
3. **Je kunt geen scherm kiezen**: de computer ziet er maar één. Controleer de kabel en of de tv aanstaat, en stel de computer daarna in om het bureaublad **uit te breiden**. Druk op Windows op **Windows+P**.
4. **Op de tv staat het bureaublad van de computer**: het mediavenster is verborgen of vult niet het hele scherm. Kies `app:full-screen`.
5. **De tv is zwart of flikkert**: kies een andere modus onder [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) en start M³ daarna opnieuw.
6. **De tv is alleen zwart als je op een Mac de website presenteert**: [geef M³ opnieuw toestemming](/set-up#mac).

## Geen geluid in de zaal {#hall-sound}

1. Controleer het volume van de computer en van de mengtafel.
2. Kies in de geluidsinstellingen van de computer de uitvoer die naar de mengtafel gaat. Die verandert vaak als je een tv aansluit.
3. Start M³ opnieuw nadat je de uitvoer hebt gewijzigd.

## De deelnemers op Zoom zien de media niet {#zoom-picture}

- **Met de Zoom-vergaderbeheerder**: klik op de knop ervan onderaan het venster en daarna op `app:zoom-check-test-again`. M³ zegt wat er mis is.
- **Met de sneltoets om te delen**: stop het delen in Zoom, stop de media in M³ en speel ze daarna opnieuw af. De sneltoets moet in beide programma's dezelfde zijn, en **Globale sneltoets** moet aanstaan in Zoom. Op een Mac [moet ook macOS toestaan dat M³ toetsen indrukt](/zoom-obs#zoom-shortcut).
- **Met OBS Studio**: controleer of **OBS Virtual Camera** in Zoom als camera is gekozen en of die in OBS Studio is gestart.

## De deelnemers op Zoom horen de media niet {#zoom-sound}

1. Als Zoom de media deelt, stop dan met delen, begin opnieuw en zet **Geluid delen** aan.
2. Als OBS Studio de media toont, moet het geluid via de microfoon van Zoom komen. [Lees hier waarom, en wat je kunt doen](/zoom-obs#sound).
3. Horen ze het slecht of met haperingen, kies dan **Origineel geluid voor muzikanten** in de instellingen van Zoom, onder **Audio**.

## M³ kan geen verbinding maken met OBS Studio {#obs}

1. Open OBS Studio. Maakt M³ niet binnen een paar seconden verbinding, klik dan op de OBS Studio-knop onderaan het venster van M³: het probeert het dan opnieuw.
2. Open in OBS Studio **Extra** en dan **WebSocket-serverinstellingen**. De server moet aanstaan.
3. Vergelijk de poort en het wachtwoord met die [in de instellingen van M³](/settings-guide#settings-guide-obs-integration).
4. Wisselen de scènes niet, kies ze dan opnieuw in de instellingen van M³. Misschien zijn ze hernoemd of verwijderd.

## Een video of audiobestand speelt niet af {#wont-play}

Sommige bestanden van telefoons hebben een indeling die niet elke computer kan afspelen. Kies `app:convert-media-to-play` in het menu van het item.

Staat het bestand in een cloudmap, dan staat het misschien nog niet op de computer. Maak het in OneDrive, Dropbox, iCloud Drive of Google Drive offline beschikbaar.

## M³ opent niet meer na een update {#update}

De update is waarschijnlijk halverwege gestopt, bijvoorbeeld doordat de computer werd uitgezet. Je instellingen zijn er nog.

1. [Download M³](/download) opnieuw.
2. Voer het installatieprogramma uit. Het herstelt M³ en behoudt je instellingen.

**Verwijder M³ niet eerst**: daarmee verwijder je ook de instellingen.

Kan de computer niet online, dan staat het installatieprogramma er meestal nog op. Druk op Windows op **Windows+R**, typ `%LOCALAPPDATA%\meeting-media-manager-updater\pending` en start daarna het installatieprogramma in de map die opent.

## Een antivirusprogramma blokkeert M³ {#antivirus}

Een antivirusprogramma verwijdert soms de bestanden die M³ nodig heeft om Zoom te bedienen, of houdt de update tegen. Sta M³ toe in het antivirusprogramma en installeer het daarna opnieuw over de huidige versie heen.

## M³ is traag {#slow}

1. Sluit de programma's die je niet nodig hebt, vooral de browser.
2. Laat de downloads vóór de vergadering klaar zijn: open M³ eerder.
3. Kies een lagere waarde bij [`app:maxRes`](/settings-guide#maximum-resolution).
4. Controleer of de schijf niet vol is. In de instellingen maakt `app:remove-unused-cache` wat ruimte vrij.
5. Zet [`app:enableMediaPreview`](/settings-guide#enable-media-preview) uit.

## Je bent de pincode van de instellingen vergeten {#pin}

Alleen iemand die de instellingen van M³ mag wijzigen, zou dit moeten doen.

1. Voer drie keer een verkeerde pincode in en kies daarna `app:settings-pin-forgot`. M³ toont een map op deze computer. Laat dat venster open.
2. Ga naar die map en open het bestand `M3 settings PIN reset code.txt`.
3. Typ de code uit dat bestand in M³.

M³ verwijdert de pincode en het bestand. Je kunt onder `app:advanced` een nieuwe pincode instellen.

## Iets anders {#report}

1. Klik linksboven op het M³-logo en daarna op `app:debug-package`. Zo zien de ontwikkelaars wat M³ aan het doen was, zonder iets waaraan jij of je gemeente te herkennen is. Je kunt het pakket bekijken voordat je het verstuurt. M³ geeft je daarna een korte code.
2. Klik op `app:debug-package-report-on-github`. Beschrijf wat er gebeurde en wat je verwachtte.

Je kunt ook [lezen wat anderen hebben gevraagd](https://github.com/sircharlo/meeting-media-manager/discussions).
