# Zoom und OBS Studio {#zoom-obs}

M³ kann die Medien denen, die per Zoom dabei sind, gleichzeitig mit dem Bildschirm im Saal zeigen. Wie das geht, hängt davon ab, was Ihr Saal verwendet.

## Was davon brauchen Sie? {#which}

- **Nur Zoom, unter Windows**: Verwenden Sie den [Zoom Meeting Manager](#zoom-manager). Er teilt Bild und Ton und kümmert sich vor, während und nach der Zusammenkunft um Zoom.
- **Nur Zoom, auf einem Mac**: Verwenden Sie den [Zoom Meeting Manager](#zoom-manager), um die Medien zu teilen und sich vor, während und nach der Zusammenkunft um Zoom zu kümmern, oder das [Tastenkürzel zum Teilen](#zoom-shortcut).
- **Nur Zoom, unter Linux**: Verwenden Sie das [Tastenkürzel zum Teilen](#zoom-shortcut).
- **OBS Studio überträgt das Video aus dem Saal an Zoom**: [Verbinden Sie M³ mit OBS Studio](#obs). M³ wechselt dann die Szenen für Sie, der Ton wird so aber nicht übertragen.
- **OBS Studio, aber die Videos ruckeln oder haben in Zoom keinen Ton**: Verwenden Sie beides. [OBS Studio zeigt die Bilder und Zoom teilt die Videos](#both).

Wenn niemand im Königreichssaal ist, brauchen Sie vielleicht nichts davon: siehe [Wenn alle über Zoom dabei sind](/everyone-on-zoom).

## Zoom Meeting Manager {#zoom-manager}

Unter Windows und macOS kann M³ die Schaltflächen von Zoom für Sie bedienen: das Meeting öffnen, Mikrofon und Kamera einschalten, zu Beginn der Zusammenkunft alle stummschalten, ihnen danach erlauben, die Stummschaltung aufzuheben, die Medien teilen und Sie auf erhobene Hände hinweisen. Die Fenster anordnen kann M³ nur unter Windows. Wenn Zoom auf einem Mac zum ersten Mal Ton teilt, fragt es möglicherweise nach dem Administratorpasswort des Macs, um sein Audiogerät zu installieren. Diese Funktion ist neu und noch in der Beta-Phase.

1. Öffnen Sie das Zoom-Meeting Ihrer Versammlung als Host.
2. Schalten Sie in den Einstellungen unter `app:integrations` die Option [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable) ein.
3. Folgen Sie dem Assistenten. Er probiert alles mit Ihnen aus und fragt dann, was M³ tun soll.

Vor jeder Zusammenkunft kann M³ prüfen, ob alles noch funktioniert. Wenn etwas nicht klappt, sagt M³, was es ist, und überlässt Zoom Ihnen. Solange M³ die Schaltflächen von Zoom bedient, berühren Sie bitte nicht die Maus: Es dauert nur ein paar Sekunden.

Nach einem Update von Zoom oder einer Änderung der Zoom-Sprache bittet M³ Sie möglicherweise, den Assistenten noch einmal durchzugehen.

## Mit einem Tastenkürzel teilen {#zoom-shortcut}

Auf jedem System kann M³ das Tastenkürzel von Zoom auslösen, um das Teilen zu starten und zu stoppen:

1. Suchen Sie in den Zoom-Einstellungen unter **Tastenkürzel** das Kürzel, das die Bildschirmfreigabe startet und stoppt. Schalten Sie dafür **Globales Tastenkürzel** ein.
2. Schalten Sie in den Einstellungen von M³ unter `app:integrations` die Option [`app:zoomEnable`](/settings-guide#enable-zoom) ein und geben Sie dasselbe Tastenkürzel ein.
3. Spielen Sie ein Video ab. Beim ersten Mal fragt Zoom, was geteilt werden soll: Wählen Sie den Bildschirm oder das Fenster mit den Medien und schalten Sie **Ton freigeben** ein.

Auf einem Mac muss auch macOS M³ erlauben, in anderen Programmen Tasten zu drücken. Wenn in Zoom nichts passiert, öffnen Sie die **Systemeinstellungen** und dann **Datenschutz & Sicherheit**:

- **macOS 27.3 und neuer**: Öffnen Sie **System & App Protection Override**, klicken Sie auf **+**, fügen Sie Meeting Media Manager hinzu, klicken Sie auf **Choose Apps** und wählen Sie Zoom.
- **macOS 27.0 bis 27.2**: Öffnen Sie **Device Control and Data Access** und schalten Sie Meeting Media Manager ein.
- **macOS 26 und älter**: Öffnen Sie **Bedienungshilfen** und schalten Sie Meeting Media Manager ein.

Beenden Sie dann M³ und öffnen Sie es wieder.

Lassen Sie während der Zusammenkunft M³ das Teilen beenden. Wenn Sie es selbst in Zoom beenden, weiß M³ das nicht, und beim nächsten Element passiert das Gegenteil von dem, was Sie erwarten.

## OBS Studio {#obs}

1. Öffnen Sie in OBS Studio **Werkzeuge** und dann **WebSocket-Servereinstellungen**. Schalten Sie den Server ein und kopieren Sie Port und Passwort. Sie müssen nichts installieren: Das ist seit Version 28 in OBS Studio enthalten.
2. Richten Sie in OBS Studio mindestens zwei Szenen ein: eine, die die Bühne zeigt, und eine, die das Medienfenster von M³ erfasst.
3. Schalten Sie in den Einstellungen von M³ unter `app:integrations` die Option [`app:obsEnable`](/settings-guide#enable-obs) ein. Geben Sie den Port und das Passwort ein.
4. Wählen Sie die Szenen aus. M³ wechselt zur Medienszene, wenn etwas abgespielt wird, und danach zurück zur Bühne.

Um ein Bild zuerst im Saal zu zeigen und in Zoom erst dann, wenn Sie es möchten, schalten Sie [`app:obsPostponeImages`](/settings-guide#obs-advanced-options) ein.

## Der Ton der Videos {#sound}

- **Wenn Zoom die Medien teilt**, wird auch der Ton geteilt, solange im Freigabefenster von Zoom **Ton freigeben** eingeschaltet ist.
- **Wenn OBS Studio die Medien zeigt**, bekommt Zoom ein Bild ohne Ton, wie von jeder Kamera. Der Ton muss über das Mikrofon von Zoom kommen: Meistens schickt ihn das Mischpult im Saal dorthin.

Wenn die Teilnehmer in Zoom Musik schlecht und abgehackt hören, behandelt Zoom sie als Störgeräusch. Wählen Sie in den Zoom-Einstellungen unter **Audio** die Option **Originalton für Musiker**. Zoom merkt sich diese Auswahl.

Wenn sie den Ton doppelt oder mit Echo hören, schalten Sie [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media) ein oder schalten Sie das Mikrofon des Saals in Zoom während der Videos stumm.

## Beides zusammen {#both}

Wenn M³ mit OBS Studio verbunden und das Teilen in Zoom eingerichtet ist, schalten Sie [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom) ein. OBS Studio zeigt dann die Bilder und Zoom teilt die Videos mit Ton.

## Wenn jemand per Zoom einen Programmpunkt hat {#remote-part}

Das Zoom-Fenster wartet auf dem Bildschirm im Saal hinter der Medienanzeige. Wenn Sie die Medienanzeige ausblenden, wird es sichtbar.

1. Vor der Zusammenkunft fragt M³, ob jemand per Zoom einen Programmpunkt hat. Antworten Sie mit Ja und wählen Sie die Programmpunkte aus.
2. M³ zeigt das Zoom-Fenster im Vollbild auf dem Bildschirm im Saal an.
3. Wenn der Programmpunkt beginnt, klicken Sie in der Medienliste neben seinem Titel auf `app:zoom-on-tv-show`. Beim öffentlichen Vortrag und beim Wachtturm-Studium befindet sich die Schaltfläche neben dem Titel des Abschnitts. Der Bildschirm im Saal zeigt Zoom, und eine orangefarbene Leiste unten im Fenster von M³ weist darauf hin.
4. Wenn er vorbei ist, klicken Sie neben dem Titel oder in der Leiste auf `app:show-media-display`.

Wenn Sie ein Bild oder Video des Programmpunkts wiedergeben, zeigt es der Bildschirm im Saal und danach wieder Zoom. Wenn Sie ein Lied oder Medien eines anderen Programmpunkts wiedergeben, ist der Programmpunkt per Zoom vorbei.

[Probieren Sie es in Ihrem Browser aus](/zoom-display-setup-demo), um zu sehen, wie es abläuft.

Sobald Zoom in M³ eingerichtet ist, hat jeder Programmpunkt diese Schaltfläche, auch ohne Medien. Sie können sie also auch für einen Programmpunkt verwenden, den Sie nicht ausgewählt haben. Wenn in Ihrer Versammlung niemand Programmpunkte per Zoom übernimmt, schalten Sie `app:zoomDisplaySetupHelp` aus: Die Schaltflächen erscheinen dann nur an Tagen, für die Sie Programmpunkte ausgewählt haben. Um die Programmpunkte für einen beliebigen Tag auszuwählen, wählen Sie `app:extra-media` und dann `app:zoom-parts`.

Wenn sich in letzter Minute herausstellt, dass ein Redner per Zoom dabei ist, und das Zoom-Fenster noch nicht auf dem Bildschirm im Saal ist, wählen Sie `app:extra-media` und dann `app:zoom-display-setup-run-again`.

Das funktioniert am besten mit zwei Zoom-Fenstern. Stellen Sie dazu in den Zoom-Einstellungen **Meeting window view** auf **Dual window**.

## Erhobene Hände {#raised-hands}

Mit dem Zoom Meeting Manager kann M³ Ihnen sagen, wer die Hand hebt. Mit einem Klick heben Sie die Stummschaltung auf, und danach können Sie die Person wieder stummschalten und ihre Hand senken. Schalten Sie [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert) ein. Die Namen können auch auf dem [Timer und dem Tablet](/timer) auf der Bühne erscheinen.

M³ liest die erhobenen Hände aus der Teilnehmerliste von Zoom. Lassen Sie deshalb das Zoom-Fenster und diese Liste geöffnet. Das Fenster kann hinter M³ bleiben. Wenn Sie Zoom minimieren oder die Liste schließen, lässt M³ das so und weist Sie darauf hin, dass es erhobene Hände nicht sehen kann.
