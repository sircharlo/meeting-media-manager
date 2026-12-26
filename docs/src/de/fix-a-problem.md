# Ein Problem beheben {#fix-a-problem}

Suchen Sie unten, was Sie gerade sehen. Während einer Zusammenkunft beginnen Sie jeweils mit dem ersten Schritt: Er geht am schnellsten.

## Es fehlen Medien {#media-missing}

1. Klicken Sie unten im Fenster auf die Schaltfläche mit der Wolke und dann auf `app:refresh-all-meeting-media`.
2. Wenn Sie die Datei haben, ziehen Sie sie auf die Liste oder wählen Sie im Menü des Elements `app:locate-missing-media`.
3. Prüfen Sie die Internetverbindung des Computers.
4. Prüfen Sie in den Einstellungen [`app:lang`](/settings-guide#meeting-language) und die Tage Ihrer Zusammenkünfte. Wenn Medien in Ihrer Sprache oft nicht verfügbar sind, wählen Sie eine [`app:langFallback`](/settings-guide#fallback-language).

Medien für spätere Wochen sind vielleicht noch nicht veröffentlicht. M³ sucht bei jedem Öffnen erneut danach.

**Wenn ein erwartetes Element nicht in der Liste steht**, ist es vielleicht ausgeblendet: Wählen Sie `app:extra-media` und dann `app:show-hidden-media`. Während des Besuchs des Kreisaufsehers werden einige Elemente absichtlich weggelassen. Die Medien für den öffentlichen Vortrag [fügen Sie selbst hinzu](/add-media#public-talk).

## Auf dem Bildschirm im Saal ist nichts oder das Falsche zu sehen {#tv}

1. Klicken Sie unten im Fenster auf die Schaltfläche mit dem Bildschirm. Wenn dort `app:show-media-display` steht, klicken Sie darauf.
2. **Die Medien erscheinen auf dem falschen Bildschirm**: Wählen Sie an derselben Stelle den anderen aus.
3. **Sie können keinen Bildschirm auswählen**: Der Computer erkennt nur einen. Prüfen Sie das Kabel und ob der Fernseher oder Projektor eingeschaltet ist, und stellen Sie den Computer dann so ein, dass er den Desktop **erweitert**. Drücken Sie unter Windows **Windows+P**.
4. **Der Bildschirm im Saal zeigt den Desktop des Computers**: Die Medienanzeige ist ausgeblendet oder läuft in einem Fenster. Wählen Sie `app:full-screen`.
5. **Der Bildschirm im Saal ist schwarz oder flackert**: Wählen Sie unter [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration) einen anderen Modus und starten Sie M³ dann neu.
6. **Er ist nur schwarz, wenn Sie auf einem Mac die Website präsentieren**: [Erteilen Sie M³ die Berechtigung erneut](/set-up#mac).

## Kein Ton im Saal {#hall-sound}

1. Prüfen Sie die Lautstärke am Computer und am Mischpult.
2. Wählen Sie in den Toneinstellungen des Computers den Ausgang, der zum Mischpult führt. Er ändert sich oft, wenn ein Fernseher angeschlossen wird.
3. Starten Sie M³ neu, nachdem Sie den Ausgang geändert haben.

## Die Teilnehmer in Zoom sehen die Medien nicht {#zoom-picture}

- **Mit dem Zoom Meeting Manager**: Klicken Sie unten im Fenster auf seine Schaltfläche und dann auf `app:zoom-check-test-again`. M³ sagt Ihnen, was nicht stimmt.
- **Mit dem Tastenkürzel zum Teilen**: Beenden Sie das Teilen in Zoom, stoppen Sie das Medium in M³ und spielen Sie es dann erneut ab. Das Tastenkürzel muss in beiden Programmen gleich sein und in Zoom muss **Globales Tastenkürzel** eingeschaltet sein.
- **Mit OBS Studio**: Prüfen Sie, ob in Zoom als Kamera **OBS Virtual Camera** ausgewählt ist und ob sie in OBS Studio gestartet wurde.

## Die Teilnehmer in Zoom hören die Medien nicht {#zoom-sound}

1. Wenn Zoom die Medien teilt, beenden Sie das Teilen, starten Sie es erneut und schalten Sie **Ton freigeben** ein.
2. Wenn OBS Studio die Medien zeigt, muss der Ton über das Mikrofon von Zoom kommen. [Hier erfahren Sie, warum und was zu tun ist](/zoom-obs#sound).
3. Wenn der Ton schlecht oder abgehackt ankommt, wählen Sie in den Zoom-Einstellungen unter **Audio** die Option **Originalton für Musiker**.

## M³ kann sich nicht mit OBS Studio verbinden {#obs}

1. Öffnen Sie OBS Studio. Wenn sich M³ nicht innerhalb weniger Sekunden verbindet, klicken Sie unten im Fenster von M³ auf die Schaltfläche für OBS Studio: M³ versucht es dann erneut.
2. Öffnen Sie in OBS Studio **Werkzeuge** und dann **WebSocket-Servereinstellungen**. Der Server muss eingeschaltet sein.
3. Vergleichen Sie Port und Passwort mit den Angaben [in den Einstellungen von M³](/settings-guide#settings-guide-obs-integration).
4. Wenn die Szenen nicht wechseln, wählen Sie sie in den Einstellungen von M³ erneut aus. Vielleicht wurden sie umbenannt oder gelöscht.

## Ein Video oder eine Audiodatei wird nicht abgespielt {#wont-play}

Manche Dateien von Smartphones haben ein Format, das nicht jeder Computer abspielen kann. Wählen Sie im Menü des Elements `app:convert-media-to-play`.

Wenn die Datei in einem Cloud-Ordner liegt, ist sie vielleicht noch nicht auf dem Computer. Machen Sie sie in OneDrive, Dropbox, iCloud Drive oder Google Drive offline verfügbar.

## M³ lässt sich nach einem Update nicht öffnen {#update}

Das Update wurde wahrscheinlich mittendrin abgebrochen, zum Beispiel weil der Computer ausgeschaltet wurde. Ihre Einstellungen sind noch da.

1. [Laden Sie M³ erneut herunter](/download).
2. Führen Sie das Installationsprogramm aus. M³ wird dadurch repariert und behält Ihre Einstellungen.

**Deinstallieren Sie M³ nicht zuerst**: Dabei werden die Einstellungen gelöscht.

Wenn der Computer nicht ins Internet kommt, ist das Installationsprogramm meistens noch darauf vorhanden. Drücken Sie unter Windows **Windows+R**, geben Sie `%LOCALAPPDATA%\meeting-media-manager-updater\pending` ein und starten Sie dann das Installationsprogramm in dem Ordner, der sich öffnet.

## Ein Antivirenprogramm blockiert M³ {#antivirus}

Manchmal entfernt ein Antivirenprogramm Dateien, die M³ zur Steuerung von Zoom braucht, oder es verhindert das Update. Lassen Sie M³ im Antivirenprogramm zu und installieren Sie es dann erneut über die vorhandene Version.

## M³ ist langsam {#slow}

1. Schließen Sie Programme, die Sie nicht brauchen, vor allem den Browser.
2. Lassen Sie die Downloads vor der Zusammenkunft fertig werden: Öffnen Sie M³ früher.
3. Wählen Sie unter [`app:maxRes`](/settings-guide#maximum-resolution) einen niedrigeren Wert.
4. Prüfen Sie, ob die Festplatte voll ist. In den Einstellungen schafft `app:remove-unused-cache` etwas Platz.
5. Schalten Sie [`app:enableMediaPreview`](/settings-guide#enable-media-preview) aus.

## You forgot the PIN of the settings {#pin}

Only someone who's allowed to change M³'s settings should do this.

1. Enter a wrong PIN three times, then choose `app:settings-pin-forgot`. M³ shows a folder of this computer. Leave that window open.
2. Go to that folder and open the file `M3 settings PIN reset code.txt`.
3. Type its code in M³.

M³ removes the PIN and deletes the file. You can set a new PIN under `app:advanced`.

## Something else {#report}

1. Click the M³ logo at the top left, then `app:debug-package`. It tells the developers what M³ was doing, without anything that identifies you or your congregation. You can look at it before you send it. M³ then gives you a short code.
2. Click `app:debug-package-report-on-github`. Describe what happened and what you expected.

You can also [read what others have asked](https://github.com/sircharlo/meeting-media-manager/discussions).
