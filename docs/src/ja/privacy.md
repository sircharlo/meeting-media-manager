# プライバシーポリシー {#privacy-policy}

Effective date: December 22, 2026

Meeting Media Manager（M³）は，ボランティアによって作られた無料のオープンソースアプリです。このポリシーは，M³がどのようなデータを扱い，そのデータがどこに行くのかを説明します。これはM³のすべてのバージョン（このウェブサイトのインストーラーとポータブル版，Microsoft StoreとSnap Storeのバージョン）に適用されます。

**要約：** M³にはアカウントも広告も，広告やマーケティングのトラッカーもありません。設定とメディアはお使いのコンピューターに残ります。問題を見つけて修正するため，M³は開発者に診断データ（エラーレポート，各セッションに関する情報，M³の動作速度に関する情報）を送信します。 M³は，あなたや会衆を特定できる可能性のある情報を除外するよう最大限努めており，IPアドレスも保存されません。

## コンピューターに残るもの {#on-your-computer}

M³は，お使いのコンピューター上のデータフォルダーに次のものを保存します：

- 各会衆またはグループの設定（名前，集会のスケジュール，言語，連携など）
- ダウンロードしたメディアや出版物，および追加したメディア
- OBS Studioを使用している場合のそのパスワード。利用可能な場合は，オペレーティングシステムのパスワード保存機能を使って暗号化します。利用できない場合，M³は平文で保存し，そのことを通知します。
- your Zoom integration settings, if you use it;
- a log of what M³ did during its last 5 sessions, for debug packages (see below). M³ leaves out of it the names of your folders and files, the web addresses it doesn't use itself, and your computer's and your user's names.

エラーレポートにはこれらの設定の一部が含まれます（以下を参照）が，あなたや会衆を特定できるものは決して含まれません。

カメラの映像をメディアウィンドウに表示する場合（手話の会衆向けのオプション），それは表示されるだけです。M³は録画，保存，送信をしません。 M³が表示するメディアウィンドウのプレビューはコンピューター上で取得され，保存も送信もされません。

M³のデータフォルダーを削除することで，これらすべてをいつでも削除できます。 Windowsでは，M³をアンインストールするとデータフォルダーも削除されます。 Snap Store版は，指示しない限り（`snap remove --purge`），アンインストールしてもデータを保持します。

## 診断データ {#error-reports}

M³は，開発者がバグを見つけて修正するために使用するサービス[Sentry](https://sentry.io)に診断データを送信します。

M³で何か問題が発生したときの**エラーレポート**。レポートには次のものが含まれることがあります：

- エラーと，M³のコード内でそれが発生した場所
- M³のバージョンとインストール方法，オペレーティングシステムとそのバージョン，言語とタイムゾーン，グラフィックカードなどのハードウェアに関する基本情報
- エラーに至るまでの手順（M³で開いたページやダウンロード中のファイルなど）
- その時点でのM³の状態（設定や，再生中のメディア，準備中の集会など，行っていたこと）
- M³の一部がクラッシュしたときのその部分のクラッシュレポート（クラッシュ時のメモリの一部を含むことがあります）。

M³が実行されるたびに送られる**セッション情報**：開始時刻，正常終了かクラッシュかを，M³のバージョンとお使いのオペレーティングシステムとともに。

すべてのセッションで送られる**パフォーマンス情報**：M³のページを開くのにかかる時間と，以下のサーバーへのリクエストにかかる時間（そのアドレスを含む）。

**Debug packages**, only when you send one, with **Send a debug package** in M³'s About window. A package can hold information about your system, its screens and its graphics, M³'s log of its last 5 sessions, its settings and what it was doing; you choose which of these to send, and M³ shows you exactly what each one holds before you send it. Besides what's listed below, M³ leaves out of a package what you named or wrote in M³: the names of custom sections, dividers and checklist items, the titles of the media you add, your notes, the names of paired devices, and the names of OBS Studio scenes, which become "scene 1", "scene 2" and so on. A package gets a short code, which you can give when you report a problem so that the developers can find it. Only M³'s maintainers can see it: it isn't posted anywhere public.

### M³が除外するもの {#left-out}

診断データを送信する前に，M³はあなたや会衆を特定できる可能性のある情報を削除します：

- 会衆の名前，ZoomミーティングID，Zoom参加者の名前
- 設定PINとOBS Studioのパスワード
- コンピューター上のフォルダーとファイルの名前（フォルダーのドライブまたは最上位フォルダー，およびファイルの種類のみが残ります）
- メディア項目に追加したメモ
- ウェブサイト設定のアドレス（デフォルトでない場合）
- レポートのフォルダーパスに含まれるユーザー名。

例外が一つあります。 Zoomで問題が起きた場合，問題を理解できるよう，レポートにはZoomが画面に表示していた内容（ウィンドウやボタンの名前など）も含まれることがあります。 M³は，そこから誰かを特定できる可能性のある情報を除外するよう最大限努めています：参加者，チャットメッセージ，共有用に表示されるウィンドウなど，Zoomが一覧表示する内容を除外し，ミーティングID，パスコード，電話番号などの長い数字を隠します。 Zoomは，誰かが手を挙げたという通知など，ほかの場所にも名前を表示することがあるため，レポートのその部分に名前が一切含まれないことをM³は保証できません。

M³には名前，メールアドレス，アカウントがないため，データにも含まれません。 M³はSentryにIPアドレスを記録しないよう要求しており，Sentryも保存しない設定になっています。

M³のメンテナーは，このデータを問題の調査と修正にのみ使用します。 Sentryは米国にデータを保存し，一定期間後に削除します。 [Sentryのプライバシーポリシー](https://sentry.io/privacy/)でその取り扱いを説明しています。

## M³が接続するサーバー {#connections}

M³はその機能を果たすために，以下のサーバーに接続します。どのウェブサイトを訪れるときもそうであるように，これらのサーバーはお使いのコンピューターのIPアドレスを見ることができます。

- **エホバの証人の公式サイト**とそのダウンロードサーバー：集会のメディアや出版物，およびその情報をダウンロードするため。そのウェブサイトが受け取る情報には，そのウェブサイト自身のプライバシーポリシーが適用されます。
- **GitHub**（M³が公開されている場所）：M³のアップデートを確認，ダウンロードし，新機能を表示するため。 Microsoft Store版とSnap Store版は，代わりにそれぞれのストアからアップデートを受け取ります。
- **jsDelivr**：一部の言語が必要とするフォントと，M³がPDFファイルを読むために使用するコンポーネントをダウンロードするため。
- **Apple，Cloudflare，icanhazip.com，ipify.org**：お使いのコンピューターがインターネットに接続しているかを確認するため。
- **Cloudflare（Cloudflareに接続できない場合はApple）**：お使いのコンピューターの時計が間違っている場合に，正しい時刻を取得するため。これはM³の設定でオフにできます。
- **Sentry**：上記の診断データを送信するため。

これらを使用している場合，M³はコンピューター上またはローカルネットワーク上で次のものとも連携します：

- **Zoom：** M³はコンピューター上のZoomアプリを操作します。 M³自体はZoomのサーバーに何も送信しません。
- **OBS Studio：** M³はコンピューター上またはローカルネットワーク上のOBS Studioに接続します。
- **リモートビュー：** M³はローカルネットワーク上で小さなウェブサーバーを実行するため，ペアリングしたタブレットやスマートフォンに，集会タイマー，集会までのカウントダウン，Zoomの挙手，さらにオンにした場合はメディアウィンドウが表示している画像や動画を表示できます（そのファイルのみ，ペアリングしたデバイスのみに，表示中のみ）。ペアリングしたデバイスはお使いのコンピューター上にのみ記憶されます。

M³のウェブサイトウィンドウでエホバの証人の公式サイトを表示しているとき，それはウェブブラウザーで表示するときと同じように機能します。

## ストア {#stores}

M³をMicrosoft StoreまたはSnap Storeからインストールする場合，そのストアがそれぞれのプライバシーポリシーに基づいてインストールとアップデートを処理します。 M³自体はどのバージョンでも同じように機能します。

## このポリシーの変更 {#changes}

M³がデータの取り扱いを変える場合は，このページが更新され，上部の日付が新しくなります。その変更履歴は[GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md)にあります。

## 質問 {#questions}

このポリシーやデータについて質問がある場合は，[GitHubでIssueを作成してください](https://github.com/sircharlo/meeting-media-manager/issues)。
