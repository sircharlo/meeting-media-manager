# Timer und Tablet {#timer}

M³ kann die Zeit für jeden Programmpunkt messen und sie auf einem Bildschirm, den der Redner sieht, oder auf einem Tablet am Rednerpult anzeigen. Der Timer ist in der Beta-Phase: Verwenden Sie ihn nur, wenn die Ältesten zugestimmt haben.

## Den Timer einschalten {#turn-on}

1. Schalten Sie in den Einstellungen unter `app:meetingTimer` die Option [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer) ein.
2. Klicken Sie unten im Fenster auf die Timer-Schaltfläche. Dort sind die Programmpunkte der heutigen Zusammenkunft aufgelistet.
3. Blenden Sie das Timer-Fenster ein. Wählen Sie `app:full-screen` und den Bildschirm, den der Redner sieht, oder `app:windowed`, um es selbst zu platzieren.

## Die Zeit einer Zusammenkunft messen {#time}

- **Für die Zusammenkunft unter der Woche** übernimmt M³ die Programmpunkte aus dem Arbeitsheft der Woche, mit Titeln und Dauer. Kann M³ sie nicht lesen, fragt es, wie viele Programmpunkte jeder Abschnitt hat, und verteilt die Minuten darauf.
- **Um die Dauer eines Programmpunkts zu ändern**, verwenden Sie die Schaltflächen **+** und **−**. Eine Warnung zeigt Ihnen, wenn die Zeiten der Programmpunkte eines Abschnitts nicht aufgehen.
- **Starten Sie einen Programmpunkt**, wenn er beginnt. Zum nächsten kommen Sie mit einem Klick.
- **Um die Programmpunkte immer zu sehen**, schalten Sie [`app:timerDockedPanel`](/settings-guide#timer-docked-panel) ein. Sie bleiben dann rechts im Fenster sichtbar und ersetzen die Timer-Schaltfläche. Ziehen Sie am Rand des Bereichs, um seine Breite zu ändern.
- **Für ein Sonderprogramm** wählen Sie `app:add-custom-part`.

M³ speichert die Zeiten jedes Tages. Sie können sie an derselben Stelle als PDF-Bericht speichern.

In [allen Einstellungen des Timers](/settings-guide#meeting-timer) finden Sie auch die Farben, die Uhr, den Countdown bis zur Zusammenkunft und eine eigene Zeit für den Rat.

## Den Vorsitzenden aufmerksam machen {#hand}

Die Hand-Schaltfläche des Timers zeigt eine große Hand auf dem Bildschirm des Redners. M³ kann sie auch von selbst zeigen, wenn [jemand in Zoom die Hand hebt](/zoom-obs#raised-hands).

## Ein Tablet oder Smartphone verwenden {#tablet}

Ein Tablet am Rednerpult kann den Timer, den Countdown bis zur Zusammenkunft, die erhobenen Hände sowie die Bilder und Videos zeigen. Es kann in M³ nichts verändern.

1. Verbinden Sie das Tablet mit demselben Netzwerk wie den Computer.
2. Schalten Sie in den Einstellungen unter `app:remoteView` die Option [`app:remoteViewEnable`](/settings-guide#remote-view-enable) ein.
3. Klicken Sie unten im Fenster auf die Schaltfläche für die Fernanzeige und dann auf `app:remote-view-pair-open`.
4. Scannen Sie den Code mit der Kamera des Tablets oder öffnen Sie die Adresse in dessen Browser und geben Sie den Code ein.

M³ merkt sich das Tablet: Beim nächsten Mal öffnen Sie einfach dieselbe Seite.

Wenn sich die Seite nicht öffnet, blockiert sie vielleicht die Firewall des Computers. M³ weist Sie im selben Fenster darauf hin und kann sie unter Windows für Sie freigeben.
