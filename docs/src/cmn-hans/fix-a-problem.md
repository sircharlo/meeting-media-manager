# 解决问题 {#fix-a-problem}

请在下面找到你看到的情况。如果正在聚会，请从每种情况的第一个步骤开始：这是最快的方法。

## 缺少某些媒体 {#media-missing}

1. 点击窗口底部的云图标按钮，然后点击`app:refresh-all-meeting-media`。
2. 如果你有这个文件，请把它拖到列表中，或在项目的菜单中选择`app:locate-missing-media`。
3. 检查计算机的互联网连接。
4. 在设置中，检查[`app:lang`](/settings-guide#meeting-language)和聚会日期。如果经常没有你的语言的媒体，请选择[`app:langFallback`](/settings-guide#fallback-language)。

以后几周的媒体可能还没有发布。 M³ 每次打开时都会重新查找。

**如果列表中没有某个应有的项目**，它可能被隐藏了：请依次选择`app:extra-media`和`app:show-hidden-media`。分区监督探访期间，有些项目会被特意省去。公众演讲的媒体[需要你自己添加](/add-media#public-talk)。

## 电视上什么都没有，或显示错误的内容 {#tv}

1. 点击窗口底部的屏幕图标按钮。如果看到`app:show-media-display`，请点击它。
2. **媒体显示在错误的屏幕上**：在同一个地方选择另一个屏幕。
3. **无法选择屏幕**：计算机只检测到一个屏幕。 Check the cable and that the TV is on, then set the computer to **extend** its desktop. On Windows, press **Windows+P**.
4. **The TV shows the computer's desktop**: the media display is hidden, or in a window. Choose `app:full-screen`.
5. **The TV is black or flickers**: choose another mode under [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration), then restart M³.
6. **It's black only when you present the website, on a Mac**: [give M³ its permission again](/set-up#mac).

## No sound in the hall {#hall-sound}

1. Check the volume of the computer and of the sound desk.
2. In the computer's sound settings, choose the output that goes to the sound desk. Connecting a TV often changes it.
3. Restart M³ after changing the output.

## Those on Zoom can't see the media {#zoom-picture}

- **With the Zoom Meeting Manager**: click its button at the bottom of the window, then `app:zoom-check-test-again`. M³ says what's wrong.
- **With the sharing shortcut**: stop the sharing in Zoom, stop the media in M³, then play it again. The shortcut must be the same in both, and **Global shortcut** must be on in Zoom.
- **With OBS Studio**: check that Zoom's camera is **OBS Virtual Camera**, and that it's started in OBS Studio.

## Those on Zoom can't hear the media {#zoom-sound}

1. If Zoom shares the media, stop sharing, start it again and turn on **Share sound**.
2. If OBS Studio shows the media, the sound has to come from Zoom's microphone. [Here's why, and what to do](/zoom-obs#sound).
3. If they hear it badly or in bits, choose **Original sound for musicians** in Zoom's settings, under **Audio**.

## M³ can't connect to OBS Studio {#obs}

1. Open OBS Studio. If M³ doesn't connect within a few seconds, click the OBS Studio button at the bottom of M³'s window: it tries again.
2. In OBS Studio, open **Tools**, then **WebSocket Server Settings**. The server must be on.
3. Compare its port and password with those [in M³'s settings](/settings-guide#settings-guide-obs-integration).
4. If scenes don't change, choose them again in M³'s settings. They may have been renamed or deleted.

## A video or a sound file won't play {#wont-play}

Some files from phones are in a format that not every computer can play. Choose `app:convert-media-to-play` in the item's menu.

If the file is in a cloud folder, it may not be on the computer yet. In OneDrive, Dropbox, iCloud Drive or Google Drive, make it available offline.

## M³ won't open after an update {#update}

The update probably stopped halfway, for example because the computer was turned off. Your settings are still there.

1. [Download M³](/download) again.
2. 运行安装程序。 It repairs M³ and keeps your settings.

**Don't uninstall M³ first**: that deletes its settings.

If the computer can't go online, the installer is usually still on it. On Windows, press **Windows+R**, enter `%LOCALAPPDATA%\meeting-media-manager-updater\pending`, then run the installer in the folder that opens.

## An antivirus blocks M³ {#antivirus}

An antivirus sometimes removes the files M³ needs to control Zoom, or stops its update. Allow M³ in the antivirus, then install it again over the version you have.

## M³ is slow {#slow}

1. Close the programs you don't need, above all the browser.
2. Let the downloads finish before the meeting: open M³ earlier.
3. Choose a lower [`app:maxRes`](/settings-guide#maximum-resolution).
4. Check that the disk isn't full. In the settings, `app:remove-unused-cache` makes some room.
5. Turn off [`app:enableMediaPreview`](/settings-guide#enable-media-preview).

## You forgot the PIN of the settings {#pin}

Only someone who's allowed to change M³'s settings should do this.

1. Enter a wrong PIN three times, then choose `app:settings-pin-forgot`. M³ shows a folder of this computer. Leave that window open.
2. Go to that folder and open the file `M3 settings PIN reset code.txt`.
3. Type its code in M³.

M³ removes the PIN and deletes the file. You can set a new PIN under `app:advanced`.

## Something else {#report}

1. Click the M³ logo at the top left, then `app:debug-package`. It tells the developers what M³ was doing, without anything that identifies you or your congregation. You can look at it before you send it. M³ then gives you a short code.
2. Click `app:debug-package-report-on-github`. Describe what happened and what you expected.

You can also [read what others have asked](https://github.com/sircharlo/meeting-media-manager/discussions).
