# Add and prepare media {#add-media}

M³ finds the media of the regular meetings by itself. Here's how to add the rest, and get it ready before anyone sees it.

## Add something {#add}

Choose the day at the top of the window, then click `app:extra-media`:

- `app:song`: from the songbook.
- `app:video`: from the official website.
- `app:publication-media`: the pictures and videos of a magazine, a brochure or a book.
- `app:study-bible`: the pictures, videos and maps of a Bible chapter.
- `app:audio-bible`: verses read aloud.
- `app:pt-media`: the media of a public talk. [See below](#public-talk).

You can also drag files from your computer onto the list: pictures, videos, audio files, PDF files, JWPUB files and playlists from JW Library.

## The public talk {#public-talk}

M³ can't know which talk will be given, so its media is for you to add:

1. Get the speaker's outline number and the congregation's S-34 or S-34mp file.
2. Choose the day of the weekend meeting, then `app:extra-media`, then `app:pt-media`.
3. The first time, select the file. M³ keeps it for the next talks.
4. Click the talk to add its media.

If the speaker brings their own pictures or videos, drag the files onto the list.

## A shared folder {#shared-folder}

A folder in Dropbox, OneDrive, iCloud Drive or Google Drive lets you prepare the media at home, or lets others send you theirs:

1. In the settings, under `app:integrations`, turn on [`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher) and choose a folder. A new one, used only for this, is best.
2. M³ creates a folder in it for each meeting to come, named after its date, such as `2026-03-25 Wednesday`.
3. Put files in a meeting's folder, from any computer. They're added to that meeting by themselves.

If a meeting's date changes, M³ moves its folder to the new date, with the files in it.

Set the folder to stay on the hall's computer, "available offline", so that its files are there even if the internet isn't.

When a week is over, M³ deletes that week's folders **for everyone who shares them**. To keep them, turn off [`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders).

## Put the list in order {#order}

- **Move an item**: drag it, or choose `app:more-options`, then `app:move-to-section`.
- **Put everything back in order**: click `app:reset-sort-order` at the top of the window.
- **Hide an item you won't use**: choose `app:hide-from-list` in its menu. To get it back, choose `app:extra-media`, then `app:show-hidden-media`.
- **Remove something you added**: choose `app:delete-media` in its menu.
- **Remember when to show it**: with [`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes) turned on, write a note only you see, such as the speaker's last words before the video.
- **Take back a mistake**: with [`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo) turned on, press **Ctrl+Z**.

<AppPicture name="item-menu" />

On a day without a meeting, `app:edit-sections` lets you divide the list as you like, for a special program for example.

## Play only a part of a video {#trim}

1. Choose `app:media-prepare` in the item's menu, or click the duration on its thumbnail.
2. Go to the moment where it should start and click `app:media-prepare-start-here`.
3. Go to the moment where it should end and click `app:media-prepare-end-here`.

Nobody else sees or hears what you do there. The arrow keys move one frame at a time, or one second with **Shift**. You can also type an exact time, such as `1:05.5`.

To play the whole video again, click `app:reset` in the same view.

## Zoom in on a picture in advance {#zoom-in}

Choose `app:media-prepare` in the picture's menu. Zoom with the mouse wheel, then drag the picture to what matters. It will show on the TV just like that.

<AppPicture name="prepare" />

## Save the media to a folder {#export}

To have a copy of each meeting's media, on a USB drive for example, turn on [`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export). M³ keeps the folder up to date, with one folder per day.

M³ can also turn the pictures into videos there, to [play everything from Zoom](/everyone-on-zoom) when the whole meeting is on Zoom.
