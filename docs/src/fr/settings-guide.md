# Guide des paramètres {#settings-guide}

Ce guide complet explique tous les paramètres disponibles dans M³, organisés par catégorie. Comprendre ces paramètres vous aidera à configurer M³ pour qu'il fonctionne parfaitement selon les besoins de votre assemblée locale.

La plupart des paramètres appartiennent au profil que vous utilisez. Les quelques paramètres marqués **Tous les profils** dans les paramètres de M³ sont communs à tous les profils : en modifier un le modifie pour tous les profils.

## Général {#application-configuration}

### Langue d'affichage {#display-language}

<!-- **Setting**: `localAppLang` -->

Choisissez la langue pour l'interface de M³. Ceci est indépendant de la langue utilisée pour les téléchargements de médias.

**Options** : Toutes les langues d'interface disponibles (anglais, espagnol, français, etc.)

**Par défaut** : Anglais

### Mode sombre {#dark-mode}

<!-- **Setting**: `darkMode` -->

Contrôlez le thème d'apparence de M³.

**Options** :

- Basculer automatiquement selon la préférence du système
- Toujours utiliser le mode sombre
- Toujours utiliser le mode clair

**Par défaut** : Auto

### Premier jour de la semaine {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Définissez quel jour doit être considéré comme le premier jour de la semaine dans les champs de date des paramètres, comme la date de la visite du responsable de circonscription. Le calendrier en haut de la fenêtre affiche toujours les semaines du lundi au dimanche, comme les semaines de réunions.

**Options** : Dimanche à samedi

**Par défaut** : Lundi

### Format de date {#date-format}

<!-- **Setting**: `localDateFormat` -->

Format utilisé pour afficher les dates dans l'application.

**Exemple** : D MMMM YYYY

**Par défaut** : D MMMM YYYY

### Démarrage automatique à la connexion {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Démarrer automatiquement M³ lorsque l'ordinateur démarre.

**Par défaut** : `faux`

## Réunions de l'assemblée locale {#congregation-meetings}

### Nom de l'assemblée locale {#congregation-name}

<!-- **Setting**: `congregationName` -->

Le nom de votre assemblée locale. Ceci est utilisé à des fins d'organisation et d'affichage.

**Par défaut** : Vide (doit être défini lors de la configuration)

### Langue des médias {#meeting-language}

<!-- **Setting**: `lang` -->

La langue principale pour les téléchargements de médias. Ceci doit correspondre à la langue utilisée dans les réunions de votre assemblée locale.

**Options** : Toutes les langues disponibles sur le site officiel des Témoins de Jéhovah

**Par défaut** : Anglais (E)

### Langue secondaire des médias {#fallback-language}

<!-- **Setting**: `langFallback` -->

Une langue secondaire à utiliser lorsque les médias ne sont pas disponibles dans la langue principale.

**Options** : Toutes les langues disponibles sur le site officiel des Témoins de Jéhovah

**Par défaut** : Aucune

### Variante régionale de la langue {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Certaines vidéos sont aussi disponibles dans une variante régionale de la langue des médias, comme le français canadien pour le français. Ce paramètre choisit cette variante et ne s'affiche que lorsque la langue des médias en a une.

Lorsqu'une vidéo est disponible dans la variante, M³ utilise cette version si elle a la même durée que la version habituelle : il s'agit alors du même film, avec sa propre bande-son. Si les deux versions n'ont pas la même durée, la version de la variante est peut-être une édition plus ancienne ou plus récente de la vidéo, donc M³ conserve la version habituelle et signale la vidéo dans la liste des médias par un bouton orange. Cliquez dessus pour comparer les deux versions côte à côte, avec des images tirées des deux aux mêmes moments, et choisir celle à utiliser. M³ retient ce choix pour la vidéo.

Lorsque la version locale est le même film (ou qu'elle a été choisie manuellement), M³ la recherche en premier, puis dans la langue des médias, puis dans la langue secondaire des médias. Sinon, M³ recherche d'abord dans la langue des médias, puis dans la variante, puis dans la langue secondaire des médias.

**Options** : Automatique, une des variantes de la langue des médias, ou Aucun. Automatique choisit la variante de la région de l'ordinateur, d'après son fuseau horaire et ses paramètres régionaux. La position de l'ordinateur n'est pas recherchée ni envoyée où que ce soit.

**Par défaut** : Automatique pour les nouveaux profils, Aucun pour les profils créés avant l'existence de ce paramètre

### Jour de réunion de semaine {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

Le jour de la semaine où votre réunion de semaine a lieu.

**Options** : Dimanche à samedi

**Par défaut** : Aucune valeur (doit être définie lors de la configuration)

### Heure de réunion de semaine {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

L'heure de début de votre réunion de semaine.

**Format** : HH:MM (format 24 heures)

**Par défaut** : Aucune valeur (doit être définie lors de la configuration)

### Jour de réunion de fin de semaine {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

Le jour de la semaine où votre réunion de fin de semaine a lieu.

**Options** : Dimanche à samedi

**Par défaut** : Aucune valeur (doit être définie lors de la configuration)

### Heure de réunion de fin de semaine {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

L'heure de début de votre réunion de fin de semaine.

**Format** : HH:MM (format 24 heures)

**Par défaut** : Aucune valeur (doit être définie lors de la configuration)

### Semaine du responsable de circonscription {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

La semaine de la prochaine visite du responsable de circonscription.

**Format** : MM/JJ/AAAA

**Par défaut** : Aucune

### Date du Mémorial {#memorial-date}

<!-- **Setting**: `memorialDate` -->

La date de la prochaine célébration du Mémorial.

**Format** : MM/JJ/AAAA

**Par défaut** : Récupérée automatiquement à intervalles réguliers

### Changements d'horaire des réunions {#meeting-schedule-changes}

Ces paramètres vous permettent de configurer des changements temporaires à votre horaire de réunions :

- **Date de changement** : Quand le changement prend effet
- **Changement ponctuel** : Si c'est un changement permanent ou temporaire
- **Nouveau jour de réunion de semaine** : Nouveau jour pour la réunion de semaine
- **Nouvelle heure de début pour la réunion de semaine** : Nouvelle heure pour la réunion de semaine
- **Nouveau jour de réunion de fin de semaine** : Nouveau jour pour la réunion de fin de semaine
- **Nouvelle heure de début pour la réunion de fin de semaine** : Nouvelle heure pour la réunion de fin de semaine

### Mises à jour automatiques de l'horaire des réunions {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

Lorsque cette fonction est activée, M³ consulte régulièrement le site officiel des Témoins de Jéhovah pour vérifier s'il y a eu des changements concernant les jours et les horaires des réunions, et met automatiquement à jour le profil actuel.

Cela ne fonctionne que pour les profils qui ont été ajoutés via la recherche d'assemblées locales et dont le nom de l'assemblée locale n'a pas été modifié manuellement. Si la synchronisation a été désactivée en raison d'un changement de nom de l'assemblée locale, utilisez l'option **Activer la synchronisation des horaires** pour reconnecter le profil.

#### Activer la synchronisation des horaires {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Réassocie le profil actuel à la recherche d'assemblée locale afin que les mises à jour automatiques des jours et heures de réunion puissent reprendre. Cette option n'apparaît qu'une fois que le nom de l'assemblée a été modifié manuellement, car c'est précisément cette modification qui provoque la rupture du lien.

#### Actualiser l'horaire des réunions {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Synchronisez manuellement l'horaire actuel des réunions et celui à venir avec les informations disponibles sur le site officiel.

### Aider à configurer Zoom pour les participants à distance {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Une personne qui présente une partie depuis Zoom apparaît sur le téléviseur dans la fenêtre de Zoom, qui est normalement cachée derrière la fenêtre multimédia : masquez la fenêtre multimédia pour l'afficher. Avant chaque réunion, M³ demande si une des parties du jour sera présentée par quelqu'un sur Zoom (avant la réunion de fin de semaine, si l'orateur sera sur Zoom). Si oui, il vous aide à préparer la fenêtre de Zoom sur le téléviseur : il masque un instant la fenêtre multimédia pour que vous puissiez vérifier que la fenêtre de Zoom est sur le téléviseur et remplit tout l'écran, explique comment la mettre en plein écran si ce n'est pas le cas (double-cliquez au milieu de la fenêtre de Zoom), réaffiche la fenêtre multimédia par-dessus la fenêtre de Zoom, vous montre les boutons qui masquent et affichent la fenêtre multimédia au moment d'afficher la fenêtre de Zoom, puis vous indique quand tout est prêt.

Quand l'option **Vue de la fenêtre de réunion** de Zoom est réglée sur **Double fenêtre**, Zoom affiche les participants dans une deuxième fenêtre qui peut rester sur le téléviseur. Lorsque le [gestionnaire de réunions Zoom](#zoom-meeting-manager) est activé, M³ déplace aussi cette fenêtre sur le téléviseur et la met en plein écran à votre place.

M³ pose la question une fois par réunion, à partir d'un peu plus d'une heure avant son début et jusqu'à ce qu'elle commence, et uniquement quand la fenêtre multimédia occupe à elle seule un écran. Pour désactiver la question, choisissez **Ne plus me demander**, puis **Désactiver**.

Si vous répondez **Oui**, M³ demande aussi quelles parties seront présentées depuis Zoom, et ajoute pour chacune d'elles une étape **Masquer les médias** et une étape **Afficher les médias** à la liste des médias : voir [Étapes des parties sur Zoom](/user-guide#zoom-part-steps). Vous pouvez aussi [essayer la configuration de Zoom](/zoom-display-setup-demo) dans votre navigateur.

**Par défaut** : `vrai`

## Médias et lecture {#media-retrieval-and-playback}

### Connexion limitée {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Activez ceci si vous êtes sur une connexion de données limitée pour réduire l'utilisation de la bande passante.

**Par défaut** : `faux`

### Fenêtre multimédia {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Activez la fonctionnalité de la fenêtre multimédia. Ceci est requis pour présenter les médias sur un deuxième écran.

**Par défaut** : `faux`

#### Activer l'aperçu des médias {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Afficher un aperçu en direct de la fenêtre multimédia pendant l'affichage d'une image ou d'une vidéo.

**Par défaut** : `vrai`

#### Démarrer la lecture en pause {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Les vidéos démarrent en mode pause au moment où leur lecture commence.

**Par défaut** : `faux`

### Musique de fond {#settings-guide-background-music}

#### Activer la musique {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Activez la fonctionnalité de musique de fond.

**Par défaut** : `vrai`

#### Démarrage automatique de la musique {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Démarrer automatiquement la musique de fond lorsque M³ se lance, le cas échéant.

**Par défaut** : `vrai`

#### Marge d'arrêt avant la réunion {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

Combien de secondes avant l'heure de début de réunion pour arrêter la musique de fond.

**Plage** : 0-300 secondes

**Par défaut** : 60 secondes

#### Volume de la musique {#music-volume}

<!-- **Setting**: `musicVolume` -->

Niveau de volume pour la musique de fond (1-100%).

**Par défaut** : 100%

### Options de lecture et de téléchargement {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Activer la transition en fondu lors du masquage ou de l'affichage de la fenêtre multimédia {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Activer les transitions en fondu lors de l'affichage ou du masquage de la fenêtre multimédia.

**Par défaut** : `vrai`

#### Activer le contrôle de vitesse de lecture {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Permettre de régler la vitesse de lecture audio et vidéo à partir du menu contextuel de l'élément multimédia.

**Par défaut** : `faux`

#### Masquer le logo des médias {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Masquer le logo dans la fenêtre multimédia.

**Par défaut** : `faux`

#### Résolution maximale {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Résolution maximale pour les fichiers multimédias téléchargés.

**Options** : 240p, 360p, 480p, 720p, 1080p

**Par défaut** : 720p

#### Inclure les médias imprimés {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Inclure les médias des publications imprimées dans les téléchargements de médias.

**Par défaut** : `vrai`

#### Exclure les notes de bas de page {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Exclure les images de notes de bas de page des téléchargements de médias quand c'est possible.

**Par défaut** : `faux`

#### Exclure les vidéos supplémentaires de l'Étude de La Tour de Garde {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Exclure les vidéos supplémentaires mentionnées dans les paragraphes de l'étude de La Tour de Garde.

**Par défaut** : `faux`

#### Exclure les vidéos de l'étude biblique de l'assemblée {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Choisissez les publications dont les vidéos référencées ne doivent pas être diffusées pendant l'étude biblique de l'assemblée. Recherche par titre ou symbole de publication.

**Par défaut** : Marche courageusement avec Dieu (`wcg`)

#### Exclure les médias de la brochure Enseignement {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Exclure les médias de la brochure Enseignement (th) des téléchargements de médias.

**Par défaut** : `vrai`

### Sous-titres {#subtitles}

#### Activer les sous-titres {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Activez la prise en charge des sous-titres pour la lecture des médias.

**Par défaut** : `faux`

#### Langue des sous-titres {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Langue pour les sous-titres (peut être différente de la langue des médias).

**Options** : Toutes les langues disponibles sur le site officiel des Témoins de Jéhovah

**Par défaut** : Aucune

### Gestion du cache {#cache-management}

#### Mettre en cache toutes les vidéos pour les cantiques {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Mettre en cache à l'avance toutes les vidéos des cantiques pour de meilleures performances. Notez que cela augmente la taille du cache des médias.

**Par défaut** : `faux`

#### Dossier de cache {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Emplacement personnalisé pour stocker les fichiers multimédias mis en cache.

**Par défaut** : Emplacement par défaut du système

#### Activer le nettoyage automatique du cache {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Effacez automatiquement les anciens fichiers mis en cache pour économiser l'espace disque.

**Par défaut** : `vrai`

### Titres de cantiques en pinyin {#pinyin-song-titles}

#### Préférer les cantiques en pinyin {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

Lorsqu'une version en pinyin d'un cantique de réunion se trouve dans le dossier des cantiques en pinyin, utiliser celle-ci à la place du cantique standard.

**Par défaut** : `faux`

#### Dossier de cantiques pinyin {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Dossier contenant des vidéos de cantiques en pinyin (par exemple : `sjjm_s-Pi_CHS_066_r720P.mp4`). Lorsqu'un fichier en pinyin correspondant au numéro du cantique est trouvé, celui-ci sera lu à la place du cantique standard.

**Par défaut** : Vide

### Exportation des médias {#settings-guide-media-export}

#### Activer l'exportation automatique des médias {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Exporter automatiquement les fichiers multimédias vers un dossier spécifié.

**Par défaut** : `faux`

#### Dossier d'exportation des médias {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Chemin du dossier où les fichiers multimédias seront exportés automatiquement.

**Par défaut** : Vide

#### Convertir les fichiers en MP4 {#convert-files-to-mp4}

**Paramètre** : `convertFilesToMp4`

Convertir les fichiers multimédias exportés au format MP4 pour une meilleure compatibilité.

**Par défaut** : `faux`

### Dossier partagé (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

Ces paramètres se trouvent dans la catégorie **Intégrations**.

M³ peut ajouter des médias à vos réunions depuis un dossier synchronisé par une application de stockage cloud, comme Dropbox, OneDrive, iCloud Drive ou Google Drive. C'est utile quand d'autres préparent les médias de leurs parties et les partagent avec vous, ou quand M³ est utilisé sur plusieurs ordinateurs. Un dossier sur cet ordinateur ou sur votre réseau fonctionne aussi.

M³ crée dans le dossier partagé un dossier pour chaque réunion à venir, nommé d'après la date de la réunion écrite sous la forme année-mois-jour, suivie du jour de la semaine (par exemple, `2026-03-25 Mercredi`). Placez des photos, des vidéos, des fichiers audio ou des listes de lecture JW Library dans le dossier d'une réunion, et ils sont ajoutés automatiquement à la liste des médias de cette réunion. Pour ajouter des fichiers pour un autre jour, créez un dossier pour ce jour, nommé de la même façon. Tout le reste du dossier partagé est ignoré.

:::tip Astuce

Créez un nouveau dossier réservé à cet usage, par exemple « Médias des réunions », et configurez-le dans votre application de stockage cloud pour qu'il reste toujours sur cet ordinateur (option souvent appelée « disponible hors ligne »), afin que les fichiers soient prêts avant le début de la réunion.

:::

#### Ajouter des médias depuis un dossier partagé {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Ajouter automatiquement à la bonne réunion les fichiers placés dans le dossier partagé.

**Par défaut** : `faux`

#### Dossier partagé {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

Le dossier depuis lequel ajouter des médias. L'assistant de configuration propose de le configurer pour vous.

**Par défaut** : Vide

#### Supprimer les dossiers des réunions passées {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

Quand une semaine est terminée, supprimer les dossiers datés de cette semaine, ainsi que les fichiers qu'ils contiennent, pour garder le dossier partagé en ordre. Comme le dossier est partagé, ils sont aussi supprimés pour toutes les autres personnes qui l'utilisent. Désactivez cette option pour les conserver.

**Par défaut** : `vrai`

## Minuteur de réunion {#meeting-timer}

### Activer le minuteur de réunion {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Activer une fenêtre de minuteur séparée pour chronométrer les parties d'une réunion. Il s'agit d'une fonctionnalité bêta qui ne devrait être activée que si elle est approuvée localement.

**Par défaut** : `faux`

### Comportement de la fenêtre du minuteur {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configurer si la fenêtre du minuteur s'ouvre automatiquement, si le minuteur des parties compte par défaut en montant ou bien à rebours, si l'horloge utilise le format 12 heures ou 24 heures, et si la valeur actuelle du minuteur devrait être affichée sur le bouton du minuteur dans l'îlot d'actions.

### Horloge {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Choisissez comment l'horloge affiche l'heure, dans la fenêtre du minuteur et dans l'affichage à distance :

- **Afficher AM/PM sur l'horloge** : affiche AM ou PM avec l'heure. Désactivez cette option pour une horloge plus courte qui n'affiche que l'heure. Elle n'est proposée que si l'horloge utilise le format 12 heures.
- **Afficher les secondes sur l'horloge** : affiche les secondes de l'heure, ou la trotteuse sur l'horloge analogique. Le minuteur des parties et les comptes à rebours affichent toujours leurs secondes.

Les deux options sont activées par défaut.

Lorsque les secondes sont affichées, **Afficher les secondes en plus petit** les rend plus petites et plus pâles, surélevées à côté des minutes, pour faire ressortir les heures et les minutes. Cette option est désactivée par défaut et ne change pas l'horloge analogique.

### Accès rapide au minuteur {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Choisissez comment accéder au minuteur depuis la fenêtre principale :

- **Commandes rapides lors du survol du bouton du minuteur** : au survol du bouton du minuteur dans l'îlot d'actions, la partie en cours de chronométrage s'affiche avec les boutons « Démarrer », « Mettre en pause », « Arrêter » et « Partie suivante », sans ouvrir la fenêtre contextuelle complète du minuteur. Option activée par défaut.
- **Afficher un panneau du minuteur dans la fenêtre principale** : garde la liste complète des parties de la réunion et les commandes du minuteur toujours visibles, dans un panneau ancré sur le côté droit de la fenêtre principale. La fenêtre contextuelle complète reste accessible depuis l'îlot d'actions pour les paramètres de la fenêtre et de l'affichage.

### Chronométrer les conseils à part {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Chronométrer comme une partie à part entière la minute de conseils qui suit la lecture de la Bible et chaque partie de la section « Applique-toi au ministère ». Elle apparaît sous la partie qu'elle suit, et **Partie suivante** passe de l'exposé de l'élève aux conseils, puis à la partie suivante. Ainsi, le président peut voir combien de temps il lui reste, tandis que le temps de l'élève est toujours enregistré pour le rapport de chronométrage, où les conseils ont leur propre ligne.

Les conseils durent toujours une minute. L'horaire de la réunion, les heures de début prévues et l'indicateur d'avance ou de retard restent les mêmes que lorsque ce paramètre est désactivé.

**Par défaut** : `faux`

### Minuteur à distance {#timer-remote}

Le minuteur à distance est désormais l'[affichage à distance](#remote-view), avec sa propre section dans les Paramètres : en plus du minuteur, il peut afficher le compte à rebours avant la réunion et les mains levées dans Zoom. Les profils dont le minuteur à distance était activé ont l'affichage à distance activé, avec le minuteur, sur le même port. La tablette s'associe une seule fois avec un code (voir [Association des appareils](#remote-view-pairing)).

### Formats d'affichage du minuteur {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Choisissez des formats d’affichage analogique ou numérique pour l’heure et les minuteurs à rebours. L'indicateur d'alerte du compte à rebours peut faire passer l'anneau de compte à rebours analogique à une couleur d'alerte pendant la dernière minute.

Le format de compte à rebours **Horloge analogique avec indicateur visuel de temps** affiche le temps restant pour une partie sous la forme d'un secteur sur le cadran d'une horloge analogique, de l'aiguille des minutes jusqu'à la fin prévue, ce qui permet de voir d'un coup d'œil à la fois l'heure et le temps restant. Le dépassement de temps apparaît sous la forme d'un second secteur, de la couleur de dépassement. Ce format s'applique également au compte à rebours avant la réunion et fonctionne en mode « Compte croissant ».

### Compte à rebours et horaire des réunions {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Afficher un compte à rebours avant les réunions et, si désiré, indiquer si la réunion est en avance ou en retard par rapport à l'horaire prévu. Le compte à rebours de la réunion apparaît uniquement sur l'affichage du minuteur, et non dans la fenêtre multimédia.

### Raccourcir une étude qui commence en retard {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

En mode « Compte à rebours », faire courir le compte à rebours de l'étude biblique de l'assemblée et de l'étude de La Tour de Garde jusqu'à leur heure de fin prévue, pour qu'une étude qui commence en retard soit raccourcie et que la réunion puisse quand même se terminer à l'heure. Par exemple, une étude qui commence avec 5 minutes de retard dure 25 minutes au lieu de 30. Une étude qui commence à l'heure ou en avance garde toute sa durée : elle ne dure jamais plus longtemps que prévu. Les autres parties gardent toujours toute leur durée.

Sans ce paramètre, une étude garde toute sa durée, quel que soit son retard, sauf si vous modifiez son heure de fin dans la fenêtre contextuelle du minuteur. Une heure de fin modifiée dans cette fenêtre est toujours utilisée, que ce paramètre soit activé ou désactivé.

**Par défaut** : `faux`

### Apparence du minuteur et dépassement de temps {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Personnalisez la taille et les couleurs du texte du minuteur, et configurez les indicateurs de dépassement de temps tels que les couleurs alternées, le clignotement et la possibilité de n'afficher que le dépassement de temps en mode « Compte croissant ».

Pour des chiffres aussi grands que possible, réglez **Taille du minuteur** sur **Remplir la fenêtre**. L'heure, le minuteur des parties et le compte à rebours deviennent alors aussi grands que le permet la fenêtre du minuteur, quelle que soit sa taille.

## Affichage à distance {#remote-view}

### Affichage à distance {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

Lorsque cette option est activée, M³ diffuse sur votre réseau local un écran en lecture seule pour une tablette ou un téléphone au pupitre, afin que l'orateur voie le temps sans que celui-ci apparaisse sur l'écran de l'assemblée locale ou dans un partage Zoom. Toutes les commandes restent dans M³, et seuls les [appareils associés](#remote-view-pairing) peuvent le voir.

Chaque élément affiché a son propre paramètre :

- **Afficher le minuteur de réunion** : la partie chronométrée, le temps restant et le dépassement, pendant la réunion. Il n'est proposé que lorsque le minuteur de réunion est activé.
- **Afficher le compte à rebours avant la réunion** : avant la réunion, un compte à rebours jusqu'à son heure de début, d'après le programme des réunions. **Démarrer le compte à rebours ce nombre de minutes avant** détermine quand il apparaît.
- **Afficher les mains levées dans Zoom** : les participants Zoom qui ont levé la main, dans l'ordre où ils l'ont fait (Windows). Il reste grisé tant que la [gestion des mains levées](#zoom-meeting-manager-hand-alert) du Gestionnaire de réunions Zoom n'est pas activée, avec un lien vers le réglage à activer d'abord.
- **Toujours afficher les mains levées sous forme de liste** : affiche ces mains levées dans la liste numérotée à côté du minuteur, même sans l'**Affichage ciblé**, ni image ou vidéo, au lieu de la grande main jaune et de la ligne de noms. Désactivé par défaut. Il n'est proposé que lorsque **Afficher les mains levées dans Zoom** est activé et que l'**Affichage ciblé**, qui les présente toujours en liste, est désactivé.
- **Afficher la fenêtre multimédia** (bêta) : les images et vidéos qu'affiche la fenêtre multimédia (voir [Fenêtre multimédia](#remote-view-media)).

Quand il n'y a rien d'autre à afficher, l'écran affiche l'heure. Avec **Garder l'écran allumé** (activé par défaut), la page garde l'écran de l'appareil allumé tant qu'elle est ouverte, afin qu'une tablette au pupitre ne se verrouille pas et ne s'assombrisse pas en pleine partie. Ce réglage se fait ici, dans M³, et non sur l'appareil. Lorsque le navigateur ne le permet pas sur l'adresse HTTP simple de la page, elle lit une vidéo silencieuse pour maintenir l'écran allumé.

**Par défaut** : `faux` ; une fois activé, le minuteur, le compte à rebours (à partir de 10 minutes avant) et les mains levées sont affichés.

### Fenêtre multimédia (bêta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Affiche l'image ou la vidéo qu'affiche la fenêtre multimédia, pour que l'orateur voie ce que voit l'assemblée, avec le temps restant d'une vidéo. Pour un cantique, il affiche son titre et le temps restant. Le minuteur passe dans une carte à côté, avec les mains levées en dessous, et sur un téléphone tenu à la verticale, tout est empilé. Quand rien d'autre n'est affiché, le média occupe tout l'écran.

L'appareil lit lui-même le fichier, sans le son, si bien que cet ordinateur n'a aucun travail supplémentaire : une image suit M³ quand on l'agrandit ou la déplace, et une vidéo démarre dès qu'elle est réellement lue dans la fenêtre multimédia, puis suit la position et la vitesse de M³. L'appareil se cale sur l'horloge de M³ en mesurant le délai du réseau, si bien qu'une vidéo n'a pas de retard dû au temps de transmission ; un petit écart est rattrapé en lisant un peu plus vite ou plus lentement, et un écart de plus d'une demi-seconde par un saut. M³ ne prévient l'appareil que lorsque quelque chose change (lecture, pause, arrêt, vitesse, saut à un autre endroit) et vérifie la position de la vidéo toutes les 5 secondes. Un site web affiché dans la fenêtre multimédia n'apparaît pas sur l'appareil. Chaque fichier n'est accessible qu'aux appareils associés, à une adresse créée pour lui qui cesse de fonctionner dès qu'il n'est plus affiché. Un appareil qui ne peut pas lire le format d'une vidéo affiche à la place son titre et le temps restant.

**Par défaut** : `faux`.

### Affichage ciblé {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Affiche le temps dans un grand anneau de progression à la place de l'heure simple : bleu-vert tant qu'il reste de la marge, jaune dans la dernière minute, puis rouge avec le temps de dépassement (`+02:18`). Les mains levées sont listées à côté, dans l'ordre où elles ont été levées, les quatre premières avec leur nom et les autres sous forme de nombre, et chaque nouvelle main fait apparaître une bannière « Main levée » pendant quelques secondes.

**Par défaut** : `vrai`

### Association des appareils {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

Une tablette ou un téléphone doit être associé une fois avant de pouvoir voir l'affichage à distance ; jusque-là, il ne voit qu'un écran qui demande un code. Le bouton de l'affichage à distance sur l'îlot d'actions (ou **Associer un appareil** ici) ouvre la fenêtre contextuelle de l'affichage à distance, avec un code QR, l'adresse à ouvrir et un code à 6 chiffres :

- Scannez le code QR avec l'appareil photo de l'appareil, et il est associé aussitôt.
- Ou ouvrez l'adresse dans le navigateur de l'appareil et saisissez le code. Le code change toutes les minutes, et le précédent reste valable une minute de plus.

Les codes ne fonctionnent que tant que cette fenêtre contextuelle est ouverte dans M³. Après 5 codes erronés en une minute, un appareil doit attendre une minute, et M³ vous avertit si quelqu'un continue d'essayer. Un appareil associé est mémorisé sur cet ordinateur et se connecte de lui-même la fois suivante. La même fenêtre contextuelle liste les appareils associés et indique ceux qui sont connectés en ce moment ; elle permet de les renommer ou d'en oublier un, ce qui le déconnecte immédiatement. Un appareil qui ne s'est pas connecté depuis 90 jours est oublié.

Avec **Afficher l'écran d'association avant chaque réunion** activé, M³ ouvre cette fenêtre contextuelle de lui-même les jours de réunion, après les étapes Zoom et la vérification des cantiques, sauf si un appareil associé s'est déjà connecté ce jour-là.

Sur un iPad ou un iPhone, un affichage à distance ajouté à l'écran d'accueil garde ses propres données, séparées de celles de Safari : associez-le à partir de là, en saisissant le code.

**Par défaut** : `vrai` (affiché avant chaque réunion)

### Port et réseau {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

Port réseau sur lequel l'affichage à distance est accessible. Ne le modifiez que si un autre programme l'utilise déjà. Les adresses à ouvrir sur l'appareil sont listées sous ce paramètre, avec un bouton pour les copier, en commençant par celle avec laquelle cet ordinateur est sur le réseau (et non celle d'un adaptateur virtuel, comme celui de WSL, d'une machine virtuelle ou d'un VPN).

Si la page s'ouvre sur cet ordinateur mais pas sur la tablette, c'est probablement le Pare-feu Windows qui la bloque. Windows demande une seule fois si M³ peut accepter des connexions, et si cette question a été ignorée, ou si M³ n'a été autorisé que sur les réseaux privés alors que le réseau de l'ordinateur est public, il continue de la bloquer sans redemander. Sous Windows, M³ le signale sous les adresses, et **Autoriser dans le Pare-feu Windows** laisse passer la page une fois que Windows a demandé la permission d'un administrateur. La version du Microsoft Store l'autorise dès son installation.

**Par défaut** : `8787`

## Intégrations {#integrations}

Cette catégorie contient aussi les paramètres du [dossier partagé](#settings-guide-folder-monitoring), pour ajouter des médias depuis Dropbox, OneDrive, iCloud Drive ou Google Drive.

### Intégration Zoom {#settings-guide-zoom-integration}

#### Activer Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Activez les fonctionnalités d'intégration des réunions Zoom.

**Par défaut** : `faux`

#### Raccourci de partage d'écran {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Raccourci clavier pour déclencher le partage d'écran Zoom.

**Par défaut** : Aucune

#### Mise au premier plan automatique de la fenêtre multimédia {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Mettre automatiquement au premier plan la fenêtre multimédia dès le démarrage du partage d'écran sur Zoom. Ceci n'est généralement pas nécessaire, mais peut s'avérer utile sur certains systèmes si la fenêtre multimédia perd régulièrement le focus une fois le partage d'écran lancé.

**Par défaut** : `faux`

### Gestionnaire de réunions Zoom {#zoom-meeting-manager}

Le gestionnaire de réunions Zoom (bêta, Windows uniquement) pilote l'application de bureau Zoom à votre place, avant, pendant et après chaque réunion. Son assistant de configuration, proposé lorsque vous l'activez, vous guide pas à pas pour chaque automatisation.

#### Pendant que M³ pilote Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom n'offre pas de véritable interface d'automatisation ; M³ pilote donc l'application Zoom par l'intermédiaire de son interface d'accessibilité, qui fonctionne sans déplacer la souris, même lorsque Zoom masque sa barre d'outils. Zoom fait tout de même passer sa fenêtre au premier plan pendant un instant lorsque M³ appuie sur ses boutons, et la souris ne bouge qu'en dernier recours, si Zoom ne réagit à aucun autre moyen. Chaque fois que M³ pilote Zoom, il recouvre sa propre fenêtre d'un message « M³ pilote Zoom » qui indique l'action en cours, accompagné d'un bouton **Annuler cette automatisation**. Le même message s'affiche pendant les vérifications de l'assistant de configuration et pendant l'autotest. Un raccourci clavier global (par défaut `Ctrl+Alt+Escape`), actif uniquement pendant l'exécution d'une automatisation, permet de l'annuler depuis n'importe quelle application, même lorsque Zoom est au premier plan. L'annulation arrête immédiatement M³ ; Zoom risque alors d'être resté dans un état intermédiaire, pensez donc à le vérifier.

**Par défaut** : `Ctrl+Alt+Escape`

#### Gestion des mains levées {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

Pendant une réunion, M³ surveille chaque seconde la liste des participants de Zoom pour repérer les mains levées. Pendant que vous partagez dans Zoom, Zoom masque sa fenêtre de réunion et la liste avec elle : M³ ouvre alors la liste dans une fenêtre à part depuis la barre d'outils de partage de Zoom, pour continuer à la lire. Lorsqu'une personne lève la main, une notification dans M³ vous permet de **réactiver le micro** de ce participant en un clic, puis, une fois son intervention terminée, de **couper de nouveau son micro et baisser sa main** d'un autre clic. Le bouton Zoom de l'îlot d'actions affiche la liste des mains levées, avec les mêmes boutons. Chaque action s'applique à la ligne de ce participant dans Zoom, identifiée par son nom exact ; si deux participants portent le même nom, M³ ne touche à aucun des deux.

Si le [minuteur de réunion](#meeting-timer) est activé, une grande main accompagnée du nom du participant apparaît également sur l'affichage du minuteur, à l'intention du président, et un bouton **Alerte main levée** dans les fenêtres contextuelles du minuteur et de Zoom permet de l'afficher manuellement. La grande main nécessite l'affichage du minuteur ; les notifications et les boutons fonctionnent sans celui-ci.

Zoom signale les mains levées dans sa propre langue ; M³ doit donc d'abord apprendre comment il le fait : lorsque votre réunion est ouverte dans Zoom, cliquez sur **Ouvrir l'assistant de configuration**, puis, à son étape des mains levées, sur **Lever et baisser ma main**. M³ lève votre propre main, repère comment Zoom la signale dans la liste des participants et quelle entrée de menu permet de la baisser, puis la baisse.

**Par défaut** : `faux`

#### Disposition des fenêtres {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ peut placer la fenêtre de réunion de Zoom, ainsi que sa propre fenêtre principale, où vous le souhaitez sur vos écrans. L'assistant de configuration vous demande où en deux étapes, que le bouton **Choisir la disposition** ici rouvre à tout moment :

1. Sur une carte de vos écrans tels qu'ils sont disposés, choisissez l'écran de la réunion Zoom. L'écran qu'occupe la fenêtre multimédia n'est jamais proposé. Si l'écran de Zoom n'est pas celui où se trouve M³, choisissez si Zoom l'a pour lui seul ou le partage avec M³ (M³ s'y déplace alors aussi).
2. Sur un dessin de cet écran à sa forme réelle, faites glisser le séparateur pour le partager entre M³ et Zoom. Il s'aligne sur les proportions habituelles (une moitié, un tiers, un quart, etc.) ; maintenez `Alt` enfoncée pour le faire glisser librement. Le séparateur ne rend jamais une fenêtre plus petite que sa taille minimale : Zoom a besoin de plus de place quand sa liste des participants est ouverte. Sur un écran en mode portrait, les deux fenêtres se placent l'une au-dessus de l'autre.

Dès l'ouverture de la réunion, M³ ouvre la liste des participants de Zoom si vous le lui avez demandé, puis met les deux fenêtres en place. À partir de là, il garde Zoom à sa place : quand Zoom déplace ou redimensionne sa fenêtre tout seul, après un partage d'écran ou quand sa liste des participants s'ouvre ou se ferme, M³ le remet en place. Si vous déplacez ou redimensionnez Zoom vous-même, M³ le laisse là où vous l'avez mis jusqu'à la prochaine réunion. Chaque fois que M³ déplace Zoom de lui-même, une notification le signale, avec deux boutons au cas où cela gênerait : **Laisser Zoom tranquille** l'arrête jusqu'au redémarrage de M³, et **Désactiver** désactive la disposition des fenêtres jusqu'à ce que vous la réactiviez ici. Quand des écrans sont branchés ou débranchés, M³ dispose de nouveau les fenêtres ; si l'écran de Zoom n'est plus là, Zoom partage l'écran de M³ et M³ vous le signale.

Pendant que Zoom partage la fenêtre multimédia, il masque sa propre fenêtre de réunion, liste des participants comprise. Avec **Afficher la liste des participants pendant le partage** activé, M³ ouvre alors la liste des participants de Zoom dans une fenêtre à part, à la place de Zoom, pour que vous voyiez toujours qui lève la main pour commenter. Si vous la fermez, elle reste fermée jusqu'au prochain partage ; Zoom la ferme de lui-même quand le partage s'arrête, et sa fenêtre de réunion revient en place.

Quand l'option **Meeting window view** de Zoom est réglée sur **Dual window** (**Use dual monitors** dans les anciennes versions de Zoom), Zoom ouvre une deuxième fenêtre (qui montre l'écran partagé ou l'orateur). M³ la met en plein écran sur l'écran de la fenêtre multimédia, derrière la fenêtre multimédia : masquez la fenêtre multimédia pour l'afficher, par exemple pour voir les participants.

Quand **Les ancrer avec Windows** est activé, M³ ancre les deux fenêtres côte à côte avec l'ancrage de Windows lui-même, comme si vous les aviez fait glisser vers les bords de l'écran : faire glisser la bordure entre elles redimensionne donc les deux. Pour cela, M³ met chaque fenêtre au premier plan un court instant.

Le bouton **Disposer les fenêtres** dans la fenêtre contextuelle de Zoom remet tout en place à tout moment. La disposition des fenêtres est enregistrée pour chaque ordinateur, puisqu'elle dépend de ses écrans.

**Par défaut** : désactivé

### Intégration OBS Studio {#settings-guide-obs-integration}

#### Activer OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Activez l'intégration OBS Studio pour le changement automatique de scène.

**Par défaut** : `faux`

:::warning Note importante

**Configuration audio requise** : L'intégration OBS Studio ne gère que le partage d'écran. L'audio des médias M³ **n'est pas automatiquement transmis** aux participants Zoom lorsque vous utilisez OBS Studio. Vous devez configurer les paramètres Son d'origine de Zoom ou utiliser « Partager le son de l'ordinateur » pour vous assurer que les participants à la réunion peuvent entendre les médias. Voir le [Guide de l'utilisateur](/user-guide#audio-configuration) pour les instructions détaillées de configuration audio.

**Note** : L'intégration Zoom utilise le partage d'écran natif de Zoom, qui gère l'audio plus facilement que l'intégration OBS Studio.

:::

#### Port OBS {#obs-port}

<!-- **Setting**: `obsPort` -->

Le numéro de port pour se connecter au WebSocket OBS Studio.

**Par défaut** : Aucune

#### Mot de passe OBS {#obs-password}

<!-- **Setting**: `obsPassword` -->

Le mot de passe pour la connexion WebSocket OBS Studio.

**Par défaut** : Aucune

#### Scènes OBS {#obs-scenes}

Configurez quelles scènes OBS utiliser pour différents usages :

- **Scène caméra** : Scène montrant la caméra/l'estrade
- **Scène média** : Scène pour afficher les médias
- **Scène image** : Scène pour afficher les images (par exemple, une scène PiP montrant à la fois les médias et l'orateur)

#### Options avancées OBS {#obs-advanced-options}

- **Ne pas partager automatiquement les images** : Retarder le partage d'images vers OBS jusqu'à ce qu'elles soient déclenchées manuellement
- **Basculement rapide** : Activer le basculement rapide on/off pour l'intégration OBS
- **Changer de scène après les médias** : Retourner automatiquement à la scène précédente après les médias
- **Se souvenir de la scène précédente** : Se souvenir de la scène précédente et la restaurer
- **Masquer les icônes** : Masquer les icônes liées à OBS dans l'interface
- **Commandes d'enregistrement** : Affiche les commandes permettant de démarrer et d'arrêter l'enregistrement dans OBS Studio depuis M³

:::warning Note importante

**Configuration audio requise** : L'intégration OBS Studio ne gère que le changement de vidéo/scène. L'audio des médias M³ **n'est pas automatiquement transmis** à Zoom ou OBS. Le flux vidéo fonctionne comme une caméra virtuelle sans son, tout comme une webcam. Vous devez configurer les paramètres Son d'origine de Zoom ou utiliser « Partager le son de l'ordinateur » pour vous assurer que les participants à la réunion peuvent entendre les médias. Voir le [Guide de l'utilisateur](/user-guide#audio-configuration) pour les instructions détaillées de configuration audio.

**Alternative** : Envisagez d'utiliser l'intégration Zoom à la place, car elle utilise le partage d'écran natif de Zoom qui gère l'audio plus facilement.

:::

### Événements personnalisés {#custom-events}

#### Activer les événements personnalisés {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Activer les raccourcis personnalisés qui seront déclenchés lorsqu'un événement spécifique est détecté (par exemple, les médias sont lus, mis en pause ou arrêtés).

**Par défaut** : `faux`

#### Raccourcis d'événements personnalisés {#custom-event-shortcuts}

##### Raccourci de l'événement de lecture de média {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Raccourci qui est déclenché lorsque le média est lu.

**Par défaut** : Aucune

##### Raccourci de l'événement de mise en pause {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Raccourci déclenché lorsque le média est mis en pause.

**Par défaut** : Aucune

##### Raccourci de l'événement de média arrêté {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Raccourci qui est déclenché lorsque le média est arrêté.

**Par défaut** : Aucune

##### Raccourci de l'événement de cantique final d'une réunion {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Raccourci qui est déclenché lorsque la lecture du dernier cantique se termine pendant une réunion.

**Par défaut** : Aucune

### Enregistrement des réunions {#meeting-recordings}

#### Activer l'intégration d'application d'enregistrement externe {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Permettre à M³ de contrôler une application d'enregistrement séparée à l'aide de raccourcis clavier. Cette fonction n'enregistre pas directement dans M³ ; elle transmet plutôt les raccourcis configurés lorsque vous cliquez sur **Démarrer l'enregistrement** ou **Arrêter l'enregistrement** dans la fenêtre contextuelle des enregistrements de réunion, vers l'application d'enregistrement.

Cette option est masquée lorsque le contrôle des enregistrements pour OBS Studio est activé. Si vous utilisez OBS Studio, utilisez plutôt les contrôles d'enregistrement d'OBS Studio dans l'intégration d'OBS Studio.

**Par défaut** : `faux`

#### Raccourcis et dossier pour les enregistrements {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configurez le raccourci clavier qui lance l'enregistrement, un raccourci facultatif qui interrompt l'enregistrement, ainsi que le dossier dans lequel l'application externe enregistre les fichiers. Si aucun raccourci d'arrêt n'est défini, M³ réutilisera le raccourci de démarrage. Lorsqu'un dossier est configuré, M³ affichera un bouton pour l'ouvrir.

## Interface et raccourcis {#interface-shortcuts}

### Raccourcis clavier {#settings-guide-keyboard-shortcuts}

#### Activer les raccourcis clavier {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Activez les raccourcis clavier personnalisables pour le contrôle des médias.

**Par défaut** : `faux`

#### Raccourcis de contrôle des médias {#media-control-shortcuts}

Configurez les raccourcis pour la lecture des médias :

- **Fenêtre multimédia** : Ouvrir/fermer la fenêtre multimédia
- **Média précédent** : Aller à l'élément multimédia précédent
- **Média suivant** : Aller à l'élément multimédia suivant
- **Pause/Reprendre** : Mettre en pause ou reprendre la lecture des médias
- **Arrêter la lecture** : Arrêter la lecture des médias
- **Basculement de la musique** : Basculer la musique de fond

### Bouton « Ajouter des médias » {#add-more-media-button}

#### Sections avec un bouton Ajouter des médias {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Choisissez les sections de la réunion qui afficheront leur propre bouton permettant d'ajouter vos propres fichiers multimédias, en plus du bouton « Ajouter des médias » situé dans la barre d'outils supérieure, qui fonctionne toujours pour toutes les sections.

**Par défaut** : « Discours public », « Vie chrétienne », « Visite du responsable de circonscription » et « Personnalisé »

#### Bouton « Ajouter des médias » compact {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

N'afficher qu'une icône pour le bouton « Ajouter des médias » / « Ajouter un cantique » dans les en-têtes de section. Lorsque cette option est désactivée, le bouton affiche également du texte à côté de l'icône s'il y a suffisamment d'espace.

**Par défaut** : `vrai`

### Poignée de glissement des médias {#media-drag-handle}

#### Afficher la poignée de glissement {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Afficher une petite poignée sur chaque élément multimédia pour pouvoir le faire glisser et le réorganiser. Il est toujours possible de réorganiser les éléments multimédias en les faisant glisser en cliquant n'importe où sur ceux-ci ; cette option n'a pour seul effet que d'afficher ou de masquer l'icône de poignée.

**Par défaut** : `vrai`

### Notes sur les médias {#media-notes}

#### Notes sur les éléments multimédias {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Ajouter une courte note à n'importe quel élément multimédia, avec **Ajouter une note** dans son menu : par exemple, le mot ou l'expression que l'orateur utilisera comme repère pour afficher une image ou une vidéo pendant le discours public. La note s'affiche sous le nom de l'élément, uniquement dans M³. Elle ne s'affiche jamais dans la fenêtre multimédia ni dans l'affichage à distance, n'est jamais utilisée dans les noms des fichiers exportés et n'est jamais incluse dans les rapports d'erreurs. Le nom de l'élément lui-même ne change pas. Désactiver cette option masque les notes sans les supprimer.

**Par défaut** : `faux`

### Images agrandies {#image-zoom-pan}

Une fois qu'une image est agrandie, faire glisser sa miniature déplace l'image. Ces paramètres aident à la déplacer exactement horizontalement ou verticalement, ce qui est difficile à réussir en la faisant glisser, surtout lorsqu'elle est très agrandie. Voir [Zoom et panoramique](/user-guide#zoom-pan).

#### Afficher des flèches sur les images agrandies {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Afficher des boutons fléchés en haut à droite de la miniature d'une image agrandie, lorsque vous la survolez, pour vous déplacer dans l'image en ligne droite : vers le haut, le bas, la gauche ou la droite. Cliquez sur une flèche pour vous déplacer un peu, ou maintenez-la enfoncée pour continuer à vous déplacer. Vous pouvez aussi toujours faire glisser la miniature. Les flèches apparaissent aussi sur une image agrandie dans la [vue Préparer](/user-guide#prepare-media).

**Par défaut** : `faux`

#### Maintenir Maj pour déplacer les images agrandies en ligne droite {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

Pendant que vous faites glisser la miniature d'une image agrandie, maintenez la touche Maj enfoncée pour déplacer l'image uniquement horizontalement ou uniquement verticalement, selon la direction dans laquelle vous l'avez le plus fait glisser depuis le début du glissement. Relâchez Maj pour la déplacer de nouveau librement. Maj + clic sélectionne toujours une plage d'éléments multimédias, et Maj + molette de la souris permet toujours de zoomer. Cela fonctionne de la même façon lorsque vous faites glisser une image dans la [vue Préparer](/user-guide#prepare-media).

**Par défaut** : `faux`

### Annulation {#undo}

#### Permettre d'annuler les modifications de la liste des médias {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

Après que vous avez masqué, supprimé ou déplacé des éléments multimédias, M³ affiche pendant quelques secondes une notification avec un bouton **Annuler**. Le déplacement comprend le fait de faire glisser des éléments dans un nouvel ordre ou vers une autre section, **Déplacer vers la section**, **Déplacer vers le haut**/**Déplacer vers le bas** et **Réinitialiser le tri**.

Vous pouvez aussi appuyer sur Ctrl+Z (Cmd+Z sur un Mac) dans la liste des médias pour annuler vos modifications récentes une à une, jusqu'aux 20 dernières. Les modifications peuvent être annulées jusqu'à ce que vous passiez à un autre jour ou changiez de profil. Dans un champ de texte, Ctrl+Z annule toujours votre saisie, comme d'habitude. Si vous avez attribué Ctrl+Z à l'un des [raccourcis clavier](#settings-guide-keyboard-shortcuts) de M³, ce raccourci est prioritaire : utilisez plutôt le bouton **Annuler**.

Si la liste des médias a changé entre-temps, par exemple parce que les médias d'une réunion ont été mis à jour et qu'un élément que l'annulation rétablirait n'existe plus, M³ indique que la modification ne peut plus être annulée et laisse la liste telle quelle.

**Par défaut** : `faux`

### Actions rapides pour avant et après les réunions {#before-after-meeting-quick-actions}

#### Afficher les actions rapides de réunion {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Afficher un panneau d'avant-réunion et d'après-réunion comprenant des commandes utiles (musique de fond, enregistrement) ainsi qu'une liste de contrôle personnalisable pour chacun d'entre eux.

**Par défaut** : `vrai`

Les catégories et les tâches des listes de contrôle, tant pour les rubriques d'avant-réunion que d'après-réunion, sont gérées à partir de cette même section de paramètres : vous pouvez ajouter, renommer, réorganiser ou supprimer des catégories et des tâches selon les besoins de votre assemblée.

## Paramètres avancés {#advanced-settings}

### Transfert des paramètres du profil {#profile-settings-transfer}

Exporter les paramètres du profil actuel vers un fichier JSON, ou importer un fichier de paramètres de profil précédemment exporté. L'importation remplace les paramètres du profil actuel.

### Heure exacte {#correct-time}

<!-- **Setting**: `correctClock` -->

Si l'horloge de cet ordinateur retarde ou avance de 30 secondes à 15 minutes, M³ se fie plutôt à l'heure exacte, qu'il vérifie en ligne, et vous en informe. Le compte à rebours avant la réunion, le minuteur de réunion, la musique de fond, les automatisations Zoom et l'affichage à distance la suivent tous. Vous n'avez rien à faire, et M³ ne modifie jamais l'horloge de l'ordinateur.

Si le décalage est plus important, c'est que la date, l'heure ou le fuseau horaire est mal réglé : M³ vous en informe alors et se fie à l'horloge de l'ordinateur. Sans connexion Internet, M³ se fie aussi à l'horloge de l'ordinateur.

Ce paramètre est commun à tous les profils : il est donc marqué **Tous les profils**. Dans les paramètres de M³, il se trouve dans la carte **Préférences globales**.

**Par défaut** : `vrai`

### Zone à risque {#danger-zone}

:::warning Avertissement

Ces paramètres ne doivent être modifiés que si vous comprenez leurs implications.

:::

Le paramètre d'accélération graphique ci-dessous est commun à tous les profils : il est donc marqué **Tous les profils**. Dans les paramètres de M³, il se trouve dans la carte **Préférences globales**.

#### Adresse du site web {#base-url}

<!-- **Setting**: `baseUrl` -->

Entrez l'adresse utilisée pour accéder au site officiel des Témoins de Jéhovah.

**Par défaut** : `jw.org`

#### Accélération graphique {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Choisissez comment M³ utilise le GPU sur cet ordinateur. Il s'agit d'un réglage propre à l'ordinateur, et non à un profil ; sa modification nécessite un redémarrage. Il est sans risque de le modifier : choisissez le mode qui fonctionne le mieux sur cet ordinateur.

**Options** :

- **Pleine accélération** : tout est dessiné et décodé par le GPU. Meilleures performances ; utilisez ce mode, sauf si vous constatez des problèmes graphiques.
- **Interface logicielle, vidéo matérielle** : l'interface est dessinée par le CPU, tandis que le décodage et l'affichage des vidéos restent sur le GPU. La vidéo reste fluide, mais le défilement et le déplacement des fenêtres peuvent être plus lents. C'est la solution recommandée en cas d'anomalies graphiques, de scintillements ou d'écrans noirs.
- **Tout en logiciel** : aucune utilisation du GPU. L'option la plus lente pour la vidéo ; utilisez-la uniquement si les autres modes posent encore problème.

**Par défaut** : Pleine accélération

#### Désactiver le rappel concernant l'accélération matérielle {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Masquer le rappel indiquant qu'un mode graphique logiciel est actif. Le rappel renvoie au paramètre graphique, où l'accélération peut être réactivée.

**Par défaut** : `faux`

#### Désactiver le téléchargement des médias {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Désactiver complètement le téléchargement automatique des médias. Utilisez ceci uniquement pour les profils qui seront utilisés pour des événements spéciaux ou des configurations personnalisées.

**Par défaut** : `faux`

## Conseils pour une configuration optimale {#configuration-tips}

### Pour les nouveaux utilisateurs {#new-users}

1. Démarrez avec l'assistant de configuration pour définir les paramètres de base
2. Activez l'option « Activer la fonction de lecture des médias » pour accéder aux fonctionnalités de présentation
3. Configurez votre horaire de réunion avec précision
4. Configurez l'intégration OBS si vous utilisez des réunions hybrides

### Pour les utilisateurs avancés {#advanced-users}

1. Utilisez un dossier partagé pour ajouter des médias depuis un stockage cloud, comme Dropbox ou OneDrive
2. Activer l'exportation automatique des médias à des fins de sauvegarde
3. Configurez les raccourcis clavier pour une utilisation efficace
4. Configurez l'intégration Zoom pour le partage d'écran automatique

### Optimisation des performances {#performance-optimization}

1. Mettez en cache les vidéos des cantiques pour de meilleures performances
2. Utilisez la résolution maximale appropriée pour vos besoins
3. Configurer l'effacement automatique du cache pour gérer l'espace disque
4. Envisagez d'utiliser le paramètre de connexion limitée si votre bande passante est limitée

### Résolution des problèmes {#settings-guide-troubleshooting}

- Si les médias ne se téléchargent pas, vérifiez les paramètres de votre horaire de réunion
- Si l'intégration OBS ne fonctionne pas, vérifiez les paramètres du port et du mot de passe
- Si les performances sont lentes, essayez d'activer le cache supplémentaire ou de réduire la résolution
- Si vous rencontrez des problèmes de langue, vérifiez les paramètres de langue de l'interface et des médias
- Si les participants Zoom ne peuvent pas entendre le son des médias, configurez les paramètres Son d'origine de Zoom ou utilisez « Partager le son de l'ordinateur »
- **Conseil** : Envisagez d'utiliser l'intégration Zoom à la place d'OBS Studio pour une gestion audio plus simple.
