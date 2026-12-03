# 用户指南 {#user-guide}

这份综合用户指南将帮助你从基础设置到高级媒体显示，全面掌握 M³ 的各项功能。

## 入门 {#getting-started}

### 下载与安装 {#download-and-install}

从 [下载页面](download)获取最新版本。它会为你的设备推荐最合适的版本，并显示最新版本号。

### 首次启动 {#first-launch}

第一次启动 M³ 时，会进入初始设置向导，帮助你完成重要配置：

1. **选择界面语言** —— 设置 M³ 菜单和按钮所使用的语言
2. **选择配置类型** —— 一般会众请选择“常规”，特别活动可选择“其他”
3. **配置会众信息** —— 输入会众信息，或使用会众搜索功能
4. **设置聚会时间安排** —— 设置周中聚会和周末聚会的日期与时间
5. **可选功能** —— 设置 OBS Studio 集成、背景音乐以及其他高级功能

:::tip 小贴士

请按需耐心完成设置；您也可以随时在“设置”菜单中再次修改。

:::

### 主界面概览 {#main-interface}

M³ 主界面包含以下主要区域：

- **侧边导航** —— 前往不同页面和设置
- **日历视图** —— 按日期浏览媒体
- **媒体列表** —— 查看和管理所选日期的媒体
- **工具栏** —— 快速使用常用功能
- **状态栏** —— 显示下载进度、背景音乐状态、OBS Studio 连接状态等

## 媒体管理 {#user-guide-media-management}

### 认识日历视图 {#calendar-view}

点击窗口顶部的日期即可打开日历。日历会列出 M³ 准备媒体的每一周，从本周开始：

- **周** —— 每一行是从星期一到星期日的一周，标有名称（“本周”、“下周”、“2 周后”等）和日期
- **聚会日** —— 聚会日会按状态显示不同的颜色：媒体已就绪时为绿色，尚未就绪时为橙色，无法获取时为红色。包含你手动添加的媒体的日期显示为紫色。日历下方的图例说明了各种颜色的含义
- **特别周** —— 在分区监督探访期间和纪念聚会那一周，该周的聚会日会显示为该周的颜色，并在日期下方标出该周的名称。窗口顶部日期旁边的标签会说明所选日期有什么不同
- **键盘** —— 使用方向键在日期之间移动，按 Enter 键选择日期

### 整理媒体 {#organizing-media}

M³ 会按聚会类型和节目部分自动整理媒体：

- **聚会部分** —— 例如公众演讲、上帝话语的宝藏等
- **自定义部分** —— 即使某个日期没有安排聚会，也可以建立自定义部分并添加媒体
- **手动排序** —— 可以拖动媒体项目调整顺序，也可以根据需要重置排序
- **撤销** —— 在设置中开启**撤销媒体列表的更改**后，可以通过 M³ 显示几秒钟的**撤销**按钮或 Ctrl+Z（Mac 上为 Cmd+Z），撤销隐藏、删除或移动媒体的操作
- **循环播放** —— 可以循环播放单个媒体项目，也可以重复播放某个部分中的所有媒体，直到手动停止
- **给操作员的备注** —— 在设置中开启**媒体项目备注**后，可以通过媒体项目的菜单为其添加简短备注，例如讲者说到哪个词时就该显示它。备注显示在项目名称下方，只在 M³ 中显示：听众永远看不到

### 隐藏和缺失的媒体 {#hidden-and-missing-media}

可以把媒体从聚会媒体列表中隐藏，而不会删除自动下载的文件。如果误将媒体隐藏，可以在所选日期使用**显示隐藏的媒体**功能恢复显示；如果已开启**撤销媒体列表的更改**，也可以立即撤销。

如果 M³ 提示缺少媒体，请先确认该媒体是否预计会在临近聚会日期时提供。你也可以通过**添加媒体**菜单手动添加缺少的项目，或将其拖入媒体列表。

## 媒体显示 {#media-presentation}

### 打开媒体播放器 {#opening-media-player}

聚会媒体的播放：

1. 选择日期和要播放的媒体项目
2. 点击播放按钮或使用快捷键
3. 媒体会在“媒体显示”窗口中开始播放
4. 使用控制按钮进行播放、暂停或停止等操作

### 播放器控制 {#media-player-controls}

播放器提供以下控制功能：

- **播放/暂停** —— 开始或暂停播放
- **停止** —— 停止播放

<!-- - **Previous/Next** - Navigate between media items
- **Volume** - Adjust playback volume -->

<!-- - **Fullscreen** - Toggle fullscreen mode -->

- **缩放/平移** - 按住 Ctrl 或 Shift 并滚动鼠标滚轮，或在触控板上双指捏合来缩放，然后拖动来平移（适用于图片；如需沿直线移动，请参阅[缩放与平移](#zoom-pan)）
- **实时预览** —— 启用后，可以在主应用程序中预览观众看到的媒体窗口
- **播放速度** —— 在设置中启用后，可以从媒体项目菜单调整音频和视频的播放速度

### 高级播放功能 {#advanced-presentation}

#### 自定义播放时间 {#custom-timing}

Set custom start and end times for videos and audio files, so only part of them plays on screen. This happens in the Prepare view (see [Prepare Media Before Showing It](#prepare-media)):

1. Click the duration on the top left of the item's thumbnail, or choose **Prepare** in its menu
2. Set the start and end: drag the handles of the green bar, type the times, or go to the right frame and click **Start here** or **End here**
3. Close the view. Changes apply as you make them: **Undo changes** puts back what the item had when the view opened, and **Reset** plays the whole file again

The duration on the thumbnail then shows the start and end times.

#### 缩放与平移 {#zoom-pan}

For images:

- **放大/缩小** - 按住 Ctrl 或 Shift 并滚动鼠标滚轮、在触控板上双指捏合，或使用缩略图上的缩放控件
- **平移** - 放大后，单击并拖动缩略图来移动图片（拖动该行的其他部分可调整项目顺序）
- **沿直线移动** - 如需让放大后的图片精确地左右或上下移动，请在“界面和快捷键”下开启以下一项或两项设置：
  - [**按住 Shift 可沿直线移动放大后的图片**](/settings-guide#enable-image-pan-axis-lock)：拖动缩略图时按住 Shift，图片就只会沿你主要拖动的方向移动
  - [**在放大后的图片上显示箭头**](/settings-guide#show-image-pan-buttons)：将鼠标指针移到缩略图上时，右上角会显示箭头。点击箭头可朝该方向稍微移动，按住箭头可持续移动
- **重置** —— 一键恢复原始缩放比例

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

#### 键盘快捷键 {#user-guide-keyboard-shortcuts}

可以配置自定义快捷键，以便快速操作。请注意，默认设置没有键盘快捷键。

**内置媒体列表控制**（主窗口处于焦点状态且显示媒体列表时）：

- **Tab/Shift+Tab** —— 在媒体项目之间移动焦点
- **上下方向键** —— 在媒体项目之间移动焦点
- **空格键** —— 播放/暂停
- **Esc** —— 停止播放

**可自定义快捷键**（在设置中启用后生效）：

- **媒体窗口** —— 显示或隐藏媒体窗口
- **上一项/下一项** —— 在媒体项目之间切换
- **暂停/继续** —— 控制播放
- **停止播放** —— 停止播放
- **背景音乐** —— 开始或停止播放背景音乐

**注（\*）**：全局快捷键即使在应用程序没有获得焦点时也可以使用。

## 显示工具 {#display-tools}

### 媒体显示窗口 {#media-display-window}

媒体显示窗口是观众看到的窗口。根据设备配置，可以放在外部显示器上，也可以使用窗口模式。

使用显示弹出菜单可以：

- 显示或隐藏媒体窗口
- 选择显示器或窗口类型
- 临时使用自定义背景代替全年经文
- 使用可用的摄像头画面作为背景。这主要用于手语会众。

请注意，自定义背景只是临时设置，退出 M³ 后不会保留。

### 聚会计时器 {#user-guide-meeting-timer}

启用聚会计时器后，M³ 可以显示一个单独的计时器窗口，为聚会节目参与者计时。计时器可以正计时或倒计时，也可以显示当前时间、聚会开始前的倒计时，并根据设置显示超时情况，或者显示聚会整体是提前还是超时。

计时器目前属于测试功能，只有得到当地批准后才应使用。

#### 聚会节目 {#user-guide-timer-parts}

操作图标上的计时器弹出窗口会列出所选日期聚会的各个节目。对于周中聚会，可以选择“用心准备传道工作”和“基督徒的生活”各有几个节目；该部分的分钟数会平均分配，然后可以用 **+** 和 **−** 按钮或点击节目来自由调整每个节目的时间。任何节目都可以设置为任意分钟数，包括设为 0 来跳过该节目。如果某部分各节目的时间加起来与分配给该部分的时间不符，会显示警告图标提醒，但不会自动更改任何内容。

如果在开始周中聚会的某个节目时还没有选择节目数量，M³ 会先询问，每次聚会只问一次。即使在 M³ 询问期间，节目的时间也从开始的那一刻算起。

开启 [**单独计时建议**](/settings-guide#timer-separate-counsel) 后，经文朗读和“用心准备传道工作”每个节目之后的一分钟建议会列在该节目下面并单独计时，让主席知道还剩多少时间。

**自定义节目**可以添加到任何一天，用于中央长老团的最新消息、特别节目或其他不在常规安排中的内容。在没有聚会的日子，计时器会为每个自定义媒体部分各创建一个自定义节目。

节目数量、修改过的时长、自定义节目和记录的计时都会按日期分别保存，因此重新启动 M³ 后依然保留，也不会把一个聚会的计时混入另一个聚会。可以使用 **重置这一天的所有计时** 一次性清除某一天记录的计时，也可以随时导出 PDF 计时报告。

#### 举手提示 {#user-guide-timer-hand-alert}

计时器弹出窗口中的 **举手提示** 按钮会在计时器显示上显示一只大手，以引起主席的注意，例如有人在 Zoom 上举手时。使用 [Zoom 会议管理器的举手助手](/settings-guide#zoom-meeting-manager-hand-alert) 后，每当有人在 Zoom 中举手，M³ 都会自动显示提示和对方的名字，并让您一键为对方取消静音，之后再一键将其静音并放下举手。

#### 在平板电脑上显示计时器 {#user-guide-timer-remote}

可选的[远程显示](/settings-guide#remote-view)会在讲台上的平板电脑或手机上显示计时器、聚会倒计时、Zoom 中举手的参与者，以及（测试版）媒体窗口显示的图片和视频，让讲者私下看到剩余时间，而所有控制仍保留在 M³ 中。设备只需配对一次：扫描 M³ 显示的二维码，或输入显示的代码。操作图标上的远程显示按钮会打开它的弹出窗口；在有已配对的设备连接之前，M³ 会在聚会前自动打开这个窗口。它的聚焦布局会用进度环显示时间，并在旁边列出已举手的 Zoom 参与者姓名。页面打开期间还会保持平板电脑屏幕常亮，以免在节目进行中锁定。

#### 快速访问 {#user-guide-timer-quick-access}

将鼠标悬停在操作图标上的计时器按钮上，会显示正在计时的节目，以及“开始”“暂停”“停止”和“下一个节目”按钮。还可以通过一项设置，在主窗口右侧固定一个计时器面板，始终显示完整的节目列表和计时器控制按钮。请参阅[设置指南](/settings-guide#timer-quick-access)。

## 背景音乐 {#user-guide-background-music}

### 设置背景音乐 {#background-music-setup}

背景音乐可以在聚会前自动播放，并在适当的时候停止：

1. **启用背景音乐** —— 在设置中开启背景音乐功能
2. **自动开始** —— 在适当情况下，M³ 启动后自动开始播放
3. **聚会前停止** —— 在聚会开始前自动停止
4. **手动控制** —— 使用状态栏中的音乐按钮随时开始或停止
5. **重新播放** —— 聚会结束后可以快速重新开始播放

## Zoom 集成 {#user-guide-zoom-integration}

M³ 可以与 Zoom 集成，以便自动触发屏幕共享：

1. **启用集成** —— 在设置中开启 Zoom 集成
2. **配置快捷键** —— 设置 Zoom 中配置的屏幕共享键盘快捷键。请确保已在 Zoom 中勾选“全局”复选框。
3. **自动控制** —— 当 M³ 开始或停止播放媒体时，会自动触发 Zoom 开始或停止屏幕共享
4. **手动控制** —— 如有需要，仍可以在 Zoom 中手动控制屏幕共享

## OBS Studio 集成 {#user-guide-obs-integration}

### 设置 OBS 集成 {#user-guide-obs-setup}

在混合聚会中将 M³ 与 OBS Studio 配合使用：

1. **安装 OBS Studio** —— 下载并安装 OBS Studio
2. **启用 WebSocket** —— 确保 OBS Studio 的 WebSocket 功能已经启用
3. **配置 M³** —— 在 M³ 中输入 OBS Studio 的端口和密码
4. **设置场景** —— 准备摄像头、媒体和图片等场景
5. **测试** —— 测试媒体播放和场景切换是否正常

### OBS 场景管理 {#obs-scene-management}

播放媒体期间，M³ 可以自动切换场景：

- **摄像机场景** —— 显示讲台或摄像头画面
- **媒体场景** —— 显示正在播放的媒体
- **图片场景** —— 显示图片（启用相应设置后可以延后共享）
- **自动切换** —— 根据媒体类型和设置自动切换
- **录制控制** —— 启用后，可以从 M³ 的 OBS 窗口开始或停止 OBS Studio 录制

### 高级功能 {#advanced-obs}

#### 不要自动共享图片 {#user-guide-postpone-images}

启用此选项以延迟共享图像到 OBS 直到手动触发：

1. 在 OBS 设置中启用“不要自动共享图片”
2. 只有当您在正在显示的图片上点击 **向 Zoom 参与者显示图片** 按钮时，图片才会被共享。这样可以先向现场观众显示图片。

#### 场景切换行为 {#user-guide-scene-switching}

配置 M³ 如何处理场景切换：

- **媒体播放后切换** —— 自动返回之前的场景
- **记住之前的场景** —— 恢复媒体播放前使用的场景

### 混合聚会音频配置 {#audio-configuration}

当 OBS Studio 用于混合聚会（现场 + Zoom）时，需要正确配置音频，才能让 Zoom 参与者听到媒体声音。

#### Zoom 音频设置 {#zoom-audio-settings}

**每次聚会前，都必须在 Zoom 中启用原始音频：**

1. **打开 Zoom**，然后进入设置
2. 进入 **音频** → **高级**
3. 勾选 **“在会议内显示‘启用原始音频’选项”**
4. 勾选 **“禁用回声消除”**（第一项）
5. 勾选 **“禁用噪声抑制”**（第二项）
6. **取消勾选“禁用高保真音乐模式”**（第三项）
7. **每次聚会开始前**，在会议控制条中点击“Original Audio/原始音频”按钮

**替代方案：共享计算机声音**
如果原始音频在你的设备配置中效果不佳：

1. **播放媒体前**，在 Zoom 的共享界面切换到 **“高级”** 选项卡
2. **勾选“共享计算机声音”**
3. **注意**：每次新开 Zoom 会话都要重新开启

**最佳替代方案**：可以考虑使用 M³ 的 Zoom 集成来代替 OBS Studio。它使用 Zoom 原生的屏幕共享功能，处理音频更加顺畅，也不需要复杂的音频配置。

#### 为什么需要这些设置 {#why-audio-config}

M³ 会在计算机上播放带声音的媒体，但这些声音**不会自动**通过视频流传送到 OBS Studio。这是与任何其他媒体播放器相同的行为。

**音频问题与 M³ 无关** —— 这是 OBS Studio 视频流与 Zoom 配合使用时的一个限制。视频流就像一个没有声音的虚拟摄像头，与网络摄像头一样，因此你必须专门配置 Zoom 来捕获计算机的音频。这意味着你的计算机需要有两块声卡；如果没有，你可能无法顺利使用 OBS Studio 集成。

**更简单的方案**：也可以考虑使用 M³ 的 Zoom 集成。它使用 Zoom 原生的屏幕共享功能，因此音频处理通常更加直接。

#### 音频疑难解答 {#audio-troubleshooting}

**常见问题：**

- **Zoom 中没有声音**：检查是否已启用并正确配置原始音频
- **音质不理想**：确认原始音频的三个复选框设置正确
- **重新启动 Zoom 后没有声音**：每次新的 Zoom 会话都必须重新启用原始音频设置

**建议做法：**

- 聚会前测试完整的音频路径和共享设置
- 准备一份音频设置检查清单，方便人员交接
- 把“共享电脑声音”当作备选方案
- **考虑使用 Zoom 集成代替 OBS Studio**，以便更简单地处理音频
- 确保负责音视频操作的人员熟悉这些设置

## 媒体导入和管理 {#media-import}

### 导入自定义媒体 {#importing-custom-media}

向 M³ 添加自己的媒体文件：

1. **添加媒体** —— 使用添加媒体功能加入视频、图片或音频
2. **拖放导入** —— 直接将文件拖入 M³
3. **共享文件夹** - 从由 Dropbox、OneDrive、iCloud Drive 或 Google Drive 同步的文件夹中自动添加媒体
4. **JWPUB/播放列表** —— 导入出版物和 JW Library 播放列表
5. **公众演讲媒体（S-34 / S-34mp）** —— 通过 S-34 或 S-34mp JWPUB 文件导入
6. **官方网站视频** —— 搜索视频，并将其添加到所选日期
7. **研读本圣经和手语圣经媒体** —— 为所选经文添加图片、视频、地图、历史资料或手语圣经视频

### 管理已导入媒体 {#managing-imported-media}

- **按日期整理** —— 将媒体分配到特定日期
- **自定义部分** —— 建立自定义部分，以便进一步分类
- **编辑属性** —— 修改标题和播放时间等设置
- **移除媒体** —— 删除不再需要的项目

### 圣经录音导入 {#audio-bible-import}

添加圣经经文录音：

1. 点击“圣经录音”按钮
2. 选择圣经书卷和章
3. 选择特定经文或经文范围
4. 下载录音
5. 开始使用

### 配置设置导入和导出 {#profile-settings-import-export}

可以从“设置”中将每个配置的设置导出为 JSON 文件。导入配置设置文件会替换当前配置的设置，适合把现有设置转移到另一台计算机，或恢复之前保存的配置。

## 共享文件夹和导出 {#user-guide-folder-monitoring}

### 设置共享文件夹 {#folder-monitoring-setup}

从由云存储应用（例如 Dropbox、OneDrive、iCloud Drive 或 Google Drive）同步的文件夹中添加媒体：

1. **启用** - 在设置向导询问云存储应用时回答“是”，或前往 **设置** > **集成** > **共享文件夹** 并启用 **从共享文件夹添加媒体**
2. **选择文件夹** - 在云存储应用中选择一个文件夹，最好是专门用于此用途的新文件夹
3. **带日期的文件夹** - M³ 会在其中为每个即将举行的聚会创建一个文件夹，并以聚会日期按“年-月-日”的格式命名（例如 `2026-03-25`）
4. **添加文件** - 将照片、视频、音频文件或 JW Library 播放列表放入聚会的文件夹，它们就会自动添加到该聚会的媒体列表中。如需添加其他日期的文件，请创建一个按相同方式命名的文件夹
5. **过往文件夹** - 一周结束后，M³ 会删除该周的文件夹及其中的文件，所有使用该共享文件夹的人都会受到影响。如需保留这些文件，请关闭 **删除过往聚会的文件夹**

### 媒体导出 {#user-guide-media-export}

自动将媒体导出到整理好的文件夹：

1. **启用自动导出** —— 在设置中开启
2. **选择导出位置** —— 指定保存路径
3. **自动整理** —— 按日期和部分分类保存
4. **格式选项** —— 可以转换为 MP4，以提高兼容性

## 网站展示 {#website-presentation}

### 展示官方网站 {#presenting-the-website}

在外部显示器上展示官方网站：

1. **打开网站** —— 点击“打开网站”按钮
2. **新窗口** —— 官方网站会在单独的窗口中打开
3. **导航** —— 使用前进和后退功能浏览网页

### 网站控制 {#website-controls}

- **打开网站** —— 打开单独的网站窗口
- **开始镜像** —— 将网站窗口显示在媒体窗口中，让观众看到
- **停止镜像** —— 停止显示网站，并返回全年经文或媒体窗口背景
- **导航** —— 标准的浏览器导航控制
- **刷新** —— 重新加载当前页面
- **关闭** —— 关闭网站窗口
- **自动返回** —— 可以设置在停止网站镜像后自动返回媒体列表

## 聚会录制 {#meeting-recordings}

M³ 可以帮助控制聚会录制，但本身没有内置录制功能。

- **OBS Studio 录制** —— 如果启用了 OBS 录制控制，可以从 M³ 的 OBS 窗口开始或停止 OBS Studio 录制
- **外部录制应用程序** —— 为其他录制应用程序设置快捷键，然后通过 M³ 的“聚会录制”窗口发送这些快捷键
- **录制文件夹** —— 设置录制文件夹后，M³ 会显示一个快捷按钮，用于打开保存录制文件的位置

## 高级功能 {#user-guide-advanced-features}

### 多个会众 {#user-guide-multiple-congregations}

管理多个会众或小组：

1. **创建配置** —— 为不同会众或小组建立独立配置
2. **切换配置** —— 使用会众配置选择功能在不同配置之间切换
3. **独立设置** —— 每个配置都有独立的设置和媒体
4. **共享资源** —— 在可以的情况下共用媒体文件，以节省磁盘空间

### 键盘快捷键 {#keyboard-shortcuts-guide}

设置快捷键以提高操作效率：

1. **启用快捷键** —— 在设置中开启键盘快捷键功能
2. **设置快捷键** —— 为常用操作设置合适的按键组合
3. **反复练习** —— 熟悉操作流程，减少聚会期间的操作失误
4. **个性化设置** —— 根据实际操作需要进行调整

## 疑难解答 {#troubleshooting-guide}

### 常见问题 {#common-issues}

#### 无法下载媒体 {#user-guide-media-not-downloading}

- 检查聚会时间安排是否正确
- 确认网络连接正常
- 确认所选语言有相应媒体

#### OBS Studio 集成无法使用 {#user-guide-obs-not-working}

- 检查 WebSocket 功能是否已经正确配置
- 检查端口和密码设置
- 确保 OBS Studio 正在运行

#### Zoom/OBS Studio 音频问题 {#audio-issues}

- **Zoom 中没有声音**：在 Zoom 设置中启用原始音频，并在每次聚会前开启
- **音质不理想**：检查原始音频的三个复选框（勾选前两个，不勾选第三个）
- **重新启动后没有声音**：每次新的 Zoom 会话都必须重新启用原始音频
- **替代方案**：在 Zoom 屏幕共享中使用“共享计算机声音”选项

#### 性能问题 {#user-guide-performance-issues}

- 缓存诗歌视频文件
- 降低最高视频分辨率
- 清理旧缓存文件
- 检查可用磁盘空间
- 如果出现图形异常或崩溃，可以尝试禁用硬件加速，然后重新启动 M³

#### 语言问题 {#user-guide-language-issues}

- 检查媒体语言设置
- 确认该语言在耶和华见证人官方网站有相应内容
- 尝试设置后备语言
- 检查界面语言

#### 忘记设置 PIN 码 {#user-guide-forgotten-settings-pin}

只有获授权更改 M³ 设置的人才应执行此操作。输错三次后，M³ 会在每个要求输入 PIN 码的地方提供 **忘记 PIN 码？** 选项。要移除 PIN 码，请按以下步骤操作：

1. 选择 **忘记 PIN 码？**，并让 M³ 中打开的窗口保持打开。窗口中显示了这台计算机上的一个文件夹。
2. 在计算机的文件管理器中前往该文件夹。
3. 打开名为 `M3 settings PIN reset code.txt` 的文本文件，这是 M³ 刚刚在那里创建的。
4. 在 M³ 中输入该文件中的六位数代码，然后确认。

随后 M³ 会移除 PIN 码并删除该文件。要再次保护设置，请在 **设置** > **高级** 中设置新的 PIN 码。

### 获取帮助 {#getting-help}

如果遇到问题：

1. **查看文档** —— 阅读本指南和其他相关文档
2. **搜索问题** —— 在 GitHub 上查找类似问题
3. **报告问题** —— 创建新的 Issue，并提供详细信息

## 最佳做法 {#best-practices}

### 聚会前 {#before-meetings}

1. **检查下载** —— 确认所有需要的媒体都已经下载完成
2. **测试设备** —— 检查显示和音频是否正常
3. **准备媒体** —— 查看并整理本次聚会所需的媒体，确认没有缺失
4. **配置音频** —— 对于混合聚会，在 Zoom 中启用原始音频或设置“共享计算机声音”

### 聚会期间 {#during-meetings}

1. **专注操作** —— 使用简洁的界面，减少不必要的干扰
2. **熟悉快捷键** —— 练习并熟悉常用快捷键
3. **留意音频** —— 如果负责音视频操作，请注意音量和音质
4. **准备下一项** —— 提前确认下一个要播放的媒体
5. **确认线上音频** —— 确认 Zoom 参与者能够听到媒体声音

### 聚会后 {#after-meetings}

1. **恢复背景音乐** —— 如有需要，重新开始播放
2. **准备下次聚会** —— 检查下一次聚会的媒体
3. **整理收尾** —— 在适当的时候关闭媒体窗口和其他相关窗口

### 日常维护 {#regular-maintenance}

1. **更新 M³** —— 及时安装最新版本
2. **清理缓存** —— 定期清理不再需要的缓存文件
3. **检查设置** —— 根据实际需要调整配置
