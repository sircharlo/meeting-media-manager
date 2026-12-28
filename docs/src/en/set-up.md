# Set up M³ at your hall {#set-up}

It takes about ten minutes. Have your congregation's name at hand, and connect the TV or projector first.

## Install M³ {#install}

[Download M³](/download) on the computer that shows the media, then open it. If several people use that computer with their own accounts, install M³ for all users.

## Answer its questions {#first-questions}

The first time it opens, M³ asks a few questions. You can change every answer later in the [settings](/settings-guide).

1. **Language of M³**: the language of its buttons and menus. It can differ from the language of the media.
2. **Type of profile**: choose `app:regular` for a congregation. `app:other` is for an assembly or a school, where you add all the media yourself.
3. **Your congregation**: click `app:congregation-lookup` and type its name and city. M³ then fills in its language and its meeting days and times. If it isn't found, type them yourself.
4. **Media language**: the language of the videos, songs and pictures.
5. **Meeting days and times**: check them, since M³ prepares the media, the music and the countdown from them.
6. **Songbook videos**: downloading them all in advance makes each week's media ready sooner. It needs a few more gigabytes on the disk.
7. **Shared folder**: say yes if your congregation keeps files for meetings in Dropbox, OneDrive, iCloud Drive or Google Drive. [Here's how it works](/add-media#shared-folder).
8. **Zoom and OBS Studio**: say yes to what your hall uses, or set it up later. [Which one do you need?](/zoom-obs)

M³ then downloads the media of the coming meetings.

## Put the media on the TV {#tv}

1. Set the TV or projector to **extend** the computer's desktop, not to duplicate it, in the computer's display settings.
2. In M³, click the button with a screen at the bottom of the window.
3. Under `app:window-type`, choose `app:full-screen`. With more than two screens, also choose the one for the media.

<AppPicture name="media-display" />

The TV now shows the yeartext. Between two items, that's what everyone sees.

If there's no such button, turn on [`app:enableMediaDisplayButton`](/settings-guide#media-display-button).

## Add the dates M³ can't know {#dates}

In the settings, under `app:congregationMeetings`:

- [`app:coWeek`](/settings-guide#circuit-overseer-week): that week, M³ moves the midweek meeting to Tuesday, and leaves out the Congregation Bible Study and the closing songs.
- [`app:memorialDate`](/settings-guide#memorial-date): M³ prepares the picture to show during the Memorial.
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes): new meeting days or times, from that date on. For a single week, also turn on `app:meetingScheduleChangeOnce`.

## Try it before the meeting {#try-it}

1. Open the day of the next meeting. Its media should be there, without warnings.
2. Play a video, and check its picture on the TV and its sound in the hall.
3. Show a picture, then stop it. The yeartext should come back.
4. If you use Zoom, check with someone at home that they see and hear the video.

## More than one congregation or computer {#more}

- **Several congregations or groups**: click `app:titles.profileSelection` at the bottom left. Each has its own profile, with its own meetings and settings.
- **Another computer**: in the settings, under `app:advanced`, choose `app:export-profile-settings`. On the other computer, choose `app:import-profile-settings` in the first question.
- **Settings that shouldn't be changed**: under `app:advanced`, [`app:settings-pin-title`](/settings-guide#settings-pin).

## On a Mac {#mac}

To present the website, M³ needs the permission to record the screen. If the TV stays black while you present it, even though it worked before an update:

1. Open the Mac's **System Settings**, then **Privacy & Security**, then **Screen Recording**.
2. Remove M³ from the list with the minus button, then add it again with the plus button.
3. Open M³ again.
