# 문제 해결하기 {#fix-a-problem}

아래에서 해당하는 증상을 찾으십시오. 집회 중이라면 각 항목의 첫 번째 단계부터 해 보십시오. 가장 빠른 방법입니다.

## 일부 미디어가 없는 경우 {#media-missing}

1. 창 아래쪽에 있는 구름 모양 버튼을 클릭한 다음 `app:refresh-all-meeting-media`을 클릭하십시오.
2. 파일이 있으면 목록으로 드래그하거나, 항목 메뉴에서 `app:locate-missing-media`를 선택하십시오.
3. 컴퓨터의 인터넷 연결을 확인하십시오.
4. 설정에서 [`app:lang`](/settings-guide#meeting-language)와 집회 요일을 확인하십시오. 사용하는 언어로 된 미디어가 없는 경우가 많다면 [`app:langFallback`](/settings-guide#fallback-language)를 선택하십시오.

몇 주 후의 미디어는 아직 발표되지 않았을 수 있습니다. M³는 열릴 때마다 미디어를 다시 찾아봅니다.

**있어야 할 항목이 목록에 없다면** 숨겨져 있을 수 있습니다. `app:extra-media`, `app:show-hidden-media`를 차례로 선택하십시오. 순회 감독자 방문 주간에는 일부 항목이 일부러 제외됩니다. 공개 강연 미디어는 [직접 추가해야 합니다](/add-media#public-talk).

## TV에 아무것도 나오지 않거나 다른 것이 나오는 경우 {#tv}

1. 창 아래쪽에 있는 화면 모양 버튼을 클릭하십시오. `app:show-media-display`가 보이면 클릭하십시오.
2. **미디어가 다른 화면에 표시됨**: 같은 곳에서 다른 화면을 선택하십시오.
3. **화면을 선택할 수 없음**: 컴퓨터가 화면을 하나만 인식하고 있습니다. 케이블을 확인하고 TV가 켜져 있는지 확인한 다음, 컴퓨터가 바탕 화면을 **확장**하도록 설정하십시오. Windows에서는 **Windows+P**를 누르십시오.
4. **TV에 컴퓨터의 바탕 화면이 나옴**: 미디어 화면이 숨겨져 있거나 창으로 표시되어 있습니다. `app:full-screen`을 선택하십시오.
5. **TV가 검게 나오거나 깜박임**: [`app:graphicsMode`](/settings-guide#disable-hardware-acceleration)에서 다른 모드를 선택한 다음 M³를 다시 시작하십시오.
6. **Mac에서 웹사이트를 표시할 때만 검게 나옴**: [M³에 다시 권한을 부여하십시오](/set-up#mac).

## 왕국회관에 소리가 나지 않는 경우 {#hall-sound}

1. 컴퓨터와 음향 콘솔의 음량을 확인하십시오.
2. 컴퓨터의 소리 설정에서 음향 콘솔로 연결되는 출력을 선택하십시오. TV를 연결하면 출력이 바뀌는 경우가 많습니다.
3. 출력을 바꾼 다음에는 M³를 다시 시작하십시오.

## Zoom 참여자에게 미디어가 보이지 않는 경우 {#zoom-picture}

- **Zoom 회의 관리자를 사용하는 경우**: 창 아래쪽에 있는 해당 버튼을 클릭한 다음 `app:zoom-check-test-again`를 클릭하십시오. M³가 무엇이 문제인지 알려 줍니다.
- **공유 단축키를 사용하는 경우**: Zoom에서 공유를 중지하고 M³에서 미디어를 중지한 다음, 미디어를 다시 재생하십시오. 단축키가 양쪽에서 같아야 하며, Zoom에서 **전역 단축키**가 켜져 있어야 합니다. Mac에서는 [macOS에서도 M³가 키를 누르도록 허용해야 합니다](/zoom-obs#zoom-shortcut).
- **OBS Studio를 사용하는 경우**: Zoom의 카메라가 **OBS Virtual Camera**로 되어 있고, OBS Studio에서 그 카메라가 시작되어 있는지 확인하십시오.

## Zoom 참여자에게 미디어 소리가 들리지 않는 경우 {#zoom-sound}

1. Zoom이 미디어를 공유한다면 공유를 중지했다가 다시 시작하고 **소리 공유**를 켜십시오.
2. OBS Studio가 미디어를 보여 준다면 소리는 Zoom의 마이크를 통해 들어가야 합니다. [그 이유와 해결 방법을 확인하십시오](/zoom-obs#sound).
3. 소리가 좋지 않거나 끊겨 들린다면 Zoom 설정의 **오디오**에서 **Original sound for musicians**(음악가용 원본 사운드)를 선택하십시오.

## M³가 OBS Studio에 연결되지 않는 경우 {#obs}

1. OBS Studio를 여십시오. 몇 초가 지나도 M³가 연결되지 않으면 M³ 창 아래쪽에 있는 OBS Studio 버튼을 클릭하십시오. 그러면 M³가 다시 연결을 시도합니다.
2. OBS Studio에서 **도구**를 연 다음 **WebSocket 서버 설정**을 여십시오. 서버가 켜져 있어야 합니다.
3. 포트와 비밀번호가 [M³ 설정](/settings-guide#settings-guide-obs-integration)에 있는 것과 같은지 비교하십시오.
4. 장면이 전환되지 않으면 M³ 설정에서 장면을 다시 선택하십시오. 장면의 이름이 바뀌었거나 장면이 삭제되었을 수 있습니다.

## 동영상이나 소리 파일이 재생되지 않는 경우 {#wont-play}

휴대폰에서 가져온 일부 파일은 모든 컴퓨터에서 재생할 수 있는 형식이 아닙니다. 항목 메뉴에서 `app:convert-media-to-play`을 선택하십시오.

파일이 클라우드 폴더에 있다면 아직 컴퓨터에 없을 수 있습니다. OneDrive, Dropbox, iCloud Drive, Google Drive에서 그 파일을 오프라인에서도 사용할 수 있게 설정하십시오.

## 업데이트 후 M³가 열리지 않는 경우 {#update}

컴퓨터가 꺼지는 등의 이유로 업데이트가 도중에 멈춘 것 같습니다. 설정은 그대로 남아 있습니다.

1. [M³를 다시 다운로드](/download)하십시오.
2. 설치 프로그램을 실행합니다. 설치 프로그램이 M³를 복구하며 설정은 그대로 유지됩니다.

**M³를 먼저 제거하지 마십시오**. 제거하면 설정이 삭제됩니다.

컴퓨터를 인터넷에 연결할 수 없더라도 설치 프로그램은 대개 컴퓨터에 남아 있습니다. Windows에서는 **Windows+R**을 누르고 `%LOCALAPPDATA%\meeting-media-manager-updater\pending`을 입력한 다음, 열리는 폴더에서 설치 프로그램을 실행하십시오.

## 바이러스 백신이 M³를 차단하는 경우 {#antivirus}

M³가 Zoom을 조작하는 데 필요한 파일을 바이러스 백신이 삭제하거나 업데이트를 막는 경우가 있습니다. 바이러스 백신에서 M³를 허용한 다음, 현재 버전 위에 다시 설치하십시오.

## M³가 느린 경우 {#slow}

1. 필요 없는 프로그램, 특히 브라우저를 닫으십시오.
2. 집회 전에 다운로드가 끝나도록 M³를 더 일찍 여십시오.
3. [`app:maxRes`](/settings-guide#maximum-resolution)를 더 낮게 선택하십시오.
4. 디스크가 가득 차지 않았는지 확인하십시오. 설정의 `app:remove-unused-cache`로 공간을 조금 확보할 수 있습니다.
5. [`app:enableMediaPreview`](/settings-guide#enable-media-preview)를 끄십시오.

## 설정의 PIN을 잊은 경우 {#pin}

이 작업은 M³의 설정을 바꾸어도 되는 사람만 해야 합니다.

1. 틀린 PIN을 세 번 입력한 다음 `app:settings-pin-forgot`를 선택하십시오. M³가 이 컴퓨터에 있는 폴더 하나를 보여 줍니다. 그 창은 열어 두십시오.
2. 그 폴더로 이동하여 `M3 settings PIN reset code.txt` 파일을 여십시오.
3. 파일에 있는 코드를 M³에 입력하십시오.

M³가 PIN을 제거하고 파일을 삭제합니다. `app:advanced`에서 새 PIN을 설정할 수 있습니다.

## 다른 문제가 있는 경우 {#report}

1. 왼쪽 위에 있는 M³ 로고를 클릭한 다음 `app:debug-package`를 클릭하십시오. 디버그 패키지는 M³가 무엇을 하고 있었는지 개발자에게 알려 주며, 사용자나 회중을 식별할 수 있는 정보는 포함하지 않습니다. 보내기 전에 내용을 볼 수 있습니다. 보내고 나면 M³가 짧은 코드를 알려 줍니다.
2. `app:debug-package-report-on-github`를 클릭하십시오. 무슨 일이 있었는지, 원래 어떻게 되어야 하는지 설명해 주십시오.

[다른 사람들이 질문한 내용을 읽어 볼](https://github.com/sircharlo/meeting-media-manager/discussions) 수도 있습니다.
