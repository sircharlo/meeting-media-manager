# Zoom 和 OBS Studio {#zoom-obs}

M³ 在电视上显示媒体的同时，也可以让通过 Zoom 参加聚会的人看到。具体方法取决于你们聚会所使用什么。

## 你需要哪一个？ {#which}

- **在 Windows 上只使用 Zoom**：使用 [Zoom 会议管理器](#zoom-manager)。它会共享画面和声音，并处理聚会前后的 Zoom 操作。
- **在 Mac 上只使用 Zoom**：使用 [Zoom 会议管理器](#zoom-manager)来共享媒体并处理聚会前后的 Zoom 操作，或使用[共享快捷键](#zoom-shortcut)。
- **在 Linux 上只使用 Zoom**：使用[共享快捷键](#zoom-shortcut)。
- **由 OBS Studio 把聚会所的画面发送到 Zoom**：[将 M³ 连接到 OBS Studio](#obs)。它会为你切换场景，但不会传送声音。
- **使用 OBS Studio，但视频在 Zoom 上不流畅或没有声音**：两者一起使用。[由 OBS Studio 显示图片，由 Zoom 共享视频](#both)。

## Zoom 会议管理器 {#zoom-manager}

在 Windows 和 macOS 上，M³ 可以为你操作 Zoom 的按钮：打开会议，开启麦克风和摄像头，聚会开始时将所有人静音，聚会后允许他们解除静音，共享媒体，以及在有人举手时通知你。只有在 Windows 上才能排列窗口。 Zoom 第一次在 Mac 上共享声音时，可能会要求输入这台 Mac 的管理员密码，以安装它的音频设备。这是新功能，仍处于测试阶段。

1. 在 Zoom 中，以主持人身份打开会众的会议。
2. 在设置的`app:integrations`下，开启[`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable)。
3. 按照助手的指示操作。它会和你一起测试所有功能，然后询问要让 M³ 做什么。

每次聚会前，M³ 可以检查一切是否仍然正常运作。如果有什么不正常，它会告诉你是什么，并把 Zoom 交给你操作。 M³ 操作 Zoom 的按钮时，请不要碰鼠标：只需要几秒钟。

Zoom 更新或更改语言后，M³ 可能会请你再次按照助手的指示操作。

## 用快捷键共享 {#zoom-shortcut}

在任何系统上，M³ 都可以按下 Zoom 的快捷键来开始和停止共享：

1. 在 Zoom 设置的**键盘快捷键**下，找到用来开始和停止屏幕共享的快捷键。为它开启**全局快捷键**。
2. 在 M³ 设置的`app:integrations`下，开启[`app:zoomEnable`](/settings-guide#enable-zoom)，并输入相同的快捷键。
3. 播放一个视频。第一次使用时，Zoom 会询问要共享什么：请选择显示媒体的屏幕或窗口，并开启**共享声音**。

在 Mac 上，macOS 也必须允许 M³ 在其他程序中按下按键。如果 Zoom 没有任何反应，请打开**系统设置**，然后打开**隐私与安全性**：

- **macOS 27.3 及更高版本**：打开 **System & App Protection Override**，点击“**+**”，添加 Meeting Media Manager，点击 **Choose Apps**，然后选择 Zoom。
- **macOS 27.0 至 27.2**：打开 **Device Control and Data Access**，然后开启 Meeting Media Manager。
- **macOS 26 及更早版本**：打开**辅助功能**，然后开启 Meeting Media Manager。

然后退出 M³，再重新打开。

聚会期间，请让 M³ 来停止共享。如果你自己在 Zoom 中停止共享，M³ 并不知道，下一个项目的效果就会与你预期的相反。

## OBS Studio {#obs}

1. 在 OBS Studio 中，依次打开**工具**和 **WebSocket 服务器设置**。开启服务器，并复制它的端口和密码。不需要安装任何东西：从版本 28 起，它已包含在 OBS Studio 中。
2. 在 OBS Studio 中至少准备两个场景：一个显示讲台，另一个捕获 M³ 的媒体窗口。
3. 在 M³ 设置的`app:integrations`下，开启[`app:obsEnable`](/settings-guide#enable-obs)。输入端口和密码。
4. 选择场景。开始播放时，M³ 会切换到媒体场景，结束后再回到讲台场景。

如果想先在聚会所显示图片，等你决定时才在 Zoom 上显示，请开启[`app:obsPostponeImages`](/settings-guide#obs-advanced-options)。

## 视频的声音 {#sound}

- **由 Zoom 共享媒体时**，只要 Zoom 的共享窗口中已开启**共享声音**，声音也会一起共享。
- **由 OBS Studio 显示媒体时**，Zoom 收到的是没有声音的画面，就像来自普通摄像头一样。声音必须通过 Zoom 的麦克风传入：通常由聚会所的调音台把声音送到那里。

如果 Zoom 参与者听到的音乐效果很差、断断续续，那是因为 Zoom 把音乐当成了噪音。在 Zoom 设置的**音频**下，选择 **Original sound for musicians**（适合音乐家的原始声音）。 Zoom 会记住这个选择。

如果他们听到两遍声音或有回声，请开启[`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media)，或在播放视频时在 Zoom 中将聚会所的麦克风静音。

## 两者一起使用 {#both}

将 M³ 连接到 OBS Studio，并设置好在 Zoom 中共享后，请开启[`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom)。这样，OBS Studio 会显示图片，Zoom 则会共享视频和声音。

## 有人通过 Zoom 担任节目时 {#remote-part}

Zoom 的窗口在电视上，位于媒体窗口后面。隐藏媒体窗口，就能看到它。

1. 聚会前，M³ 会询问是否有人要通过 Zoom 担任节目。回答“是”，然后选择相应的节目。
2. M³ puts Zoom's window full screen on the TV.
3. When the part starts, click `app:zoom-on-tv-show` beside its title in the media list. For the public talk or the Watchtower Study, the button is beside the section's title. The TV shows Zoom, and an orange bar at the bottom of M³'s window says so.
4. When it's over, click `app:show-media-display`, beside the title or in the bar.

If you play a picture or video of the part, the TV shows it, then goes back to Zoom. If you play a song, or media of another part, the part from Zoom is over.

[在浏览器中试一试](/zoom-display-setup-demo)，看看过程是怎样的。

Every part has this button once Zoom is set up in M³, even without media, so you can also use it for a part you didn't choose. To choose the parts for any day, choose `app:extra-media`, then `app:zoom-parts`.

If a speaker turns out to be on Zoom at the last minute and Zoom's window isn't on the TV yet, choose `app:extra-media`, then `app:zoom-display-setup-run-again`.

Zoom 有两个窗口时，效果最好。在 Zoom 的设置中，将 **Meeting window view** 设为 **Dual window**。

## 举手 {#raised-hands}

使用 Zoom 会议管理器时，M³ 可以告诉你谁举了手，让你只需点击一下就能为他们解除静音，之后再将他们静音并放下他们的手。开启[`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert)。名字也可以显示在讲台上的[计时器和平板电脑](/timer)上。
