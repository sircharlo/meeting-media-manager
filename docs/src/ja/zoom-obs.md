# ZoomとOBS Studio {#zoom-obs}

M³は，テレビに表示するのと同時に，Zoomで参加している人たちにもメディアを見せることができます。方法は，王国会館で何を使っているかによって違います。

## どちらが必要ですか？ {#which}

- **WindowsでZoomだけを使う場合**：[Zoomミーティングマネージャー](#zoom-manager)を使います。映像と音声を共有し，集会の前後のZoomの操作も引き受けます。
- **MacでZoomだけを使う場合**：[Zoomミーティングマネージャー](#zoom-manager)を使ってメディアを共有し，集会の前後のZoomの操作を任せるか，[共有のショートカット](#zoom-shortcut)を使います。
- **LinuxでZoomだけを使う場合**：[共有のショートカット](#zoom-shortcut)を使います。
- **OBS Studioで会場の映像をZoomに送っている場合**：[M³をOBS Studioに接続します](#obs)。シーンは自動で切り替わりますが，音声は送られません。
- **OBS Studioを使っていて，Zoomで動画が滑らかに動かない，または音が出ない場合**：両方を使います。[画像はOBS Studioで見せ，動画はZoomで共有します](#both)。

王国会館に誰もいない場合は，これらは必要ないかもしれません。[全員がZoomで参加するとき](/everyone-on-zoom)をご覧ください。

## Zoomミーティングマネージャー {#zoom-manager}

WindowsとmacOSでは，M³があなたに代わってZoomのボタンを操作できます。ミーティングを開き，マイクとカメラをオンにし，集会が始まるときに全員をミュートし，終わったらミュートを解除できるようにし，メディアを共有し，挙手を知らせます。ウィンドウを配置できるのはWindowsだけです。 MacでZoomが初めて音声を共有するとき，Zoomのオーディオデバイスをインストールするために，Macの管理者パスワードを求められることがあります。新しい機能で，まだベータ版です。

1. Zoomで会衆のミーティングをホストとして開きます。
2. 設定の`app:integrations`で，[`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable)をオンにします。
3. アシスタントの案内に従います。一緒にすべての機能を試した後，M³に何を任せるかを尋ねます。

集会の前に毎回，すべてが正常に動くかどうかをM³が確認するようにできます。動かないものがあれば，M³はそれを知らせ，Zoomの操作をあなたに任せます。 M³がZoomのボタンを操作している間は，マウスに触らないでください。数秒で終わります。

Zoomがアップデートされたり，Zoomの言語が変わったりすると，M³がもう一度アシスタントでの設定をお願いすることがあります。

## ショートカットで共有する {#zoom-shortcut}

どのシステムでも，M³がZoomのショートカットを使って，共有を開始したり停止したりできます。

1. Zoomの設定の**キーボードショートカット**で，画面共有を開始／停止するショートカットを探します。そのショートカットの**グローバルショートカット**をオンにします。
2. M³の設定の`app:integrations`で[`app:zoomEnable`](/settings-guide#enable-zoom)をオンにして，同じショートカットを入力します。
3. 動画を再生します。初回は，何を共有するかをZoomが尋ねます。メディアが表示されている画面かウィンドウを選び，**音声を共有**をオンにします。

Macでは，M³がほかのプログラムでキーを押すことをmacOSでも許可する必要があります。 Zoomで何も起きない場合は，**システム設定**を開き，次に**プライバシーとセキュリティ**を開きます。

- **macOS 27.3以降**：**System & App Protection Override** を開き，「**+**」をクリックしてMeeting Media Managerを追加します。**Choose Apps** をクリックして，Zoomを選びます。
- **macOS 27.0～27.2**：**Device Control and Data Access** を開き，Meeting Media Managerをオンにします。
- **macOS 26以前**：**アクセシビリティ**を開き，Meeting Media Managerをオンにします。

その後，M³を終了して，もう一度開きます。

集会中は，共有の停止もM³に任せてください。自分でZoomの共有を停止すると，M³にはそれが分からないため，次の項目で共有の開始と停止が逆になってしまいます。

## OBS Studio {#obs}

1. OBS Studioで**ツール**を開き，**WebSocketサーバー設定**を開きます。サーバーをオンにして，ポートとパスワードをコピーします。インストールするものはありません。バージョン28からOBS Studioに組み込まれています。
2. OBS Studioで，少なくとも2つのシーンを用意します。1つは演壇を映すシーン，もう1つはM³のメディアウィンドウをキャプチャするシーンです。
3. M³の設定の`app:integrations`で，[`app:obsEnable`](/settings-guide#enable-obs)をオンにします。ポートとパスワードを入力します。
4. シーンを選びます。 M³は，何かを再生するとメディアのシーンに切り替え，終わると演壇のシーンに戻します。

画像をまず会場で見せて，Zoomには自分が決めたときにだけ見せたい場合は，[`app:obsPostponeImages`](/settings-guide#obs-advanced-options)をオンにします。

## 動画の音声 {#sound}

- **Zoomがメディアを共有する場合**，Zoomの共有ウィンドウで**音声を共有**がオンになっていれば，音声も共有されます。
- **OBS Studioがメディアを見せる場合**，普通のカメラと同じように，Zoomに届くのは音のない映像だけです。音声はZoomのマイクから入れる必要があります。たいていは，会場の音響卓からマイク入力に送られています。

Zoomの参加者に音楽が途切れ途切れに聞こえるなら，Zoomが音楽を雑音として扱っています。 Zoomの設定の**オーディオ**で，**Original sound for musicians**（ミュージシャン用のオリジナルサウンド）を選びます。この選択はZoomに記憶されます。

音が二重に聞こえたり，エコーがかかったりする場合は，[`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media)をオンにするか，動画の間，Zoomで会場のマイクをミュートします。

## 両方を一緒に使う {#both}

M³をOBS Studioに接続し，Zoomでの共有も設定した上で，[`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom)をオンにします。すると，画像はOBS Studioが見せ，動画はZoomが音声と一緒に共有します。

## Zoomの参加者がパートを扱う場合 {#remote-part}

Zoomのウィンドウは，テレビでメディア画面の後ろに待機しています。メディア画面を非表示にすると，Zoomが見えます。

1. 集会の前に，Zoomからパートを扱う人がいるかどうかをM³が尋ねます。「はい」と答えて，そのパートを選びます。
2. M³はZoomのウィンドウをテレビに全画面で表示します。
3. パートが始まったら，メディアリストでタイトルの横にある`app:zoom-on-tv-show`をクリックします。公開講演と「ものみの塔」研究では，ボタンはセクションのタイトルの横にあります。テレビにZoomが表示され，M³のウィンドウの下部にあるオレンジ色のバーにもそのことが示されます。
4. 終わったら，タイトルの横かバーにある`app:show-media-display`をクリックします。

そのパートの画像や動画を再生すると，テレビに表示され，その後Zoomに戻ります。歌や別のパートのメディアを再生すると，Zoomからのパートは終わったことになります。

[ブラウザーで試して](/zoom-display-setup-demo)，流れを確認できます。

M³でZoomを設定すると，メディアのないパートも含め，どのパートにもこのボタンが付くので，選ばなかったパートにも使えます。 If nobody presents parts from Zoom in your congregation, turn off `app:zoomDisplaySetupHelp`: the buttons then only appear on days when you've chosen parts. 任意の日のパートを選ぶには，`app:extra-media`，`app:zoom-parts`の順に選びます。

話し手がZoomから参加することが直前に分かり，Zoomのウィンドウがまだテレビに表示されていない場合は，`app:extra-media`，`app:zoom-display-setup-run-again`の順に選びます。

これは，Zoomのウィンドウが2つあると一番うまくいきます。 Zoomの設定で，**Meeting window view**を**Dual window**にします。

## 挙手 {#raised-hands}

Zoomミーティングマネージャーを使うと，M³は誰が挙手しているかを知らせます。ワンクリックでその人のミュートを解除し，後でまたミュートして手を下ろすことができます。 [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert)をオンにします。名前は，演壇の[タイマーやタブレット](/timer)にも表示できます。

M³ reads the hands in Zoom's participants list, so keep Zoom's window and that list open. The window can stay behind M³. If you minimize Zoom or close the list, M³ leaves them that way and tells you that it can't see raised hands.
