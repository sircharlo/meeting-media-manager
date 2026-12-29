# Zoom 및 OBS Studio {#zoom-obs}

M³는 TV에 미디어를 표시하면서 동시에 Zoom으로 참석한 사람들에게도 보여 줄 수 있습니다. 방법은 왕국회관에서 무엇을 사용하는지에 따라 다릅니다.

## 어느 것이 필요합니까? {#which}

- **Windows에서 Zoom만 사용하는 경우**: [Zoom 회의 관리자](#zoom-manager)를 사용하십시오. 화면과 소리를 공유하고, 집회 전후에 필요한 Zoom 작업도 처리합니다.
- **Mac에서 Zoom만 사용하는 경우**: [Zoom 회의 관리자](#zoom-manager)로 미디어를 공유하고 집회 전후에 필요한 Zoom 작업을 처리하거나, [공유 단축키](#zoom-shortcut)를 사용하십시오.
- **Linux에서 Zoom만 사용하는 경우**: [공유 단축키](#zoom-shortcut)를 사용하십시오.
- **OBS Studio가 왕국회관 영상을 Zoom으로 보내는 경우**: [M³를 OBS Studio에 연결하십시오](#obs). 장면은 자동으로 전환되지만 소리는 전달되지 않습니다.
- **OBS Studio를 사용하는데 Zoom에서 동영상이 끊기거나 소리가 나지 않는 경우**: 둘 다 사용하십시오. [OBS Studio로 이미지를 보여 주고 Zoom으로 동영상을 공유합니다](#both).

왕국회관에 아무도 없다면 이 중 어느 것도 필요하지 않을 수 있습니다. [모두가 Zoom으로 참석할 때](/everyone-on-zoom)를 보십시오.

## Zoom 회의 관리자 {#zoom-manager}

Windows와 macOS에서는 M³가 Zoom 버튼을 대신 조작할 수 있습니다. 회의를 열고, 마이크와 카메라를 켜고, 집회가 시작되면 모두 음소거하고, 집회 후에는 음소거를 해제할 수 있게 하고, 미디어를 공유하고, 손을 든 참여자를 알려 줍니다. 창 정렬은 Windows에서만 가능합니다. Mac에서 Zoom이 처음으로 소리를 공유할 때, Zoom의 오디오 장치를 설치하기 위해 Mac의 관리자 암호를 요청할 수 있습니다. 새로운 기능이며 아직 베타 버전입니다.

1. Zoom에서 회중의 회의를 호스트로 여십시오.
2. 설정의 `app:integrations`에서 [`app:zoomMeetingManagerEnable`](/settings-guide#zoom-meeting-manager-enable)을 켜십시오.
3. 도우미의 안내에 따르십시오. 도우미가 모든 기능을 함께 시험해 본 다음, M³가 할 일을 물어봅니다.

집회 때마다 그 전에 모든 것이 여전히 잘 작동하는지 M³가 확인하게 할 수 있습니다. 작동하지 않는 것이 있으면 M³가 무엇인지 알려 주고, Zoom은 직접 조작하도록 맡깁니다. M³가 Zoom 버튼을 조작하는 동안에는 마우스를 만지지 마십시오. 몇 초면 끝납니다.

Zoom이 업데이트되거나 Zoom의 언어가 바뀌면, M³가 도우미를 다시 진행하도록 요청할 수 있습니다.

## 단축키로 공유하기 {#zoom-shortcut}

어떤 시스템에서든 M³가 Zoom 단축키를 눌러 공유를 시작하고 중지할 수 있습니다.

1. Zoom 설정의 **키보드 단축키**에서 화면 공유를 시작하고 중지하는 단축키를 찾으십시오. 그 단축키의 **전역 단축키** 옵션을 켜십시오.
2. M³ 설정의 `app:integrations`에서 [`app:zoomEnable`](/settings-guide#enable-zoom)을 켜고 같은 단축키를 입력하십시오.
3. 동영상을 재생하십시오. 처음에는 Zoom이 무엇을 공유할지 묻습니다. 미디어가 표시되는 화면이나 창을 선택하고 **소리 공유**를 켜십시오.

Mac에서는 M³가 다른 프로그램에서 키를 누르도록 macOS에서도 허용해야 합니다. Zoom에서 아무 일도 일어나지 않으면 **시스템 설정**을 열고 **개인정보 보호 및 보안**으로 가십시오.

- **macOS 27.3 이상**: **System & App Protection Override** 항목을 열고 ‘**+**’를 클릭하여 Meeting Media Manager를 추가한 다음, **Choose Apps** 버튼을 클릭하고 Zoom을 선택하십시오.
- **macOS 27.0~27.2**: **Device Control and Data Access** 항목을 열고 Meeting Media Manager를 켜십시오.
- **macOS 26 이하**: **손쉬운 사용** 항목을 열고 Meeting Media Manager를 켜십시오.

그런 다음 M³를 종료하고 다시 여십시오.

집회 중에는 M³가 공유를 중지하게 두십시오. Zoom에서 직접 공유를 중지하면 M³가 그 사실을 알지 못해서, 다음 항목에서는 공유의 시작과 중지가 반대로 됩니다.

## OBS Studio {#obs}

1. OBS Studio에서 **도구**를 연 다음 **WebSocket 서버 설정**을 여십시오. 서버를 켜고 포트와 비밀번호를 복사하십시오. 따로 설치할 것은 없습니다. 버전 28부터 OBS Studio에 포함되어 있습니다.
2. OBS Studio에 장면을 적어도 두 개 준비하십시오. 하나는 연단을 보여 주는 장면이고, 다른 하나는 M³의 미디어 창을 캡처하는 장면입니다.
3. M³ 설정의 `app:integrations`에서 [`app:obsEnable`](/settings-guide#enable-obs)을 켜십시오. 포트와 비밀번호를 입력하십시오.
4. 장면을 선택하십시오. M³는 무언가를 재생하면 미디어 장면으로 전환하고, 끝나면 연단 장면으로 돌아갑니다.

이미지를 먼저 왕국회관에만 표시하고 Zoom에는 원할 때만 표시하려면 [`app:obsPostponeImages`](/settings-guide#obs-advanced-options)을 켜십시오.

## 동영상의 소리 {#sound}

- **Zoom이 미디어를 공유하는 경우**, Zoom의 공유 창에서 **소리 공유**가 켜져 있으면 소리도 함께 공유됩니다.
- **OBS Studio가 미디어를 보여 주는 경우**, 일반 카메라처럼 Zoom에는 소리 없이 화면만 전달됩니다. 소리는 Zoom의 마이크를 통해 들어가야 하며, 보통 왕국회관의 음향 콘솔에서 마이크로 소리를 보냅니다.

Zoom 참여자에게 음악이 뚝뚝 끊겨 들린다면 Zoom이 음악을 소음으로 처리하고 있는 것입니다. Zoom 설정의 **오디오**에서 **Original sound for musicians**(음악가용 원본 사운드)를 선택하십시오. Zoom은 이 선택을 기억합니다.

소리가 두 번 들리거나 울린다면 [`app:zoomMeetingManagerMuteHostMicDuringMedia`](/settings-guide#zoom-meeting-manager-mute-host-mic-during-media)를 켜거나, 동영상이 나오는 동안 Zoom에서 왕국회관의 마이크를 음소거하십시오.

## 둘을 함께 사용하기 {#both}

M³를 OBS Studio에 연결하고 Zoom 공유도 설정한 다음, [`app:obsSplitMediaWithZoom`](/settings-guide#obs-split-media-with-zoom)를 켜십시오. 그러면 이미지는 OBS Studio가 보여 주고, 동영상은 Zoom이 소리와 함께 공유합니다.

## Zoom 참여자가 파트를 다룰 때 {#remote-part}

Zoom 창은 TV에서 미디어 화면 뒤에 대기하고 있습니다. 미디어 화면을 숨기면 Zoom 창이 보입니다.

1. 집회 전에 M³가 Zoom에서 파트를 다룰 사람이 있는지 묻습니다. ‘예’라고 답하고 해당 파트를 선택하십시오.
2. M³가 Zoom 창을 TV에 전체 화면으로 띄웁니다.
3. 파트가 시작되면 미디어 목록에서 제목 옆에 있는 `app:zoom-on-tv-show` 버튼을 클릭하십시오. 공개 강연이나 「파수대」 연구의 경우 버튼이 섹션 제목 옆에 있습니다. TV에 Zoom이 표시되고, M³ 창 아래쪽의 주황색 막대에도 그렇게 나옵니다.
4. 파트가 끝나면 제목 옆이나 막대에 있는 `app:show-media-display` 버튼을 클릭하십시오.

그 파트의 그림이나 동영상을 재생하면 TV에 표시된 다음 Zoom으로 돌아갑니다. 노래나 다른 파트의 미디어를 재생하면 Zoom으로 발표하는 파트가 끝난 것으로 처리됩니다.

어떻게 진행되는지 [브라우저에서 시험해 보십시오](/zoom-display-setup-demo).

M³에서 Zoom을 설정하면 미디어가 없는 파트를 포함한 모든 파트에 이 버튼이 있으므로, 선택하지 않은 파트에도 사용할 수 있습니다. If nobody presents parts from Zoom in your congregation, turn off `app:zoomDisplaySetupHelp`: the buttons then only appear on days when you've chosen parts. 원하는 날짜의 파트를 선택하려면 `app:extra-media`, `app:zoom-parts`을 차례로 선택하십시오.

연사가 Zoom으로 참석한다는 것을 막판에 알게 되었는데 Zoom 창이 아직 TV에 없다면 `app:extra-media`, `app:zoom-display-setup-run-again`를 차례로 선택하십시오.

이 기능은 Zoom 창이 두 개일 때 가장 잘 작동합니다. Zoom 설정에서 **Meeting window view**를 **Dual window**로 설정하십시오.

## 손 들기 {#raised-hands}

Zoom 회의 관리자를 사용하면 M³가 누가 손을 들었는지 알려 주고, 클릭 한 번으로 그 사람의 음소거를 해제한 다음 나중에 다시 음소거하고 손을 내릴 수 있게 해 줍니다. [`app:zoomMeetingManagerHandAlert`](/settings-guide#zoom-meeting-manager-hand-alert)를 켜십시오. 연단에 있는 [타이머와 태블릿](/timer)에도 이름을 표시할 수 있습니다.

M³ reads the hands in Zoom's participants list, so keep Zoom's window and that list open. The window can stay behind M³. If you minimize Zoom or close the list, M³ leaves them that way and tells you that it can't see raised hands.
