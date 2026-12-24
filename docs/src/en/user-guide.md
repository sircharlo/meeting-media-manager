# User Guide {#user-guide}

This comprehensive user guide will help you master all the features of M³, from basic setup to advanced media presentation techniques.

## Getting Started {#getting-started}

### Download and Install {#download-and-install}

Get the latest version from the [Download page](download). It recommends the best build for your device and shows the latest version.

### First Launch {#first-launch}

When you first launch M³, you'll be guided through a setup wizard that will configure the essential settings for your congregation:

1. **Choose your interface language** - This determines what language M³'s menus and buttons will be displayed in
2. **Select profile type** - Choose "Regular" for normal congregation use or "Other" for special events
3. **Configure congregation information** - Enter your congregation details or use the automatic lookup feature
4. **Set up meeting schedule** - Configure your midweek and weekend meeting times
5. **Optional features** - Configure OBS integration, background music, and other advanced features

::: tip Tip

Take your time during setup - but you can always change these settings later in the Settings menu.

:::

### Main Interface Overview {#main-interface}

The main M³ interface consists of several key areas:

- **Navigation Drawer** - Access different sections and settings
- **Calendar View** - Browse media by date
- **Media List** - View and manage media for selected dates
- **Toolbar** - Quick access to common functions
- **Status Bar** - Shows download progress, and background music and OBS Studio connection status

## Media Management {#user-guide-media-management}

### Understanding the Calendar View {#calendar-view}

Click the date at the top of the window to open the calendar. It shows every week M³ prepares media for, starting with the current one:

- **Weeks** - Each row is a week from Monday to Sunday, named "This week", "Next week", "In 2 weeks" and so on, with its dates
- **Meeting Days** - Meeting days are tinted by their status: green when their media is ready, orange when it isn't ready yet, and red if it couldn't be fetched. Days with media you added yourself are purple. A legend under the calendar explains the colors
- **Special Weeks** - During the circuit overseer's visit and the week of the Memorial, that week's meeting days take the week's color and the week is named under its dates. A label next to the date at the top of the window says what's different on the selected day
- **Keyboard** - Use the arrow keys to move between days, and Enter to select one

### Organizing Media {#organizing-media}

M³ automatically organizes media by meeting type and section:

- **Meeting Sections** - Media is grouped by meeting parts (Public Talk, Treasures from God's Word, etc.)
- **Custom Sections** - You can create custom sections for additional media if no meeting is scheduled on that particular day
- **Manual Sorting** - Drag media items into the order you need, or reset the order when needed
- **Undo** - Turn on **Undo changes to the media list** in the settings to undo hiding, deleting or moving media, with the **Undo** button M³ shows for a few seconds or with Ctrl+Z (Cmd+Z on a Mac)
- **Repeated Playback** - Loop a single media item or repeat every item in a section until playback is stopped manually
- **Notes for the Operator** - With **Notes on media items** turned on in Settings, add a short note to a media item from its menu, such as the word the speaker will say when it's time to show it. The note shows under the item's name, in M³ only: the audience never sees it

### Hidden and Missing Media {#hidden-and-missing-media}

Media can be hidden from the meeting list without deleting the automatically downloaded files. If media is hidden by mistake, use **Show hidden media** for the selected day, or undo it right away if **Undo changes to the media list** is turned on.

If M³ reports missing media, first check whether the item is expected to become available closer to the meeting date. You can also add the missing item manually with the **Add media** menu or by dragging it into the media list.

## Media Presentation {#media-presentation}

### Opening the Media Player {#opening-media-player}

To present media during a meeting:

1. Select the date and media item you want to present
2. Click the play button or use the keyboard shortcut
3. The media will start playing on the media display
4. Use the controls to play, pause, or navigate through media

### Media Player Controls {#media-player-controls}

The media player provides comprehensive controls:

- **Play/Pause** - Start or pause media playback
- **Stop** - Stop playback
<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->
<!-- - **Fullscreen** - Toggle fullscreen mode -->
- **Zoom/Pan** - Hold Ctrl or Shift and use the mouse wheel, or pinch on a touchpad, to zoom, then drag to pan (for images; see [Zoom and Pan](#zoom-pan) for moving in a straight line)
- **Live Preview** - When enabled, show a preview of the audience media window in the main app
- **Playback Speed** - When enabled in settings, adjust audio and video speed from the media item context menu

### Advanced Presentation Features {#advanced-presentation}

#### Custom Timing {#custom-timing}

Set custom start and end times for videos and audio files, so only part of them plays on screen. This happens in the Prepare view (see [Prepare Media Before Showing It](#prepare-media)):

1. Click the duration on the top left of the item's thumbnail, or choose **Prepare** in its menu
2. Set the start and end: drag the handles of the green bar, type the times, or go to the right frame and click **Start here** or **End here**
3. Close the view. Changes apply as you make them: **Undo changes** puts back what the item had when the view opened, and **Reset** plays the whole file again

The duration on the thumbnail then shows the start and end times.

#### Zoom and Pan {#zoom-pan}

For images:

- **Zoom In/Out** - Hold Ctrl or Shift and use the mouse wheel, pinch on a touchpad, or use the zoom controls on the thumbnail
- **Pan** - Once zoomed in, click and drag the thumbnail to move the image around (drag the rest of the row to reorder the item)
- **Move in a Straight Line** - To move a zoomed-in image exactly sideways or up and down, turn on one or both of these settings, under Interface & Shortcuts:
  - [**Hold Shift to move zoomed-in images in a straight line**](/settings-guide#enable-image-pan-axis-lock): hold Shift while you drag the thumbnail, and the image only moves the way you're dragging it the most
  - [**Show arrows on zoomed-in images**](/settings-guide#show-image-pan-buttons): arrows show at the top right of the thumbnail when you point at it. Click one to move a little in that direction, or hold it down to keep moving
- **Reset Zoom** - Click to return to original zoom

#### Prepare Media Before Showing It {#prepare-media}

A video, audio file or image can be made ready in the main window before anyone sees it. Choose **Prepare** in its menu (its **…** button, or a right-click on it), or click the duration on its thumbnail. The view that opens is marked **Not live** with a dashed green frame: nothing in it reaches the media display, and videos play there without sound.

For videos and audio files:

- **Time bar** - Drag it to find a moment in the media
- **Previous/Next Frame** - Go back or forward one frame at a time with the arrow buttons, or the **←** and **→** keys (hold **Shift** to move one second). Audio files move a little at a time instead
- **Green bar** - The part that plays on screen. Drag its handles to move the start or the end, and the media shows where they are. A handle that has the focus moves one frame with **←** and **→** (one second with **Shift**)
- **Start here / End here** - Make the current position where the media starts or stops on screen
- **Start / End fields** - Type an exact time, such as `1:05.5` (or `65.5` seconds), then press **Enter**. A start after the end plays to the end of the file, and an end before the start plays from the beginning. A time the media can't have is put back
- **Length** - How long the media plays on screen. **Reset** plays the whole file again
- **Frame Rate** - Until a video has been played in this view for a moment, M³ assumes it has 24 frames per second. Play it briefly, and the frame buttons step exactly one of its own frames at a time

Changes apply as you make them, and the duration on the thumbnail follows. **Undo changes** puts back the start, end, zoom and pan the item had when the view opened. If a file is missing, its start and end can still be set, by typing them or with the green bar.

For images, zoom with the mouse wheel, a touchpad pinch or the zoom buttons, and drag the image to move it. The image's thumbnail follows, and so does the media display once the image is shown. With the settings to move zoomed-in images in a straight line turned on (see [Zoom and Pan](#zoom-pan)), the arrows show at the top right of the zoomed-in image here too, and holding Shift while dragging keeps it moving sideways or up and down.

**Show on screen** closes the view and shows the item, just as its play button does. It isn't available while a video or audio file is playing: stop it first. The item that is currently on screen can't be prepared, since its changes would show right away.

#### Keyboard Shortcuts {#user-guide-keyboard-shortcuts}

Configure custom keyboard shortcuts for quick access. Note that no keyboard shortcuts are set by default.

**Built-in Media Controls** (when main window is focused and showing the media list):

- **Tab/Shift+Tab** - Navigate between media items
- **Up/Down Arrow** - Navigate between media items
- **Space** - Play/Pause media
- **Escape** - Stop media

**Customizable Shortcuts** (when enabled in settings):

- **Media Window** - Open/close media window
- **Previous/Next Media** - Navigate between media items
- **Pause/Resume** - Control media playback
- **Stop Media** - Stop media playback
- **Music Toggle** - Control background music

**Note (*):** Global shortcut - available even when the app is not focused

## Display Tools {#display-tools}

### Media Display Window {#media-display-window}

The media display window is the audience-facing window. It can be placed on an external screen or used in a windowed setup depending on your equipment.

Use the display popup to:

- Show or hide the media display
- Choose the display or window type
- Select a temporary custom background instead of the yeartext
- Use an available camera as the background. This is mostly used in sign-language congregations.

Please note that custom backgrounds are temporary and are not saved after M³ quits.

### Meeting Timer {#user-guide-meeting-timer}

When the meeting timer is enabled, M³ can show a separate timer window for timing participant parts. The timer can count up or down, show the current time, show a meeting countdown before scheduled meetings, and optionally indicate overtime or whether the meeting is ahead of or behind schedule.

The timer is a beta feature and should only be used when approved locally.

#### Meeting Parts {#user-guide-timer-parts}

The timer popup on the action island lists the parts of the selected day's meeting. For midweek meetings, choose how many Apply Yourself to the Field Ministry and Living as Christians parts there are; the section's minutes are shared out evenly, and each part can then be adjusted freely with the **+** and **−** buttons or by clicking the part. Any part can be set to any number of minutes, including 0 to skip it. A warning icon points out sections whose parts don't add up to the time allotted to them, but never changes anything on its own.

If the number of parts hasn't been chosen yet when a part of a midweek meeting is started, M³ asks for it first, once for each meeting. The part is timed from the moment it was started, even while M³ asks.

With [**Time counsel separately**](/settings-guide#timer-separate-counsel) turned on, the minute of counsel after the Bible reading and each Apply Yourself to the Field Ministry part is listed under that part and timed on its own, so the chairman can see how much of it is left.

**Custom parts** can be added on any day, for Governing Body updates, special programs or anything else that isn't on the regular schedule. On days without a meeting, the timer starts with one custom part per custom media section.

Part counts, changed durations, custom parts and recorded timings are kept with each day, so they survive restarting M³ and never mix one meeting's timings into another's. A day's recorded timings can be cleared in one go with **Reset all timings for this day**, and a PDF timing report can be exported at any time.

#### Hand Alert {#user-guide-timer-hand-alert}

A **Hand alert** button in the timer popup shows a large hand on the timer display, to get the chairman's attention, for example when someone on Zoom has raised their hand. With the [Zoom Meeting Manager's raised-hand helper](/settings-guide#zoom-meeting-manager-hand-alert), M³ shows it automatically whenever someone raises their hand in Zoom, with their name, and lets you unmute them, then mute them and lower their hand, with one click each.

#### Timer on a Tablet {#user-guide-timer-remote}

The optional [remote view](/settings-guide#remote-view) shows the timer, the countdown to the meeting, Zoom's raised hands and, in beta, the pictures and videos the media window shows on a tablet or phone at the lectern, so the speaker sees the remaining time privately, while all the controls stay in M³. Pair the device once by scanning the QR code M³ shows, or by typing its code: the remote view button on the action island opens its popup, and M³ opens it by itself before meetings until a paired device connects. Its focus layout shows the time in a progress ring, with the names of Zoom participants who raised their hand listed beside it; a setting can keep those names in that list at all times. The page also keeps the tablet's screen awake while it's open, so it doesn't lock mid-part.

#### Quick Access {#user-guide-timer-quick-access}

Hovering the timer button on the action island shows the part being timed, with Start, Pause, Stop and Next part buttons. A setting can also dock a timer panel on the right side of the main window with the whole list of parts and the timer controls, always in view. See the [Settings Guide](/settings-guide#timer-quick-access).

## Background Music {#user-guide-background-music}

### Setting Up Background Music {#background-music-setup}

Background music automatically plays before meetings and stops at the appropriate time:

1. **Enable Music** - Turn on background music in settings
2. **Auto-Start** - Music will start automatically when M³ launches, if appropriate
3. **Meeting Stop** - Music stops automatically before meeting start time
4. **Manual Control** - Use the music button in the status bar to start/stop manually
5. **Restart** - Resume music after meetings with one click

## Zoom Integration {#user-guide-zoom-integration}

M³ can integrate with Zoom for automatic screen sharing:

1. **Enable Integration** - Turn on Zoom integration in settings
2. **Configure Shortcut** - Set up the screen sharing keyboard shortcut that is configured in Zoom. Make sure that the "global" checkbox is checked in Zoom.
3. **Automatic Control** - M³ will automatically toggle screen sharing in Zoom as needed
4. **Manual Override** - You can still manually control screen sharing using Zoom if needed

### Zoom Part Steps {#zoom-part-steps}

Someone presenting a part from Zoom is seen on the TV through the Zoom window, behind the media display. For each part presented from Zoom, M³ can add two steps to the media list: **Hide media display**, to click when the part starts, so the TV shows Zoom, and **Show media display**, to click once it's over. After the first is clicked, the second is marked **Next**. To see how it works, [try the Zoom setup](/zoom-display-setup-demo) in your browser.

- **Before the meeting** - When M³ asks whether anyone will be on Zoom, answer **Yes**, then pick the parts. **Select all usual parts** and **All student parts** pick several at once, and **Add another part** adds a part of your own, such as an interview. Before the weekend meeting, the public talk is already picked. Parts are numbered as in the workbook: 1 to 3 for the **Treasures From God's Word** parts and from 4 for the student parts. The **Living as Christians** parts and the **Congregation Bible Study** are numbered once the week's number of parts is set in the meeting timer.
- **Which media go with a part** - In the midweek meeting, a section has several parts, so M³ asks which of the section's media go with each part picked and puts its steps around them. Choose **None of these** to put them at the end of the section's media. M³ doesn't ask for the public talk, the Watchtower Study or the circuit overseer's talks, which have their own section, nor for the Congregation Bible Study, whose media it knows.
- **Where they go** - The public talk's steps go after its opening song, around the talk's media. Drag a step, or use its arrows, to move it anywhere: a part's **Show media display** step always stays after its **Hide media display** step.
- **Going through it again** - To go through the setup again for today's meeting, such as when a speaker turns out to be on Zoom, choose **Add media** › **Set up Zoom for remote participants**, or **More options** › **Set up Zoom for remote participants** in the Zoom Meeting Manager's window. It starts with the parts.
- **Any day** - To change the parts of the selected day's meeting, choose **Add media** › **Zoom part steps**. Unticking a part removes its two steps; a part ticked gets its steps at the end of its section. The bin on a step also removes both of its part's steps.

## OBS Studio Integration {#user-guide-obs-integration}

### Setting Up OBS Integration {#user-guide-obs-setup}

To use M³ with OBS Studio for hybrid meetings:

1. **Install OBS Studio** - Download and install OBS Studio
2. **Enable WebSocket** - Install the WebSocket plugin in OBS
3. **Configure M³** - Enter OBS port and password in M³ settings
4. **Set Up Scenes** - Create scenes for camera, media, and other content
5. **Test** - Verify playback works properly

### OBS Scene Management {#obs-scene-management}

M³ automatically switches OBS scenes during presentations:

- **Camera Scene** - Shows the lectern/camera view
- **Media Scene** - Displays media content
- **Image Scene** - Shows images (can be postponed if enabled)
- **Automatic Switching** - Scenes change based on media type and settings
- **Recording Controls** - If enabled, M³ can start and stop OBS recording from the OBS popup

### Advanced OBS Features {#advanced-obs}

#### Do Not Automatically Share Images {#user-guide-postpone-images}

Enable this option to delay sharing images to OBS until manually triggered:

1. Enable "Do not automatically share images" in OBS settings
2. Images will only be shared when you click the **Show image for Zoom participants** button on the image being displayed. This is useful for showing images to in-person audience first.

#### Scene Switching Behavior {#user-guide-scene-switching}

Configure how M³ handles scene changes:

- **Switch After Media** - Automatically return to previous scene
- **Remember Previous Scene** - Restore the scene that was active before media

### Audio Configuration for Hybrid Meetings {#audio-configuration}

When using M³ with OBS Studio for hybrid meetings (in-person + Zoom), you need to configure audio settings to ensure meeting participants can hear the media:

#### Zoom Audio Settings {#zoom-audio-settings}

**Before every meeting, you must enable Original Audio in Zoom:**

1. **Open Zoom** and go to Settings
2. **Navigate to Audio** → **Advanced**
3. **Enable "Show in-meeting option to 'Enable Original Sound'"**
4. **Check "Disable echo cancellation"** (first checkbox)
5. **Check "Disable noise suppression"** (second checkbox)  
6. **Uncheck "Disable high-fidelity music mode"** (third checkbox)
7. **Before starting each meeting**, click the "Original Audio" button in the meeting controls

**Alternative: Share Computer Sound**
If Original Audio doesn't work well in your setup:

1. **Before playing media**, go to **Advanced** tab in Zoom screen sharing options
2. **Check "Share computer sound"**
3. **Note**: This option must be enabled every time you start a new Zoom session

**Best Alternative**: Consider using M³'s Zoom integration instead of OBS Studio, as it uses Zoom's native screen sharing which handles audio more seamlessly and doesn't require complex audio configuration.

#### Why Audio Configuration is Necessary {#why-audio-config}

M³ plays media with sound on your computer, but this audio is **not automatically transmitted** through the video stream to OBS Studio. This is the same behavior you would experience with any other media player.

**The audio issue is not related to M³** - it's a limitation of how OBS Studio video streaming works with Zoom. The video stream acts like a virtual camera without sound, just like a webcam, so you must explicitly configure Zoom to capture the computer's audio. This implies that your computer has two sound cards, and if this isn't the case, you probably won't be able to use the OBS Studio integration successfully.

**Alternative Solution**: Consider using the Zoom integration instead, as it uses Zoom's native screen and audio sharing, which handles audio more seamlessly.

#### Troubleshooting Audio Issues {#audio-troubleshooting}

**Common Problems:**

- **No audio in Zoom**: Check if Original Audio is enabled and properly configured
- **Poor audio quality**: Verify the three Original Audio checkboxes are set correctly
- **Audio not working after Zoom restart**: Original Audio settings must be re-enabled for each new Zoom session

**Best Practices:**

- Test audio configuration and sharing before meetings
- Create a checklist for audio setup
- Consider using "Share Computer Sound" as a backup option
- **Consider using Zoom integration instead of OBS Studio** for simpler audio handling
- Ensure all AV operators are familiar with these settings

## Media Import and Management {#media-import}

### Importing Custom Media {#importing-custom-media}

Add your own media files to M³:

1. **File Import** - Use the import button to add videos, images, or audio files
2. **Drag and Drop** - Drag files directly into M³
3. **Shared Folder** - Add media automatically from a folder kept in sync by Dropbox, OneDrive, iCloud Drive or Google Drive
4. **JWPUB Files and Playlists** - Import publications and playlists
5. **Public Talk Media (S-34 / S-34mp)** - Import public talk media using S‑34 or S‑34mp JWPUB files
6. **Videos from the official website** - Search for videos and add them to the selected date
7. **Study Bible and sign-language Bible media** - Add images, videos, maps, historical references, or sign-language Bible videos for selected passages

### Managing Imported Media {#managing-imported-media}

- **Organize by Date** - Assign imported media to specific dates
- **Custom Sections** - Create custom sections for organization
- **Edit Properties** - Modify titles, descriptions, and timing
- **Remove Media** - Delete unwanted media items

### Audio Bible Import {#audio-bible-import}

Import audio recordings of Bible verses:

1. Click the "Audio Bible" button
2. Select the Bible book and chapter
3. Choose specific verses or verse ranges
4. Download the audio files
5. Use them

### Profile Settings Import and Export {#profile-settings-import-export}

Each profile's settings can be exported to a JSON file from Settings. Importing a profile settings file replaces the current profile's settings, which is useful when moving a setup to another computer or restoring a known configuration.

## Shared Folder and Export {#user-guide-folder-monitoring}

### Setting Up a Shared Folder {#folder-monitoring-setup}

Add media from a folder kept in sync by a cloud storage app, such as Dropbox, OneDrive, iCloud Drive or Google Drive:

1. **Turn It On** - Answer "Yes" when the setup wizard asks about cloud storage apps, or go to **Settings** > **Integrations** > **Shared folder** and turn on **Add media from a shared folder**
2. **Choose the Folder** - Pick a folder inside your cloud storage app, ideally a new one used only for this
3. **Dated Folders** - M³ creates a folder inside it for each upcoming meeting, named with the meeting's date written as year-month-day, then its weekday (for example, `2026-03-25 Wednesday`)
4. **Add Files** - Put photos, videos, audio files or JW Library playlists in a meeting's folder, and they're added to that meeting's media list automatically. For another day, create a folder named the same way
5. **Past Folders** - When a week is over, M³ deletes that week's folders and their files, for everyone who uses the shared folder. Turn off **Delete past meeting folders** to keep them

### Media Export {#user-guide-media-export}

Automatically export media to organized folders:

1. **Enable Auto-Export** - Turn on media export in settings
2. **Select Export Folder** - Choose where to save exported files
3. **Automatic Organization** - Files are organized by date and section
4. **Format Options** - Convert files to MP4 for better compatibility

## Website Presentation {#website-presentation}

### Presenting the Official Website {#presenting-the-website}

Share the official website on external displays:

1. **Open Website Mode** - Click the website presentation button
2. **External Display** - The website opens in a new window
3. **Navigation** - Use the browser controls to navigate

### Website Controls {#website-controls}

- **Open Website** - Open a separate website window
- **Start Mirroring** - Show the website window in the media display for the audience
- **Stop Mirroring** - Stop showing the website and return to the yeartext or media display background
- **Navigation** - Standard browser navigation controls
- **Refresh** - Reload the current page
- **Close** - Exit website presentation mode
- **Auto Return** - Optionally return to the media list automatically after stopping website mirroring

## Meeting Recordings {#meeting-recordings}

M³ can help control meeting recording, but it does not include a built-in recorder.

- **OBS Recording** - If OBS recording controls are enabled, use the OBS popup to start and stop OBS recording
- **External Recording App** - Configure keyboard shortcuts for a separate recording app, then use the meeting recordings popup to send those shortcuts
- **Recording Folder** - Configure a recording folder to show a quick button that opens the folder where recordings are saved

## Advanced Features {#user-guide-advanced-features}

### Multiple Congregations {#user-guide-multiple-congregations}

Manage multiple congregations or groups:

1. **Create Profiles** - Set up separate profiles for different congregations
2. **Switch Profiles** - Use the congregation selector to switch between profiles
3. **Separate Settings** - Each profile has its own settings and media
4. **Shared Resources** - Media files are shared between profiles whenever possible

### Keyboard Shortcuts {#keyboard-shortcuts-guide}

Configure custom keyboard shortcuts for efficient operation:

1. **Enable Shortcuts** - Turn on keyboard shortcuts in settings
2. **Configure Shortcuts** - Set up shortcuts for common actions
3. **Practice** - Learn your shortcuts for faster operation
4. **Customize** - Adjust shortcuts to match your preferences

## Troubleshooting {#troubleshooting-guide}

### Common Issues {#common-issues}

#### Media Not Downloading {#user-guide-media-not-downloading}

- Check your meeting schedule settings
- Verify internet connection
- Check if media is available in your selected language

#### OBS Integration Not Working {#user-guide-obs-not-working}

- Verify OBS WebSocket plugin is installed
- Check port and password settings
- Ensure OBS is running

#### Audio Issues in Zoom/OBS {#audio-issues}

- **No audio in Zoom**: Enable Original Audio in Zoom settings and before each meeting
- **Poor audio quality**: Check the three Original Audio checkboxes (first two enabled, third disabled)
- **Audio not working after restart**: Original Audio must be re-enabled for each new Zoom session
- **Alternative solution**: Use "Share Computer Sound" option in Zoom screen sharing

#### Performance Issues {#user-guide-performance-issues}

- Cache songbook video files
- Reduce maximum resolution
- Clear old cached files
- Check available disk space
- If the app shows graphical glitches or crashes, choose another mode under [**Graphics acceleration**](/settings-guide#disable-hardware-acceleration) and restart M³

#### Language Issues {#user-guide-language-issues}

- Check media language setting
- Ensure language is available on JW.org
- Try a secondary media language
- Verify interface language setting

#### Forgotten Settings PIN {#user-guide-forgotten-settings-pin}

Only someone authorized to change M³'s settings should do this. After three wrong tries, M³ offers **Forgot the PIN?** wherever it asks for the PIN. To remove the PIN:

1. Select **Forgot the PIN?** and leave the window that opens in M³. It shows a folder on this computer.
2. In your computer's file manager, go to that folder.
3. Open the text file named `M3 settings PIN reset code.txt`, which M³ has just created there.
4. Type the six-digit code from that file into M³, then confirm.

M³ then removes the PIN and deletes the file. To protect the settings again, set a new PIN under **Settings** > **Advanced**.

### Getting Help {#getting-help}

If you encounter issues:

1. **Check Documentation** - Review this guide and other available documentation
2. **Search Issues** - Look for similar issues on GitHub
3. **Report Problems** - Create a new issue with detailed information

## Best Practices {#best-practices}

### Before Meetings {#before-meetings}

1. **Check Downloads** - Ensure all media is downloaded
2. **Test Equipment** - Verify displays and audio work
3. **Prepare Media** - Review and organize media for the meeting; make sure no media files are missing
4. **Configure Audio** - For hybrid meetings, enable Original Audio in Zoom or set up "Share Computer Sound"

### During Meetings {#during-meetings}

1. **Stay Focused** - Use the clean and distraction-free interface
2. **Use Shortcuts** - Master keyboard shortcuts for smooth operation
3. **Monitor Audio** - Keep an eye on volume levels, if that's part of your responsibilities
4. **Be Prepared** - Have the next media item ready
5. **Verify Audio** - For hybrid meetings, ensure Zoom participants can hear the media

### After Meetings {#after-meetings}

1. **Start Background Music** - Start the playback of background music
2. **Plan Ahead** - Prepare for the next meeting by making sure everything is in place
3. **Clean Up** - Close media player when you're ready to leave

### Regular Maintenance {#regular-maintenance}

1. **Update M³** - Keep the application updated
2. **Clear Cache** - Periodically clear old cached files
3. **Check Settings** - Review and update settings as needed
