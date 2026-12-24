# Guide de l'utilisateur {#user-guide}

Ce guide utilisateur complet vous aidera à maîtriser toutes les fonctionnalités de M³, de la configuration de base aux techniques avancées de présentation de médias.

## Pour commencer {#getting-started}

### Téléchargement et installation {#download-and-install}

Obtenez la dernière version sur la [page de téléchargement](download). Elle recommande la meilleure version pour votre appareil et affiche la dernière version.

### Premier lancement {#first-launch}

Lorsque vous lancez M³ pour la première fois, vous serez guidé à travers un assistant de configuration qui configurera les paramètres essentiels pour votre assemblée locale :

1. **Choisissez votre langue d'interface** - Ceci détermine dans quelle langue les menus et boutons de M³ seront affichés
2. **Sélectionnez le type de profil** - Choisissez « Régulier » pour un usage normal de l'assemblée locale ou « Autre » pour des événements spéciaux
3. **Configurez les informations de l'assemblée locale** - Entrez les détails de votre assemblée locale ou utilisez la fonction de recherche automatique
4. **Configurez l'horaire des réunions** - Configurez vos heures de réunion de semaine et de fin de semaine
5. **Fonctionnalités optionnelles** - Configurez l'intégration OBS, la musique de fond et d'autres fonctionnalités avancées

:::tip Astuce

Prenez votre temps pendant la configuration - mais vous pourrez toujours modifier ces paramètres plus tard dans le menu Paramètres.

:::

### Aperçu de l'interface principale {#main-interface}

L'interface principale de M³ se compose de plusieurs zones clés :

- **Tiroir de navigation** - Accédez à différentes sections et paramètres
- **Vue calendrier** - Parcourez les médias par date
- **Liste des médias** - Affichez et gérez les médias pour les dates sélectionnées
- **Barre d'outils** - Accès rapide aux fonctions communes
- **Barre d'état** - Affiche la progression des téléchargements, la musique de fond et le statut de connexion OBS Studio

## Gestion des médias {#user-guide-media-management}

### Comprendre la vue calendrier {#calendar-view}

Cliquez sur la date en haut de la fenêtre pour ouvrir le calendrier. Il affiche toutes les semaines pour lesquelles M³ prépare des médias, à commencer par la semaine en cours :

- **Semaines** - Chaque ligne est une semaine du lundi au dimanche, nommée « Cette semaine », « La semaine prochaine », « Dans 2 semaines » et ainsi de suite, avec ses dates
- **Jours de réunion** - Les jours de réunion sont colorés selon leur état : en vert quand leurs médias sont prêts, en orange quand ils ne le sont pas encore, et en rouge s'ils n'ont pas pu être récupérés. Les jours avec des médias que vous avez ajoutés vous-même apparaissent en violet. Une légende sous le calendrier explique les couleurs
- **Semaines spéciales** - Pendant la visite du responsable de circonscription et la semaine du Mémorial, les jours de réunion de la semaine prennent sa couleur, et son nom s'affiche sous ses dates. Une étiquette à côté de la date, en haut de la fenêtre, indique ce qui change le jour sélectionné
- **Clavier** - Utilisez les touches fléchées pour naviguer entre les jours, et Entrée pour en sélectionner un

### Organiser les médias {#organizing-media}

M³ organise automatiquement les médias par type de réunion et section :

- **Sections de réunion** - Les médias sont regroupés par parties de réunion (Discours public, Joyaux de la Parole de Dieu, etc.)
- **Sections personnalisées** - Vous pouvez créer des sections personnalisées pour des médias supplémentaires si aucune réunion n'est programmée ce jour-là
- **Tri manuel** - Faites glisser les éléments multimédias pour les classer dans l'ordre souhaité, et réinitialisez l'ordre si nécessaire
- **Annulation** - Activez **Permettre d'annuler les modifications de la liste des médias** dans les paramètres pour annuler le masquage, la suppression ou le déplacement de médias, avec le bouton **Annuler** qu'affiche M³ pendant quelques secondes ou avec Ctrl+Z (Cmd+Z sur un Mac)
- **Lecture en boucle** - Lire un élément multimédia en boucle ou répéter tous les éléments d'une section jusqu'à ce que la lecture soit arrêtée manuellement
- **Notes pour l'opérateur** - Lorsque l'option **Notes sur les éléments multimédias** est activée dans les Paramètres, ajoutez une courte note à un élément multimédia depuis son menu, comme le mot que l'orateur dira quand il faudra l'afficher. La note s'affiche sous le nom de l'élément, uniquement dans M³ : l'auditoire ne la voit jamais

### Médias cachés et manquants {#hidden-and-missing-media}

Il est possible de masquer les fichiers multimédias dans la liste sans supprimer les fichiers téléchargés automatiquement. Si des fichiers multimédias ont été masqués par erreur, utilisez l'option **Afficher les médias masqués** pour le jour sélectionné, ou annulez aussitôt le masquage si l'option **Permettre d'annuler les modifications de la liste des médias** est activée.

Si M³ signale des médias manquants, vérifiez d'abord si le contenu devrait devenir disponible à l'approche de la date de la réunion. Vous pouvez également ajouter manuellement l'élément manquant via le menu **Ajouter des médias** ou en le faisant glisser dans la liste des médias.

## Présentation des médias {#media-presentation}

### Ouvrir le lecteur multimédia {#opening-media-player}

Pour présenter des médias lors d'une réunion :

1. Sélectionnez la date et l'élément multimédia que vous souhaitez présenter
2. Cliquez sur le bouton de lecture ou utilisez le raccourci clavier
3. La lecture du média commencera dans la fenêtre multimédia
4. Utilisez les contrôles pour lire, mettre en pause ou naviguer dans les médias

### Contrôles du lecteur multimédia {#media-player-controls}

Le lecteur multimédia fournit des contrôles complets :

- **Lecture/Pause** - Démarrer ou mettre en pause la lecture des médias
- **Arrêter** - Arrêter la lecture

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **Zoom/panoramique** - Maintenez la touche Ctrl ou Maj enfoncée et utilisez la molette de la souris, ou pincez avec deux doigts sur le pavé tactile, pour zoomer, puis faites glisser pour faire un panoramique (pour les images ; voir [Zoom et panoramique](#zoom-pan) pour un déplacement en ligne droite)
- **Aperçu en direct** - Lorsque cette option est activée, affiche, dans la fenêtre principale, un aperçu de la fenêtre multimédia que voit l'auditoire
- **Vitesse de lecture** - Lorsque cette option est activée dans les paramètres, vous pouvez régler la vitesse de lecture audio et vidéo à partir du menu contextuel d'un élément multimédia

### Fonctionnalités de présentation avancées {#advanced-presentation}

#### Minutage personnalisé {#custom-timing}

Définissez des temps de début et de fin personnalisés pour les vidéos et les fichiers audio, afin que seule une partie en soit lue à l'écran. Cela se fait dans la vue Préparer (voir [Préparer un média avant de l'afficher](#prepare-media)) :

1. Cliquez sur la durée en haut à gauche de la miniature de l'élément, ou choisissez **Préparer** dans son menu
2. Définissez le début et la fin : faites glisser les poignées de la barre verte, saisissez les temps, ou allez à la bonne image et cliquez sur **Commencer ici** ou **Terminer ici**
3. Fermez la vue. Les modifications s'appliquent au fur et à mesure : **Annuler les modifications** rétablit ce que l'élément avait à l'ouverture de la vue, et **Réinitialiser** lit de nouveau tout le fichier

La durée affichée sur la miniature indique alors les temps de début et de fin.

#### Zoom et panoramique {#zoom-pan}

Pour les images :

- **Zoom avant/arrière** - Maintenez la touche Ctrl ou Maj enfoncée et utilisez la molette de la souris, pincez avec deux doigts sur le pavé tactile ou utilisez les contrôles de zoom sur la miniature
- **Panoramique** - Une fois l'image agrandie, cliquez sur la miniature et faites-la glisser pour déplacer l'image (faites glisser le reste de la ligne pour réorganiser l'élément)
- **Déplacer en ligne droite** - Pour déplacer une image agrandie exactement horizontalement ou verticalement, activez l'un de ces paramètres ou les deux, sous Interface et raccourcis :
  - [**Maintenir Maj pour déplacer les images agrandies en ligne droite**](/settings-guide#enable-image-pan-axis-lock) : maintenez la touche Maj enfoncée pendant que vous faites glisser la miniature, et l'image se déplace uniquement dans la direction où vous la faites le plus glisser
  - [**Afficher des flèches sur les images agrandies**](/settings-guide#show-image-pan-buttons) : des flèches apparaissent en haut à droite de la miniature quand vous la survolez. Cliquez sur l'une d'elles pour vous déplacer un peu dans cette direction, ou maintenez-la enfoncée pour continuer à vous déplacer
- **Réinitialiser le zoom** - Cliquez pour revenir au zoom original

#### Préparer un média avant de l'afficher {#prepare-media}

Vous pouvez préparer une vidéo, un fichier audio ou une image dans la fenêtre principale, avant que qui que ce soit ne le voie. Choisissez **Préparer** dans son menu (son bouton **…**, ou un clic droit dessus), ou cliquez sur la durée affichée sur sa miniature. La vue qui s'ouvre est marquée **Hors antenne** et entourée d'un cadre vert en pointillés : rien de ce qu'elle contient n'atteint la fenêtre multimédia, et les vidéos y sont lues sans le son.

Pour les vidéos et les fichiers audio :

- **Barre de temps** - Faites-la glisser pour trouver un moment dans le média
- **Image précédente/suivante** - Reculez ou avancez d'une image à la fois avec les boutons fléchés, ou les touches **←** et **→** (maintenez **Maj** enfoncée pour vous déplacer d'une seconde). Les fichiers audio, eux, se déplacent un peu à la fois
- **Barre verte** - La partie lue à l'écran. Faites glisser ses poignées pour déplacer le début ou la fin, et le média s'affiche à l'endroit où elles se trouvent. Une poignée sélectionnée se déplace d'une image avec **←** et **→** (d'une seconde avec **Maj**)
- **Commencer ici / Terminer ici** - Faites de la position actuelle le point où le média commence ou s'arrête à l'écran
- **Champs Début / Fin** - Saisissez un temps exact, comme `1:05.5` (ou `65.5` secondes), puis appuyez sur **Entrée**. Un début placé après la fin lit jusqu'à la fin du fichier, et une fin placée avant le début lit depuis le début. Un temps que le média ne peut pas avoir est remis à sa valeur précédente
- **Durée** - Combien de temps le média est lu à l'écran. **Réinitialiser** lit de nouveau tout le fichier
- **Fréquence d'images** - Tant qu'une vidéo n'a pas été lue un instant dans cette vue, M³ suppose qu'elle a 24 images par seconde. Lisez-la brièvement, et les boutons d'image avancent ou reculent exactement d'une de ses propres images à la fois

Les modifications s'appliquent au fur et à mesure, et la durée affichée sur la miniature suit. **Annuler les modifications** rétablit le début, la fin, le zoom et le panoramique qu'avait l'élément à l'ouverture de la vue. Si un fichier est manquant, son début et sa fin peuvent quand même être définis, en les saisissant ou avec la barre verte.

Pour les images, zoomez avec la molette de la souris, en pinçant le pavé tactile ou avec les boutons de zoom, et faites glisser l'image pour la déplacer. La miniature de l'image suit, tout comme la fenêtre multimédia une fois l'image affichée. Si les paramètres permettant de déplacer les images agrandies en ligne droite sont activés (voir [Zoom et panoramique](#zoom-pan)), les flèches apparaissent ici aussi en haut à droite de l'image agrandie, et maintenir la touche Maj enfoncée pendant le glissement la fait se déplacer uniquement horizontalement ou verticalement.

**Afficher à l'écran** ferme la vue et affiche l'élément, exactement comme son bouton de lecture. Ce bouton n'est pas disponible pendant la lecture d'une vidéo ou d'un fichier audio : arrêtez-la d'abord. L'élément actuellement affiché à l'écran ne peut pas être préparé, car ses modifications apparaîtraient immédiatement.

#### Raccourcis clavier {#user-guide-keyboard-shortcuts}

Configurez des raccourcis clavier personnalisés pour un accès rapide. Notez qu'aucun raccourci clavier n'est défini par défaut.

**Contrôles de médias intégrés** (lorsque la fenêtre principale est au premier plan et affiche la liste des médias) :

- **Tab/Shift+Tab** - Naviguer entre les éléments multimédias
- **Flèche haut/bas** - Naviguer entre les éléments multimédias
- **Espace** - Lire/Mettre en pause les médias
- **Échap** - Arrêter les médias

**Raccourcis personnalisables** (lorsqu'ils sont activés dans les paramètres) :

- **Fenêtre multimédia** : Ouvrir/fermer la fenêtre multimédia
- **Média précédent/suivant** - Naviguer entre les médias
- **Pause/Reprendre** : Mettre en pause ou reprendre la lecture des médias
- **Arrêter la lecture** : Arrêter la lecture des médias
- **Basculer la musique** - Contrôler la musique de fond

**Note (\*) :** Raccourci global - disponible même lorsque l'application n'est pas au premier plan

## Outils d'affichage {#display-tools}

### Fenêtre multimédia {#media-display-window}

La fenêtre multimédia est celle qui est visible pour l'auditoire. Elle peut être affichée sur un écran externe ou utilisée en mode fenêtré, selon votre configuration matérielle.

Utilisez la fenêtre contextuelle d'affichage pour :

- Afficher ou masquer la fenêtre multimédia
- Choisir l'écran ou le type de fenêtre
- Sélectionner un arrière-plan temporaire personnalisé au lieu du texte de l'année
- Utiliser le flux d'une caméra comme arrière-plan. Ceci est principalement utilisé dans les assemblées locales qui tiennent leurs réunions en langue des signes.

Veuillez noter que les arrière-plans personnalisés sont temporaires et ne sont pas enregistrés à la fermeture de M³.

### Minuteur de réunion {#user-guide-meeting-timer}

Lorsque le minuteur de réunion est activé, M³ peut afficher une fenêtre de minuteur séparée pour chronométrer les interventions des participants. Le minuteur peut compter à la hausse ou à la baisse, afficher l'heure actuelle, indiquer le temps restant avant le début d'une réunion prévue et, si nécessaire, signaler les dépassements de temps ou indiquer si la réunion est en avance ou en retard par rapport à l'horaire prévu.

Le minuteur est une fonctionnalité bêta et ne doit être utilisé que s'il est approuvé localement.

#### Parties de la réunion {#user-guide-timer-parts}

La fenêtre contextuelle du minuteur, dans l'îlot d'actions, affiche la liste des parties de la réunion du jour sélectionné. Pour les réunions de semaine, choisissez le nombre de parties des sections « Applique-toi au ministère » et « Vie chrétienne » ; les minutes de chaque section sont réparties également entre ses parties, et chacune d'elles peut ensuite être ajustée librement à l'aide des boutons **+** et **−** ou en cliquant dessus. N'importe quelle partie peut être réglée sur le nombre de minutes de votre choix, y compris 0 pour l'ignorer. Une icône d'avertissement signale les sections dont la durée totale des parties ne correspond pas au temps qui leur est alloué, mais elle ne modifie jamais rien d'elle-même.

Si le nombre de parties n'a pas encore été choisi lorsqu'une partie d'une réunion de semaine est démarrée, M³ le demande d'abord, une fois par réunion. La partie est chronométrée à partir du moment où elle a été démarrée, même pendant que M³ pose la question.

Lorsque [**Chronométrer les conseils à part**](/settings-guide#timer-separate-counsel) est activé, la minute de conseils qui suit la lecture de la Bible et chaque partie de la section « Applique-toi au ministère » apparaît sous cette partie et est chronométrée à part, pour que le président voie combien de temps il lui reste.

Des **parties personnalisées** peuvent être ajoutées n'importe quel jour, pour les rapports du Collège central, les programmes spéciaux ou tout autre élément ne figurant pas dans l'horaire habituel. Les jours sans réunion, le minuteur comporte au départ une partie personnalisée par section de médias personnalisée.

Le nombre de parties, les durées modifiées, les parties personnalisées et les temps enregistrés sont conservés pour chaque journée : ils restent ainsi disponibles après un redémarrage de M³, et les temps d'une réunion ne se mélangent jamais à ceux d'une autre. Les temps enregistrés d'une journée peuvent être effacés en une seule fois à l'aide du bouton **Réinitialiser tous les temps enregistrés pour cette journée**, et un rapport de chronométrage au format PDF peut être exporté à tout moment.

#### Alerte main levée {#user-guide-timer-hand-alert}

Dans la fenêtre contextuelle du minuteur, le bouton **Alerte main levée** fait apparaître une grande main sur l'affichage du minuteur afin d'attirer l'attention du président, par exemple lorsque quelqu'un a levé la main sur Zoom. Avec la [gestion des mains levées du gestionnaire de réunions Zoom](/settings-guide#zoom-meeting-manager-hand-alert), M³ affiche automatiquement cette alerte, accompagnée du nom de la personne, chaque fois que quelqu'un lève la main dans Zoom, et vous permet, en un seul clic pour chaque action, de réactiver son micro, puis de le couper et de baisser sa main.

#### Minuteur sur tablette {#user-guide-timer-remote}

L'[affichage à distance](/settings-guide#remote-view), une fonction facultative, montre sur une tablette ou un téléphone placé au pupitre le minuteur, le compte à rebours avant la réunion, les mains levées dans Zoom et, en version bêta, les images et vidéos qu'affiche la fenêtre multimédia : l'orateur voit ainsi le temps restant en toute discrétion, tandis que toutes les commandes restent dans M³. Associez l'appareil une seule fois en scannant le code QR qu'affiche M³ ou en saisissant le code indiqué : le bouton de l'affichage à distance sur l'îlot d'actions ouvre sa fenêtre contextuelle, et M³ l'ouvre de lui-même avant les réunions tant qu'aucun appareil associé ne s'est connecté. Son affichage ciblé montre le temps dans un anneau de progression, avec à côté les noms des participants Zoom qui ont levé la main ; un paramètre permet de garder ces noms dans cette liste en tout temps. La page garde aussi l'écran de la tablette allumé tant qu'elle est ouverte, afin qu'il ne se verrouille pas en pleine partie.

#### Accès rapide {#user-guide-timer-quick-access}

Lorsque vous survolez le bouton du minuteur dans l'îlot d'actions, la partie en cours de chronométrage s'affiche, avec les boutons Démarrer, Mettre en pause, Arrêter et Partie suivante. Un paramètre permet également d'ancrer, sur le côté droit de la fenêtre principale, un panneau du minuteur toujours visible, qui contient la liste complète des parties et les commandes du minuteur. Consultez le [Guide des paramètres](/settings-guide#timer-quick-access).

## Musique de fond {#user-guide-background-music}

### Configuration de la musique de fond {#background-music-setup}

La musique de fond joue automatiquement avant les réunions et s'arrête au moment approprié :

1. **Activer la musique** - Activez la musique de fond dans les paramètres
2. **Démarrage automatique** - La musique démarrera automatiquement lorsque M³ se lance, si approprié
3. **Arrêt de réunion** - La musique s'arrête automatiquement avant l'heure de début de la réunion
4. **Contrôle manuel** - Utilisez le bouton de musique dans la barre d'état pour démarrer/arrêter manuellement
5. **Redémarrage** - Reprenez la musique après les réunions d'un clic

## Intégration Zoom {#user-guide-zoom-integration}

M³ peut s'intégrer avec Zoom pour le partage d'écran automatique :

1. **Activer l'intégration** - Activez l'intégration Zoom dans les paramètres
2. **Configurer le raccourci** - Configurez le raccourci clavier de partage d'écran qui est configuré dans Zoom. Assurez-vous que la case à cocher « global » est cochée dans Zoom.
3. **Contrôle automatique** - M³ basculera automatiquement le partage d'écran dans Zoom selon les besoins
4. **Contrôle manuel** - Vous pouvez toujours contrôler manuellement le partage d'écran en utilisant Zoom si nécessaire

### Étapes des parties sur Zoom {#zoom-part-steps}

Une personne qui présente une partie depuis Zoom apparaît sur le téléviseur dans la fenêtre de Zoom, derrière la fenêtre multimédia. Pour chaque partie présentée depuis Zoom, M³ peut ajouter deux étapes à la liste des médias : **Masquer les médias**, à cliquer au début de la partie pour que le téléviseur affiche Zoom, et **Afficher les médias**, à cliquer une fois la partie terminée. Après un clic sur la première, la seconde porte la mention **Suivante**. Pour voir comment cela fonctionne, [essayez la configuration de Zoom](/zoom-display-setup-demo) dans votre navigateur.

- **Avant la réunion** - Quand M³ demande si quelqu'un sera sur Zoom, répondez **Oui**, puis choisissez les parties. **Sélectionner toutes les parties habituelles** et **Tous les exposés d'élèves** en choisissent plusieurs à la fois, et **Ajouter une autre partie** ajoute une partie de votre choix, comme une interview. Avant la réunion de fin de semaine, le discours public est déjà choisi. Les parties sont numérotées comme dans le cahier Vie et ministère : de 1 à 3 pour les parties de la section **Joyaux de la Parole de Dieu**, et à partir de 4 pour les exposés d'élèves. Les parties de la section **Vie chrétienne** et l'**étude biblique de l'assemblée** sont numérotées une fois que le nombre de parties de la semaine est défini dans le minuteur de réunion.
- **Les médias d'une partie** - Lors de la réunion de semaine, une section comporte plusieurs parties : M³ demande donc quels médias de la section accompagnent chaque partie choisie, et place ses étapes autour d'eux. Choisissez **Aucun de ces médias** pour les placer à la fin des médias de la section. M³ ne pose pas la question pour le discours public, l'étude de La Tour de Garde ou les discours du responsable de circonscription, qui ont leur propre section, ni pour l'étude biblique de l'assemblée, dont il connaît déjà les médias.
- **Leur emplacement** - Les étapes du discours public se placent après son cantique d'ouverture, autour des médias du discours. Faites glisser une étape, ou utilisez ses flèches, pour la déplacer n'importe où : l'étape **Afficher les médias** d'une partie reste toujours après son étape **Masquer les médias**.
- **Refaire la configuration** - Pour refaire la configuration de la réunion d'aujourd'hui, par exemple quand on apprend qu'un orateur sera sur Zoom, choisissez **Ajouter des médias** › **Configurer Zoom pour les participants à distance**, ou **Plus d'options** › **Configurer Zoom pour les participants à distance** dans la fenêtre du gestionnaire de réunions Zoom. Elle commence par les parties.
- **N'importe quel jour** - Pour modifier les parties de la réunion du jour sélectionné, choisissez **Ajouter des médias** › **Étapes des parties sur Zoom**. Décocher une partie retire ses deux étapes ; une partie cochée reçoit ses étapes à la fin de sa section. La corbeille d'une étape retire aussi les deux étapes de sa partie.

## Intégration OBS Studio {#user-guide-obs-integration}

### Configuration de l'intégration OBS Studio {#user-guide-obs-setup}

Pour utiliser M³ avec OBS Studio pour les réunions hybrides :

1. **Installer OBS Studio** - Téléchargez et installez OBS Studio
2. **Activer WebSocket** - Installez le plugin WebSocket dans OBS
3. **Configurer M³** - Entrez le port et le mot de passe OBS dans les paramètres de M³
4. **Configurer les scènes** - Créez des scènes pour la caméra, les médias et autre contenu
5. **Tester** - Vérifiez que la lecture fonctionne correctement

### Gestion des scènes OBS {#obs-scene-management}

M³ change automatiquement les scènes OBS pendant les présentations :

- **Scène caméra** - Affiche la vue de l'estrade/caméra
- **Scène média** - Affiche le contenu multimédia
- **Scène image** - Affiche les images (peut être reportée si activée)
- **Changement automatique** - Les scènes changent selon le type de média et les paramètres
- **Commandes d'enregistrement** - Si cette option est activée, M³ peut démarrer et arrêter l'enregistrement dans OBS Studio à partir de la fenêtre contextuelle d'OBS Studio

### Fonctionnalités OBS avancées {#advanced-obs}

#### Ne pas partager automatiquement les images {#user-guide-postpone-images}

Activez cette option pour retarder le partage d'images vers OBS jusqu'à ce qu'il soit déclenché manuellement :

1. Activez « Ne pas partager automatiquement les images » dans les paramètres OBS
2. Les images ne seront partagées que lorsque vous cliquerez sur le bouton **Afficher l'image pour les participants Zoom** de l'image affichée. Ceci est utile pour montrer les images à l'auditoire en personne en premier.

#### Comportement de changement de scène {#user-guide-scene-switching}

Configurez comment M³ gère les changements de scène :

- **Changer après les médias** - Retourner automatiquement à la scène précédente
- **Se souvenir de la scène précédente** - Restaurer la scène qui était active avant les médias

### Configuration audio pour les réunions hybrides {#audio-configuration}

Lorsque vous utilisez M³ avec OBS Studio pour des réunions hybrides (en personne + Zoom), vous devez configurer les paramètres audio pour vous assurer que les participants à la réunion peuvent entendre les médias :

#### Paramètres audio Zoom {#zoom-audio-settings}

**Avant chaque réunion, vous devez activer le Son d'origine dans Zoom :**

1. **Ouvrez Zoom** et allez dans Paramètres
2. **Naviguez vers Audio** → **Avancé**
3. **Activez « Afficher l'option en réunion pour “Activer le son d'origine” »**
4. **Cochez « Désactiver l'annulation d'écho »** (première case à cocher)
5. **Cochez « Désactiver la suppression de bruit »** (deuxième case à cocher)
6. **Décochez « Désactiver le mode musique haute fidélité »** (troisième case à cocher)
7. **Avant de commencer chaque réunion**, cliquez sur le bouton « Son d'origine » dans les contrôles de réunion

**Alternative : Partager le son de l'ordinateur**
Si le Son d'origine ne fonctionne pas bien dans votre configuration :

1. **Avant de lancer la lecture des médias**, allez dans l'onglet **Avancé** dans les options de partage d'écran Zoom
2. **Cochez « Partager le son de l'ordinateur »**
3. **Note** : Cette option doit être activée chaque fois que vous démarrez une nouvelle session Zoom

**Meilleure alternative** : Envisagez d'utiliser l'intégration Zoom de M³ au lieu d'OBS Studio, car elle utilise le partage d'écran natif de Zoom qui gère l'audio plus facilement et ne nécessite pas de configuration audio complexe.

#### Pourquoi la configuration audio est nécessaire {#why-audio-config}

M³ lit les médias avec du son sur votre ordinateur, mais cet audio **n'est pas automatiquement transmis** à travers le flux vidéo vers OBS Studio. C'est le même comportement que vous expérimenteriez avec n'importe quel autre lecteur multimédia.

**Le problème audio n'est pas lié à M³** - c'est une limitation de la façon dont le streaming vidéo d'OBS Studio fonctionne avec Zoom. Le flux vidéo agit comme une caméra virtuelle sans son, tout comme une webcam, vous devez donc configurer explicitement Zoom pour capturer l'audio de l'ordinateur. Cela implique que votre ordinateur a deux cartes son, et si ce n'est pas le cas, vous ne pourrez probablement pas utiliser l'intégration OBS Studio avec succès.

**Solution alternative** : Envisagez d'utiliser l'intégration Zoom à la place, car elle utilise le partage d'écran et audio natif de Zoom, qui gère l'audio plus facilement.

#### Résolution des problèmes audio {#audio-troubleshooting}

**Problèmes courants :**

- **Pas d'audio dans Zoom** : Vérifiez si le Son d'origine est activé et correctement configuré
- **Mauvaise qualité audio** : Vérifiez que les trois cases à cocher Son d'origine sont correctement définies
- **L'audio ne fonctionne pas après le redémarrage de Zoom** : Les paramètres Son d'origine doivent être réactivés pour chaque nouvelle session Zoom

**Meilleures pratiques :**

- Testez la configuration et le partage audio avant les réunions
- Créez une liste de contrôle pour la configuration audio
- Envisagez d'utiliser « Partager le son de l'ordinateur » comme option de secours
- **Envisagez d'utiliser l'intégration Zoom au lieu d'OBS Studio** pour une gestion audio plus simple
- Assurez-vous que tous les opérateurs audiovisuels connaissent ces paramètres

## Import et gestion des médias {#media-import}

### Importer des médias personnalisés {#importing-custom-media}

Ajoutez vos propres fichiers multimédias à M³ :

1. **Import de fichiers** - Utilisez le bouton d'import pour ajouter des vidéos, images ou fichiers audio
2. **Glisser-déposer** - Faites glisser les fichiers directement dans M³
3. **Dossier partagé** - Ajoutez automatiquement des médias depuis un dossier synchronisé par Dropbox, OneDrive, iCloud Drive ou Google Drive
4. **Fichiers JWPUB et listes de lecture** - Importez des publications et des listes de lecture
5. **Médias pour discours publics (S-34 / S-34mp)** - Importez des médias pour discours publics à l'aide de fichiers JWPUB S‑34 ou S‑34mp
6. **Vidéos du site officiel** - Recherchez des vidéos et ajoutez-les aux médias pour la date sélectionnée
7. **Médias de l'édition d'étude de la Bible et de la Bible en langue des signes** - Ajoutez des images, des vidéos, des cartes, des références historiques ou les vidéos de la Bible en langue des signes pour les versets sélectionnés

### Gérer les médias importés {#managing-imported-media}

- **Organiser par date** - Assignez les médias importés à des dates spécifiques
- **Sections personnalisées** - Créez des sections personnalisées pour organiser vos médias
- **Modifier les propriétés** - Modifiez les titres, les descriptions et le minutage
- **Supprimer les médias** - Supprimez les éléments multimédias indésirables

### Import de la Bible audio {#audio-bible-import}

Importez des enregistrements audio de versets bibliques :

1. Cliquez sur le bouton « Bible audio »
2. Sélectionnez le livre et le chapitre de la Bible
3. Choisir des versets spécifiques ou des plages de versets
4. Téléchargez les fichiers audio
5. Utilisez-les

### Import et exportation des paramètres de profil {#profile-settings-import-export}

Les paramètres de chaque profil peuvent être exportés vers un fichier JSON à partir des paramètres. L'importation d'un fichier de paramètres de profil remplace les paramètres du profil actuel, ce qui est utile pour transférer une configuration vers un autre ordinateur ou pour restaurer une configuration connue.

## Dossier partagé et exportation {#user-guide-folder-monitoring}

### Configuration d'un dossier partagé {#folder-monitoring-setup}

Ajoutez des médias depuis un dossier synchronisé par une application de stockage cloud, comme Dropbox, OneDrive, iCloud Drive ou Google Drive :

1. **Activer la fonction** - Répondez « Oui » quand l'assistant de configuration pose la question sur les applications de stockage cloud, ou allez dans **Paramètres** > **Intégrations** > **Dossier partagé** et activez **Ajouter des médias depuis un dossier partagé**
2. **Choisir le dossier** - Choisissez un dossier dans votre application de stockage cloud, idéalement un nouveau dossier réservé à cet usage
3. **Dossiers datés** - M³ y crée un dossier pour chaque réunion à venir, nommé d'après la date de la réunion écrite sous la forme année-mois-jour, suivie du jour de la semaine (par exemple, `2026-03-25 Mercredi`)
4. **Ajouter des fichiers** - Placez des photos, des vidéos, des fichiers audio ou des listes de lecture JW Library dans le dossier d'une réunion, et ils sont ajoutés automatiquement à la liste des médias de cette réunion. Pour un autre jour, créez un dossier nommé de la même façon
5. **Dossiers passés** - Quand une semaine est terminée, M³ supprime les dossiers de cette semaine et leurs fichiers, pour toutes les personnes qui utilisent le dossier partagé. Désactivez **Supprimer les dossiers des réunions passées** pour les conserver

### Exportation des médias {#user-guide-media-export}

Exportez automatiquement les médias vers des dossiers organisés :

1. **Activer l'exportation automatique** - Activez l'exportation des médias dans les paramètres
2. **Sélectionner le dossier d'export** - Choisissez où sauvegarder les fichiers exportés
3. **Organisation automatique** - Les fichiers sont organisés par date et section
4. **Options de format** - Convertissez les fichiers en MP4 pour une meilleure compatibilité

## Présentation du site web {#website-presentation}

### Présenter le site officiel {#presenting-the-website}

Partagez le site officiel sur des écrans externes :

1. **Ouvrir le mode site web** - Cliquez sur le bouton de présentation du site web
2. **Affichage externe** - Le site web s'ouvre dans une nouvelle fenêtre
3. **Navigation** - Utilisez les contrôles du navigateur pour naviguer

### Contrôles du site web {#website-controls}

- **Ouvrir le site web** - Ouvrir une nouvelle fenêtre pour le site web
- **Démarrer le partage** - Afficher la fenêtre du site web dans la fenêtre multimédia pour l'auditoire
- **Arrêter le partage** - Cesser d'afficher le site web et revenir à l'affichage du texte de l'année ou de l'arrière-plan de la fenêtre multimédia
- **Navigation** - Contrôles de navigation standard du navigateur
- **Actualiser** - Recharger la page actuelle
- **Fermer** - Quitter le mode de présentation du site web
- **Retour automatique** - Retour automatique à la liste des médias après l'arrêt de la diffusion du site web (en option)

## Enregistrement des réunions {#meeting-recordings}

M³ permet de gérer l'enregistrement des réunions, mais ne dispose pas d'un enregistreur intégré.

- **Enregistrement OBS Studio** - Si les commandes d'enregistrement OBS Studio sont activées, utilisez la fenêtre contextuelle OBS Studio pour démarrer et arrêter l'enregistrement dans OBS Studio
- **Application d'enregistrement externe** - Configurez des raccourcis clavier pour une application d'enregistrement distincte, puis utilisez la fenêtre contextuelle des enregistrements de réunion pour envoyer ces raccourcis
- **Dossier d'enregistrements** - Configurez un dossier d'enregistrements, ce qui affichera un bouton rapide permettant d'ouvrir le dossier dans lequel les enregistrements sont sauvegardés

## Fonctionnalités avancées {#user-guide-advanced-features}

### Assemblées locales multiples {#user-guide-multiple-congregations}

Gérez plusieurs assemblées locales ou groupes :

1. **Créer des profils** - Configurez des profils séparés pour différentes assemblées locales
2. **Changer de profil** - Utilisez le sélecteur d'assemblée locale pour basculer entre les profils
3. **Paramètres séparés** - Chaque profil a ses propres paramètres et médias
4. **Ressources partagées** - Les fichiers multimédias sont partagés entre les profils dans la mesure du possible

### Raccourcis clavier {#keyboard-shortcuts-guide}

Configurez des raccourcis clavier personnalisés pour une utilisation efficace :

1. **Activer les raccourcis** - Activez les raccourcis clavier dans les paramètres
2. **Configurer les raccourcis** - Configurez des raccourcis pour les actions courantes
3. **Pratiquer** - Apprenez vos raccourcis pour une utilisation plus rapide
4. **Personnaliser** - Ajustez les raccourcis selon vos préférences

## Résolution des problèmes {#troubleshooting-guide}

### Problèmes courants {#common-issues}

#### Les médias ne se téléchargent pas {#user-guide-media-not-downloading}

- Vérifiez vos paramètres d'horaire de réunions
- Vérifiez votre connexion Internet
- Vérifiez si les médias sont disponibles dans votre langue sélectionnée

#### L'intégration OBS Studio ne fonctionne pas {#user-guide-obs-not-working}

- Vérifiez que le plugin OBS WebSocket est installé
- Vérifiez les paramètres de port et de mot de passe
- Assurez-vous qu'OBS est en cours d'exécution

#### Problèmes audio dans Zoom/OBS {#audio-issues}

- **Pas d'audio dans Zoom** : Activez le Son d'origine dans les paramètres Zoom et avant chaque réunion
- **Mauvaise qualité audio** : Vérifiez les trois cases à cocher Son d'origine (deux premières activées, troisième désactivée)
- **L'audio ne fonctionne pas après redémarrage** : Le Son d'origine doit être réactivé pour chaque nouvelle session Zoom
- **Solution alternative** : Utilisez l'option « Partager le son de l'ordinateur » dans le partage d'écran Zoom

#### Problèmes de performance {#user-guide-performance-issues}

- Mettez en cache les vidéos des cantiques
- Réduisez la résolution maximale
- Effacez les anciens fichiers mis en cache
- Vérifiez l'espace disque disponible
- Si l'appli présente des anomalies graphiques ou plante, choisissez un autre mode sous [**Accélération graphique**](/settings-guide#disable-hardware-acceleration) et redémarrez M³

#### Problèmes de langue {#user-guide-language-issues}

- Vérifiez le paramètre de langue des médias
- Assurez-vous que la langue est disponible sur JW.org
- Essayez une langue secondaire des médias
- Vérifiez le paramètre de langue de l'interface

#### Code PIN des paramètres oublié {#user-guide-forgotten-settings-pin}

Seule une personne autorisée à modifier les paramètres de M³ devrait effectuer cette opération. Après trois essais infructueux, M³ propose **Code PIN oublié ?** partout où il demande le code PIN. Pour supprimer le code PIN :

1. Sélectionnez **Code PIN oublié ?** et laissez ouverte la fenêtre qui s'affiche dans M³. Elle indique un dossier sur cet ordinateur.
2. Dans le gestionnaire de fichiers de votre ordinateur, allez dans ce dossier.
3. Ouvrez le fichier texte nommé `M3 settings PIN reset code.txt`, que M³ vient d'y créer.
4. Entrez dans M³ le code à six chiffres indiqué dans ce fichier, puis confirmez.

M³ supprime alors le code PIN et efface le fichier. Pour protéger à nouveau les paramètres, définissez un nouveau code PIN sous **Paramètres** > **Avancé**.

### Obtenir de l'aide {#getting-help}

Si vous rencontrez des problèmes :

1. **Vérifiez la documentation** - Consultez ce guide et toute autre documentation disponible
2. **Recherchez les problèmes** - Cherchez des problèmes similaires sur GitHub
3. **Signalez les problèmes** - Créez un nouveau problème avec des informations détaillées

## Meilleures pratiques {#best-practices}

### Avant les réunions {#before-meetings}

1. **Vérifiez les téléchargements** - Assurez-vous que tous les médias sont téléchargés
2. **Testez l'équipement** - Vérifiez que les écrans et l'audio fonctionnent
3. **Préparez les médias** - Examinez et organisez les médias pour la réunion ; assurez-vous qu'aucun fichier multimédia ne manque
4. **Configurez l'audio** - Pour les réunions hybrides, activez le Son d'origine dans Zoom ou configurez « Partager le son de l'ordinateur »

### Pendant les réunions {#during-meetings}

1. **Restez concentré** - Utilisez l'interface épurée et sans distraction
2. **Utilisez les raccourcis** - Maîtrisez les raccourcis clavier pour une utilisation fluide
3. **Surveillez l'audio** - Gardez un œil sur les niveaux de volume, si cela fait partie de vos responsabilités
4. **Soyez préparé** - Ayez le prochain élément multimédia prêt
5. **Vérifiez l'audio** - Pour les réunions hybrides, assurez-vous que les participants Zoom peuvent entendre les médias

### Après les réunions {#after-meetings}

1. **Démarrer la musique de fond** - Démarrez la lecture de la musique de fond
2. **Planifier à l'avance** - Préparez la prochaine réunion en vous assurant que tout est en place
3. **Nettoyer** - Fermez le lecteur multimédia quand vous êtes prêt à partir

### Maintenance régulière {#regular-maintenance}

1. **Mettre à jour M³** - Gardez l'application à jour
2. **Vider le cache** - Effacez périodiquement les anciens fichiers mis en cache
3. **Vérifier les paramètres** - Examinez et mettez à jour les paramètres selon les besoins
