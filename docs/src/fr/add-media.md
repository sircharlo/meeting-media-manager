# Ajouter et préparer des médias {#add-media}

M³ trouve de lui-même les médias des réunions habituelles. Voici comment ajouter le reste, et tout préparer avant que quelqu'un ne le voie.

## Ajouter quelque chose {#add}

Choisissez le jour en haut de la fenêtre, puis cliquez sur `app:extra-media` :

- `app:song` : depuis le recueil de cantiques.
- `app:video` : depuis le site web officiel.
- `app:publication-media` : les images et les vidéos d'une revue, d'une brochure ou d'un livre.
- `app:study-bible` : les images, les vidéos et les cartes d'un chapitre de la Bible.
- `app:audio-bible` : des versets lus à voix haute.
- `app:pt-media` : les médias d'un discours public. [Voir plus bas](#public-talk).

Vous pouvez aussi faire glisser des fichiers de votre ordinateur sur la liste : images, vidéos, fichiers audio, fichiers PDF, fichiers JWPUB et listes de lecture de JW Library.

## Le discours public {#public-talk}

M³ ne peut pas savoir quel discours sera prononcé ; c'est donc à vous d'en ajouter les médias :

1. Procurez-vous le numéro du plan de l'orateur et le fichier S-34 ou S-34mp de l'assemblée.
2. Choisissez le jour de la réunion de fin de semaine, puis `app:extra-media`, puis `app:pt-media`.
3. La première fois, sélectionnez le fichier. M³ le garde pour les discours suivants.
4. Cliquez sur le discours pour ajouter ses médias.

Si l'orateur apporte ses propres images ou vidéos, faites glisser les fichiers sur la liste.

## Un dossier partagé {#shared-folder}

Un dossier dans Dropbox, OneDrive, iCloud Drive ou Google Drive vous permet de préparer les médias chez vous, ou permet à d'autres de vous envoyer les leurs :

1. Dans les paramètres, dans la section `app:integrations`, activez l'option [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) et choisissez un dossier. Le mieux est un nouveau dossier, qui ne sert qu'à cela.
2. M³ y crée un dossier pour chaque réunion à venir, qui porte sa date, comme `2026-03-25 Mercredi`.
3. Placez des fichiers dans le dossier d'une réunion, depuis n'importe quel ordinateur. Ils s'ajoutent tout seuls à cette réunion.

Si la date d'une réunion change, M³ déplace son dossier à la nouvelle date, avec les fichiers qu'il contient.

Réglez le dossier pour qu'il reste sur l'ordinateur de la salle, « disponible hors ligne », afin que ses fichiers soient là même sans Internet.

Quand une semaine est terminée, M³ supprime les dossiers de cette semaine **pour tous ceux qui les partagent**. Pour les garder, désactivez l'option [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Mettre la liste en ordre {#order}

- **Déplacer un élément** : faites-le glisser, ou choisissez `app:more-options`, puis `app:move-to-section`.
- **Tout remettre dans l'ordre** : cliquez sur `app:reset-sort-order` en haut de la fenêtre.
- **Masquer un élément que vous n'utiliserez pas** : choisissez `app:hide-from-list` dans son menu. Pour le faire revenir, choisissez `app:extra-media`, puis `app:show-hidden-media`.
- **Retirer quelque chose que vous avez ajouté** : choisissez `app:delete-media` dans son menu.
- **Vous rappeler quand l'afficher** : quand l'option [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) est activée, écrivez une note que vous seul verrez, comme les derniers mots de l'orateur avant la vidéo.
- **Rattraper une erreur** : quand l'option [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) est activée, appuyez sur **Ctrl+Z**.

<AppPicture name="item-menu" />

Un jour sans réunion, `app:edit-sections` vous permet de diviser la liste comme vous le voulez, pour un programme spécial par exemple.

## Lire seulement une partie d'une vidéo {#trim}

1. Choisissez `app:media-prepare` dans le menu de l'élément, ou cliquez sur la durée indiquée sur sa miniature.
2. Allez au moment où elle doit commencer et cliquez sur `app:media-prepare-start-here`.
3. Allez au moment où elle doit se terminer et cliquez sur `app:media-prepare-end-here`.

Personne d'autre ne voit ni n'entend ce que vous y faites. Les touches fléchées avancent ou reculent d'une image à la fois, ou d'une seconde avec **Maj**. Vous pouvez aussi saisir un temps précis, comme `1:05.5`.

Pour lire à nouveau toute la vidéo, cliquez sur `app:reset` au même endroit.

## Agrandir une image à l'avance {#zoom-in}

Choisissez `app:media-prepare` dans le menu de l'image. Agrandissez-la avec la molette de la souris, puis faites-la glisser jusqu'à ce qui compte. Elle s'affichera exactement ainsi sur le téléviseur.

<AppPicture name="prepare" />

## Enregistrer les médias dans un dossier {#export}

Pour avoir une copie des médias de chaque réunion, sur une clé USB par exemple, activez l'option [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ tient ce dossier à jour, avec un dossier par jour.

M³ peut aussi y transformer les images en vidéos, pour [tout lire depuis Zoom](/everyone-on-zoom) quand toute la réunion se tient sur Zoom.
