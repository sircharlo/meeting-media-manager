<!-- markdownlint-disable no-duplicate-heading -->

# Quoi de neuf

Pour la liste complète des changements entre les versions, consultez notre fichier CHANGELOG.md sur GitHub.

## VERSION À VENIR

### ✨ Nouvelles fonctionnalités

- ✨ **Gestionnaire de réunions Zoom** : Ouvrez la réunion, partagez les médias, activez ou désactivez le microphone et la caméra, coupez le son de tout le monde et réagissez aux mains levées dans Zoom, désormais sous macOS aussi, quelle que soit la langue de Zoom, avec l'aide de l'assistant de configuration. La disposition des fenêtres reste réservée à Windows. _(bêta)_
- ✨ **Minuteur de réunion** : Les parties de la réunion de semaine viennent du cahier de la semaine, avec leurs titres, leur nombre et leurs durées, au lieu de demander combien de parties compte chaque section. Les durées et les nombres de parties modifiés à la main sont conservés.
- ✨ **Liste des médias** : Les médias de la réunion de semaine sont regroupés sous le titre et la durée de la partie du cahier à laquelle ils correspondent. Chaque partie, y compris l'Étude biblique de l'assemblée, a la couleur de sa section, et les médias utilisés par plusieurs parties sont affichés sous chacune d'elles.
- ✨ **Liste des médias** : Les images de l'Étude de La Tour de Garde sont regroupées sous les paragraphes auxquels elles correspondent, comme les parties de la réunion de semaine. Les images qui ne correspondent à aucun paragraphe, comme celles d'un encadré, se trouvent sous **Encadrés et autres médias**.
- ✨ **Liste des médias** : L'Étude de La Tour de Garde prend la couleur de l'article de la semaine, comme dans la revue.
- ✨ **Parties depuis Zoom** : Une partie présentée depuis Zoom s'affiche sur le téléviseur grâce à un seul bouton à côté de son titre dans la liste des médias, **Afficher Zoom sur le téléviseur**, et le même bouton fait ensuite revenir la fenêtre multimédia. Il remplace les étapes **Masquer les médias** et **Afficher les médias**. Une fois Zoom configuré dans M³, chaque partie a ce bouton, même sans médias ; pour le discours public et l'Étude de La Tour de Garde, il se trouve à côté du titre de la section.
- ✨ **Parties depuis Zoom** : Pendant que le téléviseur affiche Zoom, une barre orange au bas de la fenêtre indique la partie et depuis combien de temps elle est affichée, avec un bouton pour faire revenir la fenêtre multimédia.

## v26.12.5

### ✨ Nouvelles fonctionnalités

- ✨ **OBS Studio et Zoom** : Un nouveau paramètre, **Partager les images via OBS Studio et les vidéos via Zoom**, permet aux deux intégrations de fonctionner ensemble lorsqu'elles sont toutes les deux configurées : les images sont affichées dans Zoom via la scène image ou la scène média d'OBS Studio, tandis que les vidéos et les autres médias sont partagés directement dans Zoom et qu'OBS Studio reste sur sa scène caméra. Il est désactivé par défaut, dans les Paramètres, sous OBS Studio.
- ✨ **Affichage à distance** : Un nouveau paramètre, **Toujours afficher les mains levées sous forme de liste**, garde en tout temps les participants Zoom qui ont levé la main dans la liste numérotée à côté du minuteur, au lieu de la grande main jaune et de la ligne de noms, même sans l'Affichage ciblé, ni image ou vidéo. Il est désactivé par défaut et se trouve dans les Paramètres, sous Affichage à distance.
- ✨ **Variante régionale de la langue** : Utilisez la version régionale d'une vidéo lorsque le site web officiel en propose une, comme le français canadien pour une assemblée locale francophone au Canada. M³ l'utilise lorsqu'elle a la même durée que la version habituelle, car il s'agit alors du même film avec sa propre bande-son. Si la durée est différente, c'est un autre film : M³ conserve la version habituelle et signale la vidéo dans la liste des médias. Ce bouton ouvre une comparaison côte à côte des deux versions, avec des images tirées des deux aux mêmes moments, pour choisir celle à utiliser. Le nouveau paramètre **Variante régionale de la langue**, sous la langue des médias, choisit la variante à partir du fuseau horaire et des paramètres régionaux de l'ordinateur, sans chercher sa position géographique. Il est activé pour les nouveaux profils. Les profils existants le gardent désactivé, et M³ le suggère lorsque leur région dispose d'une variante. La fenêtre « Ajouter une vidéo » signale aussi les vidéos disponibles dans la variante régionale.
- ✨ **Minuteur de réunion** : Un nouveau paramètre, **Raccourcir une étude qui commence en retard**, fait courir le compte à rebours de l'étude biblique de l'assemblée et de l'étude de La Tour de Garde jusqu'à leur heure de fin prévue, pour qu'une étude qui commence en retard soit raccourcie et que la réunion puisse quand même se terminer à l'heure. Une étude ne dure jamais plus longtemps que prévu. Il est désactivé par défaut, sous Minuteur de réunion dans les Paramètres.
- ✨ **Étapes des parties sur Zoom** : Ajoutez une étape **Masquer les médias** et une étape **Afficher les médias** à la liste des médias pour chaque partie présentée depuis Zoom. Cliquez sur la première au début de la partie, pour que le téléviseur affiche Zoom, et sur la seconde une fois la partie terminée. Quand M³ demande avant une réunion si quelqu'un sera sur Zoom, répondre **Oui** mène au choix des parties, avec des sélections rapides pour les parties habituelles et tous les exposés d'élèves, et la possibilité d'ajouter vos propres parties. Pour une partie de la réunion de semaine dont la section comporte d'autres parties, M³ demande quels médias l'accompagnent et place ses étapes autour d'eux. Les étapes du discours public se placent après son cantique d'ouverture, autour de ses médias. Les étapes peuvent être glissées n'importe où, mais l'étape **Afficher les médias** d'une partie reste toujours après son étape **Masquer les médias**, et chacune indique ce qu'un clic dessus affiche sur le téléviseur : la personne qui présente la partie dans Zoom, ou la fenêtre multimédia. Les parties sont numérotées comme dans le cahier Vie et ministère. Modifiez les parties n'importe quel jour depuis **Ajouter des médias** › **Étapes des parties sur Zoom**, ou refaites toute la configuration pour la réunion d'aujourd'hui depuis **Ajouter des médias** › **Configurer Zoom pour les participants à distance**.
- ✨ **Paquets de diagnostic** : Lorsqu'un problème survient, envoyez un paquet de diagnostic aux développeurs de M³ depuis la fenêtre « À propos » : des informations sur votre système, le journal des 5 dernières sessions de M³, ses paramètres et ce qu'il faisait. Choisissez lesquels de ces éléments envoyer, et voyez d'abord exactement ce que contient chacun d'eux. M³ exclut ce qui pourrait vous identifier, vous ou votre assemblée, comme les noms, les notes, les mots de passe et les noms de vos dossiers et fichiers, et seuls les développeurs peuvent voir le paquet. Le paquet reçoit un code court : **Signaler le problème sur GitHub** ouvre le formulaire de rapport de bogue avec ce code, la version de M³ et votre système d'exploitation déjà renseignés. **Signaler un problème**, également dans la fenêtre « À propos », suggère d'envoyer d'abord un paquet, une fois par session.

## v26.12.3

### ✨ Nouvelles fonctionnalités

- ✨ **Heure exacte** : si l'horloge de l'ordinateur retarde ou avance de 30 secondes à 15 minutes, M³ se fie désormais à l'heure exacte, qu'il vérifie lui-même en ligne, et vous en informe. Le compte à rebours avant la réunion, le minuteur de réunion, la musique de fond, les automatisations Zoom et l'affichage à distance la suivent tous. L'horloge de l'ordinateur n'est pas modifiée. Si le décalage est plus important, c'est que la date, l'heure ou le fuseau horaire est mal réglé : M³ vous en informe alors et se fie à l'horloge de l'ordinateur, comme avant. Pour toujours utiliser l'horloge de l'ordinateur, désactivez **Corriger l'heure quand l'horloge de cet ordinateur est déréglée** dans les **Préférences globales**.
- ✨ **Langues** : M³ est désormais disponible en japonais, en roumain et en swahili.

## v26.12.1

### ✨ Nouvelles fonctionnalités

- ✨ **Notes sur les médias** : Un nouveau paramètre, **Notes sur les éléments multimédias**, vous permet d'ajouter une courte note à n'importe quel élément multimédia depuis son menu, comme le mot ou l'expression que l'orateur utilisera comme repère pour afficher une image ou une vidéo pendant le discours public. La note s'affiche sous le nom de l'élément, en plus petits caractères et en italique ; elle apparaît en entier quand vous la survolez, et la recherche de la liste des médias la trouve aussi. Elle n'est visible que par vous, dans M³ : elle ne s'affiche jamais dans la fenêtre multimédia ni dans l'affichage à distance, n'est jamais utilisée dans les noms des fichiers exportés ni incluse dans les rapports d'erreurs, et l'élément garde son propre nom. Les notes restent attachées à leurs éléments lorsqu'ils sont déplacés, triés ou récupérés à nouveau, et désactiver ce paramètre ne fait que les masquer. Il est désactivé par défaut et se trouve dans les Paramètres, sous Interface et raccourcis.
- ✨ **Zoom/panoramique** : Deux nouveaux paramètres aident à déplacer une image agrandie exactement horizontalement ou verticalement, ce qui est difficile à réussir en faisant glisser sa miniature, surtout lorsqu'elle est très agrandie. **Afficher des flèches sur les images agrandies** rétablit les flèches en haut de la miniature d'une image agrandie, en plus du glissement : cliquez sur l'une d'elles pour vous déplacer un peu, ou maintenez-la enfoncée pour continuer à vous déplacer, avec la souris ou le doigt. Avec **Maintenir Maj pour déplacer les images agrandies en ligne droite**, maintenir la touche Maj enfoncée pendant que vous faites glisser la miniature déplace l'image uniquement dans la direction où vous la faites le plus glisser. Maj + clic sélectionne toujours une plage d'éléments multimédias, et Maj + molette de la souris permet toujours de zoomer. Ils sont tous deux désactivés par défaut et se trouvent dans les Paramètres, sous Interface et raccourcis.
- ✨ **Annulation dans la liste des médias** : Grâce à un nouveau paramètre, **Permettre d'annuler les modifications de la liste des médias**, il est facile de revenir sur le masquage, la suppression et le déplacement d'éléments multimédias, par exemple après un mauvais clic pendant une réunion. Après chacune de ces modifications, M³ affiche un bouton **Annuler** pendant quelques secondes, et Ctrl+Z (Cmd+Z sur un Mac) annule les modifications récentes une à une, jusqu'aux 20 dernières, tant qu'un autre jour ou un autre profil n'est pas affiché. Le déplacement comprend un nouvel ordre, par glissement ou avec **Déplacer vers le haut**/**Déplacer vers le bas**, **Déplacer vers la section** et **Réinitialiser le tri**. Dans les champs de texte, Ctrl+Z annule toujours la saisie. Il est désactivé par défaut et se trouve dans les Paramètres, sous Interface et raccourcis.
- ✨ **Préparation des médias** : Un élément multimédia peut désormais être préparé dans la fenêtre principale de M³, avant que qui que ce soit ne le voie. **Préparer**, dans le menu de chaque vidéo, fichier audio et image, ainsi que la durée affichée sur la miniature d'une vidéo ou d'un fichier audio, l'ouvrent dans une vue dédiée, marquée « hors antenne » par un cadre vert en pointillés, d'où rien n'atteint la fenêtre multimédia. Elle remplace la fenêtre de définition des temps de début et de fin personnalisés. Une vidéo y est lue sans le son, avec une barre de temps et des boutons (ou les touches ← et →) pour reculer ou avancer d'une image à la fois. Son début et sa fin se définissent en faisant glisser les poignées d'une barre verte (l'image les suit), avec **Commencer ici** et **Terminer ici**, ou en saisissant des temps exacts, et la vue indique combien de temps elle est lue à l'écran. Une image peut y être agrandie et déplacée, en plus grand que sur sa miniature, qui suit, avec les flèches et le glissement avec Maj des nouveaux paramètres Zoom/panoramique lorsqu'ils sont activés. Les modifications s'appliquent immédiatement, et **Annuler les modifications** rétablit ce que l'élément avait à l'ouverture de la vue. **Afficher à l'écran** affiche ensuite l'élément, comme le fait son bouton de lecture.

## v26.12.0

### ✨ Nouvelles fonctionnalités

- ✨ **Affichage à distance** : Le minuteur à distance devient l'affichage à distance, avec sa propre section dans les Paramètres. En plus du minuteur, il peut afficher le compte à rebours avant la réunion (d'après le programme des réunions), les noms des participants Zoom qui ont levé la main et, en version bêta, les images et vidéos qu'affiche la fenêtre multimédia (l'appareil les lit lui-même, sans le son et au même rythme que M³, avec le temps restant des vidéos), chacun avec son propre interrupteur. Il garde l'écran de l'appareil allumé, sauf si **Garder l'écran allumé** est désactivé dans M³, et il est noir, quelles que soient les couleurs de la fenêtre du minuteur. Une tablette ou un téléphone doit désormais être associé avant de pouvoir afficher quoi que ce soit : scannez le code QR qu'affiche M³, ou ouvrez l'adresse et saisissez le code à 6 chiffres, qui change toutes les minutes et ne fonctionne que tant que M³ l'affiche. Les appareils associés sont mémorisés, peuvent être renommés ou oubliés, et un nouveau bouton de l'affichage à distance sur l'îlot d'actions indique si l'un d'eux est connecté et ouvre sa fenêtre contextuelle, avec le code QR, le code et les appareils associés. Les jours de réunion, M³ ouvre cette fenêtre de lui-même après les étapes Zoom et la vérification des cantiques, jusqu'à ce qu'un appareil associé se connecte. Les profils qui utilisaient le minuteur à distance le gardent activé, sur le même port ; leur tablette s'associe une seule fois.

## v26.11.6

### ✨ Nouvelles fonctionnalités

- ✨ **Zoom sur le téléviseur** : Avant chaque réunion, M³ demande désormais si une des parties du jour sera présentée par quelqu'un sur Zoom (pour la réunion de fin de semaine, si l'orateur sera sur Zoom). Si oui, il vous aide à préparer la fenêtre de Zoom sur le téléviseur, afin que toute la salle puisse voir ceux qui interviennent par Zoom au moment de leur partie : il masque un instant la fenêtre multimédia pour que vous puissiez vérifier que la fenêtre de Zoom est sur le téléviseur et remplit tout l'écran, explique comment la mettre en plein écran si ce n'est pas le cas, réaffiche la fenêtre multimédia par-dessus la fenêtre de Zoom, vous montre les boutons qui masquent et affichent la fenêtre multimédia au moment d'afficher la fenêtre de Zoom, puis vous indique quand tout est prêt. Lorsque le gestionnaire de réunions Zoom est activé, M³ déplace aussi la deuxième fenêtre de Zoom sur le téléviseur et la met lui-même en plein écran. Pour que la question ne soit plus posée, choisissez **Ne plus me demander**, ou désactivez **Aider à configurer Zoom pour les participants à distance** dans les Paramètres, sous Réunions de l'assemblée locale.
- ✨ **Vérification des cantiques avant la réunion** : Les jours de réunion, M³ vérifie désormais les cantiques du jour une fois ses médias téléchargés, puis à chaque modification, jusqu'au début de la réunion. Si un cantique figure plus d'une fois dans la réunion, s'il n'y a pas encore de cantique pour le discours public à la réunion de week-end, ou si, pendant la visite du responsable de circonscription, le cantique qui suit son discours n'a pas encore été ajouté, il le signale sur un écran qui couvre toute la fenêtre. De là, **Me montrer** affiche le cantique, **C'est voulu** et **Pas de discours public cette semaine** l'empêchent de le signaler à nouveau ce jour-là, et **Ajouter le cantique** ouvre le choix des cantiques pour cette partie de la réunion. L'écran reste affiché jusqu'à ce que vous y répondiez, même si la réunion commence. Après **Plus tard**, il le signale une dernière fois 5 minutes avant la réunion si quelque chose n'est toujours pas corrigé. Ajouter un cantique qui figure déjà dans la réunion demande maintenant une confirmation, et l'avertissement sur les cantiques qui apparaissent plus d'une fois s'affiche désormais aussi pour la réunion de semaine.
- ✨ **Minuteur des conseils** : Un nouveau paramètre, **Chronométrer les conseils à part**, chronomètre comme une partie à part entière la minute de conseils qui suit la lecture de la Bible et chaque partie de la section « Applique-toi au ministère », et l'affiche sous la partie qu'elle suit. **Partie suivante** passe de l'exposé de l'élève aux conseils, puis à la partie suivante, pour que le président voie combien de temps il lui reste, tandis que le temps de l'élève est toujours enregistré pour le rapport de chronométrage, où les conseils ont leur propre ligne. L'horaire de la réunion, les heures de début prévues et l'indicateur d'avance ou de retard restent les mêmes. Il est désactivé par défaut, sous Minuteur de réunion dans les Paramètres.

## v26.11.5

### ✨ Nouvelles fonctionnalités

- ✨ **Visite du responsable de circonscription et semaine du Mémorial** : Pendant la visite du responsable de circonscription et la semaine du Mémorial, une étiquette à côté de la date, en haut de la fenêtre, le signale. Survolez-la pour voir ce qui change le jour sélectionné, comme le déplacement de la réunion de semaine au mardi, les médias que M³ masque alors, ou la réunion que remplace le Mémorial. Le jour habituel de la réunion de semaine pendant la visite, ou le jour de la réunion que remplace le Mémorial, la page vide explique désormais pourquoi il n'y a pas de réunion, avec un bouton qui mène au mardi ou au Mémorial. Dans le calendrier, les jours de réunion de la semaine prennent sa couleur, et son nom s'affiche sous ses dates.
- ✨ **Linux sur ARM** : M³ est désormais aussi disponible pour les ordinateurs Linux équipés d'un processeur ARM 64 bits (arm64), comme un Raspberry Pi 4 ou 5 avec son système 64 bits, ou un ordinateur portable à processeur Snapdragon sous Linux : en AppImage, qui se met à jour toute seule comme celle pour x86_64, et dans le Snap Store. C'est nouveau : merci de signaler tout ce qui ne fonctionne pas sur le vôtre.

## v26.11.4

### ✨ Nouvelles fonctionnalités

- ✨ **Déplacer vers une autre section** : Le menu d'un élément multimédia comporte désormais un sous-menu **Déplacer**, avec Déplacer vers le haut, Déplacer vers le bas et les autres sections du jour, pour envoyer l'élément dans une autre section en un clic au lieu de l'y faire glisser. Quand plusieurs éléments sont sélectionnés, **Déplacer vers la section** les regroupe tous à la fin de la section choisie ; une section où ils se trouvent déjà tous n'est pas proposée.

## v26.11.3

### ✨ Nouvelles fonctionnalités

- ✨ **Médias que votre ordinateur ne peut pas lire** : Sur certains ordinateurs, des vidéos sont lues sans image ou sans son : une vidéo HEVC sur une carte graphique incapable de la décoder, une ancienne vidéo AVI ou MPEG-4, ou un film dont le son est en AC-3 ou DTS. M³ vous le signale désormais dès qu'il en trouve une, sur l'élément multimédia et par une notification, et le panneau d'avant-réunion vous le rappelle, pour que vous puissiez régler le problème bien avant d'en avoir besoin. Il ne suggère plus non plus de désactiver l'accélération matérielle pour une telle vidéo, ce qui ne ferait qu'aggraver les choses. La conversion crée une copie lisible sur n'importe quel ordinateur, en utilisant si possible votre carte graphique pour que M³ et votre réunion restent fluides. Sa progression s'affiche sur l'élément multimédia et dans la fenêtre contextuelle « Synchronisation des médias », où vous pouvez aussi l'annuler. Un fichier que vous avez importé est remplacé par sa copie convertie ; un fichier de votre dossier partagé est laissé tel quel, et M³ lit une copie convertie conservée sur cet ordinateur.

## v26.11.2

### ✨ Nouvelles fonctionnalités

- ✨ **Code PIN des paramètres** : Les paramètres d'un profil peuvent désormais être protégés par un code PIN, pour que rien ne soit modifié par accident. Définissez-en un sous Paramètres > Avancé. Il est également requis pour supprimer le profil. En cas d'oubli, une personne autorisée à modifier les paramètres peut le supprimer en suivant les étapes du mode d'emploi.

## v26.11.0

### ✨ Nouvelles fonctionnalités

- ✨ **Minuteur à distance** : La page du minuteur pour la tablette sur le pupitre propose un affichage ciblé facultatif, activé dans les Paramètres. Elle affiche le temps dans un grand anneau de progression qui devient jaune dans la dernière minute, puis rouge avec la durée de dépassement (+02:18), et liste à côté les participants Zoom qui ont levé la main, dans l'ordre où ils l'ont fait : les quatre premiers par leur nom, avec le nombre des autres. Chaque nouvelle main clignote « Main levée » pendant trois secondes, et la liste se met à jour à mesure que les mains se lèvent et se baissent. L'affichage actuel reste celui par défaut.
- ✨ **Gestionnaire de réunions Zoom (version bêta, Windows)** : Les mains levées peuvent désormais être signalées sans aucun contrôle sur les participants. Lorsque « Me signaler uniquement les mains levées » est activé (sous « Gestion des mains levées » dans les paramètres), M³ repère toujours qui lève la main, dans sa notification et sur l'affichage du minuteur à l'intention du président, mais n'affiche aucun bouton pour réactiver le micro d'un participant ou baisser sa main : ces gestes sont laissés à l'opérateur, dans Zoom même. C'est utile lorsque Zoom n'affiche pas les commandes des participants dont M³ a besoin, ou lorsque l'opérateur préfère garder le contrôle.

## v26.10.2

### ✨ Nouvelles fonctionnalités

- ✨ **Suggestions de fonctionnalités** : De temps en temps, M³ suggère une fonctionnalité qu'un profil n'utilise pas encore, dans une petite fenêtre « Le saviez-vous ? » qui explique à quoi elle sert. Il affiche au plus une suggestion à chaque ouverture d'un profil, jamais dans les 15 minutes qui précèdent une réunion ni pendant celle-ci, et mémorise chaque réponse : « Pas maintenant » remet la suggestion en fin de file, « Non merci » la masque définitivement, et « Ne plus suggérer de fonctionnalités » les désactive toutes pour le profil. Un « Non » répondu dans l'assistant de configuration est également pris en compte, et les réponses peuvent être réinitialisées dans les Paramètres, sous « Avancé ».
- ✨ **Gestionnaire de réunions Zoom (version bêta, Windows)** : M³ peut désormais disposer sa propre fenêtre et la fenêtre de réunion de Zoom sur vos écrans. Deux nouvelles étapes dans l'assistant de configuration de Zoom demandent où placer la réunion Zoom. Sur une carte de vos écrans, vous choisissez l'écran de Zoom (jamais celui qu'occupe la fenêtre multimédia) et si Zoom l'a pour lui seul ou le partage avec M³. Ensuite, sur un dessin de cet écran à sa forme réelle, vous faites glisser un séparateur pour le partager entre les deux fenêtres ; il s'aligne sur les proportions habituelles. Dès l'ouverture de la réunion, M³ ouvre la liste des participants de Zoom si vous le lui avez demandé, puis met les deux fenêtres en place, et à partir de là, il garde Zoom à sa place : quand Zoom déplace ou redimensionne sa fenêtre tout seul (après un partage d'écran, ou quand sa liste des participants s'ouvre ou se ferme), M³ le remet en place, tandis qu'une fenêtre que vous déplacez vous-même reste là où vous l'avez mise jusqu'à la prochaine réunion. Chaque fois que M³ déplace Zoom de lui-même, une notification le signale et vous permet de l'arrêter tout de suite, jusqu'au redémarrage de M³ ou définitivement. Pendant que Zoom partage la fenêtre multimédia, ce qui masque la fenêtre de réunion de Zoom, M³ ouvre la liste des participants de Zoom à sa place, pour que vous voyiez toujours qui lève la main pour commenter. Quand l'option « Meeting window view » de Zoom est réglée sur « Dual window » (« Use dual monitors » dans les anciennes versions de Zoom), la deuxième fenêtre de Zoom passe en plein écran derrière la fenêtre multimédia : il suffit donc de masquer la fenêtre multimédia pour la voir. M³ peut aussi ancrer les deux fenêtres côte à côte avec l'ancrage de Windows lui-même, pour que faire glisser la bordure entre elles redimensionne les deux. Un bouton « Disposer les fenêtres » dans la fenêtre contextuelle de Zoom remet tout en place à tout moment, et la disposition peut être modifiée plus tard dans les Paramètres, sous Gestionnaire de réunions Zoom. Elle est enregistrée pour chaque ordinateur, puisqu'elle dépend de ses écrans.

## v26.10.1

### ✨ Nouvelles fonctionnalités

- ✨ **Gestionnaire de réunions Zoom (version bêta, Windows)** : Une nouvelle intégration qui gère Zoom à votre place pour toutes vos réunions. Il peut lancer la réunion Zoom de votre assemblée locale lorsque la musique de fond commence avant le début de la réunion. Lorsque la musique s'arrête juste avant le début de la réunion, il active l'audio de l'ordinateur, réactive le microphone, active la vidéo de l'hôte et coupe le son de tous les participants sans leur permettre de le réactiver. Lorsque la musique est lancée avant ou après une réunion, le système procède à l'inverse : il désactive le son de l'ordinateur, coupe la vidéo de l'hôte et permet de nouveau à tous les participants de réactiver leur micro (en leur demandant de le faire). Il peut également partager automatiquement la fenêtre multimédia dans Zoom pendant la lecture d'un contenu multimédia, en veillant à ce que seule cette fenêtre soit partagée. Un nouveau bouton « Zoom » dans l'îlot d'actions indique si une fenêtre de réunion Zoom a été détectée et vous permet d'exécuter ces étapes manuellement. Un assistant de configuration, proposé lorsque vous activez cette option (l'assistant de configuration initiale le propose désormais à la place du partage d'écran via raccourci clavier sous Windows) et accessible à tout moment depuis le bouton « Zoom » ou depuis les « Paramètres », vérifie votre application Zoom, mémorise les noms des boutons du microphone et de la caméra dans votre langue, et teste chaque étape avec vous. Au démarrage, M³ vérifie également que toutes les automatisations qu’il gère dans Zoom fonctionnent correctement. Il ouvre la réunion si nécessaire les jours de réunion, dans l’heure et quart qui précède son début (si d’autres participants sont déjà présents, il se contente de vérifier, sans appuyer sur aucun bouton) ; si un problème survient, il vous en informe et met ses automatisations Zoom en pause jusqu’à ce que le programme soit redémarré ou qu’une nouvelle vérification aboutisse, afin d’éviter tout incident pendant la réunion. Cette option est activée par défaut et peut être désactivée dans les Paramètres. À mesure que chacune de ces étapes réussit, les éléments correspondants dans les listes de contrôle des actions rapides pour avant et après les réunions sont cochés pour vous et marqués comme effectués automatiquement dans Zoom. Comme cette fonctionnalité ne peut pas être utilisée en même temps que le partage d'écran par raccourci clavier, les Paramètres l'indiquent sous l'option qui n'est pas disponible, en précisant laquelle doit être désactivée. Cela fonctionne quelle que soit la langue de Zoom, et ne nécessite aucune installation supplémentaire en dehors de Zoom lui-même.

- ✨ **Minuteur de réunion** : Des parties personnalisées peuvent désormais aussi être ajoutées les jours de réunion, pour les rapports du Collège central, les programmes spéciaux et tout ce qui ne figure pas dans l'horaire habituel. Chacune est chronométrée comme n'importe quelle autre partie, et son nom et sa durée peuvent être modifiés depuis la fenêtre contextuelle du minuteur ou depuis la liste des parties.

- ✨ **Minuteur de réunion** : Un accès plus rapide au minuteur. Le survol du bouton du minuteur dans l'îlot d'actions affiche désormais la partie en cours de chronométrage, avec les boutons « Démarrer », « Mettre en pause », « Arrêter » et « Partie suivante », sans ouvrir la fenêtre contextuelle (paramètre activé par défaut). Un nouveau paramètre permet également d'afficher la liste complète des parties et les commandes du minuteur dans un panneau ancré sur le côté droit de la fenêtre principale, toujours visible.

- ✨ **Minuteur de réunion** : Un nouveau format d'affichage du compte à rebours, « Horloge analogique avec indicateur visuel de temps », représente le temps restant pour une partie sous la forme d'un secteur sur le cadran d'une horloge analogique, de l'aiguille des minutes jusqu'à la fin prévue, de sorte qu'un seul coup d'œil suffit pour voir à la fois l'heure actuelle et le temps restant. Le dépassement du temps imparti s'affiche sous la forme d'un secteur rouge. Ce format fonctionne également pour le compte à rebours avant la réunion et en mode « Compte croissant ».

- ✨ **Minuteur de réunion** : Le compte à rebours avant la réunion est désormais accompagné de la mention « La réunion débutera dans », et l'affichage du minuteur indique le nom de la partie en cours de chronométrage, de sorte que « 4:59 » ne peut plus être confondu avec l'heure actuelle.

- ✨ **Minuteur de réunion** : Les temps enregistrés pour chaque journée peuvent être effacés en une seule fois, après confirmation, depuis la fenêtre contextuelle ou le panneau du minuteur.

- ✨ **Gestionnaire de réunions Zoom (version bêta, Windows)** : Une nouvelle fonctionnalité de gestion des mains levées. Pendant une réunion, M³ surveille la liste des participants de Zoom pour repérer les mains levées. Lorsqu'une personne lève la main, une notification dans M³ permet à l'opérateur de réactiver le micro de ce participant en un clic puis, une fois son intervention terminée, de couper de nouveau son micro et de baisser sa main d'un autre clic ; le bouton « Zoom » de l'îlot d'actions affiche la liste des mains levées avec les mêmes boutons. Chaque action vise la ligne de ce participant dans Zoom, d'après son nom exact, et M³ ne touche à personne lorsque deux participants portent le même nom. Si le minuteur de réunion est activé, une grande main accompagnée du nom du participant apparaît également sur l'affichage du minuteur, à l'intention du président, et peut être affichée manuellement depuis les fenêtres contextuelles du minuteur ou de Zoom. M³ apprend comment Zoom signale les mains levées dans votre langue grâce à un simple bouton (il lève puis baisse votre propre main), également proposé dans l'assistant de configuration.

- ✨ **Minuteur de réunion** : Un nouveau minuteur à distance, proposé en option. Lorsqu'il est activé, M³ diffuse une copie en lecture seule de l'affichage du minuteur sous forme de page web sur le réseau local, afin qu'une tablette ou un téléphone placé au pupitre puisse indiquer à l'orateur le temps restant, sans que celui-ci apparaisse sur l'écran de l'assemblée locale ni dans un partage Zoom. La page suit le minuteur en temps réel (parties, compte à rebours avant la réunion, horloge, couleurs de dépassement du temps imparti, alerte main levée) et toutes les commandes restent dans M³. Les adresses à ouvrir sont indiquées dans la fenêtre contextuelle du minuteur, avec un bouton pour les copier.

- ✨ **Assistant de configuration** : L'assistant de configuration demande désormais si vous conservez les fichiers pour les réunions dans une application de stockage cloud comme Dropbox, OneDrive, iCloud Drive ou Google Drive. Si c'est le cas, il vous aide à y choisir un dossier partagé et explique son fonctionnement : M³ crée un dossier pour chaque réunion à venir, nommé d'après la date de la réunion, et les fichiers qui y sont placés sont ajoutés automatiquement à cette réunion, sur chaque ordinateur qui utilise ce dossier.

## v26.9.0

### ✨ Nouvelles fonctionnalités

- ✨ **Actions rapides avant et après les réunions** : Un nouveau panneau doté de boutons bien visibles facilite la mise en route et la fin de chaque réunion : un compte à rebours en temps réel, la possibilité de lancer et d'arrêter la musique de fond d'un simple clic, de démarrer et d'arrêter l'enregistrement, ainsi qu'une liste de contrôle spécifique à chaque assemblée locale, regroupée par catégories et modifiable à partir des paramètres. Le panneau « Avant la réunion » se ferme automatiquement dès que la réunion commence et que la liste de contrôle est complétée (ou bien, après un court délai prédéterminé), et peut également être fermé manuellement à tout moment.

## v26.8.0

### ✨ Nouvelles fonctionnalités

- ✨ **Refonte complète de l'application** : Une mise à jour visuelle et fonctionnelle à grande échelle touchant les boîtes de dialogue, l'en-tête et la liste des médias, les paramètres et l'assistant de configuration. L'assistant de configuration se présente désormais sous la forme d'un parcours comportant une question par écran, accompagné d'une barre de progression. Toutes les invites ont été remplacées par une boîte de dialogue cohérente avec l'identité visuelle de l'application, et la sélection d'une plage de pages dans un PDF (pour les publications et les importations par glisser-déposer) s'effectue désormais à l'aide d'un sélecteur sous forme de grille de vignettes, au lieu d'une invite de saisie libre. Ajout d'un nouveau guide de démarrage rapide à la fin de l'assistant de configuration. Comprend également un nouveau style pour les fiches et les en-têtes, avec des ombres adaptées au mode sombre, ainsi que plusieurs corrections de contraste en mode sombre (libellés des champs actifs, pourcentages de progression des téléchargements).
- ✨ **Page des paramètres** : Réorganisée en une mise en page à deux volets, avec une nouvelle section « Préférences globales » permettant d'activer ou de désactiver les mises à jour automatiques et les mises à jour bêta, qui a été déplacée hors de la boîte de dialogue « À propos » (qui est désormais purement informationnelle).
- ✨ **Bouton « Ajouter d'autres éléments multimédias »** : Ajout d'un paramètre permettant de choisir précisément les sections de la réunion pour lesquelles le bouton de raccourci « Ajouter d'autres éléments multimédias » doit s'afficher, ainsi qu'un paramètre pour un mode compact qui n'affiche que les icônes.
- ✨ **Liste des médias** : Les éléments s'affichent désormais sous forme de silhouettes de chargement pendant leur ajout, au lieu de ne pas apparaître du tout ; les groupes de médias indiquent le nombre d'éléments masqués dans leur badge (par exemple « 9 éléments (2 masq.) ») ; les éléments secondaires d'un groupe peuvent être réorganisés par glisser-déposer ; et lorsque la largeur de la fenêtre est très réduite, les éléments se replient en petites icônes compactes accompagnées d'une info-bulle, au lieu d'encombrer la ligne.

## v26.7.7

### ✨ Nouvelles fonctionnalités

- ✨ **Qualité de l’aperçu des médias** : L’aperçu des médias affiche désormais les images des vidéos avec une mise à l’échelle de haute qualité, ce qui corrige les aperçus pixelisés ou flous (en particulier pour les contenus comportant beaucoup de texte, comme les cantiques). L'aperçu se désactive également automatiquement s'il doit corriger à plusieurs reprises un décalage de lecture sur une même vidéo, mais il est possible de le réactiver d'un simple clic.

## v26.7.6

### ✨ Nouvelles fonctionnalités

- ✨ **Exclusion des vidéos de l'étude biblique de l'assemblée** : Ajout d'un paramètre permettant d'exclure les vidéos de l'étude biblique de l'assemblée de certaines publications (par défaut, le livre **Marche courageusement avec Dieu**), avec un sélecteur de publications permettant d'effectuer une recherche.
- ✨ **Numéros de page des documents** : Les listes des médias pour les publications et les fichiers JWPUB affichent désormais le(s) numéro(s) de page(s) de chaque document après son titre. Cette fonction peut vous aider à retrouver rapidement un élément multimédia précis lorsque vous connaissez le numéro de page sur lequel il se trouve.

## v26.7.4

### ✨ Nouvelles fonctionnalités

- ✨ **Récupération des médias manquants** : Les éléments multimédias dont le fichier local a disparu (par exemple, supprimé lors de l'effacement automatique du cache ou supprimé manuellement) affichent désormais un bouton de lecture désactivé, une légende « manquant » indiquant le nom du fichier à rechercher, ainsi qu'une nouvelle action « Localiser le fichier » permettant de relier à nouveau l'élément à un fichier sur le disque.
- ✨ **Avertissement de compatibilité** : Ajout d'une bannière (qui peut être masquée) avertissant les utilisateurs que certaines combinaisons de systèmes d'exploitation et d'architectures (macOS 12 Monterey et Windows 32 bits) ne seront bientôt plus prises en charge, afin qu'ils procèdent à une mise à niveau avant que les futures mises à jour de l'application n'exigent un système plus récent.

## v26.7.0

### ✨ Nouvelles fonctionnalités

- ✨ **Lecture audio liée** : Ajout de la prise en charge de la lecture de l'audio d'un fichier en même temps que la vidéo d'un autre fichier. Cela peut s'avérer utile pour lire des diaporamas vidéo accompagnés de musique.
- ✨ **Dispositions des médias surveillés** : Ajout de la persistance pour les éléments multimédias surveillés et l'ordre des sections dans tous les dossiers surveillés. Cela garantit que la liste des fichiers multimédias s'affiche de la même manière, même lorsqu'un dossier surveillé est synchronisé entre plusieurs appareils.

## v26.6.1

### ✨ Nouvelles fonctionnalités

- ✨ **Aperçu des médias** : Ajout d'un aperçu des médias en direct sous forme de superposition, que l'on peut activer ou désactiver depuis les paramètres ou via la fenêtre contextuelle d'affichage.
- ✨ **Recherche de fichiers multimédias** : Ajout d'un champ de recherche rapide dans la liste des fichiers multimédias qui vous permet de trouver rapidement des médias par leur titre. Pour l'utiliser, utilisez simplement le raccourci clavier standard pour rechercher (Ctrl+F ou Cmd+F).
- ✨ **Filtrage des paramètres** : Ajout d'une zone de recherche sur la page des paramètres qui vous permet de trouver des paramètres par mot-clé ou par catégorie. Pour l'utiliser, il suffit de cliquer sur le bouton de recherche en haut à droite de la page des paramètres, ou bien d'utiliser le raccourci clavier standard pour rechercher (Ctrl+F ou Cmd+F).
- ✨ **Avertissement concernant le chevauchement de la musique de fond** : Ajout d'une notification d'avertissement lorsqu'un fichier multimédia est lancé alors que la musique de fond est en cours de lecture. Les utilisateurs peuvent choisir d'arrêter la musique de fond depuis la notification.

## v26.6.0

### ✨ Nouvelles fonctionnalités

- ✨ **Minuteur** : ajout de modes d'affichage analogiques et de l'état du rapport de chronométrage.
- ✨ **Profils** : Ajout de la fonction d'importation et d'exportation des paramètres de profil dans les paramètres avancés et dans l'assistant de configuration.
- ✨ **Fenêtre multimédia** : Ajout de la prise en charge du masquage automatique de la fenêtre multimédia après la lecture lorsqu'elle était initialement masquée. Cela s'avère pratique lorsqu'un orateur distant souhaite, par exemple, afficher des images.

## v26.5.0

### ✨ Nouvelles fonctionnalités

- ✨ **Importation de PDF** : Ajout d'un nouveau flux d'importation PDF dans la boîte de dialogue des médias de publication, permettant à la version PDF d'une publication d'être automatiquement importée en tant qu'images individuelles, lorsque désiré.

## v26.4.8

### ✨ Nouvelles fonctionnalités

- ✨ **JW Stream** : Ajout de JW Stream à la liste des sites web qui peuvent être reproduits dans la fenêtre multimédia.

## v26.4.0

### ✨ Nouvelles fonctionnalités

- ✨ **Minuteur de réunion** : Une nouvelle fonctionnalité de minuteur de réunion a été ajoutée. Elle est facultative et peut être activée dans les paramètres avancés, si désiré. Le minuteur peut être utilisé pour permettre à l'opérateur de garder une trace du temps passé pour chaque partie de réunion, ou bien pour afficher le temps passé sur la partie en cours sur un écran dédié et visible uniquement par l'orateur.

## v26.3.0

### ✨ Nouvelles fonctionnalités

- ✨ **Médias pour le Mémorial** : La récupération automatique des médias pour le Mémorial est désormais sortie de la phase bêta ! L'application téléchargera automatiquement la vidéo de bienvenue pour le Mémorial et l'image à afficher pendant le Mémorial, si elle est disponible dans la langue configurée.
- ✨ **Vitesse de lecture** : Ajout du contrôle de vitesse de lecture avec indicateur visuel, et réinitialisation manuelle. Cette fonctionnalité n'est visible que si elle est activée dans les paramètres avancés.
- ✨ **Cantiques en pinyin** : Ajout d'une option permettant d'activer ou de désactiver le remplacement des cantiques par leur version en pinyin pour les réunions en chinois.

## v26.2.0

### ✨ Nouvelles fonctionnalités

- ✨ **Vérification de l'espace disque** : Ajout d'une fonctionnalité permettant de surveiller et de signaler lorsque l'espace disque est insuffisant.

## v26.1.5

### ✨ Nouvelles fonctionnalités

- ✨ **Médias pour le Mémorial** : Récupération automatique de la bannière et de la vidéo d'introduction pour le Mémorial dans les langues prises en charge lorsque la date du Mémorial est sélectionnée.

## v26.1.0

### ✨ Nouvelles fonctionnalités

- ✨ **Synchronisation automatique de l'horaire des réunions** : Ajout de la possibilité de synchroniser automatiquement les dates et heures des réunions avec le site web officiel. Cette fonctionnalité est activée par défaut et peut être déclenchée manuellement ou désactivée dans les paramètres avancés.
- ✨ **Modifications futures à l'horaire** : L'application prend désormais en charge automatiquement les modifications futures d'horaire des réunions lors de la création d'une assemblée locale à partir de la recherche sur le site web.
- ✨ **Cache partagé pour les installations multi-utilisateurs** : Les installations multi-utilisateurs partagent désormais un dossier de données commun par défaut lorsque possible, ce qui optimise l'utilisation du stockage et de la bande passante pour les utilisateurs d'un même ordinateur.

## v25.12.2

### ✨ Nouvelles fonctionnalités

- ✨ **Boutons pour zoom d'images** : Ajout de la possibilité d'appuyer et de maintenir enfoncés les boutons pour le zoom et déplacement d'images pour un réglage continu.

## v25.12.0

### ✨ Nouvelles fonctionnalités

- ✨ **Menu contextuel à sélection multiple** : Ajout de la prise en charge des actions du menu contextuel lorsque plusieurs éléments multimédias sont sélectionnés.
- ✨ **Raccourcis clavier** : Ajout de `Ctrl/Cmd+A` pour sélectionner tous les médias, `H` pour masquer les médias sélectionnés et `Shift+Up/Down` pour modifier la sélection.
- ✨ **Paramètres pour les vidéos pour l'Étude de La Tour de Garde** : Ajout d'un paramètre permettant d'exclure les vidéos supplémentaires pour l'Étude de La Tour de Garde.
- ✨ **Sections repliables** : Ajout de la possibilité de replier les sections pour les jours sans réunion pour un affichage plus clair.
- ✨ **Site web pour les assemblées** : Ajout de la possibilité de présenter le site web pour assemblées internationales en plus du site web officiel principal.
- ✨ **Personnalisation de l'importation des listes de lecture** : Possibilité de personnaliser le préfixe ajouté aux éléments multimédias lors de l'importation des listes de lecture JW.
- ✨ **Navigation après la mise en miroir du site web** : Ajout d'un bouton permettant de naviguer automatiquement vers la liste des médias une fois la mise en miroir du site web terminée.
- ✨ **Commandes d'enregistrement OBS Studio** : Ajout de la possibilité de contrôler les enregistrements dans OBS Studio.
- ✨ **Aperçu du texte de l'année** : Ajout de la possibilité de prévisualiser le texte de l'année prochaine à partir du mois de décembre de chaque année.
- ✨ **Notifications de mise à jour** : Ajout de notifications d'avertissement si une version bêta est utilisée ou si les mises à jour sont désactivées, et amélioration de l'affichage de la progression du téléchargement des mises à jour.
- ✨ **Paramètres d'accélération matérielle** : Ajout d'une option permettant de désactiver définitivement l'accélération matérielle si nécessaire.

## v25.11.0

### ✨ Nouvelles fonctionnalités

- ✨ **Sélection de médias JWPUB** : Ajout d'une fonctionnalité permettant de sélectionner des médias individuels à partir de fichiers JWPUB.
- ✨ **Focus automatique sur la fenêtre multimédia** : Ajout d'un paramètre facultatif permettant d'amener la fenêtre multimédia au premier plan automatiquement après le partage d'écran Zoom.
- ✨ **Superposition du curseur pour l'affichage sur télévision** : Affichage amélioré du curseur dans la fenêtre du site web pour une meilleure visibilité du curseur de la souris sur les écrans de télévision.
- ✨ **Enregistrement des réunions** : Ajout d'une nouvelle fonctionnalité d'enregistrement des réunions, permettant de contrôler une application d'enregistrement externe.
- ✨ **Recherche sur le site** : Ajout d'une fonctionnalité permettant de rechercher des médias ou des publications sur le site à l'aide d'une recherche intelligente.
- ✨ **Importation manuelle facile des publications** : Ajout d'une fonctionnalité permettant d'importer facilement des publications depuis le site officiel, telles que des revues, des livres, des programmes et des invitations.
- ✨ **Améliorations apportées pour les langues des signes** : Ajout d'une confirmation avant la lecture intégrale des fichiers pour les langues des signes et prise en charge de la sélection de plusieurs clips, par exemple lorsque plusieurs paragraphes doivent être lus consécutivement.
- ✨ **Navigation entre clips** : Ajout de l'affichage de la durée aux éléments de la liste des clips et amélioration de la navigation entre clips.
- 🛠️ **Fenêtre multimédia** : La fenêtre multimédia revient au premier plan lorsque la lecture des médias commence, même si elle était masquée auparavant.

## v25.10.1

### ✨ Nouvelles fonctionnalités

- ✨ **Assistant de configuration – Étape Zoom** : ajout d'une étape d'intégration Zoom à l'assistant de configuration pour faciliter la configuration initiale.
- ✨ **Améliorations apportées au sélecteur d'écran** : Affiche une représentation visuelle fidèle de tous les écrans, ainsi que la taille et l'emplacement actuels de la fenêtre principale, dans la fenêtre contextuelle d'affichage. Cela facilite le choix de l'écran sur lequel la fenêtre multimédia devrait s'afficher.
- ✨ **Préférence d'écran pour la fenêtre multimédia** : L'application mémorisera désormais l'écran préféré sur lequel la fenêtre multimédia devrait s'afficher, si l'utilisateur l'a spécifié.

## v25.10.0

### ✨ Nouvelles fonctionnalités

- ✨ **Démarrer la lecture en pause** : Ajout d'un nouveau paramètre permettant de démarrer la lecture en mode pause, ce qui peut être utile aux opérateurs audiovisuels, afin qu'ils puissent se préparer (par exemple, démarrer le partage Zoom) avant que le média ne commence à être lu dans la fenêtre multimédia.
- ✨ **Notifications de mise à jour** : Les utilisateurs seront désormais informés des mises à jour via une bannière intégrée à l'application, qui leur permettra également d'installer les mises à jour immédiatement, sans avoir à attendre le prochain redémarrage de l'application.
- ✨ **Événements personnalisés** : Ajout d'un système d'événements pouvant déclencher des raccourcis clavier lorsque certains événements sont détectés. Cela peut être utile pour les opérateurs audiovisuels afin d'exécuter automatiquement des actions en dehors de l'application. Par exemple, des lumières intelligentes pourraient être allumées et éteintes avant et après la lecture de médias dans les auditoriums où des projecteurs sont utilisés ; ou bien un script pourrait être lancé après la lecture du dernier cantique d'une réunion afin d'automatiser diverses actions dans une réunion Zoom.

## v25.9.1

### ✨ Nouvelles fonctionnalités

- ✨ **Comportement de la fenêtre multimédia** : correction et amélioration du comportement « toujours au premier plan » de la fenêtre multimédia, qui s'ajuste désormais dynamiquement en fonction du mode plein écran.
- ✨ **Paramètre d'affichage de la date** : ajout d'un paramètre utilisateur permettant de configurer le format d'affichage de la date.
- ✨ **Transition en fondu enchaîné pour les médias** : mise en place de transitions en fondu enchaîné pour l'affichage des médias, au lieu de la transition plus brusque qui était présente auparavant.
- ✨ **Arrêt automatique de la musique** : Optimisation du comportement de l'arrêt automatique de la musique de fond afin qu'il se comporte toujours de la même manière, que la musique ait été lancée automatiquement ou non.
- ✨ **Clics sur les fenêtres inactives sous macOS** : désormais, les clics de souris sont pris en charge dans la fenêtre principale sous macOS même si elle n'est pas au premier plan, ce qui devrait faciliter le contrôle de l'application.

## v25.9.0

### ✨ Nouvelles fonctionnalités

- ✨ **Améliorations de la fenêtre contextuelle de téléchargements** : Ajout d'un bouton d'actualisation et regroupement des téléchargements par date dans la fenêtre contextuelle de téléchargements.
- ✨ **Mémorisation de l'ordre des médias** : Ajout de la mémorisation de l'ordre des éléments multimédias de dossiers surveillés.

## v25.8.3

### ✨ Nouvelles fonctionnalités

- ✨ **Transitions en fondu de la fenêtre multimédia** : Ajout d'un nouveau paramètre avancé pour faire apparaître et disparaître la fenêtre multimédia en fondu, offrant des transitions visuelles plus fluides.
- ✨ **Contrôle de la durée des images et suivi de la progression** : Ajout du contrôle de la durée des images et des capacités de suivi de la progression pour les sections répétées.

## v25.8.1

### ✨ Nouvelles fonctionnalités

- ✨ **Sections de médias personnalisées** : Système complet pour créer, modifier et gérer des sections de médias personnalisées avec personnalisation des couleurs et réorganisation par glisser-déposer.
- ✨ **Séparateurs de médias** : Ajoutez des séparateurs titrés dans les listes de médias pour une meilleure organisation avec des options de positionnement haut/bas.
- ✨ **Mode de répétition de section** : Activez la lecture en boucle dans des sections spécifiques pour des boucles de médias fluides.
- ✨ **Intégration Zoom** : Coordination automatique du démarrage/arrêt du partage d'écran avec la lecture des médias.

## v25.7.0

### ✨ Nouvelles fonctionnalités

- Aucune nouvelle fonctionnalité pour cette version !

## 25.6.0

### ✨ Nouvelles fonctionnalités

- ✨ **Paramètre de connexion limitée** : Ajout d'un nouveau paramètre pour réduire l'utilisation de la bande passante de téléchargement sur les connexions limitées.
- ✨ **Gestion améliorée des médias diffusés** : Meilleur support pour les médias diffusés, réduisant les problèmes liés à la latence.

## 25.5.0

### ✨ Nouvelles fonctionnalités

- 🖼️ **Option de délai OBS pour les images** : Ajout d'un paramètre OBS Studio pour retarder les changements de scène lors de l'affichage d'images, améliorant les transitions.
- 🔊 **Support du format audio `.m4a`** : Ajout de la compatibilité pour les fichiers audio `.m4a` pour étendre les types de médias pris en charge.

## 25.4.0

### ✨ Nouvelles fonctionnalités

- 🇵🇭 **Nouvelle langue : Tagalog** : Ajout du support pour le tagalog, étendant les capacités multilingues de l'application.
- 🎞 **Prise en charge du format vidéo `.m4v`** : Prise en charge de la lecture des fichiers `.m4v` pour améliorer la compatibilité avec les médias.

## 25.3.1

### ✨ Nouvelles fonctionnalités

- 🌏 **Nouvelle langue : Coréen** : Ajout du support pour la langue coréenne, étendant l'accessibilité pour plus d'utilisateurs.

## 25.3.0

### ✨ Nouvelles fonctionnalités

- 🎵 **Lecture de la musique de fond avec des vidéos** : Permettre à la musique de fond de continuer à jouer pendant que des vidéos sont visionnées.
- 🎥 **Flux de la caméra pour les médias en langue des signes** : Ajoute la possibilité d'afficher un flux de caméra sur la fenêtre multimédia spécifiquement pour les réunions en langue des signes.
- 📅 **Date et image de fond pour le Mémorial** : Détecte et définit automatiquement la date du Mémorial et prépare l'image de fond pour le Mémorial.
- 📜 **Affichage des notes de version** : Affichage des notes de version directement dans l'application afin que les utilisateurs puissent facilement revoir les changements après une mise à jour.

## 25.2.1

### ✨ Nouvelles fonctionnalités

- 🔄 **Permettre les tentatives de reconnexion à OBS Studio** : Introduire la possibilité de forcer manuellement OBS Studio à se reconnecter si nécessaire.
- 🗑️ **Nettoyage automatique des anciens dossiers exportés** : Supprime automatiquement les dossiers exportés obsolètes pour garder le stockage organisé.

## 25.2.0

### ✨ Nouvelles fonctionnalités

- 🌍 **Utiliser les paramètres régionaux du système par défaut** : Détecte et utilise automatiquement les paramètres régionaux du système pour une expérience plus personnalisée.
- 🏷 **Support des balises pour les médias exportés** : Ajouter des balises de métadonnées aux fichiers multimédias exportés pour une meilleure organisation.
- 🔄 **Passage automatique de la version bêta à la version stable** : Permet de passer automatiquement d'une version bêta à une version stable lorsque cela s'avère nécessaire.
- 🌐 **Extraction des derniers index linguistiques MEPS** : Récupération des index linguistiques MEPS les plus récents directement depuis le site officiel, garantissant ainsi une prise en charge linguistique à jour.

## 25.1.0

### ✨ Nouvelles fonctionnalités

- 📅 **Ouverture des dates passées** : permet d'ouvrir les dates passées de la semaine en cours, ce qui est utile lorsque la réunion est reportée à une date ultérieure dans la semaine.
- 🛑 **Bannière d'erreur pour OBS Studio** : Ajoute une bannière d'erreur lorsque OBS Studio n'est pas connecté un jour de réunion, pour que les utilisateurs soient avertis.
- 📚 **Regrouper les médias par publication** : Regroupement des médias extraits d'une même publication pour obtenir une vue d'ensemble plus claire et mieux organisée.
- 🎵 **Avertissement concernant les doublons** : Affichage d'un avertissement si des cantiques apparaissent plus d'une fois dans la liste des fichiers multimédias pour les réunions de fin de semaine.
- 🔄 **Planification des horaires à venir** : permet de planifier les modifications futures des horaires des réunions, ce qui est utile pour les changements d'horaires annuels ou pour la visite du responsable de circonscription dans une assemblée locale voisine.

## 24.11.0

### ✨ Nouvelles fonctionnalités

- 🖥️ **Présentation du site web sous macOS** : La présentation du site web est désormais prise en charge sous macOS 🚀
- ⌨️ **Raccourcis clavier pour la lecture** : Ajout de raccourcis clavier pour arrêter, mettre en pause et reprendre la lecture des fichiers multimédias 🚀
- 🌐 **Adresse de téléchargement personnalisée des fichiers multimédias** : Ajout de la prise en charge de la configuration de l'adresse Web à partir de laquelle les fichiers multimédias doivent être téléchargés 🚀
- 🎬 **Sélecteur de scènes instantané OBS** : Ajout d'un sélecteur de scènes instantané pour OBS Studio et refonte de la fonctionnalité du sélecteur de scènes dans les paramètres
- 📖 **Plus de langues pour la documentation** : Le site web de documentation a été enrichi pour prendre en charge davantage de langues

## 24.10.10

### ✨ Nouvelles fonctionnalités

- ⌨️ **Raccourcis de navigation entre les fichiers multimédias** : Ajout de raccourcis clavier pour passer au fichier multimédia suivant ou précédent
- 🖱️ **Menu contextuel des éléments multimédias** : Ajout d'un menu contextuel permettant de masquer et de renommer les éléments multimédias
- ✂️ **Importation de listes de lecture JWL avec durées raccourcies** : Les durées raccourcies des vidéos sont désormais prises en compte dans les listes de lecture JWL importées

## 24.10.9

### ✨ Nouvelles fonctionnalités

- 🗑️ **Supprimer les fichiers multimédias supplémentaires pour une journée** : Ajout d'une option permettant de supprimer tous les fichiers multimédias supplémentaires correspondant à la journée actuellement sélectionnée
