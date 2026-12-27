# 집회 진행하기 {#run-a-meeting}

집회 전, 집회 중, 집회 후에 할 일을 순서대로 알려 드립니다.

## 집회 전 {#before}

빠진 것이 있으면 해결할 수 있도록 M³를 일찍 여십시오. 예를 들면 30분 전이 좋습니다. M³를 열면 그날의 집회가 표시됩니다.

1. **목록을 확인하십시오.** 각 항목에 이미지와 재생 버튼이 표시됩니다. 빠진 것이 있다고 M³가 알려 주면 [이렇게 하십시오](/fix-a-problem#media-missing).
2. **TV를 보십시오.** 올해의 성구가 표시되어 있어야 합니다.
3. **음악은 그대로 두십시오.** 배경 음악은 집회 전에 자동으로 시작되고 집회가 시작되기 직전에 멈춥니다. 창 아래쪽에 있는 음악 버튼에 남은 시간이 표시됩니다.
4. **체크리스트를 살펴보십시오.** 집회 전에 아직 해야 할 일이 M³의 패널에 표시됩니다. 왕국회관에서 하는 일에 맞게 [작업 목록을 바꿀](/settings-guide#before-after-meeting-quick-actions) 수 있습니다.

## 미디어 표시하기 {#show}

항목의 재생 버튼을 클릭하십시오. 바로 TV에 표시됩니다.

<AppPicture name="main-window" />

- **동영상이나 노래**가 끝나면 올해의 성구로 돌아갑니다. 더 일찍 끝내려면 중지 버튼을 클릭하십시오.
- **이미지**는 중지하거나 다음 항목을 표시할 때까지 그대로 있습니다.
- **이미지를 확대하려면** 썸네일에 있는 버튼을 사용하거나, **Ctrl** 키를 누른 채 마우스 휠을 돌리십시오. 그런 다음 썸네일을 드래그하면 이미지가 움직입니다.

키보드로 항목 간 이동, 재생, 일시 중지, 중지를 하려면 [`app:enableKeyboardShortcuts`](/settings-guide#enable-keyboard-shortcuts)을 켜고 키를 선택하십시오. 다른 프로그램이 앞에 있을 때도 작동합니다.

## 미디어 화면 숨기기 {#hide}

Zoom 창처럼 TV에서 M³ 뒤에 있는 것을 보여 주려면, 창 아래쪽에 있는 화면 모양 버튼을 클릭한 다음 `app:hide-media-display`를 클릭하십시오. 같은 버튼으로 올해의 성구를 다시 표시할 수 있습니다.

Zoom에 있는 사람이 파트를 다룰 때는 [M³가 더 많은 일을 할 수 있습니다](/zoom-obs#remote-part).

## 웹사이트 표시하기 {#website}

1. 왼쪽에서 `app:titles.presentWebsite`를 클릭하십시오.
2. `app:open-website`를 클릭하십시오. 웹사이트가 별도의 창에서 열리며, 이 창은 본인에게만 보입니다.
3. 필요한 페이지로 이동하십시오.
4. `app:start-mirroring`을 클릭하십시오. 이제 TV에 그 창이 표시되며, 눈에 잘 띄는 큰 포인터도 함께 나타납니다.
5. 다 마쳤으면 `app:stop-mirroring`를 클릭하십시오.

여호와의 증인 공식 웹사이트만 표시할 수 있습니다.

## 집회 후 {#after}

마치는 기도가 끝나면 M³에 표시되는 버튼이나 창 아래쪽에 있는 음악 버튼으로 음악을 다시 시작하십시오. 두 번째 체크리스트를 보면 왕국회관을 잘 정리하고 나올 수 있습니다.

## 집회 녹화하기 {#record}

M³ 자체로는 녹화할 수 없지만, 녹화하는 프로그램을 시작하고 중지할 수 있습니다.

- **OBS Studio**: [`app:obsEnableRecordingControls`](/settings-guide#obs-enable-recording-controls)를 켜십시오.
- **다른 프로그램**: [`app:recordingEnable`](/settings-guide#enable-external-recording-app-integration)을 켠 다음, 녹화를 시작하고 중지하는 단축키를 입력하십시오.
