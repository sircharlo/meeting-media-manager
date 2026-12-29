# Medien hinzufügen und vorbereiten {#add-media}

M³ findet die Medien der regelmäßigen Zusammenkünfte von selbst. Hier erfahren Sie, wie Sie alles Übrige hinzufügen und vorbereiten, bevor es jemand sieht.

## Etwas hinzufügen {#add}

Wählen Sie oben im Fenster den Tag und klicken Sie dann auf `app:extra-media`:

- `app:song`: aus dem Liederbuch.
- `app:video`: von der offiziellen Website.
- `app:publication-media`: die Bilder und Videos einer Zeitschrift, einer Broschüre oder eines Buches.
- `app:study-bible`: die Bilder, Videos und Karten zu einem Bibelkapitel.
- `app:audio-bible`: vorgelesene Bibelverse.
- `app:pt-media`: die Medien eines öffentlichen Vortrags. [Siehe unten](#public-talk).

Sie können auch Dateien von Ihrem Computer auf die Liste ziehen: Bilder, Videos, Audiodateien, PDF-Dateien, JWPUB-Dateien und Playlists aus JW Library.

## Der öffentliche Vortrag {#public-talk}

M³ kann nicht wissen, welcher Vortrag gehalten wird. Diese Medien fügen Sie deshalb selbst hinzu:

1. Besorgen Sie sich die Dispositionsnummer des Redners und die Datei S-34 oder S-34mp der Versammlung.
2. Wählen Sie den Tag der Zusammenkunft am Wochenende, dann `app:extra-media` und dann `app:pt-media`.
3. Wählen Sie beim ersten Mal die Datei aus. M³ behält sie für die nächsten Vorträge.
4. Klicken Sie auf den Vortrag, um seine Medien hinzuzufügen.

Wenn der Redner eigene Bilder oder Videos mitbringt, ziehen Sie die Dateien auf die Liste.

## Ein geteilter Ordner {#shared-folder}

Mit einem Ordner in Dropbox, OneDrive, iCloud Drive oder Google Drive können Sie die Medien zu Hause vorbereiten oder sich Medien von anderen schicken lassen:

1. Schalten Sie in den Einstellungen unter `app:integrations` die Option [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) ein und wählen Sie einen Ordner. Am besten nehmen Sie einen neuen, der nur dafür da ist.
2. M³ legt darin für jede kommende Zusammenkunft einen Ordner an, der nach dem Datum benannt ist, zum Beispiel `2026-03-25 Mittwoch`.
3. Legen Sie Dateien in den Ordner einer Zusammenkunft, von jedem beliebigen Computer aus. Sie werden dieser Zusammenkunft von selbst hinzugefügt.

Wenn sich das Datum einer Zusammenkunft ändert, verschiebt M³ ihren Ordner auf das neue Datum, mitsamt den Dateien darin.

Stellen Sie ein, dass der Ordner immer auf dem Computer im Saal bleibt ("offline verfügbar"), damit die Dateien auch ohne Internet da sind.

Wenn eine Woche vorbei ist, löscht M³ die Ordner dieser Woche **für alle, die sie teilen**. Um sie zu behalten, schalten Sie [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders) aus.

## Die Liste ordnen {#order}

- **Ein Element verschieben**: Ziehen Sie es oder wählen Sie `app:more-options` und dann `app:move-to-section`.
- **Die ursprüngliche Reihenfolge wiederherstellen**: Klicken Sie oben im Fenster auf `app:reset-sort-order`.
- **Ein Element ausblenden, das Sie nicht brauchen**: Wählen Sie in seinem Menü `app:hide-from-list`. Um es zurückzuholen, wählen Sie `app:extra-media` und dann `app:show-hidden-media`.
- **Etwas entfernen, das Sie hinzugefügt haben**: Wählen Sie in seinem Menü `app:delete-media`.
- **Sich merken, wann etwas gezeigt wird**: Wenn [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) eingeschaltet ist, können Sie eine Notiz schreiben, die nur Sie sehen, zum Beispiel die letzten Worte des Redners vor dem Video.
- **Einen Fehler rückgängig machen**: Wenn [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) eingeschaltet ist, drücken Sie **Strg+Z**.

<AppPicture name="item-menu" />

An einem Tag ohne Zusammenkunft können Sie die Liste mit `app:edit-sections` nach Belieben unterteilen, zum Beispiel für ein Sonderprogramm.

## Nur einen Teil eines Videos abspielen {#trim}

1. Wählen Sie im Menü des Elements `app:media-prepare` oder klicken Sie auf die Dauer auf seinem Vorschaubild.
2. Gehen Sie zu der Stelle, an der es beginnen soll, und klicken Sie auf `app:media-prepare-start-here`.
3. Gehen Sie zu der Stelle, an der es enden soll, und klicken Sie auf `app:media-prepare-end-here`.

Niemand sonst sieht oder hört, was Sie dort tun. Mit den Pfeiltasten bewegen Sie sich Bild für Bild, mit **Umschalt** um jeweils eine Sekunde. Sie können auch eine genaue Zeit eingeben, zum Beispiel `1:05.5`.

Um wieder das ganze Video abzuspielen, klicken Sie in derselben Ansicht auf `app:reset`.

## Im Voraus in ein Bild hineinzoomen {#zoom-in}

Wählen Sie im Menü des Bildes `app:media-prepare`. Zoomen Sie mit dem Mausrad und ziehen Sie das Bild dann auf das Wesentliche. Genau so erscheint es dann auf dem Bildschirm im Saal.

<AppPicture name="prepare" />

## Die Medien in einem Ordner speichern {#export}

Um eine Kopie der Medien jeder Zusammenkunft zu haben, zum Beispiel auf einem USB-Stick, schalten Sie [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export) ein. M³ hält den Ordner aktuell, mit einem Unterordner für jeden Tag.

M³ kann dort auch die Bilder in Videos umwandeln, damit Sie [alles in Zoom abspielen](/everyone-on-zoom) können, wenn die ganze Zusammenkunft über Zoom stattfindet.
