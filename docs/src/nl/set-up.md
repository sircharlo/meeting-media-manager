# M³ instellen in je zaal {#set-up}

Het duurt ongeveer tien minuten. Houd de naam van je gemeente bij de hand en sluit eerst de tv of projector aan.

## M³ installeren {#install}

[Download M³](/download) op de computer die de media toont en open het daarna. Gebruiken meerdere mensen die computer met een eigen account, installeer M³ dan voor alle gebruikers.

## De vragen beantwoorden {#first-questions}

De eerste keer dat je M³ opent, stelt het een paar vragen. Je kunt elk antwoord later wijzigen in de [instellingen](/settings-guide).

1. **Taal van M³**: de taal van de knoppen en menu's. Die mag anders zijn dan de taal van de media.
2. **Profieltype**: kies `app:regular` voor een gemeente. `app:other` is voor een congres of een school, waarbij je alle media zelf toevoegt.
3. **Je gemeente**: klik op `app:congregation-lookup` en typ de naam en plaats. M³ vult dan de taal en de dagen en tijden van de vergaderingen in. Wordt je gemeente niet gevonden, typ die gegevens dan zelf.
4. **Mediataal**: de taal van de video's, liederen en afbeeldingen.
5. **Dagen en tijden van de vergaderingen**: controleer ze, want M³ stemt de media, de muziek en het aftellen erop af.
6. **Video's van koninkrijksliederen**: als je ze allemaal vooraf downloadt, staan de media elke week sneller klaar. Dat kost een paar gigabyte extra schijfruimte.
7. **Gedeelde map**: antwoord ja als je gemeente bestanden voor de vergaderingen in Dropbox, OneDrive, iCloud Drive of Google Drive bewaart. [Zo werkt het](/add-media#shared-folder).
8. **Zoom en OBS Studio**: antwoord ja bij wat jullie in de zaal gebruiken, of stel het later in. [Welke heb je nodig?](/zoom-obs)

Daarna downloadt M³ de media van de komende vergaderingen.

## De media op de tv zetten {#tv}

1. Stel in de beeldscherminstellingen van de computer in dat de tv of projector het bureaublad **uitbreidt** en niet dupliceert.
2. Klik in M³ onderaan het venster op de knop met een scherm.
3. Kies onder `app:window-type` voor `app:full-screen`. Zijn er meer dan twee schermen, kies dan ook het scherm voor de media.

<AppPicture name="media-display" />

Op de tv staat nu de jaartekst. Die ziet iedereen als er even niets anders wordt getoond.

Staat die knop er niet, zet dan [`app:enableMediaDisplayButton`](/settings-guide#media-display-button) aan.

## Datums toevoegen die M³ niet kan weten {#dates}

In de instellingen, onder `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): in die week verplaatst M³ de doordeweekse vergadering naar dinsdag en laat het de Gemeentebijbelstudie en de slotliederen weg.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ zet de afbeelding klaar die je tijdens de Herdenking toont.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): nieuwe dagen of tijden voor de vergaderingen, vanaf die datum. Gaat het maar om één week, zet dan ook `app:meetingScheduleChangeOnce` aan.

## Uitproberen vóór de vergadering {#try-it}

1. Open de dag van de volgende vergadering. De media moeten er staan, zonder waarschuwingen.
2. Speel een video af en controleer het beeld op de tv en het geluid in de zaal.
3. Toon een afbeelding en stop die dan weer. De jaartekst moet dan terugkomen.
4. Gebruik je Zoom, vraag dan iemand thuis of hij de video ziet en hoort.

## Meer dan één gemeente of computer {#more}

- **Meerdere gemeenten of groepen**: klik linksonder op `app:titles.profileSelection`. Elke gemeente of groep heeft een eigen profiel, met eigen vergaderingen en instellingen.
- **Een andere computer**: kies in de instellingen, onder `app:advanced`, voor `app:export-profile-settings`. Kies op de andere computer bij de eerste vraag voor `app:import-profile-settings`.
- **Instellingen die niemand mag wijzigen**: onder `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Op een Mac {#mac}

Om de website te presenteren heeft M³ toestemming nodig om het scherm op te nemen. Blijft de tv dan zwart, terwijl het vóór een update nog werkte:

1. Open op de Mac **Systeeminstellingen**, dan **Privacy en beveiliging** en dan **Schermopname**.
2. Haal M³ met de minknop uit de lijst en voeg het met de plusknop weer toe.
3. Open M³ opnieuw.
