# メディアを追加して準備する {#add-media}

通常の集会のメディアは，M³が自動で見つけます。ここでは，それ以外のメディアを追加して，皆さんに見せる前に準備しておく方法を説明します。

## メディアを追加する {#add}

ウィンドウの上で日を選び，`app:extra-media`をクリックします。

- `app:song`：歌集から選びます。
- `app:video`：公式サイトから選びます。
- `app:publication-media`：雑誌，ブロシュアー，書籍の画像や動画です。
- `app:study-bible`：聖書のある章の画像，動画，地図です。
- `app:audio-bible`：聖句の朗読です。
- `app:pt-media`：公開講演のメディアです。[下の説明をご覧ください](#public-talk)。

画像，動画，音声ファイル，PDFファイル，JWPUBファイル，JW Libraryのプレイリストなど，コンピューターにあるファイルをリストにドラッグすることもできます。

## 公開講演 {#public-talk}

どの講演が行われるかM³には分からないので，そのメディアは自分で追加します。

1. 講演者の筋書きの番号を確認し，会衆のS-34またはS-34mpのファイルを用意します。
2. 週末の集会の日を選び，`app:extra-media`，`app:pt-media`の順に選びます。
3. 初回だけ，そのファイルを選びます。 M³がファイルを保存しておき，次の講演からも使います。
4. 講演をクリックすると，そのメディアが追加されます。

講演者が自分の画像や動画を持ってきた場合は，そのファイルをリストにドラッグします。

## 共有フォルダー {#shared-folder}

Dropbox，OneDrive，iCloud Drive，Google Driveのフォルダーを使うと，自宅でメディアを準備したり，ほかの人からメディアを送ってもらったりできます。

1. 設定の`app:integrations`で[`app:enableFolderWatcher`](/settings-guide#enable-folder-watcher)をオンにして，フォルダーを選びます。この目的だけに使う新しいフォルダーがお勧めです。
2. M³はその中に，これからの集会ごとのフォルダーを作ります。名前は`2026-03-25 水曜日`のように集会の日付になります。
3. 集会のフォルダーに，どのコンピューターからでもファイルを入れます。ファイルは自動でその集会に追加されます。

集会の日付が変わると，M³はその集会のフォルダーを，中のファイルごと新しい日付に移動します。

フォルダーが王国会館のコンピューターにいつも保存されるように，「オフラインでも利用可能」に設定しておきます。そうすれば，インターネットにつながらなくてもファイルを使えます。

週が終わると，M³はその週のフォルダーを削除します。フォルダーは，**共有している全員のところから**なくなります。残しておきたい場合は，[`app:deletePastWatchedFolders`](/settings-guide#delete-past-watched-folders)をオフにします。

## リストを整える {#order}

- **項目を移動する**：ドラッグするか，`app:more-options`，`app:move-to-section`の順に選びます。
- **すべて元の順序に戻す**：ウィンドウの上にある`app:reset-sort-order`をクリックします。
- **使わない項目を隠す**：項目のメニューで`app:hide-from-list`を選びます。もう一度表示するには，`app:extra-media`，`app:show-hidden-media`の順に選びます。
- **追加したものを削除する**：項目のメニューで`app:delete-media`を選びます。
- **表示するタイミングを忘れない**：[`app:enableMediaItemNotes`](/settings-guide#enable-media-item-notes)をオンにすると，動画の直前の話し手の言葉など，自分にだけ見えるメモを書けます。
- **間違いを取り消す**：[`app:enableMediaListUndo`](/settings-guide#enable-media-list-undo)をオンにして，**Ctrl+Z**を押します。

<AppPicture name="item-menu" />

集会のない日には，`app:edit-sections`でリストを自由に区切ることができます。特別なプログラムのときなどに便利です。

## 動画の一部だけを再生する {#trim}

1. 項目のメニューで`app:media-prepare`を選ぶか，サムネイルに表示されている長さをクリックします。
2. 再生を始めたいところに移動して，`app:media-prepare-start-here`をクリックします。
3. 再生を終えたいところに移動して，`app:media-prepare-end-here`をクリックします。

ここでの操作は，ほかの人には見えず，音も聞こえません。矢印キーで1フレームずつ，**Shift**を押しながらだと1秒ずつ移動します。 `1:05.5`のように，正確な時間を入力することもできます。

また動画全体を再生するには，同じ画面で`app:reset`をクリックします。

## 前もって画像を拡大しておく {#zoom-in}

画像のメニューで`app:media-prepare`を選びます。マウスのホイールで拡大し，見せたい部分が見えるように画像をドラッグします。そのままの状態でテレビに表示されます。

<AppPicture name="prepare" />

## メディアをフォルダーに保存する {#export}

USBメモリーなどに各集会のメディアのコピーを残しておくには，[`app:enableMediaAutoExport`](/settings-guide#enable-media-auto-export)をオンにします。 M³は1日ごとに1つのフォルダーを作り，いつも最新の状態に保ちます。

集会全体がZoomで開かれるときに[すべてをZoomから再生](/everyone-on-zoom)できるよう，M³はそこで画像を動画に変換することもできます。
