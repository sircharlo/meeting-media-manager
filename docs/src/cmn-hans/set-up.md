# 在王国聚会所设置 M³ {#set-up}

大约需要十分钟。请先准备好会众的名称，并连接好电视或投影仪。

## 安装 M³ {#install}

在用来显示媒体的计算机上[下载 M³](/download)，然后打开它。如果有几个人用各自的账户使用这台计算机，请为所有用户安装 M³。

## 回答 M³ 的问题 {#first-questions}

第一次打开时，M³ 会问几个问题。所有答案以后都可以在[设置](/settings-guide)中更改。

1. **M³ 的语言**：按钮和菜单使用的语言。它可以和媒体的语言不同。
2. **配置类型**：如果是会众使用，请选择`app:regular`。 `app:other`适用于大会或学校，所有媒体都由你自己添加。
3. **你的会众**：点击`app:congregation-lookup`，然后输入会众的名称和城市。 M³ 会自动填写会众的语言以及聚会的日期和时间。如果找不到，请自己输入。
4. **媒体语言**：视频、诗歌和图片的语言。
5. **聚会日期和时间**：请检查是否正确，因为 M³ 会根据它们准备媒体、音乐和倒计时。
6. **诗歌视频**：提前全部下载，每周的媒体就能更快准备好。这需要多占用几 GB 的磁盘空间。
7. **共享文件夹**：如果你的会众把聚会用的文件保存在 Dropbox、OneDrive、iCloud Drive 或 Google Drive 中，请选择“是”。[了解它的运作方式](/add-media#shared-folder)。
8. **Zoom 和 OBS Studio**：聚会所使用哪一个，就对哪一个选择“是”，也可以以后再设置。[你需要哪一个？](/zoom-obs)

然后，M³ 会下载接下来几次聚会的媒体。

## 在电视上显示媒体 {#tv}

1. 在计算机的显示设置中，把电视或投影仪设为**扩展**桌面，而不是复制桌面。
2. 在 M³ 中，点击窗口底部的屏幕图标按钮。
3. 在`app:window-type`下选择`app:full-screen`。如果有两个以上的屏幕，还要选择用来显示媒体的屏幕。

<AppPicture name="media-display" />

现在，电视上会显示全年经文。在两个项目之间，大家看到的就是这个画面。

如果没有这个按钮，请开启[`app:enableMediaDisplayButton`](/settings-guide#media-display-button)。

## 添加 M³ 无法知道的日期 {#dates}

在设置的`app:congregationMeetings`下：

- [`app:coWeek`](/settings-guide#circuit-overseer-week)：在那一周，M³ 会把周中聚会移到星期二，并省去会众研经班和结束诗歌。
- [`app:memorialDate`](/settings-guide#memorial-date)：M³ 会准备好纪念聚会期间要显示的图片。
- [`app:meetingScheduleChangeDate`](/settings-guide#meeting-schedule-changes)：从这一天起，使用新的聚会日期或时间。如果只更改一周，还要开启`app:meetingScheduleChangeOnce`。

## 在聚会前试一试 {#try-it}

1. 打开下一次聚会的日期。媒体应该都在那里，而且没有警告。
2. 播放一个视频，检查电视上的画面和聚会所里的声音。
3. 显示一张图片，然后停止显示。全年经文应该会重新出现。
4. 如果使用 Zoom，请让在家里的人确认能看到视频，也能听到声音。

## 有多个会众或多台计算机 {#more}

- **多个会众或小组**：点击左下角的`app:titles.profileSelection`。每个会众或小组都有自己的配置，聚会和设置也各自独立。
- **另一台计算机**：在设置的`app:advanced`下，选择`app:export-profile-settings`。在另一台计算机上，回答第一个问题时选择`app:import-profile-settings`。
- **不应被更改的设置**：在`app:advanced`下，使用[`app:settings-pin-title`](/settings-guide#settings-pin)。

## 在 Mac 上 {#mac}

要展示网站，M³ 需要录制屏幕的权限。如果展示网站时电视一直是黑的，即使更新前一切正常，也请这样做：

1. 打开 Mac 的**系统设置**，然后依次选择**隐私与安全性**和**屏幕录制**。
2. 用减号按钮把 M³ 从列表中移除，再用加号按钮重新添加。
3. 重新打开 M³。
