# Installer M³ dans votre salle {#set-up}

Cela prend une dizaine de minutes. Ayez sous la main le nom de votre assemblée, et branchez d'abord le téléviseur ou le projecteur.

## Installer M³ sur l'ordinateur {#install}

[Téléchargez M³](/download) sur l'ordinateur qui affiche les médias, puis ouvrez-le. Si plusieurs personnes utilisent cet ordinateur avec leur propre compte, installez M³ pour tous les utilisateurs.

## Répondre à ses questions {#first-questions}

À la première ouverture, M³ pose quelques questions. Vous pourrez changer toutes vos réponses plus tard dans les [paramètres](/settings-guide).

1. **Langue de M³** : la langue de ses boutons et de ses menus. Elle peut être différente de la langue des médias.
2. **Type de profil** : choisissez `app:regular` pour une assemblée locale. `app:other` convient à une assemblée de circonscription ou régionale, ou à une école : vous y ajoutez vous-même tous les médias.
3. **Votre assemblée** : cliquez sur `app:congregation-lookup`, puis tapez son nom et sa ville. M³ indique alors lui-même sa langue, ainsi que les jours et les heures de ses réunions. Si elle est introuvable, saisissez-les vous-même.
4. **Langue des médias** : la langue des vidéos, des cantiques et des images.
5. **Jours et heures des réunions** : vérifiez-les, car M³ s'en sert pour préparer les médias, la musique et le compte à rebours.
6. **Vidéos des cantiques** : si vous les téléchargez toutes à l'avance, les médias de chaque semaine seront prêts plus vite. Il faut pour cela quelques gigaoctets de plus sur le disque.
7. **Dossier partagé** : répondez oui si votre assemblée garde des fichiers pour les réunions dans Dropbox, OneDrive, iCloud Drive ou Google Drive. [Voici comment cela fonctionne](/add-media#shared-folder).
8. **Zoom et OBS Studio** : répondez oui pour ce que votre salle utilise, ou configurez-les plus tard. [Lequel vous faut-il ?](/zoom-obs)

M³ télécharge ensuite les médias des prochaines réunions.

## Afficher les médias sur le téléviseur {#tv}

1. Dans les paramètres d'affichage de l'ordinateur, réglez le téléviseur ou le projecteur pour qu'il **étende** le bureau, et non pour qu'il le duplique.
2. Dans M³, cliquez sur le bouton qui représente un écran, en bas de la fenêtre.
3. Sous `app:window-type`, choisissez `app:full-screen`. S'il y a plus de deux écrans, choisissez aussi celui des médias.

<AppPicture name="media-display" />

Le téléviseur affiche maintenant le texte de l'année. C'est ce que tout le monde voit entre deux éléments.

Si ce bouton n'apparaît pas, activez l'option [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Ajouter les dates que M³ ne peut pas connaître {#dates}

Dans les paramètres, dans la section `app:congregationMeetings` :

- [`app:coWeek`](/settings-guide#circuit-overseer-week) : cette semaine-là, M³ déplace la réunion de semaine au mardi, et retire l'étude biblique de l'assemblée et les cantiques de clôture.
- [`app:memorialDate`](/settings-guide#memorial-date) : M³ prépare l'image à afficher pendant le Mémorial.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes) : les nouveaux jours ou les nouvelles heures des réunions, à partir de cette date. Pour une seule semaine, activez aussi l'option `app:meetingScheduleChangeOnce`.

## Faire un essai avant la réunion {#try-it}

1. Ouvrez le jour de la prochaine réunion. Ses médias devraient s'y trouver, sans avertissement.
2. Lancez une vidéo, et vérifiez l'image sur le téléviseur et le son dans la salle.
3. Affichez une image, puis arrêtez-la. Le texte de l'année devrait revenir.
4. Si vous utilisez Zoom, vérifiez avec quelqu'un qui est chez lui qu'il voit et entend bien la vidéo.

## Plusieurs assemblées ou plusieurs ordinateurs {#more}

- **Plusieurs assemblées ou groupes** : cliquez sur `app:titles.profileSelection` en bas à gauche. Chacun a son propre profil, avec ses réunions et ses paramètres.
- **Un autre ordinateur** : dans les paramètres, dans la section `app:advanced`, choisissez `app:export-profile-settings`. Sur l'autre ordinateur, choisissez `app:import-profile-settings` à la première question.
- **Des paramètres à ne pas modifier** : dans la section `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## Sur un Mac {#mac}

Pour présenter le site web, M³ a besoin de l'autorisation d'enregistrer l'écran. Si le téléviseur reste noir pendant que vous le présentez, même si cela fonctionnait avant une mise à jour :

1. Ouvrez les **Réglages Système** du Mac, puis **Confidentialité et sécurité**, puis **Enregistrement de l'écran**.
2. Retirez M³ de la liste avec le bouton moins, puis ajoutez-le à nouveau avec le bouton plus.
3. Rouvrez M³.
