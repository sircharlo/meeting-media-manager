<!-- markdownlint-disable no-duplicate-heading -->

# What's New

For the full list of changes between versions, see our CHANGELOG.md file on GitHub.

## UPCOMING VERSION

### ✨ New Features

- ✨ **Zoom Meeting Manager**: Open the meeting, share media, switch the microphone and camera, mute everyone and act on raised hands in Zoom on macOS too, in whichever language Zoom is, with the setup assistant's help. Window layout stays on Windows only. _(beta)_
- ✨ **Meeting Timer**: Take the midweek meeting's parts from the week's workbook, with their titles, their number and their lengths, instead of asking how many parts each section has. Lengths and numbers of parts changed by hand are kept.
- ✨ **Media List**: Group the midweek meeting's media under the title and length of the workbook part it goes with. Each part, the Congregation Bible Study included, has its section's color, and media that several parts use is listed under each of them.
- ✨ **Media List**: Group the Watchtower Study's pictures under the paragraphs they go with, like the midweek meeting's parts. Pictures that go with no paragraph, such as those of a box, are under **Boxes and other media**.
- ✨ **Media List**: Give the Watchtower Study the color of the week's article, as in the magazine.
- ✨ **Parts From Zoom**: Show a part presented from Zoom on the TV with one button beside its title in the media list, **Show Zoom on TV**, then bring the media display back with the same button. It replaces the **Hide media display** and **Show media display** steps. Once Zoom is set up in M³, every part has the button, even without media, and the public talk and the Watchtower Study have it beside their section's title.
- ✨ **Parts From Zoom**: While the TV shows Zoom, show an orange bar at the bottom of the window with the part, how long it has been on, and a button to bring the media display back.

## v26.12.5

### ✨ New Features

- ✨ **OBS Studio and Zoom**: A new setting, **Share images via OBS Studio and videos via Zoom**, lets both integrations work together when both are set up: images are shown in Zoom through OBS Studio's image or media scene, while videos and other media are shared directly in Zoom and OBS Studio stays on its camera scene. It's off by default, under OBS Studio in Settings.
- ✨ **Remote View**: A new setting, **Always show raised hands as a list**, keeps the Zoom participants whose hand is raised in the numbered list beside the timer at all times, instead of the large yellow hand and names line, even without Focus layout or a picture or video. It's off by default, under Remote View in Settings.
- ✨ **Local Language Variant**: Use the regional version of a video when the official website has one, such as Canadian French for a French congregation in Canada. M³ uses it when it's as long as the usual version, since it's then the same film with its own soundtrack. If the length differs, it's a different film: M³ keeps the usual version and marks the video in the media list. That button opens a side-by-side comparison of both versions, with pictures taken from both at the same moments, to choose the one to use. The new **Local language variant** setting, under the media language, picks the variant from the computer's time zone and regional settings, without looking up its location. It's on for new profiles. Existing profiles keep it off, and M³ suggests it when their region has a variant. The video browser also marks the videos available in the local variant.
- ✨ **Meeting Timer**: A new setting, **Shorten a study that starts late**, counts the Congregation Bible Study and the Watchtower Study down to the time they were scheduled to end, so a study that starts late is shortened and the meeting can still end on time. A study is never given more than its planned time. It's off by default, under Meeting Timer in Settings.
- ✨ **Zoom Part Steps**: Add a **Hide media display** and a **Show media display** step to the media list for each part presented from Zoom. Click the first when the part starts, so the TV shows Zoom, and the second once it's over. When M³ asks before a meeting whether anyone will be on Zoom, answering **Yes** leads to a choice of parts, with quick picks for the usual parts and all student parts, and room for parts of your own. For a midweek part whose section has other parts, M³ asks which media go with it and puts its steps around them. The public talk's steps go after its opening song, around its media. The steps can be dragged anywhere, but a part's **Show media display** step always stays after its **Hide media display** step, and each shows what its click puts on the TV: the part's presenter in Zoom, or the media display. Parts are numbered as in the workbook. Change the parts any day from **Add media** › **Zoom part steps**, or go through the whole setup again for today's meeting from **Add media** › **Set up Zoom for remote participants**.
- ✨ **Debug Packages**: When something goes wrong, send M³'s developers a debug package from the About window: information about your system, M³'s log of its last 5 sessions, its settings and what it was doing. Choose which of these to send, and see exactly what each one holds first. M³ leaves out what could identify you or your congregation, such as names, notes, passwords and the names of your folders and files, and only the developers can see it. The package gets a short code: **Report the problem on GitHub** opens the bug report form with that code, M³'s version and your operating system already filled in. **Report a problem**, also in the About window, suggests sending a package first, once per session.

## v26.12.3

### ✨ New Features

- ✨ **Correct Time**: If the computer's clock is 30 seconds to 15 minutes slow or fast, M³ now goes by the correct time, which it checks online by itself, and tells you so. The countdown to the meeting, the meeting timer, the background music, the Zoom automations and the remote view all follow it. The computer's own clock isn't changed. If it's further off, its date, time or time zone isn't set right: M³ then tells you so and goes by the computer's clock, as before. To always use the computer's clock, turn off **Correct the time when this computer's clock is wrong** in the **Global preferences**.
- ✨ **Languages**: M³ is now available in Japanese, Romanian and Swahili.

## v26.12.1

### ✨ New Features

- ✨ **Media Notes**: A new setting, **Notes on media items**, lets you add a short note to any media item from its menu, such as the word or phrase the speaker will use as the cue to show a picture or a video during the public talk. The note shows under the item's name, in smaller italic text, with the whole note when you point at it, and the media list's search finds it too. It's only for you, in M³: it's never shown on the media display or the remote view, never used for the names of exported files, and never included in error reports, and the item keeps its own name. Notes stay with their items when they're moved, sorted, or fetched again, and turning the setting off only hides them. It's off by default, under Interface & Shortcuts in Settings.
- ✨ **Zoom/Pan**: Two new settings help move a zoomed-in image exactly sideways or up and down, which is easy to miss when dragging its thumbnail, especially once it's zoomed in a lot. **Show arrows on zoomed-in images** brings back the arrows at the top of a zoomed-in image's thumbnail, alongside dragging: click one to move a little, or hold it down to keep moving, with the mouse or a finger. With **Hold Shift to move zoomed-in images in a straight line**, holding Shift while dragging the thumbnail moves the image only the way you're dragging it the most. Shift + click still selects a range of media items, and Shift + mouse wheel still zooms. Both are off by default, under Interface & Shortcuts in Settings.
- ✨ **Undo in the Media List**: A new setting, **Undo changes to the media list**, makes hiding, deleting and moving media items easy to take back, for example after a wrong click during a meeting. After each of these changes, M³ shows an **Undo** button for a few seconds, and Ctrl+Z (Cmd+Z on a Mac) undoes the recent changes one at a time, up to the last 20, until another day or profile is shown. Moving includes a new order, by dragging or with **Move up**/**Move down**, **Move to section** and **Reset order**. In text fields, Ctrl+Z still undoes typing. It's off by default, under Interface & Shortcuts in Settings.
- ✨ **Prepare Media**: A media item can now be made ready in M³'s main window before anyone sees it. **Prepare**, in the menu of each video, audio file and picture, and the duration on a video's or audio file's thumbnail open it in a view of its own, marked as not live with a dashed green frame, where nothing reaches the media display. It replaces the window for setting custom start and end times. A video plays there without sound, with a time bar and buttons (or the ← and → keys) to go back or forward one frame at a time. Its start and end are set by dragging the handles of a green bar (the picture follows them), with **Start here** and **End here**, or by typing exact times, and the view shows how long it plays on screen. A picture can be zoomed into and moved around there, larger than on its thumbnail, which follows, with the pan arrows and Shift-dragging of the new Zoom/Pan settings when they're on. Changes apply right away, and **Undo changes** puts back what the item had when the view opened. **Show on screen** then shows the item, as its play button does.

## v26.12.0

### ✨ New Features

- ✨ **Remote View**: The timer remote is now the remote view, with a section of its own in Settings. Besides the timer, it can show the countdown to the meeting (from the meeting schedule), the names of Zoom participants who raised their hand, and, in beta, the pictures and videos the media window shows (the device plays them itself, muted and in step with M³, with the time left in videos), each with its own switch. It keeps the device's screen on, unless **Keep the screen on** is turned off in M³, and is black, whatever colors the timer window uses. A tablet or phone now has to be paired before it can see anything: scan the QR code M³ shows, or open the address and type the 6-digit code, which changes every minute and only works while M³ shows it. Paired devices are remembered, can be renamed or forgotten, and a new remote view button on the action island shows whether one is connected and opens its popup, with the QR code, the code and the paired devices. On meeting days, M³ opens that popup by itself after the Zoom steps and the song check, until a paired device connects. Profiles that used the timer remote keep it on, on the same port; their tablet pairs once.

## v26.11.6

### ✨ New Features

- ✨ **Zoom on the TV**: Before each meeting, M³ now asks whether any of the day's parts will be presented by someone on Zoom (at the weekend meeting, whether the speaker will be on Zoom). If so, it helps you get the Zoom window ready on the TV, so everyone in the hall can see them when it's time for their part: it hides the media display for a moment so you can check that the Zoom window is on the TV and fills the whole screen, says how to make it full screen if it doesn't, shows the media display again on top of the Zoom window, points out the buttons that hide and show it when it's time to show the Zoom window, then tells you when everything's ready. With the Zoom Meeting Manager turned on, M³ also moves Zoom's second window to the TV and makes it full screen itself. To stop the question, choose **Don't ask me again**, or turn off **Help set up Zoom for remote participants** in Settings, under Congregation Meetings.
- ✨ **Song Check Before the Meeting**: On a meeting day, M³ now checks the day's songs once its media are in, and again whenever they change, until the meeting starts. If a song is in the meeting more than once, if the weekend meeting has no song for the public talk yet, or if, during the circuit overseer's visit, the song after his talk hasn't been added yet, it says so on a screen over the whole window. From there, **Show me** goes to the song, **It's on purpose** and **There's no public talk this week** stop it from asking about that for the day, and **Add the song** opens the song picker for that part of the meeting. The screen stays until you answer it, even if the meeting starts. After **Later**, it asks once more 5 minutes before the meeting if something still isn't fixed. Adding a song that's already in the meeting now asks first, and the warning about songs that appear more than once now also shows for the midweek meeting.
- ✨ **Counsel Timer**: A new setting, **Time counsel separately**, times the minute of counsel after the Bible reading and each Apply Yourself to the Field Ministry part as a part of its own, listed under the part it follows. **Next part** goes from the student's part to the counsel, then on to the next part, so the chairman can see how much of the minute is left, while the student's own time is still recorded for the timing report, where the counsel gets a line of its own. The meeting's schedule, planned start times and ahead/behind indicator stay the same. It's off by default, under Meeting Timer in Settings.

## v26.11.5

### ✨ New Features

- ✨ **Circuit Overseer's Visit and Memorial Week**: During the circuit overseer's visit and the week of the Memorial, a label next to the date at the top of the window says so. Point at it to see what's different on the selected day, such as the midweek meeting moving to Tuesday, the media M³ hides then, or the meeting the Memorial replaces. On the usual midweek day of the visit, or the meeting day the Memorial replaces, the empty page now explains why there's no meeting, with a button that goes to Tuesday or to the Memorial. In the calendar, that week's meeting days take the week's color, and the week is named under its dates.
- ✨ **Linux on ARM**: M³ now also comes for Linux computers with a 64-bit ARM processor (arm64), such as a Raspberry Pi 4 or 5 with its 64-bit system, or a laptop with a Snapdragon processor running Linux: as an AppImage, which updates itself like the x86_64 one, and in the Snap Store. It's new, so please report anything that doesn't work on yours.

## v26.11.4

### ✨ New Features

- ✨ **Move to Another Section**: A media item's menu now has a **Move** submenu with Move up, Move down and the day's other sections, to send the item to another section in one click instead of dragging it there. With several items selected, **Move to section** gathers them all at the end of the section you pick; a section they're all already in isn't offered.

## v26.11.3

### ✨ New Features

- ✨ **Media Your Computer Can't Play**: Some videos play without a picture, or without sound, on some computers: an HEVC video on a graphics card that can't decode it, an old AVI or MPEG-4 video, or a movie with AC-3 or DTS sound. M³ now tells you as soon as it finds one, on the media item and in a notice, and the before-meeting panel reminds you, so you can fix it well before you need it. It also no longer suggests turning off hardware acceleration for such a video, which would only make it worse. Convert makes a copy that plays on any computer, using your graphics card when it can so M³ and your meeting stay smooth. Its progress shows on the media item and in the media sync popup, where you can also cancel it. A file you imported is replaced by its converted copy; a file from your shared folder is left as it is, and M³ plays a converted copy kept on this computer.

## v26.11.2

### ✨ New Features

- ✨ **Settings PIN**: A profile's settings can now be protected with a PIN, so nothing gets changed by accident. Set one under Settings > Advanced. It's also needed to delete the profile. If it's forgotten, someone authorized to change the settings can remove it by following the steps in the user guide.

## v26.11.0

### ✨ New Features

- ✨ **Timer Remote**: The timer page for the tablet at the lectern has an optional focus layout, turned on in Settings. It shows the time in a large progress ring that turns yellow in the last minute, then red with the amount of overtime (+02:18), and lists the Zoom participants whose hand is raised beside it, in the order they raised them: the first four by name, with a count of the rest. Each new hand flashes "Hand raised" for three seconds, and the list updates as hands go up and down. The current display stays the default.
- ✨ **Zoom Meeting Manager (beta, Windows)**: Raised hands can now be reported without any control over the participants. With "Only tell me about raised hands" turned on (under the raised-hand helper in Settings), M³ still notices who raises their hand, in its notification and on the timer display for the chairman, but shows no buttons that unmute a participant or lower their hand: those are left to the A/V operator in Zoom itself. Useful where Zoom doesn't show the participant controls M³ needs, or where the operator would rather keep control.

## v26.10.2

### ✨ New Features

- ✨ **Feature Suggestions**: Now and then, M³ suggests a feature a profile isn't using yet, in a short "Did you know?" window that explains what it does. It shows at most one suggestion each time a profile is opened, never from 15 minutes before a meeting until it ends, and remembers each answer: "Remind me later" moves a suggestion to the back of the line, "No thanks" hides it for good, and "Stop suggesting features" turns them all off for the profile. A "No" in the setup wizard counts too, and the answers can be reset in Settings, under Advanced.
- ✨ **Zoom Meeting Manager (beta, Windows)**: M³ can now arrange its own window and Zoom's meeting window on your screens. Two new steps in the Zoom setup assistant ask where Zoom's meeting should go. On a map of your screens, you pick Zoom's screen (never the one the media window fills) and whether Zoom has it to itself or shares it with M³. Then, on a drawing of that screen at its real shape, you drag a divider to share it between the two windows; it clicks onto the usual proportions. As soon as the meeting opens, M³ opens Zoom's participants list if you asked it to, then puts both windows in place, and from then on it keeps Zoom there: when Zoom moves or resizes its window by itself (after screen sharing, or as its participants list opens or closes), M³ puts it back, while a window you move yourself stays where you put it until the next meeting. Each time M³ moves Zoom by itself, a notification says so and lets you stop it at once, until M³ restarts or for good. While Zoom shares the media window, which hides Zoom's meeting window, M³ opens Zoom's participants list in its place, so you still see who raises a hand to comment. With Zoom's "Meeting window view" set to "Dual window" ("Use dual monitors" in older versions of Zoom), Zoom's second window goes full screen behind the media window, so hiding the media window shows it. M³ can also snap the two windows side by side with Windows' own snapping, so that dragging the border between them resizes both. An "Arrange windows" button in the Zoom popup puts everything back in place at any time, and the layout can be changed later from Settings, under Zoom Meeting Manager. It is kept per computer, since it depends on its screens.

## v26.10.1

### ✨ New Features

- ✨ **Zoom Meeting Manager (beta, Windows)**: A new integration that operates Zoom for you around each meeting. It can launch your congregation's Zoom meeting when background music starts before the meeting. When the music stops just before the meeting starts, it joins computer audio, unmutes the microphone, turns on the host video, and mutes everyone without letting them unmute. When music plays before or after a meeting, it does the reverse: it leaves computer audio, turns off the host video, and lets everyone unmute again (asking them to do so). It can also share the media window in Zoom automatically while media is being shown, making sure the media window is what gets shared and never anything else on your screen. A new Zoom button in the action island shows whether a Zoom meeting window was found and lets you run these steps manually. A setup assistant, offered when you turn the option on (the initial setup wizard now offers it on Windows instead of the keyboard-shortcut screen sharing) and available anytime from the Zoom button or Settings, checks your Zoom, learns the names of its microphone and camera buttons in your language, and tries every step with you. When M³ starts, it also checks that everything it automates in Zoom works, opening the meeting if needed on meeting days in the hour and a quarter before it starts (only looking, without pressing anything, if others are already in the meeting); if something doesn't, it tells you and pauses its Zoom automations until it's restarted or a new check passes, so nothing goes wrong during the meeting. This check is on by default and can be turned off in Settings. As each of these steps succeeds, the matching reminders in the before- and after-meeting checklists of the meeting quick actions are ticked off for you, marked as done automatically in Zoom. Since it can't be used together with the keyboard-shortcut screen sharing, Settings says so under whichever of the two is unavailable, naming the one to turn off. It works whatever language Zoom is in, and needs nothing installed beyond Zoom itself.

- ✨ **Meeting Timer**: Custom parts can now be added on meeting days too, for Governing Body updates, special programs and anything else that isn't on the regular schedule. Each is timed like any other part, and its name and length can be changed from the timer popup or from the parts list.
- ✨ **Meeting Timer**: Quicker access to the timer. Hovering the timer button on the action island now shows the part being timed with Start, Pause, Stop and Next part buttons, without opening the popup (a setting, on by default). A new setting also keeps the whole parts list and the timer controls in a panel docked on the right side of the main window, always in view.
- ✨ **Meeting Timer**: A new "Analog clock with time arc" countdown display shows the time left for a part as a wedge on an analog clock face, from the minute hand to the planned end, so one glance shows both the time of day and what's left. Overtime shows as a red wedge. It also works for the pre-meeting countdown and in count-up mode.
- ✨ **Meeting Timer**: The pre-meeting countdown is now labelled "Meeting starts in", and the timer display shows the name of the part being timed, so "4:59" can no longer be mistaken for the time of day.
- ✨ **Meeting Timer**: Each day's recorded timings can be cleared in one go, after a confirmation, from the timer popup or the docked panel.
- ✨ **Zoom Meeting Manager (beta, Windows)**: A new raised-hand helper. During a meeting, M³ watches Zoom's participants list for raised hands. When someone raises their hand, a notification in M³ lets the operator unmute that participant with one click, and, once they're done speaking, mute them again and lower their hand with another; the Zoom button on the action island lists the raised hands with the same buttons. Every action goes to that participant's own row in Zoom, by their exact name, and M³ touches no one when two participants share a name. If the meeting timer is enabled, a large hand with the participant's name also appears on the timer display for the chairman, and can be switched on by hand from the timer or Zoom popups. M³ learns how Zoom marks raised hands in your language with a single button (it raises and lowers your own hand), offered in the setup assistant as well.
- ✨ **Meeting Timer**: A new, optional timer remote. When turned on, M³ serves a read-only copy of the timer display as a web page on the local network, so a tablet or phone at the lectern can show the speaker the remaining time without it being on the congregation's screen or in a Zoom share. The page follows the timer in real time (parts, pre-meeting countdown, clock, overtime colors, hand alert) and all the controls stay in M³. The addresses to open are shown in the timer popup, with a copy button.
- ✨ **Setup Wizard**: The setup wizard now asks whether you keep files for meetings in a cloud storage app like Dropbox, OneDrive, iCloud Drive or Google Drive. If you do, it helps you choose a shared folder there and shows how it works: M³ creates a folder for each upcoming meeting, named with the meeting's date, and the files put in it are added to that meeting automatically, on every computer that uses the folder.

## v26.9.0

### ✨ New Features

- ✨ **Before/After Meeting Quick Actions**: A new big-button panel assists with the run-up to and immediately after each meeting — a live countdown, one-tap background music start/stop, start/stop recording, and a per-congregation checklist grouped into categories and editable from Settings. The before-meeting panel auto-dismisses once the meeting starts and the checklist is complete (or after a short grace period), and can always be dismissed manually.

## v26.8.0

### ✨ New Features

- ✨ **App-Wide Redesign**: A broad visual and interaction refresh across dialogs, the media list/header, Settings, and the Setup Wizard. The Setup Wizard is now a one-question-per-screen flow with a progress bar. All prompts were replaced with a consistent branded dialog, and PDF page-range selection (for publication and drag-and-drop imports) now uses a thumbnail-grid picker instead of a free-text prompt. Added a new Quick Start Guide tour after the Setup Wizard completes. Also includes refreshed card/header styling with dark-mode-aware shadows and several dark-mode contrast fixes (focused field labels, download-progress percentages).
- ✨ **Settings Page**: Reworked into a two-pane layout, with a new global Preferences section for auto-update/beta-update toggles moved out of the About dialog (which is now purely informational).
- ✨ **Add More Media Button**: Added a setting to choose exactly which meeting sections show the "add more media" shortcut button, along with a setting for a compact (icon-only) mode.
- ✨ **Media List**: Items now show loading skeletons while being added instead of appearing empty, media groups show a hidden-item count in their badge (e.g. "9 items (2 hidden)"), children within a group can be reordered via drag-and-drop, and at very narrow window widths items collapse into compact, tooltip-carrying chips instead of crowding the row.

## v26.7.7

### ✨ New Features

- ✨ **Media Preview Quality**: Media preview now renders video frames via canvas with high-quality downscaling, fixing jagged/blurry previews (especially on text-heavy content like songs). The preview also auto-disables itself if it has to repeatedly correct playback drift on a single video, with a one-click way to turn it back on.

## v26.7.6

### ✨ New Features

- ✨ **CBS Video Exclusion**: Added a setting to exclude Congregation Bible Study videos from specific publications (defaults to the **Walk Courageously With God** book), with a searchable publication picker.
- ✨ **Document Page Numbers**: Publication Media and JWPUB import listings now show each document's page number (or numbers when there are multiple pages) after its title. This can help you to quickly find specific media when you know the page number on which it is found.

## v26.7.4

### ✨ New Features

- ✨ **Missing Media Recovery**: Media items whose local file went missing (e.g. deleted by the cache auto-clear, or removed manually) now show a disabled play button, a "missing" caption naming the file to look for, and a new "Locate file" action to relink the item to a file on disk.
- ✨ **Compatibility Warning**: Added a dismissible banner warning users on soon-to-be-unsupported OS/architecture combos (macOS 12 Monterey and Windows 32-bit) to upgrade before future app updates require newer system support.

## v26.7.0

### ✨ New Features

- ✨ **Linked Audio Playback**: Added support for playing audio from one file together with video from another file. This can be useful for playing video slideshows with accompanying music.
- ✨ **Watched Media Layouts**: Added persistence for watched media items and section order across watched folders. This ensures that the media list is displayed the same way even when the watched folder is synced across devices.

## v26.6.1

### ✨ New Features

- ✨ **Media Preview**: Added a live media preview overlay that can be toggled on or off from the settings or from the display popup.
- ✨ **Search media**: Added a quick search box in the media list that allows you to quickly find media by title. To use it, simply use the standard keyboard shortcut for search (Ctrl+F or Cmd+F).
- ✨ **Filter settings**: Added a filter box to the settings page that allows you to find settings by keyword or category. To use it, simply click on the Search button in the top right corner of the settings page, or use the standard keyboard shortcut for search (Ctrl+F or Cmd+F).
- ✨ **Background Music Overlap Warning**: Added a warning notification when media is started while background music is playing. Users can choose to stop the background music from the notification.

## v26.6.0

### ✨ New Features

- ✨ **Timer**: Added analog display modes and timing report status.
- ✨ **Profiles**: Added profile settings import and export in Advanced settings and the Setup Wizard.
- ✨ **Media Window**: Added support for automatically hiding the media window after playback when it was initially hidden. This is practical when a remote speaker wants to display images, for example.

## v26.5.0

### ✨ New Features

- ✨ **PDF Import**: Added a new PDF import flow to the Publication Media dialog, allowing the PDF version of a publication to be automatically imported as individual images when desired.

## v26.4.8

### ✨ New Features

- ✨ **JW Stream**: Added JW Stream to the list of websites that can be mirrored.

## v26.4.0

### ✨ New Features

- ✨ **Meeting Timer**: A new meeting timer feature has been added. It is optional and can be enabled in the advanced settings, if desired. The timer can be used to allow the media operator to keep track of the time spent on meeting parts, or to display the time spent on the current meeting part on a dedicated screen visible only to the speaker.

## v26.3.0

### ✨ New Features

- ✨ **Memorial Media**: Automatic Memorial media retrieval is now out of beta! The app will automatically download the Memorial Welcome Video and image to display during the Memorial, when available in the configured language.
- ✨ **Playback Speed**: Added playback speed control with visual indicator, and manual reset. This feature is only visible if enabled in the advanced settings.
- ✨ **Pinyin Songs**: Added a toggle for pinyin song substitution for meetings held in Chinese.

## v26.2.0

### ✨ New Features

- ✨ **Disk Space Check**: Added functionality to monitor and notify when disk space is low.

## v26.1.5

### ✨ New Features

- ✨ **Memorial Media**: Automatically fetch Memorial banner and intro video in supported languages when the Memorial date is selected.

## v26.1.0

### ✨ New Features

- ✨ **Automatic Meeting Schedule Sync**: Added the ability to automatically synchronize meeting dates and times with the official website. This feature is enabled by default and can be manually triggered or disabled in advanced settings.
- ✨ **Future Schedule Changes**: The app now includes future schedule changes when creating a congregation using the website lookup, if available.
- ✨ **Shared Cache for Machine-Wide Installations**: Machine-wide installations now share a common data folder by default, optimizing storage and bandwidth usage across multiple users on the same computer.

## v25.12.2

### ✨ New Features

- ✨ **Zoom/Pan buttons**: Added the ability to press and hold zoom and pan buttons for continuous adjustment.

## v25.12.0

### ✨ New Features

- ✨ **Multi-Select Context Menu**: Added support for right-click menu actions when multiple media items are selected.
- ✨ **Keyboard Shortcuts**: Added `Ctrl/Cmd+A` to select all media, `H` to hide selected media, and `Shift+Up/Down` for keyboard selection navigation.
- ✨ **Watchtower Study Video Settings**: Added a setting to exclude extra Watchtower study videos.
- ✨ **Collapsible Sections**: Added ability to collapse sections on non-meeting days for a cleaner view.
- ✨ **JW Events Website**: Added the ability to present the JW Events website in addition to the main official website.
- ✨ **Playlist Import Customization**: Allowed ability to customize the prefix that is added to media items when importing JW playlists.
- ✨ **Website Mirroring Navigation**: Added a toggle to automatically navigate to the media list after website mirroring is stopped.
- ✨ **OBS Recording Controls**: Added the ability to control OBS recordings.
- ✨ **Yeartext Preview**: Added the ability to preview next year's yeartext as of December of every year.
- ✨ **Update Notifications**: Added warning notifications if running a beta version or if updates are disabled, and improved update download progress display.
- ✨ **Hardware Acceleration Settings**: Added an option to permanently disable hardware acceleration if needed.

## v25.11.0

### ✨ New Features

- ✨ **JWPUB Media Selection**: Added a way to select individual media from JWPUB files.
- ✨ **Auto-Focus Media Window**: Added an optional setting to automatically focus the media window after Zoom screen sharing.
- ✨ **Cursor Overlay for TV Display**: Enhanced website window cursor overlay for better visibility of the mouse cursor on TV displays.
- ✨ **Meeting Recording**: Added a new meeting recording feature, to control an external recording app.
- ✨ **Site Search**: Added ability to search for media or publications on the site using smart search.
- ✨ **Easy Manual Publication Import**: Added functionality to easily import publications from the official website, such as magazine, books, programs and invitations.
- ✨ **Sign Language Improvements**: Added confirmation before playing entire files for sign languages and support for selecting multiple clips, such as for when multiple paragraphs are to be read consecutively.
- ✨ **Clip Navigation**: Added duration display to clip list items and improved clip navigation.
- 🛠️ **Media Display**: Ensured media display becomes visible when playback starts, even if it was hidden before.

## v25.10.1

### ✨ New Features

- ✨ **Setup Wizard – Zoom Step**: Added a Zoom integration step to the setup wizard for easier initial configuration.
- ✨ **Screen Picker Enhancements**: Show an accurate visual representation of all screens, as well as the main window’s current size and location, in the display popup. This makes it easier to choose the correct screen on which the media window should be displayed.
- ✨ **Media Window Preference**: The app will now remember the preferred screen on which the media window should be displayed, if specified by the user.

## v25.10.0

### ✨ New Features

- ✨ **Begin Playback Paused**: Added a new setting to allow playback to begin paused, which can be useful for AV operators to prepare their setup (such as starting Zoom sharing) before the media starts playing in the media window.
- ✨ **Update Notifications**: Users will now be notified of updates through an in-app banner, which will also allow the user to install updates immediately, instead of waiting for the next app restart.
- ✨ **Custom Events**: Added optional events hooks that can trigger keyboard shortcuts when certain events are detected. This can be useful for AV operators to execute actions automatically outside of the app. For example, smart lights could be turned on and off before and after media plays in auditoriums where projectors are used; or a script can be called after a meeting's last song has been played to automate various actions in a Zoom meeting.

## v25.9.1

### ✨ New Features

- ✨ **Media Window Always on Top & Fullscreen Behavior**: Fixed and improved always-on-top behavior for the media window, adjusting dynamically based on fullscreen state.
- ✨ **Date Display Format Setting**: Added a user setting to configure a date display format.
- ✨ **Media Crossfade**: Implemented crossfade transitions for media display, instead of the more abrupt fade-to-black transition that was present before.
- ✨ **Music Auto-Stop**: Optimized the behavior of the background music auto-stop to behave the same whether music was auto-started or not
- ✨ **macOS Click-Through on Inactive Windows**: Enabled mouse click passthrough on the main window for macOS, which should make it easier to control the app even when it's not focused.

## v25.9.0

### ✨ New Features

- ✨ **Download Popup Enhancements**: Added refresh button and download grouping by date in the download popup.
- ✨ **Watched Media Order Memory**: Added section order memory for watched media items.

## v25.8.3

### ✨ New Features

- ✨ **Media Window Fade Transitions**: Added a new advanced setting to make the media window fade in and out, providing smoother visual transitions.
- ✨ **Image Duration Control and Progress Tracking**: Added image duration control and progress tracking capabilities for repeated sections.

## v25.8.1

### ✨ New Features

- ✨ **Custom Media Sections**: Complete system for creating, editing, and managing custom media sections with color customization and drag-and-drop reordering.
- ✨ **Media Dividers**: Add titled dividers within media lists for better organization with top/bottom positioning options.
- ✨ **Section Repeat Mode**: Enable continuous playback within specific sections for seamless media loops.
- ✨ **Zoom Integration**: Automatic screen sharing start/stop coordination with media playback.

## v25.7.0

### ✨ New Features

- No new features for this release!

## 25.6.0

### ✨ New Features

- ✨ **Metered connection setting**: Added a new setting to reduce download bandwidth usage on metered connections.
- ✨ **Improved streamed media handling**: Better support for streamed media, reducing latency-related issues.

## 25.5.0

### ✨ New Features

- 🖼️ **OBS Delay Option for Images**: Add an OBS Studio setting to delay scene changes when displaying images, improving transitions.
- 🔊 **Support for `.m4a` Audio Format**: Add compatibility for `.m4a` audio files to expand supported media types.

## 25.4.0

### ✨ New Features

- 🇵🇭 **New Language: Tagalog**: Added support for Tagalog, expanding the app's multilingual capabilities.
- 🎞 **Support for `.m4v` Video Format**: Now supports playback of `.m4v` files to improve media compatibility.

## 25.3.1

### ✨ New Features

- 🌏 **New Language: Korean**: Add support for the Korean language, expanding accessibility for more users.

## 25.3.0

### ✨ New Features

- 🎵 **Play Background Music with Videos**: Allow background music to continue playing while videos are being viewed.
- 🎥 **Camera Feed for Sign Language Media**: Add the ability to display a camera feed on the media window specifically for sign language users.
- 📅 **Automatic Memorial Date & Background**: Automatically detect and set the Memorial date and prepare the Memorial background image.
- 📜 **Show Release Notes In-App**: Display release notes directly in the application so users can easily review changes after an update.

## 25.2.1

### ✨ New Features

- 🔄 **Allow OBS Reconnection Attempts**: Introduce the possibility to manually force OBS to reconnect when needed.
- 🗑 **Auto Cleanup Old Export Date Folders**: Automatically remove outdated export date folders to keep storage organized.

## 25.2.0

### ✨ New Features

- 🌍 **Use System Locale by Default**: Automatically detect and use the system's locale for a more personalized experience.
- 🏷 **Tag Support for Exported Media**: Add metadata tags to exported media files for better organization.
- 🔄 **Automatic Beta to Stable Downgrade**: Allow automatic downgrades from beta versions to stable releases when necessary.
- 🌐 **Extract Latest MEPS Language Indexes**: Fetch the most recent MEPS language indexes directly from the official website, ensuring up-to-date language support.

## 25.1.0

### ✨ New Features

- 📅 **Open Previous Dates**: Allow opening previous dates of the current week, which is useful when the meeting day is moved later in the week.
- 🛑 **Error Banner for OBS Studio**: Add an error banner when OBS Studio is not connected on a meeting day, ensuring users are alerted.
- 📚 **Group Media by Publication**: Group media from the same referred publication for a cleaner and more organized media overview.
- 🎵 **Duplicate Song Warning**: Show a warning if songs are listed more than once in the media list for weekend meetings.
- 🔄 **Future Schedule Planning**: Enable the planning of future meeting schedule changes, which is useful for yearly schedule changes or for the circuit overseer's visit to a neighboring congregation.

## 24.11.0

### ✨ New Features

- 🖥️ **Website Presentation on macOS**: Presenting the website is now supported on macOS 🚀
- ⌨️ **Playback Keyboard Shortcuts**: Introduced keyboard shortcuts for stopping, pausing, and resuming media playback 🚀
- 🌐 **Custom Media Download Address**: Added support for setting the web address from which media should be downloaded 🚀
- 🎬 **OBS Instant Scene Picker**: Added OBS Studio instant scene picker and overhauled scene picker functionality in settings
- 📖 **More Documentation Languages**: Expanded documentation website to support more languages

## 24.10.10

### ✨ New Features

- ⌨️ **Media Navigation Shortcuts**: Added keyboard shortcuts to navigate to the next/previous media item
- 🖱️ **Media Item Right-Click Menu**: Added a right-click menu to media items to hide media items and rename them
- ✂️ **Trimmed JWL Playlist Import**: Trimmed video times are now respected in imported JWL playlists

## 24.10.9

### ✨ New Features

- 🗑️ **Delete Extra Media for a Day**: Added an option to delete all extra media files for the currently selected day
