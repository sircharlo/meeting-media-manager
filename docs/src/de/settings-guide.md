# Einstellungs-Handbuch {#settings-guide}

Dieses umfassende Handbuch erklärt alle in M³ verfügbaren Einstellungen, organisiert nach Kategorien. Das Verständnis dieser Einstellungen hilft Ihnen, M³ so zu konfigurieren, dass es perfekt für die Bedürfnisse Ihrer Versammlung funktioniert.

Die meisten Einstellungen gehören zu dem Profil, das Sie gerade verwenden. Die wenigen Einstellungen, die in den Einstellungen von M³ mit **Alle Profile** gekennzeichnet sind, gelten für alle Profile: Wenn Sie eine davon ändern, ändert sie sich für alle Profile.

## Allgemein {#application-configuration}

### Anzeigesprache {#display-language}

<!-- **Setting**: `localAppLang` -->

Wählen Sie die Sprache für die M³-Oberfläche. Dies ist unabhängig von der für Medien-Downloads verwendeten Sprache.

**Optionen**: Alle verfügbaren Oberflächensprachen (Englisch, Spanisch, Französisch usw.)

**Standard**: Englisch

### Dunkelmodus {#dark-mode}

<!-- **Setting**: `darkMode` -->

Steuern Sie das Erscheinungsbild von M³.

**Optionen**:

- Automatisch basierend auf Systemeinstellungen wechseln
- Immer Dunkelmodus verwenden
- Immer Hellmodus verwenden

**Standard**: Auto

### Erster Tag der Woche {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Legen Sie fest, welcher Tag in den Datumsfeldern der Einstellungen, etwa beim Datum des Besuchs des Kreisaufsehers, als erster Tag der Woche gelten soll. Der Kalender oben im Fenster zeigt die Wochen immer von Montag bis Sonntag an, so wie die Wochen der Zusammenkünfte.

**Optionen**: Sonntag bis Samstag

**Standard**: Montag

### Datumsformat {#date-format}

<!-- **Setting**: `localDateFormat` -->

Format, das zum Anzeigen von Daten in der App verwendet wird.

**Beispiel**: T MMMM JJJJ

**Standard**: T MMMM JJJJ

### Automatischer Start bei Anmeldung {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Starten Sie M³ automatisch, wenn der Computer hochfährt.

**Standard**: `false`

## Zusammenkünfte {#congregation-meetings}

### Versammlungsname {#congregation-name}

<!-- **Setting**: `congregationName` -->

Der Name Ihrer Versammlung. Dieser wird zu Organisations- und Anzeigezwecken verwendet.

**Standard**: Leer (muss während der Einrichtung festgelegt werden)

### Mediensprache {#meeting-language}

<!-- **Setting**: `lang` -->

Die primäre Sprache für Medien-Downloads. Dies sollte der Sprache entsprechen, die in den Zusammenkünften Ihrer Versammlung verwendet wird.

**Optionen**: Alle verfügbaren Sprachen von der offiziellen Website der Zeugen Jehovas

**Standard**: Englisch

### Sekundäre Mediensprache {#fallback-language}

<!-- **Setting**: `langFallback` -->

Eine sekundäre Sprache, die verwendet wird, wenn Medien in der primären Sprache nicht verfügbar sind.

**Optionen**: Alle verfügbaren Sprachen von der offiziellen Website der Zeugen Jehovas

**Standard**: Keine

### Regionale Sprachvariante {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Einige Videos gibt es auch in einer regionalen Variante der Mediensprache, zum Beispiel kanadisches Französisch für Französisch. Diese Einstellung wählt diese Variante und wird nur angezeigt, wenn die Mediensprache eine hat.

Wenn ein Video in der Variante verfügbar ist, verwendet M³ diese Version, wenn sie genauso lang ist wie die übliche: Dann ist es derselbe Film mit eigener Tonspur. Wenn die beiden nicht gleich lang sind, ist die Version der Variante möglicherweise eine ältere oder neuere Ausgabe des Videos, daher behält M³ die übliche Version und markiert das Video in der Medienliste mit einer orangefarbenen Schaltfläche. Klicken Sie darauf, um beide Versionen nebeneinander zu vergleichen, mit Bildern aus beiden zur selben Zeit, und die zu verwendende Version zu wählen. M³ merkt sich diese Wahl für das Video.

Wenn die lokale Version derselbe Film ist (oder manuell gewählt wurde), sucht M³ zuerst nach ihr, dann in der Mediensprache, dann in der sekundären Mediensprache. Andernfalls sucht M³ zuerst in der Mediensprache, dann in der Variante, dann in der sekundären Mediensprache.

**Optionen**: Automatisch, eine der Varianten der Mediensprache, oder Keine. Automatisch wählt die Variante der Region des Computers anhand seiner Zeitzone und seiner regionalen Einstellungen. Der Standort des Computers wird nicht abgefragt und nicht weitergegeben.

**Standard**: Automatisch für neue Profile, Keine für Profile, die vor dieser Einstellung erstellt wurden

### Tag der Zusammenkunft unter der Woche {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Der Wochentag, an dem Ihre Zusammenkunft unter der Woche stattfindet.

**Optionen**: Sonntag bis Samstag

**Standard**: Keine (muss während der Einrichtung festgelegt werden)

### Zeit der Zusammenkunft unter der Woche {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

Die Startzeit Ihrer Zusammenkunft unter der Woche.

**Format**: HH:MM (24-Stunden-Format)

**Standard**: Keine (muss während der Einrichtung festgelegt werden)

### Tag der Zusammenkunft am Wochenende {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Der Wochentag, an dem Ihre Zusammenkunft am Wochenende stattfindet.

**Optionen**: Sonntag bis Samstag

**Standard**: Keine (muss während der Einrichtung festgelegt werden)

### Zeit der Zusammenkunft am Wochenende {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

Die Startzeit Ihrer Zusammenkunft am Wochenende.

**Format**: HH:MM (24-Stunden-Format)

**Standard**: Keine (muss während der Einrichtung festgelegt werden)

### Woche des Kreisaufsehers {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

Die Woche des nächsten Besuchs des Kreisaufsehers.

**Format**: MM/TT/JJJJ

**Standard**: Keine

### Datum des Gedächtnismahls {#memorial-date}

<!-- **Setting**: `memorialDate` -->

Das Datum des nächsten Gedächtnismahls.

**Format**: MM/TT/JJJJ

**Standard**: Wird periodisch automatisch abgerufen

### Änderungen im Zusammenkunftsplan {#meeting-schedule-changes}

Diese Einstellungen ermöglichen es Ihnen, vorübergehende Änderungen an Ihrem Zusammenkunftsplan zu konfigurieren:

- **Änderungsdatum**: Wann die Änderung in Kraft tritt
- **Einmalige Änderung**: Ob dies eine dauerhafte oder vorübergehende Änderung ist
- **Neuer Tag (unter der Woche)**: Neuer Tag für die Zusammenkunft unter der Woche
- **Neue Zeit (unter der Woche)**: Neue Zeit für die Zusammenkunft unter der Woche
- **Neuer Tag (Wochenende)**: Neuer Tag für die Zusammenkunft am Wochenende
- **Neue Zeit (Wochenende)**: Neue Zeit für die Zusammenkunft am Wochenende

### Automatische Aktualisierung des Zusammenkunftsprogramms {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Wenn aktiviert, prüft M³ regelmäßig auf der offiziellen Website der Zeugen Jehovas, ob sich Tag oder Uhrzeit der Zusammenkünfte geändert haben, und aktualisiert das aktuelle Profil automatisch.

Das funktioniert nur bei Profilen, die über die Versammlungssuche hinzugefügt wurden und deren Versammlungsname nicht manuell geändert wurde. Wenn die Synchronisierung deaktiviert wurde, weil sich der Versammlungsname geändert hat, verwenden Sie **Programmsynchronisierung aktivieren**, um das Profil erneut zu verknüpfen.

#### Programmsynchronisierung aktivieren {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Verknüpft das aktuelle Profil wieder mit der Versammlungssuche, damit Tag und Uhrzeit der Zusammenkünfte wieder automatisch aktualisiert werden können. Wird nur angezeigt, wenn der Versammlungsname manuell geändert wurde, da genau dadurch die Verknüpfung überhaupt erst aufgehoben wird.

#### Zusammenkunftsprogramm aktualisieren {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Synchronisieren Sie das aktuelle und zukünftige Zusammenkunftsprogramm manuell mit den Informationen der offiziellen Website.

### Hilfe beim Einrichten von Zoom für zugeschaltete Teilnehmer {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Wer einen Programmpunkt per Zoom übernimmt, ist auf dem Bildschirm im Saal im Zoom-Fenster zu sehen, das normalerweise hinter der Medienanzeige verborgen ist: Blenden Sie die Medienanzeige aus, um es zu zeigen. Vor jeder Zusammenkunft fragt M³, ob an diesem Tag jemand per Zoom einen Programmpunkt übernimmt (vor der Zusammenkunft am Wochenende, ob der Redner per Zoom zugeschaltet ist). Wenn ja, hilft M³ Ihnen, das Zoom-Fenster auf dem Bildschirm im Saal vorzubereiten: M³ blendet die Medienanzeige kurz aus, damit Sie prüfen können, ob das Zoom-Fenster dort angezeigt wird und den ganzen Bildschirm ausfüllt, erklärt, wie Sie es andernfalls auf Vollbild schalten (Doppelklick in die Mitte des Zoom-Fensters), blendet die Medienanzeige wieder über dem Zoom-Fenster ein, zeigt Ihnen die Schaltflächen, mit denen Sie sie aus- und einblenden, wenn das Zoom-Fenster gezeigt werden soll, und meldet schließlich, wenn alles bereit ist.

Ist in Zoom **Meeting window view** auf **Dual window** gestellt, zeigt Zoom die Teilnehmer in einem zweiten Fenster an, das auf dem Bildschirm im Saal bleiben kann. Ist der [Zoom Meeting Manager](#zoom-meeting-manager) aktiviert, verschiebt M³ dieses Fenster außerdem für Sie auf den Bildschirm im Saal und schaltet es auf Vollbild.

M³ fragt einmal pro Zusammenkunft, ab etwas mehr als einer Stunde vor ihrem Beginn bis zum Beginn, und nur, solange die Medienanzeige einen eigenen Bildschirm ausfüllt. Um die Frage auszuschalten, wählen Sie **Nicht mehr fragen** und dann **Ausschalten**.

Nach **Ja** fragt M³ außerdem, welche Programmpunkte per Zoom übernommen werden, und fügt der Medienliste für jeden davon einen Schritt **Medienanzeige ausblenden** und einen Schritt **Medienanzeige einblenden** hinzu: siehe [Schritte für Programmpunkte per Zoom](/user-guide#zoom-part-steps). Sie können auch [die Zoom-Einrichtung in Ihrem Browser ausprobieren](/zoom-display-setup-demo).

**Standard**: `true`

## Medien & Wiedergabe {#media-retrieval-and-playback}

### Getaktete Verbindung {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Aktivieren Sie dies, wenn Sie eine begrenzte Datenverbindung haben, um die Bandbreitennutzung zu reduzieren.

**Standard**: `false`

### Medienanzeige {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Aktivieren Sie die Medienanzeigefunktionalität. Dies ist erforderlich, um Medien auf einem zweiten Monitor zu präsentieren.

**Standard**: `false`

#### Medienvorschau aktivieren {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Zeigt eine Live-Vorschau des Medienfensters an, während ein Bild oder Video angezeigt wird.

**Standard**: `true`

#### Wiedergabe pausiert beginnen {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Starten Sie Videos in einem pausierten Zustand, wenn die Wiedergabe beginnt.

**Standard**: `false`

### Hintergrundmusik {#settings-guide-background-music}

#### Musik aktivieren {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Aktivieren Sie die Hintergrundmusikfunktionalität.

**Standard**: `true`

#### Musik automatisch starten {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Starten Sie die Hintergrundmusik automatisch, wenn M³ gestartet wird, falls angemessen.

**Standard**: `true`

#### Stopp-Puffer für Zusammenkünfte {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Wie viele Sekunden vor Beginn der Zusammenkunft die Hintergrundmusik gestoppt werden soll.

**Bereich**: 0-300 Sekunden

**Standard**: 60 Sekunden

#### Musik-Lautstärke {#music-volume}

<!-- **Setting**: `musicVolume` -->

Lautstärkepegel für Hintergrundmusik (1-100%).

**Standard**: 100%

### Wiedergabe- und Download-Optionen {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Überblendungen für Medienfenster aktivieren {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Aktivieren Sie Ein-/Ausblendübergänge beim Anzeigen oder Ausblenden des Medienfensters.

**Standard**: `true`

#### Wiedergabegeschwindigkeitssteuerung aktivieren {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Ermöglicht es, die Wiedergabegeschwindigkeit von Audio- und Videodateien über das Kontextmenü des Medienelements anzupassen.

**Standard**: `false`

#### Medienlogo ausblenden {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Blenden Sie das Logo im Medienfenster aus.

**Standard**: `false`

#### Maximale Auflösung {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Maximale Auflösung für heruntergeladene Mediendateien.

**Optionen**: 240p, 360p, 480p, 720p, 1080p

**Standard**: 720p

#### Gedruckte Medien einbeziehen {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Schließen Sie Medien aus den gedruckten Publikationen in Medien-Downloads ein.

**Standard**: `true`

#### Fußnoten ausschließen {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Schließen Sie Fußnotenbilder nach Möglichkeit aus Medien-Downloads aus.

**Standard**: `false`

#### Zusätzliche Wachtturm-Studienvideos ausschließen {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Schließen Sie zusätzliche Videos aus, auf die in den Absätzen des Wachtturm-Studiums verwiesen wird.

**Standard**: `false`

#### Videos beim Versammlungsbibelstudium ausschließen {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Wählen Sie Publikationen aus, deren verlinkte Videos beim Versammlungsbibelstudium nicht gezeigt werden sollen. Suchen Sie nach Titel oder Symbol der Publikation.

**Standard**: Geh mutig deinen Weg mit Gott (`wcg`)

#### Medien aus der Lehren-Broschüre ausschließen {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Schließen Sie Medien aus der Lehren-Broschüre (th) aus Medien-Downloads aus.

**Standard**: `true`

### Untertitel {#subtitles}

#### Untertitel aktivieren {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Aktivieren Sie die Untertitelunterstützung für die Medienwiedergabe.

**Standard**: `false`

#### Untertitelsprache {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Sprache für Untertitel (kann von der Mediensprache abweichen).

**Optionen**: Alle verfügbaren Sprachen von der offiziellen Website der Zeugen Jehovas

**Standard**: Keine

### Cache-Verwaltung {#cache-management}

#### Videos des Liederbuches zwischenspeichern {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Speichern Sie alle Videos des Liederbuches vorab zwischen, um die Leistung zu verbessern. Beachten Sie, dass dadurch der Medien-Zwischenspeicher größer wird.

**Standard**: `false`

#### Cache-Ordner {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Benutzerdefinierter Speicherort zum Speichern zwischengespeicherter Mediendateien.

**Standard**: Systemstandard

#### Automatisches Löschen des Caches aktivieren {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Löschen Sie alte zwischengespeicherte Dateien automatisch, um Speicherplatz zu sparen.

**Standard**: `true`

### Pinyin-Liedtitel {#pinyin-song-titles}

#### Pinyin-Lieder bevorzugen {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Wird im Pinyin-Liederordner eine Pinyin-Version eines Lieds der Zusammenkunft gefunden, wird sie anstelle des regulären Lieds verwendet.

**Standard**: `false`

#### Pinyin-Liederordner {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Ordner mit Pinyin-Liedvideos (z. B. `sjjm_s-Pi_CHS_066_r720P.mp4`). Wird eine Pinyin-Datei gefunden, die zur Nummer des Lieds der Zusammenkunft passt, wird sie anstelle des regulären Lieds abgespielt.

**Standard**: Leer

### Medienexport {#settings-guide-media-export}

#### Automatischen Medienexport aktivieren {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exportieren Sie Mediendateien automatisch in einen angegebenen Ordner.

**Standard**: `false`

#### Medienexport-Ordner {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Ordnerpfad, in dem Mediendateien automatisch exportiert werden.

**Standard**: Leer

#### Dateien in MP4 konvertieren {#convert-files-to-mp4}

**Einstellung**: `convertFilesToMp4`

Konvertieren Sie exportierte Mediendateien in das MP4-Format für eine bessere Kompatibilität.

**Standard**: `false`

### Geteilter Ordner (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Diese Einstellungen befinden sich in der Kategorie **Integrationen**.

M³ kann Ihren Zusammenkünften Medien aus einem Ordner hinzufügen, der von einer Cloud-Speicher-App wie Dropbox, OneDrive, iCloud Drive oder Google Drive synchronisiert wird. Das ist nützlich, wenn andere Medien für ihre Programmpunkte vorbereiten und mit Ihnen teilen oder wenn M³ auf mehreren Computern verwendet wird. Ein Ordner auf diesem Computer oder in Ihrem Netzwerk funktioniert ebenfalls.

M³ legt im geteilten Ordner für jede anstehende Zusammenkunft einen Ordner an, der nach ihrem Datum im Format Jahr-Monat-Tag und dem Wochentag benannt ist (zum Beispiel `2026-03-25 Mittwoch`). Legen Sie Fotos, Videos, Audiodateien oder JW Library-Wiedergabelisten in den Ordner einer Zusammenkunft, und sie werden automatisch zur Medienliste dieser Zusammenkunft hinzugefügt. Um Dateien für einen anderen Tag hinzuzufügen, erstellen Sie dafür einen Ordner, der auf die gleiche Weise benannt ist. Alles andere im geteilten Ordner wird ignoriert.

:::tip Tipp

Erstellen Sie einen neuen Ordner, der nur dafür verwendet wird, zum Beispiel "Medien für Zusammenkünfte", und legen Sie in Ihrer Cloud-Speicher-App fest, dass er immer auf diesem Computer bleibt (oft "offline verfügbar" genannt), damit die Dateien vor Beginn der Zusammenkunft bereitstehen.

:::

#### Medien aus einem geteilten Ordner hinzufügen {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Fügen Sie die im geteilten Ordner abgelegten Dateien automatisch der richtigen Zusammenkunft hinzu.

**Standard**: `false`

#### Geteilter Ordner {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Der Ordner, aus dem Medien hinzugefügt werden. Der Einrichtungsassistent bietet an, ihn für Sie einzurichten.

**Standard**: Leer

#### Ordner von vergangenen Zusammenkünften löschen {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Nach Ablauf einer Woche werden die datierten Ordner dieser Woche samt den darin enthaltenen Dateien gelöscht, damit der geteilte Ordner übersichtlich bleibt. Da der Ordner geteilt ist, werden sie auch für alle anderen gelöscht, die ihn verwenden. Deaktivieren Sie diese Option, um sie zu behalten.

**Standard**: `true`

## Zusammenkunfts-Timer {#meeting-timer}

### Zusammenkunftstimer aktivieren {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Aktivieren Sie ein separates Timer-Fenster zur Zeitmessung der Programmpunkte. Dies ist eine Beta-Funktion und sollte nur aktiviert werden, wenn dies vor Ort genehmigt wurde.

**Standard**: `false`

### Verhalten des Timer-Fensters {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Legen Sie fest, ob sich das Timer-Fenster automatisch öffnet, ob die Timer der Mitwirkenden standardmäßig hoch- oder herunterzählen, ob die Uhr im 12- oder 24-Stunden-Format angezeigt wird und ob der aktuelle Timerwert auf der Timer-Schaltfläche der Aktionsinsel angezeigt wird.

### Uhr {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Legen Sie fest, wie die Uhr die Uhrzeit anzeigt, im Timer-Fenster und in der Fernanzeige:

- **AM/PM auf der Uhr anzeigen**: Zeigt AM oder PM zur Uhrzeit an. Schalten Sie es aus, damit die Uhr kürzer ist und nur die Uhrzeit zeigt. Wird nur angeboten, wenn die Uhr das 12-Stunden-Format verwendet.
- **Sekunden auf der Uhr anzeigen**: Zeigt die Sekunden der Uhrzeit an, bei der analogen Uhr den Sekundenzeiger. Der Timer für die Programmpunkte und die Countdowns zeigen ihre Sekunden immer an.

Beides ist standardmäßig aktiviert.

Wenn die Sekunden angezeigt werden, macht **Sekunden kleiner anzeigen** sie kleiner und blasser und stellt sie neben den Minuten hoch, damit Stunden und Minuten hervorstechen. Das ist standardmäßig deaktiviert und ändert die analoge Uhr nicht.

### Schnellzugriff auf den Timer {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Legen Sie fest, wie der Timer vom Hauptfenster aus erreichbar ist:

- **Schnellsteuerung beim Zeigen auf die Timer-Schaltfläche**: Wenn Sie mit der Maus auf die Timer-Schaltfläche der Aktionsinsel zeigen, werden der aktuell gemessene Programmpunkt und die Schaltflächen Start, Pause, Stopp und Nächster Teil angezeigt, ohne dass das vollständige Timer-Popup geöffnet wird. Standardmäßig aktiviert.
- **Timer-Bereich im Hauptfenster anzeigen**: Zeigt die gesamte Liste der Programmpunkte und die Timer-Steuerung in einem am rechten Rand des Hauptfensters angedockten Bedienfeld an, sodass sie immer sichtbar sind. Das vollständige Popup bleibt für die Fenster- und Anzeigeeinstellungen über die Aktionsinsel erreichbar.

### Rat separat messen {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Misst die Minute für den Rat nach der Bibellesung und jedem Programmpunkt in "Uns im Dienst verbessern" als eigenen Programmpunkt. Der Rat wird unter dem Programmpunkt aufgeführt, auf den er folgt, und **Nächster Teil** wechselt vom Programmpunkt des Schülers zum Rat und dann zum nächsten Programmpunkt. So sieht der Vorsitzende, wie viel von der Minute noch übrig ist, während die Zeit des Schülers weiterhin für den Zeitbericht erfasst wird, in dem der Rat eine eigene Zeile erhält.

Der Rat dauert immer eine Minute. Der Zeitplan der Zusammenkunft, die geplanten Startzeiten und die Anzeige, ob die Zusammenkunft dem Zeitplan voraus ist oder im Rückstand liegt, bleiben dieselben wie bei ausgeschalteter Einstellung.

**Standard**: `false`

### Timer-Fernanzeige {#timer-remote}

Die Timer-Fernanzeige ist jetzt die [Fernanzeige](#remote-view) mit einem eigenen Abschnitt in den Einstellungen: Neben dem Timer kann sie den Countdown bis zur Zusammenkunft und die erhobenen Hände in Zoom anzeigen. Profile, in denen die Timer-Fernanzeige eingeschaltet war, haben die Fernanzeige eingeschaltet, mit dem Timer, auf demselben Port. Das Tablet wird einmal mit einem Code gekoppelt (siehe [Geräte koppeln](#remote-view-pairing)).

### Timer-Anzeigeformate {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Wählen Sie analoge oder digitale Anzeigeformate für Tageszeit und Countdown-Timer. Die Countdown-Warnung kann den analogen Countdown-Ring in der letzten Minute allmählich in eine Warnfarbe übergehen lassen.

Das Countdown-Format **Analoge Uhr mit Zeitbogen** zeigt die verbleibende Zeit eines Programmpunkts als Segment auf einem analogen Zifferblatt an, vom Minutenzeiger bis zum geplanten Ende, sodass ein einziger Blick sowohl die Uhrzeit als auch die Restzeit zeigt. Überzogene Zeit erscheint als zweites Segment in der Farbe für Überziehungen. Das Format gilt auch für den Countdown vor der Zusammenkunft und funktioniert im Hochzählmodus.

### Countdown bis zur Zusammenkunft und Zeitplanstatus {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Zeigen Sie vor geplanten Zusammenkünften einen Countdown an und lassen Sie optional anzeigen, ob die Zusammenkunft dem Zeitplan voraus ist oder im Rückstand liegt. Der Countdown bis zur Zusammenkunft erscheint nur auf der Timer-Anzeige, nicht auf der Medienanzeige.

### Verspätet beginnendes Studium kürzen {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

Im Modus "Runterzählen" zählt der Timer beim Versammlungsbibelstudium und beim Wachtturm-Studium bis zu der Zeit runter, zu der sie laut Zeitplan enden sollen, sodass ein verspätet beginnendes Studium gekürzt wird und die Zusammenkunft trotzdem pünktlich enden kann. Ein Studium, das 5 Minuten verspätet beginnt, bekommt zum Beispiel 25 statt 30 Minuten. Ein Studium, das pünktlich oder früher beginnt, behält seine volle Zeit: Es dauert nie länger als geplant. Andere Programmpunkte bekommen immer ihre volle Zeit.

Ohne diese Einstellung bekommt ein Studium seine volle Zeit, ganz gleich, wie spät es beginnt, es sei denn, Sie ändern seine Endzeit im Timer-Popup. Eine Endzeit, die Sie dort ändern, wird immer verwendet, ob diese Einstellung ein- oder ausgeschaltet ist.

**Standard**: `false`

### Timer-Darstellung und Überziehung {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Passen Sie Textgröße und Farben des Timers an und konfigurieren Sie Hinweise auf Überziehungen, etwa andere Farben, Blinken oder die Anzeige nur der überzogenen Zeit im Hochzählmodus.

Für möglichst große Ziffern stellen Sie **Timer-Größe** auf **Fenster ausfüllen**. Die Uhrzeit, der Timer für die Programmpunkte und der Countdown werden dann so groß, wie es das Timer-Fenster zulässt, egal wie groß es ist.

## Fernanzeige {#remote-view}

### Fernanzeige {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Wenn diese Option eingeschaltet ist, stellt M³ in Ihrem lokalen Netzwerk eine reine Anzeige für ein Tablet oder Smartphone am Rednerpult bereit, damit der Redner die Zeit sieht, ohne dass sie auf dem Bildschirm im Saal oder in einer Zoom-Freigabe erscheint. Die gesamte Steuerung bleibt in M³, und nur [gekoppelte Geräte](#remote-view-pairing) können sie sehen.

Was sie anzeigt, hat für jeden Teil eine eigene Einstellung:

- **Zusammenkunfts-Timer anzeigen**: der Programmpunkt, dessen Zeit gemessen wird, die verbleibende Zeit und die Überziehung, während der Zusammenkunft. Die Option wird nur angeboten, wenn der Zusammenkunfts-Timer eingeschaltet ist.
- **Countdown bis zur Zusammenkunft anzeigen**: vor der Zusammenkunft ein Countdown bis zu ihrem Beginn, laut dem Zusammenkunftsplan. **Countdown so viele Minuten vorher starten** legt fest, wann er erscheint.
- **Erhobene Hände aus Zoom anzeigen**: die Zoom-Teilnehmer, die die Hand erhoben haben, in der Reihenfolge, in der sie sie erhoben haben (Windows). Die Option bleibt ausgegraut, bis der [Helfer für erhobene Hände](#zoom-meeting-manager-hand-alert) des Zoom Meeting Managers eingeschaltet ist, mit einem Link zu der Einstellung, die zuerst eingeschaltet werden muss.
- **Erhobene Hände immer als Liste anzeigen**: zeigt diese erhobenen Hände auch ohne **Fokusansicht** und ohne Bild oder Video in der nummerierten Liste neben dem Timer an, statt der großen gelben Hand und der Namenszeile. Standardmäßig ausgeschaltet. Die Option wird nur angeboten, wenn **Erhobene Hände aus Zoom anzeigen** eingeschaltet und die **Fokusansicht**, die sie immer auflistet, ausgeschaltet ist.
- **Medienfenster anzeigen** (Beta): die Bilder und Videos, die das Medienfenster zeigt (siehe [Medienfenster](#remote-view-media)).

Wenn nichts anderes anzuzeigen ist, zeigt der Bildschirm die Uhrzeit. Mit **Bildschirm eingeschaltet lassen** (standardmäßig eingeschaltet) hält die Seite den Bildschirm des Geräts wach, solange sie geöffnet ist, damit ein Tablet am Rednerpult während eines Programmpunkts nicht sperrt oder dunkler wird. Das wird hier in M³ eingestellt, nicht auf dem Gerät. Wo der Browser das auf der einfachen HTTP-Adresse der Seite nicht zulässt, spielt sie stattdessen ein stummes Video ab, um den Bildschirm eingeschaltet zu halten.

**Standard**: `false`; wenn eingeschaltet, werden der Timer, der Countdown (ab 10 Minuten vorher) und die erhobenen Hände angezeigt.

### Medienfenster (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Zeigt das Bild oder Video, das das Medienfenster zeigt, damit der Redner sieht, was die Versammlung sieht, bei einem Video mit der verbleibenden Zeit. Bei einem Lied werden der Titel und die verbleibende Zeit angezeigt. Der Timer rückt in eine Karte daneben, mit den erhobenen Händen darunter, und auf einem hochkant gehaltenen Smartphone wird alles untereinander angeordnet. Wenn sonst nichts angezeigt wird, nimmt das Medium den ganzen Bildschirm ein.

Das Gerät spielt die Datei selbst ab, stumm, sodass dieser Computer keine zusätzliche Arbeit hat: Ein Bild folgt M³, wenn es vergrößert und verschoben wird, und ein Video startet, sobald es im Medienfenster wirklich abgespielt wird, und folgt dann der Position und Geschwindigkeit von M³. Das Gerät richtet sich nach der Uhr von M³ und misst die Verzögerung des Netzwerks, sodass ein Video nicht um die Übertragungszeit hinterherhinkt; ein kleiner Unterschied wird durch etwas schnelleres oder langsameres Abspielen ausgeglichen, einer von mehr als einer halben Sekunde durch einen Sprung. M³ benachrichtigt das Gerät nur, wenn sich etwas ändert (Wiedergabe, Pause, Stopp, Geschwindigkeit, ein Sprung an eine andere Stelle), und prüft die Position des Videos alle 5 Sekunden. Eine Website, die im Medienfenster gezeigt wird, erscheint nicht auf dem Gerät. Jede Datei ist nur für gekoppelte Geräte erreichbar, unter einer eigens dafür erstellten Adresse, die nicht mehr funktioniert, sobald die Datei nicht mehr gezeigt wird. Ein Gerät, das das Format eines Videos nicht abspielen kann, zeigt stattdessen seinen Titel und die verbleibende Zeit.

**Standard**: `false`.

### Fokusansicht {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Zeigt die Zeit in einem großen Fortschrittsring statt der einfachen Zeitanzeige: blaugrün, solange noch genug Zeit bleibt, gelb in der letzten Minute, dann rot mit der Überziehungszeit (`+02:18`). Daneben werden die erhobenen Hände in der Reihenfolge aufgelistet, in der sie erhoben wurden, die ersten vier mit Namen und die übrigen als Anzahl, und bei jeder neuen Hand erscheint für einige Sekunden ein Banner „Hand erhoben“.

**Standard**: `true`

### Geräte koppeln {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Ein Tablet oder Smartphone muss einmal gekoppelt werden, bevor es die Fernanzeige sehen kann; bis dahin sieht es nur einen Bildschirm, der nach einem Code fragt. Die Schaltfläche der Fernanzeige auf der Aktionsinsel (oder hier **Gerät koppeln**) öffnet das Popup der Fernanzeige mit einem QR-Code, der zu öffnenden Adresse und einem 6-stelligen Code:

- Scannen Sie den QR-Code mit der Kamera des Geräts, und es ist sofort gekoppelt.
- Oder öffnen Sie die Adresse im Browser des Geräts und geben Sie den Code ein. Der Code ändert sich jede Minute, und der vorherige funktioniert noch eine weitere Minute.

Codes funktionieren nur, solange dieses Popup in M³ geöffnet ist. Nach 5 falschen Codes innerhalb einer Minute muss ein Gerät eine Minute warten, und M³ warnt Sie, wenn es jemand weiter versucht. Ein gekoppeltes Gerät wird auf diesem Computer gespeichert und verbindet sich beim nächsten Mal von selbst. Dasselbe Popup listet die gekoppelten Geräte auf, zeigt, welche gerade verbunden sind, und lässt Sie sie umbenennen oder eines entfernen, das dann sofort getrennt wird. Ein Gerät, das sich 90 Tage lang nicht verbunden hat, wird entfernt.

Ist **Kopplungsbildschirm vor jeder Zusammenkunft zeigen** eingeschaltet, öffnet M³ dieses Popup an Zusammenkunftstagen von selbst, nach den Zoom-Schritten und der Liederprüfung, es sei denn, ein gekoppeltes Gerät hat sich an diesem Tag bereits verbunden.

Auf einem iPad oder iPhone hat eine zum Home-Bildschirm hinzugefügte Fernanzeige ihre eigenen Daten, getrennt von Safari: Koppeln Sie sie von dort aus, indem Sie den Code eingeben.

**Standard**: `true` (vor jeder Zusammenkunft anzeigen)

### Port und Netzwerk {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Der Netzwerkport, über den die Fernanzeige bereitgestellt wird. Ändern Sie ihn nur, wenn ein anderes Programm ihn bereits verwendet. Die auf dem Gerät zu öffnenden Adressen werden unter dieser Einstellung mit einer Schaltfläche zum Kopieren aufgelistet, zuerst die, mit der dieser Computer im Netzwerk ist (nicht die eines virtuellen Adapters wie dem von WSL, einer virtuellen Maschine oder eines VPN).

Wenn sich die Seite auf diesem Computer öffnen lässt, aber nicht auf dem Tablet, blockiert sie wahrscheinlich die Windows-Firewall. Windows fragt nur einmal, ob M³ Verbindungen annehmen darf, und wenn diese Frage weggeklickt wurde oder M³ nur in privaten Netzwerken zugelassen wurde, während das Netzwerk des Computers öffentlich ist, blockiert Windows weiter, ohne erneut zu fragen. Unter Windows weist M³ unter den Adressen darauf hin, und **In der Windows-Firewall zulassen** lässt die Seite durch, nachdem Windows um die Erlaubnis eines Administrators gebeten hat. Die Version aus dem Microsoft Store lässt sie bei der Installation zu.

**Standard**: `8787`

## Integrationen {#integrations}

Diese Kategorie enthält auch die Einstellungen für den [geteilten Ordner](#settings-guide-folder-monitoring), um Medien aus Dropbox, OneDrive, iCloud Drive oder Google Drive hinzuzufügen.

### Zoom-Integration {#settings-guide-zoom-integration}

#### Zoom aktivieren {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Aktivieren Sie die Integrationsfunktionen für Zoom-Meetings.

**Standard**: `false`

#### Tastenkürzel für Bildschirmfreigabe {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Tastenkürzel zum Auslösen der Zoom-Bildschirmfreigabe.

**Standard**: Keine

#### Medienfenster automatisch fokussieren {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Das Medienfenster wird nach dem Start der Zoom-Bildschirmfreigabe automatisch fokussiert. Dies ist normalerweise nicht nötig, kann aber auf manchen Systemen helfen, wenn das Medienfenster nach dem Start der Bildschirmfreigabe regelmäßig den Fokus verliert.

**Standard**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

Der Zoom Meeting Manager (Beta, nur Windows) bedient die Zoom-Desktop-App rund um jede Zusammenkunft für Sie. Seine Einrichtungshilfe, die beim Aktivieren angeboten wird, führt Sie Schritt für Schritt durch jede Automatisierung.

#### Während M³ Zoom bedient {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom bietet keine richtige Automatisierungsschnittstelle, daher steuert M³ die Zoom-App über ihre Barrierefreiheitsschnittstelle, die ohne Mausbewegung auskommt, selbst wenn Zoom seine Symbolleiste ausblendet. Zoom holt sein Fenster trotzdem kurz in den Vordergrund, wenn M³ seine Schaltflächen betätigt, und die Maus bewegt sich nur als letzter Ausweg, falls Zoom auf keinen anderen Weg reagiert. Immer wenn M³ Zoom bedient, überdeckt es sein eigenes Fenster mit dem Hinweis "M³ bedient Zoom", der angibt, was gerade geschieht, und eine Schaltfläche **Diese Automatisierung abbrechen** enthält. Derselbe Hinweis erscheint auch während der Prüfungen der Einrichtungshilfe und beim Selbsttest. Ein globales Tastenkürzel (Standard: `Ctrl+Alt+Escape`), das nur während einer laufenden Automatisierung aktiv ist, bricht diese von überall aus ab, selbst wenn Zoom den Fokus hat. Ein Abbruch stoppt M³ sofort; Zoom kann dabei auf halbem Weg stehen bleiben, überprüfen Sie es daher.

**Standard**: `Ctrl+Alt+Escape`

#### Helfer für erhobene Hände {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Während einer Zusammenkunft prüft M³ jede Sekunde die Teilnehmerliste von Zoom auf erhobene Hände. Während Sie in Zoom freigeben, blendet Zoom sein Meetingfenster und damit auch die Liste aus: M³ öffnet die Liste dann über die Freigabe-Symbolleiste von Zoom in einem eigenen Fenster, um sie weiter lesen zu können. Wenn jemand die Hand hebt, können Sie über eine Benachrichtigung in M³ mit einem Klick für diesen Teilnehmer **die Stummschaltung aufheben** und ihn, sobald er fertig gesprochen hat, mit einem weiteren Klick **wieder stummschalten und seine Hand senken**. Die Zoom-Schaltfläche auf der Aktionsinsel listet die erhobenen Hände mit denselben Schaltflächen auf. Jede Aktion wirkt anhand des genauen Namens auf die Zeile genau dieses Teilnehmers in Zoom; haben zwei Teilnehmer denselben Namen, lässt M³ beide unberührt.

Ist der [Zusammenkunfts-Timer](#meeting-timer) aktiviert, erscheint für den Vorsitzenden außerdem eine große Hand mit dem Namen des Teilnehmers auf der Timer-Anzeige, und die Schaltfläche **Handsignal** im Timer- und im Zoom-Popup blendet sie manuell ein. Dieser Teil erfordert die Timer-Anzeige; die Benachrichtigungen und Schaltflächen funktionieren auch ohne sie.

Zoom kennzeichnet erhobene Hände in der jeweils eingestellten Sprache, deshalb muss M³ zuerst lernen, wie das aussieht: Öffnen Sie Ihre Zusammenkunft in Zoom und klicken Sie auf **Einrichtungsassistenten öffnen** und dann in dessen Schritt zu erhobenen Händen auf **Meine Hand heben und senken**. M³ hebt Ihre eigene Hand, liest aus, wie Zoom sie in der Teilnehmerliste kennzeichnet und mit welchem Menüeintrag sie gesenkt wird, und senkt sie dann wieder.

**Standard**: `false`

#### Fensteranordnung {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ kann das Zoom-Meetingfenster und sein eigenes Hauptfenster dort auf Ihren Bildschirmen platzieren, wo Sie sie haben möchten. Der Einrichtungsassistent fragt in zwei Schritten, wo, und die Schaltfläche **Anordnung wählen** hier öffnet sie jederzeit erneut:

1. Wählen Sie auf einer Karte Ihrer Bildschirme, so wie sie angeordnet sind, den Bildschirm für das Zoom-Meeting aus. Der Bildschirm, den das Medienfenster ausfüllt, steht nie zur Auswahl. Ist der Bildschirm für Zoom nicht der, auf dem M³ ist, wählen Sie, ob Zoom ihn für sich allein hat oder sich mit M³ teilt (M³ wechselt dann ebenfalls dorthin).
2. Ziehen Sie auf einer Zeichnung dieses Bildschirms in seiner tatsächlichen Form den Trenner, um ihn zwischen M³ und Zoom aufzuteilen. Er rastet bei den üblichen Anteilen ein (die Hälfte, ein Drittel, ein Viertel usw.); halten Sie `Alt` gedrückt, um ihn frei zu ziehen. Der Trenner macht kein Fenster kleiner als dessen Mindestgröße: Zoom braucht mehr Platz, solange seine Teilnehmerliste geöffnet ist. Auf einem Bildschirm im Hochformat werden die beiden Fenster übereinander angeordnet.

Sobald das Zoom-Meeting geöffnet ist, öffnet M³ auf Wunsch die Teilnehmerliste von Zoom und setzt dann beide Fenster an ihren Platz. Von da an hält es Zoom an seinem Platz: Wenn Zoom sein Fenster von selbst verschiebt oder seine Größe ändert, nach einer Bildschirmfreigabe oder wenn die Teilnehmerliste geöffnet oder geschlossen wird, setzt M³ es zurück. Wenn Sie Zoom selbst verschieben oder seine Größe ändern, lässt M³ es bis zur nächsten Zusammenkunft dort, wo Sie es hingesetzt haben. Jedes Mal, wenn M³ Zoom von sich aus verschiebt, weist eine Benachrichtigung darauf hin, mit zwei Schaltflächen, falls das stört: **Zoom in Ruhe lassen** beendet es, bis M³ neu gestartet wird, und **Ausschalten** schaltet die Fensteranordnung aus, bis Sie sie hier wieder einschalten. Wenn Bildschirme angeschlossen oder entfernt werden, ordnet M³ die Fenster erneut an; ist der Bildschirm für Zoom nicht mehr da, teilt sich Zoom den Bildschirm von M³, und M³ weist Sie darauf hin.

Während Zoom das Medienfenster freigibt, blendet es sein eigenes Meetingfenster aus, einschließlich der Teilnehmerliste. Ist **Teilnehmerliste während der Freigabe anzeigen** eingeschaltet, öffnet M³ dann die Teilnehmerliste von Zoom in einem eigenen Fenster an der Stelle von Zoom, damit Sie weiterhin sehen, wer sich zu einem Kommentar meldet. Wenn Sie sie schließen, bleibt sie bis zur nächsten Freigabe geschlossen; Zoom schließt sie von selbst, wenn die Freigabe endet, und sein Meetingfenster kehrt an seinen Platz zurück.

Ist in Zoom **Meeting window view** auf **Dual window** gestellt (**Use dual monitors** in älteren Zoom-Versionen), öffnet Zoom ein zweites Fenster (mit dem freigegebenen Bildschirm oder dem Sprecher). M³ zeigt es im Vollbild auf dem Bildschirm des Medienfensters an, hinter dem Medienfenster: Blenden Sie das Medienfenster aus, um es zu sehen, zum Beispiel um die Teilnehmer zu sehen.

Ist **Mit Windows andocken** eingeschaltet, dockt M³ die beiden Fenster mit der Andock-Funktion von Windows nebeneinander an, als hätten Sie sie an die Bildschirmränder gezogen, sodass beim Ziehen des Randes zwischen ihnen beide ihre Größe ändern. Dazu holt M³ jedes Fenster kurz in den Vordergrund.

Die Schaltfläche **Fenster anordnen** im Zoom-Popup setzt jederzeit alles wieder an seinen Platz. Die Fensteranordnung wird pro Computer gespeichert, da sie von dessen Bildschirmen abhängt.

**Standard**: aus

### OBS Studio-Integration {#settings-guide-obs-integration}

#### OBS aktivieren {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Aktivieren Sie die OBS Studio-Integration für automatischen Szenenwechsel.

**Standard**: `false`

:::warning Wichtiger Hinweis

**Audiokonfiguration erforderlich**: Die OBS Studio-Integration verarbeitet nur die Bildschirmfreigabe. Audio von M³-Medien wird bei Verwendung von OBS Studio **nicht automatisch** an Zoom-Teilnehmer übertragen. Sie müssen die "Originalton"-Einstellungen von Zoom konfigurieren oder "Computerton teilen" verwenden, um sicherzustellen, dass die Teilnehmer der Zusammenkunft die Medien hören können. Siehe das [Benutzerhandbuch](/user-guide#audio-configuration) für detaillierte Anweisungen zur Audioeinrichtung.

**Hinweis**: Die Zoom-Integration verwendet die native Bildschirmfreigabe von Zoom, die Audio nahtloser verarbeitet als die OBS Studio-Integration.

:::

#### OBS-Port {#obs-port}

<!-- **Setting**: `obsPort` -->

Die Portnummer für die Verbindung zum OBS Studio WebSocket.

**Standard**: Keine

#### OBS-Passwort {#obs-password}

<!-- **Setting**: `obsPassword` -->

Das Passwort für die OBS Studio WebSocket-Verbindung.

**Standard**: Keine

#### OBS-Szenen {#obs-scenes}

Konfigurieren Sie, welche OBS-Szenen für verschiedene Zwecke verwendet werden sollen:

- **Kamera-Szene**: Szene, die die Kamera/das Rednerpult zeigt
- **Medien-Szene**: Szene zum Anzeigen von Medien
- **Bilder-Szene**: Szene zum Anzeigen von Bildern (zum Beispiel eine Bild-in-Bild-Szene, die sowohl Medien als auch den Redner zeigt)

#### Erweiterte OBS-Optionen {#obs-advanced-options}

- **Bilder nicht automatisch teilen**: Geben Sie Bilder erst dann an OBS weiter, wenn Sie dies manuell auslösen
- **Schnellumschalter**: Aktivieren Sie den schnellen Ein-/Ausschalter für die OBS-Integration
- **Szene nach Medien wechseln**: Kehren Sie nach Medien automatisch zur vorherigen Szene zurück
- **Vorherige Szene merken**: Merken Sie sich die vorherige Szene und stellen Sie sie wieder her
- **Symbole ausblenden**: Blenden Sie OBS-bezogene Symbole in der Benutzeroberfläche aus
- **Aufnahmesteuerung**: Zeigen Sie Steuerelemente an, mit denen die OBS-Aufnahme aus M³ heraus gestartet und gestoppt werden kann

:::warning Wichtiger Hinweis

**Audiokonfiguration erforderlich**: Die OBS Studio-Integration verarbeitet nur Video-/Szenenwechsel. Audio von M³-Medien wird **nicht automatisch** an Zoom oder OBS übertragen. Der Videostream funktioniert wie eine virtuelle Kamera ohne Ton, genau wie eine Webcam. Sie müssen die "Originalton"-Einstellungen von Zoom konfigurieren oder "Computerton teilen" verwenden, um sicherzustellen, dass die Teilnehmer der Zusammenkunft die Medien hören können. Siehe das [Benutzerhandbuch](/user-guide#audio-configuration) für detaillierte Anweisungen zur Audioeinrichtung.

**Alternative**: Ziehen Sie in Betracht, stattdessen die Zoom-Integration zu verwenden, da diese die native Bildschirmfreigabe von Zoom verwendet, die Audio nahtloser verarbeitet.

:::

### Benutzerdefinierte Ereignisse {#custom-events}

#### Benutzerdefinierte Ereignisse aktivieren {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Aktivieren Sie benutzerdefinierte Kürzel, die ausgelöst werden, wenn ein bestimmtes Ereignis erkannt wird (z. B. Medien werden abgespielt, pausiert oder gestoppt).

**Standard**: `false`

#### Tastenkürzel für benutzerdefinierte Ereignisse {#custom-event-shortcuts}

##### Medienwiedergabe-Kürzel {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Kürzel, das ausgelöst wird, wenn Medien abgespielt werden.

**Standard**: Keine

##### Medienpause-Kürzel {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Kürzel, das ausgelöst wird, wenn Medien pausiert werden.

**Standard**: Keine

##### Medienstopp-Kürzel {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Kürzel, das ausgelöst wird, wenn Medien gestoppt werden.

**Standard**: Keine

##### Letztes Lied-Kürzel {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Kürzel, das ausgelöst wird, wenn das letzte Lied während einer Zusammenkunft gespielt wird.

**Standard**: Keine

### Aufzeichnungen der Zusammenkunft {#meeting-recordings}

#### Integration einer externen Aufnahmeanwendung aktivieren {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Lassen Sie M³ eine separate Aufnahmeanwendung über Tastenkürzel steuern. Dabei nimmt M³ nicht selbst auf, sondern sendet die konfigurierten Tastenkürzel, wenn Sie im Popup "Aufzeichnungen der Zusammenkunft" auf **Aufnahme starten** oder **Aufnahme stoppen** klicken.

Diese Option wird ausgeblendet, wenn die OBS-Aufnahmesteuerung aktiviert ist. Wenn Sie OBS Studio verwenden, nutzen Sie stattdessen die OBS-Aufnahmesteuerung in der OBS-Integration.

**Standard**: `false`

#### Tastenkürzel und Ordner für Aufnahmen {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Legen Sie das Tastenkürzel zum Starten der Aufnahme, das optionale Tastenkürzel zum Stoppen der Aufnahme sowie den Ordner fest, in dem die externe App die Aufnahmen speichert. Wenn kein Tastenkürzel zum Stoppen angegeben ist, verwendet M³ das Tastenkürzel zum Starten. Wenn ein Ordner festgelegt ist, zeigt M³ eine Schaltfläche an, um ihn zu öffnen.

## Schnittstelle & Verknüpfungen {#interface-shortcuts}

### Tastenkürzel {#settings-guide-keyboard-shortcuts}

#### Tastenkürzel aktivieren {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Aktivieren Sie anpassbare Tastenkürzel für die Mediensteuerung.

**Standard**: `false`

#### Mediensteuerungs-Tastenkürzel {#media-control-shortcuts}

Konfigurieren Sie Kürzel für die Medienwiedergabe:

- **Medienfenster**: Medienfenster öffnen/schließen
- **Vorheriges Medium**: Zum vorherigen Medienelement gehen
- **Nächstes Medium**: Zum nächsten Medienelement gehen
- **Pause/Fortsetzen**: Medienwiedergabe pausieren oder fortsetzen
- **Medien stoppen**: Medienwiedergabe stoppen
- **Musik umschalten**: Hintergrundmusik umschalten

### Schaltfläche "Mehr Medien hinzufügen" {#add-more-media-button}

#### Abschnitte mit "Mehr Medien hinzufügen"-Schaltfläche {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Wählen Sie, welche Abschnitte der Zusammenkunft eine eigene Schaltfläche zum Hinzufügen eigener Medien anzeigen, zusätzlich zur Schaltfläche "Medien hinzufügen" in der oberen Symbolleiste, die immer für alle Abschnitte funktioniert.

**Standard**: Öffentlicher Vortrag, Unser Leben als Christ, Besuch des Kreisaufsehers und benutzerdefinierte Abschnitte

#### Kompaktmodus für die Schaltfläche „Medien hinzufügen“ {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Für die Schaltfläche "Mehr Medien hinzufügen"/"Lied hinzufügen" in den Abschnittsüberschriften nur ein Symbol anzeigen. Wenn deaktiviert, zeigt die Schaltfläche bei genügend Platz neben dem Symbol auch Text an.

**Standard**: `true`

### Ziehgriff für Medien {#media-drag-handle}

#### Ziehgriff anzeigen {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Zeigt an jedem Medienelement einen kleinen Griff an, mit dem es sich durch Ziehen neu anordnen lässt. Medienelemente lassen sich immer durch Ziehen an einer beliebigen Stelle neu anordnen; diese Einstellung legt nur fest, ob das Griffsymbol selbst angezeigt wird.

**Standard**: `true`

### Mediennotizen {#media-notes}

#### Notizen zu Medienelementen {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Über **Notiz hinzufügen** im Menü eines Medienelements können Sie diesem eine kurze Notiz hinzufügen: zum Beispiel das Wort oder den Satz, mit dem der Redner während des öffentlichen Vortrags das Stichwort gibt, ein Bild oder ein Video zu zeigen. Die Notiz erscheint unter dem Namen des Elements, nur in M³. Sie wird nie in der Medienanzeige oder in der Fernanzeige angezeigt, nie für die Namen exportierter Dateien verwendet und nie in Fehlerberichte aufgenommen. Der eigene Name des Elements bleibt unverändert. Wenn Sie diese Einstellung ausschalten, werden die Notizen ausgeblendet, aber nicht gelöscht.

**Standard**: `false`

### Hineingezoomte Bilder {#image-zoom-pan}

Sobald ein Bild hineingezoomt ist, verschieben Sie den Bildausschnitt durch Ziehen des Vorschaubilds. Diese Einstellungen helfen, das Bild genau seitlich oder genau nach oben und unten zu verschieben, was beim Ziehen von Hand schwer exakt gelingt, besonders wenn stark hineingezoomt ist. Siehe [Zoomen und Schwenken](/user-guide#zoom-pan).

#### Pfeile auf hineingezoomten Bildern anzeigen {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Zeigt oben rechts auf dem Vorschaubild eines hineingezoomten Bildes Pfeilschaltflächen an, solange Sie mit der Maus darauf zeigen, um den Bildausschnitt geradlinig zu verschieben: nach oben, unten, links oder rechts. Klicken Sie auf einen Pfeil, um ein kleines Stück zu verschieben, oder halten Sie ihn gedrückt, um fortlaufend zu verschieben. Das Ziehen des Vorschaubilds funktioniert weiterhin. Die Pfeile erscheinen auch über einem hineingezoomten Bild in der [Vorbereitungsansicht](/user-guide#prepare-media).

**Standard**: `false`

#### Umschalt gedrückt halten, um hineingezoomte Bilder geradlinig zu verschieben {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Halten Sie beim Ziehen des Vorschaubilds eines hineingezoomten Bildes Umschalt gedrückt, um das Bild nur seitlich oder nur nach oben und unten zu verschieben, je nachdem, in welche Richtung Sie es seit Beginn des Ziehens am meisten gezogen haben. Lassen Sie Umschalt los, um das Bild wieder frei zu verschieben. Umschalt + Klick wählt weiterhin einen Bereich von Medienelementen aus, und Umschalt + Mausrad zoomt weiterhin. Das funktioniert genauso, wenn Sie ein Bild in der [Vorbereitungsansicht](/user-guide#prepare-media) ziehen.

**Standard**: `false`

### Rückgängig machen {#undo}

#### Änderungen an der Medienliste rückgängig machen {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Nachdem Sie Medienelemente ausgeblendet, gelöscht oder verschoben haben, zeigt M³ einige Sekunden lang eine Benachrichtigung mit der Schaltfläche **Rückgängig** an. Zum Verschieben zählen das Ziehen von Elementen in eine neue Reihenfolge oder in einen anderen Abschnitt, **In Abschnitt verschieben**, **Nach oben**/**Nach unten** und **Reihenfolge zurücksetzen**.

Sie können in der Medienliste auch Strg+Z (Cmd+Z auf dem Mac) drücken, um Ihre letzten Änderungen nacheinander rückgängig zu machen, bis zu den letzten 20. Änderungen können rückgängig gemacht werden, bis Sie einen anderen Tag öffnen oder das Profil wechseln. In einem Textfeld macht Strg+Z wie gewohnt Ihre Eingabe rückgängig. Wenn Sie Strg+Z einem der [Tastenkürzel](#settings-guide-keyboard-shortcuts) von M³ zugewiesen haben, hat dieses Tastenkürzel Vorrang: Verwenden Sie stattdessen die Schaltfläche **Rückgängig**.

Wenn sich die Medienliste inzwischen geändert hat, etwa weil die Medien einer Zusammenkunft aktualisiert wurden und ein Element, das wiederhergestellt würde, nicht mehr vorhanden ist, meldet M³, dass die Änderung nicht mehr rückgängig gemacht werden kann, und lässt die Liste unverändert.

**Standard**: `false`

### Schnelle Aktionen vor/nach Zusammenkünften {#before-after-meeting-quick-actions}

#### Schnelle Aktionen für Zusammenkünfte anzeigen {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Zeigt je ein Bedienfeld vor und nach der Zusammenkunft mit nützlichen Steuerelementen (Hintergrundmusik, Aufnahme) und jeweils einer anpassbaren Checkliste an.

**Standard**: `true`

Die Kategorien und Aufgaben der Checklisten für beide Bedienfelder, vor und nach der Zusammenkunft, werden in demselben Einstellungsabschnitt verwaltet: Fügen Sie Kategorien und Aufgaben hinzu, benennen Sie sie um, ordnen Sie sie neu an oder löschen Sie sie, ganz wie es Ihre Versammlung benötigt.

## Erweitert {#advanced-settings}

### Übertragung der Profileinstellungen {#profile-settings-transfer}

Exportieren Sie die Einstellungen des aktuellen Profils in eine JSON-Datei oder importieren Sie eine zuvor exportierte Datei mit Profileinstellungen. Das Importieren ersetzt die Einstellungen des aktuellen Profils.

### Genaue Uhrzeit {#correct-time}

<!-- **Setting**: `correctClock` -->

Wenn die Uhr dieses Computers 30 Sekunden bis 15 Minuten nach- oder vorgeht, richtet sich M³ stattdessen nach der genauen Uhrzeit, die es online prüft, und informiert Sie darüber. Der Countdown bis zur Zusammenkunft, der Zusammenkunfts-Timer, die Hintergrundmusik, die Zoom-Automatisierungen und die Fernanzeige richten sich alle danach. Sie müssen nichts tun, und M³ ändert nie die Uhr des Computers selbst.

Wenn die Uhr noch mehr abweicht, ist das Datum, die Uhrzeit oder die Zeitzone falsch eingestellt: M³ informiert Sie dann darüber und richtet sich nach der Uhr des Computers. Auch ohne Internetverbindung richtet sich M³ nach der Uhr des Computers.

Diese Einstellung gilt für alle Profile, deshalb ist sie mit **Alle Profile** gekennzeichnet. In den Einstellungen von M³ befindet sie sich in der Karte **Globale Einstellungen**.

**Standard**: `true`

### Gefahrenzone {#danger-zone}

:::warning Warnung

Diese Einstellungen sollten nur geändert werden, wenn Sie ihre Auswirkungen verstehen.

:::

Die Einstellung für die Grafikbeschleunigung weiter unten gilt für alle Profile, deshalb ist sie mit **Alle Profile** gekennzeichnet. In den Einstellungen von M³ befindet sie sich in der Karte **Globale Einstellungen**.

#### Basis-URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Basisdomäne, die zum Herunterladen von Publikationen und Medien verwendet wird.

**Standard**: `jw.org`

#### Grafikbeschleunigung {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Wählen Sie, wie M³ die GPU auf diesem Computer nutzt. Dies ist eine computerweite Einstellung, nicht pro Profil, und eine Änderung erfordert einen Neustart. Sie kann bedenkenlos geändert werden: Wählen Sie den Modus, der auf diesem Computer am besten funktioniert.

**Optionen**:

- **Volle Beschleunigung**: alles wird von der GPU gezeichnet und dekodiert. Beste Leistung; verwenden Sie diese Option, es sei denn, Sie sehen Grafikprobleme.
- **Software-Oberfläche, Hardware-Video**: die Benutzeroberfläche wird von der CPU gezeichnet, während Videodekodierung und -darstellung auf der GPU bleiben. Das Video bleibt flüssig, aber Scrollen und das Verschieben von Fenstern können langsamer sein. Das ist die empfohlene Lösung bei Grafikfehlern, Flackern oder schwarzen Bildschirmen.
- **Alles in Software**: keine GPU-Nutzung. Die langsamste Option für Video; verwenden Sie sie nur, wenn die anderen Modi weiterhin Probleme zeigen.

**Standard**: Volle Beschleunigung

#### Erinnerung an Hardwarebeschleunigung unterdrücken {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Blendet die Erinnerung aus, dass ein Software-Grafikmodus aktiv ist. Die Erinnerung verweist auf die Grafik-Einstellung, wo die Beschleunigung wieder eingeschaltet werden kann.

**Standard**: `false`

#### Medienabruf deaktivieren {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Deaktivieren Sie automatische Medien-Downloads vollständig. Verwenden Sie dies nur für Profile, die für Sonderveranstaltungen oder andere benutzerdefinierte Setups verwendet werden.

**Standard**: `false`

## Tipps für eine optimale Konfiguration {#configuration-tips}

### Für neue Benutzer {#new-users}

1. Beginnen Sie mit dem Einrichtungsassistenten, um grundlegende Einstellungen zu konfigurieren
2. Schalten Sie "Medienwiedergabe aktivieren" ein, um die Präsentationsfunktionen nutzen zu können
3. Konfigurieren Sie Ihren Zusammenkunftsplan genau
4. Richten Sie die OBS-Integration ein, wenn Sie hybride Zusammenkünfte nutzen

### Für fortgeschrittene Benutzer {#advanced-users}

1. Verwenden Sie einen geteilten Ordner, um Medien aus einem Cloud-Speicher wie Dropbox oder OneDrive hinzuzufügen
2. Aktivieren Sie den automatischen Medienexport für Sicherungszwecke
3. Konfigurieren Sie Tastenkürzel für einen effizienten Betrieb
4. Konfigurieren Sie die Zoom-Integration für automatische Bildschirmfreigabe

### Leistungsoptimierung {#performance-optimization}

1. Speichern Sie die Videos des Liederbuches zwischen, um die Leistung zu verbessern
2. Verwenden Sie die für Ihre Bedürfnisse geeignete maximale Auflösung
3. Konfigurieren Sie das automatische Löschen des Caches, um Speicherplatz zu verwalten
4. Ziehen Sie die Einstellung für getaktete Verbindungen in Betracht, wenn die Bandbreite begrenzt ist

### Fehlerbehebung {#settings-guide-troubleshooting}

- Wenn Medien nicht heruntergeladen werden, überprüfen Sie Ihre Zusammenkunftsplan-Einstellungen
- Wenn die OBS-Integration nicht funktioniert, überprüfen Sie die Port- und Passworteinstellungen
- Wenn die Leistung langsam ist, versuchen Sie, Extra-Cache zu aktivieren oder die Auflösung zu reduzieren
- Wenn Sie Sprachprobleme haben, überprüfen Sie sowohl die Oberflächen- als auch die Medienspracheinstellungen
- Wenn Zoom-Teilnehmer das Medien-Audio nicht hören können, konfigurieren Sie die "Originalton"-Einstellungen von Zoom oder verwenden Sie "Computerton teilen"
- **Tipp**: Ziehen Sie in Betracht, die Zoom-Integration anstelle von OBS Studio für eine einfachere Audiohandhabung zu verwenden
