# 添加和准备媒体 {#add-media}

M³ 会自动找到常规聚会的媒体。这里说明如何添加其他媒体，并在大家看到之前准备好。

## 添加媒体 {#add}

在窗口顶部选择日期，然后点击`app:extra-media`：

- `app:song`：选自我们的诗歌。
- `app:video`：来自官方网站。
- `app:publication-media`：杂志、册子或书籍中的图片和视频。
- `app:study-bible`：圣经某一章的图片、视频和地图。
- `app:audio-bible`：经文朗读。
- `app:pt-media`：公众演讲的媒体。[见下文](#public-talk)。

你也可以把计算机中的文件拖到列表中：图片、视频、音频文件、PDF 文件、JWPUB 文件和 JW Library 的播放列表。

## 公众演讲 {#public-talk}

M³ 无法知道会发表哪一篇演讲，所以需要你自己添加它的媒体：

1. 问清楚讲者的演讲提纲编号，并准备好会众的 S-34 或 S-34mp 文件。
2. 选择周末聚会的日期，然后依次选择`app:extra-media`和`app:pt-media`。
3. 第一次使用时，请选择这个文件。 M³ 会保留它，供以后的演讲使用。
4. 点击演讲，就会添加它的媒体。

如果讲者带来自己的图片或视频，请把文件拖到列表中。

## 共享文件夹 {#shared-folder}

有了 Dropbox、OneDrive、iCloud Drive 或 Google Drive 中的文件夹，你可以在家里准备媒体，其他人也可以把媒体发给你：

1. 在设置的`app:integrations`下，开启[`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher)，然后选择一个文件夹。最好新建一个专门用于此用途的文件夹。
2. M³ 会在其中为接下来的每次聚会创建一个文件夹，并以聚会日期命名，例如 `2026-03-25 周三`。
3. 无论使用哪台计算机，都可以把文件放入某次聚会的文件夹。这些文件会自动添加到那次聚会。

如果聚会日期有变，M³ 会把该聚会的文件夹连同其中的文件移到新日期。

请把这个文件夹设为始终保留在聚会所的计算机上（“可离线使用”），这样即使没有网络，文件也在那里。

一周结束后，M³ 会删除该周的文件夹，而且**所有共享这些文件夹的人**都会失去它们。要保留它们，请关闭[`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders)。

## 整理列表 {#order}

- **移动项目**：拖动它，或依次选择`app:more-options`和`app:move-to-section`。
- **全部恢复原来的顺序**：点击窗口顶部的`app:reset-sort-order`。
- **隐藏不会用到的项目**：在它的菜单中选择`app:hide-from-list`。要重新显示它，请依次选择`app:extra-media`和`app:show-hidden-media`。
- **移除你添加的项目**：在它的菜单中选择`app:delete-media`。
- **记住什么时候显示**：开启[`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes)后，可以写下只有你能看到的备注，例如讲者在视频开始前说的最后一句话。
- **撤销错误操作**：开启[`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo)后，按 **Ctrl+Z**。

<AppPicture name="item-menu" />

在没有聚会的日子，可以用`app:edit-sections`随意划分列表，例如用于特别节目。

## 只播放视频的一部分 {#trim}

1. 在项目的菜单中选择`app:media-prepare`，或点击缩略图上的时长。
2. 前往应该开始的位置，然后点击`app:media-prepare-start-here`。
3. 前往应该结束的位置，然后点击`app:media-prepare-end-here`。

你在这里做的一切，别人都看不到，也听不到。按箭头键每次移动一帧，同时按住 **Shift** 则每次移动一秒。你也可以输入准确的时间，例如 `1:05.5`。

要重新播放整个视频，请在同一界面中点击`app:reset`。

## 提前放大图片 {#zoom-in}

在图片的菜单中选择`app:media-prepare`。用鼠标滚轮放大，然后拖动图片，让重要的部分显示出来。电视上显示的就会是这个样子。

<AppPicture name="prepare" />

## 把媒体保存到文件夹 {#export}

如果想为每次聚会的媒体保存一份副本，例如存到 U 盘，请开启[`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export)。 M³ 会让其中的内容保持最新，每天一个子文件夹。

M³ 还可以在那里把图片转换成视频，这样当整个聚会都在 Zoom 上举行时，就能[从 Zoom 播放所有内容](/everyone-on-zoom)。
