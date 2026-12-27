# 在聚会中使用 {#run-a-meeting}

聚会前、聚会中和聚会后要做的事，按先后顺序说明。

## 聚会前 {#before}

请早一点打开 M³，例如提前半小时，这样如果缺少什么，还有时间处理。 M³ 打开后会显示聚会当天的内容。

1. **检查列表**：每个项目都会显示图片和播放按钮。如果 M³ 提示缺少某些内容，[请按此方法处理](/fix-a-problem#media-missing)。
2. **看看电视**：上面应该显示全年经文。
3. **让音乐继续播放**：背景音乐会在聚会前自动开始，并在聚会即将开始时停止。窗口底部的音乐按钮会显示剩余时间。
4. **完成检查清单**：M³ 会在面板中显示聚会前还要做的事。你可以[更改其中的任务](/settings-guide#before-after-meeting-quick-actions)，以符合你们聚会所的需要。

## 显示媒体 {#show}

点击项目的播放按钮。它会立即显示在电视上。

<AppPicture name="main-window" />

- **视频或诗歌**结束后，会回到全年经文。要提前结束，请点击停止按钮。
- **图片**会一直显示，直到你停止它或显示下一个项目。
- **要放大图片**，请使用缩略图上的按钮，或按住 **Ctrl** 并滚动鼠标滚轮。然后拖动缩略图来移动图片。

要用键盘切换项目、播放、暂停和停止，请开启[`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts)，然后选择按键。即使前面是其他程序的窗口，这些按键也有效。

## 隐藏媒体窗口 {#hide}

要在电视上显示 M³ 后面的内容，例如 Zoom 的窗口，请点击窗口底部的屏幕图标按钮，然后点击`app:hide-media-display`。用同一个按钮可以重新显示全年经文。

如果有人通过 Zoom 担任节目，[M³ 还能做更多](/zoom-obs#remote-part)。

## 展示网站 {#website}

1. 点击左侧的`app:titles.presentWebsite`。
2. 点击`app:open-website`。网站会在单独的窗口中打开，只有你能看到。
3. 前往你需要的页面。
4. 点击`app:start-mirroring`。现在，电视上会显示这个窗口，以及一个容易看清的大指针。
5. 完成后，点击`app:stop-mirroring`。

只能展示耶和华见证人官方网站。

## 聚会后 {#after}

结束祷告后，用 M³ 显示的按钮或窗口底部的音乐按钮重新播放音乐。第二份检查清单会帮助你在离开聚会所之前把一切安排妥当。

## 录制聚会 {#record}

M³ 本身不能录制，但可以控制录制程序开始和停止：

- **OBS Studio**：开启[`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls)。
- **其他程序**：开启[`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration)，然后输入开始和停止录制的快捷键。
