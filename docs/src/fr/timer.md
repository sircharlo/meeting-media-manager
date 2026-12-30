# Minuteur et tablette {#timer}

M³ peut chronométrer chaque partie, sur un écran que l'orateur voit ou sur une tablette au pupitre. Le minuteur est en version bêta : ne l'utilisez que si les anciens l'ont approuvé.

## Activer le minuteur {#turn-on}

1. Dans les paramètres, dans la section `app:meetingTimer`, activez l'option [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer).
2. Cliquez sur le bouton du minuteur en bas de la fenêtre. Vous y trouvez la liste des parties de la réunion du jour.
3. Affichez sa fenêtre. Choisissez `app:full-screen` et l'écran que l'orateur voit, ou `app:windowed` pour la placer vous-même.

## Chronométrer une réunion {#time}

- **Pour la réunion de semaine**, M³ prend les parties dans le cahier de la semaine, avec leurs titres et leurs durées. S'il ne peut pas les lire, il demande combien de parties compte chaque section et répartit les minutes entre elles.
- **Pour changer la durée d'une partie**, utilisez ses boutons **+** et **−**. Un avertissement vous prévient quand le total des parties ne correspond pas à la durée de la section.
- **Lancez une partie** quand elle commence. La suivante se lance en un clic.
- **Pour toujours voir les parties**, activez l'option [`app:timerDockedPanel`](/settings-guide#timer-docked-panel). Elles restent alors à droite de la fenêtre, à la place du bouton du minuteur. Faites glisser le bord du panneau pour modifier sa largeur.
- **Pour un programme spécial**, choisissez `app:add-custom-part`.

M³ garde les temps de chaque jour. Vous pouvez les enregistrer dans un rapport PDF au même endroit.

[Tous les paramètres du minuteur](/settings-guide#meeting-timer) permettent de régler ses couleurs, son horloge, le compte à rebours avant la réunion et un temps à part pour les conseils.

## Attirer l'attention du président {#hand}

Le bouton en forme de main du minuteur affiche une grande main sur l'écran de l'orateur. M³ peut aussi l'afficher de lui-même quand [quelqu'un sur Zoom lève la main](/zoom-obs#raised-hands).

## Utiliser une tablette ou un téléphone {#tablet}

Une tablette au pupitre peut afficher le minuteur, le compte à rebours avant la réunion, les mains levées, ainsi que les images et les vidéos. Elle ne peut rien changer dans M³.

1. Connectez la tablette au même réseau que l'ordinateur.
2. Dans les paramètres, dans la section `app:remoteView`, activez l'option [`app:remoteViewEnable`](/settings-guide#remote-view-enable).
3. Cliquez sur le bouton de l'affichage à distance en bas de la fenêtre, puis sur `app:remote-view-pair-open`.
4. Scannez le code avec l'appareil photo de la tablette, ou ouvrez l'adresse dans son navigateur et tapez le code.

M³ se souvient de la tablette : la prochaine fois, ouvrez simplement la même page.

Si la page ne s'ouvre pas, il se peut que le pare-feu de l'ordinateur la bloque. M³ le signale dans la même fenêtre, et peut l'autoriser pour vous sous Windows.
