# M³ in Ihrem Saal einrichten {#set-up}

Das dauert etwa zehn Minuten. Halten Sie den Namen Ihrer Versammlung bereit und schließen Sie zuerst den Fernseher oder Projektor an.

## M³ installieren {#install}

[Laden Sie M³ herunter](/download), und zwar auf dem Computer, der die Medien zeigt, und öffnen Sie es dann. Wenn mehrere Personen diesen Computer mit eigenen Benutzerkonten verwenden, installieren Sie M³ für alle Benutzer.

## Die Fragen von M³ beantworten {#first-questions}

Beim ersten Öffnen stellt M³ einige Fragen. Alle Antworten können Sie später in den [Einstellungen](/settings-guide) ändern.

1. **Sprache von M³**: die Sprache der Schaltflächen und Menüs. Sie kann sich von der Sprache der Medien unterscheiden.
2. **Profiltyp**: Wählen Sie `app:regular` für eine Versammlung. `app:other` ist für einen Kongress oder eine Schule gedacht. Dort fügen Sie alle Medien selbst hinzu.
3. **Ihre Versammlung**: Klicken Sie auf `app:congregation-lookup` und geben Sie Name und Ort ein. M³ trägt dann die Sprache sowie die Tage und Uhrzeiten der Zusammenkünfte ein. Wird Ihre Versammlung nicht gefunden, geben Sie diese Angaben selbst ein.
4. **Mediensprache**: die Sprache der Videos, Lieder und Bilder.
5. **Tage und Uhrzeiten der Zusammenkünfte**: Prüfen Sie diese, denn M³ richtet die Medien, die Musik und den Countdown danach aus.
6. **Liederbuch-Videos**: Wenn Sie alle im Voraus herunterladen, sind die Medien jede Woche schneller bereit. Das braucht einige Gigabyte mehr auf der Festplatte.
7. **Geteilter Ordner**: Antworten Sie mit Ja, wenn Ihre Versammlung Dateien für die Zusammenkünfte in Dropbox, OneDrive, iCloud Drive oder Google Drive aufbewahrt. [So funktioniert es](/add-media#shared-folder).
8. **Zoom und OBS Studio**: Antworten Sie mit Ja bei dem, was Ihr Saal verwendet, oder richten Sie es später ein. [Was davon brauchen Sie?](/zoom-obs)

M³ lädt dann die Medien der nächsten Zusammenkünfte herunter.

## Die Medien auf den Bildschirm im Saal bringen {#tv}

1. Stellen Sie in den Anzeigeeinstellungen des Computers ein, dass der Fernseher oder Projektor den Desktop **erweitert** und nicht dupliziert.
2. Klicken Sie in M³ unten im Fenster auf die Schaltfläche mit dem Bildschirm.
3. Wählen Sie unter `app:window-type` die Option `app:full-screen`. Bei mehr als zwei Bildschirmen wählen Sie auch den Bildschirm für die Medien aus.

<AppPicture name="media-display" />

Auf dem Bildschirm im Saal erscheint jetzt der Jahrestext. Ihn sehen alle, wenn gerade nichts anderes gezeigt wird.

Wenn es diese Schaltfläche nicht gibt, schalten Sie [`app:enableMediaDisplayButton`](/settings-guide#media-display-button) ein.

## Termine eintragen, die M³ nicht kennen kann {#dates}

In den Einstellungen unter `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): In dieser Woche verschiebt M³ die Zusammenkunft unter der Woche auf Dienstag und lässt das Versammlungsbibelstudium und die Schlusslieder weg.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ bereitet das Bild vor, das während des Gedächtnismahls gezeigt wird.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): neue Tage oder Uhrzeiten der Zusammenkünfte, ab diesem Datum. Gilt die Änderung nur für eine Woche, schalten Sie auch `app:meetingScheduleChangeOnce` ein.

## Vor der Zusammenkunft ausprobieren {#try-it}

1. Öffnen Sie den Tag der nächsten Zusammenkunft. Die Medien sollten da sein, ohne Warnungen.
2. Spielen Sie ein Video ab und prüfen Sie das Bild auf dem Bildschirm im Saal und den Ton im Saal.
3. Zeigen Sie ein Bild und stoppen Sie es dann. Der Jahrestext sollte wieder erscheinen.
4. Wenn Sie Zoom verwenden, fragen Sie jemanden zu Hause, ob er das Video sieht und hört.

## Mehrere Versammlungen oder Computer {#more}

- **Mehrere Versammlungen oder Gruppen**: Klicken Sie unten links auf `app:titles.profileSelection`. Jede hat ihr eigenes Profil mit eigenen Zusammenkünften und Einstellungen.
- **Ein weiterer Computer**: Wählen Sie in den Einstellungen unter `app:advanced` die Option `app:export-profile-settings`. Wählen Sie auf dem anderen Computer gleich bei der ersten Frage `app:import-profile-settings`.
- **Einstellungen, die niemand ändern soll**: unter `app:advanced` die Option [`app:settings-pin-title`](/settings-guide#settings-pin).

## Auf einem Mac {#mac}

Um die Website zu präsentieren, braucht M³ die Berechtigung, den Bildschirm aufzunehmen. Wenn der Bildschirm im Saal dabei schwarz bleibt, obwohl es vor einem Update funktioniert hat:

1. Öffnen Sie auf dem Mac die **Systemeinstellungen**, dann **Datenschutz & Sicherheit** und dann **Bildschirmaufnahme**.
2. Entfernen Sie M³ mit der Minus-Schaltfläche aus der Liste und fügen Sie es dann mit der Plus-Schaltfläche wieder hinzu.
3. Öffnen Sie M³ erneut.
