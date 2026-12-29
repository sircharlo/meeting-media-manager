# Zoom et OBS Studio {#zoom-obs}

M³ peut montrer les médias à ceux qui assistent à la réunion sur Zoom en même temps que sur le téléviseur. La façon de faire dépend de ce que votre salle utilise.

## Lequel vous faut-il ? {#which}

- **Zoom seul, sous Windows** : utilisez le [Gestionnaire de réunions Zoom](#zoom-manager). Il partage l'image et le son, et s'occupe de Zoom avant et après la réunion.
- **Zoom seul, sur un Mac** : utilisez le [Gestionnaire de réunions Zoom](#zoom-manager) pour partager les médias et vous occuper de Zoom avant et après la réunion, ou le [raccourci de partage](#zoom-shortcut).
- **Zoom seul, sous Linux** : utilisez le [raccourci de partage](#zoom-shortcut).
- **OBS Studio envoie la vidéo de la salle à Zoom** : [connectez M³ à OBS Studio](#obs). Il change de scène pour vous, mais ne transmet pas le son.
- **OBS Studio, mais les vidéos sont saccadées ou sans son sur Zoom** : utilisez les deux. [OBS Studio montre les images et Zoom partage les vidéos](#both).

## Gestionnaire de réunions Zoom {#zoom-manager}

Sous Windows et macOS, M³ peut actionner les boutons de Zoom pour vous : ouvrir la réunion, activer le microphone et la caméra, couper le son de tout le monde quand la réunion commence, permettre à chacun de le réactiver ensuite, partager les médias et vous signaler les mains levées. La disposition des fenêtres n'est possible que sous Windows. La première fois que Zoom partage le son sur un Mac, il peut demander le mot de passe administrateur du Mac, pour installer son périphérique audio. Cette fonction est récente et encore en version bêta.

1. Ouvrez la réunion de votre assemblée dans Zoom, en tant qu'hôte.
2. Dans les paramètres, dans la section `app:integrations`, activez l'option [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Suivez l'assistant. Il essaie tout avec vous, puis vous demande ce que M³ doit faire.

Avant chaque réunion, M³ peut vérifier que tout fonctionne encore. Si quelque chose ne va pas, il vous dit quoi, et vous laisse vous occuper de Zoom. Pendant que M³ actionne les boutons de Zoom, ne touchez pas à la souris : cela ne prend que quelques secondes.

Après une mise à jour de Zoom ou un changement de sa langue, M³ peut vous demander de suivre à nouveau l'assistant.

## Partager avec un raccourci {#zoom-shortcut}

Sur n'importe quel système, M³ peut utiliser le raccourci de Zoom pour démarrer et arrêter le partage :

1. Dans les paramètres de Zoom, sous **Raccourcis clavier**, trouvez celui qui démarre et arrête le partage d'écran. Activez **Raccourci global** pour ce raccourci.
2. Dans les paramètres de M³, dans la section `app:integrations`, activez l'option [`app:zoomEnable`](/settings-guide#enable-zoom) et entrez le même raccourci.
3. Lancez une vidéo. La première fois, Zoom demande ce qu'il faut partager : choisissez l'écran ou la fenêtre où s'affichent les médias, et activez **Partager le son**.

Sur un Mac, macOS doit aussi autoriser M³ à appuyer sur des touches dans d'autres programmes. Si rien ne se passe dans Zoom, ouvrez **Réglages Système**, puis **Confidentialité et sécurité** :

- **macOS 27.3 et versions ultérieures** : ouvrez **System & App Protection Override**, cliquez sur **+**, ajoutez Meeting Media Manager, cliquez sur **Choose Apps** et choisissez Zoom.
- **macOS 27.0 à 27.2** : ouvrez **Device Control and Data Access** et activez Meeting Media Manager.
- **macOS 26 et versions antérieures** : ouvrez **Accessibilité** et activez Meeting Media Manager.

Quittez ensuite M³ et ouvrez-le de nouveau.

Pendant la réunion, laissez M³ arrêter le partage. Si vous l'arrêtez vous-même dans Zoom, M³ ne le sait pas, et l'élément suivant fait l'inverse de ce que vous attendez.

## OBS Studio {#obs}

1. Dans OBS Studio, ouvrez **Outils**, puis **Paramètres du serveur WebSocket**. Activez le serveur, puis copiez son port et son mot de passe. Il n'y a rien à installer : il fait partie d'OBS Studio depuis la version 28.
2. Dans OBS Studio, il faut au moins deux scènes : une qui montre l'estrade, et une qui capture la fenêtre multimédia de M³.
3. Dans les paramètres de M³, dans la section `app:integrations`, activez l'option [`app:obsEnable`](/settings-guide#enable-obs). Entrez le port et le mot de passe.
4. Choisissez les scènes. M³ passe à la scène des médias quand quelque chose est lu, puis revient à l'estrade.

Pour montrer une image d'abord dans la salle, et sur Zoom seulement quand vous le décidez, activez l'option [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## Le son des vidéos {#sound}

- **Quand Zoom partage les médias**, il partage aussi le son, à condition que **Partager le son** soit activé dans la fenêtre de partage de Zoom.
- **Quand OBS Studio montre les médias**, Zoom reçoit une image sans son, comme de n'importe quelle caméra. Le son doit passer par le microphone de Zoom : d'habitude, c'est la table de mixage de la salle qui l'y envoie.

Si ceux qui sont sur Zoom entendent mal la musique, par bribes, c'est que Zoom la prend pour du bruit. Dans les paramètres de Zoom, sous **Audio**, choisissez **Son d'origine pour les musiciens**. Zoom retient ce choix.

S'ils l'entendent en double ou avec un écho, activez l'option [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), ou coupez le microphone de la salle dans Zoom pendant les vidéos.

## Les deux ensemble {#both}

Une fois M³ connecté à OBS Studio et configuré pour partager dans Zoom, activez l'option [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). OBS Studio montre alors les images, et Zoom partage les vidéos avec leur son.

## Quand quelqu'un sur Zoom a une partie {#remote-part}

La fenêtre de Zoom attend sur le téléviseur, derrière la fenêtre multimédia. Il suffit de masquer la fenêtre multimédia pour la voir.

1. Avant la réunion, M³ demande si quelqu'un présentera une partie depuis Zoom. Répondez oui, et choisissez les parties.
2. M³ puts Zoom's window full screen on the TV.
3. When the part starts, click `app:zoom-on-tv-show` beside its title in the media list. For the public talk or the Watchtower Study, the button is beside the section's title. The TV shows Zoom, and an orange bar at the bottom of M³'s window says so.
4. When it's over, click `app:show-media-display`, beside the title or in the bar.

If you play a picture or video of the part, the TV shows it, then goes back to Zoom. If you play a song, or media of another part, the part from Zoom is over.

[Essayez dans votre navigateur](/zoom-display-setup-demo) pour voir comment cela se passe.

Every part has this button once Zoom is set up in M³, even without media, so you can also use it for a part you didn't choose. To choose the parts for any day, choose `app:extra-media`, then `app:zoom-parts`.

If a speaker turns out to be on Zoom at the last minute and Zoom's window isn't on the TV yet, choose `app:extra-media`, then `app:zoom-display-setup-run-again`.

Cela fonctionne mieux avec deux fenêtres Zoom. Dans les paramètres de Zoom, réglez **Vue de la fenêtre de réunion** sur **Double fenêtre**.

## Mains levées {#raised-hands}

Avec le Gestionnaire de réunions Zoom, M³ peut vous dire qui lève la main, vous permettre d'activer son microphone en un clic, puis le couper et baisser sa main. Activez l'option [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). Les noms peuvent aussi s'afficher sur [le minuteur et la tablette](/timer), sur l'estrade.
