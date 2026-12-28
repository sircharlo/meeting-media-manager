# Datenschutzerklärung {#privacy-policy}

Gültig ab: 26. Dezember 2026

Meeting Media Manager (M³) ist eine kostenlose Open-Source-App, die von Freiwilligen entwickelt wird. Diese Datenschutzerklärung beschreibt, welche Daten M³ verarbeitet und wohin sie gelangen. Sie gilt für jede Version von M³: die Installationsprogramme und die portable Version von dieser Website sowie die Versionen im Microsoft Store und im Snap Store.

**Kurz gesagt:** M³ hat keine Konten, keine Werbung und keine Werbe- oder Marketing-Tracker. Ihre Einstellungen und Medien bleiben auf Ihrem Computer. Um Probleme zu finden und zu beheben, sendet M³ seinen Entwicklern Diagnosedaten: Fehlerberichte sowie Informationen zu jeder Sitzung und dazu, wie schnell M³ läuft. M³ setzt alles daran, dabei wegzulassen, was Sie oder Ihre Versammlung identifizieren könnte, und Ihre IP-Adresse wird nicht gespeichert.

## Was auf Ihrem Computer bleibt {#on-your-computer}

M³ speichert Folgendes in seinem Datenordner auf Ihrem Computer:

- die Einstellungen jeder Versammlung oder Gruppe, etwa ihr Name, ihr Zusammenkunftsplan, ihre Sprache und ihre Integrationen;
- die Medien und Publikationen, die M³ herunterlädt, und die Medien, die Sie hinzufügen;
- das Passwort für OBS Studio, falls Sie OBS Studio verwenden. M³ verschlüsselt es mit dem Passwortspeicher Ihres Betriebssystems, wenn dieser verfügbar ist; wenn nicht, speichert M³ es als Klartext und teilt Ihnen das mit;
- Ihre Einstellungen für die Zoom-Integration, falls Sie sie verwenden;
- ein Protokoll dessen, was M³ in seinen letzten 5 Sitzungen getan hat, für Diagnosepakete (siehe unten). M³ lässt darin die Namen Ihrer Ordner und Dateien, die Webadressen, die es nicht selbst verwendet, sowie den Namen Ihres Computers und Ihren Benutzernamen weg.

Fehlerberichte enthalten einige dieser Einstellungen (siehe unten), aber nie diejenigen, die Sie oder Ihre Versammlung identifizieren könnten.

Wenn Sie das Bild einer Kamera im Medienfenster zeigen (eine Option für Gebärdensprachversammlungen), wird es nur angezeigt: M³ nimmt es nicht auf, speichert es nicht und sendet es nicht. Die Vorschau des Medienfensters, die M³ Ihnen anzeigt, wird auf Ihrem Computer erfasst und ebenfalls weder gespeichert noch gesendet.

Sie können all dies jederzeit löschen, indem Sie den Datenordner von M³ löschen. Unter Windows wird er auch beim Deinstallieren von M³ gelöscht. Die Version aus dem Snap Store behält ihn, wenn Sie sie deinstallieren, es sei denn, Sie weisen sie an, ihn nicht zu behalten (`snap remove --purge`).

## Diagnosedaten {#error-reports}

M³ sendet Diagnosedaten an [Sentry](https://sentry.io), den Dienst, den seine Entwickler nutzen, um Fehler zu finden und zu beheben.

**Fehlerberichte**, wenn in M³ etwas schiefgeht. Ein Bericht kann Folgendes enthalten:

- den Fehler und die Stelle im Code von M³, an der er aufgetreten ist;
- die Version von M³ und wie Sie M³ installiert haben, Ihr Betriebssystem und dessen Version, Ihre Sprache und Zeitzone sowie grundlegende Informationen über Ihre Hardware, etwa Ihre Grafikkarte;
- die Schritte, die zu dem Fehler geführt haben, etwa die in M³ geöffneten Seiten und die Dateien, die M³ gerade herunterlud;
- den Zustand von M³ zu diesem Zeitpunkt: seine Einstellungen und was es gerade tat, etwa welche Medien wiedergegeben wurden oder welche Zusammenkunft es vorbereitete;
- wenn ein Teil von M³ abstürzt, einen Absturzbericht dieses Teils, der Teile seines Arbeitsspeichers zum Zeitpunkt des Absturzes enthalten kann.

**Sitzungsinformationen**, jedes Mal, wenn M³ ausgeführt wird: wann es gestartet wurde und ob es normal beendet wurde oder abgestürzt ist, mit der Version von M³ und Ihrem Betriebssystem.

**Leistungsinformationen**, in jeder Sitzung: wie lange es dauert, bis sich die Seiten von M³ öffnen, und wie lange seine Anfragen an die unten aufgeführten Server dauern, mit deren Adressen.

**Diagnosepakete**, nur wenn Sie eines senden, mit der Schaltfläche **Diagnosepaket senden** im Fenster "Über diese App" von M³. Ein Paket kann Informationen über Ihr System, seine Bildschirme und seine Grafik, das Protokoll der letzten 5 Sitzungen von M³, seine Einstellungen und das, was es gerade tat, enthalten; Sie wählen aus, welche dieser Teile Sie senden, und M³ zeigt Ihnen vor dem Senden genau, was jeder davon enthält. Zusätzlich zu dem, was unten aufgeführt ist, lässt M³ in einem Paket weg, was Sie in M³ benannt oder geschrieben haben: die Namen benutzerdefinierter Abschnitte, Trenner und Checklistenpunkte, die Titel der Medien, die Sie hinzufügen, Ihre Notizen, die Namen gekoppelter Geräte und die Namen von Szenen in OBS Studio, die zu "scene 1", "scene 2" usw. werden. Ein Paket erhält einen kurzen Code, den Sie angeben können, wenn Sie ein Problem melden, damit die Entwickler es finden können. Nur die Betreuer von M³ können es sehen: Es wird nirgendwo veröffentlicht.

### Was M³ weglässt {#left-out}

Bevor M³ seine Diagnosedaten sendet, entfernt es daraus, was Sie oder Ihre Versammlung identifizieren könnte:

- den Namen der Versammlung, ihre Zoom-Meeting-ID und die Namen von Zoom-Teilnehmern;
- die Einstellungs-PIN und das Passwort für OBS Studio;
- die Namen der Ordner und Dateien auf Ihrem Computer: Erhalten bleiben nur das Laufwerk oder der oberste Ordner eines Ordners und der Typ einer Datei;
- die Notizen, die Sie zu Medienelementen hinzufügen;
- die Adresse in der Einstellung "Adresse der Website", wenn sie nicht die Standardadresse ist;
- Ihren Benutzernamen in den Ordnerpfaden seiner Berichte.

Es gibt eine Ausnahme. Wenn mit Zoom etwas schiefgeht, kann ein Bericht auch angeben, was Zoom auf dem Bildschirm zeigte, etwa seine Fenster und die Namen seiner Schaltflächen, damit sich das Problem nachvollziehen lässt. M³ setzt alles daran, dort alles wegzulassen, was jemanden identifizieren könnte: Es lässt weg, was Zoom auflistet, etwa Teilnehmer, Chatnachrichten und die zum Teilen angebotenen Fenster, und es verbirgt lange Zahlen, etwa Meeting-IDs, Kenncodes und Telefonnummern. Zoom kann einen Namen auch an anderer Stelle zeigen, etwa in einem Hinweis, dass jemand die Hand gehoben hat, daher kann M³ nicht garantieren, dass in diesem Teil eines Berichts nie ein Name enthalten ist.

Die Daten enthalten keinen Namen, keine E-Mail-Adresse und kein Konto, da es in M³ nichts davon gibt. M³ bittet Sentry, Ihre IP-Adresse nicht aufzuzeichnen, und Sentry ist so eingestellt, dass es sie nicht speichert.

Die Betreuer von M³ verwenden diese Daten nur, um Probleme zu finden und zu beheben. Sentry speichert sie in den Vereinigten Staaten und löscht sie nach einer begrenzten Zeit. [Die Datenschutzerklärung von Sentry](https://sentry.io/privacy/) erklärt, wie Sentry damit umgeht.

## Server, mit denen sich M³ verbindet {#connections}

Um seine Aufgabe zu erfüllen, verbindet sich M³ mit den unten aufgeführten Servern. Wie bei jeder Website, die Sie besuchen, können diese Server die IP-Adresse Ihres Computers sehen.

- **Die offizielle Website der Zeugen Jehovas** und ihre Download-Server, um Medien für die Zusammenkünfte und Publikationen sowie die zugehörigen Informationen herunterzuladen. Für das, was sie erhält, gilt die eigene Datenschutzerklärung dieser Website.
- **GitHub**, wo M³ veröffentlicht wird, um nach Updates für M³ zu suchen und sie herunterzuladen, um anzuzeigen, was darin neu ist und was die Entwickler ankündigen, und um das Datum des Gedächtnismahls zu ermitteln. Die Versionen aus dem Microsoft Store und dem Snap Store erhalten ihre Updates stattdessen aus ihrem Store.
- **jsDelivr**, um die Schriftarten, die einige Sprachen benötigen, und die Komponente herunterzuladen, mit der M³ PDF-Dateien liest.
- **Apple, Cloudflare, icanhazip.com und ipify.org**, um zu prüfen, ob Ihr Computer mit dem Internet verbunden ist.
- **Cloudflare, oder Apple, falls Cloudflare nicht erreichbar ist**, um die genaue Uhrzeit abzurufen, falls die Uhr Ihres Computers falsch geht. Sie können dies in den Einstellungen von M³ ausschalten.
- **ip-api.com**, nur wenn ein Download fehlschlägt, um herauszufinden, in welchem Land sich Ihr Computer befindet. So kann M³ ein erwartetes Problem von einem Fehler unterscheiden.
- **Sentry**, um die oben beschriebenen Diagnosedaten zu senden.

M³ arbeitet außerdem mit den folgenden Programmen und Funktionen auf Ihrem Computer oder in Ihrem lokalen Netzwerk zusammen, wenn Sie diese verwenden:

- **Zoom:** M³ steuert die Zoom-App auf Ihrem Computer. M³ selbst sendet nichts an die Server von Zoom.
- **OBS Studio:** M³ verbindet sich mit OBS Studio auf Ihrem Computer.
- **Die Fernanzeige:** M³ betreibt einen kleinen Webserver in Ihrem lokalen Netzwerk, damit ein mit M³ gekoppeltes Tablet oder Smartphone den Zusammenkunfts-Timer, den Countdown bis zur Zusammenkunft, die erhobenen Hände in Zoom und, wenn Sie es einschalten, das Bild oder Video im Medienfenster anzeigen kann (nur diese Datei, nur für gekoppelte Geräte und nur, solange sie gezeigt wird). Gekoppelte Geräte werden nur auf Ihrem Computer gespeichert.

Wenn Sie die offizielle Website der Zeugen Jehovas im Webseitenfenster von M³ anzeigen, funktioniert sie so wie in einem Webbrowser.

## App-Stores {#stores}

Wenn Sie M³ aus dem Microsoft Store oder dem Snap Store installieren, übernimmt dieser Store die Installation und die Updates von M³ gemäß seiner eigenen Datenschutzerklärung. M³ selbst funktioniert in jeder Version gleich.

## Änderungen an dieser Datenschutzerklärung {#changes}

Wenn M³ beginnt, Daten anders zu verarbeiten, wird diese Seite aktualisiert und oben mit einem neuen Datum versehen. Den Verlauf dieser Seite finden Sie auf [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md).

## Fragen {#questions}

Wenn Sie eine Frage zu dieser Datenschutzerklärung oder zu Ihren Daten haben, [erstellen Sie ein Issue auf GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
