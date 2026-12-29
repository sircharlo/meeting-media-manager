# Zoom and OBS Studio {#zoom-obs}

M³ can show the media to those who attend on Zoom at the same time as on the TV. How depends on what your hall uses.

## Which one do you need? {#which}

- **Zoom alone, on Windows**: use the [Zoom Meeting Manager](#zoom-manager). It shares the picture and the sound, and takes care of Zoom around the meeting.
- **Zoom alone, on a Mac**: use the [Zoom Meeting Manager](#zoom-manager) to share the media and take care of Zoom around the meeting, or the [sharing shortcut](#zoom-shortcut).
- **Zoom alone, on Linux**: use the [sharing shortcut](#zoom-shortcut).
- **OBS Studio sends the hall's video to Zoom**: [connect M³ to OBS Studio](#obs). It changes scenes for you, but doesn't carry the sound.
- **OBS Studio, but the videos aren't smooth or have no sound on Zoom**: use both. [OBS Studio shows the pictures and Zoom shares the videos](#both).

If nobody is at the Kingdom Hall, you may not need any of these: see [When everyone is on Zoom](/everyone-on-zoom).

## Zoom Meeting Manager {#zoom-manager}

On Windows and macOS, M³ can work Zoom's buttons for you: open the meeting, turn on the microphone and the camera, mute everyone when the meeting starts, let them unmute afterwards, share the media, and tell you about raised hands. Arranging the windows is only on Windows. The first time Zoom shares sound on a Mac, it may ask for the Mac's administrator password, to install its audio device. It's new and still in beta.

1. Open your congregation's meeting in Zoom, as its host.
2. In the settings, under `app:integrations`, turn on [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable).
3. Follow the assistant. It tries everything with you, then asks what M³ should do.

Before each meeting, M³ can check that everything still works. If something doesn't, it says what, and leaves Zoom to you. While M³ is working Zoom's buttons, don't touch the mouse: it only takes a few seconds.

After Zoom is updated or its language is changed, M³ may ask you to go through the assistant again.

## Sharing with a shortcut {#zoom-shortcut}

On any system, M³ can press Zoom's shortcut to start and stop sharing:

1. In Zoom's settings, under **Keyboard shortcuts**, find the one that starts and stops screen sharing. Turn on **Global shortcut** for it.
2. In M³'s settings, under `app:integrations`, turn on [`app:zoomEnable`](/settings-guide#enable-zoom) and enter the same shortcut.
3. Play a video. The first time, Zoom asks what to share: choose the screen or the window that shows the media, and turn on **Share sound**.

On a Mac, macOS also has to let M³ press keys in other programs. If nothing happens in Zoom, open **System Settings**, then **Privacy & Security**:

- **macOS 27.3 and later**: open **System & App Protection Override**, click **+**, add Meeting Media Manager, click **Choose Apps** and choose Zoom.
- **macOS 27.0 to 27.2**: open **Device Control and Data Access** and turn on Meeting Media Manager.
- **macOS 26 and earlier**: open **Accessibility** and turn on Meeting Media Manager.

Then quit M³ and open it again.

During the meeting, let M³ stop the sharing. If you stop it in Zoom yourself, M³ doesn't know it, and the next item does the opposite of what you expect.

## OBS Studio {#obs}

1. In OBS Studio, open **Tools**, then **WebSocket Server Settings**. Turn on the server and copy its port and password. There's nothing to install: it's part of OBS Studio since version 28.
2. In OBS Studio, have at least two scenes: one that shows the platform, and one that captures M³'s media window.
3. In M³'s settings, under `app:integrations`, turn on [`app:obsEnable`](/settings-guide#enable-obs). Enter the port and the password.
4. Choose the scenes. M³ goes to the media scene when something plays, then back to the platform.

To show a picture in the hall first, and on Zoom only when you decide, turn on [`app:obsPostponeImages`](/settings-guide#obs-advanced-options).

## The sound of the videos {#sound}

- **When Zoom shares the media**, it also shares the sound, as long as **Share sound** is on in Zoom's sharing window.
- **When OBS Studio shows the media**, Zoom gets a picture without sound, as from any camera. The sound must come through Zoom's microphone: the hall's sound desk usually sends it there.

If those on Zoom hear music badly, in bits, Zoom is treating it as noise. In Zoom's settings, under **Audio**, choose **Original sound for musicians**. Zoom remembers this choice.

If they hear it twice or with an echo, turn on [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media), or mute the hall's microphone in Zoom during videos.

## Both together {#both}

With M³ connected to OBS Studio and set up to share in Zoom, turn on [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom). OBS Studio then shows the pictures, and Zoom shares the videos with their sound.

## When someone on Zoom has a part {#remote-part}

Zoom's window waits on the TV, behind the media display. Hiding the media display shows it.

1. Before the meeting, M³ asks whether anyone will present from Zoom. Answer yes, and choose the parts.
2. M³ puts Zoom's window full screen on the TV.
3. When the part starts, click `app:zoom-on-tv-show` beside its title in the media list. For the public talk or the Watchtower Study, the button is beside the section's title. The TV shows Zoom, and an orange bar at the bottom of M³'s window says so.
4. When it's over, click `app:show-media-display`, beside the title or in the bar.

If you play a picture or video of the part, the TV shows it, then goes back to Zoom. If you play a song, or media of another part, the part from Zoom is over.

[Try it in your browser](/zoom-display-setup-demo) to see how it goes.

Every part has this button once Zoom is set up in M³, even without media, so you can also use it for a part you didn't choose. If nobody presents parts from Zoom in your congregation, turn off `app:zoomDisplaySetupHelp`: the buttons then only appear on days when you've chosen parts. To choose the parts for any day, choose `app:extra-media`, then `app:zoom-parts`.

If a speaker turns out to be on Zoom at the last minute and Zoom's window isn't on the TV yet, choose `app:extra-media`, then `app:zoom-display-setup-run-again`.

This works best with two Zoom windows. In Zoom's settings, set **Meeting window view** to **Dual window**.

## Raised hands {#raised-hands}

With the Zoom Meeting Manager, M³ can tell you who raises their hand, let you unmute them with one click, then mute them and lower their hand. Turn on [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert). The names can also show on the [timer and the tablet](/timer) at the platform.

M³ reads the hands in Zoom's participants list, so keep Zoom's window and that list open. The window can stay behind M³. If you minimize Zoom or close the list, M³ leaves them that way and tells you that it can't see raised hands.
