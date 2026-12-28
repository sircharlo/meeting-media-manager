# Eine Zusammenkunft durchführen {#run-a-meeting}

Was vor, während und nach einer Zusammenkunft zu tun ist, in der Reihenfolge, in der Sie es brauchen.

## Vor der Zusammenkunft {#before}

Öffnen Sie M³ so früh, dass Sie noch beheben können, was vielleicht fehlt, zum Beispiel eine halbe Stunde vorher. Es zeigt gleich den Tag der Zusammenkunft an.

1. **Prüfen Sie die Liste.** Jedes Element zeigt sein Bild und seine Wiedergabe-Schaltfläche. Wenn M³ meldet, dass etwas fehlt, [erfahren Sie hier, was zu tun ist](/fix-a-problem#media-missing).
2. **Sehen Sie auf den Bildschirm im Saal.** Dort sollte der Jahrestext stehen.
3. **Lassen Sie die Musik laufen.** Die Hintergrundmusik startet vor der Zusammenkunft von selbst und stoppt kurz vor Beginn. Ihre Schaltfläche unten im Fenster zeigt, wie viel Zeit noch bleibt.
4. **Gehen Sie die Checkliste durch.** M³ zeigt ein Panel mit allem, was vor der Zusammenkunft noch zu tun ist. Sie können [die Aufgaben ändern](/settings-guide#before-after-meeting-quick-actions), damit sie zu Ihrem Saal passen.

## Etwas zeigen {#show}

Klicken Sie bei einem Element auf die Wiedergabe-Schaltfläche. Es erscheint sofort auf dem Bildschirm im Saal.

<AppPicture name="main-window" />

- **Nach einem Video oder Lied** erscheint wieder der Jahrestext. Um es früher zu beenden, klicken Sie auf die Stopp-Schaltfläche.
- **Ein Bild** bleibt stehen, bis Sie es stoppen oder das nächste Element zeigen.
- **Um in ein Bild hineinzuzoomen**, verwenden Sie die Schaltflächen auf dem Vorschaubild oder halten Sie **Strg** gedrückt und drehen Sie das Mausrad. Ziehen Sie dann das Vorschaubild, um das Bild zu verschieben.

Um mit der Tastatur von Element zu Element zu wechseln, wiederzugeben, anzuhalten und zu stoppen, schalten Sie [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) ein und wählen Sie die Tasten. Sie funktionieren auch, wenn ein anderes Programm im Vordergrund ist.

## Die Medienanzeige ausblenden {#hide}

Um auf dem Bildschirm im Saal zu zeigen, was sich hinter M³ befindet, zum Beispiel das Zoom-Fenster, klicken Sie unten im Fenster auf die Schaltfläche mit dem Bildschirm und dann auf `app:hide-media-display`. Mit derselben Schaltfläche holen Sie den Jahrestext zurück.

Wenn jemand einen Programmpunkt per Zoom hat, [kann M³ noch mehr für Sie tun](/zoom-obs#remote-part).

## Die Website präsentieren {#website}

1. Klicken Sie links auf `app:titles.presentWebsite`.
2. Klicken Sie auf `app:open-website`. Die Website öffnet sich in einem eigenen Fenster, das nur Sie sehen.
3. Gehen Sie zu der Seite, die Sie brauchen.
4. Klicken Sie auf `app:start-mirroring`. Der Bildschirm im Saal zeigt jetzt dieses Fenster, mit einem großen Mauszeiger, dem man leicht folgen kann.
5. Wenn Sie fertig sind, klicken Sie auf `app:stop-mirroring`.

Nur die offizielle Website der Zeugen Jehovas kann präsentiert werden.

## Nach der Zusammenkunft {#after}

Starten Sie nach dem Schlussgebet wieder die Musik, entweder mit der Schaltfläche, die M³ dann zeigt, oder mit der Musik-Schaltfläche unten im Fenster. Eine zweite Checkliste hilft Ihnen, den Saal so zu verlassen, wie er sein sollte.

## Die Zusammenkunft aufnehmen {#record}

M³ nimmt nicht selbst auf, kann aber das Programm starten und stoppen, das die Aufnahme macht:

- **OBS Studio**: Schalten Sie [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls) ein.
- **Ein anderes Programm**: Schalten Sie [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration) ein und geben Sie dann die Tastenkürzel ein, mit denen die Aufnahme startet und stoppt.
