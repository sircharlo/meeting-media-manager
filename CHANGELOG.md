<!-- markdownlint-disable no-duplicate-heading -->

# Changelog

For translations of the most important changes, see the [`./release-notes/`](./release-notes/) directory.

## UPCOMING VERSION

### 🛠️ Improvements and Tweaks

- 🛠️ **Media List**: Choose the part of the midweek meeting, or the paragraph of the Watchtower Study, that the media you add goes with, instead of only its section. It stays with that part, under its title. **At the beginning** and **At the end** put it before or after all the parts.
- 🛠️ **Media List**: Show the titles of the midweek meeting's parts that have no media too, whether or not Zoom is set up.
- 🛠️ **Media List**: Ask whether the media added to a weekend meeting is for the public talk, already selected, or the Watchtower Study.
- 🛠️ **Media List**: Add, move, hide or show again all the media of a part of the midweek meeting, or of a paragraph of the Watchtower Study, by right-clicking its title or with its **…** button. An item's **Move** menu moves it to any part or paragraph too, and returns the meeting's own media to where it was.
- 🛠️ **Media List**: Drag media onto the title of a part or paragraph to move it there, even when it has no media. Media dropped among a part's media goes with that part.
- 🛠️ **Interface**: Fit the action island in narrow windows: the buttons that don't fit go in a **…** menu. The media display's button, those in use (music, a timer, a recording, a raised hand) and those used last stay in the island.
- 🛠️ **Media List**: Make the media list more compact when it's narrow, such as beside Zoom or the timer panel, with smaller pictures and less space around them, to leave more room for the titles.
- 🛠️ **Settings**: Group the Meeting Timer's settings by where they apply (the timing of the parts, the clock, the main window and the timer window), and show which ones also apply to the remote view.
- 🛠️ **Settings**: Choose the date format from a list of real dates, starting with the way your language writes them. **Custom** is there for any other format, and keeps the one you already use.
- 🛠️ **Interface**: Keep text and icons easy to read in both the light and dark themes: the midweek sections' titles, blue text and buttons, fields and their icons, the timer's buttons, the selected group in the Settings, and the number of items in a group.
- 🛠️ **Meeting Timer**: Give the sections in the timer's list of parts the same colors as in the media list, in both the light and dark themes.
- 🛠️ **Meeting Timer**: Drag the edge of the timer panel in the main window to change its width, which M³ remembers. Double-click the edge to go back to the usual width.
- 🛠️ **Meeting Timer**: Leave the timer button out of the action island while the timer panel is shown in the main window. The panel has a button for the hand alert, and one for the number of parts, the study's end time, the custom parts and the timer display's screen.
- 🛠️ **Meeting Timer**: Show only the icons of the timer panel's buttons when their labels don't fit, with their names on hover.
- 🛠️ **Downloads**: Keep background downloads smaller, and free disk space that's no longer needed.

### 🐞 Bug Fixes

- 🐞 **Meeting Timer**: Keep the timer panel in the main window as tall as the window, and stop it above the action island only when the window is too narrow for both.
- 🐞 **Meeting Timer**: Keep the length of the counsel the same size as the other parts' lengths.
- 🐞 **Media List**: Keep the order you gave a meeting's media when M³ checks for it again, when you refresh it, or when a file is added to the watched folder. What's new goes where it belongs among the rest.
- 🐞 **Media List**: Keep the section whose **+** button you used when you drop a file in the window it opens, instead of asking for the section again.
- 🐞 **Media List**: Keep the title, tag, start and end times, or other version of the file you choose for an item inside a group.
- 🐞 **Media Display**: Keep a song or video playing from where it was when the computer's graphics crash, instead of ending it.
- 🐞 **Media Display**: Say that a video may be damaged or only partly downloaded when it stops for that reason, instead of suggesting a change to the graphics settings.
- 🐞 **Media Display**: Guard against suggesting a change to the graphics settings when it's the computer's sound that isn't working.
- 🐞 **Media Display**: Keep the yeartext looking as in JW Library in languages that don't use the Latin, Greek or Cyrillic alphabet, such as Amharic, Arabic, Chinese, Hindi, Japanese, Korean and Thai: the same letters, thickness and space between lines.
- 🐞 **Media Display**: Keep the yeartext's font in those languages when the media window recovers from a graphics crash.
- 🐞 **Media List**: Keep recognizing the media of the newest languages on the official website, whose list comes with M³ and is checked every month.

## v26.12.7

### 🛠️ Improvements and Tweaks

- 🛠️ **Documentation Website**: Show, step by step, how to have M³ prepare a meeting's media as video files, pictures included, and play them directly from Zoom when everyone is on Zoom.
- 🛠️ **Zoom Integration**: Keep **Back** to the left of the main button in the Zoom display setup, as in M³'s other setup steps.
- 🛠️ **Parts From Zoom**: Show the **Show Zoom on TV** buttons only on days with parts chosen to be presented from Zoom when **Help set up Zoom for remote participants** is off, so congregations that don't use them can't click one by mistake.

### 🐞 Bug Fixes

- 🐞 **Zoom Meeting Manager**: Keep Zoom's window minimized, and its participants list closed, once the operator put them that way, instead of opening them again to look for raised hands. M³ says so when it can't see raised hands.
- 🐞 **Zoom Meeting Manager**: Guard against an action on Zoom's participants, such as muting everyone, failing when Zoom is still opening their list.
- 🐞 **Media Export**: Keep the pictures exported as MP4 within 1920 × 1080 pixels, the most Zoom takes when it shares a video file, whatever their shape. Those already exported at a larger size are made again.
- 🐞 **Public Talk Media**: Say when the chosen S-34 file is damaged and has to be copied or downloaded again, instead of loading without end, and keep the S-34 already in use until the new one could be read.

## v26.12.6

### ✨ New Features

- ✨ **Zoom Meeting Manager**: Open the meeting, share media, switch the microphone and camera, mute everyone and act on raised hands in Zoom on macOS too, in whichever language Zoom is, with the setup assistant's help. Window layout stays on Windows only. _(beta)_
- ✨ **Meeting Timer**: Take the midweek meeting's parts from the week's workbook, with their titles, their number and their lengths, instead of asking how many parts each section has. Lengths and numbers of parts changed by hand are kept.
- ✨ **Media List**: Group the midweek meeting's media under the title and length of the workbook part it goes with. Each part, the Congregation Bible Study included, has its section's color, and media that several parts use is listed under each of them.
- ✨ **Media List**: Group the Watchtower Study's pictures under the paragraphs they go with, like the midweek meeting's parts. Pictures that go with no paragraph, such as those of a box, are under **Boxes and other media**.
- ✨ **Media List**: Give the Watchtower Study the color of the week's article, as in the magazine.
- ✨ **Parts From Zoom**: Show a part presented from Zoom on the TV with one button beside its title in the media list, **Show Zoom on TV**, then bring the media display back with the same button. It replaces the **Hide media display** and **Show media display** steps. Once Zoom is set up in M³, every part has the button, even without media, and the public talk and the Watchtower Study have it beside their section's title.
- ✨ **Parts From Zoom**: While the TV shows Zoom, show an orange bar at the bottom of the window with the part, how long it has been on, and a button to bring the media display back.

### 🛠️ Improvements and Tweaks

- 🛠️ **Parts From Zoom**: Pick the parts presented from Zoom by their titles and lengths in the week's workbook, without having to say which media go with each. Parts already picked are kept.
- 🛠️ **Parts From Zoom**: Point at the first picked part's own button in the media list when **Show me** is chosen at the end of the Zoom display setup, then bring everything back as it was after the practice.
- 🛠️ **Media List**: Show the title of the week's study article in bold, in a color that stays readable in the light and dark themes.
- 🛠️ **Media List**: Keep each group of media open or closed as it was left, for each day, until M³ is closed, and open a group when one of its items starts playing.
- 🛠️ **Remote View**: Show **Show raised hands from Zoom** and **Always show raised hands as a list** greyed out until the Zoom Meeting Manager's raised-hand helper is on, with a link to the setting to turn on first, instead of hiding them, so the remote view's raised hands can be found from its own settings.
- 🛠️ **Feature Suggestions**: Call the Zoom Meeting Manager's setting by its name, **Raised-hand helper**, in the "Did you know?" suggestion about raised hands on the remote view.
- 🛠️ **Documentation Website**: Give the documentation M³'s own look, with its colors, font and icons, a home page that starts from what you need to do, a menu that lists every page, and pictures of the app in the reader's language and theme.
- 🛠️ **Documentation Website**: Suggest the right download for the visitor's computer first, list the Microsoft Store and Snap Store versions with the others, and say how to install and update M³ and what it needs.
- 🛠️ **Documentation Website**: Add short pages for each thing to do: set up M³ at your hall, run a meeting, add and prepare media, connect Zoom or OBS Studio, use the timer and a tablet, and fix a problem.
- 🛠️ **Documentation Website**: Replace the long user guide and the About page with these pages, shorten the FAQ, and keep every earlier link leading to the right section, in the reader's language.
- 🛠️ **Documentation Website**: Describe every setting in the settings guide exactly as M³ does, in the reader's language, with its default, its choices and what it needs.
- 🛠️ **Documentation Website**: Keep readers in their own language when they follow a link from one page of the documentation to another, instead of sending them to the English page.
- 🛠️ **Zoom Meeting Manager**: When M³ can't tell the buttons apart on a participant's row in Zoom's participants list, to unmute them, mute them or lower their hand, keep the buttons it saw there, without the participant's name, in M³'s log and error reports, so a debug package shows what Zoom showed.
- 🛠️ **Zoom Integration**: On macOS, say when the system may be blocking the shortcuts M³ presses in other programs, such as Zoom's sharing shortcut, with where to allow it and a button to System Settings, instead of having nothing happen.
- 🛠️ **Shared Folder**: Move a meeting's folder in the shared folder, with everything in it, when the meeting's date changes, whether from a schedule change or a circuit overseer's visit, instead of leaving it under the old date and making another.

### 🐞 Bug Fixes

- 🐞 **Meeting Timer**: Keep the timer window in **Full screen** when M³ restarts, or when a screen is disconnected and connected again, if that's what was chosen, instead of going back to **Windowed**.
- 🐞 **Meeting Timer**: Show how far each part was over or under its time to the second in the meeting timing report, as the timer does, instead of rounding to the minute and calling a part that was up to 29 seconds over **On time**.
- 🐞 **Parts From Zoom**: Guard against the media display hiding again after the next song or the next part's media, when it wasn't shown again at the end of a part presented from Zoom.
- 🐞 **Media Fetching**: Guard against a meeting being shown as failed when its media was fetched but something added to it afterwards, such as a title, wasn't.
- 🐞 **Media List**: Show every paragraph number of a picture used for several paragraphs of the study, such as "5, 8, 12", instead of only the last one or none.
- 🐞 **Media Display**: Show the Chinese publication titles in **Exclude videos from these publications during the Congregation Bible Study** as plain text, instead of with the HTML code of their pinyin, and find them when their title is typed.
- 🐞 **Media Fetching**: Keep showing a publication's picture when the file M³ made from it is locked for a moment by another program, such as an antivirus, or can't be written again.
- 🐞 **Media Display**: Keep the media window in the list of windows Zoom can share on macOS when it's full screen.
- 🐞 **Media Import**: Guard against an unclear message when an added zip file is damaged or only partly downloaded: name the file, and say to copy or download it again.
- 🐞 **Media Display**: Keep the media window **Windowed** when M³ restarts, or when a screen is connected or disconnected, if that's what was chosen, instead of making it full screen on the other screen.
- 🐞 **Profiles**: Keep each profile's media in its own cache folder when switching between profiles, instead of carrying on with the previous profile's custom cache folder in one that has none, and guard against an error when switching while media is being fetched.
- 🐞 **Meeting Schedule**: Pick up a congregation's upcoming schedule change from the official website again, and set it in the profile with its date, so it doesn't have to be entered by hand on each computer.
- 🐞 **Meeting Schedule**: When checking for schedule updates while a schedule change is already set, say so with its date, instead of asking to check the internet connection and the congregation name.
- 🐞 **Pinyin Songs**: Guard against saving the usual version of a song in the pinyin song folder, under the pinyin song's name, when an added pinyin song's file is missing.
- 🐞 **Zoom Meeting Manager**: Keep muting and unmuting your microphone in Zoom when a screen share ends at that very moment, instead of showing an error.
- 🐞 **Zoom Meeting Manager**: Keep muting, unmuting and lowering the hands of participants on computers where Zoom adds a **Profile** button to their row in its participants list.
- 🐞 **Pinyin Songs**: Keep the pinyin toggle on when M³ is closed with it on and started again, instead of showing it as off while the pinyin songs are still in use. Keep it in step with each profile's media when switching profiles.
- 🐞 **Remote View**: Guard against Windows refusing to let other devices open the remote view through its firewall, on some computers, by asking it a second way.
- 🐞 **Privacy**: Keep the congregation's name, the computer's user name and the names of the user's files out of M³'s log, debug packages, error reports and performance information in two places they could still appear: the address used to look up the congregation's schedule, and the IDs of media items.
- 🐞 **Media List**: Keep each picture under its own meeting part when the meeting's media was saved by an earlier version of M³, instead of leaving it above the first part's title.

## v26.12.5

### ✨ New Features

- ✨ **OBS Studio and Zoom**: A new setting, **Share images via OBS Studio and videos via Zoom**, lets both integrations work together when both are set up: images are shown in Zoom through OBS Studio's image or media scene, while videos and other media are shared directly in Zoom and OBS Studio stays on its camera scene. It's off by default, under OBS Studio in Settings.
- ✨ **Remote View**: A new setting, **Always show raised hands as a list**, keeps the Zoom participants whose hand is raised in the numbered list beside the timer at all times, instead of the large yellow hand and names line, even without Focus layout or a picture or video. It's off by default, under Remote View in Settings.
- ✨ **Local Language Variant**: Use the regional version of a video when the official website has one, such as Canadian French for a French congregation in Canada. M³ uses it when it's as long as the usual version, since it's then the same film with its own soundtrack. If the length differs, it's a different film: M³ keeps the usual version and marks the video in the media list. That button opens a side-by-side comparison of both versions, with pictures taken from both at the same moments, to choose the one to use. The new **Local language variant** setting, under the media language, picks the variant from the computer's time zone and regional settings, without looking up its location. It's on for new profiles. Existing profiles keep it off, and M³ suggests it when their region has a variant. The video browser also marks the videos available in the local variant.
- ✨ **Meeting Timer**: A new setting, **Shorten a study that starts late**, counts the Congregation Bible Study and the Watchtower Study down to the time they were scheduled to end, so a study that starts late is shortened and the meeting can still end on time. A study is never given more than its planned time. It's off by default, under Meeting Timer in Settings.
- ✨ **Zoom Part Steps**: Add a **Hide media display** and a **Show media display** step to the media list for each part presented from Zoom. Click the first when the part starts, so the TV shows Zoom, and the second once it's over. When M³ asks before a meeting whether anyone will be on Zoom, answering **Yes** leads to a choice of parts, with quick picks for the usual parts and all student parts, and room for parts of your own. For a midweek part whose section has other parts, M³ asks which media go with it and puts its steps around them. The public talk's steps go after its opening song, around its media. The steps can be dragged anywhere, but a part's **Show media display** step always stays after its **Hide media display** step, and each shows what its click puts on the TV: the part's presenter in Zoom, or the media display. Parts are numbered as in the workbook. Change the parts any day from **Add media** › **Zoom part steps**, or go through the whole setup again for today's meeting from **Add media** › **Set up Zoom for remote participants**.
- ✨ **Debug Packages**: When something goes wrong, send M³'s developers a debug package from the About window: information about your system, M³'s log of its last 5 sessions, its settings and what it was doing. Choose which of these to send, and see exactly what each one holds first. M³ leaves out what could identify you or your congregation, such as names, notes, passwords and the names of your folders and files, and only the developers can see it. The package gets a short code: **Report the problem on GitHub** opens the bug report form with that code, M³'s version and your operating system already filled in. **Report a problem**, also in the About window, suggests sending a package first, once per session.

### 🛠️ Improvements and Tweaks

- 🛠️ **About**: Show the latest features in a cleaner, easier-to-read card that stays on each feature until you move to the next one, with bold text and code shown as such instead of their Markdown markers. Fade the bottom of a long description only while there's more to read, and shrink the card in a short window rather than scrolling the whole dialog.
- 🛠️ **Feature Suggestions**: Give the "Did you know?" window the About dialog's card style, with the same badge and the app's usual buttons.
- 🛠️ **Shared Folder**: Name each meeting's folder with its weekday after its date, such as `2026-12-27 Sunday`, so the folders are easy to follow and still sort by date. Folders named with just the date, or with anything else after it, keep working.
- 🛠️ **Meeting Checklists**: Align the items of the before and after meeting checklists to the left, for easier reading.
- 🛠️ **Zoom Meeting Manager**: Keep the warning that Zoom is older than the version M³ is tested with for Zoom 6 and older: M³ is tested with the newest release of each of Zoom's latest four minor versions, back to Zoom 7.0.
- 🛠️ **Documentation**: Add a page to try the Zoom setup for remote participants in a browser, from the question before the meeting to the **Hide media display** and **Show media display** steps in the media list, with a sample midweek and weekend meeting whose pictures and videos play on a drawn TV in the hall. It runs M³'s own windows, so it shows just what M³ does, and its link can be sent to anyone to show them how it works. Nothing in it is saved or sent anywhere.

### 🐞 Bug Fixes

- 🐞 **Zoom Meeting Manager**: Point the raised hands setting's description and the settings guide to the setup assistant's **Raise and lower my hand** step, where M³ learns how Zoom marks raised hands, instead of a button the settings don't have.
- 🐞 **Error Reports**: Keep the names of files, folders and Zoom participants, and web addresses M³ doesn't use itself, out of the steps that led up to an error in error reports.
- 🐞 **Media Fetching**: Keep a long meeting video that's played from the internet rather than downloaded in the media language when a secondary media language is set: its version in the secondary language could replace it. Keep a Bible passage's recording from being added twice in that case.
- 🐞 **Media Fetching**: Guard against picking the wrong video when the official website's list has more than one track for a media item with no track number: M³ skips that download instead. This could happen with an older S-34mp file for Public Talk 47.
- 🐞 **Meeting Timer**: Keep the timer panel in the main window above the action island, like the media list, so all of its parts and buttons stay visible.
- 🐞 **Media Fetching**: Keep the pictures and videos of the **Apply Yourself to the Field Ministry** part in their own section: one, like the picture for **What Would You Say?** in the week of December 14, 2026, could be listed under **Treasures From God's Word** instead. Keep the media of a section in the order of the workbook too: a picture of the workbook could come before the pictures of a publication referred to earlier in the same part. Weeks already loaded are corrected with **Refresh meeting media**.
- 🐞 **Media Fetching**: For congregations that include the media of the **Teaching** brochure, keep the media for the Bible reading's study point under **Treasures From God's Word**, where many weeks listed it under **Apply Yourself to the Field Ministry**: M³ finds where that section ends in each week's workbook, instead of taking it to be at the same place every week.
- 🐞 **Congregation Lookup**: Keep the profile's media language when M³ can't tell which one the congregation uses, and say so, instead of switching to English.
- 🐞 **Media Fetching**: Guard against publications that can't be read and media items with damaged information, so that one of them doesn't empty a whole meeting: M³ tries again, keeps the media the meeting already had, lists everything else and shows that something went wrong.
- 🐞 **Meeting Schedule**: Guard against meeting days and times that are missing or wrong on the official website: the profile keeps the ones it has.
- 🐞 **Downloads**: Guard against wrong file sizes in the official website's lists, which could make M³ download the same file again and again without ever using it.
- 🐞 **Songs and Videos**: Guard against songs and videos listed without a title or a file, so that one of them doesn't stop the search, the background music or the list of videos. When the official website answers without any songs, keep the ones already listed.
- 🐞 **Yeartext and Memorial**: Guard against a yeartext without text, and against Memorial dates that can't be read, including in an imported profile.
- 🐞 **Profiles**: If the saved profiles can't be read, keep a copy of them before anything replaces them.
- 🐞 **Media Display**: When a song or video stops because the computer's sound output keeps failing, say so, instead of ending it without a word.
- 🐞 **Downloads**: When M³ can't write to a publication's folder, check it again on the next try, such as with **Refresh meeting media**, instead of refusing to download anything to it until M³ restarts. If the disk is full, say so.
- 🐞 **Remote View**: Keep a long part name clear of the raised hands listed beside it in **Focus layout**, instead of letting it run over them and off the screen.
- 🐞 **Shared Folder**: Guard against reporting an error when a cloud-synced folder such as Google Drive's **My Drive** cancels a check of its folder mid-sync.
- 🐞 **Shared Folder**: Guard against leaving a temporary file in a meeting's folder, for everyone who syncs it, when a cloud-sync app such as Dropbox keeps M³ from saving the media order there.
- 🐞 **Media Calendar**: When an imported JWPUB file is damaged, incomplete, or not a JWPUB file, say so, with what to do, instead of skipping it without a word. Its error report includes why the file couldn't be read and its details.
- 🐞 **Zoom Meeting Manager**: When Zoom shows a join error instead of opening the meeting, the check before the meeting stops waiting at once and says so, instead of waiting 90 seconds and saying only that the meeting didn't open. When Zoom waits at its join preview, the check leaves 30 seconds to press **Join** in it, then says that Zoom is waiting there.
- 🐞 **Zoom Meeting Manager**: When the share window doesn't list M³'s media window, or doesn't select it, the check before the meeting reports how many entries Zoom showed, whether any matched M³'s window title and whether the media window was visible, and groups each case separately.
- 🐞 **Zoom Meeting Manager**: When the host isn't joined to computer audio, keep M³ from saying or reporting that it couldn't switch the host microphone for media: Zoom's share toolbar shows its **Join audio** button instead of the microphone's then.
- 🐞 **Zoom Meeting Manager**: When Zoom ignores the press of its share toolbar's microphone button even after M³ clicks it in the toolbar's window, M³ clicks it once more with the mouse before giving up.
- 🐞 **Zoom Meeting Manager**: Keep sharing M³'s media window with Zoom 7.3, whose share window lists only the first nine windows and keeps the others behind a button under them: M³ presses that button when the media window isn't among those listed.
- 🐞 **Zoom Meeting Manager**: Keep sharing M³'s media window when Zoom lists it far down its share window, as on a computer where many other windows were used since it opened: M³ scrolls down to it in one go, rather than giving up after a few turns of the wheel.
- 🐞 **Documentation**: Call the media language and the secondary media language by the names the settings show, rather than "meeting language" and "fallback language", in the settings guide, the FAQ, the About page and the user guide.
- 🐞 **Startup Files**: Keep M³ from leaving temporary files in its data folder each time it closes, while it saves the size and position of its windows. When it starts, M³ removes the ones left there before.
- 🐞 **JW Library Playlists**: Guard against a playlist with a long file name that M³ couldn't read on Windows, or whose pictures it couldn't preview, as with the Microsoft Store version: once its contents were unpacked, their full paths ran past the 260 characters Windows allows by default. Keep publications saved in a deeply nested folder readable too.

### 🔧 Chores

- 🔧 **Error Reporting**: When a Zoom action fails, or the Zoom check finds that Zoom doesn't work as learned, the report lists every visible Zoom window with its visible controls and their text, and the share picker's test sends what Zoom showed when it fails. M³ makes every effort to leave out anything personal: text inside lists (participants, chat, the windows offered for sharing) is left out, and long numbers such as meeting IDs, numeric passcodes and phone numbers are masked. The privacy policy says so.
- 🔧 **Error Reporting**: The Zoom helper logs each startup stage, and a report says when it timed out before printing anything, so a helper that never starts shows where it stopped.
- 🔧 **Error Reporting**: Report a publication folder that can't be used once per session, rather than once for each file queued to it.
- 🔧 **Builds**: Test builds package only Linux, so pull requests and master stay lighter. A release's macOS build uses a Groundbox runner only when GitHub's macOS runner fails, so a release can still finish.
- 🔧 **Zoom Meeting Manager**: Test changes to the Zoom Meeting Manager against the newest release of each of Zoom's latest four minor versions, not just the latest Zoom, as congregations don't all update Zoom at once.

## v26.12.4

### 🐞 Bug Fixes

- 🐞 **Media Languages**: Guard against broken entries in the official website's list of languages, which could stop the search in Settings and the search for a media language from working, or make the website button open the wrong page for congregations that use English.

## v26.12.3

### ✨ New Features

- ✨ **Correct Time**: If the computer's clock is 30 seconds to 15 minutes slow or fast, M³ now goes by the correct time, which it checks online by itself, and tells you so. The countdown to the meeting, the meeting timer, the background music, the Zoom automations and the remote view all follow it. The computer's own clock isn't changed. If it's further off, its date, time or time zone isn't set right: M³ then tells you so and goes by the computer's clock, as before. To always use the computer's clock, turn off **Correct the time when this computer's clock is wrong** in the **Global preferences**.
- ✨ **Languages**: M³ is now available in Japanese, Romanian and Swahili.

### 🛠️ Improvements and Tweaks

- 🛠️ **Settings**: Settings shared by all profiles are now marked **All profiles**, wherever they are: **Graphics acceleration**, the automatic and beta updates, the remote view's **Paired devices** and the Zoom Meeting Manager's **Window layout**. Changing one of them in a profile changes it for all of them. **Graphics acceleration** has also moved into the **Global preferences** card, and a search for "All profiles" finds them all.
- 🛠️ **Yeartext**: The yeartext and the logo on the media display now look exactly like JW Library's: the same text size, line spacing, color and width, and the logo the same size and in the same place. The text was a little bigger and the logo a little smaller and closer to the corner. A line of the yeartext too long to fit across the screen also no longer overlaps the next one when it wraps.
- 🛠️ **Meeting Timer**: The clock in the timer window and on the remote view can now leave out AM/PM and the seconds, for a shorter clock that's easier to read from a distance. Turn off **Show AM/PM on the clock** (shown when the clock uses 12-hour time) or **Show seconds on the clock** in the meeting timer settings. On the analog clock, the second hand goes away with the seconds. The part timer and the countdowns still show their seconds.
- 🛠️ **Meeting Timer**: The timer window's digits can now be as big as the window allows, so they're easier to read on a small screen or from a distance. In the meeting timer settings, set **Timer size** to **Fill the window**. It works for the time of day, the part timer and the countdown, and leaves room for the part's name. The other sizes are unchanged.
- 🛠️ **Meeting Timer**: The clock in the timer window and on the remote view can now show the seconds smaller and dimmer, raised beside the minutes, so that the hours and minutes stand out. Turn on **Show smaller seconds** in the meeting timer settings.
- 🛠️ **Meeting Timer**: With 12-hour time, the clock in the timer window and on the remote view no longer has a 0 before the hour: it shows 7:23 instead of 07:23, which also leaves more room for the digits. 24-hour time keeps its 0.
- 🛠️ **Media Fetching**: When a part's reference starts at the beginning of a chapter or article, like the Congregation Bible Study's "**gwt** book 26 ¶1-6" in January 2027, M³ now also includes the picture above the first paragraph, under the title, such as the portrait of the Bible writer that opens each chapter of the **God's Word Is Truth** book. M³ already did this for the **Enjoy Life Forever** book, the **Love People—Make Disciples** brochure and the **Bearing Thorough Witness** book, and now does it for any publication. A reference that starts after the first point of an **Enjoy Life Forever** lesson, like "**lff** lesson 20 points 2-3", no longer includes the picture at the top of the lesson.
- 🛠️ **Media Fetching**: For a publication a meeting part refers to, such as the book studied at the Congregation Bible Study or an older Watchtower article, M³ now downloads only its text and the pictures of the paragraphs referred to, instead of the whole publication with every picture in it. Over the English meeting workbooks from January 2025 to April 2027, that's about 225 MB downloaded instead of 1.3 GB, and about 330 MB of disk space instead of 4 GB. If a publication can't be downloaded that way, M³ downloads all of it, as before. The workbook and the Watchtower study edition themselves are still downloaded whole.
- 🛠️ **Cache Management**: Clearing unused files from the cache now keeps the **God's Word Is Truth** and **Walk Courageously With God** books, studied at the Congregation Bible Study for months at a time, as it already kept the **Enjoy Life Forever** book. It could delete them whenever none of the weeks M³ had loaded used them, and M³ then downloaded them again in full.
- 🛠️ **Cache Management**: Clearing unused files from the cache now also removes Watchtower and Awake! issues dated more than a year ago that none of the weeks M³ has loaded use. Every issue used to be kept forever, so the cache kept growing with each month's Watchtower and with the older issues the workbook cites, most of them only once. An old issue that's cited again is simply downloaded again.
- 🛠️ **Zoom Meeting Manager**: If the Zoom meeting closes while M³ is sharing media in it (Zoom closed, its connection dropped, or the meeting was ended), M³ now says so, so that it can be rejoined in Zoom. It used to say instead that it couldn't unmute the host microphone after the media, with no meeting left to unmute it in.
- 🛠️ **Zoom Meeting Manager**: M³ now warns you 10 minutes before a meeting if no Zoom meeting is open on the computer, with a button to open it. Without one, M³ can't get Zoom ready or share media in it, and nothing said so. The warning closes by itself once the Zoom meeting opens, or when the meeting starts. It only shows when M³ has something to do in Zoom, and not while the Zoom automations are paused.
- 🛠️ **Zoom Meeting Manager**: With **Auto-launch Zoom meeting before meetings** on, M³ now tries again if Zoom didn't open the meeting, because it was still starting or updating, for example: up to three times in all, 5 minutes apart. It used to try only once. If someone closes the meeting after it opened, M³ still leaves it closed.
- 🛠️ **Zoom Meeting Manager**: If the Zoom meeting wasn't open yet when the meeting started, M³ now still applies the settings for during the meeting when it opens in the first 5 minutes. It used to leave them off for the whole meeting, so participants weren't muted.

### 🐞 Bug Fixes

- 🐞 **Media Fetching**: When two parts of a meeting referred to the same publication, its pictures could be listed twice, like the 9 pictures of the **Love People—Make Disciples** brochure's appendix that two field ministry parts refer to in the week of January 4, 2027. Each picture is now listed once, with the first part that refers to it, and weeks already loaded are cleaned up the next time M³ checks for media. Such a week was also fetched again every time M³ checked for media; it no longer is.
- 🐞 **Media Fetching**: If the copy M³ keeps of a publication's download details got damaged on disk, such as after a power cut, M³ could miss that publication's media for up to a day, even after a restart, because it read the same damaged copy every time. M³ now gets a fresh copy from the official website when the one it kept can't be read.
- 🐞 **Cache Management**: Clearing the cache while M³ was still checking for the meetings' media could delete files M³ was about to read, and a publication's media could then be missing from the meetings. M³ now finishes checking for media before it clears the cache, and shows how far along it is meanwhile. **Cancel** still works while it waits. If it's time to check for media while the cache is being cleared, M³ clears it first.
- 🐞 **Zoom Meeting Manager**: A Zoom meeting ID typed in Settings with its spaces or dashes, like **123 4567 8901**, or pasted as the meeting's invitation link, didn't open the meeting. M³ passed it to Zoom as it was typed. Zoom then said the meeting ID was invalid or, given an invitation link, did nothing at all and greyed out its **Join** and **New meeting** buttons until it was restarted, so the meeting couldn't be joined from Zoom either. The check before the meeting then reported that the meeting didn't open and paused the Zoom automations. M³ now reads the meeting ID out of what was typed, as the setup assistant already did, and only ever passes Zoom the ID itself. A meeting ID setting with no meeting ID in it at all, such as a personal link's name, is cleared, so M³ asks for the meeting ID as it does when none is set, and Settings no longer saves such a value.
- 🐞 **Zoom Meeting Manager**: After a video or audio file shared in Zoom, the host microphone could stay muted, and M³ said it couldn't unmute it: Zoom now and then ignores the press of its share toolbar's microphone button, even when M³ presses it a second time. M³ now makes that second press another way, which the share toolbar also takes, whether Zoom shows or hides it. And if the microphone is still muted when the share ends, M³ unmutes it once more from Zoom's meeting window.
- 🐞 **Zoom Meeting Manager**: After a video or audio file shared in Zoom, the host microphone could stay muted and Zoom could go on sharing, with M³ saying it couldn't unmute the microphone. While Zoom shares, it hides its meeting window, and a few seconds after the mouse leaves its share toolbar, it hides that too, unless **Always show meeting controls** is on or its floating controls were hidden. With annotation turned off in Zoom, or the share paused, nothing of the meeting or of the share was left showing, and M³ took that for a meeting that had closed. M³ now recognizes the share by Zoom's hidden meeting window, so it unmutes the microphone and stops the share as usual.
- 🐞 **Zoom Meeting Manager**: While media was shared in Zoom, M³ could fail to mute or unmute the host microphone, and then said so. With Zoom's share toolbar at the top of the screen, where Zoom puts it by default, Zoom folds the toolbar up into its **You are screen sharing** bar for a few seconds while it shows the share's preview, and its buttons can't be pressed while it's folded. M³ now unfolds it first, without moving the mouse.
- 🐞 **Zoom Meeting Manager**: Stopping a share in Zoom could now and then fail, with M³ saying that Zoom was still sharing. From time to time Zoom folds its share toolbar up into its **You are screen sharing** bar, which moves the **Stop share** button, and M³ pressed it again where it had been. M³ now looks for the button again before each new try.
- 🐞 **Zoom Meeting Manager**: M³ sometimes couldn't tell which version of Zoom was running. Zoom runs several processes at once, and M³ gave up as soon as it couldn't read one of them, such as one that was just starting. It could then miss that Zoom had been updated, after which it checks everything again before the meeting. M³ now reads the version from any of them it can.
- 🐞 **Zoom Meeting Manager**: For a profile where the setup assistant hasn't learned Zoom's microphone buttons yet, M³ no longer tries to mute the host microphone for each video, only to warn that it couldn't. It leaves the microphone as it is, as the meeting settings already do, until the setup assistant is done.
- 🐞 **Zoom Meeting Manager**: With no Zoom meeting ID saved in Settings, M³ only tested Zoom before a meeting if the Zoom meeting was already open when it first looked, an hour and a quarter before the meeting or when M³ started. If you opened the Zoom meeting later, it was never tested that day. M³ now waits until you open it, then asks whether it may test Zoom.
- 🐞 **Zoom Meeting Manager**: When nobody answered M³'s question before a meeting about testing Zoom, the Zoom display question waited until about 7 minutes before the meeting, and held back today's song check and the other screens that open by themselves. They now open once the question about testing Zoom has closed unanswered, and M³ still asks that one again later.
- 🐞 **Meeting Timer**: During the countdown to the meeting, the timer window showed some garbled text over the start of **Meeting starts in**. It was the name of a clock icon, which now shows instead.
- 🐞 **Remote View**: A video shown again, or one just as long as the video before it, stayed an empty square on an iPhone or iPad, while pictures still showed. M³ didn't pass on a video's length when it was the same as the last one's, and the device took a video it didn't know the length of for one that had already ended, so it never started it. M³ now passes on every video's length, and the device plays a video whose length it doesn't know yet.
- 🐞 **Remote View**: On a phone held sideways, the raised hands and the timer could cover part of the picture or video, and the timer could show the time without the part's name. Everything beside the picture or video now fits in the room the phone leaves around its notch, and the part's name always shows. When the phone is short of room for the word above the time, that word is left out: overtime still shows in red with a + before the time, and a paused timer still blinks.
- 🐞 **Remote View**: On a computer with a Windows account for each congregation, a tablet or TV box paired with the M³ of one account was forgotten by the others: each new pairing replaced the last one, so the other accounts asked for a code again. A device now stays paired with every account's M³ it was paired with. A device that already had to be paired again needs to be paired once more with the account that forgot it.
- 🐞 **Media Preview**: In the full-size preview, the progress bar of a video shown again, or of one just as long as the video before it, stayed empty. It now fills as the video plays.
- 🐞 **Linux**: M³ crashed as soon as it started on computers with an older or entry-level processor, such as older Intel processors and many Celeron, Pentium and Atom ones. The part of M³ that sends keyboard shortcuts was built for newer processors only, and it also needed a recent version of Linux (newer than Ubuntu 22.04 or Debian 12). M³ now uses a version of it that runs on any 64-bit processor and on those older versions of Linux too.
- 🐞 **Graphics Settings**: On some Windows computers with **Graphics acceleration** set to **Software UI, hardware video**, the whole desktop could glitch during a Zoom meeting with many participants: the taskbar, menus and window frames disappeared, windows flickered without their frames, and the mouse pointer stopped moving on screen. M³ let the graphics card put its videos straight on the screen, as Zoom does with the participants' videos, and some older graphics drivers fail when too much goes on screen that way. In that mode, M³ now gives Windows each of its windows as one finished picture, and still decodes videos on the graphics card.
- 🐞 **OBS Studio**: With **Remember previously used scene** on, after you switch between two profiles that point to their OBS Studio scenes differently (one set up with an older version of M³, for example), M³ could fail to switch back to the stage scene after media and report an error. The scene it remembered came from the other profile, and M³ sent it to OBS Studio the way the current profile's scenes are set. It now sends it the way it was remembered.
- 🐞 **Windows**: If Windows' **Run this program as an administrator** setting got turned on for M³ while it was open, songs and videos stopped playing, and the next time M³ started, it closed and started again over and over. M³ can't run with that setting. It now keeps playing media when the setting is turned on while it's open. When it starts with the setting on, it says how to turn it off.
- 🐞 **Graphics Settings**: On a computer where the graphics can't start at all, M³ no longer starts itself again without end. It still starts itself again when that gets it to a safer **Graphics acceleration** mode.

### 🔧 Chores

- 🔧 **Privacy**: When M³ opened the Zoom meeting by itself before a meeting, it wrote the meeting ID in its log, which an error report sent afterwards could include. It no longer does, as the privacy policy says.
- 🔧 **Error Reporting**: A language's font that the computer can't download, on a network that blocks its server for example, is no longer reported as an error. One the server answers with an error for, such as a missing file, still is, with what the server answered. A failure to switch the Zoom host microphone for media is no longer reported when the meeting has closed or Zoom's microphone buttons aren't learned yet, and M³'s Zoom helper now says when it's missing those buttons' names, instead of that it couldn't find the share toolbar's microphone button.
- 🔧 **Error Reporting**: M³ no longer opens Zoom's audio menu once a session, after it starts sharing media, to report where Zoom offers its **Original sound for musicians** option. The reports have shown where current versions of Zoom have it.
- 🔧 **Error Reporting**: When M³'s Zoom helper runs into an error it didn't expect, the report now names it the same way whatever the language of Windows, so one problem is no longer reported separately for each language, and says where in the helper it came from. The report of a failed Zoom action also says how long the action ran, how quickly Zoom was answering, and which of Zoom's windows were open when the action started, so a window or a poll that opened meanwhile shows.

## v26.12.2

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom Meeting Manager**: When a profile with the Zoom Meeting Manager turned on opens without M³ knowing Zoom's microphone and camera buttons, such as settings brought over from another computer or a setup assistant left halfway, the setup assistant now opens by itself. Until then, M³ couldn't switch your microphone or camera, nor test Zoom before the meeting, and only the Zoom popup said so. If you close the assistant, it doesn't open again for that profile until M³ restarts.

### 🐞 Bug Fixes

- 🐞 **Zoom Meeting Manager**: With Zoom 7.2, the setup assistant's checks could keep asking to open the participants panel, even with it open, and asking which button opens it after you'd already picked one. Zoom moves its **Participants** button between its toolbar and its **More** menu as it's used, and the two don't have the same name in every language: in French, **Participant·es** in the toolbar, **Participants** in **More**. M³ learned one name in place of the other, then couldn't find the button where Zoom had moved it. It now remembers both, and finds the button wherever Zoom puts it.
- 🐞 **Zoom Meeting Manager**: With the raised-hand alert on, M³ could open Zoom's **More** menu over and over while it couldn't find the participants panel's button there, or type Zoom's Alt+U shortcut into whatever window was in front. It now only opens the panel with a button it knows, never types into another window, and leaves **More** alone for a while once the button isn't in it.

## v26.12.1

### ✨ New Features

- ✨ **Media Notes**: A new setting, **Notes on media items**, lets you add a short note to any media item from its menu, such as the word or phrase the speaker will use as the cue to show a picture or a video during the public talk. The note shows under the item's name, in smaller italic text, with the whole note when you point at it, and the media list's search finds it too. It's only for you, in M³: it's never shown on the media display or the remote view, never used for the names of exported files, and never included in error reports, and the item keeps its own name. Notes stay with their items when they're moved, sorted, or fetched again, and turning the setting off only hides them. It's off by default, under Interface & Shortcuts in Settings.
- ✨ **Zoom/Pan**: Two new settings help move a zoomed-in image exactly sideways or up and down, which is easy to miss when dragging its thumbnail, especially once it's zoomed in a lot. **Show arrows on zoomed-in images** brings back the arrows at the top of a zoomed-in image's thumbnail, alongside dragging: click one to move a little, or hold it down to keep moving, with the mouse or a finger. With **Hold Shift to move zoomed-in images in a straight line**, holding Shift while dragging the thumbnail moves the image only the way you're dragging it the most. Shift + click still selects a range of media items, and Shift + mouse wheel still zooms. Both are off by default, under Interface & Shortcuts in Settings.
- ✨ **Undo in the Media List**: A new setting, **Undo changes to the media list**, makes hiding, deleting and moving media items easy to take back, for example after a wrong click during a meeting. After each of these changes, M³ shows an **Undo** button for a few seconds, and Ctrl+Z (Cmd+Z on a Mac) undoes the recent changes one at a time, up to the last 20, until another day or profile is shown. Moving includes a new order, by dragging or with **Move up**/**Move down**, **Move to section** and **Reset order**. In text fields, Ctrl+Z still undoes typing. It's off by default, under Interface & Shortcuts in Settings.
- ✨ **Prepare Media**: A media item can now be made ready in M³'s main window before anyone sees it. **Prepare**, in the menu of each video, audio file and picture, and the duration on a video's or audio file's thumbnail open it in a view of its own, marked as not live with a dashed green frame, where nothing reaches the media display. It replaces the window for setting custom start and end times. A video plays there without sound, with a time bar and buttons (or the ← and → keys) to go back or forward one frame at a time. Its start and end are set by dragging the handles of a green bar (the picture follows them), with **Start here** and **End here**, or by typing exact times, and the view shows how long it plays on screen. A picture can be zoomed into and moved around there, larger than on its thumbnail, which follows, with the pan arrows and Shift-dragging of the new Zoom/Pan settings when they're on. Changes apply right away, and **Undo changes** puts back what the item had when the view opened. **Show on screen** then shows the item, as its play button does.

### 🛠️ Improvements and Tweaks

- 🛠️ **Graphics Settings**: The single **Disable hardware acceleration** switch is now a three-stop, machine-wide **Graphics acceleration** setting: **Full acceleration** (default), **Software UI, hardware video**, which draws the interface on the CPU while video decoding and presentation stay on the GPU, and **All software** as a last resort. Changing it asks to restart M³, and the settings show which mode is active and which one the next launch will use, with a **Show graphics status** panel for diagnostics. Profiles that had hardware acceleration turned off move to **Software UI, hardware video**, and a one-time notice asks to restart and explains how to switch to **All software** if the graphics problems return. After a graphics crash, M³ now steps down one mode at a time instead of jumping straight to all software, and the next launch offers to keep that safer mode or try software UI.
- 🛠️ **Media Preview**: In the software graphics modes, the media preview is lighter on the computer. With **Software UI, hardware video**, when the graphics card decodes video, the preview plays the video itself on the graphics card instead of copying the media window's picture, which takes less of the processor. With **All software**, the preview shows at most 15 frames a second and is at most 720 pixels wide, even full size, without a **High quality** button: a bigger or faster preview made the media window itself skip frames. In both modes, when the preview can't copy the media window's picture, it plays the video itself instead of redrawing it frame by frame, which took far more of the processor. In every graphics mode, the rest of M³'s window behind the full-size preview is now darkened instead of blurred: the blur was redrawn for each frame of the preview, and that made the media window skip frames, sometimes most of them.
- 🛠️ **Remote View**: Videos on the remote view now keep in step with the media window more closely and more smoothly. The tablet or phone allows for the network's delay, for M³'s own, and for how long it takes it to move to another point in the video, so it shows the same moment as the TV. Once it's a tenth of a second off, it catches up by playing a little faster or slower (by 3, 6 or 10%) until it's back in step, and from half a second off it moves straight there. It changes its speed or moves at most once a second, instead of changing its speed several times a second, and no longer waits up to 5 seconds before moving. When a video starts, resumes or is moved in M³, even by less than a second, the device follows at once, instead of starting up to half a second behind and taking several seconds to catch up. A video about to start no longer shows as paused for a moment, and pausing a video no longer makes the device's copy jump back and then forward again. A trimmed video now stops at its trimmed end on the device too, with its time left counted to that end, and a video on repeat starts again on the device at the same time as on the TV, from its trimmed start.

### 🐞 Bug Fixes

- 🐞 **Media**: A media file that can't be read because Windows gives an error it can't name, such as a OneDrive file that won't come down or one that security software blocks, now shows the notice that it can't be opened instead of being reported as a problem in M³.
- 🐞 **Media Display**: Each video or audio file played used to leave a loop running in the media window, which kept sending the playback position to the main window until M³ was closed. After a few files, the main window got several of these updates every second, and worked harder and harder as the meeting went on. Now only the file that's playing sends its position, and nothing does once it's stopped.
- 🐞 **Media List**: While a video or audio file played, every item in the media list checked again whether it needed converting each time the playback position changed, several times a second, which kept the computer busy for nothing (more so with long media lists). They now only check again when something about the conversions changes.
- 🐞 **Meeting Media**: The explanation of **Delete selected media elements**, and the question before deleting a media item, no longer say that its file is deleted from the computer. Deleting only takes media you added off the day's media list: your own files stay where they are, and M³ clears its copies by itself once the week is over.
- 🐞 **Media List**: When you point at a media item, its drag handle and **…** button are now the same color as its name, so they're clearly visible. On a selected item, the blue highlight made them hard to see, especially while pointing at it, and in the dark theme they all but disappeared into it.
- 🐞 **Remote View**: At the end of a video, the tablet or phone could start it again from the beginning, over and over, until M³ moved on. It now stays on the video's last frame.
- 🐞 **Remote View**: After a short loss of connection (a Wi-Fi blip, M³ restarting), the device could show only the video's title, without the video, until the next media item. It now keeps playing the video through the interruption, and loads it again once M³ is back if it needs to. When M³ took more than a couple of seconds to come back, the device stayed on "Reconnecting…" until the page was reloaded: it now keeps trying until M³ answers. A device that went to sleep with the remote view open also notices that its connection was lost, and connects again.
- 🐞 **Remote View**: On an iPhone or iPad, a video that the device doesn't load in advance now starts playing. When the device won't start a video by itself (in Low Power Mode, for example), the remote view now shows **Tap to play** over it instead of a still picture.
- 🐞 **Remote View**: With **Focus layout** turned off, a raised hand showed the big hand and the person's name right over the picture or video on the device, making both hard to see. Pictures and videos are always shown the focus layout's way, so the raised hands are now listed beside them, as in that layout.
- 🐞 **Meeting Timer**: In the circuit overseer's week, the Watchtower Study was planned for an hour instead of 30 minutes. Its length showed 60 minutes in the timer's parts list, counting up only went into overtime after an hour, and the remote view's ring went by the hour too. It's now planned for 30 minutes everywhere, and changing its length changes the shortened study.
- 🐞 **Meeting Timer**: When a timer button is too narrow for its label to fit beside its icon, such as **Stop** or **Next part**, the label goes under the icon, and the icon was then slightly to the left. It's now centered.
- 🐞 **Zoom Meeting Manager**: When someone was in the meeting by phone, M³ stopped at Zoom's audio window instead of joining computer audio. Zoom then opens that window on its **Phone call** tab, which has no button to press: M³ now switches it to **Computer audio** first, and presses **Join with computer audio**, never **Already joined by phone**.
- 🐞 **Zoom Meeting Manager**: With Zoom 7.2.5, the setup assistant couldn't learn how Zoom shows a raised hand: it raised your hand, then couldn't lower it and left it up. Zoom's hand button moves a little when its name changes from **Raise hand** to **Lower hand**, and M³ looked for it in the exact same place. It now finds it, and lowers your hand again.
- 🐞 **Zoom Meeting Manager**: While your own hand was raised, M³ warned that a Zoom window was open and might get in its way. That window was the small **Lower hand** button Zoom shows above its toolbar while your hand is up. It doesn't get in the way of anything, and M³ no longer warns about it.

### 🔧 Chores

- 🔧 **Localization**: The buttons on the documentation's home page in Portuguese (Portugal) now open its Portuguese (Portugal) pages instead of the English ones. The automated Crowdin repair didn't recognize that language's folder, so every translation update put the English links back.

## v26.12.0

### ✨ New Features

- ✨ **Remote View**: The timer remote is now the remote view, with a section of its own in Settings. Besides the timer, it can show the countdown to the meeting (from the meeting schedule), the names of Zoom participants who raised their hand, and, in beta, the pictures and videos the media window shows (the device plays them itself, muted and in step with M³, with the time left in videos), each with its own switch. It keeps the device's screen on, unless **Keep the screen on** is turned off in M³, and is black, whatever colors the timer window uses. A tablet or phone now has to be paired before it can see anything: scan the QR code M³ shows, or open the address and type the 6-digit code, which changes every minute and only works while M³ shows it. Paired devices are remembered, can be renamed or forgotten, and a new remote view button on the action island shows whether one is connected and opens its popup, with the QR code, the code and the paired devices. On meeting days, M³ opens that popup by itself after the Zoom steps and the song check, until a paired device connects. Profiles that used the timer remote keep it on, on the same port; their tablet pairs once.

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom on the TV**: With the Zoom Meeting Manager on, when you answer **Yes** to the question about Zoom on the TV while Zoom shows the meeting in a single window, M³ now says so first, and how to turn on Zoom's **Dual window**, which shows the participants in a window of their own that M³ puts full screen on the TV. Once it's on, **Check again** goes on with the setup. **We won't use Dual window for now** goes on with you putting Zoom's meeting window on the TV yourself, which isn't the recommended setup: it's more for the operator to handle, and more distracting for the audience.
- 🛠️ **Zoom Meeting Manager**: M³ now notices a raised hand within a second, instead of up to 4 seconds later. Once it has found Zoom's participants list, it reads it in about a hundredth of a second, instead of looking through all of Zoom's meeting window each time, so reading it every second doesn't slow Zoom down.
- 🛠️ **Media Preview**: While a video plays, the media preview now shows every other frame of it, evenly spaced (12 frames a second for most videos, 15 for 30 fps ones), instead of every frame. Motion still looks smooth in the preview, and it takes noticeably less of the computer's processor. When the preview is shown full size, a **Preview: Low quality** button in its corner switches it to **High quality**, every frame, for that video. Each video, and each time the full-size preview opens, starts in low quality again.
- 🛠️ **Remote View**: In the remote view's popup, the line saying M³ is ready for a new device now lines up with the paired devices above it. Once a device is paired, it says "Ready to pair another device…" instead of "Waiting for a device…", which read as if M³ were still waiting for the devices listed.

### 🐞 Bug Fixes

- 🐞 **Zoom Meeting Manager**: With Zoom's **Dual window** on, M³ now mutes the host microphone while it shares a video or an audio file, and unmutes it afterwards, instead of saying it couldn't. While sharing, M³ also no longer takes Zoom's second window for its meeting window, so its window layout no longer moves the second window to where the meeting window goes.
- 🐞 **Zoom on the TV**: While M³ shares media in Zoom, Zoom moves its second window off the TV, onto the main screen (sometimes full screen there), and left it there once the share was over. When M³ put that window full screen on the TV before the meeting, after **Yes** to the question about Zoom on the TV, it now puts it back there as soon as its share is over, and again whenever you hide the media display, without moving the mouse.
- 🐞 **Meeting Media**: When some of a publication's images went missing from M³'s cache folder, those images couldn't be shown in the meetings that use them, and M³ never got them back, even after a restart. M³ now notices that files are missing from a publication it already has and extracts them again.
- 🐞 **Zoom Meeting Manager**: Raised hands are now read during a share whenever the raised-hand helper is on. Zoom hides its meeting window while you share, participants list included, and M³ only read the list there if the window layout had opened it beside the share: it now opens it from Zoom's share toolbar itself when it isn't open. While Zoom switches windows, as a share starts or stops, the hands already raised now stay shown instead of disappearing until the list could be read again.
- 🐞 **Zoom Meeting Manager**: To share media, and in its check before the meeting, M³ now presses Zoom's **Share** button instead of typing Zoom's share shortcut (Alt+S) when you haven't picked a Share button in the Zoom setup assistant. The typed shortcut only worked when Windows let Zoom come to the front: otherwise Zoom's share window never opened, and the check paused the Zoom automations.
- 🐞 **Remote View**: Of the addresses listed in Settings to open the remote view on a tablet or phone, the first is now always the one this computer is on the network with, instead of sometimes a virtual adapter's (WSL, a virtual machine, a VPN), such as one simply named "Ethernet".
- 🐞 **Setup Wizard**: When M³ was closed while a new profile was being set up (on a Mac, closing its window was enough), the half-set-up profile opened on the settings the next time, as if setting it up were over, and the setup wizard never came back. Opening that profile now goes back to the setup wizard until it's finished. On its last step, **Media playback** also goes to the settings first if a required setting is still missing. Creating a new profile in the profile picker during the setup, or picking another profile still to be set up, now starts setting up that profile, once you've confirmed leaving the setup in progress, instead of the setup wizard carrying on where it was.
- 🐞 **Media Display**: Moving a paused video or audio file back to its very start with the time bar now takes it there. Before, the media stayed where it was, or stopped just short of the start, while the time bar showed the start. Moving it to a place it had already been moved to before also works again. A paused video on the remote view now follows every move, including ones of less than a second.
- 🐞 **Meeting Media**: **Hide from media list** in a group's menu (a right-click on the group's header, or its **…** button) now hides the group. It did nothing before, unless each of its items had been hidden one by one.

## v26.11.7

### 🐞 Bug Fixes

- 🐞 **One Thing at a Time**: After the question about Zoom on the TV, the song check, feature suggestions and the other screens M³ opens on its own no longer open under the tour of the buttons that show Zoom on the TV. They now wait until the tour, and the screen that says everything's ready, are over.

## v26.11.6

### ✨ New Features

- ✨ **Zoom on the TV**: Before each meeting, M³ now asks whether any of the day's parts will be presented by someone on Zoom (at the weekend meeting, whether the speaker will be on Zoom). If so, it helps you get the Zoom window ready on the TV, so everyone in the hall can see them when it's time for their part: it hides the media display for a moment so you can check that the Zoom window is on the TV and fills the whole screen, says how to make it full screen if it doesn't, shows the media display again on top of the Zoom window, points out the buttons that hide and show it when it's time to show the Zoom window, then tells you when everything's ready. With the Zoom Meeting Manager turned on, M³ also moves Zoom's second window to the TV and makes it full screen itself. To stop the question, choose **Don't ask me again**, or turn off **Help set up Zoom for remote participants** in Settings, under Congregation Meetings.
- ✨ **Song Check Before the Meeting**: On a meeting day, M³ now checks the day's songs once its media are in, and again whenever they change, until the meeting starts. If a song is in the meeting more than once, if the weekend meeting has no song for the public talk yet, or if, during the circuit overseer's visit, the song after his talk hasn't been added yet, it says so on a screen over the whole window. From there, **Show me** goes to the song, **It's on purpose** and **There's no public talk this week** stop it from asking about that for the day, and **Add the song** opens the song picker for that part of the meeting. The screen stays until you answer it, even if the meeting starts. After **Later**, it asks once more 5 minutes before the meeting if something still isn't fixed. Adding a song that's already in the meeting now asks first, and the warning about songs that appear more than once now also shows for the midweek meeting.
- ✨ **Counsel Timer**: A new setting, **Time counsel separately**, times the minute of counsel after the Bible reading and each Apply Yourself to the Field Ministry part as a part of its own, listed under the part it follows. **Next part** goes from the student's part to the counsel, then on to the next part, so the chairman can see how much of the minute is left, while the student's own time is still recorded for the timing report, where the counsel gets a line of its own. The meeting's schedule, planned start times and ahead/behind indicator stay the same. It's off by default, under Meeting Timer in Settings.

### 🛠️ Improvements and Tweaks

- 🛠️ **Circuit Overseer's Visit**: The reminder to add the date of the circuit overseer's next visit now has **Remind me in a month** and **Dismiss for 6 months** buttons, for when the date isn't known yet. Closing it with its × keeps it quiet until M³ is restarted, instead of it coming back each time you switch congregations.
- 🛠️ **Memorial**: From January 1 to April 20, M³ now reminds you to add the date of the Memorial when it isn't set, with the same buttons. M³ fills in that date by itself when it can, so the reminder only shows when it couldn't. Once the Memorial's week is over, its date is replaced with next year's if it's known, or cleared, instead of staying in Settings. A date you entered yourself is no longer replaced before its week is over.
- 🛠️ **Media Groups**: When you point at a group of media items, its header now shows a **…** button like a single media item's, instead of up and down arrows that looked just like the arrow that opens the group. Its menu has **Move up** and **Move down**, the sections to move the group to, and **Hide from media list**. These buttons no longer sit on top of a long title, and they no longer stay on screen after you click the header to open or close the group. A group can now be dragged from anywhere on its header, and its drag icon follows the **Show drag handle on media items** setting, like media items.
- 🛠️ **Zoom Meeting Manager**: When M³ mutes the host microphone while it shares a video or an audio file in Zoom, it now mutes it 5 seconds after the media starts playing, and unmutes it 10 seconds before the media ends (for a trimmed video, before its trimmed end), or as soon as the media is stopped. While the media is paused, the microphone is unmuted, and it's muted again when the media resumes. Before, it stayed muted from just before the media started until after it ended, pauses included. Media that plays for less than 30 seconds (for a trimmed video, its trimmed part) leaves it on throughout, and media set to repeat keeps it muted until it's stopped.
- 🛠️ **Meeting Timer**: Custom parts can now be deleted from the timer panel in the main window, with a delete button on their row. Before, only the timer popup could delete them. As in the popup, the part being timed can't be deleted, and neither can the last part of a day without a meeting.
- 🛠️ **Meeting Timer**: On a midweek meeting day, starting a part now first asks how many Apply Yourself to the Field Ministry and Living as Christians parts the meeting has, if that hasn't been chosen yet, wherever the timer is started from: the timer popup, its quick controls or the timer panel. It asks once for each meeting. The part is timed from the moment you started it, not from when you answer, and durations you already changed by hand stay as they are if the number of parts stays the same.
- 🛠️ **Meeting Timer**: The timer panel in the main window now has an **Export PDF report** button, next to **Reset all timings for this day**, like the timer popup.
- 🛠️ **Zoom Meeting Manager**: When M³ can't do something in Zoom that then has to be done by hand (share the media, stop sharing, unmute the host microphone after the media, or apply Zoom's settings when the meeting starts), its message now stays until you close it, instead of disappearing after 5 seconds. Its warnings, such as when no Zoom meeting is open to share the media in, now stay for 15 seconds.
- 🛠️ **Zoom Check Before the Meeting**: When the check finds a problem, M³ now says so on a screen over the whole window, right after the check, instead of a notification at the top that was easy to miss. It offers **Test again** (or **Open setup assistant** when Zoom's buttons changed), or to go on without the Zoom automations for this meeting, after a confirmation. The question asking whether M³ may test Zoom no longer opens over another question or a tour, and the question about Zoom on the TV now waits until the check is done.
- 🛠️ **Missing Dates**: When the date of the circuit overseer's visit or of the Memorial isn't set, M³ now reminds you on a screen over the whole window, with both dates together when both are missing, as long as no meeting is about to start. Shortly before a meeting, or right after setting up a profile, the reminder is still a notification.
- 🛠️ **One Thing at a Time**: What M³ opens on its own (Zoom's questions, the song check, the missing-dates reminder, the quick-start tour, feature suggestions) now waits for whatever is already on screen and shows one at a time, the most important first, instead of opening over one another. Before a meeting, Zoom comes first, from start to finish: the Zoom check and its result, the Zoom settings applied before the meeting, then the question about Zoom on the TV. Only then does the song check show, instead of in the middle, where the Zoom window or the screen M³ shows while it operates Zoom came over it. Notifications no longer show on top of a screen over the whole window, such as the song check, or of a tour: they wait until it closes, and those that only said what M³ did are left out if that was more than a minute earlier. A raised hand in Zoom still shows right away.
- 🛠️ **Snap Store Version**: The Snap Store version of M³ can't use folders on USB drives and other disks, or keep the OBS Studio password encrypted, until you allow it to. When it can't, M³ now says so when it starts, with the command to run in a terminal and a button that copies it. The password is only brought up if you use OBS Studio. Choose **Don't remind me** to stop the reminder. In Settings, the warning that the OBS Studio password is stored as plain text now gives that command too.
- 🛠️ **Timer Remote**: The addresses to open the timer page on a tablet or phone are now also listed in Settings, under the timer remote's port, with a copy button. On Windows, when Windows Firewall would keep other devices from opening the page, M³ says so there and in the timer popup, with an **Allow in Windows Firewall** button that lets the page through after Windows asks for an administrator's permission, then checks that it worked. The Microsoft Store version allows it when it's installed.

### 🐞 Bug Fixes

- 🐞 **Setup Wizard**: On a computer set to Chinese, M³ now starts in Chinese (Simplified) when you set it up, instead of in English. It still starts in English when the computer uses traditional Chinese characters.
- 🐞 **Zoom Meeting Manager**: The screen that shows while M³ operates Zoom now covers the whole M³ window, instead of a band across its middle.
- 🐞 **Yeartext Preview**: In December, the question offering to preview next year's yeartext no longer comes back, piling up, each time you switch congregations or M³ reconnects to the internet. After **Later**, it asks again the next time M³ starts. It also no longer shows from shortly before a meeting until the meeting ends.
- 🐞 **Low Disk Space**: While media is downloading, the low disk space warning now shows at most every half hour, instead of every 2 minutes.
- 🐞 **Folder Warnings**: The warning "There was an error writing to one of the configured paths" no longer shows twice at once.
- 🐞 **Setup Wizard**: While setting up a new congregation profile, choosing another profile from the side menu and confirming that you want to leave now deletes the unfinished profile, instead of the one you chose. The confirmation also shows in front of the list of profiles instead of behind it, and choosing to stay brings you back to setting up the new profile.
- 🐞 **Quick Start Guide**: The tour of the buttons at the bottom of the window now waits for an open window, such as a question from M³, to close before it starts, instead of showing over it, and it no longer starts while another tour is showing.
- 🐞 **OBS Studio Password on Linux**: On a Linux computer where M³ can't use a keyring, such as the Snap Store version until you allow it to, Settings now warns that the OBS Studio password is stored as plain text. Before, M³ saved it with a key that's built into the app and protects nothing, and nothing said so.
- 🐞 **OBS Studio**: After you switch to another scene collection in OBS Studio, the OBS Studio popup now lists that collection's scenes, instead of still listing the previous collection's scenes, which OBS Studio could no longer switch to.
- 🐞 **JWPUB Files**: When M³ isn't allowed to open a JWPUB file where it's saved, for example because of the folder's or drive's permissions, it now says so and suggests copying the file to a folder such as Downloads, instead of only saying the file couldn't be processed.
- 🐞 **Custom Background**: When a JWPUB file chosen for a custom background can't be read, the window for choosing its image now closes after the message saying why, instead of staying open and loading.
- 🐞 **PIN Fields**: The fields for entering a PIN (to unlock Settings, set or reset the PIN, or delete a profile) and the duration field when editing a meeting part no longer have a colored band under them, around the space for their message. Only the field itself is colored now, and the message shows under it.
- 🐞 **Timer Remote**: The clock shown on the timer page when no part or countdown is running now fits the screen, on a computer and on a phone, instead of running off both sides when it shows seconds and AM/PM. Longer times, such as a part over an hour, are sized to fit the same way.

## v26.11.5

### ✨ New Features

- ✨ **Circuit Overseer's Visit and Memorial Week**: During the circuit overseer's visit and the week of the Memorial, a label next to the date at the top of the window says so. Point at it to see what's different on the selected day, such as the midweek meeting moving to Tuesday, the media M³ hides then, or the meeting the Memorial replaces. On the usual midweek day of the visit, or the meeting day the Memorial replaces, the empty page now explains why there's no meeting, with a button that goes to Tuesday or to the Memorial. In the calendar, that week's meeting days take the week's color, and the week is named under its dates.
- ✨ **Linux on ARM**: M³ now also comes for Linux computers with a 64-bit ARM processor (arm64), such as a Raspberry Pi 4 or 5 with its 64-bit system, or a laptop with a Snapdragon processor running Linux: as an AppImage, which updates itself like the x86_64 one, and in the Snap Store. It's new, so please report anything that doesn't work on yours.

### 🛠️ Improvements and Tweaks

- 🛠️ **Calendar**: The calendar that opens from the date at the top of the window now shows every week M³ prepares media for at once, instead of one month at a time with arrows to flip to the next one. Each row is a week from Monday to Sunday, named "This week", "Next week", "In 2 weeks" and so on. Meeting days are tinted by their status, which a legend explains: green when their media is ready, orange when it isn't yet, red if it couldn't be fetched, and purple for a day with media you added. The arrow keys move between days. M³ also now always prepares six full weeks, starting on Monday of the current week: before, how far ahead it went depended on the day of the week, so the last week was often only partly there. With a limited data connection, the calendar shows the whole current week (media is still only downloaded for today and tomorrow). Since the calendar's weeks always start on Monday, the **First day of the week** setting now applies to the date fields in Settings.
- 🛠️ **Notifications**: Notifications and notices are easier to read. The notifications that pop up now use deeper shades of green, blue, orange and red, so their white text stands out on each of them (orange warnings had dark text), and all their buttons are white. The notices on the page and in popups, such as the ones about OBS Studio, hidden media or the Zoom Meeting Manager, now follow the light or dark theme: a soft tint of their color behind the usual text, with a colored icon and edge, instead of white text on a bright color that was hard to read. Colored hints, like a setting's warning or the reason it's turned off, use the same shades. Some notifications also changed color to match what they say: red when something failed (such as a video that couldn't be played, or a JWPUB file that couldn't be read), orange when something needs a look (such as updates being turned off, or the circuit overseer's visit date not being set), blue for information (such as the media preview switching to a lighter mode), and green when something is done.
- 🛠️ **Hidden Media**: During the circuit overseer's visit, the notice that some media items are hidden is now blue, for information, instead of orange, a warning: that week, M³ itself hides the closing song and the Congregation Bible Study's media, so it's expected. On the visit's meeting days, the notice now also says so. Otherwise, it stays orange.
- 🛠️ **Hidden Media**: The notice that some media items are hidden now has an ⓘ after its text. Point at it to see which ones are hidden, by name, with each song's number. A name too long for the list ends in "…".

### 🐞 Bug Fixes

- 🐞 **Start at Login (Microsoft Store version)**: In the Microsoft Store version, turning **Automatically start M³ on computer startup** on or off didn't work, and M³ sent an error report each time it started. It now works.
- 🐞 **Zoom Meeting Manager**: The notification that media wasn't shared in Zoom because the Zoom automations are paused had no close button, unlike other notifications, and was orange while the similar one about a failed share was red. It now has a close button, and it's red too.
- 🐞 **Yeartext Preview**: When next year's yeartext couldn't be fetched for its preview, the notification showed "{year}" instead of the year. It now names the year.
- 🐞 **Before-Meeting Panel**: The before-meeting panel, and the notice left when it's dismissed, showed an empty space where their icon should be. They now show a clock.
- 🐞 **Media Items**: A media item with a very long name made its right-click menu as wide as the name. The name at the top of the menu now ends in "…" instead.

### 🔧 Chores

- 🔧 **Error Reporting**: Error reports now say how M³ was installed (with its installer, as the portable version or the AppImage, or from an app store), and, on Windows and macOS, whether it runs under emulation on a computer with an ARM processor. This shows how many people would benefit from a Windows version made for ARM processors. The [privacy policy](https://sircharlo.github.io/meeting-media-manager/privacy) says so too.
- 🔧 **Error Reporting**: Importing an AVI video no longer sends an error report saying its details can't be read. M³ already knows it can't read those files, and offers to convert them. And when M³ can't open a publication's database, it now reports it once instead of once for each lookup, saying whether the file and its folder were still there.

## v26.11.4

### ✨ New Features

- ✨ **Move to Another Section**: A media item's menu now has a **Move** submenu with Move up, Move down and the day's other sections, to send the item to another section in one click instead of dragging it there. With several items selected, **Move to section** gathers them all at the end of the section you pick; a section they're all already in isn't offered.

### 🛠️ Improvements and Tweaks

- 🛠️ **Media Conversion**: M³ now comes with FFmpeg 9.0.2, the tool it uses to convert media (videos this computer can't play, and pictures or audio files turned into videos), instead of downloading an older version the first time it needed one. Conversions now work right away, even without an internet connection or on a network that blocks the download, and run natively on Apple Silicon Macs. The copy that earlier versions downloaded is deleted to free up its space. M³'s own download grows as a result: by about 30 MB on Windows, 60 MB on macOS (each update too) and 65 MB on Linux.
- 🛠️ **Zoom Meeting Manager**: While M³ shares a video or an audio file in Zoom, it now mutes the host microphone, and unmutes it once the media is finished. In halls whose sound desk sends the computer's own sound back to it as Zoom's microphone, Zoom got the media's sound twice, which could make it sound muffled or choppy for Zoom participants. If M³ can't mute or unmute it, it says so. It can be turned off in Settings (**Mute the host microphone while videos and audio play**).
- 🛠️ **Zoom**: With a Zoom older than the version M³ is tested with (now Zoom 7.2.1), M³ now says so once, since some features may be less reliable with it, and recommends updating Zoom. It checks the installed Zoom (on Windows and macOS) when the Zoom Meeting Manager, the Zoom integration or the OBS Studio integration is on, and the Zoom that's running once the Zoom Meeting Manager sees its meeting.
- 🛠️ **Zoom Meeting Manager**: When a failed check has paused the Zoom automations, M³ now says so each time it doesn't share media in Zoom at meeting time, instead of skipping it silently, with a **Test again** button to check Zoom again.
- 🛠️ **Damaged Media Files**: When a video can't be opened at all, most often because it was only partly downloaded or copied, M³ now says so, naming the file, so there's time to get it again before the meeting. Before, its thumbnail just stayed blank and an error report was sent instead.
- 🛠️ **Meeting Checklists and the Zoom Meeting Manager**: Marking a checklist task as done when the Zoom Meeting Manager will do it for you now asks first, and says when M³ does it: when background music stops before the meeting, or when you start background music after it. Marking a task M³ already did in Zoom as not done also asks first, since that changes nothing in Zoom.
- 🛠️ **Privacy**: The error reports M³ sends its developers no longer include your IP address, your congregation's name, its Zoom meeting ID, the names of Zoom participants, the settings PIN, or the names of the folders and files you use. A new [privacy policy](https://sircharlo.github.io/meeting-media-manager/privacy) on M³'s website explains what M³ sends, and what it leaves out.

### 🐞 Bug Fixes

- 🐞 **Selecting Media**: Right-clicking a media item outside a selection of several items opened the menu for that selection, whose actions then applied to the selected items instead of the one you right-clicked. The right-clicked item now becomes the selection, as in a file manager, and the menu acts on it alone.
- 🐞 **Zoom Meeting Manager**: On a computer where Windows' Smart App Control, or an organization's security policy, blocks a file M³ needs to control Zoom, the check M³ runs before a meeting only said that "M³'s connection to Zoom" didn't work, and sent an error report each time. It now says that Windows blocks it, and no longer reports it.
- 🐞 **Windows**: The small bookkeeping files M³ keeps in each publication folder (which record when a publication was last used) stay hidden again on computers where Windows' own `attrib` command couldn't be found through the system path, instead of showing up in the folder. M³ now runs that command from its full path in the Windows folder, and on a computer where it still can't run, it notes it once instead of reporting an error for every publication folder.
- 🐞 **Website Mirroring**: When the computer couldn't reach the website (no internet connection, or one that can't look up the website's address), the website window stayed blank with nothing to say why, and an error report was sent. M³ now says the website couldn't be reached, with a **Refresh** button to try again once the connection is back.
- 🐞 **Updates**: When an update couldn't be installed because the computer's disk was full (on macOS, when unpacking the downloaded update), M³ said nothing and sent an error report. It now tells you to free up some disk space and restart M³ to try again.
- 🐞 **Zoom Meeting Manager**: When the check M³ runs before a meeting presses Share and a Zoom window that M³ couldn't close takes the share window's place, the notification now also asks you to close that window in Zoom.
- 🐞 **Folder Access**: On macOS, M³ no longer decides that a folder is unusable when a temporary file inside it disappears while M³ checks access, which could make it ask for folder access again or fall back to another folder.
- 🐞 **Zoom Meeting Manager**: In some Zoom languages, such as French, Zoom's Participants button isn't named like the participants list it opens. Each time M³ read the open list, it replaced the button's name with the list's, and from then on only found the button by Zoom's own shortcut for it (Alt+U). Where that shortcut had been changed in Zoom, the check M³ runs before a meeting failed whenever the participants list was closed, pausing the Zoom automations. The setup assistant asked which button opens the participants list each time, but only when the list was closed: with it open, its checks passed without M³ ever finding the button. M³ now keeps the button's own name, and the setup assistant's checks always open the participants list through that button (closing it first if it's open, and leaving it open afterwards), so the assistant asks for the button whenever M³ can't find it. If the check before a meeting still fails, show M³ the Participants button once more in the setup assistant.

### 🔧 Chores

- 🔧 **Error Reporting**: Error reports from v26.11.3 couldn't be traced back to M³'s code at first: an update of the build tools uploaded the information needed for that one line off. That's fixed, for v26.11.3's reports too. Cleaning up the cache also no longer creates an empty folder for converted media on every computer, which on one computer that wouldn't allow it sent an error report each time. And when M³ can't start because a part it loads with each window fails, the error report now says what failed and in which window, instead of only that M³ couldn't start. When Windows' `attrib` command fails to hide or show one of M³'s bookkeeping files, the report now says how it failed (its exit code and what it printed), not just that it did. The report of a failed Zoom check now also includes what M³'s Zoom helper said about each failed action, such as why it couldn't start, and, when Zoom's share window doesn't open, how Share was pressed and what Zoom showed instead. Once a session, after M³ starts sharing media in Zoom, it now also reports where that Zoom offers its **Original sound for musicians** option and whether it's on: the entries of Zoom's audio menu (which M³ opens and closes again, without changing anything) and the names of the meeting's buttons, but no names of people or devices. Zoom versions don't all offer it in the same place, and this is the first step toward M³ keeping it on for the congregations that rely on it.

## v26.11.3

### ✨ New Features

- ✨ **Media Your Computer Can't Play**: Some videos play without a picture, or without sound, on some computers: an HEVC video on a graphics card that can't decode it, an old AVI or MPEG-4 video, or a movie with AC-3 or DTS sound. M³ now tells you as soon as it finds one, on the media item and in a notice, and the before-meeting panel reminds you, so you can fix it well before you need it. It also no longer suggests turning off hardware acceleration for such a video, which would only make it worse. Convert makes a copy that plays on any computer, using your graphics card when it can so M³ and your meeting stay smooth. Its progress shows on the media item and in the media sync popup, where you can also cancel it. A file you imported is replaced by its converted copy; a file from your shared folder is left as it is, and M³ plays a converted copy kept on this computer.

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom Meeting Manager**: The check M³ runs before a meeting no longer presses Zoom's buttons on its own: before it opens the meeting, or tests everything with you alone in it, M³ now asks first, in a short window that says what it needs to test and how long that takes (under 15 seconds), so it never does while you're doing something else in Zoom. With others already in the meeting, it only looks, and asks nothing. The check now only runs in the hour and a quarter before the meeting, even with Zoom already open: never during or after the meeting, nor on other days, and its question never comes so close to the meeting that the check could hold up the meeting's Zoom settings. Skipping it, behind a confirmation, turns the Zoom automations off for that meeting only; Test again turns them back on, and also answers the question. If the question goes unanswered (its window never appears, for instance), the check gives up after two minutes and asks again a quarter of an hour later rather than waiting for ever, so Zoom is still checked before your meeting. Its setting is now called **Check Zoom before meetings**.
- 🛠️ **Zoom Meeting Manager**: The check M³ runs before a meeting now always confirms that everything it automates works, instead of passing silently when it runs on its own.

### 🐞 Bug Fixes

- 🐞 **Media Display**: Since v26.10.1, going from one picture to the next faded out to the yeartext (or your custom background) before the next picture faded in. Pictures crossfade straight into each other again, and the outgoing picture now stays fully on screen until the next one has faded in over it, so nothing shows through in between.
- 🐞 **Updates and Shutting Down**: Turning the computer off right after closing M³ could cut an update off halfway, and M³ then wouldn't open anymore. On Windows, M³ now installs a downloaded update the next time it's opened instead, after a short countdown with a **Later** button, and never while media is shown, while background music plays, or around meeting time. When M³ is installed for all users, Windows asks for permission to install an update, so M³ waits until you choose to install it. If M³ won't open after an interrupted update, the FAQ explains how to repair it without losing any settings.
- 🐞 **Updates**: On macOS and Linux, turning automatic updates off didn't stop an update M³ had already downloaded from installing when M³ closed. It now waits until updates are turned back on. On macOS, an update the system already has ready to apply can still install.
- 🐞 **Zoom Meeting Manager**: Zoom closes its audio menu as soon as its meeting window moves or changes size, as it can when a panel opens just after the meeting starts. The check M³ runs before a meeting then couldn't leave computer audio and paused your automations. M³ now opens the menu again when that happens.
- 🐞 **Zoom Meeting Manager**: The check M³ runs before a meeting now presses Zoom's Share button again when Zoom ignores the first press, as it sometimes does with another of its own windows open (its poll window, or its "Change name" dialog), so it no longer pauses your automations over a share that never came.
- 🐞 **Zoom Meeting Manager**: The window asking whether M³ may test Zoom before a meeting could stay open with buttons that did nothing, once the check had stopped waiting for the answer. Answering it now always closes it.
- 🐞 **Zoom Meeting Manager**: Stopping the check M³ runs before a meeting while it waited for the meeting it had just opened didn't stop it: once the meeting opened, the check could still go on to press Zoom's buttons. It now stops at once.
- 🐞 **Zoom Meeting Manager**: On a computer where Windows PowerShell, which M³ needs to control Zoom, stops with an error as soon as it opens, the check M³ runs before a meeting only said that "M³'s connection to Zoom" didn't work. It now says that Windows PowerShell doesn't start, so you know what to repair.
- 🐞 **Media Export**: With "Convert exported files to MP4" turned on, WAV, FLAC, OGG and M4A audio files couldn't be converted and were left out of the export. They're now converted like MP3 files.
- 🐞 **Error Reports**: Some error reports about folders M³ couldn't create could include your Windows user name. It's now removed from those too, as it already was everywhere else.

### 🔧 Chores

- 🔧 **Dependency Updates**: The automated lockfile update is now built before it merges, so a dependency change that no longer compiles is caught there instead of landing on master and breaking the next release.
- 🔧 **Build and Release**: The builds that check automated dependency, language and version updates now run with read-only access and without the error-reporting keys, and language updates are checked without packaging the app. The installed app now reads media tags with the same library version the tests use (it was a major version behind).
- 🔧 **Error Reporting**: When the Zoom meeting M³ opens for its before-meeting check doesn't appear, the error report now says what Zoom showed instead (its version, its open windows and their buttons), so we can find out why. Testing Zoom again with no meeting open and no meeting ID set no longer sends an error report either: M³ just says so. Error reports also keep more of what happened just before a problem while background music is playing. Background music with no song to play, because the songbook couldn't be downloaded, and a Zoom helper that can't run on a computer (no Windows PowerShell, a restricted one, or one that doesn't start) are no longer reported as errors; the music error report says what it found otherwise.

## v26.11.2

### ✨ New Features

- ✨ **Settings PIN**: A profile's settings can now be protected with a PIN, so nothing gets changed by accident. Set one under Settings > Advanced. It's also needed to delete the profile. If it's forgotten, someone authorized to change the settings can remove it by following the steps in the user guide.

### 🛠️ Improvements and Tweaks

- 🛠️ **Update Notifications**: Downloading an update is now more fun to watch. The notification fills up like liquid, with a wave for each bit of progress and rolling numbers, then opens into the install button with a little celebration when the update is ready.
- 🛠️ **Progress You Can See**: The same liquid now fills the other places that show how far something has come. A media item that is still downloading fills up over its thumbnail, and its play button pops once it's ready to play. The media sync button fills like a glass, and each date in its popup fills with its own files. The download cards in dialogs, the drop zone when importing several files and the setup wizard's progress bar fill up too, with a little celebration at the end of the setup. In the last ten minutes before the meeting, the before-meeting panel drains like an hourglass, and turns orange for the last minute. All of it calms down while media is shown, and keeps still if your computer is set to reduce motion.
- 🛠️ **Waiting You Can See**: Wherever M³ is busy without knowing how long it will take, the spinning circles and sliding bars are gone: a small glass of sloshing liquid shows that it's working instead, from the buttons and the action island to the media pickers. Until a download knows its size, its liquid sloshes too, in a pool at the bottom so it never looks like a percentage: on a media item waiting its turn, in each date and file of the media sync popup, and in the download cards, like the one shown while the Study Bible opens. As soon as there's a real number, it flows into the fill. On the action island, a busy button (media sync, music, OBS or Zoom) fills with sloshing liquid behind its own icon, so it's plain which one is busy, whether its popup is open or not; and when the media sync button is done checking the meeting dates, it fills up green for a moment before the liquid fades away. If your computer is set to reduce motion, the liquid lies still and only fades gently in and out.
- 🛠️ **Reduced Motion**: When your computer is set to reduce motion, the raised-hand alert on the timer screen no longer pulses, search matches in the media list and in Settings no longer bounce, and the section buttons no longer lift on hover.
- 🛠️ **Meeting Quick Actions**: A new setting stops the before and after meeting panels from being dismissed. Turn it off under Settings, in the Meeting Quick Actions section.
- 🛠️ **Meeting Timer**: The timer popup is now laid out for running the meeting. The controls stay at the top while the parts scroll, and each part is a single line with its name, duration and start button, with the running part highlighted in green. Click a duration to change it, and find the setup options under Advanced. "Living as Christians" no longer gets a number when it has only one part, and a new setting hides the planned start times.
- 🛠️ **Fewer Repeated Downloads**: When two parts of M³ ask for the same thing at the same moment, like a song's video links, details or thumbnail, M³ now asks the website once and shares the answer, instead of asking twice.

### 🐞 Bug Fixes

- 🐞 **Profile Selection**: Picking the profile that's already open in the profile selection no longer leaves the media list loading forever on every meeting day, and no longer stops the downloads in progress.
- 🐞 **Download Progress**: A file whose size the server didn't announce at the start of its download showed no progress at all, even when M³ already knew its size from the media's details. It now fills up like the others.
- 🐞 **Importing Media**: When several files were imported at once, the progress ring barely moved while its label counted up to 100%. The drop zone now fills up as each file is added, and shows how many are in.

## v26.11.1

### 🛠️ Improvements and Tweaks

- 🛠️ **Public Talk**: Picking media from the S-34 public talk picker now shows the chosen talk's title under the section header, just like the Watchtower study title, and keeps it across media refreshes.
- 🛠️ **Zoom Meeting Manager**: Starting to share the media window with Zoom no longer waits a few seconds before M³ says "Sharing started": it now takes Zoom's own "Stop share" button, up when Zoom is sharing, as proof that the share is live, and asks Zoom's annotation layer which window is shared only for the first moments after the click, instead of always waiting out its timeout on computers where that layer never shows (annotation turned off, for one).
- 🛠️ **Zoom Meeting Manager**: Leaving computer audio now also works when Zoom's audio menu is slow to fill in, or lists the hosts allowed to unmute you just above "Audio settings". And the check M³ runs before a meeting gives Zoom's share window as long to open as sharing itself does, so it no longer pauses your automations on slower computers.
- 🛠️ **Graphics Crashes**: When M³ detects a graphics (GPU) crash, the temporary software-mode notice and the "media window keeps stopping" notice now both offer a button that takes you straight to the hardware-acceleration setting. And when a video can't be decoded on your device (it played fine up to that point, so the file isn't the problem), M³ now says so once per session and suggests turning on hardware-acceleration disabling in Settings, which switches video decoding to software mode.
- 🛠️ **Cloud-Synced Watch Folders**: A playlist or section-order file read while Dropbox, OneDrive or a similar service is still writing it is no longer reported as an error and no longer shows an error message: M³ quietly waits for the next folder update, which reads the finished file.

### 🐞 Bug Fixes

- 🐞 **HEIC Images**: HEIC photos, dropped in or inside a playlist, now load: converting them always failed, leaving an empty JPEG file next to the photo. A HEIC that really can't be converted now shows a message instead of a blank image.

## v26.11.0

### ✨ New Features

- ✨ **Timer Remote**: The timer page for the tablet at the lectern has an optional focus layout, turned on in Settings. It shows the time in a large progress ring that turns yellow in the last minute, then red with the amount of overtime (+02:18), and lists the Zoom participants whose hand is raised beside it, in the order they raised them: the first four by name, with a count of the rest. Each new hand flashes "Hand raised" for three seconds, and the list updates as hands go up and down. The current display stays the default.
- ✨ **Zoom Meeting Manager (beta, Windows)**: Raised hands can now be reported without any control over the participants. With "Only tell me about raised hands" turned on (under the raised-hand helper in Settings), M³ still notices who raises their hand, in its notification and on the timer display for the chairman, but shows no buttons that unmute a participant or lower their hand: those are left to the A/V operator in Zoom itself. Useful where Zoom doesn't show the participant controls M³ needs, or where the operator would rather keep control.

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom Meeting Manager**: M³ can now raise and lower your hand on Zoom accounts where reactions are turned off. Zoom then replaces its React button with a plain "Raise hand" button, in its toolbar or in the "More" menu, which M³ couldn't learn raised hands with before: it now goes through whichever button raises your hand, and when it can't find either, the setup assistant asks you which one it is, listing both. The button is remembered by its name, so learning again goes straight to it.
- 🛠️ **Zoom Meeting Manager**: The raised-hand step of the setup assistant no longer ends in a dead end when raising and lowering your hand doesn't go as planned: whatever went wrong, it now offers Zoom's toolbar and "More" menu buttons to pick the one that raises your hand from, as it already did when Zoom's React button couldn't be found. This came up on accounts where reactions are turned off, where M³ raises the hand with Zoom's plain "Raise hand" button and Zoom sometimes doesn't show the raised hand in its participants list straight away, so the test failed even though the hand had moved.
- 🛠️ **Zoom Meeting Manager**: Learning raised hands now works on Zoom versions whose plain "Raise hand" button shows no shortcut in its name (Portuguese "Levantar mão", for one): the button picked in the setup assistant is tried as that button even when M³ had matched its name as a React button, which made the step fail on accounts where reactions are turned off. The step also no longer fails when Zoom is still filling in its participants list, or when a second label appears on your row at the same time as the hand: M³ reads the list once it has settled, watches the host's own row first, and remembers the word that goes away again when the hand goes down.
- 🛠️ **Timer Remote**: The page keeps the tablet or phone at the lectern awake while it's open, so the screen doesn't lock during a part. It uses the browser's wake lock where the page is allowed to, with a silent looping video as the fallback where it isn't.

### 🔧 Chores

- 🔧 **Zoom Testing**: The local live Zoom test now covers raised hands too (`yarn test:zoom-live`, see [`test/zoom-live/README.md`](./test/zoom-live/README.md)): it learns how Zoom marks a raised hand with reactions on and off, checks that a test participant's raised hand is noticed, and runs the ask-to-unmute and mute-and-lower-hand actions on it. Every step's raw reply, with Zoom's own control names in the Zoom language being tested and what Zoom had on screen when something failed, is written to a JSON report under `reports/zoom-live/` so a report from another language can be reproduced and compared.

## v26.10.2

### ✨ New Features

- ✨ **Feature Suggestions**: Now and then, M³ suggests a feature a profile isn't using yet, in a short "Did you know?" window that explains what it does. It shows at most one suggestion each time a profile is opened, never from 15 minutes before a meeting until it ends, and remembers each answer: "Remind me later" moves a suggestion to the back of the line, "No thanks" hides it for good, and "Stop suggesting features" turns them all off for the profile. A "No" in the setup wizard counts too, and the answers can be reset in Settings, under Advanced.
- ✨ **Zoom Meeting Manager (beta, Windows)**: M³ can now arrange its own window and Zoom's meeting window on your screens. Two new steps in the Zoom setup assistant ask where Zoom's meeting should go. On a map of your screens, you pick Zoom's screen (never the one the media window fills) and whether Zoom has it to itself or shares it with M³. Then, on a drawing of that screen at its real shape, you drag a divider to share it between the two windows; it clicks onto the usual proportions. As soon as the meeting opens, M³ opens Zoom's participants list if you asked it to, then puts both windows in place, and from then on it keeps Zoom there: when Zoom moves or resizes its window by itself (after screen sharing, or as its participants list opens or closes), M³ puts it back, while a window you move yourself stays where you put it until the next meeting. Each time M³ moves Zoom by itself, a notification says so and lets you stop it at once, until M³ restarts or for good. While Zoom shares the media window, which hides Zoom's meeting window, M³ opens Zoom's participants list in its place, so you still see who raises a hand to comment. With Zoom's "Meeting window view" set to "Dual window" ("Use dual monitors" in older versions of Zoom), Zoom's second window goes full screen behind the media window, so hiding the media window shows it. M³ can also snap the two windows side by side with Windows' own snapping, so that dragging the border between them resizes both. An "Arrange windows" button in the Zoom popup puts everything back in place at any time, and the layout can be changed later from Settings, under Zoom Meeting Manager. It is kept per computer, since it depends on its screens.

### 🛠️ Improvements and Tweaks

- 🛠️ **Platform Support**: M³ now requires a 64-bit version of Windows 10 or later, or macOS 13 (Ventura) or later. v26.10.1 is the last version that runs on 32-bit Windows and macOS 12 (Monterey), and it stays available from the download page.
- 🛠️ **OBS Studio and Zoom**: An OBS Studio media scene can no longer be set while Zoom's media sharing is on ("Automate media sharing" in the Zoom Meeting Manager, or "Trigger Zoom screen sharing automatically"), and vice versa, since both would show the media in Zoom. The rest of the OBS Studio integration (camera scene, recording controls) and of the Zoom Meeting Manager still work together. The Zoom setup assistant offers to let Zoom share the media instead of OBS Studio's media scene, and the setup wizard turns Zoom's media sharing off once an OBS Studio media scene is chosen. Images also no longer switch OBS Studio to its image scene when no media scene is set, matching what Settings shows.
- 🛠️ **Zoom Meeting Manager**: To learn how Zoom marks raised hands, M³ now raises and lowers your hand with the "Raise hand" button of Zoom's React menu, as you would yourself, instead of relying on Zoom's Alt+Y keyboard shortcut. It finds the React button whether Zoom shows it in the toolbar or has moved it into the "More" menu, and when it can't (Zoom names its buttons in your language), it asks you which one it is, as it already does for the Share button.
- 🛠️ **Zoom Meeting Manager**: M³ no longer depends on Zoom's keyboard shortcuts once set up. The setup assistant learns the names of the Zoom controls it uses (in your Zoom language) and M³ finds them by name from then on: the Participants button (in the toolbar or in Zoom's "More" menu), the "Mute all" button, the "Join audio" button and the "Stop share" button, on top of the microphone, camera, Share and React buttons it already learned. Zoom's default shortcuts are only tried the first time, and when even that fails the assistant asks you to point out the Participants button, as it does for Share. The learned names live in the setup assistant alone: the per-button capture buttons were removed from Settings, and the Zoom popup now opens the assistant to learn raised hands.
- 🛠️ **Zoom Meeting Manager**: Every Zoom control M³ learns can now be pointed out by hand when M³ doesn't recognize it, in the setup assistant: besides Share, React and Participants, the checks step asks which button mutes everyone (M³ presses it and declines Zoom's confirmation, so nobody gets muted), and the test step asks which button stops sharing when the test couldn't stop it. When an action in Zoom fails, M³'s error report now includes what Zoom showed (its version, its windows, and the names of the buttons in its toolbar, under its participants list and in any Zoom dialog in the way; never window titles, nor anything Zoom lists, such as participants, chat messages or the windows offered for sharing), and a failed Zoom check is reported with what each failed step ran into, so a Zoom update or an untested language can be fixed quickly. A wrong pick in any of these steps now closes whatever it opened in Zoom (the invite window, for instance). M³ also finds the meeting when Zoom is in its mini view (the small floating video), bringing the full meeting window back as needed.
- 🛠️ **Zoom Meeting Manager**: M³ notices when Zoom changed since its last check, because Zoom was updated or its buttons no longer read as M³ learned them (after a change of Zoom's language, say), and checks everything again as soon as a meeting can be checked, so a Zoom update between two meetings is caught before the meeting rather than during it. When that check fails because Zoom's buttons no longer read as M³ learned them, M³ says so and offers the setup assistant instead of testing again, since testing again would fail the same way: the assistant learns every name again, keeping the old ones until each new one is learned, and the Zoom automations resume once its checks and test pass. The Zoom popup warns when a Zoom dialog or popup is open and may be in M³'s way. In the setup assistant, when Zoom's microphone button has no keyboard shortcut and M³ can't yet tell it from the "Join audio" button, M³ no longer risks toggling the microphone: it asks whether computer audio is joined instead.
- 🛠️ **Zoom Meeting Manager**: M³ no longer moves your mouse while it operates Zoom. It reads Zoom's toolbar even while Zoom hides it, instead of moving the mouse over the meeting to bring it back, and it presses the entries of Zoom's "More" menu, the media window in Zoom's share window, the "Stop share" button and the buttons of Zoom's mini view in ways Zoom accepts without a real click. It admits people from the waiting room with the keyboard. Each Zoom action is also several times faster. Zoom still brings its window forward for a moment when its buttons are pressed, and M³ gives the focus back right after; the mouse only moves as a last resort, should Zoom ignore all of that, and is then put back.
- 🛠️ **Zoom Meeting Manager**: The before- and after-meeting automation can now leave out asking everyone to unmute, with a new "Also ask everyone to unmute" setting right under it (on by default). Zoom unmutes the participants who agreed beforehand to be unmuted by the host right away, which isn't always wanted; with the setting off, everyone is still allowed to unmute, and does so when they're ready.
- 🛠️ **Zoom Meeting Manager**: The Zoom popup's buttons were rearranged around what you need at the moment. Its main button now follows the meeting: "Launch Zoom meeting" while Zoom's meeting window isn't open, "Arrange windows" once it is (or "Choose the layout" when no window layout is set), and "Go to Settings" when no meeting ID is set to launch the meeting with. Everything else moved to a "More options" menu next to it: the setup assistant, Settings, and two troubleshooting tools, restarting M³'s connection to Zoom (which now says if it fails) and the Zoom helper logs, which no longer show unless you open them. The setup assistant is still offered right in the popup whenever something needs it.
- 🛠️ **Background Music**: Background music can no longer be started by mistake during a meeting. From the moment the meeting starts until a minute after its last song has ended, M³ asks before starting the music, however it is started: from the music popup, the meeting quick actions panels or the keyboard shortcut (which brings M³ forward to ask). This matters all the more because starting the music also runs the after-meeting Zoom automation. In the last moments before the meeting, when the music stops anyway, M³ explains why it doesn't start instead. Once the last song has ended, if the after-meeting panel isn't showing, a notification offers to start the music when the concluding prayer is over.
- 🛠️ **Media Preview**: The preview takes much less processing and graphics power, and looks sharper. It now gets the media window's picture at the size the preview shows it, rather than at the size of the whole M³ window (which also made the media window draw itself at up to twice its size whenever M³'s window was the bigger of the two), and shows it as it comes instead of redrawing every frame. It stops altogether while the preview isn't showing.
- 🛠️ **Media Window**: Zooming and panning an image now moves smoothly and calmly on the media window, and keeps up with the image's thumbnail in M³'s main window. The image used to keep drifting for nearly 3 seconds after you stopped, move in small jolts while you dragged or pinched, and swing sideways as it zoomed, so the spot you zoomed in on slid away and back. It now settles in under a second, follows a drag or a pinch closely, and keeps the spot you zoom toward in place the whole way, resetting the zoom included.
- 🛠️ **Meeting Quick Actions**: The after-meeting panel now goes away by itself an hour after the meeting is over (once its last song has ended, or else its planned end time has passed), instead of staying up for the rest of the day until dismissed. Opening M³ later that day no longer shows it.
- 🛠️ **Meeting Timer**: The "Analog and digital" display no longer shows the countdown twice. The ring now only shows how much time is left, and the time itself shows once, beside it, in much larger digits that follow the "Timer size" setting (they used to stay small whatever it was set to). The "Analog" display still shows the time inside the ring.
- 🛠️ **Appearance**: M³ now uses Noto Sans for its interface, instead of Inter. For Chinese and Korean, it now uses Noto Sans SC or Noto Sans KR instead of the computer's own fonts. These fonts are too large to include with every installation, so M³ downloads the one it needs the first time it's used in that language and keeps it for offline use. Until then, or if it can't be downloaded, the computer's own font is used.

### 🐞 Bug Fixes

- 🐞 **Zoom Meeting Manager**: Before a meeting, M³'s Zoom automations now run one after the other, in order, whether or not background music plays. From an hour and a quarter before the meeting (or as soon as M³ starts, if that's later), M³ first checks Zoom, opening the meeting if needed (or launches it, with "Auto-launch Zoom meeting" on), then applies the before/after-meeting settings. When background music would stop, it applies the meeting settings, which tick off the before-meeting checklist. These used to follow background music instead. The check then usually ran just after the before/after-meeting settings and undid part of them, joining computer audio again and leaving the Kingdom Hall's microphone live in Zoom. When the meeting wasn't open yet, the before/after-meeting settings were skipped altogether. And with background music off or stopped by hand, or M³ started in the last moments before the meeting, the meeting settings never ran. M³ also no longer applies the before/after-meeting settings in the meeting's last moments, when the meeting settings would undo them right away, nor the meeting settings once the meeting has started. The Zoom check no longer starts while another Zoom automation is running, and now leaves computer audio as it found it.
- 🐞 **Zoom Meeting Manager**: After a meeting, starting background music applies the before/after-meeting settings once, as it starts. They were applied again with every new song, muting everyone and asking them to unmute each time.
- 🐞 **Zoom Meeting Manager**: M³ no longer loses track of the Zoom meeting a few seconds into a share. Zoom then hides its share toolbar, and with its default single meeting window, the meeting window too, so M³ took the meeting for closed: stopping the share when the media ended did nothing, raised hands went unnoticed until the share was over, and M³'s check of Zoom could fail and pause the Zoom automations. M³ now follows the meeting and stops the share for as long as it lasts, and reads raised hands from the participants list it opens beside the share. Its check of Zoom also waits for a share to end rather than testing during it, which would have stopped the share.
- 🐞 **Zoom Meeting Manager**: Zoom's notice that your volume is low (with its "Increase volume" button) no longer makes the Zoom popup warn that a Zoom window may be in M³'s way.
- 🐞 **Zoom Meeting Manager**: With Zoom's "Dual window" view (Zoom's "Use dual monitors" setting), M³ could take Zoom's second window, the one showing the shared screen or the speaker, for the meeting window when it was the bigger of the two, and then fail to read raised hands or to press Zoom's buttons. M³ now always finds the window that has Zoom's toolbar.
- 🐞 **Congregation Profiles**: "Enable schedule sync" now works the first time. When the profile's name differed from the congregation's official one, picking the congregation applied its name and schedule but then turned the sync off again right away, so it took a second try (and only that one showed the confirmation).
- 🐞 **Media Display**: When the computer's sound output fails in the middle of a video or song, for example because a display, projector, speaker or headset was unplugged or changed, M³ now picks up where it was instead of stopping it. If the sound keeps failing, M³ stops after a couple of tries, as before.
- 🐞 **OBS Studio**: The setting that shows recording controls in the OBS Studio popup now has a proper name and explanation, instead of showing an internal identifier.
- 🐞 **Meeting Timer**: When the timing report can't be saved because a file with the same name is open in another program, or the folder doesn't allow it, M³ now says what to do instead of only saying the report wasn't saved.
- 🐞 **OBS Studio**: The warning shown when M³ can't get the list of OBS Studio scenes now names OBS Studio properly, instead of showing "obsStudio".
- 🐞 **Zoom Meeting Manager**: M³ now finds Zoom's participants list when it has been popped out into a window of its own (Zoom's "Open in new window", which Zoom then keeps using). M³ used to miss it there and press the Participants button to open it, which closed it instead, so the check M³ makes when it starts failed and paused the Zoom automations. That window is also no longer reported as a Zoom dialog in M³'s way.
- 🐞 **Zoom Meeting Manager**: Tested with Zoom in Korean, Japanese, Chinese (Simplified and Traditional), German and Russian, and fixed what didn't carry over from English and French: the entries of Zoom's "More" menu are now read correctly whatever the language's word order (Korean and Japanese put the number and the word for "row" the other way round), so Share, React and Participants are found there; Japanese Zoom's full-width punctuation (the "、" between the parts of a button's name, the "（Alt+I）" around shortcuts, the "（1）" of the participants heading) is understood, so the microphone, React, "Stop share" and the participants panel are recognized; joining computer audio presses the "Join with computer audio" button rather than the "Test speaker and microphone" link, which is the wider button in Korean and opened Zoom's device-test wizard; and M³ waits longer for Zoom's join-audio dialog before deciding what the first toolbar button was.
- 🐞 **Zoom Meeting Manager**: Stopping M³'s Zoom check (with its Cancel button, Esc or the cancel shortcut) no longer pauses the Zoom automations over problems that weren't real: every step the check never got to was counted as failed. A stopped check now leaves things as they were.
- 🐞 **Zoom Meeting Manager**: Sharing the media window works again with the current version of Zoom. M³ said Zoom's share window didn't offer the media window even though it was plainly there, because Zoom now adds each window's position to its name in that list.
- 🐞 **Watched Folder**: On Windows, when the watched folder is on a drive or network share that isn't connected (an unplugged USB drive, a network drive that's offline), M³ no longer keeps a processor core busy for as long as it's open. A watched folder that doesn't exist yet is also picked up as soon as it's created, instead of only after restarting M³ or choosing the folder again in Settings.
- 🐞 **Zoom Meeting Manager**: When M³ runs as a portable app from a folder nested deep inside others, the Zoom Meeting Manager now starts. Its helper couldn't save a file it generates that deep (Windows PowerShell can't), and now keeps it in a shorter folder instead.
- 🐞 **Zoom Meeting Manager**: In the Zoom popup, the notice that Zoom automations are paused now uses the popup's full width, with its button underneath, instead of squeezing its explanation into a narrow column. The notification of a failed Zoom check now closes when the setup assistant opens, instead of staying on top of it.
- 🐞 **Zoom Meeting Manager**: In the Zoom popup, the list of raised hands now uses the popup's full width, with the "Unmute" and "Mute and lower hand" buttons under each name. The buttons used to leave room for only a few letters of the name, and their longer translations didn't fit.
- 🐞 **Media Window**: The media window covers the whole screen again, taskbar included. If it had been left maximized at some point, M³ remembered that and, from then on, made it full screen only within the space above the taskbar.
- 🐞 **Startup**: Refreshing JW Library's list of languages no longer writes out a 128 MB part of the JW Library installer: M³ now reads the list straight out of the installer it downloaded. This fixes the refresh failing when antivirus software removed that part as soon as it was written, and saves that much writing to disk on each refresh.
- 🐞 **Stability**: Fixed an error each time M³'s main screen was closed and set up again, which rarely happens. It also left that screen's handlers for keyboard shortcuts, downloads and other events in place, so they could then react twice.
- 🐞 **Meeting Timer**: The copy button next to the timer remote's addresses, in the timer popup, now copies the address instead of failing with an error.
- 🐞 **Meeting Timer**: The timer remote no longer shows the raised hand all the time. It now only appears when the timer display shows it too: when someone raises their hand in Zoom, or when it's switched on by hand.
- 🐞 **Meeting Quick Actions**: Once the meeting's planned end time has passed, the after-meeting panel now says when the meeting was scheduled to end, instead of saying it "is scheduled to end" above a countdown stuck at 00:00 (when M³ is opened after the meeting without its last song having played, for instance).
- 🐞 **Zoom Meeting Manager**: When Zoom ignores M³'s press of its microphone or camera button, which it does now and then, M³ now presses it once more after a few seconds instead of giving up. Unmuting failed this way during the check M³ makes when it starts, which then paused the Zoom automations.
- 🐞 **Media Export**: When the auto-export folder can't be found or created, for example because it's on a drive that isn't connected, or because the settings came from another computer where the folder was somewhere else, M³ now says so, with a button that opens the setting, instead of quietly exporting nothing.
- 🐞 **Yeartext**: In languages written in the Arabic, Bengali, Malayalam, Myanmar, Tamil, Telugu and several other scripts, the characters the yeartext's own font doesn't have, such as the digits of its scripture reference, now show in Noto Sans or Noto Serif as intended, instead of in a font from the computer.

### 🔧 Chores

- 🔧 **Dependencies**: Updated `brace-expansion` (to 1.1.21 and 2.1.7) and `undici` (to 7.30.1 and 8.12.3) in the app's own dependency tree, which the packaging tools and the native-module build use, and removed the version pins that had kept them on releases later found vulnerable. A daily check now moves any dependency with a security advisory to its fixed release automatically.
- 🔧 **Localization**: The translated FAQ and About pages, and the buttons on the documentation's home page, now come out of Crowdin correct instead of being repaired after every translation update. The automated Crowdin repair no longer puts a space before the heading anchors it fixes, removes the anchors a translation repeats in a heading's title, and approves the localized links it sets for the home-page buttons, since Crowdin only exports approved translations.
- 🔧 **Dependencies**: Updated Electron to version 45.
- 🔧 **Dependencies**: Updated `check-disk-space`, the backup way M³ checks how much disk space is free, to version 4.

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

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom Meeting Manager**: M³ now operates Zoom's participants list, its menus and its Share window without moving the mouse wherever Zoom allows it (checked against a live meeting: admitting, unmuting, muting and lowering a participant's hand, and the "More" menus no longer move it); the mouse is only moved as a last resort, for example to bring Zoom's auto-hidden toolbar back if a posted mouse-move doesn't.
- 🛠️ **Zoom Meeting Manager**: While M³ operates the Zoom app, which can still move the mouse and the focused window for a moment, its window now shows a full-window "M³ is operating Zoom" notice naming what is going on, with a Cancel button, so nobody wonders why the mouse is moving. The same notice shows during the setup assistant's checks and the self-test. A new global shortcut (default Ctrl+Alt+Escape, configurable), active only while an automation runs, cancels it from anywhere, even while Zoom has the focus. Read-only checks, such as watching for raised hands, show nothing.
- 🛠️ **Meeting Timer**: Part durations are now free-form: any part, including Apply Yourself and Living as Christians parts, can be set to any number of minutes, including 0 to skip it, and the change sticks. A warning icon still points out sections whose parts don't add up to the time allotted to them, without changing anything on its own.
- 🛠️ **Meeting Timer**: The number of Apply Yourself and Living as Christians parts can now be chosen in count-up mode as well, so every student part can be timed separately whichever mode is used. New meeting days start with three Apply Yourself parts and two Living as Christians parts.
- 🛠️ **Meeting Timer**: Part counts, changed durations, custom parts and recorded timings are now kept with each day, so they survive restarting M³ and never mix one meeting's timings into another's.
- 🛠️ **Meeting Timer**: The timing report is now produced through M³'s own rendering engine, so part names print correctly in every language and writing direction, its headings are translated, and it includes each part's planned length.
- 🛠️ **Action Island Popups**: Popups such as the media display settings now grow with a tall window instead of stopping at a fixed height and scrolling.
- 🛠️ **Action Island**: The action island's buttons now all use color the same way, so a real problem stands out: a red button only ever means something failed (downloads for a meeting this week, background music that can't play, OBS disconnected, Zoom automations paused); while recording, the record button keeps its usual color and its dot turns red on a gently pulsing white circle; orange when something needs a look (offline, OBS scenes that couldn't be loaded, meeting time with no Zoom meeting open); faded, with its "off" icon, when something is turned off (subtitles, or the timer or media display window); and the same spinner whenever something is in progress (downloading, starting or stopping music, connecting to OBS, checking Zoom). Red used to also mean "turned off", "stopping" and "recording". The download and background music buttons' tooltips now also say what went wrong, and the OBS button can be clicked while it connects.
- 🛠️ **Action Island Popups**: Every popup from the action island is now laid out the same way: its title, a status line under it (with any Refresh button at its end), then its content, and its main action as a full-width button at the bottom, with any secondary actions in a row under it. The media sync popup's Refresh button moved from the title to the status line; the background music, media display and timer popups show their status at the top instead of next to their button; the OBS and recording popups gained a status line and list their recording buttons in the same order; and actions that undo something, like resetting all timings or the custom background, are red text buttons.
- 🛠️ **Media Sync**: Every date in the media sync popup now lines up the same way, whether it's still being checked, done, or has files to show, and the progress summary is set apart from the list.
- 🛠️ **Show Image for Zoom Participants**: The button that shows an image to Zoom participants has a clearer new icon: the picture on a meeting's main screen, above the participants.
- 🛠️ **Shared Folder**: The folder monitoring settings are now called "Shared folder" and have moved to the top of the Integrations category in Settings, where they're easier to find, with clearer explanations of how the dated folders work.
- 🛠️ **Shared Folder**: A new "Delete past meeting folders" setting lets you keep each week's dated folders and their files, instead of having them deleted from the shared folder (for everyone who uses it) once the week is over. It's on by default, as before.
- 🛠️ **Accessibility**: The "Drag and drop files here or click to browse" area of the "Add more media" dialog, and the video tiles in the "Publication media" dialog, can now be reached with Tab and used with Enter or Space, not just the mouse; a video tile is also highlighted while it has the keyboard focus, as it is on hover.
- 🛠️ **Zoom/Pan**: Image thumbnails can now be zoomed by pinching on a touchpad, and a zoomed-in image is moved around by dragging its thumbnail with the mouse, instead of with arrow buttons. While an image is zoomed in, dragging its thumbnail only pans it and can no longer move the item in the list by accident; the rest of the row still drags it as usual. An image now also stays zoomed when its item is moved to another section, so its thumbnail keeps matching the media window. The zoom and reset buttons have a soft glow so they stay visible on any image, and zooming out no longer leaves the image pushed past its edge.
- 🛠️ **Disk Space**: M³ now says when it couldn't save a file because the disk is full, whether while downloading media, converting images to videos or unpacking a publication, instead of failing without explanation.

### 🐞 Bug Fixes

- 🐞 **OBS Recording**: M³ no longer shows a recording in progress when OBS Studio didn't actually start it, for example because its recording path doesn't exist or its disk is nearly full. M³ now waits for OBS Studio to confirm that it's recording, with a spinner on the button, and says so if it doesn't. Stopping a recording that OBS Studio had already stopped also no longer leaves M³ showing a recording that can't be stopped.
- 🐞 **Bible Dialog**: After choosing a first verse, the verses before it no longer show as selected while the mouse isn't over the verse list; the range now only previews up to the verse under the mouse.
- 🐞 **Shared Folder**: Fixed files added to, replaced in or removed from the shared folder sometimes not being picked up when many changes arrived at once, as often happens with cloud storage apps: a new file could fail to appear in the media list, a replaced file could disappear from it, or a removed one could stay listed.
- 🐞 **Videos That Never Load**: A video that never finishes loading, such as a cloud storage file that never downloads, no longer leaves the app waiting forever for its duration and thumbnail, which could also hold up every later change in the shared folder. After 45 seconds it's added without them.
- 🛠️ **Zoom Meeting Manager**: A "raised their hand" notification now stays until the operator acts on it, and goes away by itself when that participant lowers their hand before being picked.
- 🐞 **Zoom Meeting Manager**: Fixed the "M³ is operating Zoom" notice staying up, with its Cancel button spinning, when the run behind it (such as the startup check) kept polling after a cancel. One press on Cancel now frees the window at once, a cancel also stops the read-only lookups the automations poll with, a run that doesn't unwind within 15 seconds is force-ended, and no run may last more than 5 minutes.
- 🛠️ **Zoom Meeting Manager**: The "Zoom automations paused" notice in the Zoom popup now says that the line under it is what failed at the last check.
- 🐞 **Zoom Meeting Manager**: Fixed "Ask all to unmute" failing whenever someone had a reaction or a raised hand, because Zoom then adds a "Clear all feedback" entry next to it in the participants menu.
- 🐞 **Zoom Meeting Manager**: Fixed the automatic media sharing in Zoom not stopping when a video ended on its own (it only stopped when media was stopped by hand).
- 🐞 **Zoom Meeting Manager**: Fixed the automatic media sharing in Zoom showing the "M³ is operating Zoom" notice and then a "Sharing failed" error whenever media was shown with no Zoom meeting open, for example while preparing media during the week. M³ now first checks, without moving anything, that a Zoom meeting is open, and leaves Zoom alone if not; it only says so around meeting time, when it warns that the media wasn't shared in Zoom. If sharing does fail, the error now says to share the media window from Zoom by hand, and a cancelled share is no longer also reported as failed. When media stops, M³ now only stops a share it started itself, so a share started by hand in Zoom is left on.
- 🛠️ **Zoom Meeting Manager**: The Zoom button on the action island now shows how Zoom is doing: red when the Zoom automations are paused after a failed check (instead of a small dot), orange when it's meeting time but no Zoom meeting is open, as usual while a Zoom meeting is open, faded when there's no meeting coming up and no Zoom meeting open, and a spinner while M³ checks Zoom. Its tooltip says which.
- 🐞 **Zoom Meeting Manager**: Fixed the check that opens the Zoom meeting before each meeting being skipped when M³ had been left open since an earlier day, or when another day was selected in the media calendar as it ran. It now runs again each day while M³ stays open, and goes by today's date. It also no longer shows the "M³ is operating Zoom" notice when it has nothing to do, such as on a day without a meeting.
- 🐞 **Meeting Timer**: Fixed changes to the duration of Apply Yourself and Living as Christians parts being silently undone, with no way to set a part to 0 minutes or to a length that didn't add up to the section's usual total.
- 🐞 **Meeting Timer**: Fixed a part whose length had been reduced to 0 still being listed with a default length, while its countdown went straight into overtime.
- 🐞 **Meeting Timer**: Fixed count-up mode only ever listing one Apply Yourself part and one Living as Christians part.
- 🐞 **Meeting Timer**: Fixed one meeting's recorded start and end times carrying over into the next meeting's list and report when M³ stayed open in between.
- 🐞 **Meeting Timer**: Fixed the ahead/behind indicator never showing for custom parts.
- 🐞 **Meeting Timer**: Fixed the timer display's clock always using English AM/PM in 12-hour mode: it now follows M³'s language.
- 🐞 **Meeting Timer**: Fixed the timer button and popup still showing the timer display as open after its window was closed from outside M³ (for example with Alt+F4).
- 🐞 **Meeting Timer**: Fixed the timer window opening at a very large size the first time it was shown on a computer; it now starts in a corner of the main window's screen.
- 🐞 **Yeartext & Icons**: Fixed the yeartext font and media icons failing to load for some congregations, depending on their Website setting.
- 🐞 **Yeartext**: Fixed the yeartext never updating for some congregations, depending on their Website setting.
- 🐞 **Website Setting**: Publication search and browsing, congregation lookup, the automatic meeting schedule update, and presenting a website now always use the address set in the Website setting, with no fallback to the default address; the JW Stream and conventions website options are only offered with the default address. Clearing that field now restores the default address, after a confirmation.
- 🐞 **Media Display**: Fixed videos and audio that hadn't finished downloading yet failing to play for some congregations, depending on their Website setting.
- 🐞 **Media List**: Fixed an error when dropping something onto the media list right after it had changed (for example just after importing a publication's media).
- 🐞 **Cache**: Fixed M³ failing to record when a publication folder was last used (with a burst of "operation not permitted" errors) on Windows computers where its small tracking files had been marked as system or read-only files, which could make the automatic cache cleanup misjudge which media was still in use.
- 🐞 **Media Fetching**: Fixed meeting parts occasionally coming up empty on older or slower computers right after starting M³, while it was busy downloading and extracting publications.
- 🐞 **Custom Background**: The image picker shown after choosing a publication as the media display's custom background can now be closed with Esc or by clicking outside it, like other dialogs.
- 🐞 **JW Library Playlists**: Fixed item previews not showing when importing a `.jwlplaylist` file whose name contains a `#`.
- 🐞 **Publications**: Fixed a publication's media going missing on every start after its extracted database was damaged, for example by a crash or power cut while M³ was extracting it. M³ now detects a damaged database and extracts it again from the downloaded publication.
- 🐞 **Media Fetching**: Fixed a meeting's entire media list coming up empty when just one of its SVG illustrations couldn't be loaded. Now only that one image is affected.
- 🐞 **Media List**: Fixed dragging selected media items to reorder them not doing anything, including a single item you had just clicked. Dragging a selected item now moves exactly the highlighted items in that section, including selections made with the keyboard (Ctrl+A, Shift+arrows).
- 🐞 **Startup**: Fixed M³ unpacking the entire JW Library installer, about 1 GB of files, every time it started, just to read JW Library's list of languages. That list is now refreshed every few months again, only the one file it needs is extracted, and the leftover installer files are removed, freeing about 1 GB on many computers. This also fixes "operation not permitted" errors where antivirus software blocked those files, and the list sometimes being read from an older version of JW Library.
- 🐞 **Help Text and Documentation**: The explanation of "Do not automatically share images" now names the button that actually shares the image ("Show image for Zoom participants"), and the documentation now uses the current names of that setting and of "Cache songbook video files" and "Enable media playback".
- 🐞 **Media Preview**: Fixed the media preview turning itself off right after being opened, with a warning that it couldn't keep up, when the media window had stopped reporting how far along the media was. The preview now waits for the media window to report its position again, and never tries to jump past the end of a video.
- 🐞 **JW Library Playlists**: Items imported from a JW Library playlist that doesn't record a video's full length now keep their end trim, and an item trimmed only at the start shows its range as running to the end of the video (as it plays), instead of ending at 0:00.
- 🐞 **Media Window**: If the media window stops working (for example when it runs out of memory), M³ now restarts it on its own and stops whatever was playing, saying so, instead of leaving a blank media window and a media item that looks like it's still playing. If it keeps stopping, M³ suggests restarting the app.
- 🐞 **JWPUB Files**: When a JWPUB file you select or drop can't be read, M³ now tells you why and how to fix it, based on where the file is: on your phone (shown in File Explorer by Windows), in cloud storage such as OneDrive or iCloud that hasn't downloaded it yet, on a network folder or removable drive that can't be reached, or moved or in use by another program. Previously, a file on a phone or one that Windows reported an unexpected error for failed with no explanation.
- 🐞 **Bible Dialog**: Fixed Bible books being listed twice when a secondary media language is set, and verses added from the dialog then sometimes being titled with another book's name. Each book is now listed once: books with no recording in the media language use the secondary media language's recording, and books with no recording in either language show their own name.
- 🐞 **Media List**: Fixed a media item's thumbnail sometimes never appearing after a single failed attempt to find it.
- 🐞 **Migrating from the old app**: Settings imported from a pre-M³ install now keep a background music volume of 0, instead of setting it to 100%.
- 🐞 **Meeting Timer**: When counting up with the "Analog clock with time arc" display and the countdown warning turned on, the arc now turns orange only in the part's last minute, instead of being orange from the start.

### 🔧 Chores

- 🔧 **Security**: Hardened the "Open folder" buttons so they only ever open a real folder, never a file or an app bundle disguised as one.
- 🔧 **Dependencies**: Removed the PDF library that was only used for the meeting timing report.
- 🔧 **Dependencies**: Updated `p-queue` to version 10. Days that one media refresh adds while another is finishing are no longer dropped.
- 🔧 **Keyboard Shortcut Automation**: Switched the native module used to send keyboard shortcuts from the `@jitsi/robotjs` fork to the actively maintained upstream `robotjs` package, which now ships prebuilt binaries for every platform M³ supports.
- 🔧 **Error Reporting**: A watched folder on a cloud-synced or network drive (Google Drive, OneDrive, a mapped drive, etc.) that briefly can't be read mid-sync is no longer reported as an error, and neither is a brief outage on GitHub's side while checking for updates.
- 🔧 **Error Reporting**: Fixed error reports from some of M³'s background file operations (such as reading a folder's contents, or hiding and unhiding its small tracking files) never being sent, so problems there can now be diagnosed and fixed.
- 🔧 **Error Reporting**: A video or song that M³ reads before it has finished downloading or copying (so the file is still incomplete) is no longer reported as an error, as was already the case before a recent update to the library M³ uses to read media details.
- 🔧 **Error Reporting**: When M³ can't read the JW Library download it gets its list of languages from, the error report now says which file couldn't be read and how big it was.
- 🔧 **Error Reporting**: The media preview now reports turning off its picture smoothing on a computer too slow for it at most once per session, instead of each time it happens.

## v26.10.0

### 🛠️ Improvements and Tweaks

- 🛠️ **Downloads**: Media downloads now pick up where they left off after a dropped connection, instead of starting over — a big help on slow or unreliable connections. Under the hood, M³ now uses its own download engine, which also lets it tell a file that's missing on the server apart from a network problem.

### 🐞 Bug Fixes

- 🐞 **Media Fetching**: Fixed meeting media failing to load for some congregations, depending on their Website setting — a security tightening in v26.9.1 accidentally blocked some legitimate media servers.
- 🐞 **Media Fetching**: Fixed meeting parts occasionally coming up empty (or reporting a missing document) while M³ was busy — for example while extracting a large publication or downloading many songs at once — because publication lookups waiting in line were mistaken for a frozen database reader.
- 🐞 **Publications**: Fixed a perfectly good publication file occasionally being deleted (and re-downloaded) when M³ was briefly too busy to release its database before re-extracting it, and a just-downloaded publication failing to open when antivirus software briefly locked it for scanning.
- 🐞 **JW Library Playlists**: Fixed importing the same `.jwlplaylist` file a second time (for example after updating it in JW Library) failing with an error until M³ was restarted, or showing the previous version's items.
- 🐞 **Media Window**: Fixed a rare error when the media window was closed at the exact moment M³ was repositioning it (for example right after startup).
- 🐞 **OBS Studio**: Turning the OBS integration off now properly resets its connection status, so turning it back on reconnects cleanly instead of briefly acting on the old, closed connection.
- 🐞 **Thumbnails**: Fixed video thumbnails failing to save on computers whose Windows username (or any folder in the media path) contains a dot.
- 🐞 **Media Fetching**: A request to the official website that times out on a slow connection is now retried automatically, as intended, instead of failing on the first attempt.
- 🐞 **Downloads**: Fixed media downloads that could stay paused, or never start at all, until M³ was restarted. A download interrupted by a connection problem is now retried (and shown as failed if it keeps failing) instead of silently holding up every download queued behind it, and a download that stops receiving data is restarted automatically. Downloads are also no longer held back whenever free disk space drops below 10 GB — only once it is critically low (under 1 GB) — and they resume on their own once space frees up.

### 🔧 Chores

- 🔧 **Error Reporting**: Cut down on noise from expected, harmless errors so real problems stand out: temporary read errors and timeouts from cloud-synced folders (iCloud Drive, OneDrive, Dropbox, etc.) — including when importing files from them — are no longer reported as failures, and M³ no longer tries to recreate folders on a drive that has been unplugged or renamed when a custom media folder lived there. Starting to present a website no longer logs a bogus media playback error, OBS Studio answering "not ready yet" while it is still starting up is now waited out instead of reported, and not being able to reach GitHub to set up the video converter (FFmpeg) is no longer reported as an error.

## v26.9.1

### 🐞 Bug Fixes

- 🐞 **Settings**: Fixed a rare crash (`blur is not a function`) that could occur when a date or time field's picker popup opened via certain interactions.
- 🐞 **Sign Language Videos**: Fixed the background sign-language list update failing with a file-not-found error after its download had to fall back to a temporary folder (e.g. a temporary permissions issue with the usual one).

### 🛠️ Improvements and Tweaks

- 🛠️ **Downloads**: When M³ detects a pattern of download issues it already expects for your connection, it now shows a gentle reminder to check your internet connection and the Website address in Settings.

### 🔧 Chores

- 🔧 **Error Reporting**: A failed Watchtower Study Edition download and a failed camera/screen-share stream teardown could each be misreported — the former masked as a generic "no database file found" instead of the real cause, the latter generating a second, misleading error alongside the real one. Both now report accurately. A transient network hiccup while fetching a font or the yearly text is also no longer reported as a hard error, matching the same handling already used elsewhere for flaky connections.

## v26.9.0

### ✨ New Features

- ✨ **Before/After Meeting Quick Actions**: A new big-button panel assists with the run-up to and immediately after each meeting — a live countdown, one-tap background music start/stop, start/stop recording, and a per-congregation checklist grouped into categories and editable from Settings. The before-meeting panel auto-dismisses once the meeting starts and the checklist is complete (or after a short grace period), and can always be dismissed manually.

### 🛠️ Improvements and Tweaks

- 🛠️ **Platform Support**: This is the last version of M³ that supports 32-bit Windows and macOS 12 (Monterey). Future releases will require a 64-bit version of Windows and macOS 13 (Ventura) or later; users on these systems are warned in-app and will no longer be offered app updates after this version.
- 🛠️ **Media Window**: The windowed media window can now reach Full HD (1920×1080) on large enough screens, move requests arriving mid-transition are queued instead of dropped, and a watchdog keeps the window responsive when a fullscreen-exit request is ignored.
- 🛠️ **Timer Window**: Positioning now waits for a fullscreen transition to actually finish before applying the next move, the same protection already in place for the media window — a move request arriving mid-transition is now queued instead of risking a corrupted position.
- 🛠️ **Performance**: SQLite queries now run in a main-process worker thread, HEIC photos are decoded in a separate utility process (importing iPhone photos no longer stutters the interface), download-progress updates are throttled, display snapshots and OBS-password encryption are cached, and store persistence is debounced.
- 🛠️ **Update Lifecycle**: The app now lets the main window catch up on a missed update-lifecycle event, so update banners and prompts stay accurate; a pending update that's actually a downgrade (e.g. switching off beta updates back to the latest stable release) is now labeled as such before you install it.
- 🛠️ **Media Preview**: The preview thumbnail now mirrors the media window's actual output directly instead of re-decoding the same file a second time — it also now shows a live camera feed and images, not just video, and looks noticeably sharper at its small size.
- 🛠️ **Memorial**: Added the 2029 Memorial date.
- 🛠️ **Media List**: Watchtower footnote tags now show only the asterisk marker, stretched across the full tag height with the icon vertically centered.
- 🛠️ **Advanced Settings**: Changing the "Website address" setting now shows a confirmation explaining what trusting the new address means before it takes effect, since it controls where M³ downloads media from.
- 🛠️ **Accessibility**: Media items in the calendar can now be selected and multi-selected with the keyboard (Enter/Space, plus Ctrl/Shift for multi-select), not just the mouse; media items, dividers, groups, custom sections, and now a group's own child items too, can all be reordered with keyboard-operable move-up/move-down controls in addition to drag-and-drop; icon-only buttons in the timer popup now have proper screen-reader labels; the Settings category rail now keeps a screen-reader-visible label and shows a tooltip on hover at the narrower icon-only window width, instead of losing its label entirely; the website window's zoom/back/forward/refresh/stop-mirroring buttons now have proper screen-reader labels too; video tiles from the official website and PDF page-selection tiles can now be selected with the keyboard, not just the mouse; and a configured keyboard shortcut is now a single labeled, focusable control instead of one redundant tab stop per key.
- 🛠️ **Meeting Timer**: A mismatched AYFM/LAC part duration is now flagged with a warning icon and explanation, not just a color change; resetting a part's recorded timing now asks for confirmation first, since it's used in the exported timing report and can't be undone.
- 🛠️ **Initial Setup**: The OBS Studio port/password step now shows an inline "Connected" / "Could not connect" banner as you type, instead of the only feedback being a small footer button; a "Cancel" action is now available on every step instead of only the first; steps with a required field now show a short hint when "Continue" is disabled, instead of just a greyed-out button with no explanation; and navigating away from an unfinished setup via the nav drawer or header now asks for confirmation first, instead of silently abandoning a half-configured congregation profile.
- 🛠️ **Cache Location**: The Settings explanation for the cache location folder now clarifies that changing it doesn't move already-cached files — content not yet present in the new location is simply re-downloaded or re-extracted there.
- 🛠️ **Present Website**: The page's own instructions now mention the zoom and navigation buttons available once the website window is open, instead of leaving a first-time user to notice them on their own.

### 🐞 Bug Fixes

- 🐞 **About Dialog**: Fixed "What's New" feature descriptions showing a stray leading colon in languages that put a space before the colon (e.g. French) or use a full-width colon.
- 🐞 **Localization**: Fixed corrupted release-notes version headers (French, Spanish, Finnish) that hid those releases from the About dialog's "What's New" carousel, and added hourly Crowdin auto-repair so localized version numbers are reset to the English source.
- 🐞 **Localization**: Crowdin auto-repair now also resets dangling publication/OBS links, mangled link casing, and localized parameter names in translations (e.g. Italian, Slovenian, Estonian), which previously rendered as raw key fragments.
- 🐞 **Paragraph Tags**: Ignored incidental numbers in media captions unless the caption has a structural paragraph-reference pattern, while preserving paragraph references across languages.
- 🐞 **Media Preview**: The preview no longer disables itself when it repeatedly drifts from the media window — it falls back to lighter video rendering first, and only turns off if drift persists even then. False drift detection at high playback speeds and during paused scrubbing was also fixed.
- 🐞 **Meeting Quick Actions**: Dismissing the before- or after-meeting panel is no longer permanent for the rest of the session — an inobtrusive banner with a "Show" button appears in its place while it would otherwise still be relevant.
- 🐞 **Dynamic Media**: A dynamic media item that's no longer present in a fresh fetch (e.g. removed from the official website) is now actually removed from the schedule instead of lingering indefinitely, unless it's the item currently playing.
- 🐞 **Localization**: Fixed corrupted Estonian translations that crashed the Settings page, and added automated Crowdin repair so corrupted source strings can't break the app again.
- 🐞 **OBS Integration**: Stopped UUID scene IDs from being sent as scene names (which made OBS report "No source was found by the name of"), scene-list fetch failures are now surfaced in the interface instead of failing silently, and the recording indicator now re-checks OBS's actual recording state after a reconnect instead of potentially showing stale status.
- 🐞 **Watched Folders**: Refused to read or write watched-media section-order files outside the watch folder, made section-order removal atomic, and retried transient Windows file locks during writes and unzip.
- 🐞 **Reliability**: Watch-folder errors caused by transient cloud-sync artifacts (e.g. a Google Drive folder swap mid-sync) are no longer misreported as app bugs, and a media file that is still downloading no longer trips a recurring "End-Of-Stream" metadata-parse error.
- 🐞 **Media Player**: Stopped camera capture when playback is cleaned up, fixed audio auto-advance and loop-trim behavior, and a video/audio file that fails to play (corrupted download, unsupported codec) now advances past it and reports the failure instead of leaving the display stalled on a blank screen indefinitely.
- 🐞 **Timer**: Fixed display flashes when stopping or showing the timer window, unpadded times in validation messages, and option lists not refreshing after an app-language change.
- 🐞 **Reliability**: Fixed broadcast-channel, drag-listener, and font-cache leaks, stopped accumulating website-window IPC listeners, guarded display/timer popups against screen-lookup hangs and IPC pile-up, added a main-process safety net so an unexpected error in a background task (like queueing a download or repositioning the media window) is reported instead of silently going unnoticed, moved image-dimension reading (used when converting a photo for the media window) into its own process with a timeout so a malformed image file can no longer freeze the whole app, stopped a failed photo/audio-to-video conversion from leaving a broken file behind that a later attempt could mistake for a finished one, narrowed the app's content-security policy to the specific hosts it actually talks to instead of allowing any HTTPS/WebSocket destination, and downloads that were paused going into system sleep now automatically resume on wake instead of staying paused until manually restarted.
- 🐞 **Fonts**: Clarified the error when the JW icon font URL can't be resolved, and skipped font fallback when the CDN URL is empty.
- 🐞 **Cache Folder**: Invalid custom cache folders are now flagged on permission errors instead of surfacing raw access errors.
- 🐞 **Offline Resilience**: The song picker and background music library now fall back to cached data when offline, and background-music refresh and download were hardened.
- 🐞 **Background Music**: Fixed a boot crash ("Must be called at the top of a setup function") when the music store was created before any component mounted; it now translates through the global i18n composer.
- 🐞 **Migrating from the old app**: A congregation profile imported from a pre-M³ install could end up missing every setting added since (including Before/After Meeting Quick Actions), potentially crashing if that feature was then enabled — every current default is now correctly backfilled during the migration.
- 🐞 **Updates (macOS)**: Clicking "Quit & Install" could silently do nothing if the main window's own quit-confirmation logic intercepted the close first.
- 🐞 **Settings**: The invalid-setting indicator on a category could count a setting that was actually hidden by another setting, leaving no visible row to fix it on; searching Settings for "quick action" or "checklist" now finds the Before/After Meeting Quick Actions checklist editor, which previously never matched; deleting a custom checklist category or task now asks for confirmation first, since a category delete also removes every task in it.
- 🐞 **Before/After Meeting Quick Actions**: Dismissing a panel now asks for confirmation first, since it can't be brought back for that meeting without restarting M³.
- 🐞 **Downloads**: Handled files that vanish mid-poll, capped concurrent directory creation, retried metadata fetches on transient network errors, made "cancel all" actually stop a download that was still starting up instead of letting it keep running in the background, stopped the same file from being queued twice when requested again while it was still waiting for a download slot, paused the queue (with a warning) instead of continuing to fill up an already critically low disk during a long download session, now automatically retries a download a couple of times before giving up instead of requiring a manual resubmit for every transient network blip (re-checking whether the destination folder is still usable before each retry, instead of repeatedly failing against one that had become unavailable), and fixed a case where downloads paused for low disk space could resume again on their own before space had actually freed up.
- 🐞 **Error Reporting**: Stopped reporting a batch of transient or benign errors (503 responses, yeartext network noise, empty additional items, FFmpeg offline failures, duplicate preload causes, and transient auto-updater network errors (ERR_NETWORK_IO_SUSPENDED)).
- 🐞 **Media List and UI**: The section color picker no longer shows a stale value after reopening, announcement banners no longer get dropped or leak intervals, the "stop playing media first" notification now uses warning styling like other blocked-action notifications instead of neutral styling, and a visibly mismatched patch that could appear behind a media item's drag-handle/"..." button while hovering or clicking it is gone.
- 🐞 **Media List Drag and Drop**: Dropping something onto the media list that wasn't actually being dragged within M³ (an OS file drag, for example) could crash the interface — this is now handled gracefully.
- 🐞 **Reliability**: A malformed or corrupted HEIC photo could hang the background process that decodes it, silently blocking every subsequent HEIC import for the rest of the session — it's now timed out and recovered from automatically, the same way an unresponsive image-dimension read already was; background-music queue building is now guarded against a malformed song-duration response that could otherwise freeze the interface.
- 🐞 **Quick Start Guide**: The tour is now marked as seen only once it's actually been shown and dismissed, rather than the moment it's requested — a guide that didn't appear on its first attempt is no longer permanently skipped for that congregation.
- 🐞 **Meeting Schedule**: The "Refresh meeting schedule" settings button now always shows a result — updated, already up to date, or couldn't check — instead of staying silent unless something actually changed.
- 🐞 **Supply-Chain Hardening**: The PDF-reading and font-download scripts M³ loads from a CDN are now pinned to a specific, reviewed version instead of always fetching whatever is newest.
- 🐞 **Startup Files**: Window-position and crash-detection files are now written atomically (temp file plus rename), so a crash or power loss mid-write can no longer leave one of them corrupted — which, undetected, could silently mask a real crash loop.
- 🐞 **Crash-Loop Detection**: Quitting and quickly relaunching M³ no longer counts toward the crash-loop threshold that disables hardware acceleration — only a launch following a session that never shut down normally (an actual crash, forced quit, or power loss) does now; a fresh install's very first launch is also no longer miscounted as an actual crash.
- 🐞 **Meeting Media Freshness**: Responses from the official website are no longer cached indefinitely for the life of a running session, and a corrected video, audio recording, or caption for a day already loaded is now picked up automatically instead of requiring a restart — while still keeping any hidden/reordered items exactly as the user left them.
- 🐞 **Congregation Deletion**: Deleting a congregation now also clears its dismissed announcements, quick-start-tour, and cached meeting-schedule data immediately, instead of leaving them behind indefinitely (or until the next app restart).
- 🐞 **Congregation Switching**: Rapidly picking a second congregation before the first switch had finished could leave the app navigating based on the wrong profile's settings; the picker now finishes one switch before starting another.
- 🐞 **Keyboard Shortcuts**: Picking a key combination already assigned to another shortcut is now rejected with an explanation, instead of appearing to work while silently never taking effect.
- 🐞 **OBS Integration**: M³ now automatically attempts to reconnect if OBS closes, crashes, or restarts while it's running, instead of requiring a manual retry click; a stalled connection attempt also no longer gets stuck in a "connecting" state that blocked both automatic and manual retries.
- 🐞 **Settings Validation**: A free-text setting (like the OBS port) that's left in an invalid state when you click away is now reverted to its last valid value with an explanation, instead of silently saving exactly as typed.
- 🐞 **Media Auto-Export**: A file that fails to convert during automatic export now shows a warning naming how many files were affected, instead of silently vanishing from the export folder with no explanation.
- 🐞 **Timer**: A backward system clock change (daylight saving, time sync, manual adjustment) while the timer is running or paused no longer garbles the displayed time or makes it briefly count in the wrong direction.

### 🔧 Chores

- 🔧 **CI**: Pull requests that touch the docs site now run a `docs:lint` gate, so corrupted Crowdin translations are rejected before they can merge and break the docs deploy.
- 🔧 **Dependencies**: Updated Quasar, Electron, Vue i18n, ESLint, Sentry, and several other dependencies.
- 🔧 **Docs**: Fixed the renamed VitePress image option and deduplicated heading anchors to unblock the docs build.
- 🔧 **Dev Tooling**: Added dev-only demo-mode tooling and made the Electron rebuild script cross-platform.
- 🔧 **Release Process**: Renamed the in-progress changelog section from `vPENDING` to `UPCOMING VERSION` and now syncs it into the release notes for early translation.
- 🔧 **Dependencies**: Pinned `plist` to `3.1.1` in both dependency trees so the packaging toolchain picks up the patched `@xmldom/xmldom` — the pinned `plist@3.1.0` otherwise keeps the vulnerable `0.8.x` line installed (and can't simply be paired with the fixed `0.9.x`, whose stricter parser it doesn't support), which Dependabot cannot resolve on its own.
- 🔧 **Dependencies**: Replaced `image-size` with the actively maintained, pure-JavaScript `probe-image-size` for reading photo dimensions, after `image-size` gained infinite-loop DoS advisories with no fixed release published; reported dimensions and EXIF orientation behavior are pinned by contract tests, and the isolated worker process with its timeout is unchanged.

## v26.8.0

### ✨ New Features

- ✨ **App-Wide Redesign**: A broad visual and interaction refresh across dialogs, the media list/header, Settings, and the Setup Wizard. The Setup Wizard is now a one-question-per-screen flow with a progress bar. All prompts were replaced with a consistent branded dialog, and PDF page-range selection (for publication and drag-and-drop imports) now uses a thumbnail-grid picker instead of a free-text prompt. Added a new Quick Start Guide tour after the Setup Wizard completes. Also includes refreshed card/header styling with dark-mode-aware shadows and several dark-mode contrast fixes (focused field labels, download-progress percentages).
- ✨ **Settings Page**: Reworked into a two-pane layout, with a new global Preferences section for auto-update/beta-update toggles moved out of the About dialog (which is now purely informational).
- ✨ **Add More Media Button**: Added a setting to choose exactly which meeting sections show the "add more media" shortcut button, along with a setting for a compact (icon-only) mode.
- ✨ **Media List**: Items now show loading skeletons while being added instead of appearing empty, media groups show a hidden-item count in their badge (e.g. "9 items (2 hidden)"), children within a group can be reordered via drag-and-drop, and at very narrow window widths items collapse into compact, tooltip-carrying chips instead of crowding the row.

### 🐞 Bug Fixes

- 🐞 **macOS Permissions**: Fixed EPERM errors reading or writing custom cache, watch, or additional-media folders on macOS by activating the security-scoped bookmark before every filesystem call made from the preload/renderer process (not just main-process zip reads), and by detecting stale permission grants via a read probe against an existing file instead of a newly-created one, which Apple's Documents/Desktop protection doesn't gate.
- 🐞 **Cache Cleanup**: Stopped cache cleanup from erroring on non-date folders (e.g. "Additional Media") inside user-configured watch/export folders, made it resilient to a failed additional-media path lookup instead of aborting entirely, and matched both `YYYYMMDD` and `YYYY-MM-DD` date-folder naming.
- 🐞 **Cloud-Sync Folders**: Recognized localized Google Drive "Mirror files" folder names (not just the English default), widened the shared Windows lock retry with exponential backoff for slower Dropbox locks, tolerated expected network-path errors when watching meeting-day folders, copying additional media, or exporting media to a cloud-synced destination, and added a retry for transient locks when creating the dated auto-export folder or writing a captured video thumbnail.
- 🐞 **OBS Integration**: Stopped OBS scene/recording calls from throwing when issued before the connection finished identifying, stopped an OBS websocket disconnect race and a scene-switch failure from being reported as bugs, and fixed a brief yeartext flash during OBS's own scene transition when media ends.
- 🐞 **Background Music**: Added a cooldown before retrying auto-start after a failure, which previously could retry nonstop for as long as the auto-start window stayed open, and stopped benign playback interruptions from being treated as errors when starting music or advancing to the next track.
- 🐞 **Error Reporting**: Stopped reporting transient font-load fallback recovery, benign teardown races when tearing down the media player, network errors from the What's New fetch, and HTML error pages returned where JSON was expected; fixed a raw error object losing its message when reported; and fixed a renderer-process crash from a platform check that only works in the main process.
- 🐞 **Media List and Player**: Fixed hiding one child in a media group hiding the entire group, corrected video marker end-time trims and a duplicate-clip bug affecting separate trims of the same file, fixed a false "no media" message flashing before a congregation finishes loading, fixed being unable to type spaces in Settings text/search fields, and replaced the reset-order icon with a clearer custom glyph.
- 🐞 **Sign-Language Media**: Corrected language resolution and file matching so valid nested/extract sign-language videos are no longer treated as unavailable.
- 🐞 **Additional Media**: Fixed a migration that was silently dropping additional media dated with slash-separated (`YYYY/MM/DD`) dates instead of migrating them.
- 🐞 **Localization**: Fixed a corrupted Dutch translation for "previous" that crashed rendering wherever it was used.

### 🔧 Chores

- 🔧 **Dependencies**: Updated Sentry (core, Vue, Electron), Quasar, Vite, ESLint, Playwright, vue-i18n, vue-tsc, and several other dependencies.

## v26.7.8

### 🛠️ Improvements and Tweaks

- 🛠️ **Update Notifications**: Replaced the auto-update banners with in-place notifications. The "ready to install" notification stays open until the app is quit or the notification is dismissed.

### 🐞 Bug Fixes

- 🐞 **Crash Recovery**: Fixed GPU-fatal-crash detection reading the wrong Sentry context, so it never actually tagged the crash it was written for, and now proactively relaunches the app (with hardware acceleration already disabled) after a second in-session GPU crash instead of waiting for Chromium to force-quit uncontrolled.
- 🐞 **Meeting Icons**: Fixed meeting icons (public talk, Watchtower, etc.) sometimes rendering blank on first load until navigating away and back, caused by a non-reactive dependency on the async `jw-icons` glyph map.
- 🐞 **Media Preview**: Throttled preview/live playback sync checks to roughly every 5 seconds instead of every playback tick (~300ms), while still resyncing immediately on real transitions (source change, play/pause) and on scrubbing while paused.
- 🐞 **Error Reporting**: Stopped reporting transient network blips from the auto-updater's request layer that were bypassing the existing error allowlist, and metadata-thumbnail lookups that still have a working video-frame fallback, and added congregation ID and file path context to update-marker read errors.
- 🐞 **Watched Folders**: Serialized concurrent watched-media section-order writes per file to stop a race where overlapping saves could fail, and added a retry for transient Windows file locks (e.g. from Dropbox) during those same writes.
- 🐞 **Cache Cleanup**: Stopped stray non-folder entries (e.g. macOS `.DS_Store`) from breaking expired date-folder cleanup, and treated corrupted `.last-used` marker files as missing instead of misreading them as "used today" and skipping cleanup.

## v26.7.7

### ✨ New Features

- ✨ **Media Preview Quality**: Media preview now renders video frames via canvas with high-quality downscaling, fixing jagged/blurry previews (especially on text-heavy content like songs). The preview also auto-disables itself if it has to repeatedly correct playback drift on a single video, with a one-click way to turn it back on.

### 🐞 Bug Fixes

- 🐞 **Cache Cleanup**: Fixed dated watched/export folders never actually being cleaned up, since cache cleanup was in some cases running before a congregation had been selected.
- 🐞 **Watched Folders**: Stopped a disabled or leftover auto-export folder path from blocking the folder watcher whenever a watched folder's name merely shared a prefix with it.
- 🐞 **Fonts**: Resolved font URLs dynamically instead of from hardcoded, version-pinned paths that went stale, and stopped italic font variants from being matched ahead of the intended upright glyph. Also retried the `jw-icons` font download once before falling back to the static glyph map if the font file went missing (e.g. due to antivirus quarantine on Windows).
- 🐞 **JWPUB and Zip Import**: Captured directory listings on genuine (non-race) `ENOENT` errors during thumbnail extraction to aid diagnosis, and fixed the same playlist import running twice concurrently on a normal file drop, which could cause renames to race each other.
- 🐞 **Media Preview**: Fixed the preview racing ahead of and visibly resyncing with the actual media window, by waiting for confirmed, moving playback before starting it.
- 🐞 **Error Reporting**: Matched additional "Failed to fetch" network-error variants so they're no longer reported to Sentry, preserved `Date` objects instead of silently corrupting them into `{}` when relaying data across some internal calls (which could collapse a day's media onto today), and preserved filesystem error codes/syscalls across Electron's context bridge so related errors group correctly and benign-race detection works.

### 🔧 Chores

- 🔧 **jw-icons Fallback Map**: Added a monthly automated check that rediscovers the `jw-icons` glyph map's source font URL and opens a PR when it changes, instead of relying solely on manual updates.
- 🔧 **Logging**: Reduced log noise from routine media section updates.
- 🔧 **Dependencies**: Updated `p-queue`, `postcss`, and `brace-expansion`.

## v26.7.6

### ✨ New Features

- ✨ **CBS Video Exclusion**: Added a setting to exclude Congregation Bible Study videos from specific publications (defaults to the **Walk Courageously With God** book), with a searchable publication picker.
- ✨ **Document Page Numbers**: Publication Media and JWPUB import listings now show each document's page number (or numbers when there are multiple pages) after its title. This can help you to quickly find specific media when you know the page number on which it is found.

### 🛠️ Improvements and Tweaks

- 🛠️ **Tooltips**: Redesigned tooltip styling for a consistent look in light and dark mode, and added tooltips to many previously-unlabeled icon-only buttons.
- 🛠️ **Media List**: Reworked media item tags with section-matched colors, added a collapse animation to media lists, switched several dialogs to a flatter button style, and added a Watchtower study article subtitle under the appropriate section header.
- 🛠️ **Background Music**: Smoothed the action-island music button's size transitions, added a status summary and clock times to the background music popup, highlighted meeting-day songs in the upcoming list, and fixed the meeting-day song queue looping instead of stopping after the meeting's song.
- 🛠️ **Downloads Popup**: Showed meeting-date checking progress before downloads start, and fixed action-island popups drifting out of alignment as their content changed.

### 🐞 Bug Fixes

- 🐞 **Security**: Parameterized SQL queries built from document IDs, songbook publication codes, and table names to prevent SQL injection.
- 🐞 **Error Reporting**: Hardened Sentry error reporting — moved the DSN out of source into a build-time secret, improved PII scrubbing and better issue grouping, stopped reporting transient network failures, 504s/empty API responses, raw DOM events, and duplicate error causes as bugs, fixed the reported environment showing as "undefined", grouped filesystem errors by code/syscall instead of file path, and cut attachment bandwidth by no longer attaching a full Pinia state dump to every event.
- 🐞 **Watched Folders**: Skipped creating watched folders when the folder isn't usable, properly cleaned up watched folders for past dates, stopped deleting unrecognized congregation folders from shared cache, and recognized macOS `/Volumes` paths as possibly removable/network locations.
- 🐞 **JWPUB and Zip Import**: Transparently read JWPUB/zip sources that were extracted into a directory, hardened zip reads against cloud-sync and network path failures, fixed resolved zip entry paths retaining a trailing slash, and avoided deleting JWPUB files on permission errors, tolerating an `EEXIST` directory race on Windows.
- 🐞 **Additional Media**: Automatically healed missing additional media instead of failing indefinitely, fixed a case where the dated additional-media directory could resolve to an empty path, and retried an empty song library before giving up on background music.
- 🐞 **Thumbnails**: Fixed spurious ENOENT errors being reported as bugs when concurrent JW Playlist imports raced to rename shared thumbnail files, and fixed an oversized loading spinner on thumbnails.
- 🐞 **Media List**: Fixed incorrect singular/plural media item counts and missing tooltips, fixed the stop button's margin when no sibling button precedes it, stopped the Study Bible download progress bar from decreasing, and ignored benign playback-interruption errors during media preview sync.
- 🐞 **Reliability**: Retried `.last-used` file operations on transient Windows file locks, wrote `.section-order.json` atomically via a temp file and rename, stopped re-caching `updateJwIconsUrl`'s own lookups, made a cache-path error self-diagnosing when given a falsy base path, broadened the malformed-path check to catch any bare `?` path segment, gated the meeting fetch queue start on the macOS folder permission check, and fixed a `robotjs` key-tap argument-count bug causing key-tap failures.

### 🔧 Chores

- 🔧 **Release Process**: Replaced the version-bump GitHub Action with an inline script, excluded Crowdin translation-sync commits from generated release notes, and prevented transient SonarQube failures from blocking release publishing.

## v26.7.5

### 🐞 Bug Fixes

- 🐞 **Meeting Media**: Fixed pictures being silently dropped from the media list when a document's illustration set included multiple embedded-language picture variants with no other distinguishing info (e.g. some Watchtower study article illustrations) — only the first would show. Affected congregations will have this week's media refreshed automatically after updating.

### 🛠️ Improvements and Tweaks

- 🛠️ **Update Notifications**: Smoothed the update-download progress bar animation, which previously sat static and then snapped between values.

## v26.7.4

### ✨ New Features

- ✨ **Missing Media Recovery**: Media items whose local file went missing (e.g. deleted by the cache auto-clear, or removed manually) now show a disabled play button, a "missing" caption naming the file to look for, and a new "Locate file" action to relink the item to a file on disk.
- ✨ **Compatibility Warning**: Added a dismissible banner warning users on soon-to-be-unsupported OS/architecture combos (macOS 12 Monterey and Windows 32-bit) to upgrade before future app updates require newer system support.

### 🐞 Bug Fixes

- 🐞 **Cache Clearing**: Prevented smart cache clear from racing the background meeting-fetch queue and deleting future-dated or manually added additional media before it was fully loaded, and fixed media not being redownloaded once its stream URL was set.
- 🐞 **Video Thumbnails**: Fixed videos with a cover thumbnail being dropped when importing JWPUB publications.

## v26.7.3

### 🐞 Bug Fixes

- 🐞 **Security and Hardening**: Hardened Electron's domain trust checks, narrowed the preload API surface, removed unsafe CSP directives, fixed a zip-slip path-traversal vulnerability in JWPUB/zip extraction, and encrypted the OBS WebSocket password at rest.
- 🐞 **Watched Folders**: Notified the user when a watched-folder playlist import fails instead of silently dropping it, restored the intended item order/section when only the auto-export filename numbering is available, and ignored transient cloud-sync scan errors (Google Drive, Nextcloud, and similar).
- 🐞 **Cloud Storage**: Recognized Nextcloud-synced folders during cloud-storage detection.
- 🐞 **Media Labels**: Fixed missing paragraph labels outside study articles and deduplicated linked picture variants in the midweek/additional-media picker.
- 🐞 **Media List**: Fixed the background color for multiple-item group descriptions and fixed dragging items in sections showing the empty-state placeholder.
- 🐞 **Additional Media**: Fixed the closing song being added to the top of a section instead of the bottom, and kept opening songs first.
- 🐞 **Playlist Import**: Reduced false-positive zip-bomb detection that could reject legitimate `.jwlplaylist` imports.
- 🐞 **Downloads and Caching**: Fell back to temporary storage when downloads or a custom cache folder become unusable, and hardened download directory creation against transient errors on shared cache folders.
- 🐞 **Reliability**: Fell back to a writable location for window-state and crash-count files when the user data folder is locked, and guarded against concurrent JW MEPS info downloads corrupting each other.
- 🐞 **Updater**: Ignored `net::ERR_INTERNET_DISCONNECTED` during update checks instead of reporting it as a crash.

### 🔧 Chores

- 🔧 **Dependencies**: Replaced `icongenie` with `sharp`/`png2icons` to drop vulnerable transitive dependencies, and cleaned up `buffer` and Electron dependency management.
- 🔧 **Build Tooling**: Upgraded `@quasar/app-vite` to 3.0.0 and fixed related build and publish issues.
- 🔧 **Testing**: Parameterized date utility tests and stabilized CI test timing and platform detection.

## v26.7.2

### 🐞 Bug Fixes

- 🐞 **Updater Workflow**: Improved the update-and-quit workflow on macOS.
- 🐞 **Updater Downloads**: Fixed a rare edge case where the wrong version of a build could be downloaded by the auto-updater.

## v26.7.1

### No user-facing changes

## v26.7.0

### ✨ New Features

- ✨ **Linked Audio Playback**: Added support for playing audio from one file together with video from another file. This can be useful for playing video slideshows with accompanying music.
- ✨ **Watched Media Layouts**: Added persistence for watched media items and section order across watched folders. This ensures that the media list is displayed the same way even when the watched folder is synced across devices.

### 🛠️ Improvements and Tweaks

- 🛠️ **JWPUB Import**: Improved JWPUB publication title display, so that selected documents are easier to identify.

### 🐞 Bug Fixes

- 🐞 **JWPUB Import**: Fixed cases where the JWPUB document picker did not appear when needed.
- 🐞 **Media Fetching**: Normalized lookup periods before fetching media to avoid refreshing media for past meetings.
- 🐞 **Media Preview**: Kept media preview synchronized while paused media is being scrubbed.
- 🐞 **Audio Media**: Showed a fallback icon for audio files without thumbnails.
- 🐞 **Search**: Fixed search popups not showing reliably in media and settings views.
- 🐞 **macOS Folder Access**: Added folder reauthorization handling when macOS denies access to selected folders.
- 🐞 **GPU Recovery**: Added a relaunch action for GPU crash recovery.
- 🐞 **Updater and Crash Reporting**: Ignored non-actionable updater network errors and stopped reporting crash-loop fallback behavior to Sentry.
- 🐞 **Security and Hardening**: Hardened shared cache installer permissions and validated nested shared cache directories.

### 🔧 Chores

- 🔧 **Code Quality**: Reduced cognitive complexity and resolved SonarQube findings.
- 🔧 **Database**: Removed `better-sqlite3` in favor of Node.js' built-in SQLite3 support.
- 🔧 **Testing**: Added focused coverage for watched folders, media section persistence, audio media, macOS folder access, and Electron app handler behavior.

## v26.6.1

### ✨ New Features

- ✨ **Media Preview**: Added a live media preview overlay that can be toggled on or off from the settings or from the display popup.
- ✨ **Search media**: Added a quick search box in the media list that allows you to quickly find media by title. To use it, simply use the standard keyboard shortcut for search (Ctrl+F or Cmd+F).
- ✨ **Filter settings**: Added a filter box to the settings page that allows you to find settings by keyword or category. To use it, simply click on the Search button in the top right corner of the settings page, or use the standard keyboard shortcut for search (Ctrl+F or Cmd+F).
- ✨ **Background Music Overlap Warning**: Added a warning notification when media is started while background music is playing. Users can choose to stop the background music from the notification.

### 🛠️ Improvements and Tweaks

- 🛠️ **Study Bible**: Improved fetching, caching, and performance.
- 🛠️ **Downloads**: Improved download progress bar display in dialogs.
- 🛠️ **JWPUB Import**: Automatically skip the document picker when a JWPUB contains only one document.
- 🛠️ **Background Music**: Sped up and hardened background music startup process.
- 🛠️ **Performance**: Reduced synchronous calls across the app and avoided blocking media file checks. (#7790)
- 🛠️ **Diagnostics**: Added or improved diagnostics for JWPUB extraction, download directory creation, cloud-backed JWPUB reads, path probes, and GPU crashes. (#7718, #7719, #7720, #7721, #7722)
- 🛠️ **Languages**: Re-enabled Hungarian and Tahitian.

### 🐞 Bug Fixes

- 🐞 **Media Loading**: Showed loading state while refetching missing dynamic media, when possible.
- 🐞 **JWPUB Media**: Fixed inconsistent media labels and captions, hardened zip readiness checks, and ignored missing JWPUB zip telemetry. (#7717)
- 🐞 **Playback**: Fixed sometimes inconsistent crossfade and autoplay behavior.
- 🐞 **Temporary Media**: Prevented temporary-staged media from being persisted and cleaned temporary media paths on startup.
- 🐞 **Updater**: Improved updater progress logging, guarded duplicate updater installs, and suppressed fallback download noise.
- 🐞 **Electron**: Handled website cursor injection failures, destroyed-window download guards, unsafe compositor bounds, delayed Node worker native aborts, and WebDAV path stat errors more gracefully.
- 🐞 **Networking**: Deduplicated network error classification and avoided cloning cached fetch response streams.

### 🔧 Chores

- 🔧 **Dependencies**: Updated Electron, TypeScript, and zip-handling dependencies.
- 🔧 **Code Quality**: Modernized unzip handling, improved memory behavior, cleaned up language tooling, and resolved minor SonarQube issues.
- 🔧 **Documentation**: Updated docs and the Markdown docs fixer script.
- 🔧 **Testing**: Improved Electron window state test coverage.

## v26.6.0

### ✨ New Features

- ✨ **Timer**: Added analog display modes and timing report status. (#7699)
- ✨ **Profiles**: Added profile settings import and export in Advanced settings and the Setup Wizard. (#7687)
- ✨ **Media Window**: Added support for automatically hiding the media window after playback when it was initially hidden. This is practical when a remote speaker wants to display images, for example. (#7685)

### 🛠️ Improvements and Tweaks

- 🛠️ **Schedule Sync**: Media and meeting days are now refreshed more reliably after schedule sync, and disabled deleting extra media during playback. (#7686)
- 🛠️ **Display Popup**: Animated the main window position when shown in the display popup. (#7686)
- 🛠️ **Meetings API**: Updated congregation lookup behavior, with debounced suggestions and language mapping. (#7517)
- 🛠️ **Timer**: Stabilized action island time displays and smoothed countdown ring rendering. (#7699)

### 🐞 Bug Fixes

- 🐞 **Media Sorting**: Ensured manually added PDF pages, playlist items, and dropped files are sorted correctly.
- 🐞 **Background Music**: Kept the stop music button visible, even on small window sizes. (#7680)
- 🐞 **Action Popup**: Unified popup layout behavior and added scroll behvior. (#7682)
- 🐞 **Fullscreen**: Improved fullscreen transition handling and auto-target calculations across platforms. (#7518)
- 🐞 **Localization**: Ignored under-threshold locales in generated indexes. (#7486)
- 🐞 **Security**: Hardened profile filename sanitization. (#7688)

### 🔧 Chores

- 🔧 **CI**: Hardened GitHub Actions workflows. (#7689)
- 🔧 **Code Quality**: Streamlined documentation workflow, TypeScript configuration, and Electron log readability.

## v26.5.0

### ✨ New Features

- ✨ **PDF Import**: Added a new PDF import flow to the Publication Media dialog, allowing the PDF version of a publication to be automatically imported as individual images when desired. (#7286)

### 🛠️ Improvements and Tweaks

- 🛠️ **Downloads Popup**: Improved the downloads popup with better grouping, manual expansion toggles, and an auto-collapse cooldown. (#7416)
- 🛠️ **Downloads**: Refined download status logic and updated warnings for missing media to be based on severity.
- 🛠️ **Optimization**: Replaced external `sanitize-filename` dependency with an internal helper and optimized folder watching and export logic.
- 🛠️ **Media Window**: Improved multi-display positioning and state management logic for the media window.

### 🐞 Bug Fixes

- 🐞 **JW Playlists**: Fixed media ordering issues in JW playlists. (#7415)
- 🐞 **Sign Language Songs**: Fixed song fallback language resolution and logic for sign-language congregations. (#7393)
- 🐞 **Sign Language Videos**: Ensured sign-language videos stay paused as expected, without prematurely switching to the camera background. (#7334)
- 🐞 **Sign Language Camera Background**: Fixed camera background visibility in edge cases and when media is stopped. (#7346)
- 🐞 **Localization**: Improved alternative language logic for all publications. (#7364)
- 🐞 **Media Fetching**: Properly prioritized `docid` over `pub` in publication media requests.
- 🐞 **Calendar**: Fixed error reporting in the calendar to only show errors when all language attempts fail.
- 🐞 **Security**: Implemented safer regex patterns to prevent potential ReDoS issues. (#7409)

### 🔧 Chores

- 🔧 **Code Quality**: Addressed various SonarQube security and code quality warnings. (#7408)
- 🔧 **Code Style**: Added and enforced a warning for watchers declared at the end of files, to prevent using constants before they are declared, especially in the final compiled code.
- 🔧 **Refactoring**: Simplified custom background selection logic and removed unneeded resize observers.

## v26.4.8

### ✨ New Features

- ✨ **JW Stream**: Added JW Stream to the list of websites that can be mirrored. (#7214)

### 🛠️ Improvements and Tweaks

- 🛠️ **Website Presentation**: Improved website video player and mouse cursor overlay behavior. (#7214)
- 🛠️ **Watch Folders**: Added notifications for network folder issues, including missing paths and permission issues. (#7045)
- 🛠️ **Memorial**: Fixed lookup logic to prevent a past Memorial date from being selected.
- 🛠️ **Memorial**: Added Memorial banner as a fallback media item when possible.

### 🐞 Bug Fixes

- 🐞 **Stability**: Guarded `sendToWindow` and download flows against destroyed `BrowserWindow` instances. (#7241)
- 🐞 **Electron**: Allowed authorized main window close during application quit. (#7243)
- 🐞 **Media**: Refined media window auto-target guard for launch and screen changes. (#7201)
- 🐞 **Watchtower**: Fixed adaptive Watchtower end-time default for Circuit Overseer weeks. (#7175)
- 🐞 **Timer**: Kept windowed timer size during media playback. (#7173)
- 🐞 **Security**: Guarded CSP generation against malformed hostnames. (#7072)

### 🔧 Chores

- 🔧 **Dependencies**: Updated various project dependencies including `upath` and `eslint`.
- 🔧 **Refactoring**: Standardized path module imports.

## v26.4.7

### 🐞 Bug Fixes

- 🐞 **Icons**: Fixed jw-icons glyph fallback race condition.

### 🔧 Chores

- 🔧 **Icons**: Updated fallback jw-icons glyph map.

## v26.4.6

### 🐞 Bug Fixes

- 🐞 **Network**: Cleared cached requests when base URL changes.
- 🐞 **Fonts**: Added migration to clear the Fonts folder to ensure the latest version of fonts as of April 2026.

### 🔧 Chores

- 🔧 **Downloads**: Moved `downloadBackgroundMusic` logic to prevent download queue issues.

## v26.4.5

### 🐞 Bug Fixes

- 🐞 **Memorial**: Fixed memorial replacement and retention window to keep past Memorial in memory for 1 month.

## v26.4.4

### 🐞 Bug Fixes

- 🐞 **Navigation**: Skip refreshing past errored meetings.

## v26.4.3

### 🛠️ Improvements and Tweaks

- 🛠️ **Watch Folders**: Added visual notifications when certain watch folder errors occur.

### 🐞 Bug Fixes

- 🐞 **Navigation**: Fixed next-day navigation to include today when appropriate.
- 🐞 **Memorial**: Handled Memorial-replaced meetings in midweek and weekend media fetchers.
- 🐞 **Stability**: Guarded `updateState` when `BrowserWindow` is destroyed.
- 🐞 **Watch Folders**: Detected possible network-folder related watch folder issues.

### 🔧 Chores

- 🔧 **Downloads**: Added download queue breadcrumbs and JWPUB re-download recovery.
- 🔧 **CI & Testing**: Combined lint and unit tests into a single quality job, updated merge condition check, and fixed a missing mock.
- 🔧 **Dependencies**: Updated Yarn lockfile and added resolutions for Happy DOM and XML DOM.

## v26.4.2

### 🐞 Bug Fixes

- 🐞 **Memorial**: Prevented multiple Memorial fetch operations from happening in parallel; forced Memorial media refetch when appropriate.

## v26.4.1

### 🐞 Bug Fixes

- 🐞 **Downloads**: Cancel all active downloads when changing congregations and reset cancel state on new downloads.
- 🐞 **Memorial**: Improved Memorial date watcher consistency.
- 🐞 **Icons**: Normalized SVG icons for consistent rendering.
- 🐞 **Download Queue**: Fixed paused-queue selection behavior.

### 🔧 Chores

- 🔧 **Icons**: Icon generation now uses Fantasticon.
- 🔧 **Dependencies**: Updated Vite resolution, removed unused `serialize-javascript` resolution, and refreshed Yarn lockfile.

## v26.4.0

### ✨ New Features

- ✨ **Meeting Timer**: A new meeting timer feature has been added. It is optional and can be enabled in the advanced settings, if desired. The timer can be used to allow the media operator to keep track of the time spent on meeting parts, or to display the time spent on the current meeting part on a dedicated screen visible only to the speaker.

### 🐞 Bug Fixes

- 🐞 **Memorial**: Ensured the Memorial date is properly selected when it is the next scheduled event, and improved recaching logic when media `fileUrl` is missing for expected Memorial media.
- 🐞 **Watch Folder**: Hardened watch folder handling for WebDAV/UNC network paths.
- 🐞 **Shared Path**: Added a shared-path health probe with silent backoff and hardened Windows path probe cleanup.
- 🐞 **Media Bounds**: Used `Electron.Rectangle` for normalized window bounds.
- 🐞 **Stability & Logic**: Silenced updater noise, deduplicated session hooks, moved `checkDiskSpace` import to when needed, and used `upath` for path handling instead of `node:path` when possible.

### 🔧 Chores

- 🔧 **Timer Display**: Preferred non-main/non-media display for the fullscreen timer and hid timer fullscreen controls on setups with two or fewer screens.
- 🔧 **CI/CD & Node.js**: Made Electron publishing explicit in release workflows, and updated Node.js, Yarn, and target browser version requirements.
- 🔧 **Dependencies**: Updated Electron and other project dependencies.
- 🔧 **Testing & Linting**: Fixed `setTag` not cooperating with tests and disabled `no-console` rule for TypeScript files in docs.

## v26.3.2

### 🐞 Bug Fixes

- 🐞 **Export Issues with Watch Folder**: Prevented the watch folder mechanism from automatically adding generated MP4 files to the media list.
- 🐞 **macOS**: Fixed macOS launch and window focus handling.
- 🐞 **Stale Announcement**: Updated the OBS Studio `media-window-title-updated` announcement to add a `maxVersion` to prevent it from being displayed on versions where the issue has long been resolved.

### 🔧 Chores

- 🔧 **CI/CD**: Enhanced commit message filtering in workflow.
- 🔧 **Logging**: Refactored logging.

## v26.3.1

### 🛠️ Improvements and Tweaks

- 🛠️ **Media Downloads**: Implemented downloaded check and visual indicator for publication media videos.

### 🐞 Bug Fixes

- 🐞 **Fonts**: Fixed issues with remote font checks by preferring cached icon fonts and keeping offline fallbacks during refresh.
- 🐞 **Typing**: Fixed Electron `errno` error typing.

### 🧪 Testing

- 🧪 **Coverage**: Added regression coverage for offline and window logic.
- 🧪 **Fixtures**: Fixed JW language test fixture typing and `jw-icons` assertions.

### 🔧 Chores

- 🔧 **Dependencies**: Updated Electron and refreshed Yarn lockfile.
- 🔧 **Cleanup**: Removed unused `qmarkdown` Quasar extension and unused `esbuild` Vite config options.
- 🔧 **Refactoring**: Simplified `getMediaResolution` and replaced `vite-tsconfig-paths` plugin with `tsconfigPaths`.
- 🔧 **CI/CD**: Improved release notes update script and configured CI to only upload source maps for release builds.

## v26.3.0

### ✨ New Features

- ✨ **Memorial Media**: Automatic Memorial media retrieval is now out of beta! The app will automatically download the Memorial Welcome Video and image to display during the Memorial, when available in the configured language.
- ✨ **Playback Speed**: Added playback speed control with visual indicator, and manual reset. This feature is only visible if enabled in the advanced settings.
- ✨ **Pinyin Songs**: Added a toggle for pinyin song substitution for meetings held in Chinese.

### 🛠️ Improvements and Tweaks

- 🛠️ **Yeartext Fonts**: Greatly improved yeartext font display for non-Latin languages.
- 🛠️ **Memorial**: Added notification regarding Memorial songs, ensured the Memorial Welcome Video loops automatically, and properly highlight Memorial day in the calendar.
- 🛠️ **Downloads**: Added `isDownloadComplete` helper and implemented additional logging and try-catches for publication downloads.
- 🛠️ **Congregation Lookup**: Improved congregation lookup language matching for Chinese variants.

### 🐞 Bug Fixes

- 🐞 **Icons Font**: Fixed an issue to ensure icons are properly displayed.
- 🐞 **Section Repeat**: Fixed an issue to ensure sections are properly repeated when they only contain one item.
- 🐞 **Error Handling**: Properly stringified Event errors and preserved caught errors in `getLocalFontPath`.
- 🐞 **Cache Checking**: Fixed promise cache verification using the `in` operator instead of boolean coercion.
- 🐞 **Documentation**: Resolved various docs fixes.

### 🔧 Chores

- 🔧 **Refactoring**: Fixed various circular dependencies across different modules and architectures.
- 🔧 **Code Quality**: Addressed various SonarQube minor fixes.
- 🔧 **Dependencies**: Applied various dependency updates.

Thanks to @DarkCodeYG for the contributions and new features!

## v26.2.4

### 🛠️ Improvements and Tweaks

- 🛠️ **JWPUB Extractor**: Improved robustness of the JWPUB extractor and added a new JWPUB identification helper.
- 🛠️ **Date Parsing**: Enhanced reliability of last-used date parsing.
- 🛠️ **UI**: Improved reactivity of the download refresh button.
- 🛠️ **Media Window**: Unified and improved fade-in/out logic for the media window.

### 🐞 Bug Fixes

- 🐞 **Security**: Implemented protection against potential zip bomb attacks.
- 🐞 **Path Validation**: Tightened logic for shared data and application data path validation to prevent unnecessary errors.
- 🐞 **Stability**: Prevented crashes when the shared data path is unavailable.
- 🐞 **OBS Studio Integration**: Simplified and stabilized OBS Studio helper logic.
- 🐞 **Error Handling**: Replaced noisy error captures with breadcrumbs in zip operations for better debugging.
- 🐞 **Build Configuration**: Improved architecture support for macOS builds.

### 🔧 Chores

- 🔧 **Refactoring**: Performed extensive simplification of logic across various modules, including media playback, filesystem helpers, SQLite operations, and Electron session management.
- 🔧 **CI/CD**: Added SonarQube analysis to GitHub Actions and updated build workflows for better security and reliability.

## v26.2.3

### 🐞 Bug Fixes

- 🐞 **Media Window**: Prevented the media window from being aggressively moved or resized on single-screen setups and improved focus logic.
- 🐞 **Zoom Integration**: Resolved a potential conflict between Zoom focus events and window fade-in animations.
- 🐞 **Downloads**: Fixed an issue where publications could sometimes be included in the cache cleanup process while still being downloaded.
- 🐞 **Remote Video**: Corrected the thumbnail logic in the remote video dialog.

### 🔧 Chores

- 🔧 **Refactoring**: Simplified logic for media export, FFmpeg handling, unzip operations, downloads, cache cleanup, and background music.
- 🔧 **Logging**: Reduced log verbosity when moving the media window.

## v26.2.2

### 🐞 Bug Fixes

- 🐞 **Media Window**: Fixed media window fullscreen logic.
- 🐞 **Permissions**: Resolved various disk permission issues.
- 🐞 **Updates**: Ignored 502 errors during update checks.

### 🔧 Chores

- 🔧 **Security**: Pinned third-party GitHub Actions for improved security.

## v26.2.1

### 🛠️ Improvements and Tweaks

- 🛠️ **Media Import**: Changed the flow to allow section selection after choosing media.
- 🛠️ **Cache Management**: Added the _lff_ brochure to the frequently used publications list to prevent it from being removed when automatically clearing the cache.
- 🛠️ **UI**: Added rounded corners to the section selection modal.

### 🐞 Bug Fixes

- 🐞 **Playlist Import**: Fixed an issue where the order of files in imported JW Playlists was sometimes reversed.
- 🐞 **Window Visibility**: Resolved an issue where toggling media window visibility was inconsistent and where the window sometimes faded out when it shouldn't.
- 🐞 **Stability**: Prevented test file deletion failures from being fatal errors.
- 🐞 **Logging**: Reduced unnecessary log verbosity when ensuring window visibility.

### 🔧 Chores

- 🔧 **Refactoring**: Simplified the logic for adding media from dialogs.
- 🔧 **Debugging**: Added breadcrumbs to the unzip process to improve debugging capabilities.

## v26.2.0

### ✨ New Features

- ✨ **Disk Space Check**: Added functionality to monitor and notify when disk space is low.

### 🛡️ Security Fixes

- 🛡️ **SQL Injection**: Hardened the application against potential SQL injection vulnerabilities by using parameterized queries.
- 🛡️ **Exploit Prevention**: Addressed various identified potential security vulnerabilities.

### 🛠️ Improvements and Tweaks

- 🛠️ **Download Priority**: Implemented a better download priority system. Manual downloads and media for upcoming meetings are now prioritized over other background downloads.
- 🛠️ **Window Management**: Greatly improved window position memory and behavior.
- 🛠️ **Media Processing**: Improved unzip reliability by ensuring all files are flushed before completion and refined the error flow during decompression.

### 🐞 Bug Fixes

- 🐞 **Media Logic**: Prevented capturing out-of-range paragraph numbers and added a fallback for tracks with unusual naming conventions.

### 🔧 Chores

- 🔧 **Code Quality**: Performed extensive improvements based on SonarQube analysis to enhance maintainability and reliability.
- 🔧 **Refactoring**: Moved utility functions like `throttle` and `debounce` to vanilla JavaScript and reduced unnecessary log chattiness.

## v26.1.8

### 🛠️ Improvements and Tweaks

- 🛠️ **Camera Feed**: Only initialize camera feeds for sign language congregations or when a camera has already been selected.
- 🛠️ **Stability**: Added detection and warning for video capture crashes and integrated additional error catchers.
- 🛠️ **Icons**: Improved reliability with dynamic icon font URL loading and glyph mapping, which should resolve some icon display issues.
- 🛠️ **Performance**: Implemented caching for database queries, font setters, and path lookups to improve responsiveness.
- 🛠️ **S-34 Forms**: Clarified support for both S-34 and S-34mp JWPUB files.
- 🛠️ **Logging**: Reduced log verbosity when appropriate.
- 🛠️ **UI**: Improved banner display by removing "inline-actions" parameter for action buttons.
- 🛠️ **Cleanup**: Improved logic for cleaning persisted stores and congregation records.

### 🐞 Bug Fixes

- 🐞 **Security**: Hardened GitHub Actions by pinning third-party actions and preventing template injection in workflows.
- 🐞 **Updates**: Fixed path checks for beta and disabled updates and resolved beta release fetching logic.
- 🐞 **Stability**: Resolved zip file processing issues and improved decompression logging.

### 🧪 Testing

- 🧪 **Test Reliability**: Fixed and improved various tests, including updater and flaky forbidden imports tests.

### 🔧 Chores

- 🔧 **Refactoring**: Improved Electron process separation and refactored ESLint configurations for restricted imports.
- 🔧 **CI/CD**: Enhanced beta release cleanup scripts and dependency management.

## v26.1.7

### 🛠️ Improvements and Tweaks

- 🛠️ **Memorial Dates**: Added the 2028 Memorial date.
- 🛠️ **Video Downloads**: Prevented very long videos from being automatically downloaded during meeting programs.
- 🛠️ **OBS Integration**: Prevented scene change events from being sent when OBS integration is disabled.

### 🐞 Bug Fixes

- 🐞 **Fonts**: Updated font URL to ensure reliable loading of icon fonts.
- 🐞 **Media Notifications**: Prevented "missing media" notifications for long-duration streamed items.
- 🐞 **Media Processing**: Fixed a missing call to process media info.
- 🐞 **Paragraph Numbers**: Resolved a minor glitch in paragraph number detection.
- 🐞 **Stability**: Resolved a potential race condition during file decompression.
- 🐞 **Auto-Updater**: Improved error handling by ignoring `EPERM` and other noisy update-related errors.
- 🐞 **Website Presentation**: Fixed hidden native cursor behavior in the website window.
- 🐞 **JWPUB Extractor**: Enhanced the reliability of processing `.jwpub` files.

## v26.1.6

### 🐞 Bug Fixes

- 🐞 **Cache Folder Management**: Improved creation of machine-wide cache folders on Windows and failure handling for non-writable folders.
- 🐞 **Error Handling**: Improved debug logging.

## v26.1.5

### ✨ New Features

- ✨ **Memorial Media**: Automatically fetch Memorial banner and intro video in supported languages when the Memorial date is selected.

### 🛠️ Improvements and Tweaks

- 🛠️ **Memorial Date Logic**: Improved Memorial date calculation and logic.
- 🛠️ **Meeting Schedule Sync**: Simplified congregation meeting date and time synchronization logic.
- 🛠️ **Yeartext**: Removed unnecessary padding around the yeartext display.
- 🔧 **Performance**: Refactored `moveMediaWindow` to further reduce IPC chattiness and improve performance.

### 🐞 Bug Fixes

- 🐞 **Zoom Screen Share**: Added a small delay before triggering Zoom screen share to ensure the media window is fully visible and selectable in the Zoom window picker.
- 🐞 **Media Playback Settings**: Prevented the play button from showing when media playback is disabled in settings.
- 🐞 **Unavailable Media Tooltips**: Prevented playback tooltips from appearing on unavailable media items.
- 🐞 **Cache Folder Management**: Fixed creation of machine-wide cache folders on Windows and added graceful failure handling for non-writable folders.
- 🐞 **Item Ordering**: Fixed `addUniqueByIdToTop` to correctly add items to the top of media lists.
- 🐞 **Race Conditions**: Resolved potential race conditions during file download and extraction.
- 🐞 **Error Handling**: Prevented various auto-updater errors from being logged.
- 🐞 **Cache Cleanup**: Improved cache path cleanup logic.

### 🧪 Testing

- 🧪 **Test Reliability**: Fixed and improved various tests.

## v26.1.4

### 🐞 Bug Fixes

- 🐞 **Path Join**: Fixed a bug where path.join() was being fed non-strings erroneously.

## v26.1.3

### 🐞 Bug Fixes

- 🐞 **Shared Data Path**: Fixed a bug where the shared data path was being used even when it was not available or writable.

## v26.1.2

### 🐞 Bug Fixes

- 🐞 **Automatic Meeting Schedule Sync**: Fixed some bugs in implementation to prevent repeated or mistimed schedule syncronizations.

## v26.1.1

### 🐞 Bug Fixes

- 🐞 **Automatic Meeting Schedule Sync**: Fixed some bugs in implementation to prevent repeated or mistimed schedule syncronizations.

## v26.1.0

### ✨ New Features

- ✨ **Automatic Meeting Schedule Sync**: Added the ability to automatically synchronize meeting dates and times with the official website. This feature is enabled by default and can be manually triggered or disabled in advanced settings.
- ✨ **Future Schedule Changes**: The app now includes future schedule changes when creating a congregation using the website lookup, if available.
- ✨ **Shared Cache for Machine-Wide Installations**: Machine-wide installations now share a common data folder by default, optimizing storage and bandwidth usage across multiple users on the same computer.

### 🛠️ Improvements and Tweaks

- 🛠️ **Bundled Google Fonts**: Needed Google fonts are now bundled with the app to ensure consistent rendering even when offline.
- 🛠️ **Improved Lookup Period Updates**: The lookup period is now properly updated after a future schedule change is enacted, ensuring accurate media fetching.
- 🛠️ **Enhanced Paragraph Number Detection**: Improved the `getParagraphNumbers` function for more accurate extraction of paragraph references from media captions.
- 🛠️ **Better Screen Listener Initialization**: Improved initialization of screen listeners to prevent potential crashes and duplicate observer registrations.
- 🛠️ **Smarter Media Window Positioning**: The media window is now only moved when necessary, reducing unnecessary synthetic repositions.
- 🛠️ **Enhanced Renderer Crash Handling**: Improved handling of renderer crashes for better application stability.
- 🛠️ **User-Friendly Playlist Error Messages**: Added clear error messages when JW playlist files are invalid or corrupted.
- 🛠️ **Reduced Auto-Updater Noise**: Auto-updater timeouts and transient errors are now ignored to reduce unnecessary error notifications.

### 🐞 Bug Fixes

- 🐞 **Yeartext Display**: Fixed yeartext font weight fallback and removed English yeartext fallback to show empty yeartext if no appropriate translation is found.
- 🐞 **Migration Fixes**: Corrected migration order and logic to ensure smooth upgrades between versions.
- 🐞 **Smart Cache Cleaning**: Prevented greedy deletions during smart cache clean, especially on system-wide installations, and improved cache path updates during migration.
- 🐞 **Meeting Schedule Sync UI**: The automatic meeting schedule sync option is now hidden if the congregation name has been modified to avoid confusion.
- 🐞 **Network Error Handling**: Reduced redundant errors for ip-api.com service failures.
- 🐞 **Sign Language Video Seeking**: Fixed seeking issues for certain sign language publications.
- 🐞 **Linux Cursor Stability**: Resolved potential cursor crashes in Linux while mirroring the display.
- 🐞 **Documentation**: Fixed Chinese Simplified (cmn-hans) documentation.

### 🔧 Chores

- 🔧 **App Data Cleanup**: Set `deleteAppDataOnUninstall` to true for cleaner uninstallation on Windows.

## v25.12.2

### ✨ New Features

- ✨ **Zoom/Pan buttons**: Added the ability to press and hold zoom and pan buttons for continuous adjustment.

### 🛠️ Improvements and Tweaks

- 🛠️ **Zoom functionality**: Increased the maximum zoom factor to 10x.
- 🛠️ **Architecture check**: Added a warning notification when running the 32-bit version of the app on a 64-bit operating system.
- 🛠️ **Export filenames**: Included the song number in exported media filenames for better identification.
- 🛠️ **Export cleanup**: Automatically prune expired folders from the auto-export directory.
- 🛠️ **Sign Language**: Improved visual indicators for downloadable Bible verses in sign language.
- 🛠️ **Setup Wizard**: Added descriptions to better represent media window appearance regarding sign language.
- 🛠️ **Publications**: Added the Isaiah book to the list of frequently used publications.
- 🛠️ **Performance**: Dynamically load the `ElectronDownloadManager` only when required.
- 🛠️ **Setup Wizard**: Added a search/filter to the language picker.

### 🐞 Bug Fixes

- 🐞 **Stability**: Improved media element cleanup to prevent `EXCEPTION_ACCESS_VIOLATION_READ` crashes and addressed a potential memory leak in the decompression process.
- 🐞 **Zoom/Pan**: Resolved crosstalk between zoom/pan actions, prevented accidental zooming while scrolling, prevented panning beyond image borders, and removed unwanted animations.
- 🐞 **Auto-updater**: Improved error handling in the auto-updater to reduce noise from transient network issues and suppressed expected error messages.
- 🐞 **Media fetching**: Optimized the order of language attempts when fetching media and fixed sorting issues for certain media items.
- 🐞 **Export**: Ensured the export process is triggered once files finish downloading and respected visual section order in exported media.
- 🐞 **Downloads**: Attempt to cancel all active downloads if all windows are closed and prevented errors when the application is closing.
- 🐞 **Notifications**: Temporary notifications are now dismissed when switching congregations and fixed color glitches.
- 🐞 **UI**: Fixed the "Add extra media" button visibility in the Circuit Overseer section header and addressed minor button length issues in the media list view.
- 🐞 **Bible Dialog**: Prevented duplicate chapter or verse numbers from appearing in the Bible dialog.
- 🐞 **Network**: Fixed errors occurring when the ip-api service is unavailable.

### 🔧 Chores

- 🔧 **Internal cleanup**: Various internal code cleanups, dependency updates, and logic improvements for better reliability.

## v25.12.1

### 🐞 Bug Fixes

- 🐞 **Yeartext Preview**: Fixed yeartext preview not displaying properly.
- 🐞 **Migration Error Handling**: Improved error handling across all migration files.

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

### 🛠️ Improvements and Tweaks

- ✨ **Skeleton Loaders**: Implemented skeleton loaders across most dialogs and the media list for a smoother loading experience.
- ✨ **Crash Detection & Recovery**: Implemented crash loop detection for hardware acceleration and attempts to gracefully recover from GPU crashes.
- ✨ **Portable Build Enhancements**: Added a splash image for portable builds.
- 🛠️ **Export Naming**: Fixed export folder naming convention to be easier to parse.
- 🛠️ **Performance**: Greatly improved folder export and MP4 conversion performance.
- 🛠️ **Performance**: Improved drag-and-drop sorting performance and logic.
- 🛠️ **UI**: Various dark mode fixes and improvements, including the About dialog.
- 🛠️ **UI**: Made zoom-pan transition smoother in the media player window.
- 🛠️ **UI**: Added confirmation dialog when deleting media items.
- 🛠️ **Logic**: Improved song detection for Weekend meetings and Watchtower footnote video detection.
- 🛠️ **Logic**: OBS recording will now only start if OBS is enabled and connected.
- 🛠️ **Logic**: Improved handling of sections and media during Circuit Overseer weeks.
- 🛠️ **Logic**: Show a message if all media items for a section are hidden.

### 🐞 Bug Fixes

- 🐞 **Song List**: Prevented invalid song tracks from appearing in the song list.
- 🐞 **Search Loading**: Fixed the loading indicator during publication search.
- 🐞 **Hidden Items Display**: Fixed display issues when only some items are hidden in a section.
- 🐞 **Image Previews**: Fixed image previews in JWPUB and playlist files.
- 🐞 **Portable Build**: Fixed path errors and auto-updater initialization issues in portable builds.
- 🐞 **macOS Crashes**: Added missing usage descriptions to prevent crashes on macOS.
- 🐞 **Study Bible**: Fixed various issues with Study Bible media.
- 🐞 **Localization**: Fixed issues with i18n variables not expanding properly.
- 🐞 **Auto-Updater**: Ignored transient network errors in the auto-updater.

### 🔧 Chores

- 🔧 **Dependencies**: Updated dependencies and internal libraries.
- 🔧 **Refactor**: Various internal code refactors and cleanups.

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

### 🛠️ Improvements and Tweaks

- 🛠️ **UI Consistency**: Moved profile selector button to the bottom of the sidebar.
- 🛠️ **Cache Management**: Cached user data path to reduce Electron API calls.
- 🛠️ **Dialog Behavior**: Improved dialog behavior.
- 🛠️ **Date Handling**: Refactored date handling to prevent stale data and improve reliability.
- 🛠️ **Lookup Period**: Added support for `allCongregations` in `updateLookupPeriod`.
- 🛠️ **Sentry Integration**: Enhanced Sentry integration to prevent issue flooding.
- 🛠️ **Metered Connections**: Metered connection limits are now respected on future media, as expected.

### 🐞 Bug Fixes

- 🐞 **Website Feature**: Fixed website presentation feature that broke after media crossfade was enabled.
- 🐞 **Query Execution**: Fixed type issues in `executeQuery` and improved debug logging.
- 🐞 **JWPUB Processing**: Fixed issues with custom JWPUB file processing.
- 🐞 **Cache Protection**: Added missing jwlb_E to cache protection.
- 🐞 **UI Layout**: Fixed margin in download popup and recording popup accordion grouping.
- 🐞 **Sign Language**: Markers should not be visible if fewer than 2 markers are available.
- 🐞 **Sign Language**: Ensured video markers are properly added to child media items.
- 🐞 **Cache Clearing**: Fixed issue preventing deletion of certain English publications during cache clearing.
- 🐞 **Media Reset**: Prevented media reset when metered connection setting is changed.

### 📚 Documentation & Localization

- 📚 **String Management**: Simplified string management by reusing strings dynamically.
- 📚 **Documentation**: Fixed broken documentation links and added auto-fix for docs workflow.

### 🔧 Chores

- 🔧 **Database**: Added `tableExists` helper function and improved database operations.
- 🔧 **Mergify**: Updated and simplified Mergify rules for Dependabot and Crowdin PRs.
- 🔧 **Dependencies**: Updated dependencies and improved dependency management.

## v25.10.3

### 🐞 Bug Fixes

- Fixed possible short circuit in `shouldUpdateList` helper function.

## v25.10.2

### 🛠️ Improvements and Tweaks

- Widened app's main scrollbar.

### 🐞 Bug Fixes

- Fixed rare issue where songs could be ordered incorrectly for the Watchtower study.
- Fixed automatic update banner glitch that sometimes prevented it from appearing.

## v25.10.1

### ✨ New Features

- ✨ **Setup Wizard – Zoom Step**: Added a Zoom integration step to the setup wizard for easier initial configuration.
- ✨ **Screen Picker Enhancements**: Show an accurate visual representation of all screens, as well as the main window’s current size and location, in the display popup. This makes it easier to choose the correct screen on which the media window should be displayed.
- ✨ **Media Window Preference**: The app will now remember the preferred screen on which the media window should be displayed, if specified by the user.

### 🛠️ Improvements and Tweaks

- 🐞 **Update Banner**: The update banner was not showing for users with automatic updates enabled. This was changed for consistency.
- 🛠️ **Banners**: Simplified in-app/announcements banners for a cleaner experience.

### 🐞 Bug Fixes

- 🐞 **Public Talk Additional Media Button**: Fixed color not being applied in some cases.
- 🐞 **Audio Bible Listing**: Prevent HTML entities from appearing in Bible book names.
- 🐞 **Smart Cache Clearing**: Fixed cases where the S-34mp could be deleted during smart cache clear causing issues until app restart.
- 🐞 **Icons**: Fixed missing code in some icons.

### 📚 Documentation & Localization

- 📚 **English Strings**: Fixed a few English strings.
- 📚 **Docs Links**: Fixed broken documentation links.

### 🔧 Chores

- 🔧 **Dependencies**: Pinned Electron version to work around a window resize bug ([electron#48576](https://github.com/electron/electron/issues/48576)).

## v25.10.0

### ✨ New Features

- ✨ **Begin Playback Paused**: Added a new setting to allow playback to begin paused, which can be useful for AV operators to prepare their setup (such as starting Zoom sharing) before the media starts playing in the media window.
- ✨ **Update Notifications**: Users will now be notified of updates through an in-app banner, which will also allow the user to install updates immediately, instead of waiting for the next app restart.
- ✨ **Custom Events**: Added optional events hooks that can trigger keyboard shortcuts when certain events are detected. This can be useful for AV operators to execute actions automatically outside of the app. For example, smart lights could be turned on and off before and after media plays in auditoriums where projectors are used; or a script can be called after a meeting's last song has been played to automate various actions in a Zoom meeting.

### 🛠️ Improvements and Tweaks

- 🛠️ **Background Music Behavior**: Improved background music start logic for better control and reliability.
- 🛠️ **Media Window Transitions**: Enabled media window fade transitions by default on new installations.

### 🐞 Bug Fixes

- 🐞 **CO Week Playlists**: Ensured playlists are correctly processed during CO weeks.
- 🐞 **Initialization Order**: Declared `getDateStatus` before usage to prevent potential runtime issues.
- 🐞 **Banner Visibility**: Improved banner visibility when using transitions for clearer UI feedback.
- 🐞 **Error Reporting**: Enhanced Electron error capturing with additional context across multiple modules for better diagnostic capabilities.

### 📚 Documentation & Localization

- 📚 **Downloads Section**: Added a new downloads section to the docs and linked to the releases page for easier access to installers.

### 🧪 Testing

- 🧪 **Expectation Refinement**: Updated tests to assert correct single-call behavior in `performActions`.

### 🔧 Chores

- 🔧 **Dependencies**: Updated `yarn.lock` to reflect dependency changes.

## v25.9.1

### ✨ New Features

- ✨ **Media Window Always on Top & Fullscreen Behavior**: Fixed and improved always-on-top behavior for the media window, adjusting dynamically based on fullscreen state.
- ✨ **Date Display Format Setting**: Added a user setting to configure a date display format.
- ✨ **Media Crossfade**: Implemented crossfade transitions for media display, instead of the more abrupt fade-to-black transition that was present before.
- ✨ **Music Auto-Stop**: Optimized the behavior of the background music auto-stop to behave the same whether music was auto-started or not
- ✨ **macOS Click-Through on Inactive Windows**: Enabled mouse click passthrough on the main window for macOS, which should make it easier to control the app even when it's not focused.

### 🔧 Improvements and Tweaks

- 🔧 **Watch Folder Performance**: Refactored and improved performance of the watch folder logic.
- 🔧 **i18n & Dialog Cleanup**: Streamlined i18n initialization and cleaned up dialog components.
- 🔧 **Memorial Dates**: Removed past Memorial dates.

## v25.9.0

### ✨ New Features

- ✨ **Download Popup Enhancements**: Added refresh button and download grouping by date in the download popup.
- ✨ **Watched Media Order Memory**: Added section order memory for watched media items.

### 🛠️ Improvements and Tweaks

- 🛠️ **Cache Management**: Enhanced cache clearing process to prevent unnecessary cleaning, notably for multiple language setups.
- 🛠️ **Section Handling**: Improved section handling for WE meetings and watched items.
- 🛠️ **Background Camera**: Fixed background camera for sign language meetings not triggering properly.
- 🛠️ **Camera and Web Stream**: Improved camera and web stream handling for better reliability.
- 🔧 **String Improvements**: Improved S-34mp strings for better localization.
- 🐞 **Download Function**: Fixed forgotten selectedDate inclusion in downloadAdditionalRemoteVideo function.

### 🔧 Improvements to Codebase

- 🔧 **Database Optimization**: Optimized many database queries and types for better performance.
- 🔧 **Media Calendar**: Removed unused scroll, mouse and pointer tracking logic from MediaCalendarPage.
- 🔧 **Dependency Management**: Upgraded Yarn to version 4.9.4 and updated related configurations.

## v25.8.4

### 🛠️ Improvements and Tweaks

- ✨ **Focus Media Window**: Improved screen sharing experience, ensuring the media window stays visible and focused after screen sharing stops in Zoom.
- 🔧 **UI Styling**: Removed drop area dashed border in MediaList component for sleeker UI appearance.
- 🛠️ **Enhanced Section Assignment**: Improved section assignment for watched items based on meeting days when possible, providing better media organization.
- 🛠️ **Section Handling for Watched Items**: Enhanced section handling for watched items, persisting sections when possible.
- 🛠️ **Migration Improvements**: Enhanced migration validation and error handling for better reliability during updates.

### 🔧 Improvements to Codebase

- 🔧 **Image Panning Bug Fixes**: Fixed bugs in panning images for improved user experience.
- 🔧 **Date Logic**: Updated date retrieval logic to use new Date() when appropriate and gracefully handle missing lookupDate in shouldUseChangedMeetingSchedule.

### 📚 Documentation

- 📚 **Documentation Site Revamp**: Significantly revamped docs site content to provide better user guidance and information.

## v25.8.3

### ✨ New Features

- ✨ **Media Window Fade Transitions**: Added a new advanced setting to make the media window fade in and out, providing smoother visual transitions.
- ✨ **Image Duration Control and Progress Tracking**: Added image duration control and progress tracking capabilities for repeated sections.

### 🛠️ Improvements and Tweaks

- 🛠️ **Enhanced Media Playback with Zoom Integration**: Improved media playback handling, notably when videos end and when switching between images.
- 🛠️ **Media Divider and MediaList Styling**: Updated MediaDivider and MediaList components with improved styling.
- 🛠️ **Add Media Shortcut Styling**: Reduced border-radius for the add media shortcut button.
- 🛠️ **Section Handling**: Fixed an issue where adding media when less than 2 sections existed didn't work as expected.

### 🔧 Improvements to Codebase

- 🔧 **Date Conversion Logic Simplification**: Simplified date conversion logic in state hydration for better performance and reliability; improved date handling and related logging across multiple components for better debugging and reliability.
- 🔧 **Smart Cache Clearing Improvements**: Enhanced automatic smart cache clearing functionality for better memory management.
- 🔧 **Magazine Issue Handling**: Improved error handling in `getWtIssue` function to return default results instead of throwing errors when no week is found, which is expected at times and not a catastrophic error.
- 🔧 **Key Mapping Validation**: Enhanced key mapping validation for Zoom screen sharing to improve compatibility across different platforms.

### 📚 Documentation

- 📚 **Audio Configuration Instructions**: Updated audio configuration instructions for OBS Studio and Zoom integrations to provide better guidance.

### 🧪 Testing

- 🧪 **Test Coverage**: Added several new tests to improve code coverage and reliability.

## v25.8.2

### 🐞 Bug Fixes

- 🐞 **Meta key mapping for Zoom screen sharing shortcut**: Fixed an issue where the meta key was not mapping correctly for the Zoom screen sharing shortcut on some platforms.
- 🐞 **Date parsing in `dateFromString`**: Enhanced the robustness of date parsing in the `dateFromString` function to handle more date formats and edge cases, and allow for enhanced debugging in cases where it still fails.

## v25.8.1

### ✨ New Features

- ✨ **Custom Media Sections**: Complete system for creating, editing, and managing custom media sections with color customization and drag-and-drop reordering.
- ✨ **Media Dividers**: Add titled dividers within media lists for better organization with top/bottom positioning options.
- ✨ **Section Repeat Mode**: Enable continuous playback within specific sections for seamless media loops.
- ✨ **Zoom Integration**: Automatic screen sharing start/stop coordination with media playback.

### 🛠️ Improvements and Tweaks

- 🛠️ **Enhanced Section Headers**: New three-dots menu system with color picker, move up/down controls, repeat options, and delete functionality.
- ✨ **Inline Title Editing**: Edit media item titles directly in the interface without opening separate dialogs.
- 🛠️ **Improved Navigation**: Better keyboard shortcuts with scroll-to-selected functionality and enhanced media navigation.
- 🛠️ **Visual Enhancements**: Animation support during sorting operations and improved drag-and-drop visual feedback.

### 🔧 Improvements to Codebase

- 🔧 **Media Data Structure Refactor**: Transitioned from object-based to array-based mediaSections for better sorting and consistency.
- 🛠️ **Dialog System Overhaul**: Migrated to unified BaseDialog component with centralized state management.
- 🛠️ **Media Window Management**: Improved fullscreen handling and multi-screen positioning logic.
- 🔧 **Component Architecture Enhancement**: Improved composables for drag-and-drop, media sections, and dividers management.
- 🔧 **Performance Optimizations**: Added throttling for window events and improved drag-and-drop performance.

## v25.7.0

### ✨ New Features

- No new features for this release!

### 🛠️ Improvements and Tweaks

- 🛠️ **Visual improvements**: Added slight delay to navigation drawer in mini state and updated the stream-now icon.
- 🛠️ **New stream icon**: Updated the stream icon.
- 🛠️ **OBS reconnection feedback**: Enhanced visual cues when reconnecting to OBS Studio.

### 🔧 Improvements to Codebase

- 🔧 **Electron API initialization checks**: Added checks in `MainLayout` and `MediaPlayerPage` to prevent issues with uninitialized Electron APIs.
- 🔧 **Vitest config update**: Consolidated Vitest configuration into `vitest.config.mts` and removed deprecated `vitest.workspace.ts`.
- 🔧 **Electron builder management**: Downgraded `electron-builder` to avoid issues, and blocked automatic patch updates.
- 🔧 **Post-install script refactor**: Moved post-install logic to `build/`, tweaked for Husky compatibility, and updated paths in `.yarnrc.yml`.

## 25.6.0

### ✨ New Features

- ✨ **Metered connection setting**: Added a new setting to reduce download bandwidth usage on metered connections.
- ✨ **Improved streamed media handling**: Better support for streamed media, reducing latency-related issues.

### 🛠️ Improvements and Tweaks

- 🛠️ **Better mime type handling**: Improved support for MIME types for better media compatibility.
- 🛠️ **Enhanced navigation drawer**: Improved mini state handling and added tooltip display for better user navigation.
- 🛠️ **Linux compatibility**: Forced GTK 3 usage on Linux to prevent UI and launch issues.

### 🔧 Improvements to Codebase

- 🛠️ **Electron API error resilience**: Added optional chaining to better handle missing `electronApi` during font and API error operations.
- 🛠️ **Fix structuredClone error**: Addressed `DataCloneError` caused by attempting to clone unsupported objects.
- 🔧 **Main process refactor**: Improved handling of duplicate Electron instances and restructured main process logic.
- 🔧 **Performance optimization**: Replaced `JSON.parse(JSON.stringify(...))` with `structuredClone` where possible.
- 🔧 **Error handling**: Improved error catching for thumbnails and ignored HTTP 429 errors to reduce noise.

## 25.5.0

### ✨ New Features

- 🖼️ **OBS Delay Option for Images**: Add an OBS Studio setting to delay scene changes when displaying images, improving transitions.
- 🔊 **Support for `.m4a` Audio Format**: Add compatibility for `.m4a` audio files to expand supported media types.

### 🛠️ Improvements and Tweaks

- 🔍 **Restore Zoom with `Ctrl` + `Scroll`**: Re-enable immediate zooming with the control + scroll gesture for easier navigation.
- ➕ **Smaller Extra Media Button**: Make the "extra media" button more compact for a cleaner interface.
- 🗂️ **Assign Custom Media to Correct Section**: Ensure custom media is correctly attributed to the appropriate section of the meeting.
- 👤 **Hide Unused CO Media**: Hide rather than skip unused media for Circuit Overseer visits to maintain a cleaner presentation.
- 🎵 **Improve Duplicate Song Indicator**: Enhance the visual cue for duplicate songs to make them easier to identify.

## 25.4.3

### 🛠️ Improvements and Tweaks

- ➕ **Clean Up Media From v25.4.x**: Automatically clean up orphaned or misplaced media from v25.4.1 to v25.4.2 to ensure no media is missing or in the wrong place in the media list.

## 25.4.2

### 🛠️ Improvements and Tweaks

- ➕ **Prevent Duplicate Media**: Avoid adding some media items multiple times to the media list.

## 25.4.1

### 🛠️ Improvements and Tweaks

- 🎬 **Fix Custom Start/End Time Assignment**: Prevent custom start and end times from being incorrectly applied to the wrong video.
- 📝 **Allow Mismatched Subtitles**: Enable use of subtitles even when they do not perfectly match the media file.
- 🪟 **Disable Rounded Corners on Windows**: Remove rounded corners for the media window on Windows.
- 🖼 **Include Non-Referenced Images in Media List**: Ensure all non-referenced images are added to the media list for completeness.
- ➕ **Prevent Duplicate Media Sections**: Avoid creating multiple media sections for the same media item.
- 📥 **Preserve Playlist Order on Import**: Maintain the original order of JWL playlists during the import process.

## 25.4.0

### ✨ New Features

- 🇵🇭 **New Language: Tagalog**: Added support for Tagalog, expanding the app's multilingual capabilities.
- 🎞 **Support for `.m4v` Video Format**: Now supports playback of `.m4v` files to improve media compatibility.

### 🛠️ Improvements and Tweaks

- 🎬 **Multiple Start/End Times for Single Video**: Allow a single video to appear in the media list multiple times with different custom start/end times.
- 📦 **Skip `.jwlplaylist` Files in Video Conversion**: Improve processing by skipping unnecessary `.jwlplaylist` files during video conversion.
- 🛡 **Improve Error Handling**: Enhance robustness by handling unexpected errors more gracefully.
- 🚫 **Prevent Errors from Unreleased Songs**: Avoid crashes when meeting workbooks reference unreleased songs.
- 🗂 **Improve Watchtower Media Labels & Order**: Clarify media labeling and improve item ordering for Watchtower content.
- 📤 **Include Grouped Media in Auto Export**: Automatically export grouped media items along with others.
- 🔄 **Replace Missing Media When Available**: Automatically replace missing media files when they become available.
- 📡 **Correct `.m4v` Fetching from JW API**: Ensure `.m4v` files are correctly fetched from the JW API.
- 📆 **Fix Future Day Calculation**: Correctly determine a future day within a specific week for accurate media planning.

### 🔧 Improvements to Codebase

- ⚙️ **Optimize CI Pipeline**: Speed up development and deployment processes by improving the continuous integration pipeline.
- 📦 **Update Dependencies**: Keep the application secure and up to date by updating various dependencies.

## 25.3.1

### ✨ New Features

- 🌏 **New Language: Korean**: Add support for the Korean language, expanding accessibility for more users.

### 🛠️ Improvements and Tweaks

- ⚡ **Improve Performance & CPU Usage**: Optimize performance to reduce CPU usage and enhance efficiency.
- 🔄 **Fix Synchronization & Crash Issues**: Resolve various sync-related and stability issues to improve reliability.
- 📜 **Show Release Notes for Existing Congregations**: Ensure release notes are only displayed for congregations that are already loaded.

### 🔧 Improvements to Codebase

- ⏪ **Revert Problematic Dependency Updates**: Roll back recent dependency updates that caused issues, restoring stability.

## 25.3.0

### ✨ New Features

- 🎵 **Play Background Music with Videos**: Allow background music to continue playing while videos are being viewed.
- 🎥 **Camera Feed for Sign Language Media**: Add the ability to display a camera feed on the media window specifically for sign language users.
- 📅 **Automatic Memorial Date & Background**: Automatically detect and set the Memorial date and prepare the Memorial background image.
- 📜 **Show Release Notes In-App**: Display release notes directly in the application so users can easily review changes after an update.

### 🛠️ Improvements and Tweaks

- ⚡ **Optimize Smart Cache Clearing**: Improve the smart cache-clearing mechanism for better performance and efficiency.
- 📂 **Correct Circuit Overseer Media Placement**: Ensure Circuit Overseer media is placed in the correct section.
- 📅 **Exclude Regular Meeting Media for Memorial**: Prevent fetching standard meeting media for the Memorial to prevent errors.
- 📅 **Hide Regular Meeting Sections on Memorial**: Remove unnecessary meeting sections during the Memorial event for a cleaner layout.
- 📖 **Fix Sign Language Bible Video Downloads**: Correctly download Sign Language Bible chapter videos from JWL playlists.

### 🔧 Improvements to Codebase

- 📦 **Update & Move `mime` Package**: Relocate and update the `mime` package to the correct environment for better dependency management.
- 🔄 **Dependency Updates**: Update various dependencies to maintain stability and security.

## 25.2.1

### ✨ New Features

- 🔄 **Allow OBS Reconnection Attempts**: Introduce the possibility to manually force OBS to reconnect when needed.
- 🗑 **Auto Cleanup Old Export Date Folders**: Automatically remove outdated export date folders to keep storage organized.

### 🛠️ Improvements and Tweaks

- 🖼 **Fix Playlist Image Import**: Ensure playlist files correctly import all images.
- 📆 **Prevent JWLPlaylist Parsing as Date**: Fix an issue where JWLPlaylist files were mistakenly parsed as dates.
- 🎬 **Correctly Set OBS Scenes for Website Presentation**: Ensure OBS scenes are properly configured for website presentation.
- 🚫 **Correctly Set Disabled State**: Fix an issue where disabled states were not being applied correctly.

### 🔧 Improvements to Codebase

- 🛠 **Prevent Catching YAMLException**: Improve error handling by preventing unnecessary YAML exceptions.
- 📦 **Refactor Test and Regular Versions**: Separate test versions from regular versions for better clarity and management. (#4007)
- 🔄 **Update Dependencies**: Upgrade various dependencies to maintain stability and security.
- 🚨 **Revert Version Bump**: Roll back an unintended version bump.
- 📰 **Update Announcements**: Refresh the announcements section with new updates.

### 📑 Documentation & CI Updates

- 🔼 **Improve SEO**: Enhance documentation for better search engine optimization.
- 🔄 **Update Changelog**: Keep the changelog up to date with recent changes.
- ⚙️ **Bump Node Version**: Upgrade Node.js in the CI pipeline for better performance and compatibility.

## 25.2.0

### ✨ New Features

- 🌍 **Use System Locale by Default**: Automatically detect and use the system's locale for a more personalized experience.
- 🏷 **Tag Support for Exported Media**: Add metadata tags to exported media files for better organization.
- 🔄 **Automatic Beta to Stable Downgrade**: Allow automatic downgrades from beta versions to stable releases when necessary.
- 🌐 **Extract Latest MEPS Language Indexes**: Fetch the most recent MEPS language indexes directly from the official website, ensuring up-to-date language support.

### 🛠️ Improvements and Tweaks

- 🚫 **Prevent Media Flicker**: Improve sorting logic to prevent flickering when reordering media.
- 🖱 **Smooth Scrolling**: Enhance scroll behavior for a more seamless navigation experience.
- ⚠️ **Warn Before Closing with Background Music**: Show a warning when attempting to close the application while background music is playing.
- 📖 **Fix Study Bible Media Import**: Correct issues related to importing certain Study Bible media files.
- 🌍 **Translation Updates**: Improve and update translations across various supported languages.
- 📑 **Enhanced JWPUB Document List**: Improve the styling of the JWPUB document list for better readability.
- 📆 **Support YYYYMMDD Date Format**: Enable compatibility with YYYYMMDD date format for better regional support.
- 🎵 **Sign Language Song Handling**: Only overwrite song publication details for sign languages to preserve intended song publication
- 🌐 **Expanded MEPS Language Indexes**: Add more language indexes to improve multilingual support.
- 🗑 **Optimized File Removal Actions**: Improve efficiency when deleting files, reducing unnecessary operations.

### 🔧 Improvements to Codebase

- 🚨 **Ignore Third-Party Errors in Sentry**: Prevent unnecessary error reports caused by external dependencies.
- 📦 **Dependency Updates**: Upgrade various dependencies to maintain security and stability.
- 🗃 **Automatically Close Stale Translation Discussions**: Improve repository management by closing outdated translation discussions automatically.

## 25.1.1

### 🛠️ Improvements and Tweaks

- 🛠️ **Fix moving items between media lists**: Resolved an issue where media items could get lost when transferring them between lists.
- 🛠️ **Improve day mapping logic**: Fixed a potential error in the `friendlyDayToJsDay` function.

### 🔧 Improvements to Codebase

- 🔧 **Simplify Electron imports**: Refactored imports to improve code readability and maintainability.
- 🔧 **Expand test coverage**: Added tests for `fs utils` and fixed the `getParentDirectory` test.
- 🔧 **Dependency updates**: Updated dependencies and refreshed the `yarn.lock` file.
- 🔧 **Repository maintenance**: Updated the `.gitignore` file.

## 25.1.0

### ⚠️ Breaking Changes

- 🖼 **Media Window Title Change**: The media window title has been changed. If OBS Studio is set to capture the media window by title, it may stop working. Please update your OBS Studio window capture settings if necessary.

### ✨ New Features

- 📅 **Open Previous Dates**: Allow opening previous dates of the current week, which is useful when the meeting day is moved later in the week.
- 🛑 **Error Banner for OBS Studio**: Add an error banner when OBS Studio is not connected on a meeting day, ensuring users are alerted.
- 📚 **Group Media by Publication**: Group media from the same referred publication for a cleaner and more organized media overview.
- 🎵 **Duplicate Song Warning**: Show a warning if songs are listed more than once in the media list for weekend meetings.
- 🔄 **Future Schedule Planning**: Enable the planning of future meeting schedule changes, which is useful for yearly schedule changes or for the circuit overseer's visit to a neighboring congregation.

### 🛠️ Improvements and Tweaks

- 📘 **Bible Import Documentation**: Add Bible import features to the documentation website to help users understand and utilize this feature.
- 🔧 **Force Close Option**: Allow force closing the application when the UI is unresponsive, improving user control during freezes.
- 🖋 **Local Font Fallback**: When offline, correctly fallback to a local font file if available, ensuring smooth icon rendering.
- 🪟 **UI Improvements for Small Windows**: Enhance the user interface for smaller windows for better accessibility.
- 📖 **Hide Empty Tabs**: Hide empty study Bible media tabs to declutter the interface.
- 🤝 **Sign Language Behavior Alignment**: Align sign language behavior with JW Library Sign Language, by automatically hiding the media window and not showing the yeartext.
- 🔊 **Sign Language for Audio Bible**: Add support for sign language in the audio Bible feature, increasing accessibility.
- 🧹 **Automatic Cache Cleanup**: Automatically clean up old dates and cache periodically, keeping the application streamlined.
- 🇵🇭 **Preparations for Tagalog**: Make preparations for supporting the Tagalog language, expanding the app's accessibility.
- 🚫 **Hide Cast Button**: Remove the cast button on the media window to simplify the user interface.
- 🔍 **Better Zooming**: Improve first manual zoom-in by keeping the image centered, reducing the first zoom factor, and ensuring smooth transition.

### 🔧 Improvements to Codebase

- 🛠 **Sorting Logic Refactor**: Refactor sorting logic for improved stability and better performance.
- 📅 **Media Calendar Refactor**: Refactor the media calendar page for improved maintainability and ease of updates.
- ✅ **Unit Tests**: Add unit tests for better code stability and reliability, ensuring new changes do not break existing functionality.
- 📄 **Documentation Auto-Refresh**: Automatically refresh the documentation website on new releases, ensuring users always have the latest information.
- 🧹 **Improved ESlint Config**: Update ESlint configuration for cleaner and better code, maintaining high code quality standards.

## 24.12.2

### New Features

- 🌐 Allowed opening the website and navigating to a specific page **before presenting**.
- 💾 Added option for **MP4 conversion** of non-video media.
- 📦 Added **code signing and notarization for macOS version** to enable auto-updates.
- 🎥 Display **elapsed/remaining time** during video playback.
- 🎥 Added **manual time entry** for custom durations.
- 🚩 Introduced a **banner when auto-updates are disabled** to inform users.
- 📅 Enabled **beta update options** and banner for users who want early access to new features.
- 🔍 **Autofocus search fields** in dialogs.
- 🌐 Added initial support for **Haitian Creole**, **Kinyarwanda**, and **Slovak** languages.

### Improvements and Tweaks

- 💻 Improved **app icons** for better visual consistency.
- 📄 Enhanced **page titles** across the app for clarity.
- 🖼️ Improved **about modal icon size** and **media window title**.
- ⚙️ Improved **toggle settings and layout on small windows**.
- 🖱️ Introduced **auto-scroll when dragging media to window edges**.
- 🎥 Added an option to **hide icons from OBS scene switcher**.
- 🛠️ Added **beta icon** for pre-release versions.
- 🛠️ Adjusted **video progress bar styling** for accuracy.
- 🖥️ Restricted media window maximization to **multiple screens**.
- 🎵 Fixed **custom audio duration setting** issues.
- 🌐 Immediately applied **urlVariables** upon change.
- 🔄 Resolved issues with **spinning loader icon** and **refresh button placement** in media dialogs.
- 🎨 Improved **drag-and-drop loader styling** for consistency.
- 🖼️ Adjusted **about modal update toggle placement** and logo attention styling.
- 🎛️ Removed **size notification from media window** and replaced it with a tooltip.
- 🖱️ Restored **double-click action on media window** with improved results, preventing unintended maximize behavior.
- 🛠️ Added separate **loading states** for Study Bible.
- 🖼️ Unified grid styling for **song, Study Bible, and audio Bible views**.
- 📜 Fixed missing strings for **Hebrew, Aramaic, and Greek scriptures**.
- 📜 Resolved **Bible book name display issues** in certain cases.
- 🖼️ Fixed **long filename layout issues** in media items.
- 🛠️ Ensured dynamic **modal height** with friendly overflow enforcement.
- 📦 Fixed **download popup scroll issue** and spinner icon glitches.
- 🎨 Improved **banner color consistency**.
- 📜 Correctly handled **media language fallback order**.
- 🖼️ Display **intro pictures from _lff_ , _bt_ and _lmd_** when appropriate.
- 🎥 Fixed issues where certain **images didn’t render properly in MP4 exports**.
- 🎥 Correctly **load OBS scenes** in select inputs.
- 📦 Resolved **`ffmpeg` setup issues** to avoid unnecessary binary downloads.
- 🎥 Fixed **media shortcuts for CO visit**.
- 🔍 Improved **study Bible lookups and loading UI**.
- 🔧 Improved **pan-zoom handling**.
- 🚀 Made event listeners **passive** for better performance.

### Improvements to Codebase

- 🛠️ Refactored and simplified media item code for maintainability.
- 📦 Improved **error handling** and messaging across the app.
- 🛠️ Enhanced **code structure** by moving and optimizing utility functions.
- 📄 Updated documentation for **contributing guidelines** and download links.
- 🛠️ Improved workflows for **beta release cleanup** and CI schedules.
- 🌐 Cleaned up old locales and removed incomplete translations.
- 🖼️ Set **correct window icons** in development mode.

## 24.12.1

### New and Improved Features

- 🛠️ Improved **announcements** feature to allow for scopes.
- 🚩 **Warn users** when auto-updates are disabled or beta updates are enabled.
- 💻 Improved **macOS icons** for better visual consistency.
- 🎥 Added **time entry for custom durations**
- 🎥 Display **elapsed/remaining time** during video playback.

### Fixes

- 🖥️ Restricted media window **maximization** to when using multiple screens.
- 🌐 Immediately applied **urlVariables** upon change.
- 🔄 Resolved issues with **spinning loader icon** and **refresh button placement** in media dialogs.
- 🎨 Improved **drag-and-drop loader styling** for consistency.
- 🖼️ Adjusted **about modal update toggle placement** and logo styling.
- 🎛️ Removed **size notification from media window** and replaced it with a tooltip in the display popup.
- 🖼️ Unified **grid** styling for song, Study Bible, and audio Bible views.
- 📜 Fixed missing strings for **Hebrew and Greek scriptures**.
- 📜 Resolved **Bible book name display issues** in certain cases.
- 🖼️ Fixed **long filename layout issues** in media items.
- 🛠️ Ensured dynamic **modal height** with friendly overflow.
- 📦 Fixed **download popup scroll issue** and spinner icon glitches.
- 🎨 Improved **banner color consistency**.
- 📜 Correctly handle **media language fallback order**.
- 🖼️ Displayed **intro pictures** from _lff_ and _bt_ and _lmd_ when appropriate.
- 🌐 Initial support for **Haitian Creole**.

### Code improvements

- 📦 Improved **error handling** and messaging across the app.
- 🛠️ Enhanced **code structure** by moving and optimizing utility functions.
- 📄 Updated **documentation** for contributing guidelines and download links.
- 🛠️ Improved workflows for **beta release cleanup** and CI schedules.
- 🚀 Made event listeners **passive** for better performance.
- 🌐 Cleaned up old locales and removed incomplete translations.

## 24.12.0

### New Features

- 🧹 Added **cache folder customization** in settings and the wizard for better data control.
- 🎤 Introduced **audio Bible import** functionality.
- 📂 Added **auto-export media to folder** functionality.
- 📖 Included **non-book media** (e.g., appendices, introductions) from the study Bible.
- 🌐 Enabled **Italian** language support.
- 🎨 Updated icon assets and introduced **new media player icon**.

### Fixes

- 🖼️ Move **subtitle settings** to ensure better grouping in settings.
- 🖱️ Resolved **hover color issues** for list items.
- 📜 Fixed **study Bible style tweaks** and harmonized video title displays with study Bible tiles.
- 🎬 Corrected **ordering issues** for meetings with extra media.
- 🖥️ Fixed **window offscreen issues** by resetting window position when necessary.
- 🎛️ Fixed **slider tooltip position glitch** to ensure proper display.
- 🚪 Properly handled **public talk media** so it is displayed correctly in the list.
- 🔄 Resolved **issues with combined properties** from JWPUB files.
- 🎵 Fixed **S-34mp menu position** for better usability.
- 🛠️ Fixed **menu actions** to disable them as needed when media is active and adjusted menu icon placement.
- 🖼️ Corrected **window flicker** issues during screen transitions.
- ⚙️ Fixed **media access status logic** to avoid unnecessary calls on Linux.
- 🛠️ Resolved **zoom limit enforcement** for better usability while presenting the website.

### Improvements & Chores

- 🔨 Refactored and optimized **code** for reusability.
- 📚 Improved **documentation**.
- 🖼️ Implemented **custom scrolling styles and logic** instead of using `q-scroll-area` repeatedly.
- ✏️ Cleaned up SVGs and resolved typos in the documentation.
- 🛠️ Refactored **error handling** across Electron processes, including thumbnails and fetch contexts.
- 🚀 Improved **DX (Developer Experience)** with streamlined workflows and templates.

This release includes critical fixes, exciting new features, and numerous under-the-hood improvements to enhance performance, usability, and developer experience. Enjoy!

## 24.11.5

### New Features

- 🌐 Added a notification to **offer translation help** for missing translations.
- 🖼️ Implemented **extra media indicators** and improved visual feedback for media items.
- 🎤 Added support for **missing media from JW playlist files** and ensured they are added correctly from the watched folder.
- 📚 Added support for **Study Bible media**.
- 🖋️ Added **context menu button** for easy access to media actions in the media list.
- 🎧 Added a **portable Windows version** of the app for easier use on portable setups when needed.
- 🎶 Ensured **JW playlist item repeat settings** are honored.

### Fixes

- 🖼️ Fixed **hover effects** to work across the entire media item and properly set the menu target.
- 🎤 Resolved **incorrect song attributes** by setting the default to `false`.
- 🎬 Correctly handled **watched playlist files** to prevent issues with media management.
- 🖥️ Fixed **duplicate fetch calls** to optimize media fetching logic.
- 📅 Corrected **calendar day labels** that were appearing incorrectly in certain scenarios.
- 🎧 Fixed **media permission prompts on macOS** to only appear when needed.
- 📝 Fixed **CSP font-src issues** and ensured fonts are correctly handled.
- 📜 Prevented **duplicate error messages** from being shown during media fetch.
- 🖼️ Fixed **thumbnail file handling** by preventing unnecessary writes to watched folders.
- 🛑 **Prevented excessive window jumping** on macOS by adjusting fullscreen logic.
- 🧭 Fixed **congregation finder scroll positioning** to ensure correct navigation in modals.
- 🌍 Corrected **URL search params parsing** to fix incorrect URL behavior.

### Chores and Refactors

- ⚙️ Improved **code readability** across the app to make the codebase cleaner and more maintainable.
- ⚡ Optimized **performance of Quasar imports** for faster app startup and reduced bundle size.
- 📜 Updated **contributing guidelines** for clearer instructions on how to contribute.
- 🛠️ Refactored **locale handling** to make it more efficient and reliable when migrating locales.

### Documentation

- 📚 Added **direct download links** in the docs for easier access to required files.
- 🖥️ Updated the **installation documentation** for clarity and ease of access.

## 24.11.4

### New Features

- 🎼 Added **song grid view** to replace the song list for easier navigation and selection.

### Fixes and Improvements

- ✏️ **Minor rephrasing** of various UI text for better clarity.
- 🛑 Implemented **quit verification logic** for macOS `Cmd-Q` to prevent accidental exits.
- 🎵 Added **loading indicator to song picker** when refreshing songs for a smoother experience.
- 🎶 Improved **search and filters** in public talk media and song pickers to allow for partial text matches.
- 🌐 Adjusted **website aspect ratio on macOS** for better display.
- 🖼️ Fixed **thumbnail file path errors** that caused media thumbnails to fail in some cases.
- 📜 Properly reset **media import progress and drag-and-dropper**.
- 🎬 Ensured **new watched media** is added to the bottom of the list when sorted.
- 🖋️ Improved **fetch error handling** for more robust error messages.
- 🌐 Fixed **font URLs** to default to empty when `urlVariables` are missing.
- 🔗 Fixed **base URL checks** to skip unnecessary fetches when everything is already configured properly.
- 🎶 Improved **font-src CSP** for dynamic font loading.
- 🖼️ Fixed **cursor indicator errors** during website presentation.
- 📂 Caught **folder watcher errors** to prevent unexpected app behavior.
- 🌐 Request **media permissions on macOS** before showing the website window.

### Chores and Refactors

- 🚀 Greatly improved **performance responsiveness** on remote video popup and added pagination for better UX.
- 🌍 Moved from **localeCompare to Intl.Collator** for enhanced sorting and locale handling.
- 🛠️ Improved **types** for better type safety across the app.
- 🗂️ Added **missing publication file types** for better compatibility.

## 24.11.3

### New features

- 🖱️ Added **mouse cursor indicator** and **click animation** during website presentation.

### Fixes

- 📅 Fixed **calendar day labels** to display accurately based on user settings.
- 🎶 Ensure the the requested **section** was used when adding extra media for the midweek meeting.
- 🎵 Updated **opening song button** to ignore watched media.
- 🔢 Fixed an issue where **incorrect values** would show up in some menus.
- 🔗 Added **base URL validation** for improved setup accuracy.
- 🌐 Cleared up **language inconsistencies** across the interface.
- 🗄️ Improved **user data folder** management.

## 24.11.2

### New features

- 📂 Added **folder watcher feature** to monitor a specified folder for new media, useful for syncing media from a cloud folder.
- ➕ Added feature to **add media to specific meeting sections** using a new button on the Public Talk, Circuit Overseer, and Living as Christians headers.
- 🎬 **OBS Studio scenes** can now be activated either immediately, or after media has stopped playing.

### User interface

- 🖼️ Improved **audio file management** to show thumbnails and enable time slider and custom durations.
- 📅 Added **first day of the week setting** to customize the starting day in calendar views.
- 🎶 Changed **"concluding song" label** to "closing song".

### macOS improvements

- 🔒 Added prompt to **request media access** for website presentations on macOS.
- 🌐 Adjusted **website window behavior** to avoid forced-on-top setting when presenting a website.

### Fixes and improvements

- 📋 Improved handling of **long filenames**
- 🖥️ Fixed handling of **multiple monitors** on Windows
- 🔗 Fixed **URL handling** to correctly process `urlVariables` errors.
- 🌍 Fixed **JWPUB import** (such as S-34) for certain languages.
- 🛠️ Fixed **initial congregation selection** issue.
- 🖼️ Cache **extracted thumbnails** intelligently to prevent having to extract them repeatedly.
- 🧩 Improved **performance** by replacing adm-zip with decompress.
- 🛠️ Improved **error handling** and Sentry capturing.
- 🔐 Enhanced **type safety** and IPC code **cleanup**.
- 🛑 Updated to **cancel pending downloads** before closing the app.

## 24.11.1

### User Interface

- Fixed issue where **music button** didn't automatically start music in some cases
- New **Announcements** feature to be used when needed (for updates, etc.)
- Refined **public talk section** to stay visible during WE meetings
- Centered **website window** on the primary screen
- Improved **tooltip** for media scrubber to show information about scrubbing
- Fixed **nav drawer** display quirks

### Media and Scene Management

- Added **Instant Scene Picker** toggle in settings and improved scene switching when presenting websites
- Fixed **JW Playlist Import** to respect languages specified in playlist
- Resolved issues with **Hidden Media** and **Additional Media** visibility in the menu

### Download and File Management

- Switched to **Electron's Built-in Download** methods, replacing Axios for improved performance
- Enhanced **File Dialog Filters**
- Optimized **Drag-and-Drop Import** to show informative progress bars whenever appropriate
- Addressed **Sorting** issues with downloads

### macOS and System Improvements

- Added feature to **notify macOS users of new versions** when available
- Updated **macOS build artifacts** for better distribution
- Improved **Window State** handling for full-screen windows on macOS
- Added debug statements and debug options for **macOS**

### Behind the Scenes

- Removed **Axios** and **Synchronous FS Calls** to greatly improve performance
- Enhanced **Code Documentation** for better readability and maintenance
- Added **Type Checking** for better code stability and optimized **Type Imports**
- Addressed **Sentry** issues and removed redundant log output

### Miscellaneous Improvements

- Cleaned up **Console Logs** and reduced redundant messages
- Updated **Contributing Guidelines** and **Readme**
- Improved **Download Error Handling** to avoid unnecessary warnings on expected failures

## 24.11.0

### ✨ New Features

- 🖥️ **Website Presentation on macOS**: Presenting the website is now supported on macOS 🚀
- ⌨️ **Playback Keyboard Shortcuts**: Introduced keyboard shortcuts for stopping, pausing, and resuming media playback 🚀
- 🌐 **Custom Media Download Address**: Added support for setting the web address from which media should be downloaded 🚀
- 🎬 **OBS Instant Scene Picker**: Added OBS Studio instant scene picker and overhauled scene picker functionality in settings
- 📖 **More Documentation Languages**: Expanded documentation website to support more languages

### 🔧 Fixes & Improvements

- **fix**: Intel Mac systems are now supported! 🚀
- **fix**: Various UI adjustments, such as image zoom reset icon visibility
- **fix**: Corrected issues in media handling, including hidden media visibility, JW video categories, and background music updates on profile change
- **fix**: Image zoom now resets when media is stopped
- **fix**: Enhanced date handling—fallback to today’s date for "Other" profiles, and hide the import button if no date selection was made
- **fix**: Corrected window state logic for macOS, including the system menu bar
- **fix**: Correct handling of undefined `mediaLinks`, nullable settings and other variable values in various functions

### 🛠️ Refactors & Chores

- **refactor**: Switched to asynchronous file handling and removed synchronous file system calls, greatly improving responsiveness
- **refactor**: Reorganized preload files for better modularity and IPC handling, and removed `electron/remote` dependency
- **refactor**: Consolidated imports, optimized Quasar components, and improved type safety across the codebase
- **chore**: Improved stability with enhanced security by disabling Node integration and enabling web security
- **chore**: Documented codebase, improved `Info.plist` handling on macOS, and added minimum macOS version requirement
- **chore**: Added Prettier formatting, code comments, and improved `lint-staged` configuration for better code consistency

### 📄 Documentation Updates

- **docs**: Enhanced FAQ link texts and navigation for clarity
- **docs**: Updated `README` to better guide contributors and included terms of use references

### ⚙️ CI/CD Enhancements

- **ci**: Updated Husky configurations for pre-commit and pre-push checks, fixed type checks, and enhanced build scripts for x64 and ARM64 on macOS
- **ci**: Refined artifact uploads and improved documentation generation

## 24.10.10

### ✨ New Features

- ⌨️ **Media Navigation Shortcuts**: Added keyboard shortcuts to navigate to the next/previous media item
- 🖱️ **Media Item Right-Click Menu**: Added a right-click menu to media items to hide media items and rename them
- ✂️ **Trimmed JWL Playlist Import**: Trimmed video times are now respected in imported JWL playlists

### 🎨 UI/UX

- **fix**: Improved pan-zoom behavior on double-click of image preview and scaling
- **fix**: Corrected pan-zoom maximum zoom
- **fix**: Hide media item actions in extra media menu and show only when there’s extra/hidden media
- **fix**: Full-screen windows on macOS can now be shared and controlled in Zoom correctly
- **fix**: Added tooltip to list all supported extensions
- **fix**: Improved button popups to show active states
- **fix**: Enhanced drag-and-drop sorting algorithm
- **fix**: Added a progress bar during imports
- **fix**: Made chips for paragraphs/songs take full width on very small screen sizes
- **fix**: Updated verbiage for imported media notifications
- **fix**: Optimized application menu for a better user experience on macOS
- **fix**: Added progress indicators and ensured a smoother user experience
- **fix**: Fixed download spinner color when menu active
- **fix**: Improved the navigation drawer color for active items in dark mode

### 🛠️ Code Refactors and Improvements

- **fix**: Dark mode setting was incorrectly detected as missing in some cases
- **refactor**: Removed unused strings and formatted codebase for consistency
- **fix**: Fixed typos, corrected errors, and improved linting throughout the codebase
- **fix**: Properly support `.mov` files and all possible image types ([reference](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types))
- **fix**: Optimized OBS integration by adding 'previous scene' restore functionality
- **fix**: Resolved potential drag/drop issue when no path is found
- **fix**: Disabled a Windows shortcut workaround that is no longer needed
- **fix**: Improved migration logic, ensured safe parsing, and refactored migration to simplify the process
- **refactor**: Implemented secure IPC communication for better application security
- **refactor**: Made send and log functions generic for better reusability
- **chore**: Ignored certain spellcheck (cspell) rules and fixed language order
- **chore**: Bumped Pinia dependency and other dependencies

### 📝 Documentation Updates

- **docs**: Improved navigation in FAQs and other documentation pages
- **docs**: Updated issue reporting link to point to the issue list
- **docs**: Added steps for correctly fetching the latest version
- **chore**: Updated Crowdin and docs configurations
- **chore**: Updated `CONTRIBUTING.md` and added terms of use reference in the README

### 📄 Updated Files

- Updated `CHANGELOG.md` and cleaned up unused strings

## 24.10.9

### ✨ New Features

- 🗑️ **Delete Extra Media for a Day**: Added an option to delete all extra media files for the currently selected day

### 🔧 Fixes & Improvements

- **fix**: Sentry improvements to properly track errors
- **fix**: Eliminated the return of the dreaded yellow outline 🟡
- **fix**: Corrected hover color for some buttons
- **fix**: Addressed some typos
- **fix**: Properly detect the CO visit date immediately after loading a profile instead of waiting to change the selected date
- **fix**: Hide overflow text from title bar behind ellipsis

## 🌍 New Translations

- **Many languages** got updated translations, including Ukrainian, Swahili, Russian, and Dutch (listed in reverse alphabetical order)

### 🛠️ Chores & Miscellaneous

- **chore**: Removed unused strings to clean up the codebase

## 24.10.8

### 🔧 Fixes & Improvements

- **new**: Improved music stopping logic to prevent a new song from starting if one is already playing
- **new**: Show feedback when setting and removing a custom background
- **new**: Hide overflow from app title behind ellipsis for cleaner appearance
- **new**: Show OBS Studio connection state on relevant fields in settings
- **new**: Prevent configuring scenes if OBS Studio is not connected
- **fix**: Properly retry errored-out meetings as needed
- **fix**: Restored and improved highlight color for selected media
- **fix**: Resolved layout glitch where banners and loaders sometimes conflicted
- **fix**: Improved storing and retrieval of app settings and download history
- **fix**: Corrected strings in app theme menu
- **fix**: Made "congratulations" message translatable

### 🌍 New Translations

- **Hungarian**: Now supported with full translation 🎉
- **Progress updates** on translations across multiple languages

### 🛠️ Chores & Miscellaneous

- **chore**: Added Pinia to Sentry for better state tracking
- **chore**: Enable zip format for better macOS updates

## 24.10.7

### 🔧 Fixes & Enhancements

- **fix**: Resolved a navigation style bug on initial load
- **fix**: Moved the songbook cache setting to a better place in settings
- **fix**: Truncate long OBS Studio scene titles
- **fix**: Prevented issues with font caching that prevented icons from showing up in some cases where the app was offline
- **fix**: Allowed copy-paste shortcuts to work seamlessly
- **fix**: Import button label now displays correctly on menu buttons even with smaller windows
- **fix**: Reverted Formkit drag-and-drop, fixing issues with file dropping into the app
- **fix**: Minor grammar improvements and corrections in the UI
- **fix**: Select menu values weren't displaying as expected in some cases
- **fix**: The wrong application data directory was being used in some cases
- **new**: Remember media window position between sessions
- **new**: Added developer console to allowed shortcuts

### 🛠️ Chores & Miscellaneous

- **chore**: Updated Crowdin configuration file for better translation management
- **chore**: Improved developer experience (DX) and updated target settings
- **chore**: Fixed rebuild failing on Linux
- **chore**: Re-added missing files from a previous build
- **chore**: Migrated to a new and improved way to persist settings

### 📝 Documentation & CI

- **docs**: Fixed the issue creation link in the bug report template
- **ci**: Updated Mergify configuration for automation improvements
- **ci**: Updated Crowdin and other build-related YAML files
- **chore**: Performed redirects on every session on docs website

### 📄 Updated Files

- Updated `README.md`

## 🎉 24.10.6 🚀

### ✨ New User Interface

We've completely revamped the app! Say goodbye to complicated workflows and hello to a **fresh, intuitive design**! The new interface makes everything **super easy** and enjoyable to use.

### 🎥 Simplified Media Management

Managing media is now **a breeze**! We've eliminated all those tricky steps like media prefixes and confusing option clicks. Now you can **drag and drop** with ease. Everything is designed to help **streamline tasks**, especially for audio-video attendants.

### 🌟 Key Goals of this Update

1. **Simplicity**: We've made the app as easy as possible to use.
2. **Functionality**: Everything you need to **play and manage media** for meetings is included.

## 24.4.8

### New or improved features

- Option to disable checking for updates

## 24.4.7

### Bug Fixes

- Keep the highest found number of Kingdom songs

## 24.4.6

### Bug Fixes

- Correctly fetch media from public watchtowers

## 24.4.5

### Maintenance

- Update deprecation banner

## 24.4.4

### Maintenance

- Show deprecation banner advising of new version

## 24.4.2

### Maintenance

- Update Zoom SDK before the old one is deprecated

## 24.4.1

### New or improved features

- New language: Chinese Mandarin (Simplified) (thanks [@heymenshan](https://github.com/heymenshan)!)

### Bug fixes

- Prevent recursively processing midweek meeting references

## 24.4.0

### Bug fixes

- Dynamically get the correct number of Kingdom Songs

## 24.2.0

### Bug fixes

- Correctly sanitize filenames with an apostrophe
- Correctly save time values when only changing the hour
- Disabled save button while saving
- Exclude songs with described audio from song picker

## 24.1.0

### New or improved features

- New language: Pangasinan (thanks [@lorenpajarits](https://github.com/lorenpajarits)!)

### Bug fixes

- Exclude songs with described audio from background music playback

## 23.12.0

### New or improved features

- New language: Iloko / Ilokano (thanks [@bridenkenn](https://github.com/bridenkenn)!)
- New language: Tagalog (thanks [@bridenkenn](https://github.com/bridenkenn)!)

### Bug fixes

- Correctly process JWL playlist items with special characters
- Correctly validate video timestamp

## 23.11.0

### New or improved features

- Preparations for the new Meeting Workbook format
- Skip Bearing Witness media for Circuit Overseer visits

### Bug fixes

- Only save Meeting Workbook headings if they are actually present

## 23.10.1

### Bug fixes

- Fix edge case where mwb images would not be fetched correctly

## 23.10.0

### New or improved features

- New language: Afrikaans (thanks [@DickyBird69](https://github.com/DickyBird69)!)
- New language: Greek (thanks [@jimrp](https://github.com/jimrp)!)
- New language: Romany (Southern Greece) (thanks [@jimrp](https://github.com/jimrp)!)

### Bug fixes

- Correctly fetch some Watchtower footnotes
- Correctly get Meeting Workbook headings when an uneven result is returned
- Download media in correct order for some languages

## 23.8.1

### Bug fixes

- Updated dependencies

## 23.8.0

### New or improved features

- Added ability to drag-and-drop JW Library playlists directly into the media management screen
- Playing audio files will no longer fade out the yeartext

### Bug fixes

- Improved fallback for when languages weren't fetched or updated successfully
- Improved JSON file reading, writing and error catching

## 23.6.1

### New or improved features

- 🚀 Ability to import playlists from JW Library
- New language: Slovenian (thanks [@brobic74](https://github.com/brobic74)!)
- Support `.heic` files
- Support `.m4v` files

### Bug fixes

- Correctly fetch tracts

## 23.5.0

### New or improved features

- Only auto release beta releases when there are actual changes (features, fixes, translations)
- Option to exclude media from footnotes in Watchtower Studies
- Support `.webp` files

### Bug fixes

- Always include `lff` lesson header image
- Use correct paragraph number for referenced videos

## 23.4.4

### Bug fixes

- Fetch missing referenced videos for Watchtower Studies

## 23.4.3

### Bug fixes

- Correctly fetch (sign-language) videos for Watchtower Studies

## 23.4.2

### Bug fixes

- Always ignore correct song for circuit overseer visit
- Correctly fetch jw languages when missing
- Correctly fetch some media that's in a different language than the publication

## 23.4.1

### New or improved features

- More complete translations
- The main M3 window now allows for a smaller window width

### Bug fixes

- Correctly present media that has been sorted

## 23.4.0

### New or improved features

- Ability to force updates to install critical bug fixes when necessary

### Bug fixes

- Correctly download songs for Watchtower editions February 2023 and later
- Correctly download songs that appear multiple times per week
- Correctly toggle subtitle position
- Don't try to fetch media items on startup when offline
- Fix OBS optional image scene for `obs-websocket` V4

## 23.3.2

### Bug fixes

- Fix global layout bug for input fields
- Fix "select video from the official website of Jehovah's Witnesses" feature not working in some use cases

## 23.3.1

### New or improved features

- The tabs in settings have an icon for easier recognition
- Zoom and pan has been reworked to be accurate whether using the mouse-wheel or double click

### Bug fixes

- Don't try to fetch non-existing meeting media for the week of the Memorial
- Subtitles are now individually rendered according to their intended positions by default
- Zoom and pan is now reset when changing or "stopping" pictures
- Various minor bugfixes

## 23.3.0

### New or improved features

- 🚀 Zoom integration! Automate various Zoom actions, like toggling video/microphone/spotlight or allow to un-mute (see [#1303](https://github.com/sircharlo/meeting-media-manager/pull/1303) for details). It's still a beta feature, so make sure you test it thoroughly before use during meetings. Also, always verify that the automation was executed successfully.
- A new optional setting to configure a OBS Studio scene to be used for showing images (useful to show a picture-in-picture style overlay)
- New language: Romanian (thanks [@baciucristian](https://github.com/baciucristian)!)
- New prefix schema: `{heading number}-{part number}-{media number}`. Media for the _Treasures_ section starts with `01`, _Apply Yourselves_ starts with `02`, and _Living as Christians_ with `03`.
- Support showing `.jfif` images

### Bug fixes

- Always link to the correct M³ release from the update notification and settings screen.
- Correctly install beta updates on macOS
- Ignore `.title` files when converting media to MP4

## 23.2.2

### New or improved features

- 🚀 Quickly access the manage media screen while presenting (top bar > `⋮` > `Manage media`)
- 🚀 Option to automatically start playing background music before meetings
- Added an option to enable beta updates
- Improved the video custom start/end time feature
- Ability to start playing the first media item a custom number of minutes and seconds before the meeting starts
- When presenting the official website of Jehovah's Witnesses, the website controller will now more accurately depict what is shown on the media window
- The circuit overseer date picker now allows selecting Tuesdays, and weeks will start on the correct day depending on the user's language
- Several UX improvements

### Bug fixes

- Activate OBS Studio media scene when presenting the official website of Jehovah's Witnesses
- Immediately toggle subtitles when toggled in settings
- OBS Studio scene shortcuts won't change the scene while media is active
- Show a warning when congregation server web address is invalid
- Show a warning when OBS Studio scene does not exist

## 23.2.1

### New or improved features

- 🚀 Videos can now be added directly from the official website of Jehovah's Witnesses! Useful, for example, to add Governing Body Update videos for presentation during midweek meetings
- 🚀 Added subheadings to presentation mode, simplifying navigation between meeting parts
- Added a representation of the mouse cursor while presenting the official website of Jehovah's Witnesses on the external monitors (still a beta feature)
- Option to automatically play the first media item a predetermined number of minutes before a meeting's start
- Option to manually reconnect to OBS Studio while in presentation mode
- Zooming and panning a picture will now be done more gradually on the external monitors, to avoid abrupt picture motion for the audience
- Several enhancements to the subtitle feature
- Several minor UI improvements

### Bug fixes

- Only try to create new directories on synchronization server once per save action
- Prevent closing M³ when presenting the official website of Jehovah's Witnesses
- When a directory is locked on synchronization server, show a friendly warning
- System theme will now be used on the initial congregation selection screen

## 23.2.0

### New or improved features

- 🚀 New field which allows selecting the date of the next visit of the circuit overseer; when that week comes, the midweek meeting will change to Tuesday automatically and unnecessary media (closing songs and CBS media) will be skipped as well
- Added a loading indicator while files are being renamed
- Improved app icon for macOS (thanks [@advenimus](https://github.com/advenimus)!)
- Improved media prefixes for weekend meetings (reserve `01` for public talk opening song, and `02` for public talk images)

### Bug fixes

- Allow to clear Zoom scene
- Catch download errors and show friendly warnings
- Correctly parse synchronization server response
- Disable pause button until video started
- Fixed some spelling mistakes
- Show a friendly warning when a directory can not be accessed

## 23.1.1

### New or improved features

- 🚀 A new OBS scene selector for making the display of Zoom participants easier (see [#987](https://github.com/sircharlo/meeting-media-manager/pull/987) and [#1022](https://github.com/sircharlo/meeting-media-manager/pull/1022) for details)
- 🚀 You can now set a custom cache location to store publications and media cache
- Added informational icons with tooltips for settings that are not immediately clear
- New language: Slovak (thanks [@madroots](https://github.com/madroots)!)
- New language: Ukrainian (thanks [@mchaplyak](https://github.com/mchaplyak)!)
- Small UI improvements

### Bug fixes

- Better checks for OBS integration
- Fixed the logic to recognize printed images
- Force refresh of yeartext and fonts the when clearing the cache
- Media from the _Enjoy Life Forever_ brochure is correctly ignored again when appropriate
- Show a warning when the media folder could not be opened automatically from M³
- Show a warning when the yeartext is not available in your language
- The media window no longer has rounded corners in windowed mode for macOS (thanks [@riggles](https://github.com/riggles)!)
- Video scrubber correctly shows progress when pausing a video
- When starting shuffle music more than one hour before the meeting, the countdown now works correctly
- Several other small bug fixes

## 23.1.0

### New or improved features

- 🚀 A song can now be added to the media list directly from the media presentation screen, for use during meetings
- 🚀 Added option to include printed media whenever available
- Images from _lff_ for parts other than the Congregation Bible Study can once again be excluded
- Improved the look and feel of the settings screen
- "Click again" tooltips now stay visible when clicked, making it clear that a second click is required
- _Enjoy Life Forever_ videos are now only included during the Congregation Bible Study
- Added a clear warning when a file is locked on a congregation server

### Bug fixes

- Correctly sort folders and files in the congregation sync directory tree
- Fixed incorrect filename sorting when adding or uploading media files
- Delete/hide actions in congregation server are now only activated on corresponding button click, and not filename click
- Fixed an issue where media from some JWPUB files wouldn't be imported properly in some edge cases
- Fixed an issue where the wrong language for media would be used in some edge cases
- Refresh languages from the official website of Jehovah's Witnesses when they were not correctly fetched before
- Set OBS Studio scene correctly when using keyboard shortcuts
- Fixed an issue where the OBS Studio scene would sometimes be set to "nothing"
- Clear download and cache statistics after every media sync
