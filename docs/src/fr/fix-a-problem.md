# Résoudre un problème {#fix-a-problem}

Cherchez ci-dessous ce que vous constatez. Pendant une réunion, commencez par la première étape indiquée : c'est la plus rapide.

## Des médias manquent {#media-missing}

1. Cliquez sur le bouton qui représente un nuage, en bas de la fenêtre, puis sur `app:refresh-all-meeting-media`.
2. Si vous avez le fichier, faites-le glisser sur la liste, ou choisissez `app:locate-missing-media` dans le menu de l'élément.
3. Vérifiez la connexion Internet de l'ordinateur.
4. Dans les paramètres, vérifiez l'option [`app:lang`](/settings-guide#meeting-language) et vos jours de réunion. Si les médias sont souvent indisponibles dans votre langue, choisissez une [`app:langFallback`](/settings-guide#fallback-language).

Les médias des semaines suivantes ne sont peut-être pas encore publiés. M³ les cherche à nouveau chaque fois qu'on l'ouvre.

**Si un élément attendu n'est pas dans la liste**, il est peut-être masqué : choisissez `app:extra-media`, puis `app:show-hidden-media`. Pendant la visite du responsable de circonscription, certains éléments sont retirés volontairement. Les médias du discours public sont [à ajouter vous-même](/add-media#public-talk).

## Rien sur le téléviseur, ou pas ce qu'il faut {#tv}

1. Cliquez sur le bouton qui représente un écran, en bas de la fenêtre. Si vous voyez `app:show-media-display`, cliquez dessus.
2. **Les médias s'affichent sur le mauvais écran** : choisissez l'autre au même endroit.
3. **Vous ne pouvez pas choisir d'écran** : l'ordinateur n'en voit qu'un. Vérifiez le câble et assurez-vous que le téléviseur est allumé, puis réglez l'ordinateur pour qu'il **étende** son bureau. Sous Windows, appuyez sur **Windows+P**.
4. **Le téléviseur affiche le bureau de l'ordinateur** : la fenêtre multimédia est masquée, ou n'est pas en plein écran. Choisissez `app:full-screen`.
5. **Le téléviseur est noir ou clignote** : choisissez un autre mode sous [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), puis redémarrez M³.
6. **Il est noir seulement quand vous présentez le site web, sur un Mac** : [redonnez à M³ son autorisation](/set-up#mac).

## Pas de son dans la salle {#hall-sound}

1. Vérifiez le volume de l'ordinateur et celui de la table de mixage.
2. Dans les paramètres de son de l'ordinateur, choisissez la sortie qui va à la table de mixage. Brancher un téléviseur la change souvent.
3. Redémarrez M³ après avoir changé la sortie.

## Ceux qui sont sur Zoom ne voient pas les médias {#zoom-picture}

- **Avec le Gestionnaire de réunions Zoom** : cliquez sur son bouton en bas de la fenêtre, puis sur `app:zoom-check-test-again`. M³ dit ce qui ne va pas.
- **Avec le raccourci de partage** : arrêtez le partage dans Zoom, arrêtez le média dans M³, puis relancez-le. Le raccourci doit être le même dans les deux programmes, et **Raccourci global** doit être activé dans Zoom. Sur un Mac, [macOS doit aussi autoriser M³ à appuyer sur des touches](/zoom-obs#zoom-shortcut).
- **Avec OBS Studio** : vérifiez que la caméra de Zoom est **OBS Virtual Camera**, et qu'elle est démarrée dans OBS Studio.

## Ceux qui sont sur Zoom n'entendent pas les médias {#zoom-sound}

1. Si c'est Zoom qui partage les médias, arrêtez le partage, relancez-le et activez **Partager le son**.
2. Si c'est OBS Studio qui montre les médias, le son doit venir du microphone de Zoom. [Voici pourquoi, et ce qu'il faut faire](/zoom-obs#sound).
3. S'ils l'entendent mal ou par bribes, choisissez **Son d'origine pour les musiciens** dans les paramètres de Zoom, sous **Audio**.

## M³ n'arrive pas à se connecter à OBS Studio {#obs}

1. Ouvrez OBS Studio. Si M³ ne se connecte pas en quelques secondes, cliquez sur le bouton OBS Studio en bas de la fenêtre de M³ : il essaie à nouveau.
2. Dans OBS Studio, ouvrez **Outils**, puis **Paramètres du serveur WebSocket**. Le serveur doit être activé.
3. Comparez son port et son mot de passe avec ceux qui se trouvent [dans les paramètres de M³](/settings-guide#settings-guide-obs-integration).
4. Si les scènes ne changent pas, choisissez-les à nouveau dans les paramètres de M³. Elles ont peut-être été renommées ou supprimées.

## Une vidéo ou un fichier audio refuse de démarrer {#wont-play}

Certains fichiers provenant de téléphones sont dans un format que tous les ordinateurs ne peuvent pas lire. Choisissez `app:convert-media-to-play` dans le menu de l'élément.

Si le fichier est dans un dossier cloud, il n'est peut-être pas encore sur l'ordinateur. Dans OneDrive, Dropbox, iCloud Drive ou Google Drive, rendez-le disponible hors ligne.

## M³ ne s'ouvre plus après une mise à jour {#update}

La mise à jour s'est sans doute arrêtée à mi-chemin, par exemple parce que l'ordinateur a été éteint. Vos paramètres sont toujours là.

1. [Téléchargez M³](/download) à nouveau.
2. Exécutez le programme d'installation. Il répare M³ et conserve vos paramètres.

**Ne désinstallez pas M³ d'abord** : cela supprime ses paramètres.

Si l'ordinateur ne peut pas aller sur Internet, le programme d'installation s'y trouve généralement encore. Sous Windows, appuyez sur **Windows+R**, entrez `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, puis lancez le programme d'installation dans le dossier qui s'ouvre.

## Un antivirus bloque M³ {#antivirus}

Il arrive qu'un antivirus supprime les fichiers dont M³ a besoin pour contrôler Zoom, ou arrête sa mise à jour. Autorisez M³ dans l'antivirus, puis réinstallez-le par-dessus la version que vous avez.

## M³ est lent {#slow}

1. Fermez les programmes dont vous n'avez pas besoin, surtout le navigateur.
2. Laissez les téléchargements se terminer avant la réunion : ouvrez M³ plus tôt.
3. Choisissez une valeur plus basse pour [`app:maxRes`](/settings-guide#maximum-resolution).
4. Vérifiez que le disque n'est pas plein. Dans les paramètres, `app:remove-unused-cache` libère un peu de place.
5. Désactivez l'option [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## Vous avez oublié le code PIN des paramètres {#pin}

Seule une personne autorisée à modifier les paramètres de M³ devrait faire ceci.

1. Entrez trois fois un code PIN incorrect, puis choisissez `app:settings-pin-forgot`. M³ affiche un dossier de cet ordinateur. Laissez cette fenêtre ouverte.
2. Allez dans ce dossier et ouvrez le fichier `M3 settings PIN reset code.txt`.
3. Tapez dans M³ le code qu'il contient.

M³ supprime le code PIN et le fichier. Vous pouvez définir un nouveau code PIN dans la section `app:advanced`.

## Autre chose {#report}

1. Cliquez sur le logo de M³ en haut à gauche, puis sur `app:debug-package`. Ce paquet indique aux développeurs ce que M³ était en train de faire, sans rien qui permette de vous identifier, vous ou votre assemblée. Vous pouvez l'examiner avant de l'envoyer. M³ vous donne ensuite un code court.
2. Cliquez sur `app:debug-package-report-on-github`. Décrivez ce qui s'est passé et ce que vous attendiez.

Vous pouvez aussi [lire ce que d'autres ont demandé](https://github.com/sircharlo/meeting-media-manager/discussions).
