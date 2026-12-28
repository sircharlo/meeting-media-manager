# Présenter une réunion {#run-a-meeting}

Ce qu'il faut faire avant, pendant et après une réunion, dans l'ordre où vous en aurez besoin.

## Avant la réunion {#before}

Ouvrez M³ assez tôt pour pouvoir régler ce qui manquerait, par exemple une demi-heure avant. Il s'ouvre au jour de la réunion.

1. **Vérifiez la liste.** Chaque élément affiche son image et son bouton de lecture. Si M³ signale qu'il manque quelque chose, [voici ce qu'il faut faire](/fix-a-problem#media-missing).
2. **Regardez le téléviseur.** Il devrait afficher le texte de l'année.
3. **Laissez jouer la musique.** La musique de fond démarre toute seule avant la réunion et s'arrête juste avant le début. Son bouton, en bas de la fenêtre, indique le temps qui reste.
4. **Parcourez la liste de contrôle.** M³ affiche un panneau avec ce qu'il reste à faire avant la réunion. Vous pouvez [modifier ses tâches](/settings-guide#before-after-meeting-quick-actions) pour qu'elles correspondent à celles de votre salle.

## Afficher quelque chose {#show}

Cliquez sur le bouton de lecture d'un élément. Il s'affiche aussitôt sur le téléviseur.

<AppPicture name="main-window" />

- **Une vidéo ou un cantique** laisse la place au texte de l'année à la fin. Pour l'arrêter avant, cliquez sur le bouton d'arrêt.
- **Une image** reste affichée jusqu'à ce que vous l'arrêtiez ou que vous affichiez l'élément suivant.
- **Pour agrandir une image**, utilisez les boutons sur sa miniature, ou maintenez la touche **Ctrl** enfoncée et tournez la molette de la souris. Faites ensuite glisser la miniature pour déplacer l'image.

Pour passer d'un élément à l'autre, lire, mettre en pause et arrêter avec le clavier, activez l'option [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts) et choisissez les touches. Elles fonctionnent même quand un autre programme est au premier plan.

## Masquer la fenêtre multimédia {#hide}

Pour montrer ce qui se trouve derrière M³ sur le téléviseur, comme la fenêtre de Zoom, cliquez sur le bouton qui représente un écran, en bas de la fenêtre, puis sur `app:hide-media-display`. Le même bouton fait revenir le texte de l'année.

Pour une partie présentée par quelqu'un sur Zoom, [M³ peut faire plus](/zoom-obs#remote-part).

## Présenter le site web {#website}

1. À gauche, cliquez sur `app:titles.presentWebsite`.
2. Cliquez sur `app:open-website`. Le site s'ouvre dans sa propre fenêtre, que vous êtes seul à voir.
3. Allez à la page qu'il vous faut.
4. Cliquez sur `app:start-mirroring`. Le téléviseur affiche maintenant cette fenêtre, avec un grand pointeur facile à suivre.
5. Quand vous avez terminé, cliquez sur `app:stop-mirroring`.

Seul le site web officiel des Témoins de Jéhovah peut être présenté.

## Après la réunion {#after}

Après la prière finale, relancez la musique avec le bouton que M³ affiche, ou avec le bouton de musique en bas de la fenêtre. Une deuxième liste de contrôle vous aide à laisser la salle comme il faut.

## Enregistrer la réunion {#record}

M³ n'enregistre pas lui-même, mais il peut démarrer et arrêter le programme qui le fait :

- **OBS Studio** : activez l'option [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls).
- **Un autre programme** : activez l'option [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration), puis entrez les raccourcis qui le démarrent et l'arrêtent.
