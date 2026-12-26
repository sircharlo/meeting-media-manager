# 問題を解決する {#fix-a-problem}

当てはまる症状を下から探してください。集会中なら，それぞれの最初の手順から始めてください。それが一番早い方法です。

## メディアが足りない {#media-missing}

1. ウィンドウの下にある雲の形のボタンをクリックし，`app:refresh-all-meeting-media`をクリックします。
2. ファイルがあるなら，リストにドラッグするか，項目のメニューで`app:locate-missing-media`を選びます。
3. コンピューターのインターネット接続を確認します。
4. 設定で，[`app:lang`](/settings-guide#meeting-language)と集会の曜日を確認します。自分の言語のメディアがないことが多い場合は，[`app:langFallback`](/settings-guide#fallback-language)を選びます。

先の週のメディアは，まだ公開されていないことがあります。 M³は，開くたびにもう一度探します。

**あるはずの項目がリストにない場合**は，非表示になっているのかもしれません。`app:extra-media`，`app:show-hidden-media`の順に選びます。巡回監督の訪問中は，一部の項目が意図的に省かれます。公開講演のメディアは，[自分で追加します](/add-media#public-talk)。

## テレビに何も映らない，または違うものが映る {#tv}

1. ウィンドウの下にある画面の形のボタンをクリックします。 `app:show-media-display`があれば，クリックします。
2. **メディアが違う画面に表示される**：同じ場所で別の画面を選びます。
3. **画面を選べない**：コンピューターが画面を1つしか認識していません。ケーブルがつながっていて，テレビの電源が入っていることを確認します。その後，コンピューターのデスクトップを**拡張**に設定します。 Windowsでは，**Windows+P**を押します。
4. **テレビにコンピューターのデスクトップが映る**：メディア画面が非表示になっているか，ウィンドウ表示になっています。 `app:full-screen`を選びます。
5. **テレビが黒い，またはちらつく**：[`app:graphicsMode`](/settings-guide#disable-hardware-acceleration)で別のモードを選び，M³を再起動します。
6. **Macで，ウェブサイトを表示するときだけ黒くなる**：[M³にもう一度権限を与えます](/set-up#mac)。

## 会場で音が出ない {#hall-sound}

1. コンピューターと音響卓の音量を確認します。
2. コンピューターのサウンド設定で，音響卓につながっている出力を選びます。テレビをつなぐと，出力が変わることがよくあります。
3. 出力を変えたら，M³を再起動します。

## Zoomの参加者にメディアが見えない {#zoom-picture}

- **Zoomミーティングマネージャーを使っている場合**：ウィンドウの下にあるそのボタンをクリックし，`app:zoom-check-test-again`をクリックします。何が問題かをM³が知らせます。
- **共有のショートカットを使っている場合**：Zoomで共有を停止し，M³でメディアを停止してから，もう一度再生します。両方のショートカットが同じで，Zoomで**グローバルショートカット**がオンになっている必要があります。
- **OBS Studioを使っている場合**：Zoomのカメラが**OBS Virtual Camera**になっていて，OBS Studioでそのカメラが開始されていることを確認します。

## Zoomの参加者にメディアの音が聞こえない {#zoom-sound}

1. Zoomがメディアを共有している場合は，共有を停止してもう一度開始し，**音声を共有**をオンにします。
2. OBS Studioがメディアを見せている場合は，音声をZoomのマイクから入れる必要があります。[その理由と方法はこちら](/zoom-obs#sound)。
3. 音が悪い，または途切れる場合は，Zoomの設定の**オーディオ**で**Original sound for musicians**（ミュージシャン用のオリジナルサウンド）を選びます。

## M³がOBS Studioに接続できない {#obs}

1. OBS Studioを開きます。数秒たっても接続されない場合は，M³のウィンドウの下にあるOBS Studioのボタンをクリックします。M³がもう一度接続を試みます。
2. OBS Studioで**ツール**を開き，**WebSocketサーバー設定**を開きます。サーバーがオンになっている必要があります。
3. そのポートとパスワードが，[M³の設定](/settings-guide#settings-guide-obs-integration)と同じか確認します。
4. シーンが切り替わらない場合は，M³の設定でシーンを選び直します。シーンの名前が変わったか，削除されたのかもしれません。

## 動画や音声ファイルが再生されない {#wont-play}

スマートフォンのファイルの中には，どのコンピューターでも再生できるとは限らない形式のものがあります。項目のメニューで`app:convert-media-to-play`を選びます。

ファイルがクラウドのフォルダーにある場合は，まだコンピューターに保存されていないのかもしれません。 OneDrive，Dropbox，iCloud Drive，Google Driveで，そのファイルをオフラインでも利用できるように設定します。

## アップデート後にM³が開かない {#update}

コンピューターの電源が切れたなどの理由で，アップデートが途中で止まったようです。設定はそのまま残っています。

1. もう一度[M³をダウンロード](/download)します。
2. インストーラーを実行します。設定を残したまま，M³が修復されます。

**先にM³をアンインストールしないでください**。設定が削除されてしまいます。

コンピューターをインターネットに接続できない場合でも，たいていインストーラーがまだ残っています。 Windowsでは，**Windows+R**を押して`%LOCALAPPDATA%\meeting-media-manager-updater\pending`と入力し，開いたフォルダーにあるインストーラーを実行します。

## ウイルス対策ソフトがM³をブロックする {#antivirus}

M³がZoomを操作するために必要なファイルをウイルス対策ソフトが削除したり，アップデートを止めたりすることがあります。ウイルス対策ソフトでM³を許可してから，今のバージョンの上にもう一度インストールします。

## M³の動きが遅い {#slow}

1. 必要のないプログラム，特にブラウザーを閉じます。
2. 集会の前にダウンロードが終わるように，M³を早めに開きます。
3. [`app:maxRes`](/settings-guide#maximum-resolution)を低くします。
4. ディスクがいっぱいになっていないか確認します。設定の`app:remove-unused-cache`で，空き容量を増やせます。
5. [`app:enableMediaPreview`](/settings-guide#enable-media-preview)をオフにします。

## 設定のPINを忘れた {#pin}

Only someone who's allowed to change M³'s settings should do this.

1. Enter a wrong PIN three times, then choose `app:settings-pin-forgot`. M³ shows a folder of this computer. Leave that window open.
2. Go to that folder and open the file `M3 settings PIN reset code.txt`.
3. Type its code in M³.

M³ removes the PIN and deletes the file. You can set a new PIN under `app:advanced`.

## Something else {#report}

1. Click the M³ logo at the top left, then `app:debug-package`. It tells the developers what M³ was doing, without anything that identifies you or your congregation. You can look at it before you send it. M³ then gives you a short code.
2. Click `app:debug-package-report-on-github`. Describe what happened and what you expected.

You can also [read what others have asked](https://github.com/sircharlo/meeting-media-manager/discussions).
