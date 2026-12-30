# 计时器和平板电脑 {#timer}

M³ 可以为每个节目计时，并显示在讲者能看到的屏幕或讲台上的平板电脑上。计时器仍处于测试阶段：只有得到长老批准后才可使用。

## 开启计时器 {#turn-on}

1. 在设置的`app:meetingTimer`下，开启[`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer)。
2. 点击窗口底部的计时器按钮。那里会列出当天聚会的各个节目。
3. 显示计时器的窗口。选择`app:full-screen`和讲者能看到的屏幕，或选择`app:windowed`，自己安排窗口的位置。

## 为聚会计时 {#time}

- **对于周中聚会**，M³ 会从当周的聚会手册读取各个节目，包括标题和时长。如果无法读取，M³ 会询问每个部分有几个节目，并把时间分配给这些节目。
- **要更改节目的时长**，请使用它的 **+** 和 **−** 按钮。如果一个部分中各个节目的时间加起来不对，会出现警告。
- 节目开始时，**启动它的计时**。只需点击一下，就能进入下一个节目。
- **要一直看到各个节目**，请开启[`app:timerDockedPanel`](/settings-guide#timer-docked-panel)。 They then stay on the right of the window, in place of the timer button. Drag the panel's edge to change its width.
- **对于特别节目**，请选择`app:add-custom-part`。

M³ 会保留每天的计时记录。你可以在同一个地方把它们保存为 PDF 报告。

[计时器的所有设置](/settings-guide#meeting-timer)包括颜色、时钟、聚会倒计时，以及为建议单独计时。

## 引起主席的注意 {#hand}

点击计时器的手形按钮，讲者的屏幕上会显示一只大手。 [Zoom 上有人举手](/zoom-obs#raised-hands)时，M³ 也可以自动显示这只手。

## 使用平板电脑或手机 {#tablet}

讲台上的平板电脑可以显示计时器、聚会倒计时、举手的参与者，以及图片和视频。它不能更改 M³ 中的任何内容。

1. 将平板电脑连接到与计算机相同的网络。
2. 在设置的`app:remoteView`下，开启[`app:remoteViewEnable`](/settings-guide#remote-view-enable)。
3. 点击窗口底部的远程显示按钮，然后点击`app:remote-view-pair-open`。
4. 用平板电脑的摄像头扫描二维码，或在它的浏览器中打开地址并输入代码。

M³ 会记住这台平板电脑：下次只需打开同一个页面。

如果页面打不开，可能是计算机的防火墙阻止了它。 M³ 会在同一个窗口中告诉你，在 Windows 上还可以替你允许访问。
