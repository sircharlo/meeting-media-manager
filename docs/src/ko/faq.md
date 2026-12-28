# Frequently asked questions {#frequently-asked-questions}

To learn how to do something, see the menu. If something isn't working, see [Fix a problem](/fix-a-problem).

## What is M³? {#what-is-this-app}

Meeting Media Manager, or M³, is a free app for Windows, macOS and Linux. It downloads the songs, pictures and videos of the congregation meetings of Jehovah's Witnesses, and shows them at the Kingdom Hall and on Zoom.

It's made by volunteers, in their spare time. Until May 2022, it was called JW Meeting Media Fetcher (JWMMF).

## Where does the media come from? {#external-dependencies}

Directly from the official website of Jehovah's Witnesses, as in JW Library. No one else chooses or changes it.

[Anyone can read M³'s code](https://github.com/sircharlo/meeting-media-manager) to verify this.

## Does M³ respect the website's Terms of Use? {#terms-of-use}

네. The [Terms of Use](https://www.jw.org/finder?docid=1011511&prefer=content) of the official website of Jehovah's Witnesses allow this kind of app. Here's the part that applies (emphasis added):

> 사용자는 다음의 행위를 해서는 안 됩니다.
>
> 본 웹사이트에서 데이터, HTML, 이미지, 텍스트를 수집, 복사, 다운로드, 추출, 산출, 스크래핑하기 위한 소프트웨어 응용 프로그램, 도구, 기법을 배포 목적으로 만드는 행위. (본 웹사이트의 일반 자료에서 EPUB, PDF, MP3, MP4 파일과 같은 전자 파일을 다운로드할 목적으로 고안된 비상업적 무료 응용 프로그램을 배포해서는 안 된다는 뜻은 **아님**)

## 내가 사용하는 언어로도 M³가 작동하나요? {#language-support}

M³ downloads media in every language of the official website, sign languages included. If something isn't available in yours, it can use [a second language](/settings-guide#fallback-language).

Its own buttons and menus are translated into many languages, by volunteers. You can use M³ in one language and show media in another.

## What does M³ know about me or my congregation? {#security-privacy}

설정과 미디어는 사용자의 컴퓨터에 그대로 남아 있습니다. M³ has no accounts and no ads. When something goes wrong, it sends its developers a report, and leaves out what could identify you or your congregation. The [privacy policy](/privacy) says exactly what.

## How much disk space does it use? {#disk-space}

Usually between 2 and 10 GB. It depends on the [resolution of the videos](/settings-guide#maximum-resolution), and on whether you download all the songbook videos in advance.

M³ deletes what it no longer needs by itself, unless you turn off [`app:enableCacheAutoClear`](/settings-guide#enable-cache-auto-clear).

## Does M³ update itself? {#update-frequency}

Yes, it looks for a new version each time it's opened. [More about updates](/download#update).

## Can I make a donation? {#can-i-make-a-donation-to-the-project}

Thank you, but no: donations aren't accepted, and never will be. "여러분은 거저 받았으니 거저 주십시오." (Matthew 10:8)

## Can I suggest an idea? {#how-can-i-request-a-new-feature-or-enhancement}

Please do. If you know what you'd like, [request a feature](https://github.com/sircharlo/meeting-media-manager/issues/new?template=feature_request.yml). If you'd rather talk it over first, [start a discussion](https://github.com/sircharlo/meeting-media-manager/discussions/new?category=ideas).

## How can I help? {#support-community}

- **With translations**: join [the project on Crowdin](https://crowdin.com/project/meeting-media-manager) and choose your language.
- **With code**: read the [guide for contributors](https://github.com/sircharlo/meeting-media-manager/blob/master/CONTRIBUTING.md).
