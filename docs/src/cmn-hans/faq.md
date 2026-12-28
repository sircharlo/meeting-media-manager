# 常见问题 {#frequently-asked-questions}

要了解如何做某件事，请查看菜单。如果有什么不正常，请参阅[解决问题](/fix-a-problem)。

## M³ 是什么？ {#what-is-this-app}

Meeting Media Manager（简称 M³）是一款免费应用程序，适用于 Windows、macOS 和 Linux。它会下载耶和华见证人会众聚会的诗歌、图片和视频，并在王国聚会所和 Zoom 上显示。

它由志愿者利用业余时间制作。在 2022 年 5 月之前，它叫做 JW Meeting Media Fetcher（JWMMF）。

## 媒体来自哪里？ {#external-dependencies}

Directly from the official website of Jehovah's Witnesses, as in JW Library. No one else chooses or changes it.

[Anyone can read M³'s code](https://github.com/sircharlo/meeting-media-manager) to verify this.

## Does M³ respect the website's Terms of Use? {#terms-of-use}

有。 The [Terms of Use](https://www.jw.org/finder?docid=1011511&prefer=content) of the official website of Jehovah's Witnesses allow this kind of app. Here's the part that applies (emphasis added):

> 你不得：
>
> 从本网站收集、翻印、下载、撷取或采集数据、HTML、图像或文字，并制作应用程序、工具或技术，向公众分发（**不限**本网站设计的非营利应用程序，提供大众免费下载电子档，如EPUB、PDF、MP3和MP4）。

## M³ 支持我的语言吗？ {#language-support}

M³ downloads media in every language of the official website, sign languages included. If something isn't available in yours, it can use [a second language](/settings-guide#fallback-language).

Its own buttons and menus are translated into many languages, by volunteers. You can use M³ in one language and show media in another.

## What does M³ know about me or my congregation? {#security-privacy}

你的设置和媒体都保留在你的计算机上。 M³ has no accounts and no ads. When something goes wrong, it sends its developers a report, and leaves out what could identify you or your congregation. The [privacy policy](/privacy) says exactly what.

## How much disk space does it use? {#disk-space}

Usually between 2 and 10 GB. It depends on the [resolution of the videos](/settings-guide#maximum-resolution), and on whether you download all the songbook videos in advance.

M³ deletes what it no longer needs by itself, unless you turn off [`app:enableCacheAutoClear`](/settings-guide#enable-cache-auto-clear).

## Does M³ update itself? {#update-frequency}

Yes, it looks for a new version each time it's opened. [More about updates](/download#update).

## Can I make a donation? {#can-i-make-a-donation-to-the-project}

Thank you, but no: donations aren't accepted, and never will be. “你们免费得来，也要无偿施与。” (Matthew 10:8)

## Can I suggest an idea? {#how-can-i-request-a-new-feature-or-enhancement}

Please do. If you know what you'd like, [request a feature](https://github.com/sircharlo/meeting-media-manager/issues/new?template=feature_request.yml). If you'd rather talk it over first, [start a discussion](https://github.com/sircharlo/meeting-media-manager/discussions/new?category=ideas).

## How can I help? {#support-community}

- **With translations**: join [the project on Crowdin](https://crowdin.com/project/meeting-media-manager) and choose your language.
- **With code**: read the [guide for contributors](https://github.com/sircharlo/meeting-media-manager/blob/master/CONTRIBUTING.md).
