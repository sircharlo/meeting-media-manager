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
3. **无法选择屏幕**：计算机只检测到一个屏幕。检查连接线，并确认电视已打开，然后把计算机设为**扩展**桌面。在 Windows 上，按 **Windows+P**。
4. **电视显示计算机的桌面**：媒体窗口被隐藏了，或处于窗口模式。选择`app:full-screen`。
5. **电视黑屏或闪烁**：在[`app:graphicsMode`](/settings-guide#disable-hardware-acceleration)下选择另一种模式，然后重新启动 M³。
6. **在 Mac 上，只有展示网站时才黑屏**：[重新授予 M³ 权限](/set-up#mac)。

## 聚会所里没有声音 {#hall-sound}

1. 检查计算机和调音台的音量。
2. 在计算机的声音设置中，选择连接到调音台的输出。连接电视后，输出常常会改变。
3. 更改输出后，请重新启动 M³。

## Zoom 参与者看不到媒体 {#zoom-picture}

- **使用 Zoom 会议管理器**：点击窗口底部的 Zoom 会议管理器按钮，然后点击`app:zoom-check-test-again`。 M³ 会说明哪里有问题。
- **使用共享快捷键**：在 Zoom 中停止共享，在 M³ 中停止媒体，然后重新播放。两边的快捷键必须相同，而且 Zoom 中必须开启**全局快捷键**。在 Mac 上，[macOS 也必须允许 M³ 按下按键](/zoom-obs#zoom-shortcut)。
- **使用 OBS Studio**：检查 Zoom 的摄像头是否为 **OBS Virtual Camera**，以及它是否已在 OBS Studio 中启动。

## Zoom 参与者听不到媒体的声音 {#zoom-sound}

1. 如果由 Zoom 共享媒体，请停止共享，再重新开始，并开启**共享声音**。
2. 如果由 OBS Studio 显示媒体，声音必须通过 Zoom 的麦克风传入。[了解原因和解决方法](/zoom-obs#sound)。
3. 如果他们听到的声音很差或断断续续，请在 Zoom 设置的**音频**下选择 **Original sound for musicians**（适合音乐家的原始声音）。

## M³ 无法连接到 OBS Studio {#obs}

1. 打开 OBS Studio。如果 M³ 几秒钟内没有连接，请点击 M³ 窗口底部的 OBS Studio 按钮：M³ 会再次尝试连接。
2. 在 OBS Studio 中，依次打开**工具**和 **WebSocket 服务器设置**。服务器必须处于开启状态。
3. 检查它的端口和密码是否与 [M³ 设置中的](/settings-guide#settings-guide-obs-integration)一致。
4. 如果场景没有切换，请在 M³ 的设置中重新选择场景。它们可能已被重命名或删除。

## 视频或声音文件无法播放 {#wont-play}

手机中的有些文件，格式不是每台计算机都能播放的。在项目的菜单中选择`app:convert-media-to-play`。

如果文件在云端文件夹中，可能还没有下载到计算机上。在 OneDrive、Dropbox、iCloud Drive 或 Google Drive 中，将它设为可离线使用。

## 更新后 M³ 无法打开 {#update}

更新很可能中途停止了，例如因为计算机关机了。你的设置仍然保留着。

1. 重新[下载 M³](/download)。
2. 运行安装程序。它会修复 M³，并保留你的设置。

**不要先卸载 M³**：卸载会删除它的设置。

如果计算机无法联网，安装程序通常还在计算机上。在 Windows 上，按 **Windows+R**，输入 `%LOCALAPPDATA%\meeting-media-manager-updater\pending`，然后运行打开的文件夹中的安装程序。

## 杀毒软件阻止 M³ {#antivirus}

杀毒软件有时会删除 M³ 用来控制 Zoom 的文件，或阻止 M³ 更新。在杀毒软件中允许 M³，然后在现有版本上重新安装一次。

## M³ 运行缓慢 {#slow}

1. 关闭不需要的程序，尤其是浏览器。
2. 早一点打开 M³，让下载在聚会前完成。
3. 选择较低的[`app:maxRes`](/settings-guide#maximum-resolution)。
4. 检查磁盘是否已满。在设置中，`app:remove-unused-cache`可以腾出一些空间。
5. 关闭[`app:enableMediaPreview`](/settings-guide#enable-media-preview)。

## 忘记了设置的 PIN 码 {#pin}

只有获准更改 M³ 设置的人才应该这样做。

1. 输入三次错误的 PIN 码，然后选择`app:settings-pin-forgot`。 M³ 会显示这台计算机上的一个文件夹。让那个窗口保持打开。
2. 前往该文件夹，打开文件 `M3 settings PIN reset code.txt`。
3. 在 M³ 中输入文件里的代码。

M³ 会移除 PIN 码，并删除该文件。你可以在`app:advanced`下设置新的 PIN 码。

## 其他问题 {#report}

1. 点击左上角的 M³ 标志，然后点击`app:debug-package`。它会告诉开发者 M³ 当时在做什么，但不包含任何可能识别出你或你的会众的信息。发送之前，你可以先查看内容。之后，M³ 会给你一个简短的代码。
2. 点击`app:debug-package-report-on-github`。请描述发生了什么，以及你原本预期的结果。

你也可以[看看其他人问过的问题](https://github.com/sircharlo/meeting-media-manager/discussions)。
