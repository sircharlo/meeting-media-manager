# 타이머와 태블릿 {#timer}

M³는 각 파트의 시간을 재서 연사가 볼 수 있는 화면이나 연단에 있는 태블릿에 표시할 수 있습니다. 타이머는 베타 기능이므로 장로들이 승인한 경우에만 사용하십시오.

## 타이머 켜기 {#turn-on}

1. 설정의 `app:meetingTimer`에서 [`app:enableTimerDisplay`](/settings-guide#enable-meeting-timer)를 켜십시오.
2. 창 아래쪽에 있는 타이머 버튼을 클릭하십시오. 그날 집회의 파트가 나열되어 있습니다.
3. 타이머 창을 표시하십시오. `app:full-screen`과 연사가 볼 수 있는 화면을 선택하거나, 창을 직접 배치하려면 `app:windowed`을 선택하십시오.

## 집회 시간 재기 {#time}

- **평일 집회**의 경우 M³가 그 주의 집회 교재에서 파트를 제목 및 길이와 함께 가져옵니다. 읽을 수 없으면 각 섹션에 파트가 몇 개인지 묻고 시간을 파트에 나누어 배정합니다.
- **파트의 길이를 바꾸려면** 파트의 **+** 버튼과 **−** 버튼을 사용하십시오. 섹션의 파트 시간을 더한 값이 맞지 않으면 경고가 표시됩니다.
- 파트가 시작되면 **타이머를 시작하십시오**. 다음 파트는 클릭 한 번으로 시작할 수 있습니다.
- **파트를 항상 보려면** [`app:timerDockedPanel`](/settings-guide#timer-docked-panel)를 켜십시오. They then stay on the right of the window, in place of the timer button. Drag the panel's edge to change its width.
- **특별 프로그램의 경우** `app:add-custom-part`를 선택하십시오.

M³는 날짜별로 시간 기록을 보관합니다. 같은 곳에서 PDF 보고서로 저장할 수 있습니다.

[타이머의 모든 설정](/settings-guide#meeting-timer)에서 색상, 시계, 집회 시작 카운트다운, 조언 시간 따로 재기 등을 정할 수 있습니다.

## 사회자에게 알리기 {#hand}

타이머의 손 모양 버튼을 누르면 연사의 화면에 큰 손이 표시됩니다. [Zoom에서 누군가 손을 들면](/zoom-obs#raised-hands) M³가 자동으로 큰 손을 표시하게 할 수도 있습니다.

## 태블릿이나 휴대폰 사용하기 {#tablet}

연단에 있는 태블릿에 타이머, 집회 시작 카운트다운, 손 든 참여자, 이미지와 동영상을 표시할 수 있습니다. 태블릿으로는 M³의 어떤 것도 바꿀 수 없습니다.

1. 태블릿을 컴퓨터와 같은 네트워크에 연결하십시오.
2. 설정의 `app:remoteView`에서 [`app:remoteViewEnable`](/settings-guide#remote-view-enable)을 켜십시오.
3. 창 아래쪽에 있는 원격 화면 버튼을 클릭한 다음 `app:remote-view-pair-open`을 클릭하십시오.
4. 태블릿의 카메라로 코드를 스캔하거나, 태블릿의 브라우저에서 주소를 열고 코드를 입력하십시오.

M³가 태블릿을 기억하므로 다음부터는 같은 페이지를 열기만 하면 됩니다.

페이지가 열리지 않으면 컴퓨터의 방화벽이 차단하고 있을 수 있습니다. 그런 경우 M³가 같은 창에서 알려 주며, Windows에서는 M³가 대신 허용해 줄 수 있습니다.
