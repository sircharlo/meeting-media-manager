<!-- markdownlint-disable no-duplicate-heading -->

# Was ist neu

Die vollständige Liste der Änderungen zwischen den Versionen finden Sie in unserer CHANGELOG.md Datei auf GitHub.

## KOMMENDE VERSION

### ✨ Neue Funktionen

- ✨ **Zoom Meeting Manager**: Auch unter macOS das Meeting öffnen, Medien teilen, Mikrofon und Kamera ein- und ausschalten, alle stummschalten und auf erhobene Hände in Zoom reagieren, egal in welcher Sprache Zoom ist, mithilfe des Einrichtungsassistenten. Die Fensteranordnung gibt es weiterhin nur unter Windows. _(Beta)_
- ✨ **Zusammenkunfts-Timer**: Die Programmpunkte der Zusammenkunft unter der Woche werden aus dem Arbeitsheft der Woche übernommen, mit Titeln, Anzahl und Dauer, statt zu fragen, wie viele Programmpunkte jeder Abschnitt hat. Von Hand geänderte Zeiten und Anzahlen von Programmpunkten bleiben erhalten.
- ✨ **Medienliste**: Die Medien der Zusammenkunft unter der Woche werden unter dem Titel und der Dauer des Programmpunkts aus dem Arbeitsheft gruppiert, zu dem sie gehören. Jeder Programmpunkt, auch das Versammlungsbibelstudium, hat die Farbe seines Abschnitts, und Medien, die zu mehreren Programmpunkten gehören, werden unter jedem davon aufgeführt.
- ✨ **Medienliste**: Die Bilder des Wachtturm-Studiums werden unter den Absätzen gruppiert, zu denen sie gehören, wie die Programmpunkte der Zusammenkunft unter der Woche. Bilder, die zu keinem Absatz gehören, zum Beispiel die eines Kastens, stehen unter **Kästen und andere Medien**.
- ✨ **Medienliste**: Das Wachtturm-Studium erhält die Farbe des Artikels der Woche, wie in der Zeitschrift.
- ✨ **Programmpunkte per Zoom**: Ein Programmpunkt, der per Zoom übernommen wird, lässt sich mit einer einzigen Schaltfläche neben seinem Titel in der Medienliste auf dem Bildschirm im Saal zeigen, **Zoom im Saal zeigen**, und mit derselben Schaltfläche kommt die Medienanzeige zurück. Sie ersetzt die Schritte **Medienanzeige ausblenden** und **Medienanzeige einblenden**. Sobald Zoom in M³ eingerichtet ist, hat jeder Programmpunkt diese Schaltfläche, auch ohne Medien; beim öffentlichen Vortrag und beim Wachtturm-Studium steht sie neben dem Titel des Abschnitts.
- ✨ **Programmpunkte per Zoom**: Während der Bildschirm im Saal Zoom zeigt, nennt eine orangefarbene Leiste unten im Fenster den Programmpunkt und wie lange er schon läuft, mit einer Schaltfläche, die die Medienanzeige zurückholt.

## v26.12.5

### ✨ Neue Funktionen

- ✨ **OBS Studio und Zoom**: Eine neue Einstellung, **Bilder über OBS Studio und Videos über Zoom teilen**, lässt beide Integrationen zusammenarbeiten, wenn beide eingerichtet sind: Bilder werden in Zoom über die Bilder- oder Medien-Szene von OBS Studio angezeigt, während Videos und andere Medien direkt in Zoom geteilt werden und OBS Studio in seiner Kamera-Szene bleibt. Sie ist standardmäßig ausgeschaltet, unter OBS Studio in den Einstellungen.
- ✨ **Fernanzeige**: Mit einer neuen Einstellung, **Erhobene Hände immer als Liste anzeigen**, stehen die Zoom-Teilnehmer, die die Hand erhoben haben, jederzeit in der nummerierten Liste neben dem Timer, statt der großen gelben Hand und der Namenszeile, auch ohne Fokusansicht und ohne Bild oder Video. Die Einstellung ist standardmäßig ausgeschaltet und befindet sich in den Einstellungen unter Fernanzeige.
- ✨ **Regionale Sprachvariante**: Verwenden Sie die regionale Version eines Videos, wenn die offizielle Website eine anbietet, zum Beispiel kanadisches Französisch für eine französischsprachige Versammlung in Kanada. M³ verwendet sie, wenn sie genauso lang ist wie die übliche Version, denn dann ist es derselbe Film mit eigener Tonspur. Wenn die Länge abweicht, ist es ein anderer Film: M³ behält die übliche Version und markiert das Video in der Medienliste. Diese Schaltfläche öffnet einen Vergleich beider Versionen nebeneinander, mit Bildern aus beiden zur selben Zeit, um die zu verwendende Version zu wählen. Die neue Einstellung **Regionale Sprachvariante**, unter der Mediensprache, wählt die Variante anhand der Zeitzone und der regionalen Einstellungen des Computers, ohne seinen Standort abzufragen. Sie ist für neue Profile eingeschaltet. Bestehende Profile lassen sie ausgeschaltet, und M³ schlägt sie vor, wenn ihre Region eine Variante hat. Auch im Fenster "Video hinzufügen" werden Videos markiert, die in der regionalen Variante verfügbar sind.
- ✨ **Zusammenkunfts-Timer**: Eine neue Einstellung, **Verspätet beginnendes Studium kürzen**, lässt den Timer beim Versammlungsbibelstudium und beim Wachtturm-Studium bis zu der Zeit runterzählen, zu der sie laut Zeitplan enden sollen, sodass ein verspätet beginnendes Studium gekürzt wird und die Zusammenkunft trotzdem pünktlich enden kann. Ein Studium bekommt nie mehr Zeit als geplant. Sie ist standardmäßig ausgeschaltet und befindet sich in den Einstellungen unter Zusammenkunfts-Timer.
- ✨ **Schritte für Programmpunkte per Zoom**: Fügen Sie der Medienliste für jeden Programmpunkt per Zoom einen Schritt **Medienanzeige ausblenden** und einen Schritt **Medienanzeige einblenden** hinzu. Klicken Sie auf den ersten, wenn der Programmpunkt beginnt, damit der Bildschirm im Saal Zoom zeigt, und auf den zweiten, sobald er vorbei ist. Wenn M³ vor einer Zusammenkunft fragt, ob jemand per Zoom zugeschaltet ist, führt die Antwort **Ja** zu einer Auswahl der Programmpunkte, mit Schnellauswahl für die üblichen Programmpunkte und alle Schüleraufgaben sowie Platz für eigene Programmpunkte. Bei einem Programmpunkt unter der Woche, dessen Abschnitt weitere Programmpunkte hat, fragt M³, welche Medien dazugehören, und setzt seine Schritte um sie herum. Die Schritte des öffentlichen Vortrags kommen nach dem Eröffnungslied, um seine Medien herum. Die Schritte lassen sich an eine beliebige Stelle ziehen, aber der Schritt **Medienanzeige einblenden** eines Programmpunkts bleibt immer hinter seinem Schritt **Medienanzeige ausblenden**, und jeder Schritt zeigt, was ein Klick darauf auf den Bildschirm im Saal bringt: die Person, die den Programmpunkt per Zoom übernimmt, oder die Medienanzeige. Die Programmpunkte sind wie im Arbeitsheft nummeriert. Ändern Sie die Programmpunkte an jedem beliebigen Tag über **Medien hinzufügen** › **Schritte für Programmpunkte per Zoom**, oder gehen Sie die ganze Einrichtung für die heutige Zusammenkunft über **Medien hinzufügen** › **Zoom für zugeschaltete Teilnehmer einrichten** erneut durch.
- ✨ **Diagnosepakete**: Wenn etwas schiefgeht, senden Sie den Entwicklern von M³ im Fenster "Über diese App" ein Diagnosepaket: Informationen über Ihr System, das Protokoll der letzten 5 Sitzungen von M³, seine Einstellungen und das, was es gerade tat. Wählen Sie, welche dieser Teile Sie senden möchten, und sehen Sie sich vorher genau an, was jeder davon enthält. M³ lässt weg, was Sie oder Ihre Versammlung identifizieren könnte, etwa Namen, Notizen, Passwörter und die Namen Ihrer Ordner und Dateien, und nur die Entwickler können das Paket sehen. Das Paket erhält einen kurzen Code: **Problem auf GitHub melden** öffnet das Formular für Fehlerberichte, in dem dieser Code, die Version von M³ und Ihr Betriebssystem bereits eingetragen sind. **Problem melden**, ebenfalls im Fenster "Über diese App", schlägt einmal pro Sitzung vor, zuerst ein Paket zu senden.

## v26.12.3

### ✨ Neue Funktionen

- ✨ **Genaue Uhrzeit**: Wenn die Uhr des Computers 30 Sekunden bis 15 Minuten nach- oder vorgeht, richtet sich M³ jetzt nach der genauen Uhrzeit, die es selbst online prüft, und informiert Sie darüber. Der Countdown bis zur Zusammenkunft, der Zusammenkunfts-Timer, die Hintergrundmusik, die Zoom-Automatisierungen und die Fernanzeige richten sich alle danach. Die Uhr des Computers selbst wird nicht geändert. Wenn sie noch mehr abweicht, ist das Datum, die Uhrzeit oder die Zeitzone falsch eingestellt: M³ informiert Sie dann darüber und richtet sich wie bisher nach der Uhr des Computers. Um immer die Uhr des Computers zu verwenden, schalten Sie **Uhrzeit korrigieren, wenn die Uhr dieses Computers falsch geht** unter **Globale Einstellungen** aus.
- ✨ **Sprachen**: M³ ist jetzt auf Japanisch, Rumänisch und Suaheli verfügbar.

## v26.12.1

### ✨ Neue Funktionen

- ✨ **Mediennotizen**: Mit einer neuen Einstellung, **Notizen zu Medienelementen**, können Sie einem beliebigen Medienelement über sein Menü eine kurze Notiz hinzufügen, etwa das Wort oder den Satz, mit dem der Redner während des öffentlichen Vortrags das Stichwort gibt, ein Bild oder ein Video zu zeigen. Die Notiz erscheint in kleinerer, kursiver Schrift unter dem Namen des Elements; wenn Sie mit der Maus darauf zeigen, wird sie vollständig angezeigt, und auch die Suche in der Medienliste findet sie. Sie ist nur für Sie bestimmt und nur in M³ zu sehen: Sie wird nie in der Medienanzeige oder in der Fernanzeige angezeigt, nie für die Namen exportierter Dateien verwendet und nie in Fehlerberichte aufgenommen, und das Element behält seinen eigenen Namen. Notizen bleiben bei ihren Elementen, wenn diese verschoben, sortiert oder erneut abgerufen werden, und wenn Sie die Einstellung ausschalten, werden sie nur ausgeblendet. Die Einstellung ist standardmäßig ausgeschaltet und befindet sich in den Einstellungen unter Schnittstelle & Verknüpfungen.
- ✨ **Zoomen/Verschieben**: Zwei neue Einstellungen helfen, ein hineingezoomtes Bild genau seitlich oder nach oben und unten zu verschieben, was beim Ziehen des Vorschaubilds schwer exakt gelingt, besonders wenn stark hineingezoomt ist. **Pfeile auf hineingezoomten Bildern anzeigen** bringt die Pfeile oben auf dem Vorschaubild eines hineingezoomten Bildes zurück, zusätzlich zum Ziehen: Klicken Sie auf einen Pfeil, um ein kleines Stück zu verschieben, oder halten Sie ihn gedrückt, um fortlaufend zu verschieben, mit der Maus oder mit dem Finger. Mit **Umschalt gedrückt halten, um hineingezoomte Bilder geradlinig zu verschieben** bewegt sich das Bild, wenn Sie beim Ziehen des Vorschaubilds Umschalt gedrückt halten, nur in die Richtung, in die Sie am meisten ziehen. Umschalt + Klick wählt weiterhin einen Bereich von Medienelementen aus, und Umschalt + Mausrad zoomt weiterhin. Beide Einstellungen sind standardmäßig ausgeschaltet und befinden sich in den Einstellungen unter Schnittstelle & Verknüpfungen.
- ✨ **Rückgängig machen in der Medienliste**: Mit einer neuen Einstellung, **Änderungen an der Medienliste rückgängig machen**, lassen sich das Ausblenden, Löschen und Verschieben von Medienelementen leicht rückgängig machen, zum Beispiel nach einem Fehlklick während einer Zusammenkunft. Nach jeder dieser Änderungen zeigt M³ einige Sekunden lang die Schaltfläche **Rückgängig** an, und Strg+Z (Cmd+Z auf dem Mac) macht die letzten Änderungen nacheinander rückgängig, bis zu den letzten 20, solange kein anderer Tag und kein anderes Profil angezeigt wird. Zum Verschieben zählt auch eine neue Reihenfolge, per Ziehen oder mit **Nach oben**/**Nach unten**, **In Abschnitt verschieben** und **Reihenfolge zurücksetzen**. In Textfeldern macht Strg+Z weiterhin die Eingabe rückgängig. Die Einstellung ist standardmäßig ausgeschaltet und befindet sich in den Einstellungen unter Schnittstelle & Verknüpfungen.
- ✨ **Medien vorbereiten**: Ein Medienelement kann jetzt im Hauptfenster von M³ vorbereitet werden, bevor es jemand sieht. **Vorbereiten** im Menü jedes Videos, jeder Audiodatei und jedes Bildes sowie die Dauer auf dem Vorschaubild eines Videos oder einer Audiodatei öffnen es in einer eigenen Ansicht, die mit einem gestrichelten grünen Rahmen als nicht live gekennzeichnet ist und aus der nichts die Medienanzeige erreicht. Sie ersetzt das Fenster zum Festlegen eigener Start- und Endzeiten. Ein Video wird dort ohne Ton abgespielt, mit einer Zeitleiste und Schaltflächen (oder den Tasten ← und →), um jeweils ein Einzelbild zurück- oder vorzuspringen. Start und Ende werden durch Ziehen der Griffe eines grünen Balkens festgelegt (das Bild folgt ihnen), mit **Hier beginnen** und **Hier enden** oder durch Eingabe genauer Zeiten, und die Ansicht zeigt an, wie lange es auf dem Bildschirm abgespielt wird. Ein Bild lässt sich dort hineinzoomen und verschieben, größer als auf seinem Vorschaubild, das sich mit anpasst, mit den Pfeilen und dem Ziehen mit Umschalt aus den neuen Einstellungen für Zoomen/Verschieben, wenn diese eingeschaltet sind. Änderungen gelten sofort, und **Änderungen rückgängig machen** stellt wieder her, was das Element beim Öffnen der Ansicht hatte. **Auf dem Bildschirm zeigen** zeigt das Element dann an, so wie seine Wiedergabeschaltfläche.

## v26.12.0

### ✨ Neue Funktionen

- ✨ **Fernanzeige**: Die Timer-Fernanzeige heißt jetzt Fernanzeige und hat einen eigenen Abschnitt in den Einstellungen. Neben dem Timer kann sie den Countdown bis zur Zusammenkunft (aus dem Zusammenkunftsplan), die Namen der Zoom-Teilnehmer, die die Hand gehoben haben, und als Beta die Bilder und Videos des Medienfensters anzeigen (das Gerät spielt sie selbst ab, stumm und im Gleichklang mit M³, bei Videos mit der verbleibenden Zeit), jeweils mit einem eigenen Schalter. Sie hält den Bildschirm des Geräts eingeschaltet, außer wenn **Bildschirm eingeschaltet lassen** in M³ ausgeschaltet ist, und ist schwarz, egal welche Farben das Timer-Fenster verwendet. Ein Tablet oder Smartphone muss jetzt gekoppelt werden, bevor es etwas sehen kann: Scannen Sie den QR-Code, den M³ anzeigt, oder öffnen Sie die Adresse und geben Sie den 6-stelligen Code ein, der sich jede Minute ändert und nur funktioniert, solange M³ ihn anzeigt. Gekoppelte Geräte werden gespeichert und können umbenannt oder entfernt werden, und eine neue Schaltfläche der Fernanzeige auf der Aktionsinsel zeigt, ob eines verbunden ist, und öffnet ihr Popup mit dem QR-Code, dem Code und den gekoppelten Geräten. An Zusammenkunftstagen öffnet M³ dieses Popup nach den Zoom-Schritten und der Liederprüfung von selbst, bis sich ein gekoppeltes Gerät verbindet. Profile, die die Timer-Fernanzeige verwendet haben, behalten sie eingeschaltet, mit demselben Port; ihr Tablet wird einmal gekoppelt.

## v26.11.6

### ✨ Neue Funktionen

- ✨ **Zoom auf dem Bildschirm im Saal**: Vor jeder Zusammenkunft fragt M³ jetzt, ob an diesem Tag jemand per Zoom einen Programmpunkt übernimmt (bei der Zusammenkunft am Wochenende, ob der Redner per Zoom zugeschaltet ist). Wenn ja, hilft M³ Ihnen, das Zoom-Fenster auf dem Bildschirm im Saal vorzubereiten, damit im Saal alle sehen können, wer per Zoom an der Reihe ist: M³ blendet die Medienanzeige kurz aus, damit Sie prüfen können, ob das Zoom-Fenster dort angezeigt wird und den ganzen Bildschirm ausfüllt, erklärt, wie Sie es andernfalls auf Vollbild schalten, blendet die Medienanzeige wieder über dem Zoom-Fenster ein, zeigt Ihnen die Schaltflächen, mit denen Sie sie aus- und einblenden, wenn das Zoom-Fenster gezeigt werden soll, und meldet schließlich, wenn alles bereit ist. Ist der Zoom Meeting Manager aktiviert, verschiebt M³ außerdem das zweite Zoom-Fenster selbst auf den Bildschirm im Saal und schaltet es auf Vollbild. Wenn Sie die Frage nicht mehr erhalten möchten, wählen Sie **Nicht mehr fragen** oder schalten Sie in den Einstellungen unter Versammlungszusammenkünfte **Hilfe beim Einrichten von Zoom für zugeschaltete Teilnehmer** aus.
- ✨ **Liederprüfung vor der Zusammenkunft**: An einem Tag mit Zusammenkunft prüft M³ jetzt die Lieder des Tages, sobald die Medien des Tages da sind, und erneut bei jeder Änderung, bis die Zusammenkunft beginnt. Ist ein Lied mehr als einmal in der Zusammenkunft, hat die Zusammenkunft am Wochenende noch kein Lied für den öffentlichen Vortrag oder wurde beim Besuch des Kreisaufsehers das Lied nach seinem Vortrag noch nicht hinzugefügt, zeigt M³ das auf einem Bildschirm über dem ganzen Fenster an. Dort führt **Anzeigen** zum Lied, **Das ist beabsichtigt** und **Diese Woche gibt es keinen öffentlichen Vortrag** sorgen dafür, dass M³ an diesem Tag nicht mehr danach fragt, und **Lied hinzufügen** öffnet die Liedauswahl für diesen Teil der Zusammenkunft. Der Bildschirm bleibt, bis Sie darauf antworten, auch wenn die Zusammenkunft beginnt. Nach **Später** fragt M³ 5 Minuten vor der Zusammenkunft noch einmal, falls etwas noch nicht behoben ist. Wenn Sie ein Lied hinzufügen, das bereits in der Zusammenkunft ist, fragt M³ jetzt zuerst nach, und der Hinweis auf Lieder, die mehr als einmal vorkommen, erscheint jetzt auch für die Zusammenkunft unter der Woche.
- ✨ **Timer für den Rat**: Eine neue Einstellung, **Rat separat messen**, misst die Minute für den Rat nach der Bibellesung und jedem Programmpunkt in "Uns im Dienst verbessern" als eigenen Programmpunkt und führt sie unter dem Programmpunkt auf, auf den sie folgt. **Nächster Teil** wechselt vom Programmpunkt des Schülers zum Rat und dann zum nächsten Programmpunkt, damit der Vorsitzende sieht, wie viel von der Minute noch übrig ist, während die Zeit des Schülers weiterhin für den Zeitbericht erfasst wird, in dem der Rat eine eigene Zeile erhält. Der Zeitplan der Zusammenkunft, die geplanten Startzeiten und die Anzeige, ob die Zusammenkunft dem Zeitplan voraus ist oder im Rückstand liegt, bleiben gleich. Sie ist standardmäßig ausgeschaltet und befindet sich in den Einstellungen unter Zusammenkunfts-Timer.

## v26.11.5

### ✨ Neue Funktionen

- ✨ **Kreisaufseherbesuch und Gedächtnismahlwoche**: Während des Besuchs des Kreisaufsehers und in der Woche des Gedächtnismahls weist ein Label neben dem Datum oben im Fenster darauf hin. Zeigen Sie mit der Maus darauf, um zu sehen, was am ausgewählten Tag anders ist, etwa dass die Zusammenkunft unter der Woche auf Dienstag verlegt wird, welche Medien M³ dann ausblendet oder welche Zusammenkunft das Gedächtnismahl ersetzt. Am üblichen Tag der Zusammenkunft unter der Woche während des Besuchs oder an dem Zusammenkunftstag, den das Gedächtnismahl ersetzt, erklärt die leere Seite jetzt, warum keine Zusammenkunft stattfindet, und bietet eine Schaltfläche, die zum Dienstag oder zum Gedächtnismahl wechselt. Im Kalender erscheinen die Zusammenkunftstage dieser Woche in der Farbe der Woche, deren Name unter ihren Daten steht.
- ✨ **Linux auf ARM**: M³ gibt es jetzt auch für Linux-Computer mit einem 64-Bit-ARM-Prozessor (arm64), etwa einen Raspberry Pi 4 oder 5 mit seinem 64-Bit-System oder einen Laptop mit Snapdragon-Prozessor unter Linux: als AppImage, das sich wie das für x86_64 selbst aktualisiert, und im Snap Store. Es ist neu, also melden Sie bitte alles, was auf Ihrem Computer nicht funktioniert.

## v26.11.4

### ✨ Neue Funktionen

- ✨ **In einen anderen Abschnitt verschieben**: Das Menü eines Medienelements hat jetzt ein Untermenü **Bewegen** mit „Nach oben“, „Nach unten“ und den anderen Abschnitten des Tages, um das Element mit einem Klick in einen anderen Abschnitt zu verschieben, statt es dorthin zu ziehen. Sind mehrere Elemente ausgewählt, sammelt **In Abschnitt verschieben** sie alle am Ende des gewählten Abschnitts; ein Abschnitt, in dem sie sich schon alle befinden, wird nicht angeboten.

## v26.11.3

### ✨ Neue Funktionen

- ✨ **Medien, die Ihr Computer nicht abspielen kann**: Einige Videos werden auf manchen Computern ohne Bild oder ohne Ton abgespielt: ein HEVC-Video auf einer Grafikkarte, die es nicht dekodieren kann, ein altes AVI- oder MPEG-4-Video oder ein Film mit AC-3- oder DTS-Ton. M³ weist Sie jetzt darauf hin, sobald es ein solches Video findet, am Medienelement und in einer Benachrichtigung, und das Bedienfeld vor der Zusammenkunft erinnert Sie daran, sodass Sie das Problem beheben können, lange bevor Sie das Video brauchen. Außerdem schlägt M³ bei einem solchen Video nicht mehr vor, die Hardwarebeschleunigung zu deaktivieren, was alles nur noch schlimmer machen würde. "Konvertieren" erstellt eine Kopie, die auf jedem Computer abgespielt werden kann, und nutzt dabei nach Möglichkeit Ihre Grafikkarte, damit M³ und die Zusammenkunft reibungslos laufen. Der Fortschritt wird am Medienelement und im Popup der Medien-Synchronisierung angezeigt, wo Sie die Konvertierung auch abbrechen können. Eine Datei, die Sie importiert haben, wird durch ihre konvertierte Kopie ersetzt; eine Datei aus Ihrem geteilten Ordner bleibt unverändert, und M³ spielt eine konvertierte Kopie ab, die auf diesem Computer gespeichert ist.

## v26.11.2

### ✨ Neue Funktionen

- ✨ **Einstellungs-PIN**: Die Einstellungen eines Profils können jetzt mit einer PIN geschützt werden, damit nichts versehentlich geändert wird. Eine PIN lässt sich unter Einstellungen > Erweitert festlegen. Sie wird auch zum Löschen des Profils benötigt. Wird sie vergessen, kann jemand, der berechtigt ist, die Einstellungen zu ändern, sie entfernen, indem er die Schritte im Benutzerhandbuch befolgt.

## v26.11.0

### ✨ Neue Funktionen

- ✨ **Timer-Fernanzeige**: Die Timerseite für das Tablet am Rednerpult hat eine optionale Fokusansicht, die in den Einstellungen eingeschaltet wird. Sie zeigt die Zeit in einem großen Fortschrittsring, der in der letzten Minute gelb und dann rot mit der Überziehungszeit (+02:18) wird, und listet daneben die Zoom-Teilnehmer auf, die die Hand erhoben haben, in der Reihenfolge, in der sie es getan haben: die ersten vier mit Namen, dazu die Anzahl der übrigen. Jede neue Hand blinkt drei Sekunden lang "Hand erhoben", und die Liste aktualisiert sich, wenn Hände hochgehen und wieder herunter. Die aktuelle Anzeige bleibt die Standardeinstellung.
- ✨ **Zoom Meeting Manager (Beta, Windows)**: Erhobene Hände können jetzt gemeldet werden, ohne die Teilnehmer steuern zu müssen. Wenn "Über Meldungen nur informieren" eingeschaltet ist (unter "Helfer für erhobene Hände" in den Einstellungen), erkennt M³ weiterhin, wer die Hand hebt, in seiner Benachrichtigung und auf der Timer-Anzeige für den Vorsitzenden, zeigt aber keine Schaltflächen, um die Stummschaltung eines Teilnehmers aufzuheben oder seine Hand zu senken: Das bleibt dem Bediener in Zoom selbst überlassen. Nützlich, wenn Zoom die Teilnehmersteuerung, die M³ benötigt, nicht anzeigt oder wenn der Bediener lieber selbst die Kontrolle behält.

## v26.10.2

### ✨ Neue Funktionen

- ✨ **Funktionsvorschläge**: Ab und zu schlägt M³ eine Funktion vor, die ein Profil noch nicht nutzt, und zwar in einem kurzen Fenster "Wussten Sie schon?", das erklärt, was sie bewirkt. M³ zeigt bei jedem Öffnen eines Profils höchstens einen Vorschlag an, niemals ab 15 Minuten vor einer Zusammenkunft bis zu deren Ende, und merkt sich jede Antwort: "Später erinnern" reiht einen Vorschlag wieder hinten ein, "Nein, danke" blendet ihn dauerhaft aus und "Keine Funktionen mehr vorschlagen" schaltet alle Vorschläge für das Profil ab. Ein "Nein" im Einrichtungsassistenten zählt ebenfalls, und die Antworten lassen sich in den Einstellungen unter "Erweitert" zurücksetzen.
- ✨ **Zoom Meeting Manager (Beta, Windows)**: M³ kann jetzt sein eigenes Fenster und das Zoom-Meetingfenster auf Ihren Bildschirmen anordnen. Zwei neue Schritte im Zoom-Einrichtungsassistenten fragen, wohin das Zoom-Meeting soll. Auf einer Karte Ihrer Bildschirme wählen Sie den Bildschirm für Zoom aus (nie den, den das Medienfenster ausfüllt) und ob Zoom ihn für sich allein hat oder sich mit M³ teilt. Anschließend ziehen Sie auf einer Zeichnung dieses Bildschirms in seiner tatsächlichen Form einen Trenner, um ihn zwischen den beiden Fenstern aufzuteilen; er rastet bei den üblichen Anteilen ein. Sobald das Zoom-Meeting geöffnet ist, öffnet M³ auf Wunsch die Teilnehmerliste von Zoom, setzt dann beide Fenster an ihren Platz und hält Zoom von da an dort: Wenn Zoom sein Fenster von selbst verschiebt oder seine Größe ändert (nach einer Bildschirmfreigabe oder wenn die Teilnehmerliste geöffnet oder geschlossen wird), setzt M³ es zurück, während ein Fenster, das Sie selbst verschieben, bis zur nächsten Zusammenkunft dort bleibt, wo Sie es hingesetzt haben. Jedes Mal, wenn M³ Zoom von sich aus verschiebt, weist eine Benachrichtigung darauf hin und lässt Sie das sofort beenden, bis M³ neu gestartet wird oder dauerhaft. Während Zoom das Medienfenster freigibt und dabei sein Meetingfenster ausblendet, öffnet M³ an dessen Stelle die Teilnehmerliste von Zoom, damit Sie weiterhin sehen, wer sich zu einem Kommentar meldet. Ist in Zoom "Meeting window view" auf "Dual window" gestellt ("Use dual monitors" in älteren Zoom-Versionen), wird das zweite Zoom-Fenster hinter dem Medienfenster im Vollbild angezeigt, sodass es sichtbar wird, wenn Sie das Medienfenster ausblenden. M³ kann die beiden Fenster auch mit der Andock-Funktion von Windows nebeneinander andocken, sodass beim Ziehen des Randes zwischen ihnen beide ihre Größe ändern. Eine Schaltfläche "Fenster anordnen" im Zoom-Popup setzt jederzeit alles wieder an seinen Platz, und die Anordnung lässt sich später in den Einstellungen unter Zoom Meeting Manager ändern. Sie wird pro Computer gespeichert, da sie von dessen Bildschirmen abhängt.

## v26.10.1

### ✨ Neue Funktionen

- ✨ **Zoom Meeting Manager (Beta, Windows)**: Eine neue Integration, die Zoom rund um jede Zusammenkunft für Sie bedient. Die Integration kann das Zoom-Meeting Ihrer Versammlung starten, wenn vor der Zusammenkunft die Hintergrundmusik beginnt. Wenn die Musik kurz vor Beginn der Zusammenkunft stoppt, tritt M³ dem Computeraudio bei, hebt die Stummschaltung des Mikrofons auf, schaltet das Video des Hosts ein und schaltet alle stumm, ohne dass sie ihre Stummschaltung selbst aufheben können. Läuft vor oder nach einer Zusammenkunft Musik, geschieht das Umgekehrte: M³ verlässt das Computeraudio, schaltet das Video des Hosts aus und erlaubt allen, ihre Stummschaltung wieder aufzuheben (mit der Bitte, dies zu tun). Außerdem kann sie das Medienfenster automatisch in Zoom freigeben, während Medien angezeigt werden, und stellt dabei sicher, dass genau das Medienfenster freigegeben wird und nie etwas anderes auf Ihrem Bildschirm. Eine neue Zoom-Schaltfläche in der Aktionsinsel zeigt an, ob ein Zoom-Meetingfenster gefunden wurde, und ermöglicht es Ihnen, diese Schritte manuell auszuführen. Ein Einrichtungsassistent, der beim Aktivieren der Option angeboten wird (bei der Erstkonfiguration wird er unter Windows jetzt anstelle der Bildschirmfreigabe per Tastenkürzel angeboten) und jederzeit über die Zoom-Schaltfläche oder die Einstellungen verfügbar ist, prüft Ihr Zoom, lernt die Namen der Mikrofon- und Kamera-Schaltflächen in Ihrer Sprache und probiert jeden Schritt gemeinsam mit Ihnen aus. Beim Start prüft M³ außerdem, ob alles funktioniert, was es in Zoom automatisiert, und öffnet dazu an Zusammenkunftstagen bei Bedarf in den eineinviertel Stunden vor Beginn das Meeting (sind bereits andere im Meeting, schaut M³ nur nach, ohne etwas anzuklicken); funktioniert etwas nicht, informiert M³ Sie darüber und pausiert seine Zoom-Automatisierungen, bis es neu gestartet wird oder eine erneute Prüfung erfolgreich ist, damit während der Zusammenkunft nichts schiefgeht. Diese Prüfung ist standardmäßig aktiviert und kann in den Einstellungen deaktiviert werden. Sobald einer dieser Schritte erfolgreich ist, werden die passenden Erinnerungen in den Checklisten vor und nach der Zusammenkunft in den schnellen Aktionen für Zusammenkünfte für Sie abgehakt und als "Automatisch in Zoom erledigt" markiert. Da die Integration nicht zusammen mit der Bildschirmfreigabe per Tastenkürzel verwendet werden kann, weisen die Einstellungen bei der jeweils nicht verfügbaren Option darauf hin und nennen die Option, die deaktiviert werden muss. Die Integration funktioniert unabhängig von der Sprache, in der Zoom eingestellt ist, und erfordert außer Zoom selbst keine weitere Installation.

- ✨ **Zusammenkunfts-Timer**: Benutzerdefinierte Programmpunkte können jetzt auch an Zusammenkunftstagen hinzugefügt werden – für Berichte der Leitenden Körperschaft, Sonderprogramme und alles andere, was nicht im regulären Programm steht. Die Zeit jedes dieser Programmpunkte wird wie bei jedem anderen Programmpunkt gemessen, und Name und Dauer lassen sich im Timer-Popup oder in der Liste der Programmpunkte ändern.

- ✨ **Zusammenkunfts-Timer**: Schnellerer Zugriff auf den Timer. Wenn Sie mit der Maus über die Timer-Schaltfläche in der Aktionsinsel fahren, werden jetzt der laufende Programmpunkt sowie die Schaltflächen Start, Pause, Stopp und Nächster Teil angezeigt, ohne dass das Popup geöffnet wird (eine Einstellung, standardmäßig aktiviert). Mit einer neuen Einstellung bleiben außerdem die gesamte Liste der Programmpunkte und die Timer-Steuerung in einem am rechten Rand des Hauptfensters angedockten Bereich stets im Blick.

- ✨ **Zusammenkunfts-Timer**: Eine neue Countdown-Anzeige "Analoge Uhr mit Zeitbogen" zeigt die verbleibende Zeit eines Programmpunkts als Sektor auf einem analogen Zifferblatt an, vom Minutenzeiger bis zum geplanten Ende, sodass ein Blick genügt, um sowohl die Uhrzeit als auch die Restzeit zu sehen. Überzogene Zeit wird als roter Sektor angezeigt. Die Anzeige funktioniert auch für den Countdown vor der Zusammenkunft und im Hochzählmodus.

- ✨ **Zusammenkunfts-Timer**: Der Countdown vor der Zusammenkunft ist jetzt mit "Zusammenkunft startet in" beschriftet, und die Timer-Anzeige zeigt den Namen des laufenden Programmpunkts, sodass "4:59" nicht mehr mit der Uhrzeit verwechselt werden kann.

- ✨ **Zusammenkunfts-Timer**: Die aufgezeichneten Zeiten eines Tages lassen sich nach einer Bestätigung im Timer-Popup oder im angedockten Bereich auf einmal löschen.

- ✨ **Zoom Meeting Manager (Beta, Windows)**: Ein neuer Helfer für erhobene Hände. Während einer Zusammenkunft achtet M³ in der Teilnehmerliste von Zoom auf erhobene Hände. Wenn jemand die Hand hebt, kann der Bediener über eine Benachrichtigung in M³ mit einem Klick die Stummschaltung dieses Teilnehmers aufheben und ihn, sobald er fertig gesprochen hat, mit einem weiteren Klick wieder stummschalten und seine Hand senken; die Zoom-Schaltfläche auf der Aktionsinsel listet die erhobenen Hände mit denselben Schaltflächen auf. Jede Aktion wirkt anhand des genauen Namens auf die Zeile genau dieses Teilnehmers in Zoom, und haben zwei Teilnehmer denselben Namen, lässt M³ beide unberührt. Ist der Zusammenkunfts-Timer aktiviert, erscheint für den Vorsitzenden außerdem eine große Hand mit dem Namen des Teilnehmers auf der Timer-Anzeige, die sich auch manuell über das Timer- oder Zoom-Popup einblenden lässt. Wie Zoom erhobene Hände in Ihrer Sprache kennzeichnet, lernt M³ mit einer einzigen Schaltfläche (sie hebt und senkt Ihre eigene Hand), die auch in der Einrichtungshilfe angeboten wird.

- ✨ **Zusammenkunfts-Timer**: Eine neue, optionale Timer-Fernanzeige. Ist sie aktiviert, stellt M³ die Timer-Anzeige als reine Ansicht auf einer Webseite im lokalen Netzwerk bereit, sodass ein Tablet oder Smartphone am Rednerpult dem Redner die verbleibende Zeit anzeigen kann, ohne dass sie auf dem Bildschirm für die Versammlung oder in einer Zoom-Freigabe erscheint. Die Seite folgt dem Timer in Echtzeit (Programmpunkte, Countdown vor der Zusammenkunft, Uhr, Überziehungsfarben, Handzeichen-Hinweis), und die gesamte Steuerung bleibt in M³. Die aufzurufenden Adressen werden im Timer-Popup angezeigt, zusammen mit einer Schaltfläche zum Kopieren.

- ✨ **Einrichtungsassistent**: Der Einrichtungsassistent fragt jetzt, ob Sie Dateien für die Zusammenkünfte in einer Cloud-Speicher-App wie Dropbox, OneDrive, iCloud Drive oder Google Drive aufbewahren. Falls ja, hilft er Ihnen, dort einen geteilten Ordner auszuwählen, und zeigt, wie das funktioniert: M³ legt für jede bevorstehende Zusammenkunft einen Ordner an, der nach ihrem Datum benannt ist, und die darin abgelegten Dateien werden dieser Zusammenkunft automatisch hinzugefügt, auf jedem Computer, der den Ordner verwendet.

## v26.9.0

### ✨ Neue Funktionen

- ✨ **Schnelle Aktionen vor/nach Zusammenkünften**: Ein neues Bedienfeld mit großen Schaltflächen unterstützt Sie in der Zeit vor und direkt nach jeder Zusammenkunft – mit einem Live-Countdown, Starten/Stoppen der Hintergrundmusik mit einem Klick, Starten/Stoppen der Aufnahme und einer Checkliste pro Versammlung, die in Kategorien gegliedert ist und in den Einstellungen bearbeitet werden kann. Das Bedienfeld vor der Zusammenkunft schließt sich automatisch, sobald die Zusammenkunft beginnt und die Checkliste abgehakt ist (oder nach einer kurzen Wartezeit), und kann jederzeit manuell geschlossen werden.

## v26.8.0

### ✨ Neue Funktionen

- ✨ **Neugestaltung der gesamten App**: Eine umfassende Überarbeitung von Optik und Bedienung in den Dialogen, der Medienliste und ihrer Kopfzeile, den Einstellungen und dem Einrichtungsassistenten. Der Einrichtungsassistent stellt jetzt eine Frage pro Bildschirm und zeigt einen Fortschrittsbalken an. Alle Eingabeaufforderungen wurden durch einen einheitlichen Dialog im Design der App ersetzt, und die Auswahl von PDF-Seitenbereichen (beim Import von Publikationen und per Drag-and-Drop) erfolgt jetzt über ein Raster mit Miniaturansichten statt über ein Freitextfeld. Neue Schnellstart-Tour hinzugefügt, die nach Abschluss des Einrichtungsassistenten angezeigt wird. Außerdem enthalten: ein aufgefrischtes Design für Karten und Kopfzeilen mit an den dunklen Modus angepassten Schatten sowie mehrere Kontrastkorrekturen im dunklen Modus (Beschriftungen fokussierter Felder, Prozentanzeige des Download-Fortschritts).
- ✨ **Einstellungsseite**: Neu aufgebaut mit einem zweispaltigen Layout und einem neuen Abschnitt "Globale Einstellungen", in den die Schalter für automatische Updates und Beta-Updates aus dem Dialog "Über diese App" verschoben wurden (der jetzt nur noch Informationen anzeigt).
- ✨ **Schaltfläche "Mehr Medien hinzufügen"**: Einstellung hinzugefügt, mit der Sie genau festlegen können, in welchen Abschnitten der Zusammenkunft die Schnellzugriffsschaltfläche "Mehr Medien hinzufügen" angezeigt wird, sowie eine Einstellung für einen Kompaktmodus (nur Symbol).
- ✨ **Medienliste**: Elemente zeigen beim Hinzufügen jetzt Ladeplatzhalter an, statt leer zu erscheinen, Mediengruppen zeigen in ihrem Badge die Anzahl ausgeblendeter Elemente an (z. B. "9 Elemente (2 versteckt)"), Elemente innerhalb einer Gruppe lassen sich per Drag-and-Drop neu anordnen, und bei sehr schmalen Fenstern werden Elemente zu kompakten Chips mit Tooltip zusammengefasst, statt die Zeile zu überladen.

## v26.7.7

### ✨ Neue Funktionen

- ✨ **Qualität der Medienvorschau**: Die Medienvorschau rendert Videobilder jetzt über ein Canvas mit hochwertiger Verkleinerung, wodurch gezackte bzw. unscharfe Vorschauen behoben werden (besonders bei textlastigen Inhalten wie Liedern). Außerdem schaltet sich die Vorschau automatisch ab, wenn sie bei einem Video wiederholt Abweichungen in der Wiedergabe korrigieren muss; mit einem Klick lässt sie sich wieder einschalten.

## v26.7.6

### ✨ Neue Funktionen

- ✨ **Ausschluss von Videos im Versammlungsbibelstudium**: Einstellung hinzugefügt, um Videos aus bestimmten Publikationen beim Versammlungsbibelstudium auszuschließen (standardmäßig das Buch **Geh mutig deinen Weg mit Gott**), mit einer durchsuchbaren Publikationsauswahl.
- ✨ **Seitenzahlen der Dokumente**: Die Listen unter "Medien aus Publikationen" und beim JWPUB-Import zeigen jetzt nach dem Titel die Seitenzahl jedes Dokuments an (bzw. die Seitenzahlen, wenn es mehrere Seiten umfasst). Das kann Ihnen helfen, bestimmte Medien schnell zu finden, wenn Sie die Seitenzahl kennen, auf der sie vorkommen.

## v26.7.4

### ✨ Neue Funktionen

- ✨ **Wiederherstellung fehlender Medien**: Medienelemente, deren lokale Datei fehlt (z. B. weil sie durch das automatische Leeren des Caches gelöscht oder manuell entfernt wurde), zeigen jetzt eine deaktivierte Wiedergabeschaltfläche, den Hinweis "fehlt" mit dem Namen der zu suchenden Datei sowie die neue Aktion "Datei finden", um das Element wieder mit einer Datei auf dem Datenträger zu verknüpfen.
- ✨ **Kompatibilitätswarnung**: Schließbares Banner hinzugefügt, das Benutzer von bald nicht mehr unterstützten Kombinationen aus Betriebssystem und Architektur (macOS 12 Monterey und Windows 32-Bit) auffordert, ihr System zu aktualisieren, bevor künftige App-Updates eine neuere Systemversion voraussetzen.

## v26.7.0

### ✨ Neue Funktionen

- ✨ **Verknüpfte Audiowiedergabe**: Unterstützung für die Wiedergabe von Audio aus einer Datei zusammen mit dem Video aus einer anderen Datei hinzugefügt. Das kann nützlich sein, um Video-Diashows mit Begleitmusik abzuspielen.
- ✨ **Anordnung überwachter Medien**: Dauerhafte Speicherung der Medienelemente und der Abschnittsreihenfolge für überwachte Ordner hinzugefügt. Dadurch wird die Medienliste auch dann gleich angezeigt, wenn der überwachte Ordner zwischen mehreren Geräten synchronisiert wird.

## v26.6.1

### ✨ Neue Funktionen

- ✨ **Medienvorschau**: Live-Medienvorschau als Overlay hinzugefügt, die in den Einstellungen oder im Anzeige-Popup ein- und ausgeschaltet werden kann.
- ✨ **Medien suchen**: Schnellsuchfeld in der Medienliste hinzugefügt, mit dem Sie Medien schnell nach Titel finden können. Verwenden Sie dazu einfach das übliche Tastenkürzel für die Suche (Strg+F oder Cmd+F).
- ✨ **Einstellungen filtern**: Filterfeld auf der Einstellungsseite hinzugefügt, mit dem Sie Einstellungen nach Stichwort oder Kategorie finden können. Klicken Sie dazu einfach oben rechts auf der Einstellungsseite auf die Schaltfläche "Suche" oder verwenden Sie das übliche Tastenkürzel für die Suche (Strg+F oder Cmd+F).
- ✨ **Warnung bei laufender Hintergrundmusik**: Warnmeldung hinzugefügt, wenn Medien gestartet werden, während Hintergrundmusik läuft. Benutzer können die Hintergrundmusik direkt über die Benachrichtigung stoppen.

## v26.6.0

### ✨ Neue Funktionen

- ✨ **Timer**: Analoge Anzeigemodi und Status für den Zeitbericht hinzugefügt.
- ✨ **Profile**: Import und Export der Profileinstellungen in den erweiterten Einstellungen und im Einrichtungsassistenten hinzugefügt.
- ✨ **Medienfenster**: Unterstützung für das automatische Ausblenden des Medienfensters nach der Wiedergabe hinzugefügt, wenn es zu Beginn ausgeblendet war. Das ist zum Beispiel praktisch, wenn ein per Video zugeschalteter Redner Bilder zeigen möchte.

## v26.5.0

### ✨ Neue Funktionen

- ✨ **PDF-Import**: Neuer PDF-Import im Dialog "Medien aus Publikationen" hinzugefügt, mit dem die PDF-Version einer Publikation bei Bedarf automatisch als einzelne Bilder importiert werden kann.

## v26.4.8

### ✨ Neue Funktionen

- ✨ **JW Stream**: JW Stream zur Liste der Websites hinzugefügt, die gespiegelt werden können.

## v26.4.0

### ✨ Neue Funktionen

- ✨ **Zusammenkunfts-Timer**: Neuer Zusammenkunfts-Timer hinzugefügt. Er ist optional und kann bei Bedarf in den erweiterten Einstellungen aktiviert werden. Der Timer kann dem Medienverantwortlichen helfen, die für die Programmpunkte benötigte Zeit im Blick zu behalten, oder die Zeit des aktuellen Programmpunkts auf einem eigenen Bildschirm anzeigen, den nur der Redner sieht.

## v26.3.0

### ✨ Neue Funktionen

- ✨ **Gedächtnismahl-Medien**: Das automatische Abrufen der Gedächtnismahl-Medien ist jetzt keine Beta-Funktion mehr! Die App lädt das Willkommensvideo zum Gedächtnismahl und das während des Gedächtnismahls anzuzeigende Bild automatisch herunter, sofern sie in der eingestellten Sprache verfügbar sind.
- ✨ **Wiedergabegeschwindigkeit**: Steuerung der Wiedergabegeschwindigkeit mit visueller Anzeige und der Möglichkeit zum manuellen Zurücksetzen hinzugefügt. Diese Funktion ist nur sichtbar, wenn sie in den erweiterten Einstellungen aktiviert ist.
- ✨ **Pinyin-Lieder**: Schalter hinzugefügt, um bei Zusammenkünften in chinesischer Sprache Lieder durch Pinyin-Versionen zu ersetzen.

## v26.2.0

### ✨ Neue Funktionen

- ✨ **Speicherplatzprüfung**: Funktion hinzugefügt, um zu überwachen und zu benachrichtigen, wenn der Speicherplatz knapp wird.

## v26.1.5

### ✨ Neue Funktionen

- ✨ **Gedächtnismahl-Medien**: Ruft automatisch das Gedächtnismahl-Banner und das Intro-Video in unterstützten Sprachen ab, wenn das Gedächtnismahl-Datum ausgewählt ist.

## v26.1.0

### ✨ Neue Funktionen

- ✨ **Automatische Synchronisierung der Zusammenkunftspläne**: Funktion hinzugefügt, Zusammenkunftstage und -zeiten automatisch mit der offiziellen Website zu synchronisieren. Diese Funktion ist standardmäßig aktiviert und kann in den erweiterten Einstellungen manuell ausgelöst oder deaktiviert werden.
- ✨ **Zukünftige Planänderungen**: Die App berücksichtigt nun zukünftige Planänderungen beim Erstellen einer Versammlung über die Website-Suche, falls verfügbar.
- ✨ **Gemeinsamer Cache für maschinenweite Installationen**: Maschinenweite Installationen teilen sich nun standardmäßig einen gemeinsamen Datenordner, was Speicherplatz und Bandbreitennutzung über mehrere Benutzer auf demselben Computer hinweg optimiert.

## v25.12.2

### ✨ Neue Funktionen

- ✨ **Zoom-/Schwenk-Schaltflächen**: Möglichkeit hinzugefügt, Zoom- und Schwenk-Schaltflächen für eine kontinuierliche Anpassung gedrückt zu halten.

## v25.12.0

### ✨ Neue Funktionen

- ✨ **Kontextmenü für Mehrfachauswahl**: Unterstützung für Rechtsklick-Menüaktionen hinzugefügt, wenn mehrere Medienelemente ausgewählt sind.
- ✨ **Tastenkürzel**: `Strg/Cmd+A` zum Auswählen aller Medien, `H` zum Ausblenden ausgewählter Medien und `Umschalt+Oben/Unten` für die Tastaturnavigation hinzugefügt.
- ✨ **Einstellungen für Wachtturm-Studienvideos**: Einstellung hinzugefügt, um zusätzliche Wachtturm-Studienvideos auszuschließen.
- ✨ **Einklappbare Abschnitte**: Möglichkeit hinzugefügt, Abschnitte an Tagen ohne Zusammenkunft für eine übersichtlichere Ansicht einzuklappen.
- ✨ **JW Events Website**: Möglichkeit hinzugefügt, die JW Events Website zusätzlich zur offiziellen Hauptwebsite zu präsentieren.
- ✨ **Anpassung des Playlist-Imports**: Möglichkeit hinzugefügt, das Präfix anzupassen, das Medienelementen beim Importieren von JW-Playlists hinzugefügt wird.
- ✨ **Navigation bei Website-Spiegelung**: Schalter hinzugefügt, um nach dem Stoppen der Website-Spiegelung automatisch zur Medienliste zu navigieren.
- ✨ **OBS-Aufnahmesteuerung**: Möglichkeit hinzugefügt, OBS-Aufnahmen zu steuern.
- ✨ **Jahrestext-Vorschau**: Möglichkeit hinzugefügt, den Jahrestext des nächsten Jahres ab Dezember jeden Jahres in der Vorschau anzuzeigen.
- ✨ **Update-Benachrichtigungen**: Warnmeldungen hinzugefügt, wenn eine Beta-Version ausgeführt wird oder Updates deaktiviert sind, sowie verbesserte Anzeige des Update-Download-Fortschritts.
- ✨ **Hardwarebeschleunigungs-Einstellungen**: Option hinzugefügt, die Hardwarebeschleunigung bei Bedarf dauerhaft zu deaktivieren.

## v25.11.0

### ✨ Neue Funktionen

- ✨ **JWPUB-Medienauswahl**: Möglichkeit hinzugefügt, einzelne Medien aus JWPUB-Dateien auszuwählen.
- ✨ **Medienfenster automatisch fokussieren**: Optionale Einstellung hinzugefügt, um das Medienfenster nach der Zoom-Bildschirmfreigabe automatisch zu fokussieren.
- ✨ **Cursor-Overlay für TV-Anzeige**: Verbessertes Cursor-Overlay im Website-Fenster für bessere Sichtbarkeit des Mauszeigers auf TV-Bildschirmen.
- ✨ **Zusammenkunftsaufnahme**: Neue Funktion zur Aufnahme von Zusammenkünften hinzugefügt, um eine externe Aufnahme-App zu steuern.
- ✨ **Website-Suche**: Möglichkeit hinzugefügt, mithilfe der intelligenten Suche auf der Website nach Medien oder Publikationen zu suchen.
- ✨ **Einfacher manueller Import von Publikationen**: Funktion hinzugefügt, um Publikationen wie Zeitschriften, Bücher, Programme und Einladungen einfach von der offiziellen Website zu importieren.
- ✨ **Verbesserungen für Gebärdensprache**: Bestätigung vor dem Abspielen ganzer Dateien für Gebärdensprachen und Unterstützung für die Auswahl mehrerer Clips hinzugefügt, z. B.
- ✨ **Clip-Navigation**: Daueranzeige zu Clip-Listenelementen hinzugefügt und Clip-Navigation verbessert.
- 🛠️ **Medienanzeige**: Sichergestellt, dass die Medienanzeige sichtbar wird, wenn die Wiedergabe beginnt, auch wenn sie zuvor ausgeblendet war.

## v25.10.1

### ✨ Neue Funktionen

- ✨ **Einrichtungsassistent – Zoom-Schritt**: Zoom-Integrationsschritt zum Einrichtungsassistenten für eine einfachere Erstkonfiguration hinzugefügt.
- ✨ **Verbesserungen bei der Bildschirmauswahl**: Zeigt eine genaue visuelle Darstellung aller Bildschirme sowie die aktuelle Größe und Position des Hauptfensters im Anzeige-Popup an. Dies erleichtert die Auswahl des richtigen Bildschirms, auf dem das Medienfenster angezeigt werden soll.
- ✨ **Präferenz für Medienfenster**: Die App merkt sich nun den bevorzugten Bildschirm, auf dem das Medienfenster angezeigt werden soll, falls vom Benutzer angegeben.

## v25.10.0

### ✨ Neue Funktionen

- ✨ **Wiedergabe pausiert beginnen**: Neue Einstellung hinzugefügt, die es ermöglicht, die Wiedergabe pausiert zu beginnen. Dies kann für AV-Operatoren nützlich sein, um ihr Setup vorzubereiten (z. B. Starten der Zoom-Freigabe), bevor die Medienwiedergabe im Medienfenster beginnt.
- ✨ **Update-Benachrichtigungen**: Benutzer werden nun durch ein In-App-Banner über Updates benachrichtigt, das es dem Benutzer auch ermöglicht, Updates sofort zu installieren, anstatt auf den nächsten Neustart der App zu warten.
- ✨ **Benutzerdefinierte Ereignisse**: Optionale Ereignis-Hooks hinzugefügt, die Tastenkürzel auslösen können, wenn bestimmte Ereignisse erkannt werden. Dies kann für AV-Operatoren nützlich sein, um Aktionen automatisch außerhalb der App auszuführen. Zum Beispiel könnten intelligente Lichter vor und nach dem Abspielen von Medien in Auditorien, in denen Projektoren verwendet werden, ein- und ausgeschaltet werden; oder ein Skript kann ausgeführt werden, nachdem das letzte Lied einer Zusammenkunft gespielt wurde, um verschiedene Aktionen in einem Zoom-Meeting zu automatisieren.

## v25.9.1

### ✨ Neue Funktionen

- ✨ **Medienfenster immer im Vordergrund & Vollbildverhalten**: Verhalten "Immer im Vordergrund" für das Medienfenster behoben und verbessert, passt sich dynamisch basierend auf dem Vollbildstatus an.
- ✨ **Einstellung für Datumsanzeigeformat**: Benutzereinstellung zur Konfiguration eines Datumsanzeigeformats hinzugefügt.
- ✨ **Medien-Überblendung**: Überblendungsübergänge für die Medienanzeige implementiert, anstelle der abrupten Schwarzblende, die zuvor vorhanden war.
- ✨ **Automatischer Musikstopp**: Der automatische Stopp der Hintergrundmusik verhält sich jetzt gleich, egal ob die Musik automatisch gestartet wurde oder nicht
- ✨ **macOS-Klick-Durchgriff auf inaktive Fenster**: Mausklick-Durchgriff auf das Hauptfenster für macOS aktiviert, was die Steuerung der App erleichtern sollte, auch wenn sie nicht fokussiert ist.

## v25.9.0

### ✨ Neue Funktionen

- ✨ **Verbesserungen am Download-Popup**: Aktualisieren-Schaltfläche und Download-Gruppierung nach Datum im Download-Popup hinzugefügt.
- ✨ **Erinnerung an die Reihenfolge angesehener Medien**: Erinnerung an die Abschnittsreihenfolge für angesehene Medienelemente hinzugefügt.

## v25.8.3

### ✨ Neue Funktionen

- ✨ **Überblendungen für Medienfenster**: Neue erweiterte Einstellung hinzugefügt, um das Medienfenster ein- und auszublenden, was weichere visuelle Übergänge bietet.
- ✨ **Bilddauersteuerung und Fortschrittsverfolgung**: Bilddauersteuerung und Fortschrittsverfolgungsfunktionen für wiederholte Abschnitte hinzugefügt.

## v25.8.1

### ✨ Neue Funktionen

- ✨ **Benutzerdefinierte Medienabschnitte**: Vollständiges System zum Erstellen, Bearbeiten und Verwalten von benutzerdefinierten Medienabschnitten mit Farbanpassung und Drag-and-Drop-Sortierung.
- ✨ **Medienteiler**: Titel-Teiler innerhalb von Medienlisten für eine bessere Organisation mit Optionen für die Positionierung oben/unten hinzufügen.
- ✨ **Abschnitts-Wiederholungsmodus**: Kontinuierliche Wiedergabe innerhalb bestimmter Abschnitte für nahtlose Medienschleifen aktivieren.
- ✨ **Zoom-Integration**: Automatische Koordinierung des Starts/Stopps der Bildschirmfreigabe mit der Medienwiedergabe.

## v25.7.0

### ✨ Neue Funktionen

- Keine neuen Funktionen in dieser Version!

## 25.6.0

### ✨ Neue Funktionen

- ✨ **Einstellung für getaktete Verbindung**: Neue Einstellung hinzugefügt, um die Bandbreitennutzung bei getakteten Verbindungen zu reduzieren.
- ✨ **Verbesserte Handhabung von gestreamten Medien**: Bessere Unterstützung für gestreamte Medien, Reduzierung von latenzbedingten Problemen.

## 25.5.0

### ✨ Neue Funktionen

- 🖼️ **OBS-Verzögerungsoption für Bilder**: OBS Studio-Einstellung hinzufügen, um Szenenwechsel bei der Anzeige von Bildern zu verzögern und Übergänge zu verbessern.
- 🔊 **Unterstützung für `.m4a`-Audioformat**: Kompatibilität für `.m4a`-Audiodateien hinzugefügt, um unterstützte Medientypen zu erweitern.

## 25.4.0

### ✨ Neue Funktionen

- 🇵🇭 **Neue Sprache: Tagalog**: Unterstützung für Tagalog hinzugefügt, um die Mehrsprachigkeit der App zu erweitern.
- 🎞️ **Unterstützung des `.m4v` Videoformats**: Unterstützt nun die Wiedergabe von `.m4v` Dateien, um die Medienkompatibilität zu verbessern.

## 25.3.1

### ✨ Neue Funktionen

- 🌏 **Neue Sprache: Koreanisch**: Unterstützung für die koreanische Sprache hinzugefügt, um die Zugänglichkeit für mehr Benutzer zu erweitern.

## 25.3.0

### ✨ Neue Funktionen

- 🎵 **Hintergrundmusik mit Videos**: Ermöglicht Hintergrundmusik weiter abzuspielen, während Videos angezeigt werden.
- 🎥 **Kamera-Feed für Gebärdensprachmedien**: Möglichkeit hinzufügen, einen Kamera-Feed im Medienfenster speziell für Gebärdensprachnutzer anzuzeigen.
- 📅 **Automatisches Gedächtnismahl-Datum & Hintergrund**: Das Gedächtnismahl-Datum automatisch erkennen und festlegen sowie das Gedächtnismahl-Hintergrundbild vorbereiten.
- 📜 **Versionshinweise in der App anzeigen**: Versionshinweise direkt in der Anwendung anzeigen, damit Benutzer Änderungen nach einem Update leicht überprüfen können.

## 25.2.1

### ✨ Neue Funktionen

- 🔄 **Erneute Verbindungsversuche mit OBS**: Möglichkeit eingeführt, bei Bedarf manuell eine erneute Verbindung zu OBS zu erzwingen.
- 🗑 **Automatische Bereinigung alter Export-Datumsordner**: Veraltete Datumsordner des Exports werden automatisch entfernt, damit der Speicher übersichtlich bleibt.

## 25.2.0

### ✨ Neue Funktionen

- 🌍 **Standardmäßig die Systemsprache verwenden**: Automatische Erkennung und Verwendung der Systemsprache für ein persönlicheres Nutzungserlebnis.
- 🏷 **Tags für exportierte Medien**: Exportierte Mediendateien erhalten Metadaten-Tags für eine bessere Organisation.
- 🔄 **Automatisches Downgrade von Beta- auf stabile Versionen**: Ermöglicht bei Bedarf automatische Downgrades von Beta-Versionen auf stabile Versionen.
- 🌐 **Neueste MEPS-Sprachindizes abrufen**: Die aktuellsten MEPS-Sprachindizes werden direkt von der offiziellen Website abgerufen, damit die Sprachunterstützung immer auf dem neuesten Stand ist.

## 25.1.0

### ✨ Neue Funktionen

- 📅 **Vergangene Tage öffnen**: Ermöglicht das Öffnen vergangener Tage der aktuellen Woche, was nützlich ist, wenn die Zusammenkunft auf einen späteren Tag in der Woche verlegt wird.
- 🛑 **Fehlerbanner für OBS Studio**: Fehlerbanner hinzugefügt, das an Tagen mit Zusammenkunft erscheint, wenn OBS Studio nicht verbunden ist, damit Benutzer gewarnt werden.
- 📚 **Medien nach Publikation gruppieren**: Medien, die aus derselben Publikation stammen, werden zusammengefasst, für eine aufgeräumtere und übersichtlichere Medienansicht.
- 🎵 **Warnung bei doppelten Liedern**: Zeigt eine Warnung an, wenn Lieder in der Medienliste für die Zusammenkunft am Wochenende mehrfach aufgeführt sind.
- 🔄 **Vorausplanung von Programmänderungen**: Ermöglicht die Planung zukünftiger Änderungen am Zusammenkunftsprogramm, was bei jährlichen Programmänderungen oder beim Besuch des Kreisaufsehers in einer Nachbarversammlung nützlich ist.

## 24.11.0

### ✨ Neue Funktionen

- 🖥️ **Website-Präsentation unter macOS**: Die Präsentation der Website wird jetzt unter macOS unterstützt 🚀
- ⌨️ **Tastenkürzel für die Wiedergabe**: Tastenkürzel zum Stoppen, Pausieren und Fortsetzen der Medienwiedergabe eingeführt 🚀
- 🌐 **Benutzerdefinierte Download-Adresse für Medien**: Möglichkeit hinzugefügt, die Webadresse festzulegen, von der Medien heruntergeladen werden sollen 🚀
- 🎬 **Sofortige OBS-Szenenauswahl**: Sofortige Szenenauswahl für OBS Studio hinzugefügt und die Szenenauswahl in den Einstellungen überarbeitet
- 📖 **Weitere Sprachen für die Dokumentation**: Dokumentations-Website um weitere Sprachen erweitert

## 24.10.10

### ✨ Neue Funktionen

- ⌨️ **Tastenkürzel für die Mediennavigation**: Tastenkürzel hinzugefügt, um zum nächsten/vorherigen Medienelement zu wechseln
- 🖱️ **Rechtsklick-Menü für Medienelemente**: Rechtsklick-Menü für Medienelemente hinzugefügt, um sie auszublenden und umzubenennen
- ✂️ **Import gekürzter JWL-Playlists**: Gekürzte Videozeiten werden in importierten JWL-Playlists jetzt berücksichtigt

## 24.10.9

### ✨ Neue Funktionen

- 🗑️ **Zusätzliche Medien eines Tages löschen**: Option hinzugefügt, um alle zusätzlichen Mediendateien für den aktuell ausgewählten Tag zu löschen
