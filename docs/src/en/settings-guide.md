# Settings Guide {#settings-guide}

This comprehensive guide explains all the settings available in M³, organized by category. Understanding these settings will help you configure M³ to work perfectly for your congregation's needs.

Most settings belong to the profile you are using. The few marked **All profiles** in M³'s settings are shared by every profile: changing one of them changes it for all profiles.

## General {#application-configuration}

### Display Language {#display-language}

<!-- **Setting**: `localAppLang` -->

Choose the language for M³'s interface. This is independent of the language used for media downloads.

**Options**: All available interface languages (English, Spanish, French, etc.)

**Default**: English

### Dark Mode {#dark-mode}

<!-- **Setting**: `darkMode` -->

Control the appearance theme of M³.

**Options**:

- Automatically switch based on system preference
- Always use dark mode
- Always use light mode

**Default**: Auto

### First Day of Week {#first-day-of-week}

<!-- **Setting**: `firstDayOfWeek` -->

Set which day should be considered the first day of the week in the date fields in Settings, such as the date of the circuit overseer's visit. The calendar at the top of the window always shows weeks from Monday to Sunday, like meeting weeks.

**Options**: Sunday through Saturday

**Default**: Monday

### Date Format {#date-format}

<!-- **Setting**: `localDateFormat` -->

Format used to display dates in the app.

**Example**: D MMMM YYYY

**Default**: D MMMM YYYY

### Auto-Start at Login {#auto-start-at-login}

<!-- **Setting**: `autoStartAtLogin` -->

Automatically start M³ when the computer boots up.

**Default**: `false`

## Congregation Meetings {#congregation-meetings}

### Congregation Name {#congregation-name}

<!-- **Setting**: `congregationName` -->

The name of your congregation. This is used for organization and display purposes.

**Default**: Empty (must be set during setup)

### Media Language {#meeting-language}

<!-- **Setting**: `lang` -->

The primary language for media downloads. This should match the language used in your congregation's meetings.

**Options**: All available languages from the official website of Jehovah's Witnesses

**Default**: English (E)

### Secondary Media Language {#fallback-language}

<!-- **Setting**: `langFallback` -->

A secondary language to use when media isn't available in the primary language.

**Options**: All available languages from the official website of Jehovah's Witnesses

**Default**: None

### Local Language Variant {#local-language-variant}

<!-- **Setting**: `langVariant` -->

Some videos are also available in a regional variant of the media language, such as Canadian French for French. This setting chooses that variant, and only shows when the media language has one.

When a video is available in the variant, M³ uses that version if it's as long as the usual one: it's then the same film, with its own soundtrack. If the two aren't the same length, the variant's version may be an older or newer edition of the video, so M³ keeps the usual one and marks the video in the media list with an orange button. Click it to compare both versions side by side, with pictures taken from both at the same moments, and choose the one to use. M³ remembers that choice for the video.

When the local version is the same film (or chosen by hand), M³ looks for it first, then the media language, then the secondary media language. Otherwise, M³ looks in the media language first, then the variant, then the secondary media language.

**Options**: Automatic, one of the media language's variants, or None. Automatic picks the variant of the computer's region, from its time zone and regional settings. The computer's location isn't looked up or sent anywhere.

**Default**: Automatic for new profiles, None for profiles created before this setting existed

### Midweek Meeting Day {#midweek-meeting-day}

<!-- **Setting**: `mwDay` -->

The day of the week when your midweek meeting is held.

**Options**: Sunday through Saturday

**Default**: None (must be set during setup)

### Midweek Meeting Time {#midweek-meeting-time}

<!-- **Setting**: `mwStartTime` -->

The start time of your midweek meeting.

**Format**: HH:MM (24-hour format)

**Default**: None (must be set during setup)

### Weekend Meeting Day {#weekend-meeting-day}

<!-- **Setting**: `weDay` -->

The day of the week when your weekend meeting is held.

**Options**: Sunday through Saturday

**Default**: None (must be set during setup)

### Weekend Meeting Time {#weekend-meeting-time}

<!-- **Setting**: `weStartTime` -->

The start time of your weekend meeting.

**Format**: HH:MM (24-hour format)

**Default**: None (must be set during setup)

### Circuit Overseer Week {#circuit-overseer-week}

<!-- **Setting**: `coWeek` -->

The week of the next circuit overseer's visit.

**Format**: MM/DD/YYYY

**Default**: None

### Memorial Date {#memorial-date}

<!-- **Setting**: `memorialDate` -->

The date of the next Memorial celebration.

**Format**: MM/DD/YYYY

**Default**: Automatically retrieved periodically

### Meeting Schedule Changes {#meeting-schedule-changes}

These settings allow you to configure temporary changes to your meeting schedule:

- **Change Date**: When the change takes effect
- **One-time Change**: Whether this is a permanent or temporary change
- **New Midweek Day**: New day for midweek meeting
- **New Midweek Time**: New time for midweek meeting
- **New Weekend Day**: New day for weekend meeting
- **New Weekend Time**: New time for weekend meeting

### Automatic Meeting Schedule Updates {#automatic-meeting-schedule-updates}

<!-- **Setting**: `enableAutomaticMeetingScheduleUpdates` -->

When enabled, M³ periodically checks the official website of Jehovah's Witnesses for meeting day and time changes and updates the current profile automatically.

This only works for profiles that were added with congregation lookup and whose congregation name has not been manually changed. If synchronization was disabled because the congregation name changed, use **Enable schedule sync** to link the profile again.

#### Enable Schedule Sync {#relink-congregation}

<!-- **Setting**: `relinkCongregationButton` -->

Re-links the current profile to congregation lookup so automatic meeting day and time updates can resume. Only shown once the congregation name has been changed manually, since that's what breaks the link in the first place.

#### Refresh Meeting Schedule {#refresh-meeting-schedule}

<!-- **Setting**: `reSyncMeetingScheduleButton` -->

Manually synchronize the current and future meeting schedule with the information from the official website.

### Help Set Up Zoom for Remote Participants {#zoom-display-setup-help}

<!-- **Setting**: `zoomDisplaySetupHelp` -->

Someone presenting a part from Zoom is seen on the TV through the Zoom window, which is normally hidden behind the media display: hide the media display to show it. Before each meeting, M³ asks whether any of the day's parts will be presented by someone on Zoom (before the weekend meeting, whether the speaker will be on Zoom). If so, it helps you get the Zoom window ready on the TV: it hides the media display for a moment so you can check that the Zoom window is on the TV and fills the whole screen, says how to make it full screen if it doesn't (double-click the middle of the Zoom window), shows the media display again on top of the Zoom window, points out the buttons that hide and show it when it's time to show the Zoom window, then tells you when everything's ready.

With Zoom's **Meeting window view** set to **Dual window**, Zoom shows the participants in a second window that can stay on the TV. With the [Zoom Meeting Manager](#zoom-meeting-manager) turned on, M³ also moves that window to the TV and makes it full screen for you.

M³ asks once per meeting, from a little over an hour before it starts until it starts, and only while the media display fills a screen of its own. To turn the question off, choose **Don't ask me again**, then **Turn it off**.

After **Yes**, M³ also asks which parts will be presented from Zoom, and adds a **Hide media display** and a **Show media display** step to the media list for each of them: see [Zoom Part Steps](/user-guide#zoom-part-steps). You can also [try the Zoom setup](/zoom-display-setup-demo) in your browser.

**Default**: `true`

## Media & Playback {#media-retrieval-and-playback}

### Metered Connection {#metered-connection}

<!-- **Setting**: `meteredConnection` -->

Enable this if you're on a limited data connection to reduce bandwidth usage.

**Default**: `false`

### Media Display {#media-display-button}

<!-- **Setting**: `enableMediaDisplayButton` -->

Enable the media display functionality. This is required to present media on a second monitor.

**Default**: `false`

#### Enable Media Preview {#enable-media-preview}

<!-- **Setting**: `enableMediaPreview` -->

Show a live preview of the media window while an image or video is being displayed.

**Default**: `true`

#### Begin Playback Paused {#begin-playback-paused}

<!-- **Setting**: `beginPlaybackPaused` -->

Start videos in a paused state when playback begins.

**Default**: `false`

### Background Music {#settings-guide-background-music}

#### Enable Music {#enable-music-button}

<!-- **Setting**: `enableMusicButton` -->

Enable background music functionality.

**Default**: `true`

#### Auto-Start Music {#auto-start-music}

<!-- **Setting**: `autoStartMusic` -->

Automatically start background music when M³ launches if appropriate.

**Default**: `true`

#### Meeting Stop Buffer {#meeting-stop-buffer}

<!-- **Setting**: `meetingStopBufferSeconds` -->

How many seconds before meeting start time to stop background music.

**Range**: 0-300 seconds

**Default**: 60 seconds

#### Music Volume {#music-volume}

<!-- **Setting**: `musicVolume` -->

Volume level for background music (1-100%).

**Default**: 100%

### Playback and Download Options {#media-display}

<!-- This section covers mediaRetrievalPlayback's `media-display` settings subgroup -
these control the media window's playback behavior and which downloaded media is
filtered out, as distinct from the "Media Display" section above (which is about
whether the media window feature is enabled at all). -->

#### Enable Media Window Fade Transitions {#enable-media-window-fade-transitions}

<!-- **Setting**: `enableMediaWindowFadeTransitions` -->

Enable fade-in/out transitions when showing or hiding the media window.

**Default**: `true`

#### Enable Playback Speed Control {#enable-playback-speed-control}

<!-- **Setting**: `enablePlaybackSpeedControl` -->

Allow audio and video playback speed to be adjusted from the media item's context menu.

**Default**: `false`

#### Hide Media Logo {#hide-media-logo}

<!-- **Setting**: `hideMediaLogo` -->

Hide the logo in the media window.

**Default**: `false`

#### Maximum Resolution {#maximum-resolution}

<!-- **Setting**: `maxRes` -->

Maximum resolution for downloaded media files.

**Options**: 240p, 360p, 480p, 720p, 1080p

**Default**: 720p

#### Include Printed Media {#include-printed-media}

<!-- **Setting**: `includePrinted` -->

Include media from the printed publications in media downloads.

**Default**: `true`

#### Exclude Footnotes {#exclude-footnotes}

<!-- **Setting**: `excludeFootnotes` -->

Exclude footnote images from media downloads when possible.

**Default**: `false`

#### Exclude Additional Watchtower Study Videos {#exclude-additional-watchtower-study-videos}

<!-- **Setting**: `excludeWtParagraphVideos` -->

Exclude additional videos that are referenced in Watchtower Study paragraphs.

**Default**: `false`

#### Exclude Congregation Bible Study Videos {#exclude-cbs-pubs}

<!-- **Setting**: `excludeCbsPubs` -->

Choose publications whose referenced videos should not be shown during the Congregation Bible Study. Search by publication title or symbol.

**Default**: Walk Courageously With God (`wcg`)

#### Exclude media from the Teaching brochure {#exclude-theocratic-ministry-school}

<!-- **Setting**: `excludeTh` -->

Exclude media from the Teaching (th) brochure from media downloads.

**Default**: `true`

### Subtitles {#subtitles}

#### Enable Subtitles {#enable-subtitles}

<!-- **Setting**: `enableSubtitles` -->

Enable subtitle support for media playback.

**Default**: `false`

#### Subtitle Language {#subtitle-language}

<!-- **Setting**: `langSubtitles` -->

Language for subtitles (can be different from media language).

**Options**: All available languages from the official website of Jehovah's Witnesses

**Default**: None

### Cache Management {#cache-management}

#### Cache Songbook Video Files {#enable-extra-cache}

<!-- **Setting**: `enableExtraCache` -->

Cache all songbook videos ahead of time for better performance. Note that this increases the size of the media cache.

**Default**: `false`

#### Cache Folder {#cache-folder}

<!-- **Setting**: `cacheFolder` -->

Custom location for storing cached media files.

**Default**: System default location

#### Enable Cache Auto-Clear {#enable-cache-auto-clear}

<!-- **Setting**: `enableCacheAutoClear` -->

Automatically clear old cached files to save disk space.

**Default**: `true`

### Pinyin Song Titles {#pinyin-song-titles}

#### Prefer Pinyin Songs {#enable-pinyin-songs}

<!-- **Setting**: `enablePinyinSongs` -->

When a pinyin version of a meeting song is found in the pinyin song folder, use it instead of the standard song.

**Default**: `false`

#### Pinyin Song Folder {#pinyin-song-folder}

<!-- **Setting**: `pinyinSongFolder` -->

Folder containing pinyin video songs (e.g. `sjjm_s-Pi_CHS_066_r720P.mp4`). When a pinyin file matching the meeting song number is found, it will be played instead of the standard song.

**Default**: Empty

### Media Export {#settings-guide-media-export}

#### Enable Media Auto-Export {#enable-media-auto-export}

<!-- **Setting**: `enableMediaAutoExport` -->

Automatically export media files to a specified folder.

**Default**: `false`

#### Media Export Folder {#media-export-folder}

<!-- **Setting**: `mediaAutoExportFolder` -->

Folder path where media files will be automatically exported.

**Default**: Empty

#### Convert Files to MP4 {#convert-files-to-mp4}

**Setting**: `convertFilesToMp4`

Convert exported media files to MP4 format for better compatibility.

**Default**: `false`

### Shared Folder (Dropbox, OneDrive, iCloud Drive, Google Drive) {#settings-guide-folder-monitoring}

These settings are in the **Integrations** category.

M³ can add media to your meetings from a folder kept in sync by a cloud storage app, such as Dropbox, OneDrive, iCloud Drive or Google Drive. This is useful when others prepare media for their parts and share it with you, or when M³ is used on more than one computer. A folder on this computer or on your network works too.

M³ creates a folder inside the shared folder for each upcoming meeting, named with the meeting's date written as year-month-day, then its weekday (for example, `2026-03-25 Wednesday`). Put photos, videos, audio files or JW Library playlists in a meeting's folder, and they're added to that meeting's media list automatically. To add files for another day, create a folder for it, named the same way. Anything else in the shared folder is ignored.

::: tip Tip

Create a new folder used only for this, such as "Meeting media", and set it to always stay on this computer in your cloud storage app (often called "available offline"), so the files are ready before the meeting starts.

:::

#### Add Media From a Shared Folder {#enable-folder-watcher}

<!-- **Setting**: `enableFolderWatcher` -->

Add the files put in the shared folder to the right meeting automatically.

**Default**: `false`

#### Shared Folder {#folder-to-watch}

<!-- **Setting**: `folderToWatch` -->

The folder to add media from. The setup wizard offers to set it up for you.

**Default**: Empty

#### Delete Past Meeting Folders {#delete-past-watched-folders}

<!-- **Setting**: `deletePastWatchedFolders` -->

When a week is over, delete that week's dated folders, along with the files in them, to keep the shared folder tidy. Since the folder is shared, they're also deleted for everyone else who uses it. Turn this off to keep them.

**Default**: `true`

## Meeting Timer {#meeting-timer}

### Enable Meeting Timer {#enable-meeting-timer}

<!-- **Setting**: `enableTimerDisplay` -->

Enable a separate timer window for timing meeting parts. This is a beta feature and should only be enabled if approved locally.

**Default**: `false`

### Timer Window Behavior {#timer-window-behavior}

<!-- **Settings**: `timerAutoOpen`, `timerMode`, `timerHourFormat`, `timerShowOnActionIsland` -->

Configure whether the timer window opens automatically, whether participant timers count up or down by default, whether the clock uses 12-hour or 24-hour time, and whether the current timer value is shown on the action island timer button.

### Clock {#timer-clock}

<!-- **Settings**: `timerClockShowAmPm`, `timerClockShowSeconds`, `timerClockSmallSeconds` -->

Choose how the clock shows the time of day, in the timer window and on the remote view:

- **Show AM/PM on the clock**: shows AM or PM with the time. Turn it off for a shorter clock that shows the time alone. It's only offered when the clock uses 12-hour time.
- **Show seconds on the clock**: shows the seconds of the time of day, or the second hand on the analog clock. The part timer and the countdowns always show their seconds.

Both are on by default.

While the seconds are shown, **Show smaller seconds** makes them smaller and dimmer, raised beside the minutes, so the hours and minutes stand out. It's off by default, and it doesn't change the analog clock.

### Quick Access to the Timer {#timer-quick-access}

<!-- **Settings**: `timerIslandHoverControls`, `timerDockedPanel` -->

Choose how the timer is reached from the main window:

- **Quick controls when hovering the timer button**: hovering the timer button on the action island shows the part being timed, with Start, Pause, Stop and Next part buttons, without opening the full timer popup. On by default.
- **Show a timer panel in the main window**: keeps the whole list of meeting parts and the timer controls in a panel docked on the right side of the main window, always in view. The full popup remains available from the action island for the window and display settings.

### Time Counsel Separately {#timer-separate-counsel}

<!-- **Setting**: `timerSeparateCounsel` -->

Time the minute of counsel after the Bible reading and each Apply Yourself to the Field Ministry part as a part of its own. It's listed under the part it follows, and **Next part** goes from the student's part to the counsel, then on to the next part. This way, the chairman can see how much of the minute is left, while the student's own time is still recorded for the timing report, where the counsel gets a line of its own.

The counsel always takes one minute. The meeting's schedule, the planned start times and the ahead/behind indicator stay the same as with this setting off.

**Default**: `false`

### Timer Remote {#timer-remote}

The timer remote is now the [remote view](#remote-view), with a section of its own in Settings: besides the timer, it can show the countdown to the meeting and Zoom's raised hands. Profiles that had the timer remote on have the remote view on, showing the timer, on the same port. The tablet pairs once with a code (see [Pairing Devices](#remote-view-pairing)).

### Timer Display Formats {#timer-display-formats}

<!-- **Settings**: `timerTimeOfDayDisplay`, `timerCountdownDisplay`, `timerCountdownWarningIndicator` -->

Choose analog or digital display formats for the time of day and countdown timers. The countdown warning indicator can shift the analog countdown ring toward a warning color during the final minute.

The **Analog clock with time arc** countdown format shows the time left for a part as a wedge on an analog clock face, from the minute hand to the planned end, so one glance shows both the time of day and what's left. Overtime shows as a second wedge in the overtime color. It also applies to the pre-meeting countdown and works in count-up mode.

### Meeting Countdown and Schedule Status {#meeting-countdown-and-schedule-status}

<!-- **Settings**: `timerEnableMeetingCountdown`, `timerMeetingCountdownMinutes`, `timerEnableMeetingAheadBehind` -->

Show a countdown before scheduled meetings and optionally display whether the meeting is ahead of or behind schedule. The meeting countdown appears only on the timer display, not on the main media display.

### Shorten a Study That Starts Late {#timer-shorten-late-studies}

<!-- **Setting**: `timerShortenLateStudies` -->

In countdown mode, count the Congregation Bible Study and the Watchtower Study down to the time they were scheduled to end, so a study that starts late is shortened and the meeting can still end on time. A study that starts 5 minutes late gets 25 minutes instead of 30, for example. A study that starts on time or early keeps its full time: it's never longer than planned. Other parts always get their full time.

Without this setting, a study gets its full time however late it starts, unless you change its end time in the timer popup. An end time you change there is always used, with this setting on or off.

**Default**: `false`

### Timer Appearance and Overtime {#timer-appearance-and-overtime}

<!-- **Settings**: `timerBackgroundColor`, `timerTextColor`, `timerTextSize`, `timerOvertimeIndicator`, `timerOvertimeBackgroundColor`, `timerOvertimeTextColor`, `timerOvertimeAnimation`, `timerOvertimeShowAmountOnly` -->

Customize the timer text size and colors, and configure overtime indicators such as alternate colors, blinking, and showing only the elapsed overtime amount in count-up mode.

For the biggest digits, set **Timer size** to **Fill the window**. The time of day, the part timer and the countdown then get as big as the timer window allows, whatever its size.

## Remote View {#remote-view}

### Remote View {#remote-view-enable}

<!-- **Settings**: `remoteViewEnable`, `remoteViewShowTimer`, `remoteViewShowCountdown`, `remoteViewCountdownMinutes`, `remoteViewShowHands`, `remoteViewHandsAsList`, `remoteViewKeepAwake` -->

When turned on, M³ serves a read-only screen on your local network for a tablet or phone at the lectern, so the speaker sees the time without it being on the congregation's screen or in a Zoom share. All the controls stay in M³, and only [paired devices](#remote-view-pairing) can see it.

What it shows has a setting of its own for each part:

- **Show the meeting timer**: the part being timed, the time left and the overtime, during the meeting. It's only offered when the meeting timer is on.
- **Show the countdown to the meeting**: before the meeting, a countdown to its start time, from the meeting schedule. **Start the countdown this many minutes before** sets when it appears.
- **Show raised hands from Zoom**: the Zoom participants whose hand is raised, in the order they raised them (Windows). It's greyed out until the Zoom Meeting Manager's [raised-hand helper](#zoom-meeting-manager-hand-alert) is on, with a link to the setting to turn on first.
- **Always show raised hands as a list**: show those raised hands as the numbered list beside the timer even without **Focus layout** or a picture or video, instead of the large yellow hand and names line. Off by default. It's only offered when **Show raised hands from Zoom** is on and **Focus layout**, which always lists them, is off.
- **Show the media window** (beta): the pictures and videos the media window shows (see [Media Window](#remote-view-media)).

When there's nothing else to show, the screen shows the time of day. With **Keep the screen on** (on by default), the page keeps the device's screen awake while it's open, so a tablet at the lectern doesn't lock or dim mid-part. It's set here, in M³, not on the device. Where the browser doesn't allow that on the page's plain-HTTP address, it plays a silent video to hold the screen on instead.

**Default**: `false`; when on, the timer, the countdown (from 10 minutes before) and the raised hands are shown.

### Media Window (Beta) {#remote-view-media}

<!-- **Settings**: `remoteViewShowMedia` -->

Shows the picture or video the media window shows, so the speaker sees what the congregation sees, with the time left in a video. For a song, it shows its title and the time left. The timer moves to a card beside it, with the raised hands under it, and on a phone held upright, everything is stacked. When nothing else is shown, the media takes the whole screen.

The device plays the file itself, muted, so this computer does no extra work: a picture follows M³ as it's zoomed and moved, and a video starts once it really plays in the media window, then follows M³'s position and speed. The device keeps to M³'s clock, measuring the network's delay, so a video isn't behind by the time it takes to get there; a small difference is made up by playing a little faster or slower, and one of more than half a second by a jump. M³ only tells the device when something changes (play, pause, stop, speed, a jump to another point) and checks the video's position every 5 seconds. A website being shown isn't. Each file is only reachable by paired devices, at an address made for it that stops working once it's no longer shown. A device that can't play a video's format shows its title and time left instead.

**Default**: `false`.

### Focus Layout {#remote-view-focus-layout}

<!-- **Settings**: `remoteViewFocusLayout` -->

Shows the time in a large progress ring instead of the plain time: teal while there's time to spare, yellow in the last minute, then red with the amount of overtime (`+02:18`). The raised hands are listed beside it, in the order they were raised, with the first four by name and a count of the rest, and each new hand flashes a "Hand raised" banner for a few seconds.

**Default**: `true`

### Pairing Devices {#remote-view-pairing}

<!-- **Settings**: `remoteViewPairBeforeMeeting`, `remoteViewPair` -->

A tablet or phone has to be paired once before it can see the remote view; until then it only sees a screen asking for a code. The remote view button on the action island (or **Pair a device** here) opens the remote view's popup, with a QR code, the address to open, and a 6-digit code:

- Scan the QR code with the device's camera, and it's paired right away.
- Or open the address in the device's browser and type the code. The code changes every minute, and the previous one keeps working for another minute.

Codes only work while that popup is open in M³. After 5 wrong codes in a minute, a device has to wait a minute, and M³ warns you if someone keeps trying. A paired device is remembered on this computer, and connects by itself next time. The same popup lists the paired devices, which are connected now, and lets you rename them or forget one, which disconnects it at once. A device that hasn't connected for 90 days is forgotten.

With **Show the pairing screen before each meeting** on, M³ opens this popup by itself on meeting days, after the Zoom steps and the song check, unless a paired device has already connected that day.

On an iPad or iPhone, a remote view added to the Home Screen keeps its own data apart from Safari: pair it from there, by typing the code.

**Default**: `true` (show before each meeting)

### Port and Network {#remote-view-port}

<!-- **Settings**: `remoteViewPort` -->

The network port the remote view is served on. Change it only if another program already uses it. The addresses to open on the device are listed under this setting, with a copy button, the one this computer is on the network with first (not that of a virtual adapter, such as WSL's, a virtual machine's or a VPN's).

If the page opens on this computer but not on the tablet, Windows Firewall is probably blocking it. Windows asks once whether M³ may accept connections, and if that question was dismissed, or M³ was only allowed on private networks while the computer's network is public, it keeps blocking without asking again. On Windows, M³ warns about it under the addresses, and **Allow in Windows Firewall** lets the page through after Windows asks for an administrator's permission. The Microsoft Store version allows it when it's installed.

**Default**: `8787`

## Integrations {#integrations}

This category also holds the [shared folder](#settings-guide-folder-monitoring) settings, for adding media from Dropbox, OneDrive, iCloud Drive or Google Drive.

### Zoom Integration {#settings-guide-zoom-integration}

#### Enable Zoom {#enable-zoom}

<!-- **Setting**: `zoomEnable` -->

Enable Zoom meeting integration features.

**Default**: `false`

#### Screen Share Shortcut {#screen-share-shortcut}

<!-- **Setting**: `zoomScreenShareShortcut` -->

Keyboard shortcut to trigger Zoom screen sharing.

**Default**: None

#### Auto-Focus Media Window {#zoom-auto-focus-media-window}

<!-- **Setting**: `zoomAutoFocusMediaWindow` -->

Automatically focus the media window after Zoom screen sharing starts. This is usually not required, but can help on some systems if the media window regularly loses focus after screen sharing starts.

**Default**: `false`

### Zoom Meeting Manager {#zoom-meeting-manager}

The Zoom Meeting Manager (beta, Windows only) operates the Zoom desktop app for you around each meeting. Its setup assistant, offered when you turn it on, walks you through each automation.

#### While M³ Operates Zoom {#zoom-meeting-manager-overlay}

<!-- **Setting**: `zoomCancelAutomationShortcut` -->

Zoom offers no proper automation interface, so M³ drives the Zoom app through its accessibility interface, which works without moving the mouse, even while Zoom hides its toolbar. Zoom still brings its window forward for a moment when M³ presses its buttons, and the mouse only moves as a last resort, should Zoom ignore every other way. Whenever M³ operates Zoom, it covers its own window with a "M³ is operating Zoom" notice naming what is going on, with a **Cancel this automation** button. The same notice shows during the setup assistant's checks and the self-test. A global keyboard shortcut (default `Ctrl+Alt+Escape`), active only while an automation runs, cancels it from anywhere, even while Zoom has the focus. Cancelling stops M³ at once; Zoom may then be left part-way, so check it.

**Default**: `Ctrl+Alt+Escape`

#### Raised-Hand Helper {#zoom-meeting-manager-hand-alert}

<!-- **Settings**: `zoomMeetingManagerHandAlert` -->

During a meeting, M³ watches Zoom's participants list for raised hands, every second. While you share in Zoom, Zoom hides its meeting window and the list with it: M³ then opens the list in a window of its own from Zoom's share toolbar, to keep reading it. When someone raises their hand, a notification in M³ lets you **unmute** that participant with one click, and, once they are done speaking, **mute them again and lower their hand** with another. The Zoom button on the action island lists the raised hands with the same buttons. Every action goes to that participant's own row in Zoom, by their exact name; if two participants share a name, M³ touches neither.

If the [meeting timer](#meeting-timer) is enabled, a large hand with the participant's name also appears on the timer display for the chairman, and a **Hand alert** button in the timer and Zoom popups shows it by hand. This part needs the timer display; the notifications and buttons work without it.

Zoom marks raised hands in its own language, so M³ first needs to learn how: with your meeting open in Zoom, click **Open setup assistant**, then **Raise and lower my hand** at its raised hands step. M³ raises your own hand, reads how Zoom marks it in the participants list and which menu entry lowers it, then lowers it again.

**Default**: `false`

#### Window Layout {#zoom-meeting-manager-window-layout}

<!-- **Setting**: `zoomMeetingManagerWindowLayout` -->

M³ can put Zoom's meeting window, and its own main window, where you want them on your screens. The setup assistant asks where in two steps, which the **Choose the layout** button here opens again at any time:

1. On a map of your screens as they are arranged, pick the screen for Zoom's meeting. The screen the media window fills is never offered. If Zoom's screen isn't the one M³ is on, choose whether Zoom has it to itself or shares it with M³ (M³ then moves there too).
2. On a drawing of that screen at its real shape, drag the divider to share it between M³ and Zoom. It clicks onto the usual proportions (a half, a third, a quarter and so on); hold `Alt` to drag it freely. The divider never leaves a window smaller than it can be: Zoom needs more room while its participants list is open. On a portrait screen, the two windows go one above the other.

As soon as the meeting opens, M³ opens Zoom's participants list if you asked it to, then puts both windows in place. From then on, it keeps Zoom where it belongs: when Zoom moves or resizes its window by itself, after screen sharing or as its participants list opens or closes, M³ puts it back. If you move or resize Zoom yourself, M³ leaves it where you put it until the next meeting. Each time M³ moves Zoom by itself, a notification says so, with two buttons should that get in the way: **Leave Zoom alone** stops it until M³ restarts, and **Turn off** turns the window layout off until you turn it back on here. When screens are connected or removed, M³ arranges the windows again; if Zoom's screen is no longer there, Zoom shares M³'s screen and M³ tells you so.

While Zoom shares the media window, it hides its own meeting window, participants list included. With **Show the participants list while sharing** on, M³ then opens Zoom's participants list in a window of its own, in Zoom's place, so you still see who raises a hand to comment. If you close it, it stays closed until the next share; Zoom closes it by itself when sharing stops, and its meeting window comes back in place.

With Zoom's **Meeting window view** set to **Dual window** (**Use dual monitors** in older versions of Zoom), Zoom opens a second window (showing the shared screen or the speaker). M³ puts it full screen on the media window's screen, behind the media window: hide the media window to show it, for example to see the participants.

When **Snap them with Windows** is on, M³ snaps the two windows side by side with Windows' own snapping, as if you had dragged them to the edges of the screen, so dragging the border between them resizes both. To do so, M³ brings each window forward for a moment.

The **Arrange windows** button in the Zoom popup puts everything back in place at any time. The window layout is kept per computer, since it depends on its screens.

**Default**: off

### OBS Studio Integration {#settings-guide-obs-integration}

#### Enable OBS {#enable-obs}

<!-- **Setting**: `obsEnable` -->

Enable OBS Studio integration for automatic scene switching.

**Default**: `false`

::: warning Important Note

**Audio Configuration Required**: The OBS Studio integration only handles screen sharing. Audio from M³ media is **not automatically transmitted** to Zoom participants when using OBS Studio. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Note**: The Zoom integration uses Zoom's native screen sharing which handles audio more seamlessly than OBS Studio integration.

:::

#### OBS Port {#obs-port}

<!-- **Setting**: `obsPort` -->

The port number for connecting to OBS Studio WebSocket.

**Default**: None

#### OBS Password {#obs-password}

<!-- **Setting**: `obsPassword` -->

The password for OBS Studio WebSocket connection.

**Default**: None

#### OBS Scenes {#obs-scenes}

Configure which OBS scenes to use for different purposes:

- **Camera Scene**: Scene showing the camera/lectern
- **Media Scene**: Scene for displaying media
- **Image Scene**: Scene for displaying images (for example, a PIP scene showing both media and the speaker)

#### OBS Advanced Options {#obs-advanced-options}

- **Do Not Automatically Share Images**: Delay sharing images to OBS until manually triggered
- **Quick Toggle**: Enable quick on/off toggle for OBS integration
- **Switch Scene After Media**: Automatically return to previous scene after media
- **Remember Previous Scene**: Remember and restore the previous scene
- **Hide Icons**: Hide OBS-related icons in the interface
- **Recording Controls**: Show controls that start and stop OBS recording from M³

::: warning Important Note

**Audio Configuration Required**: OBS Studio integration only handles video/scene switching. Audio from M³ media is **not automatically transmitted** to Zoom or OBS. The video stream works like a virtual camera without sound, just like a webcam. You must configure Zoom's Original Audio settings or use "Share Computer Sound" to ensure meeting participants can hear the media. See the [User Guide](/user-guide#audio-configuration) for detailed audio setup instructions.

**Alternative**: Consider using the Zoom integration instead, as it uses Zoom's native screen sharing which handles audio more seamlessly.

:::

### Custom Events {#custom-events}

#### Enable Custom Events {#enable-custom-events}

<!-- **Setting**: `enableCustomEvents` -->

Enable custom shortcuts that will be triggered when a specific event is detected (e.g., media is played, paused, or stopped).

**Default**: `false`

#### Custom Event Shortcuts {#custom-event-shortcuts}

##### Play Media Shortcut {#custom-event-media-play-shortcut}

<!-- **Setting**: `customEventMediaPlayShortcut` -->

Shortcut that is triggered when media is played.

**Default**: None

##### Pause Media Shortcut {#custom-event-media-pause-shortcut}

<!-- **Setting**: `customEventMediaPauseShortcut` -->

Shortcut that is triggered when media is paused.

**Default**: None

##### Stop Media Shortcut {#custom-event-media-stop-shortcut}

<!-- **Setting**: `customEventMediaStopShortcut` -->

Shortcut that is triggered when media is stopped.

**Default**: None

##### Last Song Shortcut {#custom-event-last-song-shortcut}

<!-- **Setting**: `customEventLastSongShortcut` -->

Shortcut that is triggered when the last song is played during a meeting.

**Default**: None

### Meeting Recordings {#meeting-recordings}

#### Enable External Recording App Integration {#enable-external-recording-app-integration}

<!-- **Setting**: `recordingEnable` -->

Let M³ control a separate recording application with keyboard shortcuts. This does not record inside M³; it sends the configured shortcuts when you press **Start Recording** or **Stop Recording** in the meeting recordings popup.

This option is hidden when OBS recording controls are enabled. If you use OBS Studio, use the OBS recording controls in the OBS integration instead.

**Default**: `false`

#### Recording Shortcuts and Folder {#recording-shortcuts-and-folder}

<!-- **Settings**: `recordingStartShortcut`, `recordingStopShortcut`, `recordingFolder` -->

Configure the keyboard shortcut that starts recording, the optional shortcut that stops recording, and the folder where the external app saves recordings. If no stop shortcut is provided, M³ reuses the start shortcut. When a folder is configured, M³ shows a button to open it.

## Interface & Shortcuts {#interface-shortcuts}

### Keyboard Shortcuts {#settings-guide-keyboard-shortcuts}

#### Enable Keyboard Shortcuts {#enable-keyboard-shortcuts}

<!-- **Setting**: `enableKeyboardShortcuts` -->

Enable customizable keyboard shortcuts for media control.

**Default**: `false`

#### Media Control Shortcuts {#media-control-shortcuts}

Configure shortcuts for media playback:

- **Media Window**: Open/close media window
- **Previous Media**: Go to previous media item
- **Next Media**: Go to next media item
- **Pause/Resume**: Pause or resume media playback
- **Stop Media**: Stop media playback
- **Music Toggle**: Toggle background music

### Add More Media Button {#add-more-media-button}

#### Sections with an Add Media Button {#add-media-button-sections}

<!-- **Setting**: `addMediaButtonSections` -->

Choose which meeting sections show their own button for adding your own media, in addition to the "Add media" button in the top toolbar, which always works for every section.

**Default**: Public Talk, Living as Christians, Circuit Overseer's Visit, and Custom sections

#### Compact Add Media Button {#compact-add-media-button}

<!-- **Setting**: `compactAddMediaButton` -->

Only show an icon for the "Add more media"/"Add a song" button in section headers. When disabled, the button also shows text alongside the icon when there's enough room.

**Default**: `true`

### Media Drag Handle {#media-drag-handle}

#### Show Drag Handle {#show-media-drag-handle}

<!-- **Setting**: `showMediaDragHandle` -->

Show a small handle on each media item for dragging it to reorder. Media items can always be reordered by dragging anywhere on them; this only affects whether the handle icon itself is shown.

**Default**: `true`

### Media Notes {#media-notes}

#### Notes on Media Items {#enable-media-item-notes}

<!-- **Setting**: `enableMediaItemNotes` -->

Add a short note to any media item, with **Add a note** in its menu: for example, the word or phrase the speaker will use as the cue to show a picture or a video during the public talk. The note shows under the item's name, in M³ only. It's never shown on the media display or the remote view, never used for the names of exported files, and never included in error reports. The item's own name stays the same. Turning this setting off hides the notes without deleting them.

**Default**: `false`

### Zoomed-In Images {#image-zoom-pan}

Once an image is zoomed in, dragging its thumbnail moves the image around. These settings help move it exactly sideways or up and down, which is easy to miss by dragging, especially when it's zoomed in a lot. See [Zoom and Pan](/user-guide#zoom-pan).

#### Show Arrows on Zoomed-In Images {#show-image-pan-buttons}

<!-- **Setting**: `showImagePanButtons` -->

Show arrow buttons at the top right of a zoomed-in image's thumbnail, while you point at it, to move around in the image in a straight line: up, down, left or right. Click an arrow to move a little, or hold it down to keep moving. Dragging the thumbnail still works too. The arrows also show over a zoomed-in image in the [Prepare view](/user-guide#prepare-media).

**Default**: `false`

#### Hold Shift to Move Zoomed-In Images in a Straight Line {#enable-image-pan-axis-lock}

<!-- **Setting**: `enableImagePanAxisLock` -->

While you drag the thumbnail of a zoomed-in image, hold Shift to move the image only sideways or only up and down, whichever way you're dragging it the most since you started dragging. Let go of Shift to move it freely again. Shift + click still selects a range of media items, and Shift + mouse wheel still zooms. This works the same way when you drag an image in the [Prepare view](/user-guide#prepare-media).

**Default**: `false`

### Undo {#undo}

#### Undo Changes to the Media List {#enable-media-list-undo}

<!-- **Setting**: `enableMediaListUndo` -->

After you hide, delete or move media items, M³ shows a notification with an **Undo** button for a few seconds. Moving includes dragging items into a new order or to another section, **Move to section**, **Move up**/**Move down**, and **Reset order**.

You can also press Ctrl+Z (Cmd+Z on a Mac) in the media list to undo your recent changes one at a time, up to the last 20. Changes can be undone until you go to another day or switch profiles. In a text field, Ctrl+Z still undoes your typing, as usual. If you assigned Ctrl+Z to one of M³'s [keyboard shortcuts](#settings-guide-keyboard-shortcuts), that shortcut comes first: use the **Undo** button instead.

If the media list changed in the meantime, for example because a meeting's media was updated and an item it would bring back is gone, M³ says that the change can't be undone anymore and leaves the list as it is.

**Default**: `false`

### Before/After Meeting Quick Actions {#before-after-meeting-quick-actions}

#### Show Meeting Quick Actions {#enable-meeting-quick-actions}

<!-- **Setting**: `enableMeetingQuickActions` -->

Show a before-meeting panel and an after-meeting panel with useful controls (background music, recording) and a customizable checklist for each.

**Default**: `true`

The checklist categories and tasks for both the before-meeting and after-meeting panels are managed from this same settings section: add, rename, reorder, or delete categories and tasks as needed for your congregation.

## Advanced {#advanced-settings}

### Profile Settings Transfer {#profile-settings-transfer}

Export the current profile's settings to a JSON file or import a previously exported profile settings file. Importing replaces the current profile's settings.

### Correct Time {#correct-time}

<!-- **Setting**: `correctClock` -->

If this computer's clock is 30 seconds to 15 minutes slow or fast, M³ goes by the correct time instead, which it checks online, and tells you so. The countdown to the meeting, the meeting timer, the background music, the Zoom automations and the remote view all follow it. There is nothing to do, and M³ never changes the computer's own clock.

If the clock is further off, its date, time or time zone isn't set right: M³ then tells you so, and goes by the computer's clock. Without an internet connection, M³ goes by the computer's clock too.

This setting is shared by every profile, so it is marked **All profiles**. In M³'s settings, it is in the **Global preferences** card.

**Default**: `true`

### Danger Zone {#danger-zone}

::: warning Warning

These settings should only be changed if you understand their implications.

:::

The graphics acceleration setting below is shared by every profile, so it is marked **All profiles**. In M³'s settings, it is in the **Global preferences** card.

#### Base URL {#base-url}

<!-- **Setting**: `baseUrl` -->

Base domain used to download publications and media.

**Default**: `jw.org`

#### Graphics Acceleration {#disable-hardware-acceleration}

<!-- **Setting**: `graphicsMode` -->

Choose how M³ uses the GPU on this computer. This is a machine-wide setting, not a per-profile one, and changing it requires a restart. It is safe to change: pick the mode that works best on this computer.

**Options**:

- **Full acceleration**: everything is drawn and decoded by the GPU. Best performance; use this unless you see graphical problems.
- **Software UI, hardware video**: the interface is drawn on the CPU while video decoding and presentation stay on the GPU. Keeps video smooth, but scrolling and moving windows can be slower. This is the recommended workaround for graphical glitches, flickering or black screens.
- **All software**: no GPU use at all. The slowest option for video; use it only if the other modes still show problems.

**Default**: Full acceleration

#### Suppress Hardware Acceleration Reminder {#suppress-hardware-acceleration-reminder}

<!-- **Setting**: `suppressHardwareAccelerationReminder` -->

Hide the reminder that a software graphics mode is active. The reminder points back to the graphics setting, where acceleration can be turned back on.

**Default**: `false`

#### Disable Media Fetching {#disable-media-fetching}

<!-- **Setting**: `disableMediaFetching` -->

Completely disable automatic media downloads. Use this only for profiles that will be used for special events or other custom setups.

**Default**: `false`

## Tips for Optimal Configuration {#configuration-tips}

### For New Users {#new-users}

1. Start with the setup wizard to configure basic settings
2. Turn on "Enable media playback" to access presentation features
3. Configure your meeting schedule accurately
4. Set up OBS integration if you use hybrid meetings

### For Advanced Users {#advanced-users}

1. Use a shared folder to add media from cloud storage, such as Dropbox or OneDrive
2. Enable media auto-export for backup purposes
3. Configure keyboard shortcuts for efficient operation
4. Configure Zoom integration for automatic screen sharing

### Performance Optimization {#performance-optimization}

1. Cache songbook video files for better performance
2. Use appropriate maximum resolution for your needs
3. Configure cache auto-clear to manage disk space
4. Consider metered connection setting if on limited bandwidth

### Troubleshooting {#settings-guide-troubleshooting}

- If media isn't downloading, check your meeting schedule settings
- If OBS integration isn't working, verify port and password settings
- If performance is slow, try enabling extra cache or reducing resolution
- If you're having language issues, check both interface and media language settings
- If Zoom participants can't hear media audio, configure Zoom's Original Audio settings or use "Share Computer Sound"
- **Tip**: Consider using Zoom integration instead of OBS Studio for simpler audio handling
